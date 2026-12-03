import '@/global.css';

import { Stack } from 'expo-router';

import { AdditionalProviders } from '@/components/additional-providers';

export default function RootLayout() {
  return (
    <AdditionalProviders>
      <Stack />
    </AdditionalProviders>
  );
}
