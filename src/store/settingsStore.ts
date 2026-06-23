export interface AppSettings {
  // Profile
  fullName: string;
  email: string;
  // Preferences
  language: string;
  timezone: string;
  dateFormat: string;
  // Workspace & branding defaults
  orgName: string;
  defaultDomain: string;
  defaultFg: string;
  defaultBg: string;
  // Notifications
  notifyScanMilestones: boolean;
  notifyWeeklyReport: boolean;
  notifyProductUpdates: boolean;
  notifySecurityAlerts: boolean;
  // Security
  twoFactor: boolean;
  // API
  apiKey: string | null;
}

const KEY = "dqr_settings";

const DEFAULTS: AppSettings = {
  fullName: "Kushal Adhikari",
  email: "adhikarikushal055@gmail.com",
  language: "English",
  timezone: "Asia/Kathmandu (GMT+5:45)",
  dateFormat: "MMM D, YYYY",
  orgName: "My Workspace",
  defaultDomain: "qrgen.app",
  defaultFg: "#000000",
  defaultBg: "#ffffff",
  notifyScanMilestones: true,
  notifyWeeklyReport: true,
  notifyProductUpdates: false,
  notifySecurityAlerts: true,
  twoFactor: false,
  apiKey: null,
};

export function getSettings(): AppSettings {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return { ...DEFAULTS };
  }
}

export function updateSettings(partial: Partial<AppSettings>) {
  localStorage.setItem(KEY, JSON.stringify({ ...getSettings(), ...partial }));
}

export function generateApiKey(): string {
  const key = `qrk_live_${crypto.randomUUID().replace(/-/g, "").slice(0, 28)}`;
  updateSettings({ apiKey: key });
  return key;
}
