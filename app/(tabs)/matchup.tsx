import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import HeroAvatarPicker from '../../components/HeroAvatarPicker';
import HeroCard from '../../components/HeroCard';
import { HEROES, getHeroesByRole } from '../../data/heroes';
import { Role, ROLE_LABEL } from '../../data/types';
import { getMatchup } from '../../lib/matchup';
import { getMyRole } from '../../lib/preferences';
import { Theme, useTheme } from '../../theme/theme';

const FILTERS: Array<{ key: Role | 'all'; label: string }> = [
  { key: 'all', label: 'すべて' },
  { key: 'tank', label: ROLE_LABEL.tank },
  { key: 'damage', label: ROLE_LABEL.damage },
  { key: 'support', label: ROLE_LABEL.support },
];

export default function MatchupScreen() {
  const theme = useTheme();
  const styles = getStyles(theme);
  const router = useRouter();
  const [myRoleFilter, setMyRoleFilter] = useState<Role | 'all'>('all');
  const [myId, setMyId] = useState<string | null>(null);
  const [enemyId, setEnemyId] = useState<string | null>(null);

  useEffect(() => {
    getMyRole().then(setMyRoleFilter);
  }, []);

  const myHeroes = useMemo(
    () => (myRoleFilter === 'all' ? HEROES : getHeroesByRole(myRoleFilter)),
    [myRoleFilter]
  );

  const result = useMemo(() => {
    if (!myId || !enemyId) return null;
    return getMatchup(myId, enemyId);
  }, [myId, enemyId]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionLabel}>自分のヒーロー</Text>
      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <Pressable
            key={f.key}
            onPress={() => setMyRoleFilter(f.key)}
            style={[styles.filterChip, myRoleFilter === f.key && styles.filterChipActive]}
          >
            <Text style={[styles.filterChipText, myRoleFilter === f.key && styles.filterChipTextActive]}>
              {f.label}
            </Text>
          </Pressable>
        ))}
      </View>
      <HeroAvatarPicker
        heroes={myHeroes}
        selectedIds={myId ? [myId] : []}
        onToggle={(id) => setMyId(id === myId ? null : id)}
        theme={theme}
      />

      <Text style={[styles.sectionLabel, { marginTop: 20 }]}>相手のヒーロー</Text>
      <HeroAvatarPicker
        heroes={HEROES}
        selectedIds={enemyId ? [enemyId] : []}
        onToggle={(id) => setEnemyId(id === enemyId ? null : id)}
        theme={theme}
      />

      <View style={styles.resultArea}>
        {!result && (
          <Text style={styles.emptyText}>自分と相手のヒーローを1体ずつ選んでください</Text>
        )}
        {result && result.verdict === 'mirror' && (
          <View style={styles.verdictCard}>
            <Text style={[styles.verdictLabel, { color: theme.subText }]}>ミラーマッチ</Text>
            <Text style={styles.verdictBody}>同じヒーロー同士なので、有利不利は基本的にありません。立ち回りやポジショニングで差をつけましょう。</Text>
          </View>
        )}
        {result && result.verdict === 'advantage' && (
          <View style={styles.verdictCard}>
            <Text style={[styles.verdictLabel, { color: theme.positive }]}>有利</Text>
            <Text style={styles.verdictBody}>
              {result.myHero.name}は{result.enemyHero.name}に有利です。
            </Text>
            <Text style={styles.verdictTip}>{result.myHero.tips}</Text>
          </View>
        )}
        {result && result.verdict === 'disadvantage' && (
          <View style={styles.verdictCard}>
            <Text style={[styles.verdictLabel, { color: theme.negative }]}>不利</Text>
            <Text style={styles.verdictBody}>
              {result.myHero.name}は{result.enemyHero.name}に不利です。相手の立ち回りに注意しましょう。
            </Text>
            <Text style={styles.verdictTip}>{result.enemyHero.tips}</Text>
          </View>
        )}
        {result && result.verdict === 'neutral' && (
          <View style={styles.verdictCard}>
            <Text style={[styles.verdictLabel, { color: theme.subText }]}>互角</Text>
            <Text style={styles.verdictBody}>
              {result.myHero.name}と{result.enemyHero.name}に特に有利不利はありません。立ち回りで差をつけましょう。
            </Text>
          </View>
        )}

        {result && (result.verdict === 'disadvantage' || result.verdict === 'neutral') && (
          <HeroCard
            hero={result.enemyHero}
            subtitle="このヒーローの詳細を見る"
            onPress={() => router.push(`/hero/${result.enemyHero.id}`)}
          />
        )}
      </View>
    </ScrollView>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    content: { paddingBottom: 32 },
    sectionLabel: {
      fontSize: 14,
      fontWeight: '700',
      color: theme.text,
      paddingHorizontal: 16,
      marginTop: 12,
      marginBottom: 8,
    },
    filterRow: {
      flexDirection: 'row',
      gap: 8,
      paddingHorizontal: 16,
      marginBottom: 8,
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
    filterChipText: {
      fontSize: 13,
      fontWeight: '600',
      color: theme.chipText,
    },
    filterChipTextActive: {
      color: theme.chipTextActive,
    },
    resultArea: {
      paddingHorizontal: 16,
      marginTop: 24,
    },
    emptyText: {
      fontSize: 13,
      color: theme.subText,
      textAlign: 'center',
      paddingVertical: 24,
    },
    verdictCard: {
      backgroundColor: theme.cardBackground,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    verdictLabel: {
      fontSize: 20,
      fontWeight: '800',
      marginBottom: 8,
    },
    verdictBody: {
      fontSize: 14,
      color: theme.text,
      lineHeight: 20,
      marginBottom: 8,
    },
    verdictTip: {
      fontSize: 13,
      color: theme.subText,
      lineHeight: 19,
    },
  });
