import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { askAI, suggestedQuestions, type Message, type AIResponse } from '../services/aiService';
import { useTranslation } from 'react-i18next';

interface AskAIModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const AskAIModal: React.FC<AskAIModalProps> = ({ isOpen, onClose }) => {
    const { t } = useTranslation();
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Focus input when modal opens
    useEffect(() => {
        if (isOpen) {
            inputRef.current?.focus();
        }
    }, [isOpen]);

    const handleSubmit = async (question: string) => {
        if (!question.trim() || isLoading) return;

        // Add user message
        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: question,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            // Get AI response
            const response: AIResponse = await askAI(question);

            // Add AI message
            const aiMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: response.answer,
                timestamp: new Date(),
                sources: response.sources
            };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error('AI request failed:', error);
            // Add error message
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: t('askAI.error'),
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSuggestedQuestion = (question: string) => {
        setInput(question);
        handleSubmit(question);
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-background border border-border rounded-lg shadow-2xl w-full max-w-3xl max-h-[80vh] flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-border">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">✨</span>
                        <h2 className="text-lg font-semibold text-foreground">{t('askAI.title')}</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-muted-foreground hover:text-foreground transition-colors p-1"
                        aria-label="Close"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.length === 0 ? (
                        <div className="text-center py-8">
                            <div className="text-4xl mb-4">💬</div>
                            <h3 className="text-lg font-medium text-foreground mb-2">{t('askAI.emptyStateTitle')}</h3>
                            <p className="text-sm text-muted-foreground mb-6">{t('askAI.emptyStateSubtitle')}</p>

                            {/* Suggested Questions */}
                            <div className="max-w-xl mx-auto">
                                <p className="text-sm font-medium text-foreground mb-3 text-left">{t('askAI.suggestedQuestions')}:</p>
                                <div className="grid gap-2">
                                    {suggestedQuestions.map((question, index) => (
                                        <button
                                            key={index}
                                            onClick={() => handleSuggestedQuestion(question)}
                                            className="text-left px-4 py-2 bg-secondary hover:bg-secondary/80 rounded-md text-sm text-foreground transition-colors"
                                        >
                                            {question}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <>
                            {messages.map((message) => (
                                <div
                                    key={message.id}
                                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] rounded-lg p-4 ${message.role === 'user'
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-secondary text-foreground'
                                            }`}
                                    >
                                        {message.role === 'assistant' ? (
                                            <div className="prose prose-sm max-w-none dark:prose-invert">
                                                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                    {message.content}
                                                </ReactMarkdown>

                                                {message.sources && message.sources.length > 0 && (
                                                    <div className="mt-4 pt-3 border-t border-border/50">
                                                        <p className="text-xs font-semibold mb-2">📚 {t('askAI.sources')}:</p>
                                                        <ul className="text-xs space-y-1">
                                                            {message.sources.map((source, idx) => (
                                                                <li key={idx}>• {source.title}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}

                                                <div className="flex gap-2 mt-3">
                                                    <button
                                                        onClick={() => copyToClipboard(message.content)}
                                                        className="text-xs px-2 py-1 bg-background/50 hover:bg-background rounded transition-colors"
                                                        title="Copy answer"
                                                    >
                                                        {t('askAI.copy')}
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <p className="text-sm">{message.content}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="bg-secondary rounded-lg p-4">
                                        <div className="flex items-center gap-2">
                                            <div className="flex gap-1">
                                                <div className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                                <div className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                                <div className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                            </div>
                                            <span className="text-sm text-muted-foreground">{t('askAI.thinking')}</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </>
                    )}
                </div>

                {/* Input */}
                <div className="p-4 border-t border-border">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleSubmit(input);
                        }}
                        className="flex gap-2"
                    >
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={t('askAI.placeholder')}
                            className="flex-1 px-4 py-2 bg-secondary border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || isLoading}
                            className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                        >
                            {t('askAI.send')}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export const AskAIButton: React.FC<{ onClick: () => void }> = ({ onClick }) => {
    const { t } = useTranslation();

    return (
        <button
            onClick={onClick}
            className="group relative flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-full hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 overflow-hidden bg-[length:200%_auto] animate-gradient min-w-[130px] justify-center"
        >
            {/* Auto-playing Shimmer effect */}
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_3s_infinite]">
                <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12" />
            </div>

            <div className="relative flex items-center gap-2">
                <div className="relative">
                    <svg
                        className="w-5 h-5 animate-shake"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9h.01M15 9h.01" />
                    </svg>
                    {/* Constant subtle pulse ring */}
                    <div className="absolute -inset-2 bg-white/20 rounded-full animate-ping-slow opacity-75" />
                </div>
                <span className="font-medium tracking-wide">{t('askAI.button')}</span>
            </div>

            <style>{`
                @keyframes shake {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(-10deg); }
                    75% { transform: rotate(10deg); }
                }
                @keyframes shimmer {
                    0% { transform: translateX(-150%); }
                    50% { transform: translateX(150%); }
                    100% { transform: translateX(150%); }
                }
                @keyframes ping-slow {
                    75%, 100% { transform: scale(2); opacity: 0; }
                }
                @keyframes gradient {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .animate-shake {
                    animation: shake 3s ease-in-out infinite;
                }
                .animate-gradient {
                    animation: gradient 3s ease infinite;
                }
                .animate-ping-slow {
                    animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
                }
            `}</style>
        </button>
    );
};
