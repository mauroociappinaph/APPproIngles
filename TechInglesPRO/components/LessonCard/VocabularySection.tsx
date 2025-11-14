import React from 'react';
import { Lesson } from '../../types';
import { DetailListSection } from './DetailListSection';
import { CollocationsSection } from './CollocationsSection';
import { LexicalFamiliesSection } from './LexicalFamiliesSection';

interface VocabularySectionProps {
  lesson: Lesson;
}

export const VocabularySection: React.FC<VocabularySectionProps> = ({ lesson }) => {
  const vocabularySections = [
    { items: lesson.vocabulary, title: 'Key Vocabulary' },
    { items: lesson.phrasalVerbs, title: 'Phrasal Verbs' },
    { items: lesson.compoundWords, title: 'Compound Words' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {vocabularySections.map(sec => (
        <DetailListSection key={sec.title} items={sec.items} title={sec.title} />
      ))}
      {lesson.collocations && <CollocationsSection items={lesson.collocations} />}
      {lesson.lexicalFamilies && <LexicalFamiliesSection items={lesson.lexicalFamilies} />}
    </div>
  );
};
