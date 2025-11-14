import React from 'react';
import { LexicalFamilyMember } from '../../types';
import { LibraryIcon } from '../icons';

interface LexicalFamiliesSectionProps {
    items: LexicalFamilyMember[];
}

export const LexicalFamiliesSection: React.FC<LexicalFamiliesSectionProps> = ({ items }) => {
    if (!items || items.length === 0) return null;

    return (
        <div>
            <h3 className="font-semibold text-lg text-gray-300 mb-2 flex items-center gap-2">
                <LibraryIcon />
                Lexical Families
            </h3>
            <div className="bg-gray-900/50 p-3 rounded-lg space-y-3">
                {items.map((item, index) => (
                    <div key={index}>
                        <p className="font-bold text-blue-300 font-mono">
                            {item.form} <span className="text-xs text-gray-400 font-sans italic">({item.type})</span>
                        </p>
                        <p className="text-gray-300 text-sm italic">e.g., "{item.example}"</p>
                    </div>
                ))}
            </div>
        </div>
    );
};