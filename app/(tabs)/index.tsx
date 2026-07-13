import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import HeroCard from '../../components/HeroCard';
import { HEROES } from '../../data/heroes';
import { Role, ROLE_LABEL } from '../../data/types';
import { getMyRole, setMyRole } from '../../lib/preferences';
import { Theme, useTheme } from '../../theme/theme';

const FILTERS: Array<{ key: Role | 'all'; label: string }> = [
  { key: 'all', label: 'すべて' },
  { key: 'tank', label: ROLE_LABEL.tank },
  { key: 'damage', label: ROLE_LABEL.damage },
  { key: 'support', label: ROLE_LABEL.support },
];

export default function HomeScreen() {
  const theme = useTheme();
  const styles = getStyles(theme);
  const router = useRouter();
  const [filter, setFilter] = useState<Role | 'all'>('all');

  useEffect(() => {
    getMyRole().then(setFilter);
  }, []);

  const handleFilterChange = (key: Role | 'all') => {
    setFilter(key);
    setMyRole(key);
  };

  const heroes = useMemo(
    () => (filter === 'all' ? HEROES : HEROES.filter((h) => h.role === filter)),
    [filter]
  );

  return (
    <View style={styles.container}>
      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <Pressable
            key={f.key}
            onPress={() => handleFilterChange(f.key)}
            style={[styles.filterChip, filter === f.key && styles.filterChipActive]}
          >
            <Text style={[styles.filterText, filter === f.key && styles.filterTextActive]}>
              {f.label}
            </Text>
          </Pressable>
        ))}
      </View>
      <FlatList
        data={heroes}
        keyExtractor={(h) => h.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <HeroCard hero={item} onPress={() => router.push(`/hero/${item.id}`)} />
        )}
      />
    </View>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    filterRow: {
      flexDirection: 'row',
      gap: 8,
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    filterChip: {
      paddingHorizontal: 14,
      paddingVertical: 6,
      borderRadius: 16,
      backgroundColor: theme.chipBackground,
    },
    filterChipActive: {
      backgroundColor: theme.chipActiveBackground,
    },
    filterText: {
      fontSize: 13,
      color: theme.chipText,
      fontWeight: '600',
    },
    filterTextActive: {
      color: theme.chipTextActive,
    },
    list: {
      paddingHorizontal: 16,
      paddingBottom: 24,
    },
  });
