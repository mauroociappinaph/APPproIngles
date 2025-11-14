import React, { useState, useEffect, useRef } from 'react';
import { useChatStore, Message } from '../../store/chatStore';
import { getChatbotResponse } from '../../services/geminiService';
import { SendIcon, ChatBubbleIcon, XIcon } from './icons';
import { Content } from '@google/genai';

const Chatbot: React.FC = () => {
    const { isOpen, toggleChat, messages, isLoading, addMessage, setLoading, currentContext } = useChatStore();
    const [userInput, setUserInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isLoading, isOpen]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading) return;

        const userMessage: Message = { sender: 'user', text: userInput };
        addMessage(userMessage);
        setLoading(true);
        setUserInput('');

        const history: Content[] = [...messages, userMessage].map(msg => ({
            role: msg.sender === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }],
        }));

        const result = await getChatbotResponse(history, currentContext);
        
        const aiMessage: Message = {
            sender: 'ai',
            text: result.data || result.error || "Something went wrong.",
        };
        addMessage(aiMessage);
        setLoading(false);
    };

    return (
        <>
            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-24 right-6 w-80 h-[60vh] max-h-[500px] bg-gray-800/80 backdrop-blur-md border border-gray-700/50 rounded-xl shadow-2xl flex flex-col z-40">
                    {/* Header */}
                    <header className="flex items-center justify-between p-4 border-b border-gray-700 flex-shrink-0">
                        <h3 className="text-lg font-bold text-white">AI Assistant</h3>
                        <button onClick={toggleChat} className="text-gray-400 hover:text-white" aria-label="Close chat">
                            <XIcon />
                        </button>
                    </header>

                    {/* Messages */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold text-sm flex-shrink-0">AI</div>}
                                <div className={`max-w-xs p-3 rounded-2xl ${
                                    msg.sender === 'user'
                                        ? 'bg-blue-600 text-white rounded-br-none'
                                        : 'bg-gray-700 text-gray-200 rounded-bl-none'
                                }`}>
                                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex items-end gap-2 justify-start">
                                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold text-sm flex-shrink-0">AI</div>
                                <div className="p-3 rounded-2xl bg-gray-700 text-gray-200 rounded-bl-none">
                                    <div className="flex items-center justify-center space-x-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Form */}
                    <footer className="p-4 border-t border-gray-700 flex-shrink-0">
                        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                            <input
                                type="text"
                                value={userInput}
                                onChange={(e) => setUserInput(e.target.value)}
                                placeholder="Ask me anything..."
                                className="flex-1 w-full px-4 py-2 bg-gray-900 border border-gray-600 rounded-full text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                autoComplete="off"
                                disabled={isLoading}
                            />
                            <button
                                type="submit"
                                disabled={!userInput.trim() || isLoading}
                                className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                aria-label="Send message"
                            >
                                <SendIcon />
                            </button>
                        </form>
                    </footer>
                </div>
            )}
            
            {/* Toggle Button */}
            {!isOpen && (
                <button
                    onClick={toggleChat}
                    className="fixed bottom-6 right-6 p-4 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-500 transition-transform hover:scale-110 z-40"
                    aria-label="Open chat"
                >
                    <ChatBubbleIcon />
                </button>
            )}
        </>
    );
};

export default Chatbot;