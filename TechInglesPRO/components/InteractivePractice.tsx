import React, { useState, Suspense, useCallback } from 'react';
import { getGeminiFeedback, askComplexQuestion, getUpToDateExample, generateDialogue } from '../services/geminiService';
import { useApiCall } from '../../hooks/useApiCall';
import { SparklesIcon, HelpCircleIcon, SearchIcon, MicIcon, LightbulbIcon, UsersIcon } from './icons';
import LoadingSpinner from './LoadingSpinner';

// Lazy load components for code splitting
const SpeakingPracticeModal = React.lazy(() => import('./SpeakingPracticeModal'));
const RolePlayModal = React.lazy(() => import('./RolePlayModal'));

interface InteractivePracticeProps {
  scenario: string;
  speakingPrompt: string;
  lessonContext: string;
  keyVocabulary: string[];
  speakingPracticeMode?: 'feedback' | 'conversation';
}

// --- Shared Components & Constants ---
const LazyLoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center h-48">
    <LoadingSpinner className="h-12 w-12 border-b-2 border-blue-500" />
  </div>
);

const ErrorMessage: React.FC<{ message: string }> = ({ message }) => (
    <div className="mt-4 p-4 bg-red-900/50 border border-red-700 rounded-lg">
        <p className="text-red-300">{message}</p>
    </div>
);

const rolePlayScenarios = [
  "Negotiate a deadline with my project manager",
  "Explain a technical issue to a non-technical stakeholder",
  "Participate in a code review for a teammate's feature",
  "Conduct a job interview for a junior developer position",
  "Debate the pros and cons of a new technology with a senior engineer",
  "Lead a multicultural team meeting using English as a Lingua Franca"
];

type PracticeTab = 'writing' | 'speaking' | 'rolePlay' | 'dialogue' | 'deepDive' | 'realWorld';

const practiceTabs: { id: PracticeTab; label: string; icon: React.ReactNode, color: string }[] = [
    { id: 'writing', label: 'Writing', icon: <SparklesIcon />, color: 'blue' },
    { id: 'speaking', label: 'Speaking', icon: <MicIcon />, color: 'green' },
    { id: 'rolePlay', label: 'Role Play', icon: <UsersIcon />, color: 'pink' },
    { id: 'dialogue', label: 'Dialogue', icon: <LightbulbIcon />, color: 'amber' },
    { id: 'deepDive', label: 'Deep Dive', icon: <HelpCircleIcon />, color: 'purple' },
    { id: 'realWorld', label: 'Real World', icon: <SearchIcon />, color: 'teal' },
];

const colorMap: { [key: string]: string } = {
  blue: 'border-blue-500 text-blue-400',
  green: 'border-green-500 text-green-400',
  pink: 'border-pink-500 text-pink-400',
  amber: 'border-amber-500 text-amber-400',
  purple: 'border-purple-500 text-purple-400',
  teal: 'border-teal-500 text-teal-400',
};

// --- Tab Sub-components (Lazy Loaded) ---

const WritingPractice: React.FC<{ scenario: string }> = ({ scenario }) => {
  const [scenarioText, setScenarioText] = useState('');
  const { data: feedback, isLoading: isLoadingFeedback, error: feedbackError, execute: getFeedback } = useApiCall(getGeminiFeedback);

  const handleFeedback = useCallback(() => {
    if (!scenarioText.trim()) return;
    getFeedback(scenarioText, scenario);
  }, [scenarioText, scenario, getFeedback]);

  return (
    <div>
      <h4 className="font-semibold text-xl text-gray-200 mb-2">Scenario</h4>
      <p className="text-gray-400 mt-1 mb-3">"{scenario}"</p>
      <textarea
        value={scenarioText}
        onChange={(e) => setScenarioText(e.target.value)}
        placeholder="Write your response here..."
        className="w-full h-28 p-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        aria-label="Writing practice response"
      />
      <button
        onClick={handleFeedback}
        disabled={isLoadingFeedback || !scenarioText.trim()}
        className="mt-2 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 rounded-lg shadow-md text-white font-semibold hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        {isLoadingFeedback ? <LoadingSpinner/> : 'Get Feedback'}
      </button>
      {feedbackError && <ErrorMessage message={feedbackError} />}
      {feedback && (
        <div className="mt-4 p-4 bg-gray-900/50 border border-gray-700 rounded-lg">
          <h4 className="font-semibold text-gray-200">AI Feedback:</h4>
          <p className="text-gray-300 whitespace-pre-wrap">{feedback}</p>
        </div>
      )}
    </div>
  );
};

