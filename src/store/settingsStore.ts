import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CurrencyCode = "USD" | "INR" | "EUR" | "GBP";

export interface SettingsData {
  fullName: string;
  email: string;
  company: string;
  currency: CurrencyCode;
  timezone: string;
  emailNotifications: boolean;
  orderNotifications: boolean;
  marketingNotifications: boolean;
}

interface SettingsState {
  settings: SettingsData;
  saveSettings: (next: SettingsData) => void;
}

export const defaultSettings: SettingsData = {
  fullName: "Ravi Kumar",
  email: "ravi@insightflow.com",
  company: "InsightFlow Inc.",
  currency: "USD",
  timezone: "Asia/Kolkata",
  emailNotifications: true,
  orderNotifications: true,
  marketingNotifications: false,
};

export function mergeSettingsState(
  persistedState: unknown,
  currentState: SettingsState
): SettingsState {
  const persisted = persistedState as
    | (Partial<SettingsState> & Partial<SettingsData>)
    | undefined;
  if (!persisted) return currentState;
  const mergedSettings = persisted.settings
    ? { ...defaultSettings, ...persisted.settings }
    : { ...defaultSettings, ...persisted };
  return {
    ...currentState,
    settings: mergedSettings,
  };
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      settings: defaultSettings,
      saveSettings: (next) => set({ settings: next }),
    }),
    {
      name: "insightflow_settings",
      merge: mergeSettingsState,
    }
  )
);
