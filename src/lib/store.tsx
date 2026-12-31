import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { cleanEmail, findUser, passwordError, Role, User, validateSignup } from './auth';
import { advance, createJob, Draft, Job, sync } from './jobs';
import { demoJobs, demoUsers } from './seed';

type State = {
  users: User[];
  jobs: Job[];
  sessionId: string | null;
  online: boolean;
  seenAt: Record<string, number>;
};

const initial = (): State => ({ users: demoUsers, jobs: demoJobs(), sessionId: null, online: true, seenAt: {} });
const KEY = 'fieldflow-v2';

// Demo-only sign in: accounts live on this device. A real app needs a server.
const hash = (email: string, password: string) =>
  Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `${cleanEmail(email)}:${password}`);

function useStoreValue() {
  const [state, setState] = useState<State>(initial);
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

  const user = state.users.find((u) => u.id === state.sessionId) ?? null;
  const editJob = (id: string, change: (job: Job, online: boolean) => Job) =>
    setState((s) => ({ ...s, jobs: s.jobs.map((j) => (j.id === id ? change(j, s.online) : j)) }));

  return {
    ...state,
    ready,
    user,

    async login(email: string, password: string) {
      const found = findUser(state.users, email);
      if (!found || !found.passwordHash || found.passwordHash !== (await hash(email, password))) {
        return 'Email or password is incorrect';
      }
      setState((s) => ({ ...s, sessionId: found.id }));
      return null;
    },
    loginDemo(role: Role) {
      setState((s) => ({ ...s, sessionId: demoUsers.find((u) => u.role === role)!.id }));
    },
    async signup(form: { name: string; email: string; phone: string; password: string; role: Role }) {
      const error = validateSignup(form, state.users);
      if (error) return error;
      const created: User = {
        id: Crypto.randomUUID(),
        name: form.name.trim(),
        email: cleanEmail(form.email),
        phone: form.phone.trim(),
        role: form.role,
        passwordHash: await hash(form.email, form.password),
      };
      setState((s) => ({ ...s, users: [...s.users, created], sessionId: created.id }));
      return null;
    },
    async resetPassword(email: string, password: string) {
      const found = findUser(state.users, email);
      if (!found || !found.passwordHash) return 'No account with this email on this device';
      const error = passwordError(password);
      if (error) return error;
      const passwordHash = await hash(email, password);
      setState((s) => ({ ...s, users: s.users.map((u) => (u.id === found.id ? { ...u, passwordHash } : u)) }));
      return null;
    },
    logout: () => setState((s) => ({ ...s, sessionId: null })),
    updateProfile: (name: string, phone: string) =>
      setState((s) => ({ ...s, users: s.users.map((u) => (u.id === s.sessionId ? { ...u, name, phone } : u)) })),

    addJob: (draft: Draft) =>
      setState((s) => ({ ...s, jobs: [createJob(draft, Crypto.randomUUID(), Date.now()), ...s.jobs] })),
    advanceJob: (id: string) => editJob(id, (j, online) => advance(j, online, Date.now())),
    completeJob: (id: string, workNote: string, workPhotoUri?: string) =>
      editJob(id, (j, online) => ({ ...advance(j, online, Date.now()), workNote, workPhotoUri })),
    rateJob: (id: string, rating: number, review: string) => editJob(id, (j) => ({ ...j, rating, review })),

    setOnline: (online: boolean) =>
      setState((s) => ({ ...s, online, jobs: online ? s.jobs.map(sync) : s.jobs })),
    markSeen: () =>
      setState((s) => (s.sessionId ? { ...s, seenAt: { ...s.seenAt, [s.sessionId]: Date.now() } } : s)),
    resetData: () => setState(initial()),
  };
}

const StoreContext = createContext<ReturnType<typeof useStoreValue> | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const store = useStoreValue();
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore needs StoreProvider');
  return store;
}
