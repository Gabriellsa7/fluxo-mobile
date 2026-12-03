import '@/global.css';
import '@/config/zod';

import { Stack } from 'expo-router';

import { AdditionalProviders } from '@/components/additional-providers';
import { colors } from '@/constants/colors';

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
