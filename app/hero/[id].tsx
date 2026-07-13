import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import HeroAvatar from '../../components/HeroAvatar';
import HeroCard from '../../components/HeroCard';
import { getHero } from '../../data/heroes';
import { ROLE_LABEL } from '../../data/types';
import { Theme, useTheme } from '../../theme/theme';

export default function HeroDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const styles = getStyles(theme);
  const hero = getHero(id);

  if (!hero) {
    return (
      <View style={styles.center}>
        <Text style={{ color: theme.text }}>ヒーローが見つかりませんでした。</Text>
      </View>
    );
  }

  const strong = hero.strongAgainst.map(getHero).filter(Boolean) as NonNullable<
    ReturnType<typeof getHero>
  >[];
  const weak = hero.weakAgainst.map(getHero).filter(Boolean) as NonNullable<
    ReturnType<typeof getHero>
  >[];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: hero.name }} />
      <View style={styles.header}>
        <HeroAvatar hero={hero} size={72} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{hero.name}</Text>
          <Text style={styles.role}>
            {ROLE_LABEL[hero.role]} ・ ティア {hero.tier}
          </Text>
        </View>
      </View>

      <Text style={styles.summary}>{hero.summary}</Text>

      <View style={styles.tipBox}>
        <Text style={styles.tipLabel}>立ち回りのヒント</Text>
        <Text style={styles.tipText}>{hero.tips}</Text>
      </View>

      <Text style={styles.sectionTitle}>💪 このヒーローが有利な相手</Text>
      {strong.length === 0 && <Text style={styles.emptyText}>データなし</Text>}
      {strong.map((h) => (
        <HeroCard key={h.id} hero={h} subtitle="対策しやすい" onPress={() => router.push(`/hero/${h.id}`)} />
      ))}

      <Text style={styles.sectionTitle}>⚠️ このヒーローが不利な相手</Text>
      {weak.length === 0 && <Text style={styles.emptyText}>データなし</Text>}
      {weak.map((h) => (
        <HeroCard key={h.id} hero={h} subtitle="注意が必要" onPress={() => router.push(`/hero/${h.id}`)} />
      ))}
    </ScrollView>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    content: { padding: 16, paddingBottom: 32 },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.background },
    header: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 12 },
    name: { fontSize: 22, fontWeight: '700', color: theme.text },
    role: { fontSize: 14, color: theme.subText, marginTop: 4 },
    summary: { fontSize: 15, color: theme.text, lineHeight: 22, marginBottom: 16 },
    tipBox: {
      backgroundColor: theme.tipBoxBackground,
      borderRadius: 12,
      padding: 14,
      marginBottom: 20,
    },
    tipLabel: { fontSize: 13, fontWeight: '700', color: theme.accent, marginBottom: 6 },
    tipText: { fontSize: 14, color: theme.text, lineHeight: 20 },
    sectionTitle: { fontSize: 16, fontWeight: '700', color: theme.text, marginTop: 8, marginBottom: 10 },
    emptyText: { fontSize: 13, color: theme.subText, marginBottom: 10 },
  });
