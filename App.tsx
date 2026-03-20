import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { MarketAnalysis } from './components/MarketAnalysis';
import { VideoAnimation } from './components/VideoAnimation';
import { AppView } from './types';
import { Menu, Brain, Code, User, Info, FileText, CheckCircle2, Cpu, Network, Calculator } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.MARKET_ANALYSIS:
        return <MarketAnalysis />;
      case AppView.ANIMATION:
        return <VideoAnimation />;
      case AppView.METHODOLOGY:
        return (
          <div className="p-8 max-w-4xl mx-auto space-y-12">
             
             {/* Header */}
             <div className="text-center mb-12">
                <h1 className="text-4xl font-black text-white mb-4 tracking-tight">
                  <span className="text-sky-500">White Box</span> Methodology
                </h1>
                <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                  How It Works: A transparent look into the algorithmic logic and AI architecture.
                </p>
             </div>

             {/* Section 1: System Architecture */}
             <section className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <Network className="w-6 h-6 text-sky-400" />
                  System Architecture
                </h2>
                <div className="relative border-l-2 border-slate-700 ml-3 space-y-8 pl-8">
                  <div className="relative">
                    <span className="absolute -left-[41px] top-0 w-6 h-6 rounded-full bg-slate-800 border-2 border-sky-500 flex items-center justify-center text-[10px] text-white font-bold">1</span>
                    <h3 className="text-lg font-semibold text-white">Input Layer</h3>
                    <p className="text-slate-400 mt-1">User defines market conditions via sliders (Manual) or Natural Language (AI). The <span className="text-sky-400 font-mono">SimulationState</span> object holds Volume, RSI, and Sentiment.</p>
                  </div>
                  <div className="relative">
                    <span className="absolute -left-[41px] top-0 w-6 h-6 rounded-full bg-slate-800 border-2 border-purple-500 flex items-center justify-center text-[10px] text-white font-bold">2</span>
                    <h3 className="text-lg font-semibold text-white">Gemini 2.5 Inference</h3>
                    <p className="text-slate-400 mt-1">When AI features are used, the system sends a structured prompt to the Gemini API. The response is strictly formatted as JSON (for data) or Text (for analysis) to prevent hallucinations.</p>
                  </div>
                  <div className="relative">
                    <span className="absolute -left-[41px] top-0 w-6 h-6 rounded-full bg-slate-800 border-2 border-emerald-500 flex items-center justify-center text-[10px] text-white font-bold">3</span>
                    <h3 className="text-lg font-semibold text-white">Algorithmic Scoring</h3>
                    <p className="text-slate-400 mt-1">The application uses a deterministic Javascript function to calculate the "Conviction Score". No hidden neural weights are used for the final Buy/Sell signal.</p>
                  </div>
                </div>
             </section>

             {/* Section 2: The Math */}
             <section className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <Calculator className="w-6 h-6 text-emerald-400" />
                  The Scoring Algorithm
                </h2>
                <p className="text-slate-400 mb-6">
                  The <span className="font-mono text-emerald-400">calculateSignal()</span> function runs in real-time. Here is the exact logic used to generate the dashboard signals:
                </p>
                <div className="bg-slate-950 p-6 rounded-xl font-mono text-sm text-slate-300 overflow-x-auto border border-slate-800 shadow-inner">
                   <div className="text-slate-500 mb-2">// 1. Base Score derived from Sentiment (0-100)</div>
                   <div className="mb-4">let score = state.sentiment - 50;</div>
                   
                   <div className="text-slate-500 mb-2">// 2. RSI Penalties & Bonuses</div>
                   <div className="mb-1">if (state.rsi &gt; 70) score -= 40; <span className="text-rose-500">// Overbought</span></div>
                   <div className="mb-1">else if (state.rsi &lt; 30) score += 40; <span className="text-emerald-500">// Oversold</span></div>
                   <div className="mb-4">else score += (50 - state.rsi) * 0.5; <span className="text-blue-400">// Mean Reversion Drift</span></div>

                   <div className="text-slate-500 mb-2">// 3. Volume Multiplier (Confidence)</div>
                   <div className="mb-4">score *= (1 + state.volume / 100);</div>

                   <div className="text-slate-500 mb-2">// 4. Clamping</div>
                   <div>score = Math.max(-100, Math.min(100, score));</div>
                </div>
             </section>

             {/* Section 3: AI Role */}
             <section className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 p-8 rounded-2xl border border-indigo-500/20">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <Brain className="w-6 h-6 text-purple-400" />
                  AI Logic & Models
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                    <strong className="text-sky-400 block mb-2">Scenario Simulation</strong>
                    <p className="text-sm text-slate-400">Uses <code className="text-xs bg-slate-800 p-1 rounded">gemini-2.5-flash</code> to map natural language events (e.g., "Exchange hack") to numerical probability distributions for RSI/Volume.</p>
                  </div>
                  <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                    <strong className="text-sky-400 block mb-2">Market News</strong>
                    <p className="text-sm text-slate-400">Leverages the <code className="text-xs bg-slate-800 p-1 rounded">googleSearch</code> tool to fetch live data. Grounding chunks are parsed to provide verifiable source links.</p>
                  </div>
                  <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                    <strong className="text-sky-400 block mb-2">Risk Analysis (TTS)</strong>
                    <p className="text-sm text-slate-400">Text-to-Speech generation via <code className="text-xs bg-slate-800 p-1 rounded">gemini-2.5-flash-preview-tts</code>. The audio is decoded from raw PCM base64 data directly in the browser.</p>
                  </div>
                  <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                    <strong className="text-sky-400 block mb-2">Devil's Advocate</strong>
                    <p className="text-sm text-slate-400">A logic-chain prompt that explicitly asks the model to identify the "Anti-Thesis" to the current market signal to reduce confirmation bias.</p>
                  </div>
                </div>
             </section>

          </div>
        );
      case AppView.TEAM:
        return (
          <div className="p-8 max-w-4xl mx-auto h-full flex flex-col items-center justify-center">
             <div className="text-center mb-16">
               <h1 className="text-4xl font-black text-white mb-4">Meet the Team</h1>
               <p className="text-slate-400">The minds behind Transparent Crypto Forecaster.</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
                
                {/* Ayush Maurya */}
                <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 flex flex-col items-center text-center hover:border-sky-500/50 transition-all hover:-translate-y-1 shadow-2xl">
                   <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 mb-6 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-sky-500/20">
                      AM
                   </div>
                   <h3 className="text-xl font-bold text-white mb-1">Ayush Maurya</h3>
                   <div className="text-sky-400 text-sm font-medium uppercase tracking-wider mb-4">Lead Developer & AI Architect</div>
                   <p className="text-slate-400 text-sm leading-relaxed">
                      Specialist in Generative AI integration and full-stack architecture. 
                      Designed the core "White Box" algorithm and led the Gemini API implementation.
                   </p>
                   <div className="mt-6 flex gap-4">
                      <button className="p-2 bg-slate-800 rounded-full hover:bg-sky-600 hover:text-white text-slate-400 transition-colors">
                        <Code className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-slate-800 rounded-full hover:bg-sky-600 hover:text-white text-slate-400 transition-colors">
                        <User className="w-4 h-4" />
                      </button>
                   </div>
                </div>

                {/* AI Persona */}
                <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 flex flex-col items-center text-center hover:border-purple-500/50 transition-all hover:-translate-y-1 shadow-2xl opacity-80">
                   <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-pink-600 mb-6 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-purple-500/20">
                      G2
                   </div>
                   <h3 className="text-xl font-bold text-white mb-1">Gemini 2.5</h3>
                   <div className="text-purple-400 text-sm font-medium uppercase tracking-wider mb-4">Intelligence Engine</div>
                   <p className="text-slate-400 text-sm leading-relaxed">
                      Google's latest multimodal model. Responsible for natural language understanding, real-time news summarization, and sentiment analysis.
                   </p>
                </div>

                {/* Open Slot / You */}
                <div className="bg-slate-900/50 p-8 rounded-2xl border border-dashed border-slate-700 flex flex-col items-center text-center justify-center">
                   <div className="w-20 h-20 rounded-full bg-slate-800 mb-6 flex items-center justify-center">
                      <User className="w-8 h-8 text-slate-600" />
                   </div>
                   <h3 className="text-lg font-bold text-slate-500 mb-2">Community Contributors</h3>
                   <p className="text-slate-500 text-xs">
                      This is an open source project. <br/>Join us in building the future of transparent finance.
                   </p>
                </div>

             </div>
          </div>
        );
      case AppView.ANALYSIS:
        return (
          <div className="p-8 max-w-3xl text-slate-300 space-y-6 mx-auto mt-10">
            <h2 className="text-3xl font-bold text-white mb-4">Problem Analysis</h2>
            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
              <p className="leading-relaxed mb-4">
                The core issue in modern retail trading is reliance on <strong>opaque signals</strong>. 
                Traders often subscribe to bots or copy-trading services without understanding the underlying mechanics.
              </p>
              <p className="leading-relaxed">
                When a black-box model fails, it fails catastrophically because the user cannot distinguish between 
                normal drawdown and a fundamental model breakdown.
              </p>
            </div>
            
            <h3 className="text-xl font-bold text-sky-400 mt-8">The Transparency Gap</h3>
            <ul className="space-y-4">
               <li className="flex gap-4 items-start">
                 <div className="w-2 h-2 rounded-full bg-rose-500 mt-2 shrink-0"></div>
                 <div>
                   <strong className="text-white block">No "Why"</strong>
                   Users receive a "Buy" signal but don't know if it's because of a technical breakout or a news event.
                 </div>
               </li>
               <li className="flex gap-4 items-start">
                 <div className="w-2 h-2 rounded-full bg-rose-500 mt-2 shrink-0"></div>
                 <div>
                   <strong className="text-white block">Delayed Reaction</strong>
                   Black boxes often lag behind real-time sentiment shifts (e.g., a regulatory ban).
                 </div>
               </li>
            </ul>
          </div>
        );
      default:
        return (
          <div className="p-8 text-center text-slate-500">
            <h2 className="text-2xl font-bold mb-2">Coming Soon</h2>
            <p>This section is under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 font-sans selection:bg-sky-500/30">
      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center p-4 border-b border-slate-800 bg-slate-900">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-slate-400 hover:text-white"
          >
            <Menu className="w-6 h-6" />
          </button>
          <span className="ml-3 font-bold text-white">CryptoForecaster</span>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;