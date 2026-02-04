
import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { ExportFormat } from '../types';

interface ExportViewProps {
  format: ExportFormat;
  content: string;
}

const ExportView: React.FC<ExportViewProps> = ({ format, content }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group h-full flex flex-col">
      <div className="flex justify-between items-center mb-2 px-1">
        <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">{format}</span>
        <button 
          onClick={handleCopy}
          className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 transition-colors text-slate-400"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      <div className="flex-1 overflow-auto rounded-lg bg-slate-900 border border-slate-700 p-4 font-mono text-sm leading-relaxed text-slate-300 custom-scrollbar">
        <pre className="whitespace-pre-wrap">{content}</pre>
      </div>
    </div>
  );
};

export default ExportView;
