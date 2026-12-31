import { beforeEach, describe, expect, it } from "vitest";
import {
  defaultSettings,
  mergeSettingsState,
  useSettingsStore,
} from "./settingsStore";

describe("useSettingsStore", () => {
  beforeEach(() => {
    useSettingsStore.setState({ settings: defaultSettings });
  });

  it("initializes with default profile and USD currency", () => {
    const { settings } = useSettingsStore.getState();
    expect(settings.fullName).toBe("Ravi Kumar");
    expect(settings.currency).toBe("USD");
    expect(settings.timezone).toBe("Asia/Kolkata");
  });

  it("updates currency and profile preferences via saveSettings", () => {
    useSettingsStore.getState().saveSettings({
      ...defaultSettings,
      fullName: "Ravikant Kumar",
      currency: "INR",
      marketingNotifications: true,
    });

    const { settings } = useSettingsStore.getState();
    expect(settings.fullName).toBe("Ravikant Kumar");
    expect(settings.currency).toBe("INR");
    expect(settings.marketingNotifications).toBe(true);
  });

  it("merges legacy flat and wrapped persisted settings cleanly", () => {
    const baseState = { settings: defaultSettings, saveSettings: () => {} };

    const flatMerged = mergeSettingsState(
      { fullName: "Legacy User", currency: "EUR" },
      baseState
    );
    expect(flatMerged.settings.fullName).toBe("Legacy User");
    expect(flatMerged.settings.currency).toBe("EUR");
    expect(flatMerged.settings.company).toBe(defaultSettings.company);

    const wrappedMerged = mergeSettingsState(
      { settings: { fullName: "Wrapped User", currency: "GBP" } },
      baseState
    );
    expect(wrappedMerged.settings.fullName).toBe("Wrapped User");
    expect(wrappedMerged.settings.currency).toBe("GBP");
  });
});
