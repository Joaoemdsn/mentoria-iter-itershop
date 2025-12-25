import React, { useState } from 'react';
import { 
  BarChart3, 
  Coins, 
  ShieldCheck, 
  ChevronRight, 
  BookOpen, 
  Gift 
} from 'lucide-react';
import { RANKS, REWARDS } from './constants';
import { RankBadge } from './components/RankBadge';
import { SimulationSection } from './components/SimulationSection';
import { ChatAssistant } from './components/ChatAssistant';

// SUBSTITUA ESTA URL PELA URL DA SUA IMAGEM (A COBRA)
const LOGO_URL = "https://i.im.ge/2025/12/25/BjZKq8.Design-sem-nome-11.png";

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'rewards' | 'ranks'>('overview');

  return (
    <div className="min-h-screen bg-[#fcfaf7] text-[#4f3228]">
      
      {/* Hero Section */}
      <header className="relative bg-[#4f3228] overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#4f3228] via-[#5e3c30] to-[#3a241c]"></div>
        
        <div className="container mx-auto px-4 py-20 relative z-10 text-center pb-32">
            
            {/* Logo Image - Header */}
            <div className="flex justify-center mb-8">
                <div className="w-40 h-40 bg-[#eedcc6] rounded-full p-4 shadow-2xl border-4 border-[#eedcc6]/20 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                    <img 
                        src={LOGO_URL} 
                        alt="Logo Mentoria ITER" 
                        className="w-full h-full object-contain drop-shadow-md"
                    />
                </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-[#eedcc6] tracking-tight mb-6">
                Estude, Evolua e <span className="text-white">Conquiste</span>.
            </h1>
            <p className="text-lg md:text-xl text-[#eedcc6]/80 max-w-2xl mx-auto mb-10 leading-relaxed">
                Transformamos sua preparação para o vestibular em uma jornada épica. 
                Ganhe XP, acumule moedas e suba de nível enquanto aprende.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
                <button onClick={() => document.getElementById('simulation')?.scrollIntoView({behavior: 'smooth'})} className="px-8 py-3 bg-[#eedcc6] hover:bg-[#e0ceb8] text-[#4f3228] rounded-lg font-bold transition-all shadow-lg shadow-black/20">
                    Testar Simulador
                </button>
                <button 
                    onClick={() => {
                        setActiveTab('ranks');
                        document.getElementById('details')?.scrollIntoView({behavior: 'smooth'});
                    }} 
                    className="px-8 py-3 bg-white/10 hover:bg-white/20 text-[#eedcc6] rounded-lg font-bold backdrop-blur-sm transition-all border border-[#eedcc6]/20"
                >
                    Ver Ranks
                </button>
            </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 space-y-24">

        {/* Core Concepts Cards */}
        <section className="grid md:grid-cols-3 gap-8 -mt-24 relative z-20">
            {/* XP Card */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border-b-4 border-[#4f3228] hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-[#eedcc6] rounded-xl flex items-center justify-center mb-6">
                    <BarChart3 className="w-8 h-8 text-[#4f3228]" />
                </div>
                <h3 className="text-xl font-bold text-[#4f3228] mb-3">XP (Experiência)</h3>
                <p className="text-[#4f3228]/80 leading-relaxed">
                    A cada aula assistida e exercício feito, você ganha XP. É o combustível que te faz subir de elo no nosso sistema de honra.
                </p>
            </div>

             {/* Pitercoins Card */}
             <div className="bg-white p-8 rounded-2xl shadow-xl border-b-4 border-[#eedcc6] hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-[#eedcc6]/40 rounded-xl flex items-center justify-center mb-6">
                    <Coins className="w-8 h-8 text-[#4f3228]" />
                </div>
                <h3 className="text-xl font-bold text-[#4f3228] mb-3">Pitercoins</h3>
                <p className="text-[#4f3228]/80 leading-relaxed">
                    Nossa moeda virtual. Acumule mantendo a constância nos estudos e troque por mentorias, descontos e brindes na loja.
                </p>
            </div>

             {/* Honra Card */}
             <div className="bg-white p-8 rounded-2xl shadow-xl border-b-4 border-[#4f3228] hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-[#eedcc6] rounded-xl flex items-center justify-center mb-6">
                    <ShieldCheck className="w-8 h-8 text-[#4f3228]" />
                </div>
                <h3 className="text-xl font-bold text-[#4f3228] mb-3">Sistema de Honra</h3>
                <p className="text-[#4f3228]/80 leading-relaxed">
                    Mostre sua dedicação. Comece no Aprendiz e prove seu valor até alcançar o cobiçado rank Monge ITER.
                </p>
            </div>
        </section>

        {/* Interactive Simulation */}
        <section id="simulation">
            <SimulationSection />
        </section>

        {/* Detailed Sections Tabs */}
        <section id="details">
            <div className="flex justify-center mb-10">
                <div className="inline-flex bg-[#eedcc6]/30 p-1 rounded-xl">
                    <button 
                        onClick={() => setActiveTab('overview')}
                        className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'overview' ? 'bg-[#4f3228] text-[#eedcc6] shadow-sm' : 'text-[#4f3228] hover:bg-[#eedcc6]/50'}`}
                    >
                        Visão Geral
                    </button>
                    <button 
                        onClick={() => setActiveTab('ranks')}
                        className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'ranks' ? 'bg-[#4f3228] text-[#eedcc6] shadow-sm' : 'text-[#4f3228] hover:bg-[#eedcc6]/50'}`}
                    >
                        Sistema de Honras
                    </button>
                    <button 
                        onClick={() => setActiveTab('rewards')}
                        className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'rewards' ? 'bg-[#4f3228] text-[#eedcc6] shadow-sm' : 'text-[#4f3228] hover:bg-[#eedcc6]/50'}`}
                    >
                        Loja de Pitercoins
                    </button>
                </div>
            </div>

            {/* Tab Content */}
            <div className="min-h-[400px]">
                {activeTab === 'overview' && (
                    <div className="grid md:grid-cols-2 gap-12 items-center animate-fade-in">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold text-[#4f3228]">Como funciona o ciclo?</h2>
                            <div className="space-y-4">
                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-[#eedcc6] text-[#4f3228] flex items-center justify-center font-bold shrink-0">1</div>
                                    <div>
                                        <h4 className="font-bold text-[#4f3228]">Estude</h4>
                                        <p className="text-[#4f3228]/70 text-sm">Assista aulas e faça exercícios na plataforma.</p>
                                    </div>
                                </div>
                                <div className="h-8 border-l-2 border-dashed border-[#eedcc6] ml-4"></div>
                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-[#eedcc6] text-[#4f3228] flex items-center justify-center font-bold shrink-0">2</div>
                                    <div>
                                        <h4 className="font-bold text-[#4f3228]">Ganhe Recompensas</h4>
                                        <p className="text-[#4f3228]/70 text-sm">Receba XP automático e Pitercoins por metas diárias.</p>
                                    </div>
                                </div>
                                <div className="h-8 border-l-2 border-dashed border-[#eedcc6] ml-4"></div>
                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-[#eedcc6] text-[#4f3228] flex items-center justify-center font-bold shrink-0">3</div>
                                    <div>
                                        <h4 className="font-bold text-[#4f3228]">Evolua</h4>
                                        <p className="text-[#4f3228]/70 text-sm">Suba de Rank e troque suas moedas por prêmios.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-[#4f3228] rounded-2xl p-8 text-[#eedcc6] relative overflow-hidden">
                             <div className="absolute top-0 right-0 w-64 h-64 bg-[#eedcc6] rounded-full blur-[100px] opacity-10"></div>
                             <h3 className="text-2xl font-bold mb-4 relative z-10">Dica do Mentor</h3>
                             <p className="text-[#eedcc6]/80 relative z-10">
                                 "A constância é mais importante que a intensidade. O sistema de gamificação foi desenhado para premiar quem estuda um pouco todo dia, e não quem estuda tudo de uma vez só na véspera."
                             </p>
                             <div className="mt-6 flex items-center gap-3 relative z-10">
                                 <img 
                                    src="https://i.im.ge/2025/12/25/BjfnU6.foto-jn.png" 
                                    alt="João Evangelista"
                                    className="w-10 h-10 rounded-full object-cover border border-[#eedcc6]/30"
                                 />
                                 <div>
                                     <p className="font-semibold text-sm">João Evangelista</p>
                                     <p className="text-xs text-[#eedcc6]/60">Mentoria ITER</p>
                                 </div>
                             </div>
                        </div>
                    </div>
                )}

                {activeTab === 'ranks' && (
                    <div className="bg-white rounded-2xl shadow-sm border border-[#eedcc6]/30 overflow-hidden animate-fade-in">
                        <div className="grid divide-y divide-[#eedcc6]/30">
                            {RANKS.map((rank) => (
                                <div key={rank.tier} className="p-6 flex flex-col md:flex-row items-center gap-6 hover:bg-[#eedcc6]/10 transition-colors">
                                    <RankBadge tier={rank.tier} size="lg" className="shrink-0" />
                                    <div className="flex-1 text-center md:text-left">
                                        <h3 className={`text-xl font-bold ${rank.iconColor}`}>{rank.tier}</h3>
                                        <p className="text-[#4f3228]/60 text-sm">{rank.description}</p>
                                    </div>
                                    <div className="flex flex-col items-center md:items-end min-w-[120px]">
                                        <span className="text-xs text-[#4f3228]/50 font-semibold uppercase">XP Necessário</span>
                                        <span className="text-lg font-bold text-[#4f3228]">{rank.minXp.toLocaleString()} XP</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'rewards' && (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                        {REWARDS.map((reward) => (
                            <div key={reward.id} className="group bg-white rounded-xl shadow-sm border border-[#eedcc6]/30 overflow-hidden hover:shadow-lg transition-all duration-300">
                                <div className="h-48 overflow-hidden relative">
                                    <img 
                                        src={reward.image} 
                                        alt={reward.name} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded shadow-sm text-[#4f3228] uppercase">
                                        {reward.category}
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="font-bold text-[#4f3228] mb-2">{reward.name}</h3>
                                    <div className="flex justify-between items-center mt-4">
                                        <div className="flex items-center gap-1.5 text-yellow-600 font-bold">
                                            <Coins className="w-4 h-4" />
                                            {reward.cost}
                                        </div>
                                        <a 
                                            href="https://wa.me/qr/VM4CQU3VTPV7I1"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-4 py-2 bg-[#4f3228] text-[#eedcc6] rounded-lg text-xs font-bold hover:bg-[#3e2720] transition-colors flex items-center gap-1 shadow-md hover:shadow-lg"
                                        >
                                            Comprar <ChevronRight className="w-3 h-3" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {/* More comming soon card */}
                        <div className="bg-[#eedcc6]/10 rounded-xl border-2 border-dashed border-[#eedcc6]/30 flex flex-col items-center justify-center p-8 text-center">
                            <Gift className="w-12 h-12 text-[#4f3228]/30 mb-4" />
                            <h3 className="font-bold text-[#4f3228]/50">Mais prêmios em breve</h3>
                            <p className="text-sm text-[#4f3228]/40 mt-2">A loja é atualizada mensalmente com novidades.</p>
                        </div>
                    </div>
                )}
            </div>
        </section>

      </main>

      <footer className="bg-[#4f3228] text-[#eedcc6] py-12 border-t border-[#3e2720]">
          <div className="container mx-auto px-4 text-center">
              <div className="flex justify-center items-center gap-3 mb-6">
                  {/* Logo Container - Footer */}
                  <div className="w-12 h-12 bg-[#eedcc6] rounded-full p-2 flex items-center justify-center">
                     <img 
                        src={LOGO_URL} 
                        alt="Logo ITER" 
                        className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-xl font-bold text-white">Mentoria ITER</span>
              </div>
              <p className="text-sm text-[#eedcc6]/80">
                  © 2024 Mentoria ITER. Todos os direitos reservados.
              </p>
              <p className="text-xs mt-2 opacity-50">
                  O sistema de gamificação pode sofrer alterações sem aviso prévio.
              </p>
          </div>
      </footer>

      {/* Chatbot Integration */}
      <ChatAssistant />

    </div>
  );
};

export default App;