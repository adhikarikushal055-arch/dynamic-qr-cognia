export type DomainStatus = "pending" | "active";

export interface CustomDomain {
  id: string;
  domain: string; // e.g. go.brand.com
  status: DomainStatus; // pending until DNS verified
  sslIssued: boolean;
  verifyToken: string; // value for the TXT challenge record
  isDefault: boolean;
  fallbackUrl: string; // where unmatched/expired links redirect
  scope: string; // what this domain applies to
  createdAt: string;
}

const KEY = "dqr_domains";

/** CNAME target subdomains point at, and A record IP for apex domains. */
export const CNAME_TARGET = "cname.qrgen.app";
export const APEX_IP = "76.76.21.21";

export function getDomains(): CustomDomain[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

function persist(list: CustomDomain[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function addDomain(domain: string): CustomDomain {
  const list = getDomains();
  const entry: CustomDomain = {
    id: crypto.randomUUID(),
    domain: domain.trim().toLowerCase(),
    status: "pending",
    sslIssued: false,
    verifyToken: `qrgen-verify=${crypto.randomUUID().replace(/-/g, "").slice(0, 24)}`,
    isDefault: list.length === 0, // first domain becomes default
    fallbackUrl: "https://qrgen.app",
    scope: "All QR codes",
    createdAt: new Date().toISOString(),
  };
  list.unshift(entry);
  persist(list);
  return entry;
}

export function updateDomain(id: string, partial: Partial<CustomDomain>) {
  persist(getDomains().map((d) => (d.id === id ? { ...d, ...partial } : d)));
}

export function deleteDomain(id: string) {
  const list = getDomains().filter((d) => d.id !== id);
  // If we removed the default, promote the first remaining active domain.
  if (list.length && !list.some((d) => d.isDefault)) {
    const promote = list.find((d) => d.status === "active") ?? list[0];
    promote.isDefault = true;
  }
  persist(list);
}

export function setDefaultDomain(id: string) {
  persist(getDomains().map((d) => ({ ...d, isDefault: d.id === id })));
}

/**
 * Split a hostname into the DNS record host + apex root.
 * "go.brand.com" -> { host: "go", apex: false }
 * "brand.com"    -> { host: "@", apex: true }
 */
export function dnsParts(domain: string): { host: string; apex: boolean; root: string } {
  const labels = domain.split(".").filter(Boolean);
  if (labels.length <= 2) return { host: "@", apex: true, root: domain };
  const root = labels.slice(-2).join(".");
  const host = labels.slice(0, -2).join(".");
  return { host, apex: false, root };
}

/** Loose hostname validation for the add-domain form. */
export function isValidDomain(domain: string): boolean {
  const d = domain.trim().toLowerCase();
  return /^(?!:\/\/)([a-z0-9-]+\.)+[a-z]{2,}$/.test(d) && !d.includes(" ");
}
