export type Role = 'tank' | 'damage' | 'support';

export type Tier = 'S' | 'A' | 'B' | 'C';

export interface Hero {
  id: string;
  name: string;
  nameEn: string;
  role: Role;
  tier: Tier;
  summary: string;
  tips: string;
  strongAgainst: string[];
  weakAgainst: string[];
}

export const ROLE_LABEL: Record<Role, string> = {
  tank: 'タンク',
  damage: 'ダメージ',
  support: 'サポート',
};

export const ROLE_COLOR: Record<Role, string> = {
  tank: '#3B82C4',
  damage: '#C4463B',
  support: '#3BA35C',
};

export const TIER_COLOR: Record<Tier, string> = {
  S: '#E0A526',
  A: '#7C5CE0',
  B: '#3B82C4',
  C: '#8A8A8A',
};