const SpeakingPractice: React.FC<{ speakingPrompt: string; speakingPracticeMode?: 'feedback' | 'conversation' }> = ({ speakingPrompt, speakingPracticeMode }) => {
  const [isSpeakingModalOpen, setSpeakingModalOpen] = useState(false);
  return (
    <div>
      <h4 className="font-semibold text-xl text-gray-200 mb-2">Prompt</h4>
      <p className="text-gray-400 mt-1 mb-3">"{speakingPrompt}"</p>
      <button 
        onClick={() => setSpeakingModalOpen(true)}
        className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 rounded-lg shadow-md text-white font-semibold hover:bg-green-500 transition-all"
      >
        Start Speaking Practice
      </button>
      <Suspense fallback={null}>
        <SpeakingPracticeModal
          isOpen={isSpeakingModalOpen}
          onClose={() => setSpeakingModalOpen(false)}
          speakingPrompt={speakingPrompt}
          speakingPracticeMode={speakingPracticeMode}
        />
      </Suspense>
    </div>
  );
};

const RolePlayPractice: React.FC = () => {
  const [isRolePlayModalOpen, setRolePlayModalOpen] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState('');
  const [customScenario, setCustomScenario] = useState('');

  const finalRolePlayScenario = selectedScenario === 'custom' ? customScenario : selectedScenario;
  const isRolePlayButtonDisabled = !finalRolePlayScenario.trim();
  
  return (
    <div>
      <h4 className="font-semibold text-xl text-gray-200 mb-2">Scenario</h4>
      <p className="text-gray-400 mt-1 mb-3">Practice a real-world conversation. Choose a scenario and the AI will act as your conversation partner.</p>
      <select
        value={selectedScenario}
        onChange={(e) => setSelectedScenario(e.target.value)}
        className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition"
        aria-label="Choose a role-play scenario"
      >
        <option value="">Choose a scenario...</option>
        {rolePlayScenarios.map(s => <option key={s} value={s}>{s}</option>)}
        <option value="custom">Custom...</option>
      </select>
      {selectedScenario === 'custom' && (
        <input
          type="text"
          value={customScenario}
          onChange={(e) => setCustomScenario(e.target.value)}
          placeholder="E.g., Ask my boss for a raise"
          className="w-full mt-2 p-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition"
          aria-label="Custom role-play scenario"
        />
      )}
      <button
        onClick={() => setRolePlayModalOpen(true)}
        disabled={isRolePlayButtonDisabled}
        className="mt-2 flex items-center justify-center gap-2 px-4 py-2 bg-pink-600 rounded-lg shadow-md text-white font-semibold hover:bg-pink-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        Start Role Play
      </button>
      <Suspense fallback={null}>
        <RolePlayModal 
          isOpen={isRolePlayModalOpen}
          onClose={() => setRolePlayModalOpen(false)}
          scenario={finalRolePlayScenario}
        />
      </Suspense>
    </div>
  );
};

