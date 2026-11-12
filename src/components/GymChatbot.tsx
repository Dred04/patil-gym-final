import React, { useState, useRef, useEffect } from 'react';
import { GYM_DETAILS } from '../data/gymData';
import { PatilGymLogo } from './PatilGymLogo';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  Phone, 
  MessageCircle, 
  MapPin, 
  RotateCcw, 
  Bot, 
  User, 
  Clock, 
  Maximize2, 
  Minimize2,
  Zap,
  Cpu
} from 'lucide-react';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  modelUsed?: string;
}

interface GymChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

const PRESET_QUESTIONS = [
  "What are the morning and evening batch hours?",
  "What free weights and machines do you have?",
  "How do I reach the gym in Dharwad?",
  "Can you suggest a warmup before heavy squats?"
];

export const GymChatbot: React.FC<GymChatbotProps> = ({ isOpen, onClose, onOpen }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'model',
      text: "Namaskara! I'm Coach Patil, the AI training assistant for Patil's Fitness Gym in Dharwad. How can I help your fitness journey today? Feel free to ask about our batches (6:00–9:00 AM & 6:00–9:30 PM), workout equipment, or finding our floor near Murgamath.",
      timestamp: 'Just now',
    }
  ]);
  
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState<'gemini-3.5-flash' | 'gemini-3.1-flash-lite' | 'gemini-3.1-pro-preview'>('gemini-3.5-flash');
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      // focus input when opened on desktop
      if (window.innerWidth > 768) {
        setTimeout(() => inputRef.current?.focus(), 150);
      }
    }
  }, [isOpen, messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Update conversation thread
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputText('');
    setIsLoading(true);

    try {
      // Send conversation history to the server-side proxy
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: updatedMessages.slice(-20).map(m => ({
            role: m.role,
            text: m.text.slice(0, 1500),
          })),
          model: selectedModel,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get answer');
      }

      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'model',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelUsed: data.modelUsed,
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (err: any) {
      const errorMessage: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        role: 'model',
        text: "I couldn't reach the coaching server just now. You can always message us directly on WhatsApp (+91 74835 82862) or call the gym for instant assistance.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        role: 'model',
        text: "Conversation refreshed. Ask anything about Patil's Fitness Gym in Dharwad or your workout routine!",
        timestamp: 'Just now',
      }
    ]);
  };

  return (
    <>
      {/* Floating Launcher Button (positioned above mobile action bar) */}
      {!isOpen && (
        <button
          onClick={onOpen}
          className="fixed bottom-20 md:bottom-5 right-3 sm:right-5 z-40 group flex items-center gap-2 px-3 py-2 rounded-full bg-neutral-900/95 border border-amber-500/50 hover:border-amber-400 text-white shadow-[0_4px_18px_rgba(245,158,11,0.22)] hover:shadow-[0_6px_24px_rgba(245,158,11,0.35)] transition-all transform hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-md"
          aria-label="Ask Coach Patil - AI Gym Assistant"
        >
          <div className="relative">
            <PatilGymLogo size={20} className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-neutral-900 animate-pulse" />
          </div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold leading-none">
            Coach AI
          </span>
          <Sparkles className="w-3.5 h-3.5 text-amber-400 group-hover:rotate-12 transition-transform" />
        </button>
      )}

      {/* Main Chat Drawer / Dialog */}
      {isOpen && (
        <div 
          className={`fixed z-50 transition-all duration-300 ${
            isExpanded
              ? 'inset-3 sm:inset-6 md:inset-12'
              : 'bottom-16 md:bottom-5 right-3 sm:right-5 w-[calc(100vw-24px)] max-w-[340px] sm:w-[350px] h-[430px] sm:h-[460px] max-h-[calc(100vh-96px)]'
          } flex flex-col rounded-xl bg-neutral-950 border border-neutral-800 shadow-[0_16px_48px_rgba(0,0,0,0.8)] overflow-hidden animate-in fade-in zoom-in-95 duration-200`}
          role="dialog"
          aria-modal="true"
          aria-label="Coach Patil AI Chatbot"
        >
          {/* Header */}
          <div className="px-3 py-2.5 bg-neutral-900/90 border-b border-neutral-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="relative">
                <PatilGymLogo size={28} className="w-7 h-7" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-neutral-900" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white leading-none">
                    Coach Patil
                  </h3>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold leading-none">
                    AI
                  </span>
                </div>
                <p className="text-[10px] text-neutral-400 flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  <span>Patil's Fitness Gym</span>
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-0.5 text-neutral-400">
              <button
                onClick={handleClearChat}
                className="p-1 hover:text-white hover:bg-neutral-800 rounded-md transition-colors cursor-pointer"
                title="Reset conversation"
                aria-label="Reset chat conversation"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="hidden sm:inline-flex p-1 hover:text-white hover:bg-neutral-800 rounded-md transition-colors cursor-pointer"
                title={isExpanded ? 'Restore size' : 'Expand window'}
                aria-label={isExpanded ? 'Restore window size' : 'Expand window'}
              >
                {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={onClose}
                className="p-1 hover:text-white hover:bg-neutral-800 rounded-md transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Model Switcher Bar */}
          <div className="px-3 py-1.5 bg-neutral-950 border-b border-neutral-800/80 flex items-center justify-between text-[11px] text-neutral-400">
            <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 flex items-center gap-1">
              <Cpu className="w-2.5 h-2.5 text-amber-500" />
              Model:
            </span>
            <div className="flex items-center gap-1 bg-neutral-900 p-0.5 rounded-md border border-neutral-800">
              <button
                onClick={() => setSelectedModel('gemini-3.5-flash')}
                className={`px-1.5 py-0.5 rounded text-[9px] font-semibold transition-all cursor-pointer ${
                  selectedModel === 'gemini-3.5-flash'
                    ? 'bg-amber-500 text-neutral-950 font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="General tasks (Recommended)"
              >
                3.5 Flash
              </button>
              <button
                onClick={() => setSelectedModel('gemini-3.1-flash-lite')}
                className={`px-1.5 py-0.5 rounded text-[9px] font-semibold transition-all cursor-pointer ${
                  selectedModel === 'gemini-3.1-flash-lite'
                    ? 'bg-amber-500 text-neutral-950 font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="Fast tasks"
              >
                3.1 Lite
              </button>
              <button
                onClick={() => setSelectedModel('gemini-3.1-pro-preview')}
                className={`px-1.5 py-0.5 rounded text-[9px] font-semibold transition-all cursor-pointer ${
                  selectedModel === 'gemini-3.1-pro-preview'
                    ? 'bg-amber-500 text-neutral-950 font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="Complex tasks / Detailed Programming"
              >
                3.1 Pro
              </button>
            </div>
          </div>

          {/* Scrollable Message Thread */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 athletic-stripe">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-center gap-1 text-[9px] text-neutral-500 mb-1 px-1 font-mono">
                    {isUser ? (
                      <>
                        <span>You</span>
                        <span>·</span>
                        <span>{msg.timestamp}</span>
                      </>
                    ) : (
                      <>
                        <PatilGymLogo size={12} className="w-3 h-3" />
                        <span>Coach Patil</span>
                        {msg.modelUsed && (
                          <span className="text-amber-500">[{msg.modelUsed.replace('gemini-', '')}]</span>
                        )}
                        <span>·</span>
                        <span>{msg.timestamp}</span>
                      </>
                    )}
                  </div>

                  <div
                    className={`max-w-[88%] rounded-xl p-2.5 text-xs leading-relaxed ${
                      isUser
                        ? 'bg-amber-500 text-neutral-950 font-medium rounded-tr-xs shadow-md'
                        : 'bg-neutral-900 border border-neutral-800 text-neutral-200 rounded-tl-xs shadow-lg'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.text}</div>

                    {/* Smart Quick Contact Shortcuts on Model replies */}
                    {!isUser && (
                      <div className="mt-2 pt-2 border-t border-neutral-800/80 flex flex-wrap gap-1.5">
                        <a
                          href={GYM_DETAILS.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-800 text-[9px] font-semibold transition-colors"
                        >
                          <MessageCircle className="w-2.5 h-2.5" />
                          <span>WhatsApp</span>
                        </a>
                        <a
                          href={`tel:${GYM_DETAILS.phoneRaw}`}
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-300 border border-neutral-700 text-[9px] font-semibold transition-colors"
                        >
                          <Phone className="w-2.5 h-2.5 text-amber-400" />
                          <span>Call</span>
                        </a>
                        <a
                          href={GYM_DETAILS.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-300 border border-neutral-700 text-[9px] font-semibold transition-colors"
                        >
                          <MapPin className="w-2.5 h-2.5 text-amber-400" />
                          <span>Map</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex flex-col items-start space-y-1">
                <span className="text-[9px] text-neutral-500 font-mono px-1">
                  Coach Patil is thinking...
                </span>
                <div className="rounded-xl rounded-tl-xs p-2.5 bg-neutral-900 border border-neutral-800 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" />
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Preset Questions */}
          <div className="px-3 py-1.5 bg-neutral-950/90 border-t border-neutral-800/80 overflow-x-auto flex items-center gap-1.5 no-scrollbar">
            <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider shrink-0 flex items-center gap-0.5">
              <Zap className="w-2.5 h-2.5 text-amber-500" />
              Ask:
            </span>
            {PRESET_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                disabled={isLoading}
                onClick={() => handleSendMessage(q)}
                className="whitespace-nowrap px-2 py-0.5 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[10px] text-neutral-300 hover:text-white transition-colors cursor-pointer shrink-0 disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-2.5 bg-neutral-900 border-t border-neutral-800">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-end gap-1.5"
            >
              <textarea
                ref={inputRef}
                rows={1}
                maxLength={1500}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about timings, equipment..."
                disabled={isLoading}
                className="flex-1 max-h-20 px-3 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-xs placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 resize-none transition-colors"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isLoading}
                className="p-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-neutral-800 text-neutral-950 disabled:text-neutral-600 font-bold transition-all cursor-pointer disabled:cursor-not-allowed shadow-md shrink-0"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>
      )}
    </>
  );
};
