import { useColorScheme } from 'react-native';

export interface Theme {
  dark: boolean;
  background: string;
  cardBackground: string;
  text: string;
  subText: string;
  border: string;
  accent: string;
  tabBarBackground: string;
  chipBackground: string;
  chipActiveBackground: string;
  chipText: string;
  chipTextActive: string;
  tipBoxBackground: string;
  positive: string;
  negative: string;
}

const light: Theme = {
  dark: false,
  background: '#F2F3F5',
  cardBackground: '#FFFFFF',
  text: '#1A1A1A',
  subText: '#777777',
  border: '#E4E6EA',
  accent: '#3B82C4',
  tabBarBackground: '#FFFFFF',
  chipBackground: '#E4E6EA',
  chipActiveBackground: '#3B82C4',
  chipText: '#555555',
  chipTextActive: '#FFFFFF',
  tipBoxBackground: '#EAF2FA',
  positive: '#3BA35C',
  negative: '#C4463B',
};

const dark: Theme = {
  dark: true,
  background: '#121316',
  cardBackground: '#1E2024',
  text: '#F2F2F2',
  subText: '#9A9CA3',
  border: '#2C2E33',
  accent: '#5FA8E0',
  tabBarBackground: '#1A1B1E',
  chipBackground: '#2C2E33',
  chipActiveBackground: '#5FA8E0',
  chipText: '#C7C9CF',
  chipTextActive: '#121316',
  tipBoxBackground: '#1D2A36',
  positive: '#4FBE78',
  negative: '#E0837A',
};

export function useTheme(): Theme {
  const scheme = useColorScheme();
  return scheme === 'dark' ? dark : light;
}
