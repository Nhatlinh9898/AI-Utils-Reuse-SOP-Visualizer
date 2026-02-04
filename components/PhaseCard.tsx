
import React from 'react';
import { WorkflowStep } from '../types';
import { getIcon } from '../constants';

interface PhaseCardProps {
  step: WorkflowStep;
  isActive: boolean;
  onClick: () => void;
}

const PhaseCard: React.FC<PhaseCardProps> = ({ step, isActive, onClick }) => {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-500/10 border-blue-500/50 text-blue-400',
    emerald: 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400',
    yellow: 'bg-yellow-500/10 border-yellow-500/50 text-yellow-400',
    orange: 'bg-orange-500/10 border-orange-500/50 text-orange-400',
    rose: 'bg-rose-500/10 border-rose-500/50 text-rose-400',
    purple: 'bg-purple-500/10 border-purple-500/50 text-purple-400',
    brown: 'bg-amber-800/10 border-amber-800/50 text-amber-500',
    slate: 'bg-slate-500/10 border-slate-500/50 text-slate-400',
  };

  const activeShadow: Record<string, string> = {
    blue: 'shadow-[0_0_20px_rgba(59,130,246,0.2)]',
    emerald: 'shadow-[0_0_20px_rgba(16,185,129,0.2)]',
    yellow: 'shadow-[0_0_20px_rgba(234,179,8,0.2)]',
    orange: 'shadow-[0_0_20px_rgba(249,115,22,0.2)]',
    rose: 'shadow-[0_0_20px_rgba(244,63,94,0.2)]',
    purple: 'shadow-[0_0_20px_rgba(168,85,247,0.2)]',
    brown: 'shadow-[0_0_20px_rgba(146,64,14,0.2)]',
    slate: 'shadow-[0_0_20px_rgba(100,116,139,0.2)]',
  };

  return (
    <div 
      onClick={onClick}
      className={`
        cursor-pointer transition-all duration-300 transform 
        p-4 border rounded-xl 
        ${colorMap[step.color]}
        ${isActive ? `scale-105 border-opacity-100 ${activeShadow[step.color]} ring-2 ring-white/10` : 'opacity-70 hover:opacity-100 border-opacity-20'}
      `}
    >
      <div className="flex items-center gap-3 mb-2">
        <div className={`p-2 rounded-lg bg-white/5`}>
          {getIcon(step.icon, "w-5 h-5")}
        </div>
        <span className="text-xs font-bold uppercase tracking-wider opacity-60">Phase {step.id}</span>
      </div>
      <h3 className="text-lg font-bold mb-1 truncate">{step.title}</h3>
      <p className="text-xs opacity-80 line-clamp-2">{step.description}</p>
    </div>
  );
};

export default PhaseCard;
