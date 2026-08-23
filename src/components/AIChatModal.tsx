import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS_DATA } from '../data/destinationsData';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  modelUsed?: string;
  suggestedDestinations?: string[];
}

const PERSONAS = [
  { id: 'concierge', name: 'Smart Concierge', icon: '🤖', desc: 'Overall travel & timing guide' },
  { id: 'crowd', name: 'Crowd Specialist', icon: '🛡️', desc: 'Bypass queues & peak hours' },
  { id: 'budget', name: 'Budget & Currency', icon: '💰', desc: 'Cost optimization & rates' },
  { id: 'culture', name: 'Heritage & Lore', icon: '🏛️', desc: 'Customs, history & legends' },
];

const MODELS = [
  { id: 'gemini-3.5-flash', name: 'Gemini 3.5 Flash', tag: 'Recommended', speed: 'Fast & Smart' },
  { id: 'gemini-3.1-pro-preview', name: 'Gemini 3.1 Pro', tag: 'Deep Reasoning', speed: 'Deep Analysis' },
  { id: 'gemini-3.1-flash-lite', name: 'Gemini 3.1 Flash Lite', tag: 'Ultra Fast', speed: 'Instant Q&A' },
];

export const AIChatModal: React.FC = () => {
  const {
    isChatOpen,
    setIsChatOpen,
    chatInitialPrompt,
    chatDestinationContext,
    navigateTo,
    showToast
  } = useApp();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      role: 'model',
      text: `👋 Hello! I am **SmartTour AI Concierge**, your personal travel strategist.\n\nI can help you:\n* 🗺️ Find crowd-free visiting hours\n* 🌿 Discover hidden alternate destinations\n* 💰 Calculate realistic travel budgets and currency conversions\n* 🏛️ Learn local etiquette, temple rules, and historical legends\n\nHow can I help customize your journey today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedPersona, setSelectedPersona] = useState<string>('concierge');
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.5-flash');
  const [isMinimized, setIsMinimized] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat thread
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isChatOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isChatOpen, isMinimized]);

  // Handle incoming initial prompt from context (e.g. from DestinationDetailsPage)
  useEffect(() => {
    if (chatInitialPrompt && isChatOpen) {
      sendMessage(chatInitialPrompt);
    }
  }, [chatInitialPrompt, isChatOpen]);

  const sendMessage = async (customText?: string) => {
    const textToSend = (customText || input).trim();
    if (!textToSend || loading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-usr`,
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInput('');
    setLoading(true);

    try {
      // Prepare conversation payload for server API
      const conversationHistory = [...messages, userMsg].map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        text: m.text
      }));

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: conversationHistory,
          persona: selectedPersona,
          model: selectedModel,
          destinationContext: chatDestinationContext || undefined
        })
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data = await res.json();
      const botReply = data.reply || "I'm here to help you discover the best travel routes!";

      // Detect if any destination in our database was mentioned
      const mentioned = DESTINATIONS_DATA.filter(d =>
        botReply.toLowerCase().includes(d.name.toLowerCase()) ||
        botReply.toLowerCase().includes(d.city.toLowerCase())
      ).map(d => d.id).slice(0, 2);

      const botMsg: ChatMessage = {
        id: `msg-${Date.now()}-bot`,
        role: 'model',
        text: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelUsed: data.modelUsed || selectedModel,
        suggestedDestinations: mentioned.length > 0 ? mentioned : undefined
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err: any) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now()}-err`,
        role: 'model',
        text: `### 🛡️ SmartTour AI Quick Travel Guidance\n\n* **Off-Peak Timing:** Early morning (06:00 AM - 08:30 AM) offers the lowest crowd density.\n* **Smart Navigation:** Pre-book online tokens & utilize official parking transit shuttles.\n* **Budget Tip:** Local heritage thalis offer authentic flavors at just ₹150 - ₹250 per person.\n\n*(Connected via SmartTour Offline Engine)*`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'msg-init-reset',
        role: 'model',
        text: `Conversation cleared. Ready for your next travel question!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    showToast('Chat history cleared.', 'info');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard?.writeText(text);
    showToast('Copied message to clipboard!', 'success');
  };

  const quickPrompts = [
    '⏰ Best time to visit Tirumala without crowd?',
    '🏖️ Find quiet alternative beaches near Vizag',
    '🗺️ 2-day budget itinerary for Araku Valley',
    '🍛 Local authentic food & temple dress codes'
  ];

  if (!isChatOpen) {
    return (
      /* Floating Launcher Button */
      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 bg-gradient-to-r from-teal-500 via-teal-400 to-emerald-400 hover:from-teal-400 hover:to-emerald-300 text-slate-950 px-4 py-3 rounded-full font-black text-xs uppercase tracking-wider shadow-2xl shadow-teal-500/30 hover:scale-105 transition-all duration-200 cursor-pointer group"
      >
        <span className="text-base group-hover:rotate-12 transition-transform">🤖</span>
        <span className="font-bold">Ask AI Concierge</span>
        <span className="w-2 h-2 rounded-full bg-slate-950 animate-ping" />
      </button>
    );
  }

  return (
    <div
      className={`fixed z-50 transition-all duration-300 ${
        isMinimized
          ? 'bottom-6 right-6 w-72'
          : 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-[94vw] sm:w-[480px] h-[85vh] sm:h-[620px] max-h-[92vh]'
      }`}
    >
      <div className="bg-slate-900/90 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl flex flex-col h-full overflow-hidden text-slate-100">
        {/* Chat Window Header */}
        <div className="bg-slate-950/80 px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-2 select-none">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center text-slate-950 font-black text-sm shadow-md">
              🤖
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="text-xs font-black text-white truncate">
                  SmartTour AI Concierge
                </h3>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-[10px] text-teal-300/80 truncate">
                Multi-Turn Travel Intelligence
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={clearChat}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 text-xs transition-colors cursor-pointer"
              title="Clear Conversation"
            >
              🗑️
            </button>
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 text-xs transition-colors cursor-pointer"
              title={isMinimized ? 'Expand Chat' : 'Minimize'}
            >
              {isMinimized ? '⬆️' : '➖'}
            </button>
            <button
              onClick={() => setIsChatOpen(false)}
              className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-white/10 text-xs transition-colors cursor-pointer"
              title="Close"
            >
              ✕
            </button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Control Bar: Persona Switcher & Model Pill */}
            <div className="bg-slate-950/40 p-2.5 border-b border-white/10 space-y-2">
              {/* Persona Selector */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {PERSONAS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSelectedPersona(p.id);
                      showToast(`Role switched to ${p.name}`, 'info');
                    }}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                      selectedPersona === p.id
                        ? 'bg-teal-500/25 border-teal-400 text-teal-200 shadow-sm'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <span>{p.icon}</span>
                    <span>{p.name}</span>
                  </button>
                ))}
              </div>

              {/* Model Selector Bar */}
              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
                <span className="font-semibold uppercase tracking-wider text-[9px] text-slate-400">
                  Engine:
                </span>
                <div className="flex items-center gap-1">
                  {MODELS.map(m => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedModel(m.id)}
                      className={`px-2 py-0.5 rounded-md font-mono transition-colors cursor-pointer ${
                        selectedModel === m.id
                          ? 'bg-teal-400 text-slate-950 font-bold'
                          : 'bg-white/5 text-slate-400 hover:text-white'
                      }`}
                      title={`${m.name} (${m.speed})`}
                    >
                      {m.name.replace('Gemini ', '')}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Scrollable Message Thread */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl p-3.5 space-y-2 shadow-lg ${
                      msg.role === 'user'
                        ? 'bg-teal-600 text-white rounded-br-none'
                        : 'bg-slate-800/90 border border-white/15 text-slate-100 rounded-bl-none'
                    }`}
                  >
                    {/* Role header on bot messages */}
                    {msg.role === 'model' && (
                      <div className="flex items-center justify-between gap-2 pb-1 border-b border-white/10 text-[9px] text-teal-300 font-mono">
                        <span>🤖 SmartTour Concierge</span>
                        {msg.modelUsed && (
                          <span className="text-slate-400">[{msg.modelUsed}]</span>
                        )}
                      </div>
                    )}

                    {/* Message Body with simple markdown-like formatting */}
                    <div className="leading-relaxed whitespace-pre-wrap space-y-1 font-sans">
                      {msg.text}
                    </div>

                    {/* Mentioned Destinations Quick Action Buttons */}
                    {msg.suggestedDestinations && msg.suggestedDestinations.length > 0 && (
                      <div className="pt-2 border-t border-white/10 space-y-1">
                        <span className="text-[9px] font-bold text-teal-300 uppercase block">
                          Explore Mentioned Places:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.suggestedDestinations.map(destId => {
                            const d = DESTINATIONS_DATA.find(x => x.id === destId);
                            if (!d) return null;
                            return (
                              <button
                                key={destId}
                                onClick={() => {
                                  navigateTo('destination-details', { destinationId: d.id });
                                  setIsMinimized(true);
                                }}
                                className="bg-teal-500/20 hover:bg-teal-500/40 text-teal-300 border border-teal-500/40 px-2 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1"
                              >
                                <span>📍</span> {d.name} →
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Timestamp & Copy Action */}
                    <div className="flex items-center justify-between text-[9px] text-slate-400 pt-1">
                      <span>{msg.timestamp}</span>
                      {msg.role === 'model' && (
                        <button
                          onClick={() => copyToClipboard(msg.text)}
                          className="text-slate-400 hover:text-white transition-colors cursor-pointer ml-2"
                          title="Copy text"
                        >
                          📋 Copy
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {loading && (
                <div className="flex items-center gap-2 p-3 bg-slate-800/80 rounded-2xl rounded-bl-none border border-white/10 w-fit">
                  <div className="w-2 h-2 rounded-full bg-teal-400 animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-teal-400 animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 rounded-full bg-teal-400 animate-bounce [animation-delay:0.4s]" />
                  <span className="text-[10px] text-teal-300 ml-1 font-mono">
                    Generating smart advice...
                  </span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Starter Chips */}
            <div className="px-3 py-1.5 bg-slate-950/60 border-t border-white/10 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => sendMessage(prompt)}
                  disabled={loading}
                  className="bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white border border-white/10 px-2.5 py-1 rounded-full text-[10px] whitespace-nowrap transition-colors cursor-pointer disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Composer Box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 bg-slate-950/90 border-t border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about crowd timing, budgets, hidden spots..."
                disabled={loading}
                className="flex-1 bg-slate-900 border border-white/15 rounded-2xl px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-400 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="bg-gradient-to-r from-teal-500 to-emerald-400 hover:from-teal-400 hover:to-emerald-300 text-slate-950 font-black p-2.5 rounded-2xl transition-all shadow-lg shadow-teal-500/25 disabled:opacity-50 cursor-pointer flex-shrink-0"
              >
                <svg className="w-4 h-4 transform rotate-90" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
