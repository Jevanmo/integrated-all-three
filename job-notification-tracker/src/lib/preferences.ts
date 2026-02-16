export interface UserPreferences {
  roleKeywords: string[];
  preferredLocations: string[];
  preferredModes: string[];
  experienceLevel: string;
  skills: string[];
  minMatchScore: number;
}

const STORAGE_KEY = "jobTrackerPreferences";

const defaults: UserPreferences = {
  roleKeywords: [],
  preferredLocations: [],
  preferredModes: [],
  experienceLevel: "",
  skills: [],
  minMatchScore: 40,
};

export function loadPreferences(): UserPreferences | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...defaults, ...parsed };
    }
  } catch {}
  return null;
}

export function savePreferences(prefs: UserPreferences): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
}

export function hasPreferences(): boolean {
  return localStorage.getItem(STORAGE_KEY) !== null;
}
