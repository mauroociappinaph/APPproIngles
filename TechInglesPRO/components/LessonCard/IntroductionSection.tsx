import React from 'react';
import { LessonDifficulty } from '../../types';

interface IntroductionSectionProps {
  title: string;
  didYouKnow?: string;
  difficulty?: LessonDifficulty;
}

export const IntroductionSection: React.FC<IntroductionSectionProps> = React.memo(({ title, didYouKnow, difficulty }) => {
    const badgeStyles = {
        Beginner: 'bg-green-900/50 text-green-300 border-green-700/60',
        Intermediate: 'bg-blue-900/50 text-blue-300 border-blue-700/60',
        Advanced: 'bg-purple-900/50 text-purple-300 border-purple-700/60'
    };
    
    const badgeClass = difficulty ? badgeStyles[difficulty] : '';

    return (
        <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h2 className="text-2xl font-bold text-white">{title}</h2>
                {difficulty && (
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${badgeClass}`}>
                        {difficulty}
                    </span>
                )}
            </div>
            {didYouKnow && (
                <p className="mt-4 text-sm text-yellow-300/80 bg-yellow-900/20 p-3 rounded-lg border border-yellow-800/50">
                    <strong>Did you know?</strong> {didYouKnow}
                </p>
            )}
        </div>
    );
});