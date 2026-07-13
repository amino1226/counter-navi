import { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import HeroAvatar from '../../components/HeroAvatar';
import { HEROES } from '../../data/heroes';
import { suggestCounters } from '../../lib/suggestCounters';

const MAX_ENEMIES = 5;

export default function PickerScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= MAX_ENEMIES) return prev;
      return [...prev, id];
    });
  };

  const suggestions = useMemo(() => suggestCounters(selected), [selected]);

  return (
    <View style={styles.container}>
      <Text style={styles.instruction}>
        敵チームのヒーローを選ぶと（最大{MAX_ENEMIES}人）、おすすめのカウンターピックを提案します。
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.grid}>
        <View style={styles.gridInner}>
          {HEROES.map((h) => {
            const active = selected.includes(h.id);
            return (
              <Pressable key={h.id} onPress={() => toggle(h.id)} style={styles.avatarWrap}>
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

      {selected.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>敵ヒーローを選択すると提案が表示されます</Text>
        </View>
      ) : (
        <FlatList
          data={suggestions}
          keyExtractor={(s) => s.hero.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>有効なカウンターが見つかりませんでした</Text>
            </View>
          }
          renderItem={({ item }) => (
            <Pressable
              style={styles.suggestionCard}
              onPress={() => router.push(`/hero/${item.hero.id}`)}
            >
              <HeroAvatar hero={item.hero} size={48} />
              <View style={{ flex: 1 }}>
                <Text style={styles.suggestionName}>{item.hero.name}</Text>
                {item.beats.length > 0 && (
                  <Text style={styles.beatsText}>
                    有利: {item.beats.map((b) => b.name).join('、')}
                  </Text>
                )}
                {item.losesTo.length > 0 && (
                  <Text style={styles.losesText}>
                    注意: {item.losesTo.map((b) => b.name).join('、')}
                  </Text>
                )}
              </View>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F3F5' },
  instruction: {
    fontSize: 13,
    color: '#555',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    lineHeight: 18,
  },
  grid: { flexGrow: 0, height: 92, marginBottom: 8 },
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
  avatarLabel: { fontSize: 10, color: '#555', marginTop: 4, textAlign: 'center' },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  suggestionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  suggestionName: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
  beatsText: { fontSize: 12, color: '#3BA35C', marginTop: 4 },
  losesText: { fontSize: 12, color: '#C4463B', marginTop: 2 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  emptyText: { fontSize: 13, color: '#999', textAlign: 'center' },
});
