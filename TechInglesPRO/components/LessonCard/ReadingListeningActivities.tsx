import React, { useState } from 'react';
import { ReadingActivity, ListeningActivity } from '../../types';
import { DocumentTextIcon, VolumeUpIcon } from '../icons';
import AudioPlayer from '../AudioPlayer';
import { CodeSnippet } from './CodeSnippet';

interface ActivitiesProps {
    reading?: ReadingActivity;
    listening?: ListeningActivity;
}

const ComprehensionQuestion: React.FC<{ question: string; answer: string; index: number }> = ({ question, answer, index }) => {
    const [showAnswer, setShowAnswer] = useState(false);
    return (
        <div className="text-sm">
            <p className="text-gray-300">{index + 1}. {question}</p>
            <button onClick={() => setShowAnswer(!showAnswer)} className="text-blue-400 text-xs hover:underline">
                {showAnswer ? 'Hide' : 'Show'} Answer
            </button>
            {showAnswer && <p className="text-green-300 italic text-xs mt-1 p-1 bg-gray-900 rounded">{answer}</p>}
        </div>
    );
};

export const ReadingListeningActivities: React.FC<ActivitiesProps> = ({ reading, listening }) => {
    const isCodeBlock = reading?.text.trim().startsWith('//');

    return (
        <div className="space-y-8">
            {reading && (
                <div>
                    <h4 className="font-semibold text-lg text-gray-200 flex items-center gap-2 mb-3">
                        <DocumentTextIcon /> {reading.title}
                    </h4>
                    <div className="bg-gray-900/50 p-4 rounded-lg space-y-4">
                        {isCodeBlock ? (
                            <CodeSnippet code={reading.text} />
                        ) : (
                            <p className="text-gray-300 whitespace-pre-wrap border-l-4 border-gray-600 pl-4">{reading.text}</p>
                        )}
                        <div>
                            <h5 className="font-semibold text-gray-300 mb-2">Comprehension Check</h5>
                            <div className="space-y-2">
                                {reading.comprehensionQuestions.map((q, i) => (
                                    <ComprehensionQuestion key={i} question={q.question} answer={q.answer} index={i} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {listening && (
                <div>
                    <h4 className="font-semibold text-lg text-gray-200 flex items-center gap-2 mb-3">
                        <VolumeUpIcon /> {listening.title}
                    </h4>
                    <div className="bg-gray-900/50 p-4 rounded-lg space-y-4">
                        <div>
                            <AudioPlayer src={listening.audioSrc} key={listening.audioSrc} />
                             <details className="mt-2">
                                <summary className="text-sm text-gray-400 cursor-pointer hover:text-white">Show transcript</summary>
                                <p className="text-sm text-gray-300 italic mt-1 p-2 bg-gray-900 rounded">{listening.transcript}</p>
                            </details>
                        </div>
                         <div>
                            <h5 className="font-semibold text-gray-300 mb-2">Comprehension Check</h5>
                            <div className="space-y-2">
                                {listening.comprehensionQuestions.map((q, i) => (
                                    <ComprehensionQuestion key={i} question={q.question} answer={q.answer} index={i} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};