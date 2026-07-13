import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerTitleAlign: 'center' }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="hero/[id]" options={{ title: 'ヒーロー詳細' }} />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}
