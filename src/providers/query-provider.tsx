import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import type { ReactNode } from 'react';
import { queryClient } from '../lib/query-client';

type QueryProviderProps = { children: ReactNode };

const persister = createAsyncStoragePersister({
  storage: AsyncStorage,
  key: 'PERSONALITE_QUERY_CACHE_V2',
  throttleTime: 1000,
});

export function QueryProvider({ children }: QueryProviderProps) {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister,
        maxAge: 48 * 60 * 60 * 1000,
        buster: 'v2',
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
}
