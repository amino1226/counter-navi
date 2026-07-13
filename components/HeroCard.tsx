import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Hero, ROLE_LABEL, TIER_COLOR } from '../data/types';
import { Theme, useTheme } from '../theme/theme';
import HeroAvatar from './HeroAvatar';

export default function HeroCard({
  hero,
  onPress,
  subtitle,
}: {
  hero: Hero;
  onPress?: () => void;
  subtitle?: string;
}) {
  const theme = useTheme();
  const styles = getStyles(theme);
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <HeroAvatar hero={hero} />
      <View style={styles.info}>
        <Text style={styles.name}>{hero.name}</Text>
        <Text style={styles.sub}>{subtitle ?? ROLE_LABEL[hero.role]}</Text>
      </View>
      <View style={[styles.tierBadge, { backgroundColor: TIER_COLOR[hero.tier] }]}>
        <Text style={styles.tierText}>{hero.tier}</Text>
      </View>
    </Pressable>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.cardBackground,
      borderRadius: 12,
      padding: 12,
      marginBottom: 10,
      gap: 12,
      shadowColor: '#000',
      shadowOpacity: theme.dark ? 0.3 : 0.06,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 2 },
      elevation: 1,
    },
    info: {
      flex: 1,
    },
    name: {
      fontSize: 16,
      fontWeight: '700',
      color: theme.text,
    },
    sub: {
      fontSize: 13,
      color: theme.subText,
      marginTop: 2,
    },
    tierBadge: {
      width: 28,
      height: 28,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tierText: {
      color: '#fff',
      fontWeight: '700',
      fontSize: 13,
    },
  });
