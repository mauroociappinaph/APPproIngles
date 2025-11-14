import React from 'react';
import { PronunciationClinic as PronunciationClinicType } from '../../types';

interface PronunciationClinicProps {
    clinic: PronunciationClinicType;
}

export const PronunciationClinic: React.FC<PronunciationClinicProps> = ({ clinic }) => (
    <>
        <p className="text-gray-400 mt-1 mb-4">{clinic.explanation}</p>
        <div className="space-y-3">
            {clinic.examples.map((ex, index) => (
                <div key={index} className="bg-gray-900/50 p-3 rounded-lg">
                    <p className="font-bold text-green-300 font-mono text-lg">{ex.term}</p>
                    <p className="text-gray-400 text-sm italic">{ex.phonetic}</p>
                    <p className="text-gray-300 text-sm mt-2">{ex.tip}</p>
                </div>
            ))}
        </div>
    </>
);