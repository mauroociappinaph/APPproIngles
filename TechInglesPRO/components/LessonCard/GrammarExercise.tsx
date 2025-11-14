import React, { useState } from 'react';
import { GrammarExercise as GrammarExerciseType } from '../../types';
import { CheckIcon, XIcon, RefreshIcon, SparklesIcon } from '../icons';

interface GrammarExerciseProps {
    exercise: GrammarExerciseType;
}

export const GrammarExercise: React.FC<GrammarExerciseProps> = ({ exercise }) => {
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    
    const isCorrect = isSubmitted && selectedAnswer === exercise.answer;

    const handleCheck = () => {
        if (selectedAnswer) {
            setIsSubmitted(true);
        }
    };

    const handleReset = () => {
        setSelectedAnswer(null);
        setIsSubmitted(false);
    };
    
    const renderQuestion = () => {
        const parts = exercise.question.split('___');
        const blank = (
            <span 
                key="blank"
                className={`inline-block text-center rounded px-4 py-1 border border-dashed min-w-[80px] transition-colors
                    ${isSubmitted ? (isCorrect ? 'bg-green-900/30 border-green-700 text-green-300' : 'bg-red-900/30 border-red-700 text-red-300') : 'bg-gray-700/50 border-gray-600 text-gray-400'}
                `}
            >
                {selectedAnswer || '...'}
            </span>
        );
        return <p className="text-lg text-gray-300 leading-relaxed">{parts[0]}{blank}{parts[1]}</p>;
    }

    return (
        <div className="mt-6 bg-gray-900/50 p-4 rounded-lg border border-gray-700">
            <h4 className="font-semibold text-lg text-blue-300 flex items-center gap-2 mb-3">
                <SparklesIcon />
                Practice Zone
            </h4>
            
            <div className="mb-4">
                {renderQuestion()}
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
                {exercise.options.map(option => (
                    <button
                        key={option}
                        onClick={() => !isSubmitted && setSelectedAnswer(option)}
                        disabled={isSubmitted}
                        className={`px-4 py-2 text-sm font-semibold rounded-md transition-all
                            ${selectedAnswer === option
                                ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                                : 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                            }
                            ${isSubmitted ? 'cursor-not-allowed opacity-60' : ''}
                        `}
                    >
                        {option}
                    </button>
                ))}
            </div>

            {!isSubmitted ? (
                <button
                    onClick={handleCheck}
                    disabled={!selectedAnswer}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 rounded-lg text-white font-semibold hover:bg-green-500 disabled:opacity-50 transition-colors"
                >
                    <CheckIcon /> Check Answer
                </button>
            ) : (
                <div className="flex items-center gap-4">
                     <div className="flex items-center gap-2 text-sm font-semibold">
                        {isCorrect ? <CheckIcon /> : <XIcon />}
                        <p className={isCorrect ? 'text-green-400' : 'text-red-400'}>
                            {isCorrect ? 'Correct!' : `Not quite. The answer is "${exercise.answer}".`}
                        </p>
                    </div>
                    <button
                        onClick={handleReset}
                        className="flex items-center gap-2 px-3 py-1 bg-gray-600 rounded-lg text-white text-sm font-semibold hover:bg-gray-500 transition-colors"
                    >
                        <RefreshIcon /> Try Again
                    </button>
                </div>
            )}
        </div>
    );
};