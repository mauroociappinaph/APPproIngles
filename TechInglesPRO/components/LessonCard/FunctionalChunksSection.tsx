import React from 'react';
import { FunctionalChunks } from '../../types';

interface FunctionalChunksSectionProps {
    data: FunctionalChunks;
}

export const FunctionalChunksSection: React.FC<FunctionalChunksSectionProps> = ({ data }) => {
    return (
        <div className="space-y-3">
            {data.chunks.map((item, index) => (
                <div key={index} className="bg-gray-900/50 p-3 rounded-lg">
                    <p className="font-semibold text-amber-300">"{item.chunk}"</p>
                    <p className="text-gray-400 text-sm mt-1">{item.usage}</p>
                </div>
            ))}
        </div>
    );
};