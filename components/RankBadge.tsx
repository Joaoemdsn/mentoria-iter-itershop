import React from 'react';
import { RankTier } from '../types';

interface RankBadgeProps {
  tier: RankTier;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const RankBadge: React.FC<RankBadgeProps> = ({ tier, className = '', size = 'md' }) => {
  const getSize = () => {
    switch(size) {
      case 'sm': return 'w-6 h-6';
      case 'lg': return 'w-16 h-16';
      default: return 'w-10 h-10';
    }
  };

  const getIcon = () => {
    const imgClass = `${getSize()} object-contain`;
    
    switch (tier) {
      case RankTier.Aprendiz: 
        return <img src="https://i.im.ge/2025/12/25/BjK14G.aprendiz.webp" alt="Aprendiz" className={imgClass} />;
      case RankTier.Escudeiro: 
        return <img src="https://i.im.ge/2025/12/25/BjVilW.escudeiro.webp" alt="Escudeiro" className={imgClass} />;
      case RankTier.Cavaleiro: 
        return <img src="https://i.im.ge/2025/12/25/BjVUVr.cavaleiro.webp" alt="Cavaleiro" className={imgClass} />;
      case RankTier.Comandante: 
        return <img src="https://i.im.ge/2025/12/25/BjVdeq.Comandante.webp" alt="Comandante" className={imgClass} />;
      case RankTier.Mestre: 
        return <img src="https://i.im.ge/2025/12/25/BjVs7p.platinaUm-B6F4km04.webp" alt="Mestre" className={imgClass} />;
      case RankTier.Sabio: 
        return <img src="https://i.im.ge/2025/12/25/BjVaCP.sabio.webp" alt="Sábio" className={imgClass} />;
      case RankTier.Regicida: 
        return <img src="https://i.im.ge/2025/12/25/BjV7v1.regicida.webp" alt="Regicida" className={imgClass} />;
      case RankTier.MongeITER: 
        return <img src="https://i.im.ge/2025/12/25/BjVL6m.monge-iter.webp" alt="Monge ITER" className={imgClass} />;
      default:
        return null;
    }
  };

  const getColor = () => {
    switch (tier) {
      case RankTier.Aprendiz: return 'text-slate-500';
      case RankTier.Escudeiro: return 'text-orange-700';
      case RankTier.Cavaleiro: return 'text-slate-400';
      case RankTier.Comandante: return 'text-yellow-500';
      case RankTier.Mestre: return 'text-cyan-400';
      case RankTier.Sabio: return 'text-blue-500';
      case RankTier.Regicida: return 'text-purple-600';
      case RankTier.MongeITER: return 'text-rose-600 drop-shadow-[0_0_10px_rgba(225,29,72,0.5)]';
    }
  };

  return (
    <div className={`${getColor()} ${className} flex items-center justify-center`}>
      {getIcon()}
    </div>
  );
};