import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import HeroAvatar from '../../components/HeroAvatar';
import HeroAvatarPicker from '../../components/HeroAvatarPicker';
import { HEROES } from '../../data/heroes';
import { suggestCounters } from '../../lib/suggestCounters';
import { Theme, useTheme } from '../../theme/theme';

const MAX_ENEMIES = 5;

export default function PickerScreen() {
  const theme = useTheme();
  const styles = getStyles(theme);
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

      <HeroAvatarPicker heroes={HEROES} selectedIds={selected} onToggle={toggle} theme={theme} />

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

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    instruction: {
      fontSize: 13,
      color: theme.subText,
      paddingHorizontal: 16,
      paddingTop: 12,
      paddingBottom: 8,
      lineHeight: 18,
    },
    list: { paddingHorizontal: 16, paddingBottom: 24, marginTop: 8 },
    suggestionCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      backgroundColor: theme.cardBackground,
      borderRadius: 12,
      padding: 12,
      marginBottom: 10,
    },
    suggestionName: { fontSize: 16, fontWeight: '700', color: theme.text },
    beatsText: { fontSize: 12, color: theme.positive, marginTop: 4 },
    losesText: { fontSize: 12, color: theme.negative, marginTop: 2 },
    empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
    emptyText: { fontSize: 13, color: theme.subText, textAlign: 'center' },
  });
