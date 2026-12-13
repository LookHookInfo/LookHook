import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'preline/preline';
import './index.css';
import App from './App.tsx';
import { ThirdwebProvider } from 'thirdweb/react';
import { QueryClient } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import type { PersistedClient } from '@tanstack/react-query-persist-client';

// Разумные дефолты: не дёргаем RPC на каждый фокус/реконнект, ограничиваем
// количество ретраев (плохая сеть не должна давать многосекундные зависания)
// и держим данные в кэше дольше.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 30 * 60_000,
      retry: 1,
      retryDelay: 500,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
  },
});

// Кэш сохраняется в localStorage, чтобы при повторном визите данные показывались
// мгновенно, даже если RPC отвечает медленно. BigInt сериализуем отдельно.
const CACHE_MAX_AGE = 24 * 60 * 60 * 1000;

const persister = createSyncStoragePersister({
  storage: window.localStorage,
  key: 'lookhook-rq-cache',
  throttleTime: 1000,
  serialize: (client: PersistedClient) =>
    JSON.stringify(client, (_key, value) =>
      typeof value === 'bigint' ? { __bigint: value.toString() } : value,
    ),
  deserialize: (cached: string) =>
    JSON.parse(cached, (_key, value) =>
      value && typeof value === 'object' && '__bigint' in value
        ? BigInt((value as { __bigint: string }).__bigint)
        : value,
    ) as PersistedClient,
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister,
        maxAge: CACHE_MAX_AGE,
        dehydrateOptions: {
          shouldDehydrateQuery: (query) => query.state.status === 'success',
        },
      }}
    >
      <ThirdwebProvider>
        <App />
      </ThirdwebProvider>
    </PersistQueryClientProvider>
  </StrictMode>,
);
