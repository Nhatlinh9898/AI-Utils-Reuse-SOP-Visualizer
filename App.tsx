
import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, 
  Workflow, 
  Download, 
  MessageSquare, 
  ChevronRight, 
  Bot,
  Zap,
  Info
} from 'lucide-react';
// Added getIcon to the import list to fix line 146 error
import { WORKFLOW_DATA, getIcon } from './constants';
import { ExportFormat } from './types';
import PhaseCard from './components/PhaseCard';
import ExportView from './components/ExportView';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [activePhase, setActivePhase] = useState(WORKFLOW_DATA[0]);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('markdown');
  const [aiInsight, setAiInsight] = useState<string>("Loading professional insights...");
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([]);
  const [isChatting, setIsChatting] = useState(false);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchInsight = async () => {
      const tip = await geminiService.analyzeSOP(activePhase.description);
      setAiInsight(tip || "Always maintain clear interface boundaries.");
    };
    fetchInsight();
  }, [activePhase]);

  const getExportContent = (format: ExportFormat): string => {
    if (format === 'markdown') {
      return `# WORKFLOW: AI TÁI SỬ DỤNG CODE TỪ THƯ VIỆN UTILS\n\n` + 
        WORKFLOW_DATA.map(step => 
          `## ${step.id}. ${step.title} (${step.phase})\n${step.description}\n\n` + 
          step.details.map(d => `* ${d}`).join('\n')
        ).join('\n\n');
    }
    if (format === 'json') {
      return JSON.stringify(WORKFLOW_DATA, null, 2);
    }
    if (format === 'yaml') {
      return WORKFLOW_DATA.map(step => (
        `phase_${step.id}:\n` +
        `  name: "${step.title}"\n` +
        `  type: "${step.phase}"\n` +
        `  actions:\n` +
        step.details.map(d => `    - "${d}"`).join('\n')
      )).join('\n');
    }
    return "Flowchart serialization placeholder...";
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatting) return;

    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatInput("");
    setIsChatting(true);

    const response = await geminiService.chatWithSOP(userMsg, WORKFLOW_DATA);
    setChatMessages(prev => [...prev, { role: 'bot', text: response || "I'm having trouble thinking right now." }]);
    setIsChatting(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="h-16 border-b border-white/10 glass-card px-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">AI Utils SOP</h1>
            <p className="text-[10px] uppercase text-blue-400 font-mono tracking-widest leading-none">Standard Operating Procedure</p>
          </div>
        </div>
        <div className="flex gap-4 items-center">
          <div className="hidden md:flex bg-white/5 rounded-full px-3 py-1 border border-white/10 items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[10px] font-medium text-slate-400">GEMINI 3 FLASH ACTIVE</span>
          </div>
          <button className="text-xs bg-white text-black px-4 py-2 rounded-full font-bold hover:bg-blue-50 transition-colors">
            DEPLOY AGENT
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Workflow Navigation */}
        <aside className="w-80 border-r border-white/10 flex flex-col p-6 overflow-y-auto custom-scrollbar gap-4 hidden lg:flex">
          <div className="flex items-center gap-2 mb-2">
            <Workflow className="w-4 h-4 text-blue-400" />
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Phases</h2>
          </div>
          {WORKFLOW_DATA.map((step) => (
            <PhaseCard 
              key={step.id} 
              step={step} 
              isActive={activePhase.id === step.id}
              onClick={() => setActivePhase(step)}
            />
          ))}
        </aside>

        {/* Center: Visualization & Exports */}
        <div className="flex-1 flex flex-col bg-slate-950/50">
          {/* Top Panel: Interactive Flow */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-4 h-4 text-yellow-400" />
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">System Flow Visualization</h2>
            </div>
            
            <div className="flex items-center gap-2 overflow-x-auto pb-4 custom-scrollbar lg:hidden">
              {WORKFLOW_DATA.map((step) => (
                <button
                  key={step.id}
                  onClick={() => setActivePhase(step)}
                  className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap border transition-all ${
                    activePhase.id === step.id 
                      ? 'bg-blue-600 border-blue-400 text-white' 
                      : 'bg-white/5 border-white/10 text-slate-400'
                  }`}
                >
                  {step.id}. {step.title}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Detail Panel */}
              <div className="glass-card rounded-2xl p-6 border-white/10">
                <div className="flex items-center gap-4 mb-4">
                   <div className={`p-3 rounded-xl bg-${activePhase.color}-500/20 text-${activePhase.color}-400 border border-${activePhase.color}-500/30`}>
                      {getIcon(activePhase.icon, "w-6 h-6")}
                   </div>
                   <div>
                     <h3 className="text-xl font-bold">{activePhase.title}</h3>
                     <p className="text-sm text-slate-400">{activePhase.phase}</p>
                   </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  {activePhase.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-3 group">
                      <ChevronRight className="w-4 h-4 text-blue-500 mt-1 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                      <p className="text-slate-300 text-sm leading-relaxed">{detail}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 flex gap-3 items-start">
                   <Info className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                   <div>
                     <p className="text-[10px] uppercase font-bold text-blue-400 tracking-wider mb-1">AI Recommendation</p>
                     <p className="text-xs text-blue-200/70 italic leading-relaxed">{aiInsight}</p>
                   </div>
                </div>
              </div>

              {/* Export Panel */}
              <div className="flex flex-col h-full min-h-[400px]">
                <div className="flex gap-2 mb-4 bg-white/5 p-1 rounded-lg self-start">
                  {(['markdown', 'json', 'yaml'] as ExportFormat[]).map((f) => (
                    <button
                      key={f}
                      onClick={() => setExportFormat(f)}
                      className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
                        exportFormat === f ? 'bg-white/10 text-white shadow-sm shadow-black' : 'text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                <div className="flex-1">
                  <ExportView format={exportFormat} content={getExportContent(exportFormat)} />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Panel: Simulator / Chat */}
          <div className="flex-1 p-6 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-4 h-4 text-purple-400" />
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Architect Assistant</h2>
            </div>
            <div className="flex-1 bg-slate-900/50 rounded-2xl border border-white/10 flex flex-col overflow-hidden">
               <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 custom-scrollbar">
                  {chatMessages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full opacity-30 text-center">
                      <Terminal className="w-12 h-12 mb-4" />
                      <p className="text-sm font-medium">Ask about the reuse logic, framework constraints,<br/>or request a specific code snippet generation.</p>
                    </div>
                  )}
                  {chatMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                       <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                         msg.role === 'user' 
                          ? 'bg-blue-600 text-white rounded-br-none' 
                          : 'bg-white/10 text-slate-200 rounded-bl-none'
                       }`}>
                         {msg.text}
                       </div>
                    </div>
                  ))}
                  {isChatting && (
                    <div className="flex justify-start">
                      <div className="bg-white/10 text-slate-200 rounded-2xl rounded-bl-none px-4 py-3 text-sm animate-pulse">
                        Analyzing system requirements...
                      </div>
                    </div>
                  )}
               </div>
               <form onSubmit={handleSendMessage} className="p-4 bg-black/20 border-t border-white/10 flex gap-2">
                 <input 
                    type="text" 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="E.g., How does the AI validate the imports in Phase 7?"
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                 />
                 <button 
                  type="submit"
                  disabled={isChatting}
                  className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-4 py-2 rounded-xl transition-all"
                 >
                   <ChevronRight className="w-5 h-5" />
                 </button>
               </form>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="h-10 border-t border-white/10 glass-card px-6 flex items-center justify-between text-[10px] text-slate-500 font-medium">
        <div>&copy; 2024 AI ARCHITECT TOOLS - SOP VISUALIZER V1.0.4</div>
        <div className="flex gap-4">
          <span className="hover:text-blue-400 cursor-pointer">DOCUMENTATION</span>
          <span className="hover:text-blue-400 cursor-pointer">API REF</span>
          <span className="hover:text-blue-400 cursor-pointer">SUPPORT</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
