import { Tabs } from 'expo-router';
import { Text } from 'react-native';

function TabIcon({ symbol }: { symbol: string }) {
  return <Text style={{ fontSize: 20 }}>{symbol}</Text>;
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerTitleAlign: 'center', tabBarActiveTintColor: '#3B82C4' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'ヒーロー一覧',
          tabBarLabel: '一覧',
          tabBarIcon: () => <TabIcon symbol="🛡️" />,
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
    </Tabs>
  );
}
