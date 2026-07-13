import { StyleSheet, Text, View } from 'react-native';
import { Hero, ROLE_COLOR } from '../data/types';

export default function HeroAvatar({ hero, size = 48 }: { hero: Hero; size?: number }) {
  return (
    <View
      style={[
        styles.circle,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: ROLE_COLOR[hero.role],
        },
      ]}
    >
      <Text style={[styles.letter, { fontSize: size * 0.42 }]}>{hero.name.charAt(0)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  letter: {
    color: '#fff',
    fontWeight: '700',
  },
});
