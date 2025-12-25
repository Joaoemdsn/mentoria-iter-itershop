import React, { useState, useEffect } from 'react';
import { RANKS } from '../constants';
import { RankBadge } from './RankBadge';
import { Trophy, ArrowUp, Coins } from 'lucide-react';

export const SimulationSection: React.FC = () => {
  const [currentXp, setCurrentXp] = useState(0);
  const [currentCoins, setCurrentCoins] = useState(100);
  const [animateXp, setAnimateXp] = useState(false);
  
  // Find current rank based on XP
  const currentRankIndex = RANKS.slice().reverse().findIndex(r => currentXp >= r.minXp);
  const rankIndex = currentRankIndex === -1 ? 0 : RANKS.length - 1 - currentRankIndex;
  const currentRank = RANKS[rankIndex];
  const nextRank = RANKS[rankIndex + 1];

  const xpInCurrentLevel = currentXp - currentRank.minXp;
  const totalXpInLevel = nextRank ? nextRank.minXp - currentRank.minXp : 1;
  const progressPercent = nextRank ? Math.min(100, (xpInCurrentLevel / totalXpInLevel) * 100) : 100;

  useEffect(() => {
    if (animateXp) {
      const timer = setTimeout(() => setAnimateXp(false), 500);
      return () => clearTimeout(timer);
    }
  }, [animateXp]);

  const handleAction = (xpAmount: number, coinAmount: number) => {
    setCurrentXp(prev => prev + xpAmount);
    setCurrentCoins(prev => prev + coinAmount);
    setAnimateXp(true);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-[#eedcc6]/30">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#4f3228] flex items-center gap-2">
            <Trophy className="text-[#4f3228]" />
            Simulador de Progresso
          </h2>
          <p className="text-[#4f3228]/60 text-sm">Realize ações para ver seu XP subir!</p>
        </div>
        
        <div className="flex items-center gap-6 bg-[#eedcc6]/10 p-4 rounded-xl border border-[#eedcc6]/30">
             {/* Coin Display */}
            <div className="flex flex-col items-center">
                <span className="text-xs font-semibold text-[#4f3228]/50 uppercase tracking-wider">Pitercoins</span>
                <div className="flex items-center gap-2">
                    <Coins className="w-5 h-5 text-yellow-500" />
                    <span className="text-xl font-bold text-[#4f3228] transition-all duration-300">
                        {currentCoins}
                    </span>
                </div>
            </div>

            <div className="w-px h-10 bg-[#eedcc6]/50"></div>

            {/* Rank Display */}
            <div className="flex flex-col items-center">
                 <span className="text-xs font-semibold text-[#4f3228]/50 uppercase tracking-wider">Rank Atual</span>
                 <div className="flex items-center gap-2">
                    <RankBadge tier={currentRank.tier} size="sm" />
                    <span className={`text-xl font-bold ${currentRank.iconColor}`}>
                        {currentRank.tier}
                    </span>
                 </div>
            </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8 relative pt-2">
        <div className="flex justify-between mb-2 text-sm font-medium">
          <span className="text-[#4f3228]">{currentXp} XP</span>
          {nextRank && <span className="text-[#4f3228]/60">Próximo: {nextRank.tier} ({nextRank.minXp} XP)</span>}
          {!nextRank && <span className="text-rose-500 font-bold">Nível Máximo!</span>}
        </div>
        <div className="h-4 bg-[#eedcc6]/20 rounded-full overflow-hidden shadow-inner relative">
            <div 
                className={`h-full transition-all duration-700 ease-out ${currentRank.color}`}
                style={{ width: `${progressPercent}%` }}
            >
                 <div className="absolute top-0 right-0 bottom-0 w-full opacity-30 bg-white/20 animate-pulse"></div>
            </div>
        </div>
        {animateXp && (
             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 text-green-600 font-bold animate-bounce">
                +XP!
             </div>
        )}
      </div>

      {/* Actions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button 
            onClick={() => handleAction(50, 10)}
            className="group relative flex flex-col items-center justify-center p-4 rounded-xl border-2 border-[#eedcc6]/30 hover:border-[#4f3228] hover:bg-[#eedcc6]/20 transition-all duration-200"
        >
            <div className="bg-[#eedcc6]/30 p-3 rounded-full mb-3 group-hover:bg-[#eedcc6] transition-colors">
                <ArrowUp className="w-6 h-6 text-[#4f3228]" />
            </div>
            <h3 className="font-semibold text-[#4f3228]">Assistir Aula</h3>
            <p className="text-xs text-[#4f3228]/60">+50 XP | +10 $P</p>
        </button>

        <button 
            onClick={() => handleAction(100, 20)}
            className="group relative flex flex-col items-center justify-center p-4 rounded-xl border-2 border-[#eedcc6]/30 hover:border-[#4f3228] hover:bg-[#eedcc6]/20 transition-all duration-200"
        >
            <div className="bg-[#eedcc6]/30 p-3 rounded-full mb-3 group-hover:bg-[#eedcc6] transition-colors">
                <ArrowUp className="w-6 h-6 text-[#4f3228]" />
            </div>
            <h3 className="font-semibold text-[#4f3228]">Entregar Redação</h3>
            <p className="text-xs text-[#4f3228]/60">+100 XP | +20 $P</p>
        </button>

        <button 
            onClick={() => handleAction(300, 50)}
            className="group relative flex flex-col items-center justify-center p-4 rounded-xl border-2 border-[#eedcc6]/30 hover:border-[#4f3228] hover:bg-[#eedcc6]/20 transition-all duration-200"
        >
            <div className="bg-[#eedcc6]/30 p-3 rounded-full mb-3 group-hover:bg-[#eedcc6] transition-colors">
                <ArrowUp className="w-6 h-6 text-[#4f3228]" />
            </div>
            <h3 className="font-semibold text-[#4f3228]">Fazer Simulado</h3>
            <p className="text-xs text-[#4f3228]/60">+300 XP | +50 $P</p>
        </button>

        <button 
            onClick={() => handleAction(20, 5)}
            className="group relative flex flex-col items-center justify-center p-4 rounded-xl border-2 border-[#eedcc6]/30 hover:border-[#4f3228] hover:bg-[#eedcc6]/20 transition-all duration-200"
        >
            <div className="bg-[#eedcc6]/30 p-3 rounded-full mb-3 group-hover:bg-[#eedcc6] transition-colors">
                <ArrowUp className="w-6 h-6 text-[#4f3228]" />
            </div>
            <h3 className="font-semibold text-[#4f3228]">Login Diário</h3>
            <p className="text-xs text-[#4f3228]/60">+20 XP | +5 $P</p>
        </button>
      </div>
    </div>
  );
};