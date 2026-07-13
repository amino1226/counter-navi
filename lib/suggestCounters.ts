import { HEROES, getHero } from '../data/heroes';
import { Hero } from '../data/types';

export interface Suggestion {
  hero: Hero;
  beats: Hero[];
  losesTo: Hero[];
  score: number;
}

export function suggestCounters(enemyIds: string[]): Suggestion[] {
  if (enemyIds.length === 0) return [];

  const enemies = enemyIds.map(getHero).filter(Boolean) as Hero[];

  const suggestions: Suggestion[] = HEROES.filter((h) => !enemyIds.includes(h.id)).map((h) => {
    const beats = enemies.filter((e) => h.strongAgainst.includes(e.id));
    const losesTo = enemies.filter((e) => h.weakAgainst.includes(e.id));
    return {
      hero: h,
      beats,
      losesTo,
      score: beats.length - losesTo.length,
    };
  });

  return suggestions
    .filter((s) => s.beats.length > 0)
    .sort((a, b) => b.score - a.score || b.beats.length - a.beats.length);
}
