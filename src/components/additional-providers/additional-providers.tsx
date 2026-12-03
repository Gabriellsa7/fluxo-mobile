import { QueryClientProvider } from '@tanstack/react-query';
import { ReactNode } from 'react';

import { queryClient } from './constants';

interface AdditionalProvidersProps {
  children: ReactNode;
}

export const AdditionalProviders = ({ children }: AdditionalProvidersProps) => {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};
