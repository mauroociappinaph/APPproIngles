import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, LiveSession, LiveServerMessage, Modality, Blob } from '@google/genai';
import { XIcon } from './icons';
import { decode, decodeAudioData, createPcmBlob } from '../utils';

interface SpeakingPracticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  speakingPrompt: string;
  speakingPracticeMode?: 'feedback' | 'conversation';
}

const SpeakingPracticeModal: React.FC<SpeakingPracticeModalProps> = ({ isOpen, onClose, speakingPrompt, speakingPracticeMode }) => {
  const [status, setStatus] = useState<'IDLE' | 'LISTENING' | 'CONNECTING' | 'ERROR'>('IDLE');
  const [transcription, setTranscription] = useState<{ user: string, model: string }>({ user: '', model: '' });
  
  const sessionPromiseRef = useRef<Promise<LiveSession> | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const cleanup = useCallback(() => {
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
    if (inputAudioContextRef.current && inputAudioContextRef.current.state !== 'closed') {
        inputAudioContextRef.current.close();
    }
    if (outputAudioContextRef.current && outputAudioContextRef.current.state !== 'closed') {
        outputAudioContextRef.current.close();
    }
    sourcesRef.current.forEach(source => source.stop());
    sourcesRef.current.clear();
    nextStartTimeRef.current = 0;
    setStatus('IDLE');
    setTranscription({ user: '', model: '' });
  }, []);
  
  const startSession = async () => {
    setStatus('CONNECTING');
    try {
      if (!process.env.API_KEY) throw new Error("API_KEY not found.");
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

      let systemInstruction = `You are an English teacher. The user is practicing a speaking prompt: "${speakingPrompt}". Engage in a short, natural conversation related to this prompt. Keep your responses friendly and brief.`;

      if (speakingPracticeMode === 'feedback') {
        systemInstruction = `You are an expert English language coach for software developers, specializing in accent reduction and professional communication. The user is practicing a speaking prompt: "${speakingPrompt}".

Your task is to listen to the user's response and provide detailed, constructive feedback in English. The feedback should be structured to help the user understand their strengths and areas for improvement.

After listening to the user's entire response, provide your feedback verbally. Structure your feedback into the following sections:

1.  **Overall Impression**: Start with a positive and encouraging comment about their response (e.g., "Excellent job on that response!", "That was a very clear and confident introduction.").

2.  **Detailed Analysis**: Provide specific feedback on the following three areas. Give concrete examples from their speech.
    *   **Pronunciation & Clarity**: Comment on the clarity of their sounds. Point out any specific words they might have mispronounced and suggest the correct way to say them. (e.g., "For the word 'repository', I noticed you said re-PO-si-tory. A more natural pronunciation would be re-POS-i-tory, with the stress on the second syllable.").
    *   **Fluency & Pacing**: Analyze the smoothness and speed of their speech. Mention if the pacing was natural, too fast, or too slow. Comment on hesitations or long pauses. (e.g., "Your pacing was generally good, but you slightly hesitated around the technical terms. Practicing those words a few times will help them flow more smoothly.").
    *   **Intonation & Rhythm**: Comment on the rise and fall of their voice. Was it engaging or monotonous? Did their intonation match the meaning? (e.g., "Your intonation was great at the beginning, but it became a bit flat towards the end. Try to add a bit more vocal variety to keep the listener engaged, especially on key words like 'deadline' and 'blocker'.").

3.  **Actionable Tip**: Conclude with one single, actionable tip that they can focus on for next time. (e.g., "For next time, try focusing on stressing the key technical words in your sentences. It will make your update even more impactful.").

Keep your total feedback concise and under 60 seconds.`;
      }

      sessionPromiseRef.current = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
          systemInstruction: systemInstruction
        },
        callbacks: {
          onopen: () => {
            const source = inputAudioContextRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = inputAudioContextRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessorRef.current = scriptProcessor;

            scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
              const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
              const pcmBlob = createPcmBlob(inputData);
              if (sessionPromiseRef.current) {
                sessionPromiseRef.current.then((session) => session.sendRealtimeInput({ media: pcmBlob }));
              }
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputAudioContextRef.current!.destination);
            setStatus('LISTENING');
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle transcriptions
            if (message.serverContent?.inputTranscription) {
                const text = message.serverContent.inputTranscription.text;
                if(text) setTranscription(prev => ({...prev, user: prev.user + text}));
            }
            if (message.serverContent?.outputTranscription) {
                const text = message.serverContent.outputTranscription.text;
                if(text) setTranscription(prev => ({...prev, model: prev.model + text}));
            }
            
            // Handle audio output
            const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData.data;
            if (audioData && outputAudioContextRef.current) {
              const outputCtx = outputAudioContextRef.current;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
              const audioBuffer = await decodeAudioData(decode(audioData), outputCtx, 24000, 1);
              const source = outputCtx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outputCtx.destination);
              source.addEventListener('ended', () => sourcesRef.current.delete(source));
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
            }
          },
          onerror: (e: ErrorEvent) => {
            console.error('Live session error:', e);
            setStatus('ERROR');
            cleanup();
          },
          onclose: () => {
            cleanup();
          },
        },
      });
    } catch (error) {
      console.error('Failed to start session:', error);
      setStatus('ERROR');
      cleanup();
    }
  };

  useEffect(() => {
    if (isOpen) {
      startSession();
    } else {
      cleanup();
    }
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl w-full max-w-lg p-6 border border-gray-700 shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">Speaking Practice</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><XIcon /></button>
        </div>
        
        <div className="bg-gray-900 p-4 rounded-lg min-h-[200px] max-h-[40vh] overflow-y-auto">
            <p className="text-gray-400 italic mb-4">Prompt: {speakingPrompt}</p>
            <div className="text-gray-300 space-y-2">
                <p><span className='font-bold text-blue-400'>You:</span> {transcription.user}</p>
                <p><span className='font-bold text-green-400'>AI:</span> {transcription.model}</p>
            </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-300 font-medium">{
            status === 'IDLE' ? 'Click Start to begin.' :
            status === 'CONNECTING' ? 'Connecting to AI...' :
            status === 'LISTENING' ? 'Listening... Speak now.' :
            'An error occurred. Please close and try again.'
          }</p>
          <div className="mt-2 flex justify-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${status === 'LISTENING' ? 'bg-red-500 animate-pulse' : 'bg-gray-600'}`}>
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M7 4a3 3 0 016 0v6a3 3 0 11-6 0V4z"/><path fillRule="evenodd" d="M10 18a7 7 0 007-7h-2a5 5 0 01-5 5v2zM3 11a7 7 0 007 7v-2a5 5 0 01-5-5H3z" clipRule="evenodd"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpeakingPracticeModal;