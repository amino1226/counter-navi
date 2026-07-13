import { SectionList, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import HeroCard from '../../components/HeroCard';
import { HEROES } from '../../data/heroes';
import { Tier, TIER_COLOR } from '../../data/types';
import { Theme, useTheme } from '../../theme/theme';

const TIER_ORDER: Tier[] = ['S', 'A', 'B', 'C'];

export default function TierListScreen() {
  const theme = useTheme();
  const styles = getStyles(theme);
  const router = useRouter();

  const sections = TIER_ORDER.map((tier) => ({
    title: tier,
    data: HEROES.filter((h) => h.tier === tier),
  })).filter((s) => s.data.length > 0);

  return (
    <View style={styles.container}>
      <Text style={styles.disclaimer}>
        ※ コミュニティで一般的に語られる相性・機動力・妨害力を踏まえた独自の参考ティアです。実測の勝率データではなく、パッチによって変動します。
      </Text>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <View style={[styles.tierDot, { backgroundColor: TIER_COLOR[section.title as Tier] }]}>
              <Text style={styles.tierDotText}>{section.title}</Text>
            </View>
            <Text style={styles.sectionTitle}>ティア {section.title}</Text>
          </View>
        )}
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
    disclaimer: {
      fontSize: 12,
      color: theme.subText,
      paddingHorizontal: 16,
      paddingTop: 12,
      paddingBottom: 4,
      lineHeight: 17,
    },
    list: { paddingHorizontal: 16, paddingBottom: 24 },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginTop: 16,
      marginBottom: 8,
    },
    tierDot: {
      width: 24,
      height: 24,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tierDotText: { color: '#fff', fontWeight: '700', fontSize: 12 },
    sectionTitle: { fontSize: 15, fontWeight: '700', color: theme.text },
  });
