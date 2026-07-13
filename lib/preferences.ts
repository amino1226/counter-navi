import AsyncStorage from '@react-native-async-storage/async-storage';
import { Role } from '../data/types';

const MY_ROLE_KEY = 'counter-navi:myRole';

export type RoleFilter = Role | 'all';

export async function getMyRole(): Promise<RoleFilter> {
  const v = await AsyncStorage.getItem(MY_ROLE_KEY);
  if (v === 'tank' || v === 'damage' || v === 'support') return v;
  return 'all';
}

export async function setMyRole(role: RoleFilter): Promise<void> {
  await AsyncStorage.setItem(MY_ROLE_KEY, role);
}
