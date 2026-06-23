export interface QRDesign {
  pattern: "squares" | "dots" | "rounded";
  fgColor: string;
  bgColor: string;
  cornerStyle: "square" | "rounded" | "dot";
  logoUrl: string | null;
}

export interface QRCode {
  id: string;
  name: string;
  type: string;
  url: string;
  design: QRDesign;
  createdAt: string;
  scanCount: number;
  status: "active" | "paused";
  projectId?: string; // undefined = not in a project ("All")
}

const KEY = "dqr_codes";

export function getQRCodes(): QRCode[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveQRCode(qr: Omit<QRCode, "id" | "createdAt" | "scanCount">): QRCode {
  const codes = getQRCodes();
  const newQR: QRCode = {
    ...qr,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    scanCount: 0,
  };
  codes.unshift(newQR);
  localStorage.setItem(KEY, JSON.stringify(codes));
  return newQR;
}

export function getQRCode(id: string): QRCode | null {
  return getQRCodes().find((q) => q.id === id) ?? null;
}

/** Create a copy of an existing QR code (new id, "copy" suffix, same project). */
export function duplicateQRCode(id: string): QRCode | null {
  const original = getQRCode(id);
  if (!original) return null;
  return saveQRCode({
    name: `${original.name} copy`,
    type: original.type,
    url: original.url,
    design: original.design,
    status: original.status,
    projectId: original.projectId,
  });
}

export function deleteQRCode(id: string) {
  const codes = getQRCodes().filter((q) => q.id !== id);
  localStorage.setItem(KEY, JSON.stringify(codes));
}

export function updateQRCode(id: string, partial: Partial<QRCode>) {
  const codes = getQRCodes().map((q) => (q.id === id ? { ...q, ...partial } : q));
  localStorage.setItem(KEY, JSON.stringify(codes));
}

/** Assign QRs to a project, or pass null to remove them from any project. */
export function moveQRsToProject(ids: string[], projectId: string | null) {
  const set = new Set(ids);
  const codes = getQRCodes().map((q) =>
    set.has(q.id) ? { ...q, projectId: projectId ?? undefined } : q
  );
  localStorage.setItem(KEY, JSON.stringify(codes));
}

/** Detach every QR from a project (used when the project is deleted). */
export function clearProjectFromQRs(projectId: string) {
  const codes = getQRCodes().map((q) =>
    q.projectId === projectId ? { ...q, projectId: undefined } : q
  );
  localStorage.setItem(KEY, JSON.stringify(codes));
}

// Session draft stored in sessionStorage so wizard state survives page changes
const DRAFT_KEY = "dqr_draft";

export interface QRDraft {
  name?: string;
  type?: string;
  url?: string;
  design?: QRDesign;
  // Website fields
  destinationUrl?: string;
  customSlug?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  activeStatus?: "active" | "inactive";
  // WhatsApp fields
  countryCode?: string;
  phoneNumber?: string;
  whatsappMessage?: string;
  // Social media fields
  socialPlatform?: string;
  socialUrl?: string;
  socialUsername?: string;
  socialFallbackUrl?: string;
  socialInputMode?: "url" | "username";
  // Common
  project?: string;
  // Template flow
  fromTemplate?: boolean;
  templateName?: string;
}

export function getDraft(): QRDraft {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "{}");
  } catch {
    return {};
  }
}

export function updateDraft(partial: Partial<QRDraft>) {
  const current = getDraft();
  sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ ...current, ...partial }));
}

export function clearDraft() {
  sessionStorage.removeItem(DRAFT_KEY);
}
