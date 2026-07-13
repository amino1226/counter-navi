import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Hero } from '../data/types';
import { Theme } from '../theme/theme';
import HeroAvatar from './HeroAvatar';

export default function HeroAvatarPicker({
  heroes,
  selectedIds,
  onToggle,
  theme,
}: {
  heroes: Hero[];
  selectedIds: string[];
  onToggle: (id: string) => void;
  theme: Theme;
}) {
  const styles = getStyles(theme);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.grid}>
      <View style={styles.gridInner}>
        {heroes.map((h) => {
          const active = selectedIds.includes(h.id);
          return (
            <Pressable key={h.id} onPress={() => onToggle(h.id)} style={styles.avatarWrap}>
              <View style={[styles.avatarRing, active && styles.avatarRingActive]}>
                <HeroAvatar hero={h} size={44} />
              </View>
              <Text style={styles.avatarLabel} numberOfLines={1}>
                {h.name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    grid: { flexGrow: 0, height: 92 },
    gridInner: { flexDirection: 'row', paddingHorizontal: 12, gap: 4 },
    avatarWrap: { alignItems: 'center', width: 62, paddingVertical: 6 },
    avatarRing: {
      padding: 3,
      borderRadius: 26,
      borderWidth: 2,
      borderColor: 'transparent',
    },
    avatarRingActive: {
      borderColor: '#E0A526',
    },
    avatarLabel: { fontSize: 10, color: theme.subText, marginTop: 4, textAlign: 'center' },
  });
