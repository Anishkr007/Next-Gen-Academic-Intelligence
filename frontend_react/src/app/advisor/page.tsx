"use client";
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Send, Key, Cpu, Zap, User, Bot } from 'lucide-react';

export default function AdvisorPage() {
  const [model, setModel] = useState('llama-3.1-8b-instant');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasContext, setHasContext] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if user ran a prediction
    const cgpa = localStorage.getItem('pred_cgpa');
    if (cgpa) {
      setHasContext(true);
    }
    
    // Auto-scroll
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !hasContext) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const studentData = JSON.parse(localStorage.getItem('student_data') || '{}');
      const predCgpa = parseFloat(localStorage.getItem('pred_cgpa') || '0');
      const predPlace = parseInt(localStorage.getItem('pred_place') || '0', 10);

      const payload = {
        student_data: studentData,
        predicted_cgpa: predCgpa,
        predicted_placement: predPlace,
        question: userMessage,
        model_name: model
      };

      const res = await axios.post('/api/advisor', payload);
      
      const { advice, improvements, risk_level } = res.data;
      
      // Format the structured response beautifully for the chat logs
      let formattedResponse = "";
      if (advice) {
          formattedResponse += `${advice}\n\n`;
      }
      if (improvements && improvements.length > 0) {
          formattedResponse += `**Actionable Improvements:**\n• ${improvements.join('\n• ')}\n\n`;
      }
      if (risk_level) {
          formattedResponse += `**Risk Level:** ${String(risk_level).toUpperCase()}`;
      }
      
      setMessages(prev => [...prev, { role: 'ai', content: formattedResponse.trim() || "No response." }]);
    } catch (err: any) {
      console.error(err);
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: `Connection Interrupted: ${err.response?.data?.error || err.message}` 
      }]);
    } finally {
      setLoading(false);
    }
  };

  if (!hasContext) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="p-6 bg-[#161b22] border border-[#30363d] rounded-full shadow-2xl">
          <Zap size={48} className="text-yellow-500" />
        </div>
        <h1 className="text-3xl font-bold">Synapse Link Offline</h1>
        <p className="text-gray-400 max-w-md">
          The AI Advisor requires a predictive vector to provide personalized guidance. Please compute your matrix in the Predict Interface first.
        </p>
        <a href="/predict" className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-medium transition-colors">
          Initialize Profile Vector
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto h-[85vh] flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-500">
      {/* HEADER & CONFIG */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 shadow-md flex items-end">
        <div className="w-full">
          <label className="flex items-center space-x-2 text-sm font-medium text-gray-300 mb-2">
            <Cpu size={16} />
            <span>Generative Model Arch (Groq inference)</span>
          </label>
          <select 
            value={model} 
            onChange={(e) => setModel(e.target.value)}
            className="w-full bg-[#0d1117] border border-[#30363d] rounded-md py-4 px-3 text-[#c9d1d9] focus:outline-none focus:border-purple-500"
          >
            <option value="llama-3.1-8b-instant">Llama 3.1 8B Instant</option>
            <option value="llama-3.1-70b-versatile">Llama 3.1 70B Versatile</option>
          </select>
        </div>
      </div>
      {/* CHAT LOG */}
      <div 
        ref={scrollRef}
        className="flex-grow bg-[#0d1117] border border-[#30363d] rounded-xl p-4 overflow-y-auto space-y-6"
      >
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
            <Bot size={48} className="opacity-50" />
            <p className="text-center">
              Synapse Link Established.<br/>
              Ask me about your predicted R² scores, how to improve your attendance variance, <br/>
              or strategies to optimize your placement probability.
            </p>
          </div>
        ) : (
          messages.map((m, idx) => (
            <div key={idx} className={`flex max-w-3xl ${m.role === 'user' ? 'ml-auto justify-end' : 'mr-auto justify-start'}`}>
              <div className={`flex space-x-3 items-end ${m.role === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
                <div className={`p-2 rounded-full ${m.role === 'user' ? 'bg-blue-600' : 'bg-[#21262d]'}`}>
                  {m.role === 'user' ? <User size={20} /> : <Bot size={20} className="text-purple-400" />}
                </div>
                <div className={`p-4 rounded-2xl whitespace-pre-wrap ${
                  m.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-[#161b22] border border-[#30363d] text-gray-300 rounded-bl-none'
                }`}>
                  {m.content}
                </div>
              </div>
            </div>
          ))
        )}
        
        {loading && (
          <div className="flex mr-auto justify-start max-w-3xl">
            <div className="flex space-x-3 items-end">
              <div className="p-2 rounded-full bg-[#21262d]">
                <Bot size={20} className="text-purple-400" />
              </div>
              <div className="p-4 rounded-2xl bg-[#161b22] border border-[#30363d] text-gray-300 rounded-bl-none flex space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce delay-150"></div>
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce delay-300"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* INPUT BAR */}
      <form onSubmit={sendMessage} className="flex gap-2 relative">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Transmit query (e.g. 'How do I optimize my placement chance?')..."
          disabled={loading}
          className="flex-grow bg-[#161b22] border border-[#30363d] rounded-full py-4 pl-6 pr-14 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-50"
        />
        <button 
          type="submit"
          disabled={!input.trim() || loading}
          className="absolute right-2 top-2 bottom-2 aspect-square bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-full flex items-center justify-center text-white disabled:opacity-50 transition-all transform hover:scale-105"
        >
          <Send size={18} />
        </button>
      </form>
      
    </div>
  );
}
