export enum RankTier {
  Aprendiz = 'Aprendiz',
  Escudeiro = 'Escudeiro',
  Cavaleiro = 'Cavaleiro',
  Comandante = 'Comandante',
  Mestre = 'Mestre',
  Sabio = 'Sábio',
  Regicida = 'Regicida',
  MongeITER = 'Monge ITER'
}

export interface Rank {
  tier: RankTier;
  minXp: number;
  color: string;
  iconColor: string;
  description: string;
}

export interface Reward {
  id: string;
  name: string;
  cost: number;
  category: 'Digital' | 'Físico' | 'Mentoria';
  image: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}