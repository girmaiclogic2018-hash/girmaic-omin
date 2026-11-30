import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, Send, Bot, User, Trash2, ArrowRight, CheckCircle2 
} from 'lucide-react';

export const AIAssistantView: React.FC = () => {
  const { aiMessages, sendAIMessage, clearAIChat, organization } = useApp();
  const [inputPrompt, setInputPrompt] = useState('');
  const [isSending, setIsSending] = useState(false);

  const samplePrompts = [
    "Summarize our overall business performance and revenue status.",
    "Draft an invoice reminder message for overdue accounts.",
    "Analyze our customer categories and suggest sales expansion strategies.",
    "Review quotation conversion efficiency and identify delays."
  ];

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputPrompt.trim() || isSending) return;
    const text = inputPrompt;
    setInputPrompt('');
    setIsSending(true);
    try {
      await sendAIMessage(text);
    } finally {
      setIsSending(false);
    }
  };

  const handleSampleClick = async (prompt: string) => {
    if (isSending) return;
    setIsSending(true);
    try {
      await sendAIMessage(prompt);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 flex items-center justify-center font-bold shadow">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white">GIRMAIC OMNIBRAIN™ AI Assistant</h1>
            <p className="text-[11px] text-slate-400">Connected to secure Gemini 2.5 Flash backend proxy</p>
          </div>
        </div>
        <button 
          onClick={clearAIChat}
          className="flex items-center space-x-1.5 text-xs text-slate-400 hover:text-rose-400 bg-slate-900 hover:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-800 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {aiMessages.map((msg, idx) => (
          <div key={idx} className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.sender === 'assistant' && (
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`max-w-2xl rounded-2xl p-4 text-xs leading-relaxed ${
              msg.sender === 'user' 
                ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-sm' 
                : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-sm shadow-md'
            }`}>
              <div className="whitespace-pre-wrap">{msg.text}</div>
              <p className={`text-[10px] mt-2 ${msg.sender === 'user' ? 'text-slate-800' : 'text-slate-500'}`}>
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-xl bg-slate-800 text-slate-300 border border-slate-700 flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
        {isSending && (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0 animate-pulse">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl text-xs text-slate-400">
              Omnibrain is synthesizing business records...
            </div>
          </div>
        )}
      </div>

      {/* Sample Prompt Chips */}
      <div className="px-6 py-2 bg-slate-950/50 border-t border-slate-800 flex gap-2 overflow-x-auto shrink-0">
        {samplePrompts.map((prompt, i) => (
          <button
            key={i}
            disabled={isSending}
            onClick={() => handleSampleClick(prompt)}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors flex items-center space-x-1"
          >
            <span>{prompt}</span>
            <ArrowRight className="w-3 h-3 text-amber-400" />
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSend} className="p-4 bg-slate-950 border-t border-slate-800 flex items-center space-x-3 shrink-0">
        <input 
          type="text" 
          value={inputPrompt}
          onChange={(e) => setInputPrompt(e.target.value)}
          placeholder="Ask Omnibrain anything about your quotations, customers, or business metrics..."
          className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
        />
        <button 
          type="submit"
          disabled={isSending || !inputPrompt.trim()}
          className="bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 disabled:opacity-50 text-slate-950 font-bold p-3 rounded-2xl shadow-lg transition-all"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
