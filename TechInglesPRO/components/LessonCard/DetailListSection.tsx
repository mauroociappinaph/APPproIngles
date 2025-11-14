import React from 'react';
import { DetailItem } from '../../types';

interface DetailListSectionProps {
  items: DetailItem[];
  title: string;
}

export const DetailListSection: React.FC<DetailListSectionProps> = ({ items, title }) => {
  if (!items || items.length === 0) return null;

  return (
    <div>
      <h3 className="font-semibold text-lg text-gray-300 mb-2">{title}</h3>
      <div className="space-y-3">
        {items.map((item, index) => {
          const explanationText = item.explanation;
          const isRecycled = explanationText.startsWith('(Recycled)');
          const cleanExplanation = isRecycled ? explanationText.replace('(Recycled) ', '') : explanationText;

          return (
            <div key={index} className="bg-gray-900/50 p-3 rounded-lg relative overflow-hidden">
               {isRecycled && (
                <span className="absolute top-2 right-2 text-xs bg-teal-800/70 text-teal-300 px-2 py-0.5 rounded-full font-semibold">Recycled</span>
              )}
              <div className="flex items-baseline gap-2 flex-wrap">
                <p className="font-bold text-blue-300 font-mono">{item.item}</p>
                {item.pronunciation && (
                  <p className="text-sm text-gray-400 font-sans italic">{item.pronunciation}</p>
                )}
              </div>
              <p className="text-gray-400 text-sm mt-1">{cleanExplanation}</p>
              <p className="text-gray-300 text-sm italic mt-2">e.g., "{item.example}"</p>
            </div>
          )
        })}
      </div>
    </div>
  );
};