import type { QRDesign } from "./qrStore";

export interface SavedTemplate {
  id: string;
  name: string;
  design: QRDesign;
  accent: string; // frame / label color
  label: string; // frame label, e.g. "SCAN ME"
  createdAt: string;
}

const KEY = "dqr_templates";

export function getSavedTemplates(): SavedTemplate[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveTemplate(t: Omit<SavedTemplate, "id" | "createdAt">): SavedTemplate {
  const list = getSavedTemplates();
  const tpl: SavedTemplate = {
    ...t,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  list.unshift(tpl);
  localStorage.setItem(KEY, JSON.stringify(list));
  return tpl;
}

export function deleteSavedTemplate(id: string) {
  localStorage.setItem(KEY, JSON.stringify(getSavedTemplates().filter((t) => t.id !== id)));
}
