import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { advance, createJob, Draft, Job, sync } from './jobs';

type Store = {
  jobs: Job[];
  online: boolean;
  ready: boolean;
  addJob: (draft: Draft) => void;
  advanceJob: (id: string) => void;
  setOnline: (online: boolean) => void;
};

const StoreContext = createContext<Store | null>(null);
const KEY = 'fieldflow';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState({ jobs: [] as Job[], online: true });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((saved) => saved && setState(JSON.parse(saved)))
      .catch(console.warn)
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(console.warn);
  }, [state, ready]);

  const store: Store = {
    ...state,
    ready,
    addJob: (draft) =>
      setState((s) => ({ ...s, jobs: [createJob(draft, `${Date.now()}`, Date.now()), ...s.jobs] })),
    advanceJob: (id) =>
      setState((s) => ({ ...s, jobs: s.jobs.map((j) => (j.id === id ? advance(j, s.online) : j)) })),
    setOnline: (online) => setState((s) => ({ online, jobs: online ? s.jobs.map(sync) : s.jobs })),
  };

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore needs StoreProvider');
  return store;
}
