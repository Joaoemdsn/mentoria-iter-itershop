import { Rank, RankTier, Reward } from './types';

export const RANKS: Rank[] = [
  { tier: RankTier.Aprendiz, minXp: 0, color: 'bg-slate-400', iconColor: 'text-slate-400', description: 'O começo da jornada. Todo herói começa aqui.' },
  { tier: RankTier.Escudeiro, minXp: 500, color: 'bg-orange-600', iconColor: 'text-orange-600', description: 'Primeiros passos rumo à aprovação.' },
  { tier: RankTier.Cavaleiro, minXp: 1200, color: 'bg-slate-300', iconColor: 'text-slate-300', description: 'Consistência é a chave.' },
  { tier: RankTier.Comandante, minXp: 2500, color: 'bg-yellow-400', iconColor: 'text-yellow-400', description: 'Você já brilha entre os demais.' },
  { tier: RankTier.Mestre, minXp: 4500, color: 'bg-cyan-300', iconColor: 'text-cyan-300', description: 'Elite acadêmica em formação.' },
  { tier: RankTier.Sabio, minXp: 7000, color: 'bg-blue-400', iconColor: 'text-blue-400', description: 'Resiliência inquebrável.' },
  { tier: RankTier.Regicida, minXp: 10000, color: 'bg-purple-500', iconColor: 'text-purple-500', description: 'Domínio total do conteúdo.' },
  { tier: RankTier.MongeITER, minXp: 15000, color: 'bg-rose-500', iconColor: 'text-rose-500', description: 'A lenda da aprovação.' },
];

export const REWARDS: Reward[] = [
  { id: '1', name: 'Desconto Curso de Férias', cost: 500, category: 'Digital', image: 'https://i.im.ge/2025/12/25/BjklWY.ITER.png' },
  { id: '2', name: 'Mentoria 1:1 (30min)', cost: 2500, category: 'Mentoria', image: 'https://i.im.ge/2025/12/25/BjfJTz.ITER-5.png' },
  { id: '3', name: 'Kit ITER (Caderno + Caneta)', cost: 1500, category: 'Físico', image: 'https://i.im.ge/2025/12/25/Bjf4YF.paper-stack-presentation-mockup-1.png' },
  { id: '4', name: 'E-Book Linguagens UEMA', cost: 800, category: 'Digital', image: 'https://i.im.ge/2025/12/25/Bjfes9.Inicio.jpeg' },
  { id: '6', name: 'Revisão de Redação Extra', cost: 600, category: 'Mentoria', image: 'https://i.im.ge/2025/12/25/BjfIxK.redacao-icon.jpeg' },
];

export const SYSTEM_INSTRUCTION = `
Você é o "Piter", o assistente oficial de gamificação da Mentoria ITER.
Sua missão é explicar aos alunos como o sistema funciona de forma motivadora e clara.

Regras do Sistema:
1. **XP (Experiência):** Ganho ao completar aulas, exercícios, simulados e redações. O XP define o seu Rank de Honra. O XP nunca é gasto, apenas acumulado.
2. **Pitercoins ($P):** Moeda virtual ganha ao completar desafios diários e manter a ofensiva (dias seguidos estudando). Pitercoins são usadas na LOJA para comprar recompensas reais e digitais.
3. **Honra (Ranks):** O sistema de patentes baseado no XP total.
   - Aprendiz (0 XP)
   - Escudeiro (500 XP)
   - Cavaleiro (1200 XP)
   - Comandante (2500 XP)
   - Mestre (4500 XP)
   - Sábio (7000 XP)
   - Regicida (10000 XP)
   - Monge ITER (15000 XP)

Tom de voz: Encorajador, jovem, focado em vestibulares e ENEM. Use emojis.
Se o usuário perguntar algo fora do contexto de gamificação ou estudos, gentilmente traga de volta para o tema.
`;