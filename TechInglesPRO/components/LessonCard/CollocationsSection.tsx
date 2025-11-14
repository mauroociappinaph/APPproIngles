import React from 'react';
import { Collocation } from '../../types';
import { LinkIcon } from '../icons';

interface CollocationsSectionProps {
    items: Collocation[];
}

export const CollocationsSection: React.FC<CollocationsSectionProps> = ({ items }) => {
    if (!items || items.length === 0) return null;

    return (
        <div>
            <h3 className="font-semibold text-lg text-gray-300 mb-2 flex items-center gap-2">
                <LinkIcon />
                Collocations
            </h3>
            <div className="space-y-3">
                {items.map((item, index) => (
                    <div key={index} className="bg-gray-900/50 p-3 rounded-lg">
                        <p className="font-bold text-blue-300 font-mono">{item.collocation}</p>
                        <p className="text-gray-300 text-sm italic mt-2">e.g., "{item.example}"</p>
                    </div>
                ))}
            </div>
        </div>
    );
};