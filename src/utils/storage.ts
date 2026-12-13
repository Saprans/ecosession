import type { ProfilesStore, StudentProfile, StudyProgress } from '../types/ecology';
import {
  DEFAULT_PROGRESS,
  mergeProgress,
  sanitizeProgress,
  saveProgress as saveLegacyProgress,
  STORAGE_KEY as LEGACY_STORAGE_KEY,
} from './examEngine';

export const PROFILES_STORAGE_KEY = 'ecosessiya_profiles_v2';
const IDB_NAME = 'ecosession_storage_db';
const IDB_STORE = 'kv';
const IDB_KEY = 'profiles_v2';
const SYNC_PREFIX = 'ECO1:';

export function createDefaultProfile(
  name = 'Мой профиль',
  progress: StudyProgress = DEFAULT_PROGRESS
): StudentProfile {
  return {
    id: 'default',
    name,
    createdAt: Date.now(),
    progress: { ...DEFAULT_PROGRESS, ...progress },
  };
}

export function createDefaultStore(): ProfilesStore {
  const def = createDefaultProfile();
  return {
    version: 2,
    activeProfileId: def.id,
    profiles: [def],
  };
}

export function getProgressScoreWeight(p: StudyProgress): number {
  return (
    p.completedLectures.length * 10 +
    p.answeredCorrectIds.length * 3 +
    p.mistakeIds.length +
    (p.masteredCardIds?.length ?? 0) * 2 +
    p.examsTaken * 5 +
    (p.activeQuiz ? Object.keys(p.activeQuiz.answers).length * 2 + 1 : 0)
  );
}

export function sanitizeProfilesStore(raw: unknown): ProfilesStore | null {
  if (!raw || typeof raw !== 'object') return null;
  const parsed = raw as Partial<ProfilesStore>;
  if (!Array.isArray(parsed.profiles) || parsed.profiles.length === 0) return null;

  const profiles: StudentProfile[] = [];
  const seenIds = new Set<string>();

  for (const item of parsed.profiles) {
    if (!item || typeof item !== 'object') continue;
    const p = item as Partial<StudentProfile>;
    if (typeof p.id !== 'string' || !p.id.trim() || seenIds.has(p.id)) continue;
    const sanitized = sanitizeProgress(p.progress);
    if (!sanitized) continue;
    seenIds.add(p.id);
    profiles.push({
      id: p.id,
      name:
        typeof p.name === 'string' && p.name.trim().length > 0
          ? p.name.trim().slice(0, 32)
          : `Профиль ${profiles.length + 1}`,
      createdAt:
        typeof p.createdAt === 'number' && Number.isFinite(p.createdAt)
          ? p.createdAt
          : Date.now(),
      progress: sanitized,
    });
  }

  if (profiles.length === 0) return null;

  const activeProfileId =
    typeof parsed.activeProfileId === 'string' &&
    profiles.some((p) => p.id === parsed.activeProfileId)
      ? parsed.activeProfileId
      : profiles[0].id;

  return {
    version: 2,
    activeProfileId,
    profiles,
  };
}

export function loadProfilesStore(): ProfilesStore {
  if (typeof window === 'undefined') return createDefaultStore();
  try {
    const rawV2 = window.localStorage.getItem(PROFILES_STORAGE_KEY);
    if (rawV2) {
      const parsed = sanitizeProfilesStore(JSON.parse(rawV2));
      if (parsed) return parsed;
    }

    const rawLegacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawLegacy) {
      const legacy = sanitizeProgress(JSON.parse(rawLegacy));
      if (legacy) {
        const migrated: ProfilesStore = {
          version: 2,
          activeProfileId: 'default',
          profiles: [createDefaultProfile('Мой профиль', legacy)],
        };
        saveProfilesStore(migrated);
        return migrated;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return createDefaultStore();
}

export function getActiveProfile(store: ProfilesStore): StudentProfile {
  return (
    store.profiles.find((p) => p.id === store.activeProfileId) ??
    store.profiles[0] ??
    createDefaultProfile()
  );
}

export function saveProfilesStore(store: ProfilesStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(store));
    const active = getActiveProfile(store);
    saveLegacyProgress(active.progress);
  } catch {
    // Ignore quota errors in restricted private modes
  }
  void writeStoreToIndexedDB(store);
}

export function updateActiveProfileProgress(
  store: ProfilesStore,
  updater: (prev: StudyProgress) => StudyProgress
): ProfilesStore {
  let changed = false;
  const profiles = store.profiles.map((prof) => {
    if (prof.id !== store.activeProfileId) return prof;
    const nextProgress = updater(prof.progress);
    if (nextProgress === prof.progress) return prof;
    changed = true;
    return {
      ...prof,
      progress: {
        ...nextProgress,
        updatedAt: nextProgress.updatedAt ?? Date.now(),
      },
    };
  });

  if (!changed) return store;
  return { ...store, profiles };
}

