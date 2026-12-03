import '@/global.css';
import '@/config/zod';

import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { AdditionalProviders } from '@/components/additional-providers';
import { colors } from '@/constants/colors';

SplashScreen.setOptions({
  duration: 400,
  fade: true,
});

export default function RootLayout() {
  return (
    <AdditionalProviders>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.bgPrimary },
        }}
      >
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
      </Stack>
    </AdditionalProviders>
  );
}
