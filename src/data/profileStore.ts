/**
 * Student Profile Store
 *
 * Isolates all profile identity, onboarding completion, and session state
 * behind the `ProfileStoreAdapter` seam so Phase 4 can swap local browser
 * storage for a remote database without modifying UI components.
 *
 * No authentication credentials (no passwords, emails, or OTP) live here —
 * only a lightweight display name and onboarding/session flags.
 */

export const PROFILE_STORAGE_KEY = 'legezt.profile.v1';
const LEGACY_ML_STORAGE_KEY = 'legezt.ml.student.v1';

export interface StudentProfile {
  name: string;
  onboardingCompleted: boolean;
  sessionActive: boolean;
  updatedAt: number;
}

export interface ProfileStoreAdapter {
  load(): StudentProfile;
  save(profile: StudentProfile): StudentProfile;
  clear(): void;
  /** Async Phase-4 seam: remote adapters can override for network persistence. */
  loadAsync?(): Promise<StudentProfile>;
  saveAsync?(profile: StudentProfile): Promise<StudentProfile>;
  clearAsync?(): Promise<void>;
}

export const EMPTY_STUDENT_PROFILE: StudentProfile = {
  name: '',
  onboardingCompleted: false,
  sessionActive: false,
  updatedAt: 0,
};

export function normalizeProfileName(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, 48);
}

function sanitizeProfile(raw: Partial<StudentProfile> | null | undefined): StudentProfile {
  if (!raw || typeof raw !== 'object') {
    return { ...EMPTY_STUDENT_PROFILE };
  }
  return {
    name: typeof raw.name === 'string' ? normalizeProfileName(raw.name) : '',
    onboardingCompleted: Boolean(raw.onboardingCompleted),
    sessionActive: Boolean(raw.sessionActive),
    updatedAt: typeof raw.updatedAt === 'number' && Number.isFinite(raw.updatedAt) ? raw.updatedAt : 0,
  };
}

function readLegacyStudentName(): string {
  if (typeof window === 'undefined') return '';
  try {
    const raw = window.localStorage.getItem(LEGACY_ML_STORAGE_KEY);
    if (!raw) return '';
    const parsed = JSON.parse(raw) as { studentName?: unknown };
    return typeof parsed.studentName === 'string' ? normalizeProfileName(parsed.studentName) : '';
  } catch {
    return '';
  }
}

function clearLegacyStudentName(): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(LEGACY_ML_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (parsed && typeof parsed === 'object' && 'studentName' in parsed) {
      parsed.studentName = '';
      window.localStorage.setItem(LEGACY_ML_STORAGE_KEY, JSON.stringify(parsed));
    }
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

export class LocalProfileStore implements ProfileStoreAdapter {
  load(): StudentProfile {
    if (typeof window === 'undefined') {
      return { ...EMPTY_STUDENT_PROFILE };
    }
    try {
      const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
      if (raw) {
        return sanitizeProfile(JSON.parse(raw) as Partial<StudentProfile>);
      }
      // Migrate a saved name from pre-profile builds without re-asking for it.
      const legacyName = readLegacyStudentName();
      if (legacyName) {
        const migrated: StudentProfile = {
          name: legacyName,
          onboardingCompleted: true,
          sessionActive: false,
          updatedAt: Date.now(),
        };
        this.save(migrated);
        return migrated;
      }
      return { ...EMPTY_STUDENT_PROFILE };
    } catch {
      return { ...EMPTY_STUDENT_PROFILE };
    }
  }

  save(profile: StudentProfile): StudentProfile {
    const clean = sanitizeProfile(profile);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(clean));
      } catch {
        // Ignore storage quota / private mode failures gracefully.
      }
    }
    return clean;
  }

  clear(): void {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(PROFILE_STORAGE_KEY);
      } catch {
        // Ignore storage failures gracefully.
      }
    }
    clearLegacyStudentName();
  }

  async loadAsync(): Promise<StudentProfile> {
    return this.load();
  }

  async saveAsync(profile: StudentProfile): Promise<StudentProfile> {
    return this.save(profile);
  }

  async clearAsync(): Promise<void> {
    this.clear();
  }
}

let activeAdapter: ProfileStoreAdapter = new LocalProfileStore();

export function setProfileStoreAdapter(adapter: ProfileStoreAdapter): void {
  activeAdapter = adapter;
}

export function getProfileStoreAdapter(): ProfileStoreAdapter {
  return activeAdapter;
}

export function loadProfile(): StudentProfile {
  return activeAdapter.load();
}

export function completeProfileOnboarding(enteredName: string): StudentProfile {
  const cleanName = normalizeProfileName(enteredName);
  return activeAdapter.save({
    name: cleanName,
    onboardingCompleted: true,
    sessionActive: true,
    updatedAt: Date.now(),
  });
}

export function resumeProfileSession(): StudentProfile {
  const current = activeAdapter.load();
  return activeAdapter.save({
    ...current,
    onboardingCompleted: true,
    sessionActive: true,
    updatedAt: Date.now(),
  });
}

export function updateProfileName(enteredName: string): StudentProfile {
  const current = activeAdapter.load();
  return activeAdapter.save({
    ...current,
    name: normalizeProfileName(enteredName),
    updatedAt: Date.now(),
  });
}

/**
 * Disconnect / Sign out: closes the active session while keeping the saved
 * profile name and onboarding completion so returning is a one-tap continue.
 */
export function disconnectProfileSession(): StudentProfile {
  const current = activeAdapter.load();
  return activeAdapter.save({
    ...current,
    onboardingCompleted: true,
    sessionActive: false,
    updatedAt: Date.now(),
  });
}

/**
 * Remove profile: permanently erases the saved name and onboarding state on
 * this device so the next entry starts cleanly from the onboarding deck.
 */
export function removeProfile(): StudentProfile {
  activeAdapter.clear();
  return { ...EMPTY_STUDENT_PROFILE };
}
