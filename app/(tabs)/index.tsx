import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import HeroCard from '../../components/HeroCard';
import { HEROES } from '../../data/heroes';
import { Role, ROLE_LABEL } from '../../data/types';

const FILTERS: Array<{ key: Role | 'all'; label: string }> = [
  { key: 'all', label: 'すべて' },
  { key: 'tank', label: ROLE_LABEL.tank },
  { key: 'damage', label: ROLE_LABEL.damage },
  { key: 'support', label: ROLE_LABEL.support },
];

export default function HomeScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<Role | 'all'>('all');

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
            onPress={() => setFilter(f.key)}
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F3F5' },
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
    backgroundColor: '#E4E6EA',
  },
  filterChipActive: {
    backgroundColor: '#3B82C4',
  },
  filterText: {
    fontSize: 13,
    color: '#555',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#fff',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
});
