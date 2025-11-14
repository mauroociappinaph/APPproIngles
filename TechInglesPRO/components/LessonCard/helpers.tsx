import React from 'react';

// Helper to render text with markdown-style bolding
export const renderBoldText = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-blue-300">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};