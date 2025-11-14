import React, { useState, useCallback, useEffect } from 'react';
import { generateVocabularyQuiz } from '../services/geminiService';
import { useApiCall } from '../hooks/useApiCall';
import { VocabularyQuizItem, DetailItem } from '../types';
import { SparklesIcon, CheckIcon, XIcon, RefreshIcon } from './icons';
import LoadingSpinner from './LoadingSpinner';

const ErrorMessage: React.FC<{ message: string }> = ({ message }) => (
    <div className="mt-4 p-4 bg-red-900/50 border border-red-700 rounded-lg">
        <p className="text-red-300">{message}</p>
    </div>
);

interface VocabularyPracticeProps {
    vocabulary: DetailItem[];
    lessonContext: string;
}

const VocabularyPractice: React.FC<VocabularyPracticeProps> = ({ vocabulary, lessonContext }) => {
    const { data: quiz, isLoading, error, execute: generateQuiz, reset } = useApiCall(generateVocabularyQuiz);
    const [userAnswers, setUserAnswers] = useState<string[]>([]);
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        if (quiz) {
            setUserAnswers(new Array(quiz.length).fill(''));
            setIsSubmitted(false);
        }
    }, [quiz]);

    const handleGenerateQuiz = useCallback(() => {
        generateQuiz(vocabulary, lessonContext);
    }, [vocabulary, lessonContext, generateQuiz]);
    
    const handleAnswerSelect = (questionIndex: number, answer: string) => {
        if (isSubmitted) return;
        const newAnswers = [...userAnswers];
        newAnswers[questionIndex] = answer;
        setUserAnswers(newAnswers);
    };
    
    const handleSubmit = () => {
        setIsSubmitted(true);
    };

    const handleTryAgain = () => {
        reset();
        handleGenerateQuiz();
    };
    
    if (!vocabulary || vocabulary.length < 4) {
        return <p className="text-sm text-gray-500">Not enough vocabulary in this lesson for a practice quiz.</p>;
    }

    if (!quiz && !isLoading && !error) {
        return (
            <div className="text-center">
                <button
                    onClick={handleGenerateQuiz}
                    className="flex items-center justify-center gap-2 mx-auto px-4 py-2 bg-blue-600 rounded-lg shadow-md text-white font-semibold hover:bg-blue-500 transition-all"
                >
                    <SparklesIcon /> Start Vocabulary Practice
                </button>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="flex justify-center items-center">
                <LoadingSpinner />
                <span className="ml-2 text-gray-400">Generating your quiz...</span>
            </div>
        );
    }
    
    if (error) {
         return (
            <div className="text-center">
                <ErrorMessage message={error} />
                <button
                    onClick={handleGenerateQuiz}
                    className="flex items-center justify-center gap-2 mx-auto mt-4 px-4 py-2 bg-blue-600 rounded-lg shadow-md text-white font-semibold hover:bg-blue-500 transition-all"
                >
                    <RefreshIcon /> Try Again
                </button>
            </div>
         );
    }
    
    if (!quiz) return null;
    
    const renderSentence = (sentence: string, selectedAnswer: string) => {
        const blank = <span className="inline-block bg-gray-700 text-center rounded px-4 py-1 border border-dashed border-gray-500 min-w-[100px]">{selectedAnswer || '...'}</span>;
        const parts = sentence.split('__BLANK__');
        return <p className="text-lg text-gray-300 leading-loose">{parts[0]}{blank}{parts[1]}</p>
    }

    return (
        <div className="space-y-6">
            {quiz.map((item, index) => {
                const isCorrect = isSubmitted && userAnswers[index] === item.answer;
                const isIncorrect = isSubmitted && userAnswers[index] !== '' && userAnswers[index] !== item.answer;
                
                return (
                    <div key={index} className={`p-4 rounded-lg transition-colors ${isCorrect ? 'bg-green-900/30' : ''} ${isIncorrect ? 'bg-red-900/30' : ''}`}>
                        <div className="mb-4">
                            <span className="text-sm font-bold text-gray-400">Question {index + 1} of {quiz.length}</span>
                             {renderSentence(item.sentence, userAnswers[index])}
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {item.options.map(option => (
                                <button
                                    key={option}
                                    onClick={() => handleAnswerSelect(index, option)}
                                    disabled={isSubmitted}
                                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all
                                        ${userAnswers[index] === option 
                                            ? 'bg-blue-600 text-white ring-2 ring-blue-400' 
                                            : 'bg-gray-700 text-gray-200 hover:bg-gray-600'}
                                        ${isSubmitted ? 'cursor-not-allowed opacity-70' : ''}
                                    `}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                         {isSubmitted && (
                            <div className="mt-3 flex items-center gap-2 text-sm">
                                {isCorrect && <CheckIcon />}
                                {isIncorrect && <XIcon />}
                                <p className={isCorrect ? 'text-green-400' : 'text-red-400'}>
                                    {isCorrect ? 'Correct!' : `Correct answer: ${item.answer}`}
                                </p>
                            </div>
                         )}
                    </div>
                )
            })}
             <div className="flex items-center gap-4 pt-4 border-t border-gray-700">
                <button
                    onClick={handleSubmit}
                    disabled={isSubmitted || userAnswers.some(a => a === '')}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 rounded-lg shadow-md text-white font-semibold hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                   <CheckIcon /> Check Answers
                </button>
                 {isSubmitted && (
                    <button
                        onClick={handleTryAgain}
                        disabled={isLoading}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-600 rounded-lg shadow-md text-white font-semibold hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        {isLoading ? <LoadingSpinner /> : <><RefreshIcon /> Try a new quiz</>}
                    </button>
                 )}
            </div>
        </div>
    );
};

export default VocabularyPractice;