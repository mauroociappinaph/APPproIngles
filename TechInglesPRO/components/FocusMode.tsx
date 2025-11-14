import React, { useState, useEffect, useRef } from 'react';
import { useAppStore } from '../store/appStore';
import { getSuggestionsForElement } from '../services/geminiService';
import { useApiCall } from '../../hooks/useApiCall';
import { AISuggestions } from '../types';
import { XIcon, LightbulbIcon, SparklesIcon, CheckIcon, ErrorIcon } from './icons';
import LoadingSpinner from './LoadingSpinner';

// --- Helper Functions ---

const generateSelector = (el: HTMLElement | null): string => {
    if (!el || el.tagName === 'BODY') return 'body';
    if (el.id) return `#${el.id}`;

    const parent = el.parentElement;
    if (!parent) return el.tagName.toLowerCase();

    const siblings = Array.from(parent.children);
    const sameTagSiblings = siblings.filter(sibling => sibling.tagName === el.tagName);

    if (sameTagSiblings.length > 1) {
        const index = sameTagSiblings.indexOf(el) + 1;
        return `${generateSelector(parent)} > ${el.tagName.toLowerCase()}:nth-of-type(${index})`;
    } else {
        return `${generateSelector(parent)} > ${el.tagName.toLowerCase()}`;
    }
};

// --- Modal Component ---

interface FocusModeModalProps {
    selector: string;
    suggestions: AISuggestions | null;
    isLoading: boolean;
    error: string | null;
    onClose: () => void;
}

const SuggestionSection: React.FC<{ title: string; suggestions: string[]; icon: React.ReactNode }> = ({ title, suggestions, icon }) => {
    if (!suggestions || suggestions.length === 0) return null;
    return (
        <div>
            <h3 className="font-semibold text-lg text-blue-300 flex items-center gap-2 mb-2">{icon} {title}</h3>
            <ul className="space-y-2 list-disc list-inside text-gray-300">
                {suggestions.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
        </div>
    );
};

const FocusModeModal: React.FC<FocusModeModalProps> = ({ selector, suggestions, isLoading, error, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-gray-800 rounded-xl w-full max-w-2xl p-6 border border-gray-700 shadow-2xl flex flex-col max-h-[80vh]" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4 flex-shrink-0">
                    <h2 className="text-xl font-bold text-white">AI Suggestions</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white"><XIcon /></button>
                </div>
                <div className="bg-gray-900 px-3 py-2 rounded-md mb-4 text-sm font-mono text-pink-300 truncate">{selector}</div>
                <div className="flex-grow overflow-y-auto pr-2 space-y-6">
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400">
                            <LoadingSpinner className="h-8 w-8 border-b-2 border-blue-400" />
                            <p className="mt-4">Analyzing selected element...</p>
                        </div>
                    )}
                    {error && (
                        <div className="p-4 bg-red-900/30 border border-red-700/50 rounded-lg flex items-center gap-3">
                            <ErrorIcon />
                            <p className="text-red-300">{error}</p>
                        </div>
                    )}
                    {suggestions && (
                        <>
                            <SuggestionSection title="Related Features" suggestions={suggestions.relatedFeatures} icon={<LightbulbIcon />} />
                            <SuggestionSection title="Behavior & Interactivity" suggestions={suggestions.behaviorInteractivity} icon={<SparklesIcon />} />
                            <SuggestionSection title="UI & Structural Improvements" suggestions={suggestions.uiStructural} icon={<CheckIcon />} />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- Main Overlay Component ---

const FocusMode: React.FC = () => {
    const { toggleFocusMode } = useAppStore();
    const [highlightedEl, setHighlightedEl] = useState<HTMLElement | null>(null);
    const [highlightStyle, setHighlightStyle] = useState<React.CSSProperties>({ display: 'none' });
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedSelector, setSelectedSelector] = useState('');

    const { data: suggestions, isLoading, error, execute: fetchSuggestions } = useApiCall(getSuggestionsForElement);
    
    // Throttle ref to prevent excessive updates
    const isThrottled = useRef(false);

    const handleMouseMove = (e: MouseEvent) => {
        if (isThrottled.current) return;

        isThrottled.current = true;
        setTimeout(() => {
            isThrottled.current = false;
        }, 100); // Throttle to 100ms

        const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement;
        if (el && el !== highlightedEl && el.closest('#root') && !el.closest('[data-focus-ignore]')) {
            setHighlightedEl(el);
            const rect = el.getBoundingClientRect();
            setHighlightStyle({
                display: 'block',
                width: `${rect.width}px`,
                height: `${rect.height}px`,
                top: `${rect.top}px`,
                left: `${rect.left}px`,
            });
        }
    };

    const handleClick = (e: MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (highlightedEl) {
            const selector = generateSelector(highlightedEl);
            const html = highlightedEl.outerHTML;
            
            setSelectedSelector(selector);
            setIsModalOpen(true);
            
            fetchSuggestions(selector, html);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        toggleFocusMode(); // Exit focus mode when modal is closed
    };
    
    useEffect(() => {
        document.body.style.cursor = 'crosshair';
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('click', handleClick, true);

        return () => {
            document.body.style.cursor = 'default';
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('click', handleClick, true);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [highlightedEl]);

    return (
        <>
            <div 
                className="fixed inset-0 bg-blue-500/10 z-30 pointer-events-none"
                aria-hidden="true"
            ></div>
            <div 
                className="fixed border-2 border-blue-500 rounded-sm z-40 transition-all duration-100 pointer-events-none"
                style={highlightStyle}
                aria-hidden="true"
            >
                <div className="absolute -top-6 left-0 bg-blue-500 text-white text-xs px-2 py-0.5 rounded-t-md font-mono">
                    {highlightedEl?.tagName.toLowerCase()}
                </div>
            </div>
             <div 
                className="fixed top-20 right-6 bg-gray-900/80 backdrop-blur-md text-white px-4 py-2 rounded-lg shadow-xl z-50"
                data-focus-ignore="true"
             >
                <p><strong>Focus Mode</strong>: Click an element to get AI suggestions.</p>
             </div>
            {isModalOpen && (
                <FocusModeModal
                    selector={selectedSelector}
                    suggestions={suggestions}
                    isLoading={isLoading}
                    error={error}
                    onClose={handleCloseModal}
                />
            )}
        </>
    );
};

export default FocusMode;
