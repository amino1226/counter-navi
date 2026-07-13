import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useTheme } from '../../theme/theme';

function TabIcon({ symbol }: { symbol: string }) {
  return <Text style={{ fontSize: 20 }}>{symbol}</Text>;
}

export default function TabsLayout() {
  const theme = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerTitleAlign: 'center',
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.subText,
        headerStyle: { backgroundColor: theme.cardBackground },
        headerTintColor: theme.text,
        tabBarStyle: { backgroundColor: theme.tabBarBackground, borderTopColor: theme.border },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'ヒーロー一覧',
          tabBarLabel: '一覧',
          tabBarIcon: () => <TabIcon symbol="🛡️" />,
        }}
      />
      <Tabs.Screen
        name="matchup"
        options={{
          title: 'マッチアップ',
          tabBarLabel: '対面',
          tabBarIcon: () => <TabIcon symbol="⚔️" />,
        }}
      />
      <Tabs.Screen
        name="tierlist"
        options={{
          title: 'ティアリスト',
          tabBarLabel: 'ティア',
          tabBarIcon: () => <TabIcon symbol="📊" />,
        }}
      />
      <Tabs.Screen
        name="picker"
        options={{
          title: 'カウンターピッカー',
          tabBarLabel: 'ピッカー',
          tabBarIcon: () => <TabIcon symbol="🎯" />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: '設定',
          tabBarLabel: '設定',
          tabBarIcon: () => <TabIcon symbol="⚙️" />,
        }}
      />
    </Tabs>
  );
}
