import React from 'react';
import { Lesson } from '../types';
import { LessonSection } from './LessonCard/LessonSection';
import {
  IntroductionSection,
  GrammarSection,
  VocabularySection,
  FunctionalChunksSection,
  PracticeSection,
  ActivitiesSection,
  PronunciationAccentSection,
} from './LessonCard/index';
import {
  AcademicCapIcon,
  LibraryIcon,
} from './icons';


interface LessonCardProps {
  lesson: Lesson;
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson }) => {
  return (
    <div className="bg-gray-800/70 border border-gray-700/50 rounded-xl shadow-2xl p-6 space-y-8 backdrop-blur-sm">
      <IntroductionSection title={lesson.title} didYouKnow={lesson.didYouKnow} difficulty={lesson.difficulty} />
      
      <LessonSection title={lesson.grammar.title} icon={<AcademicCapIcon />}>
        <GrammarSection grammar={lesson.grammar} />
      </LessonSection>

      <LessonSection title="Vocabulary & Phrases" icon={<LibraryIcon />}>
        <VocabularySection lesson={lesson} />
      </LessonSection>

      {lesson.functionalChunks && (
        <LessonSection title={lesson.functionalChunks.title} icon={<AcademicCapIcon />}>
          <FunctionalChunksSection data={lesson.functionalChunks} />
        </LessonSection>
      )}

      <PracticeSection lesson={lesson} />

      <ActivitiesSection lesson={lesson} />

      <PronunciationAccentSection lesson={lesson} />
    </div>
  );
};

export default React.memo(LessonCard);
