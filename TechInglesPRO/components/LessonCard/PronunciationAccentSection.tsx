import React from 'react';
import { Lesson } from '../../types';
import { LessonSection } from './LessonSection';
import { PronunciationClinic } from './PronunciationClinic';
import { AccentLab } from './AccentLab';
import { MicIcon, GlobeAltIcon } from '../icons';

interface PronunciationAccentSectionProps {
    lesson: Lesson;
}

export const PronunciationAccentSection: React.FC<PronunciationAccentSectionProps> = ({ lesson }) => {
    if (!lesson.pronunciationClinic && !lesson.globalAccentLab) return null;
    
    return (
        <>
            {lesson.pronunciationClinic && (
                <LessonSection title={lesson.pronunciationClinic.title} icon={<MicIcon />}>
                    <PronunciationClinic clinic={lesson.pronunciationClinic} />
                </LessonSection>
            )}
            
            {lesson.globalAccentLab && (
                <LessonSection title="Global IT Accent Lab" icon={<GlobeAltIcon />}>
                    <AccentLab labItems={lesson.globalAccentLab} />
                </LessonSection>
            )}
        </>
    );
};
