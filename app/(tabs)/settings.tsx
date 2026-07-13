import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CHANGELOG, LAST_UPDATED } from '../../data/changelog';
import { Role, ROLE_LABEL } from '../../data/types';
import { getMyRole, setMyRole } from '../../lib/preferences';
import { Theme, useTheme } from '../../theme/theme';

const ROLE_OPTIONS: Array<{ key: Role | 'all'; label: string }> = [
  { key: 'all', label: '固定しない' },
  { key: 'tank', label: ROLE_LABEL.tank },
  { key: 'damage', label: ROLE_LABEL.damage },
  { key: 'support', label: ROLE_LABEL.support },
];

export default function SettingsScreen() {
  const theme = useTheme();
  const styles = getStyles(theme);
  const [role, setRole] = useState<Role | 'all'>('all');

  useEffect(() => {
    getMyRole().then(setRole);
  }, []);

  const handleSelect = (key: Role | 'all') => {
    setRole(key);
    setMyRole(key);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>マイロール</Text>
      <Text style={styles.sectionDesc}>
        よく使うロールを固定すると、一覧画面とマッチアップ画面が次回起動時もそのロールで開きます。
      </Text>
      <View style={styles.optionList}>
        {ROLE_OPTIONS.map((opt) => (
          <Pressable key={opt.key} style={styles.optionRow} onPress={() => handleSelect(opt.key)}>
            <Text style={styles.optionLabel}>{opt.label}</Text>
            <View style={[styles.radio, role === opt.key && styles.radioActive]}>
              {role === opt.key && <View style={styles.radioDot} />}
            </View>
          </Pressable>
        ))}
      </View>

      <Text style={[styles.sectionTitle, { marginTop: 28 }]}>更新履歴</Text>
      <Text style={styles.sectionDesc}>最終更新日: {LAST_UPDATED}</Text>
      <View style={styles.changelogList}>
        {CHANGELOG.map((entry, i) => (
          <View key={i} style={styles.changelogItem}>
            <Text style={styles.changelogDate}>{entry.date}</Text>
            <Text style={styles.changelogNote}>{entry.note}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const getStyles = (theme: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    content: { padding: 16, paddingBottom: 32 },
    sectionTitle: { fontSize: 16, fontWeight: '700', color: theme.text, marginBottom: 6 },
    sectionDesc: { fontSize: 12, color: theme.subText, lineHeight: 17, marginBottom: 12 },
    optionList: {
      backgroundColor: theme.cardBackground,
      borderRadius: 12,
      overflow: 'hidden',
    },
    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 14,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.border,
    },
    optionLabel: { fontSize: 15, color: theme.text },
    radio: {
      width: 20,
      height: 20,
      borderRadius: 10,
      borderWidth: 2,
      borderColor: theme.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioActive: { borderColor: theme.accent },
    radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: theme.accent },
    changelogList: {
      backgroundColor: theme.cardBackground,
      borderRadius: 12,
      padding: 16,
      gap: 14,
    },
    changelogItem: {},
    changelogDate: { fontSize: 12, fontWeight: '700', color: theme.accent, marginBottom: 4 },
    changelogNote: { fontSize: 13, color: theme.text, lineHeight: 19 },
  });
