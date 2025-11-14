import React, { useState } from 'react';
import { AccentLabItem } from '../../types';
import AudioPlayer from '../AudioPlayer';

interface AccentLabProps {
    labItems: AccentLabItem[];
}

export const AccentLab: React.FC<AccentLabProps> = React.memo(({ labItems }) => {
    const [activeFilter, setActiveFilter] = useState<string>('All');

    // Create a unique, cleaned-up list of accents for the filter buttons
    const uniqueAccents = ['All', ...Array.from(new Set(labItems.map(item => item.accent.split(' (')[0])))];

    const filteredItems = activeFilter === 'All'
        ? labItems
        : labItems.filter(item => item.accent.startsWith(activeFilter));

    return (
        <>
            <p className="text-gray-400 mt-1 mb-4">Familiarize yourself with English accents from around the world. Filter by accent to compare.</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
                {uniqueAccents.map(accent => (
                    <button
                        key={accent}
                        onClick={() => setActiveFilter(accent)}
                        className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${
                            activeFilter === accent
                                ? 'bg-pink-500 text-white shadow-md'
                                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                        aria-pressed={activeFilter === accent}
                    >
                        {accent}
                    </button>
                ))}
            </div>

            <div className="space-y-4">
                {filteredItems.map((item, index) => {
                    return (
                        <div key={index} className="bg-gray-900/50 p-4 rounded-lg">
                            <p className="font-semibold text-pink-300">{item.accent}</p>
                            <p className="text-sm text-gray-400 mb-2">{item.speakerBio}</p>
                            <AudioPlayer src={item.audioSrc} key={item.audioSrc} />
                            <details className="mt-2">
                                <summary className="text-sm text-gray-400 cursor-pointer hover:text-white">Show transcript</summary>
                                <p className="text-sm text-gray-300 italic mt-1 p-2 bg-gray-900 rounded">{item.transcript}</p>
                            </details>
                        </div>
                    );
                })}
            </div>
        </>
    );
});