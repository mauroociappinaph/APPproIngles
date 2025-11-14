import React from 'react';
import { Lesson } from '../../types';
import { LessonSection } from './LessonSection';
import { ReadingListeningActivities } from './ReadingListeningActivities';
import { SparklesIcon } from '../icons';

interface ActivitiesSectionProps {
    lesson: Lesson;
}

export const ActivitiesSection: React.FC<ActivitiesSectionProps> = ({ lesson }) => {
    if (!lesson.readingActivity && !lesson.listeningActivity) return null;

    return (
        <LessonSection title="Activities" icon={<SparklesIcon />}>
            <ReadingListeningActivities 
                reading={lesson.readingActivity} 
                listening={lesson.listeningActivity} 
            />
        </LessonSection>
    );
};