export function createStudentProfile(store: ProfilesStore, name: string): ProfilesStore {
  const cleanName = name.trim().slice(0, 32) || `Студент ${store.profiles.length + 1}`;
  const id = `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const profile = createDefaultProfile(cleanName, {
    ...DEFAULT_PROGRESS,
    updatedAt: Date.now(),
  });
  return {
    ...store,
    activeProfileId: id,
    profiles: [...store.profiles, { ...profile, id }],
  };
}

export function renameStudentProfile(
  store: ProfilesStore,
  profileId: string,
  name: string
): ProfilesStore {
  const cleanName = name.trim().slice(0, 32);
  if (!cleanName) return store;
  return {
    ...store,
    profiles: store.profiles.map((p) => (p.id === profileId ? { ...p, name: cleanName } : p)),
  };
}

export function deleteStudentProfile(store: ProfilesStore, profileId: string): ProfilesStore {
  if (store.profiles.length <= 1) return store;
  const remaining = store.profiles.filter((p) => p.id !== profileId);
  const nextActive =
    store.activeProfileId === profileId ? remaining[0].id : store.activeProfileId;
  return {
    ...store,
    activeProfileId: nextActive,
    profiles: remaining,
  };
}

// ============================================================================
// IndexedDB Secondary Backup Mirror (protects against Safari/WebView eviction)
// ============================================================================
function openStorageDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function writeStoreToIndexedDB(store: ProfilesStore): Promise<void> {
  const db = await openStorageDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(store, IDB_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export async function readStoreFromIndexedDB(): Promise<ProfilesStore | null> {
  const db = await openStorageDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
      req.onsuccess = () => {
        db.close();
        resolve(sanitizeProfilesStore(req.result));
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

export async function recoverStoreIfNewer(current: ProfilesStore): Promise<ProfilesStore | null> {
  const backup = await readStoreFromIndexedDB();
  if (!backup) return null;

  const currentWeight = current.profiles.reduce(
    (sum, p) => sum + getProgressScoreWeight(p.progress),
    0
  );
  const backupWeight = backup.profiles.reduce(
    (sum, p) => sum + getProgressScoreWeight(p.progress),
    0
  );

  // Restore automatically if localStorage was wiped/empty while IndexedDB has real progress
  if (currentWeight === 0 && backupWeight > 0) {
    saveProfilesStore(backup);
    return backup;
  }

  return null;
}

// ============================================================================
// Portable Sync Code & URL Hash Transfer (No Server Required)
// ============================================================================
function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64url: string): string {
  const padded = b64url.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64url.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export interface PortableSyncPayload {
  v: 1;
  name: string;
  progress: StudyProgress;
}

export function encodeProfileSyncCode(profile: StudentProfile): string {
  // Omit activeQuiz question list bloat only if huge, keep core progress + lightweight activeQuiz
  const payload: PortableSyncPayload = {
    v: 1,
    name: profile.name,
    progress: profile.progress,
  };
  return `${SYNC_PREFIX}${toBase64Url(JSON.stringify(payload))}`;
}

export function buildSyncShareUrl(profile: StudentProfile): string {
  if (typeof window === 'undefined') return '';
  const code = encodeProfileSyncCode(profile).slice(SYNC_PREFIX.length);
  const url = new URL(window.location.href);
  url.hash = `sync=${code}`;
  return url.toString();
}

export function decodeSyncCodeOrJson(rawInput: string): {
  store?: ProfilesStore;
  profile?: { name: string; progress: StudyProgress };
} | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  try {
    let payloadText = trimmed;
    if (trimmed.includes('#sync=')) {
      const idx = trimmed.indexOf('#sync=');
      payloadText = SYNC_PREFIX + trimmed.slice(idx + '#sync='.length).trim();
    }

    if (payloadText.startsWith(SYNC_PREFIX)) {
      const jsonStr = fromBase64Url(payloadText.slice(SYNC_PREFIX.length));
      const parsed = JSON.parse(jsonStr) as Partial<PortableSyncPayload>;
      const prog = sanitizeProgress(parsed.progress);
      if (!prog) return null;
      return {
        profile: {
          name:
            typeof parsed.name === 'string' && parsed.name.trim()
              ? parsed.name.trim().slice(0, 32)
              : 'Импорт',
          progress: prog,
        },
      };
    }

    const rawJson = JSON.parse(payloadText);
    const asStore = sanitizeProfilesStore(rawJson);
    if (asStore) return { store: asStore };

    const asProgress = sanitizeProgress(rawJson);
    if (asProgress) {
      return {
        profile: {
          name: 'Импорт',
          progress: asProgress,
        },
      };
    }
  } catch {
    return null;
  }

  return null;
}

export function applyMergedImport(
  store: ProfilesStore,
  imported: { name?: string; progress: StudyProgress }
): ProfilesStore {
  return updateActiveProfileProgress(store, (prev) => mergeProgress(prev, imported.progress));
}