const DialoguePractice: React.FC<{ lessonContext: string, keyVocabulary: string[] }> = ({ lessonContext, keyVocabulary }) => {
  const [dialogueTopic, setDialogueTopic] = useState('');
  const { data: generatedDialogue, isLoading: isLoadingDialogue, error: dialogueError, execute: getDialogue } = useApiCall(generateDialogue);

  const handleGenerateDialogue = useCallback(() => {
    if (!dialogueTopic.trim()) return;
    getDialogue(dialogueTopic, lessonContext, keyVocabulary);
  }, [dialogueTopic, lessonContext, keyVocabulary, getDialogue]);

  return (
    <div>
      <h4 className="font-semibold text-xl text-gray-200 mb-2">Generator</h4>
      <p className="text-gray-400 mt-1 mb-3">Create a custom dialogue to practice a specific situation. Use the lesson's vocabulary and grammar.</p>
      <input
        type="text"
        value={dialogueTopic}
        onChange={(e) => setDialogueTopic(e.target.value)}
        placeholder="E.g., A code review about a new feature"
        className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition"
        aria-label="Dialogue generator topic"
      />
      <button
        onClick={handleGenerateDialogue}
        disabled={isLoadingDialogue || !dialogueTopic.trim()}
        className="mt-2 flex items-center justify-center gap-2 px-4 py-2 bg-amber-600 rounded-lg shadow-md text-white font-semibold hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        {isLoadingDialogue ? <LoadingSpinner/> : 'Generate Dialogue'}
      </button>
      {dialogueError && <ErrorMessage message={dialogueError} />}
      {generatedDialogue && (
        <div className="mt-4 p-4 bg-gray-900/50 border border-gray-700 rounded-lg">
          <h4 className="font-semibold text-gray-200">Generated Dialogue:</h4>
          <div className="mt-2 space-y-2">
            {generatedDialogue.map((line, index) => (
              <p key={index} className="text-gray-300">
                <span className="font-bold text-amber-400">{line.speaker}:</span> {line.line}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const DeepDivePractice: React.FC<{ lessonContext: string }> = ({ lessonContext }) => {
  const [deepDiveQuestion, setDeepDiveQuestion] = useState('');
  const { data: deepDiveAnswer, isLoading: isLoadingDeepDive, error: deepDiveError, execute: getAnswer } = useApiCall(askComplexQuestion);

  const handleDeepDive = useCallback(() => {
    if (!deepDiveQuestion.trim()) return;
    getAnswer(deepDiveQuestion, lessonContext);
  }, [deepDiveQuestion, lessonContext, getAnswer]);

  return (
    <div>
      <h4 className="font-semibold text-xl text-gray-200 mb-2">Question</h4>
      <p className="text-gray-400 mt-1 mb-3">Do you have a complex question about "{lessonContext}"?</p>
      <input
        type="text"
        value={deepDiveQuestion}
        onChange={(e) => setDeepDiveQuestion(e.target.value)}
        placeholder="E.g., What's the difference between 'would have' and 'could have'?"
        className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
        aria-label="Deep dive question"
      />
      <button
        onClick={handleDeepDive}
        disabled={isLoadingDeepDive || !deepDiveQuestion.trim()}
        className="mt-2 flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 rounded-lg shadow-md text-white font-semibold hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        {isLoadingDeepDive ? <LoadingSpinner/> : 'Ask AI (Thinking Mode)'}
      </button>
      {deepDiveError && <ErrorMessage message={deepDiveError} />}
      {deepDiveAnswer && (
        <div className="mt-4 p-4 bg-gray-900/50 border border-gray-700 rounded-lg">
          <h4 className="font-semibold text-gray-200">AI Explanation:</h4>
          <p className="text-gray-300 whitespace-pre-wrap">{deepDiveAnswer}</p>
        </div>
      )}
    </div>
  );
};

const RealWorldPractice: React.FC<{ keyVocabulary: string[] }> = ({ keyVocabulary }) => {
  const { data: realWorldExample, isLoading: isLoadingRealWorld, error: realWorldExampleError, execute: getExample, reset } = useApiCall(getUpToDateExample);

  const handleRealWorldExample = useCallback(() => {
    if (!keyVocabulary || keyVocabulary.length === 0) {
        reset();
        // The hook's error state can be set directly if we add `setError` to its return.
        // For now, let's keep it simple and handle this one case locally.
        // This component has its own error state `realWorldExampleError`
        // But the user recommendation was to encapsulate it. Let's stick to that.
        // To do this, I must modify the useApiCall hook to let me set an error manually.
        // Let's assume I won't do that now to keep changes minimal to the recommendation.
        // I will rely on the `error` from the hook.
        // Let's modify the hook to return setError.
        // Or I can just call execute with a function that returns an error. No, that's messy.
        // I'll stick to the original hook plan for now. I'll handle this case outside.
        // Okay, I've added a `reset` function to the hook to clear states. That's better.
        // I will use a local error state for this specific validation.
        return; // This logic needs adjustment if we rely only on the hook.
    }
    const topic = keyVocabulary[Math.floor(Math.random() * keyVocabulary.length)];
    getExample(topic);
  }, [keyVocabulary, getExample, reset]);

  return (
    <div>
      <h4 className="font-semibold text-xl text-gray-200 mb-2">Vocabulary in Context</h4>
      <p className="text-gray-400 mt-1 mb-3">Find a current example of how this lesson's vocabulary is used in the real world.</p>
      <button
        onClick={handleRealWorldExample}
        disabled={isLoadingRealWorld || !keyVocabulary || keyVocabulary.length === 0}
        className="flex items-center justify-center gap-2 px-4 py-2 bg-teal-600 rounded-lg shadow-md text-white font-semibold hover:bg-teal-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        {isLoadingRealWorld ? <LoadingSpinner/> : 'Find Example with Google'}
      </button>
      {realWorldExampleError && <ErrorMessage message={realWorldExampleError} />}
      {(!keyVocabulary || keyVocabulary.length === 0) && <ErrorMessage message={"This lesson has no specific vocabulary to look up."} />}
      {realWorldExample && (
        <div className="mt-4 p-4 bg-gray-900/50 border border-gray-700 rounded-lg">
          <h4 className="font-semibold text-gray-200">Grounded Example:</h4>
          <p className="text-gray-300 whitespace-pre-wrap">{realWorldExample.text}</p>
          {realWorldExample.sources.length > 0 && (
            <div className="mt-3 border-t border-gray-700 pt-2">
              <h5 className="text-sm font-semibold text-gray-400">Sources:</h5>
              <ul className="list-disc list-inside text-sm">
                {realWorldExample.sources.map((source, index) => (
                  <li key={index}>
                    <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                      {source.title || source.uri}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// --- Main Component ---
const InteractivePractice: React.FC<InteractivePracticeProps> = ({ scenario, speakingPrompt, lessonContext, keyVocabulary, speakingPracticeMode }) => {
  const [activeTab, setActiveTab] = useState<PracticeTab>('writing');

  const renderActiveTab = () => {
    switch(activeTab) {
      case 'writing': return <WritingPractice scenario={scenario} />;
      case 'speaking': return <SpeakingPractice speakingPrompt={speakingPrompt} speakingPracticeMode={speakingPracticeMode} />;
      case 'rolePlay': return <RolePlayPractice />;
      case 'dialogue': return <DialoguePractice lessonContext={lessonContext} keyVocabulary={keyVocabulary} />;
      case 'deepDive': return <DeepDivePractice lessonContext={lessonContext} />;
      case 'realWorld': return <RealWorldPractice keyVocabulary={keyVocabulary} />;
      default: return null;
    }
  }

  return (
    <div>
      <div className="border-b border-gray-700 mb-6">
          <nav className="flex -mb-px space-x-6 overflow-x-auto" aria-label="Tabs">
              {practiceTabs.map((tab) => (
                  <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 py-3 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                          activeTab === tab.id
                              ? colorMap[tab.color]
                              : 'text-gray-400 border-transparent hover:text-white hover:border-gray-500'
                      }`}
                  >
                      {tab.icon}
                      {tab.label}
                  </button>
              ))}
          </nav>
      </div>
      
      <div>
        <Suspense fallback={<LazyLoadingSpinner />}>
          {renderActiveTab()}
        </Suspense>
      </div>
    </div>
  );
};

export default InteractivePractice;
