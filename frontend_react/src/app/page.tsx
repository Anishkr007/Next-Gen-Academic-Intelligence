import Link from 'next/link';
import { Brain, LineChart, Network } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto space-y-8">
        <div className="inline-block p-2 px-4 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
          v2.0 Architecture Deployed
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Next-Gen <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">Academic Intelligence</span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-xl text-[#8b949e]">
          Harnessing the power of ensemble models (XGBoost & Random Forest) combined with state-of-the-art Generative AI to map, predict, and optimize student trajectories.
        </p>
        
        <div className="mt-10 flex justify-center gap-4">
          <Link href="/predict" className="px-8 py-4 rounded-lg bg-white text-black font-bold hover:bg-gray-200 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            Initialize Prediction Matrix
          </Link>
          <Link href="/models" className="px-8 py-4 rounded-lg bg-[#21262d] border border-[#30363d] text-white font-medium hover:border-gray-500 transition-all">
            View Model Architecture
          </Link>
        </div>
      </div>

      {/* Feature Grids */}
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="bg-[#161b22] border border-[#30363d] p-8 rounded-2xl hover:border-blue-500/50 transition-colors group">
          <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors">
            <LineChart className="text-blue-400" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-white">Quantum Accuracy</h3>
          <p className="text-[#8b949e] leading-relaxed">
            Our generalized models achieve 0.96 R² for CGPA and 0.95 F1 for Placement projection by processing 12 hyper-dimensional behavioral metrics simultaneously.
          </p>
        </div>

        <div className="bg-[#161b22] border border-[#30363d] p-8 rounded-2xl hover:border-purple-500/50 transition-colors group">
          <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 border border-purple-500/20 group-hover:bg-purple-500/20 transition-colors">
            <Network className="text-purple-400" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-white">Retrieval Augmented</h3>
          <p className="text-[#8b949e] leading-relaxed">
            Not just numbers. We inject your unique prediction data into an LLM via a dynamic RAG pipeline to generate precise, actionable performance augmentations.
          </p>
        </div>

        <div className="bg-[#161b22] border border-[#30363d] p-8 rounded-2xl hover:border-indigo-500/50 transition-colors group">
          <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center mb-6 border border-indigo-500/20 group-hover:bg-indigo-500/20 transition-colors">
            <Brain className="text-indigo-400" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-white">Agnostic AI Engines</h3>
          <p className="text-[#8b949e] leading-relaxed">
            Bring your own computational key. Select on-the-fly between Google's Gemini-1.5, OpenAI's GPT-4o, and other top-tier models for semantic inference.
          </p>
        </div>
      </div>
      
    </div>
  );
}
