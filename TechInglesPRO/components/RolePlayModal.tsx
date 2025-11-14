import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, LiveSession, LiveServerMessage, Modality } from '@google/genai';
import { getRolePlayFeedback } from '../../services/geminiService';
import { useApiCall } from '../../hooks/useApiCall';
import { XIcon } from './icons';
import { decode, decodeAudioData, createPcmBlob } from '../utils';
import LoadingSpinner from './LoadingSpinner';

interface RolePlayModalProps {
    isOpen: boolean;
    onClose: () => void;
    scenario: string;
}

type Status = 'IDLE' | 'CONNECTING' | 'LISTENING' | 'ANALYZING' | 'SHOWING_FEEDBACK' | 'ERROR';

const RolePlayModal: React.FC<RolePlayModalProps> = ({ isOpen, onClose, scenario }) => {
    const [status, setStatus] = useState<Status>('IDLE');
    const [conversation, setConversation] = useState<{ speaker: 'user' | 'ai'; text: string }[]>([]);
    
    const { data: feedback, isLoading: isAnalyzing, error: feedbackError, execute: fetchFeedback } = useApiCall(getRolePlayFeedback);

    const sessionPromiseRef = useRef<Promise<LiveSession> | null>(null);
    const inputAudioContextRef = useRef<AudioContext | null>(null);
    const outputAudioContextRef = useRef<AudioContext | null>(null);
    const mediaStreamRef = useRef<MediaStream | null>(null);
    const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
    const nextStartTimeRef = useRef<number>(0);
    const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
    const transcriptRef = useRef<{ user: string[], model: string[] }>({ user: [], model: [] });

    const cleanup = useCallback((keepState: boolean = false) => {
        if (sessionPromiseRef.current) {
            sessionPromiseRef.current.then(session => session.close());
            sessionPromiseRef.current = null;
        }
        if (scriptProcessorRef.current) {
            scriptProcessorRef.current.disconnect();
            scriptProcessorRef.current = null;
        }
        if (mediaStreamRef.current) {
            mediaStreamRef.current.getTracks().forEach(track => track.stop());
            mediaStreamRef.current = null;
        }
        if (inputAudioContextRef.current?.state !== 'closed') inputAudioContextRef.current?.close();
        if (outputAudioContextRef.current?.state !== 'closed') outputAudioContextRef.current?.close();

        sourcesRef.current.forEach(source => source.stop());
        sourcesRef.current.clear();
        nextStartTimeRef.current = 0;

        if (!keepState) {
          // Reset state for next time
          setStatus('IDLE');
          setConversation([]);
          transcriptRef.current = { user: [], model: [] };
        }
    }, []);

    const handleClose = () => {
        cleanup();
        onClose();
    };

    const startSession = async () => {
        if (!scenario) return;
        setStatus('CONNECTING');
        try {
            if (!process.env.API_KEY) throw new Error("API_KEY not found.");
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaStreamRef.current = stream;

            inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            
            const systemInstruction = `You are an AI role-playing partner. The user, a developer learning English, wants to practice this scenario: "${scenario}". Infer the other role and play it (e.g., if they are a developer, you might be a project manager, a client, or a colleague). Initiate the conversation from your role's perspective. Keep your responses natural, concise, and relevant to a professional tech environment. Challenge the user appropriately but remain a helpful practice partner.`;

            sessionPromiseRef.current = ai.live.connect({
                model: 'gemini-2.5-flash-native-audio-preview-09-2025',
                config: { responseModalities: [Modality.AUDIO], inputAudioTranscription: {}, outputAudioTranscription: {}, systemInstruction },
                callbacks: {
                    onopen: () => {
                        const source = inputAudioContextRef.current!.createMediaStreamSource(stream);
                        const scriptProcessor = inputAudioContextRef.current!.createScriptProcessor(4096, 1, 1);
                        scriptProcessorRef.current = scriptProcessor;
                        scriptProcessor.onaudioprocess = (audioEvent) => {
                            const inputData = audioEvent.inputBuffer.getChannelData(0);
                            const pcmBlob = createPcmBlob(inputData);
                            sessionPromiseRef.current?.then((session) => session.sendRealtimeInput({ media: pcmBlob }));
                        };
                        source.connect(scriptProcessor);
                        scriptProcessor.connect(inputAudioContextRef.current!.destination);
                        setStatus('LISTENING');
                    },
                    onmessage: async (message: LiveServerMessage) => {
                        if (message.serverContent?.inputTranscription?.text) {
                            transcriptRef.current.user.push(message.serverContent.inputTranscription.text);
                        }
                        if (message.serverContent?.outputTranscription?.text) {
                            transcriptRef.current.model.push(message.serverContent.outputTranscription.text);
                        }
                        if (message.serverContent?.turnComplete) {
                            const userText = transcriptRef.current.user.join('').trim();
                            const modelText = transcriptRef.current.model.join('').trim();
                            if(userText) setConversation(prev => [...prev, { speaker: 'user', text: userText }]);
                            if(modelText) setConversation(prev => [...prev, { speaker: 'ai', text: modelText }]);
                            transcriptRef.current = { user: [], model: [] };
                        }
                        const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData.data;
                        if (audioData && outputAudioContextRef.current) {
                            const outputCtx = outputAudioContextRef.current;
                            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
                            const audioBuffer = await decodeAudioData(decode(audioData), outputCtx, 24000, 1);
                            const sourceNode = outputCtx.createBufferSource();
                            sourceNode.buffer = audioBuffer;
                            sourceNode.connect(outputCtx.destination);
                            sourceNode.addEventListener('ended', () => sourcesRef.current.delete(sourceNode));
                            sourceNode.start(nextStartTimeRef.current);
                            nextStartTimeRef.current += audioBuffer.duration;
                            sourcesRef.current.add(sourceNode);
                        }
                    },
                    onerror: (e: ErrorEvent) => { console.error('Live session error:', e); setStatus('ERROR'); },
                    onclose: () => {},
                },
            });
        } catch (error) {
            console.error('Failed to start session:', error);
            setStatus('ERROR');
        }
    };
    
    const handleEndSession = useCallback(async () => {
        setStatus('ANALYZING');
        cleanup(true); // Keep state for transcript
        const fullTranscript = conversation.map(c => `${c.speaker === 'user' ? 'User' : 'AI'}: ${c.text}`).join('\n');
        await fetchFeedback(fullTranscript, scenario);
    }, [cleanup, conversation, fetchFeedback, scenario]);

    useEffect(() => {
        if (feedback || feedbackError) {
            setStatus('SHOWING_FEEDBACK');
        }
    }, [feedback, feedbackError]);

    useEffect(() => {
        if (isOpen) {
            startSession();
        } else {
            cleanup();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, scenario]);

    if (!isOpen) return null;

    const renderContent = () => {
        if (status === 'ANALYZING' || status === 'SHOWING_FEEDBACK') {
            return (
                <div className='flex flex-col h-full'>
                    <h3 className="text-lg font-semibold text-white mb-2">Session Feedback</h3>
                    <div className="bg-gray-900 p-4 rounded-lg flex-1 overflow-y-auto">
                        {isAnalyzing ? (
                            <div className="flex items-center justify-center h-full text-gray-300">
                                <LoadingSpinner />
                                <span className="ml-2">Analyzing conversation...</span>
                            </div>
                        ) : (
                            <p className="text-gray-300 whitespace-pre-wrap">{feedback || feedbackError}</p>
                        )}
                    </div>
                </div>
            );
        }

        return (
            <>
                <div className="bg-gray-900 p-4 rounded-lg min-h-[250px] max-h-[50vh] overflow-y-auto">
                    <p className="text-gray-400 italic mb-4">Scenario: {scenario}</p>
                    <div className="space-y-3">
                        {conversation.map((entry, index) => (
                            <p key={index} className="text-gray-300">
                                <span className={`font-bold ${entry.speaker === 'user' ? 'text-blue-400' : 'text-green-400'}`}>
                                    {entry.speaker === 'user' ? 'You' : 'AI'}:
                                </span> {entry.text}
                            </p>
                        ))}
                    </div>
                </div>
                <div className="mt-4 text-center">
                    <p className="text-gray-300 font-medium mb-2">{
                        status === 'CONNECTING' ? 'Connecting...' :
                        status === 'LISTENING' ? 'Conversation in progress...' :
                        status === 'ERROR' ? 'An error occurred.' : 'Preparing...'
                    }</p>
                    <button
                        onClick={handleEndSession}
                        disabled={status !== 'LISTENING'}
                        className="px-6 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        End Session & Get Feedback
                    </button>
                </div>
            </>
        );
    };

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-xl w-full max-w-2xl p-6 border border-gray-700 shadow-2xl flex flex-col h-[90vh] max-h-[700px]">
                <div className="flex justify-between items-center mb-4 flex-shrink-0">
                    <h2 className="text-xl font-bold text-white">Role Play Practice</h2>
                    <button onClick={handleClose} className="text-gray-400 hover:text-white"><XIcon /></button>
                </div>
                <div className="flex-grow overflow-hidden">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default RolePlayModal;