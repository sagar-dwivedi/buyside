import { Platform, useColorScheme } from 'react-native';

const light = {
  background: '#F7F8F6',
  surface: '#FFFFFF',
  border: '#D9DED8',
  text: '#17201B',
  muted: '#5A665F',
  accent: '#17614A',
  onAccent: '#FFFFFF',
  card: '#17614A',
  onCard: '#FFFFFF',
  cardTrack: 'rgba(255, 255, 255, 0.3)',
  ripple: 'rgba(255, 255, 255, 0.25)',
  correct: '#17614A',
  correctTint: '#E3F0EA',
  wrong: '#A8321F',
  wrongTint: '#FAE9E5',
};

const dark: typeof light = {
  background: '#101512',
  surface: '#1A211D',
  border: '#323D37',
  text: '#EDF2EE',
  muted: '#A3B0A8',
  accent: '#7FD1B0',
  onAccent: '#0C2219',
  card: '#1C4637',
  onCard: '#EDF2EE',
  cardTrack: 'rgba(255, 255, 255, 0.22)',
  ripple: 'rgba(0, 0, 0, 0.18)',
  correct: '#7FD1B0',
  correctTint: '#19332A',
  wrong: '#F39A86',
  wrongTint: '#3A211C',
};

export function useTheme() {
  return useColorScheme() === 'dark' ? dark : light;
}

export const mono = Platform.select({ ios: 'Menlo', default: 'monospace' });
