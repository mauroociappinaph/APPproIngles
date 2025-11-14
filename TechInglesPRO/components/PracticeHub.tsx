import React from 'react';
import InteractivePractice from './InteractivePractice';
import { useChatStore } from '../../store/chatStore';

const PracticeHub: React.FC = () => {
  const { setContext } = useChatStore();

  React.useEffect(() => {
    setContext('The user is in the Practice Hub, focusing on general English exercises.');
  }, [setContext]);

  // Dummy props for the generic practice hub
  const genericProps = {
    scenario: "Introduce yourself and your technical skills in a job interview.",
    speakingPrompt: "Tell me about a challenging project you've worked on.",
    lessonContext: "General Professional English",
    keyVocabulary: ["teamwork", "deadline", "feature", "bug", "deployment"],
    speakingPracticeMode: 'conversation' as 'conversation',
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white">Practice Hub</h1>
        <p className="text-lg text-gray-400 mt-3 max-w-2xl">
          Hone your skills with focused exercises. Choose any practice type to get started.
        </p>
      </div>
      <div className="bg-gray-800/70 border border-gray-700/50 rounded-xl shadow-2xl p-6 space-y-8 backdrop-blur-sm">
        <InteractivePractice {...genericProps} />
      </div>
    </div>
  );
};

export default PracticeHub;