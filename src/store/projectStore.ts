import { clearProjectFromQRs } from "./qrStore";

export interface Project {
  id: string;
  name: string;
  accent: string;
  createdAt: string;
}

const KEY = "dqr_projects";

const ACCENTS = [
  "#4f6bed", "#009de2", "#16a34a", "#f59e0b",
  "#ef4444", "#8b5cf6", "#db2777", "#0d9488",
];

export function getProjects(): Project[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function getProject(id: string): Project | null {
  return getProjects().find((p) => p.id === id) ?? null;
}

function persist(list: Project[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function addProject(name: string): Project {
  const list = getProjects();
  const project: Project = {
    id: crypto.randomUUID(),
    name: name.trim(),
    accent: ACCENTS[list.length % ACCENTS.length],
    createdAt: new Date().toISOString(),
  };
  list.unshift(project);
  persist(list);
  return project;
}

export function renameProject(id: string, name: string) {
  persist(getProjects().map((p) => (p.id === id ? { ...p, name: name.trim() } : p)));
}

export function deleteProject(id: string) {
  clearProjectFromQRs(id); // QRs return to "All", they are not deleted
  persist(getProjects().filter((p) => p.id !== id));
}
