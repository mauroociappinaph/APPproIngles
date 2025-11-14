import React from 'react';
import { GrammarFocus } from '../../types';
import { ArrowRightIcon } from '../icons';
import { renderBoldText } from './helpers';
import { CodeSnippet } from './CodeSnippet';
import { CommonMistakes } from './CommonMistakes';
import { GrammarExercise } from './GrammarExercise';

interface GrammarSectionProps {
  grammar: GrammarFocus;
}

export const GrammarSection: React.FC<GrammarSectionProps> = React.memo(({ grammar }) => (
  <>
    <p className="text-gray-300 mb-4 whitespace-pre-wrap">{renderBoldText(grammar.explanation)}</p>
    
    {grammar.rules && (
      <div className="bg-gray-900/50 p-4 rounded-lg my-4 border border-gray-700">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2">
          {grammar.rules.map((rule, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="text-gray-300 font-mono text-sm">{rule.from}</span>
              <ArrowRightIcon />
              <span className="text-blue-300 font-mono text-sm font-semibold">{rule.to}</span>
            </div>
          ))}
        </div>
      </div>
    )}

    <div className="space-y-2">
      {grammar.examples.map((ex, index) => {
        // Remove markdown bolding before passing to code snippet
        const cleanCode = ex.replace(/\*\*/g, '');
        return <CodeSnippet key={index} code={cleanCode} />;
      })}
    </div>

    {grammar.commonMistakes && <CommonMistakes mistakes={grammar.commonMistakes} />}
    {grammar.interactiveExercise && <GrammarExercise exercise={grammar.interactiveExercise} />}
  </>
));