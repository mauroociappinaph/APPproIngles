import React from 'react';
import { Lesson } from '../../types';
import { LessonSection } from './LessonSection';
import InteractivePractice from '../InteractivePractice';
import VocabularyPractice from '../VocabularyPractice';
import { PuzzleIcon, SparklesIcon } from '../icons';

interface PracticeSectionProps {
  lesson: Lesson;
}

export const PracticeSection: React.FC<PracticeSectionProps> = ({ lesson }) => {
  const allVocabularyForQuiz = [
    ...(lesson.vocabulary || []),
    ...(lesson.phrasalVerbs || []),
    ...(lesson.compoundWords || []),
  ].filter(item => item && item.item);

  return (
    <>
      <LessonSection title="Vocabulary Practice" icon={<PuzzleIcon />}>
        <VocabularyPractice vocabulary={allVocabularyForQuiz} lessonContext={lesson.title} />
      </LessonSection>

      <LessonSection title="Interactive Practice" icon={<SparklesIcon />}>
          <InteractivePractice 
              scenario={lesson.scenario} 
              speakingPrompt={lesson.speaking} 
              lessonContext={`${lesson.grammar.title}`}
              keyVocabulary={lesson.vocabulary.map(v => v.item)}
              speakingPracticeMode={lesson.speakingPracticeMode}
          />
      </LessonSection>
    </>
  );
};
