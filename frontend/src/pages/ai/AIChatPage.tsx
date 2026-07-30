import React, { useState } from 'react';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Bot, Send, Sparkles } from 'lucide-react';
import { aiService } from '../../services/aiService';

export const AIChatPage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    { sender: 'ai', text: 'Hello! I am your CATRENT Gemini AI Assistant. Ask me about equipment recommendations, predictive maintenance, or rental efficiency optimization.' },
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    const userText = prompt;
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setPrompt('');
    setLoading(true);

    try {
      const res = await aiService.getInsight(userText);
      setMessages((prev) => [...prev, { sender: 'ai', text: res.responseText }]);
    } catch (err) {
      setMessages((prev) => [...prev, { sender: 'ai', text: 'Google Gemini AI Service API Placeholder Response: Analyzed telemetry logs for optimal asset assignment.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-7rem)] max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-cat-yellow" />
          CATRENT Gemini AI Assistant
        </h1>
        <p className="text-xs text-cat-textMuted mt-1">Google Gemini Powered Rental Asset & Maintenance Intelligence</p>
      </div>

      <div className="flex-1 bg-cat-cardBg border border-cat-border rounded-xl p-5 overflow-y-auto space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                msg.sender === 'user' ? 'bg-cat-yellow text-cat-black' : 'bg-cat-black text-cat-yellow border border-cat-border'
              }`}
            >
              {msg.sender === 'user' ? 'U' : <Bot className="w-4 h-4" />}
            </div>
            <div
              className={`max-w-xl p-3.5 rounded-xl text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-cat-yellow text-cat-black font-medium'
                  : 'bg-cat-black text-gray-200 border border-cat-border'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && <p className="text-xs text-cat-yellow animate-pulse">Gemini AI is analyzing...</p>}
      </div>

      <form onSubmit={handleSend} className="flex space-x-3">
        <Input
          placeholder="Ask AI about machine status, maintenance forecast, or rental rates..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <Button type="submit" disabled={loading}>
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  );
};
