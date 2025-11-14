import React from 'react';
import { GrammarMistake } from '../../types';
import { XIcon, CheckIcon, LightbulbIcon } from '../icons';

interface CommonMistakesProps {
    mistakes: GrammarMistake[];
}

export const CommonMistakes: React.FC<CommonMistakesProps> = ({ mistakes }) => {
    return (
        <div className="mt-6">
            <h4 className="font-semibold text-lg text-yellow-300 flex items-center gap-2 mb-3">
                <LightbulbIcon />
                Common Mistakes
            </h4>
            <div className="space-y-4">
                {mistakes.map((mistake, index) => (
                    <div key={index} className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
                        <div className="flex items-start gap-2 text-red-400">
                            <XIcon />
                            <p className="line-through">{mistake.incorrect}</p>
                        </div>
                        <div className="flex items-start gap-2 text-green-400 mt-2">
                            <CheckIcon />
                            <p>{mistake.correct}</p>
                        </div>
                        <p className="text-sm text-gray-400 mt-2 pl-7">{mistake.explanation}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};