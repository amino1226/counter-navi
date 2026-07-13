import { getHero } from '../data/heroes';
import { Hero } from '../data/types';

export type MatchupVerdict = 'advantage' | 'disadvantage' | 'neutral' | 'mirror';

export interface MatchupResult {
  verdict: MatchupVerdict;
  myHero: Hero;
  enemyHero: Hero;
}

export function getMatchup(myId: string, enemyId: string): MatchupResult | null {
  const myHero = getHero(myId);
  const enemyHero = getHero(enemyId);
  if (!myHero || !enemyHero) return null;

  if (myId === enemyId) {
    return { verdict: 'mirror', myHero, enemyHero };
  }

  let verdict: MatchupVerdict = 'neutral';
  if (myHero.strongAgainst.includes(enemyId)) {
    verdict = 'advantage';
  } else if (myHero.weakAgainst.includes(enemyId)) {
    verdict = 'disadvantage';
  }
  return { verdict, myHero, enemyHero };
}
