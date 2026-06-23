import { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import QRCode from "qrcode";
import Sidebar from "../components/Sidebar";
import { getQRCode, deleteQRCode } from "../store/qrStore";
import type { QRCode as QRCodeType } from "../store/qrStore";
import { saveTemplate } from "../store/templateStore";
import { getProject, getProjectAccess } from "../store/projectStore";
import { getCurrentUser } from "../store/sessionStore";

type Format = "png" | "pdf" | "svg" | "eps";

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just Now";
  if (mins < 60) return `${mins} min${mins === 1 ? "" : "s"} ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hour${hrs === 1 ? "" : "s"} ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function QRViewPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [qr, setQr] = useState<QRCodeType | null>(null);
  const [copied, setCopied] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [format, setFormat] = useState<Format>("png");
  const [highEcc, setHighEcc] = useState(false);
  const [templateSaved, setTemplateSaved] = useState(false);

  useEffect(() => {
    if (!id) return;
    const found = getQRCode(id);
    if (!found) { navigate("/dashboard"); return; }
    // A QR inside a project is only viewable by the owner or someone it's shared with.
    if (found.projectId) {
      const proj = getProject(found.projectId);
      if (proj && !getProjectAccess(proj, getCurrentUser())) { navigate("/dashboard"); return; }
    }
    setQr(found);
  }, [id, navigate]);

  useEffect(() => {
    if (!qr || !canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, qr.url || "https://qrgen.app", {
      width: 220,
      margin: 1,
      errorCorrectionLevel: highEcc ? "H" : "M",
      color: { dark: qr.design.fgColor, light: qr.design.bgColor },
    });
  }, [qr, highEcc]);

  if (!qr) return null;

  // Unassigned QRs are workspace-level (owner). Project QRs follow the project's access level.
  const project = qr.projectId ? getProject(qr.projectId) : null;
  const access = project ? getProjectAccess(project, getCurrentUser()) : "owner";
  const canEdit = access === "owner" || access === "edit";

  const data = qr.url || "https://qrgen.app";

  const downloadBlob = (blob: Blob, ext: string) => {
    const link = document.createElement("a");
    link.download = `${qr.name}.${ext}`;
    link.href = URL.createObjectURL(blob);
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const handleDownload = async () => {
    const opts = {
      width: SCAN_ME.qr,
      margin: 0,
      errorCorrectionLevel: highEcc ? ("H" as const) : ("M" as const),
      color: { dark: qr.design.fgColor, light: qr.design.bgColor },
    };
    // Render the bare QR, then compose the same "SCAN ME" frame shown in the preview.
    const qrPng = await QRCode.toDataURL(data, opts);

    if (format === "svg" || format === "eps") {
      // EPS isn't supported in-browser; export an SVG (vector frame, embedded QR) — broadly compatible.
      downloadBlob(new Blob([buildScanMeSvg(qrPng)], { type: "image/svg+xml" }), "svg");
      return;
    }

    const canvas = await buildScanMeCanvas(qrPng);
    if (format === "pdf") {
      downloadBlob(buildPdf(canvas.toDataURL("image/jpeg", 0.95), canvas.width, canvas.height), "pdf");
      return;
    }
    await new Promise<void>((resolve) =>
      canvas.toBlob((blob) => {
        if (blob) downloadBlob(blob, "png");
        resolve();
      }, "image/png")
    );
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(qr.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveTemplate = () => {
    saveTemplate({
      name: qr.name,
      design: qr.design,
      accent: qr.design.fgColor,
      label: "SCAN ME",
    });
    setTemplateSaved(true);
    setTimeout(() => setTemplateSaved(false), 2000);
  };

  const handleDelete = () => {
    deleteQRCode(qr.id);
    navigate("/dashboard");
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar />
      <main className="ml-[235px] flex-1 overflow-y-auto">
        {/* Top bar */}
        <div className="sticky top-0 bg-white border-b border-[#edf1f9] h-[68px] flex items-center px-5 z-10">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-[14px] text-[#2f2f2f] hover:bg-[#f5f9ff] transition-colors"
          >
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to QR Codes
          </button>
        </div>

        <div className="px-[43px] pt-8 pb-16 flex justify-center">
          <div className="w-full max-w-[940px] flex flex-col gap-8">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-[#f8faff] flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-[#009de2]">
                    <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
                    <ellipse cx="12" cy="12" rx="4" ry="9.5" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M2.5 9h19M2.5 15h19" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </div>
                <div className="flex flex-col gap-2">
                  <h1 className="font-aileron text-[20px] text-[#1e1e1e] leading-none">{qr.name}</h1>
                  <p className="text-[14px] text-[#45546c] leading-none">
                    {qr.type} · Created {relativeTime(qr.createdAt)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`px-3 py-0.5 rounded-2xl text-[14px] font-medium ${
                  qr.status === "active"
                    ? "bg-[#e7faef] text-[#084722]"
                    : "bg-[#f3f4f6] text-[#6b7280]"
                }`}>
                  {qr.status === "active" ? "Active" : "Paused"}
                </span>
                {canEdit && (
                  <button
                    onClick={() => setShowDelete(true)}
                    className="text-[#ef4444] hover:opacity-70 transition-opacity"
                  >
                    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                      <path d="M2 4h12M5 4V3h6v1M6 7v5M10 7v5M3 4l1 9h8l1-9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="flex gap-8 items-start">
              {/* Left: download panel */}
              <div className="w-[470px] shrink-0 flex flex-col gap-6">
                {/* Download card */}
                <div className="border border-[#e7ecf4] rounded-2xl p-4 flex flex-col gap-4">
                  {/* Saved + Save as template */}
                  <div className="flex items-center justify-between bg-[#f8faff] rounded-lg px-4 py-3">
                    <span className="flex items-center gap-2 text-[14px] font-medium text-[#16a34a]">
                      <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px]">
                        <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M5.5 9.2l2.3 2.3 4.7-4.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Saved
                    </span>
                    {canEdit && (
                      <button
                        onClick={handleSaveTemplate}
                        className="flex items-center gap-2 px-3 py-1.5 border border-[#e7ecf4] rounded-lg text-[14px] text-[#2f2f2f] bg-white hover:bg-[#f5f9ff] transition-colors"
                      >
                        <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                          <path d="M4 2.5h8a.5.5 0 01.5.5v10l-4.5-2.5L3.5 13V3a.5.5 0 01.5-.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                          <path d="M8 5v3M6.5 6.5h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                        </svg>
                        {templateSaved ? "Template saved" : "Save as design template"}
                      </button>
                    )}
                  </div>

                  {/* QR preview with SCAN ME frame */}
                  <div className="bg-[#f8faff] rounded-xl py-8 flex justify-center">
                    <div className="bg-black rounded-2xl p-3 flex flex-col items-center gap-2">
                      <div className="bg-white rounded-lg p-2">
                        <canvas ref={canvasRef} width={220} height={220} style={{ display: "block" }} />
                      </div>
                      <span className="text-white text-[22px] font-extrabold tracking-wide leading-none pb-1">
                        SCAN ME
                      </span>
                    </div>
                  </div>

                  {/* Readable banner */}
                  <div className="flex items-center gap-3 bg-[#e7faef] rounded-lg px-4 py-3">
                    <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px] text-[#16a34a] shrink-0">
                      <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M5.5 9.2l2.3 2.3 4.7-4.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <p className="text-[14px] text-[#16a34a]">
                      <span className="font-semibold">QR code readable</span>{" "}
                      <span className="text-[#3f8f5e]">under</span>{" "}
                      <span className="underline">ISO/IEC 18004</span>
                    </p>
                  </div>

                  {/* Format tabs */}
                  <div className="grid grid-cols-4 gap-3">
                    {(["png", "pdf", "svg", "eps"] as Format[]).map((f) => (
                      <button
                        key={f}
                        onClick={() => setFormat(f)}
                        className={`flex flex-col items-center gap-2 py-3 rounded-xl border transition-colors ${
                          format === f
                            ? "border-[#009de2] bg-[#f0faff] text-[#009de2]"
                            : "border-[#e7ecf4] text-[#45546c] hover:bg-[#f5f9ff]"
                        }`}
                      >
                        <FormatIcon format={f} />
                        <span className="text-[13px] font-semibold uppercase">{f}</span>
                      </button>
                    ))}
                  </div>

                  {/* Download button */}
                  <button
                    onClick={handleDownload}
                    className="w-full flex items-center justify-center gap-2 bg-[#4f6bed] hover:bg-[#3f59d9] text-white text-[16px] font-semibold py-3.5 rounded-xl transition-colors"
                  >
                    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                      <path d="M8 3v7M5 8l3 3 3-3M3 13h10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Download QR Code
                  </button>
                  <button
                    onClick={() => navigate("/dashboard")}
                    className="text-[14px] font-semibold text-[#4f6bed] hover:opacity-70 text-left transition-opacity"
                  >
                    Or finish without downloading
                  </button>
                </div>

                {/* Settings card */}
                <div className="border border-[#e7ecf4] rounded-2xl p-4 flex flex-col gap-5">
                  <button
                    onClick={() => setHighEcc((v) => !v)}
                    className="flex items-center gap-3 text-left"
                  >
                    <span
                      className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
                        highEcc ? "bg-[#4f6bed]" : "bg-[#d1d5db]"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                          highEcc ? "translate-x-5" : ""
                        }`}
                      />
                    </span>
                    <span className="text-[16px] text-[#1e1e1e]">Use high error correction</span>
                  </button>

                  <div className="flex flex-col gap-2">
                    <label className="text-[13px] font-semibold uppercase text-[#45546c] tracking-wide">Short URL</label>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 min-w-0 border border-[#e7ecf4] rounded-lg px-4 py-2.5 text-[15px] text-[#1e1e1e] truncate">
                        {qr.url}
                      </div>
                      <button
                        onClick={handleCopyUrl}
                        className="flex items-center gap-1.5 px-3 py-2.5 border border-[#e7ecf4] rounded-lg text-[14px] text-[#4f6bed] hover:bg-[#f0f3ff] transition-colors shrink-0"
                      >
                        <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                          <rect x="5" y="5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
                          <path d="M3 11V3h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {copied ? "Copied" : "Copy"}
                      </button>
                      {canEdit && (
                        <button
                          onClick={() => navigate("/create/type")}
                          className="flex items-center gap-1.5 px-3 py-2.5 border border-[#e7ecf4] rounded-lg text-[14px] text-[#4f6bed] hover:bg-[#f0f3ff] transition-colors shrink-0"
                        >
                          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                            <path d="M11 2l3 3-9 9H2v-3l9-9z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                          </svg>
                          Edit
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: details */}
              <div className="flex-1 min-w-0 flex flex-col gap-8">
                {/* Destination URL */}
                <div className="border border-[#e7ecf4] rounded-lg p-4 flex flex-col gap-4">
                  <p className="text-[16px] text-[#3f3f3f] leading-none">Destination URL</p>
                  <div className="flex items-center gap-2 bg-[#f1f3f6] h-[42px] px-2 rounded-lg">
                    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#2f2f2f] opacity-[0.68] shrink-0">
                      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3" />
                      <ellipse cx="8" cy="8" rx="3" ry="6.5" stroke="currentColor" strokeWidth="1.3" />
                      <path d="M1.5 6h13M1.5 10h13" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                    <span className="text-[12px] text-[#2f2f2f] opacity-[0.68] truncate">{qr.url}</span>
                  </div>
                </div>

                {/* QR Design Setting */}
                <div className="border border-[#e7ecf4] rounded-lg p-4 flex flex-col gap-4">
                  <p className="text-[16px] text-[#3f3f3f] leading-none">QR Design Setting</p>
                  <div className="flex gap-4">
                    <SettingPill label="Pattern:" value={qr.design.pattern} />
                    <SettingPill label="Corner:" value={qr.design.cornerStyle} />
                  </div>
                  <div className="flex gap-4">
                    <SettingPill label="Foreground:" value={qr.design.fgColor} swatch={qr.design.fgColor} />
                    <SettingPill label="Background:" value={qr.design.bgColor} swatch={qr.design.bgColor} />
                  </div>
                </div>

                {/* Bottom actions */}
                <div className="flex flex-col gap-2">
                  {canEdit && (
                    <button
                      onClick={() => navigate("/create/type")}
                      className="w-full flex items-center justify-center gap-2 bg-[#f8faff] hover:bg-[#eef4ff] text-[#2f2f2f] text-[14px] py-2.5 rounded-lg transition-colors"
                    >
                      <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                        <path d="M11 2l3 3-9 9H2v-3l9-9z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                      </svg>
                      Edit QR
                    </button>
                  )}
                  <button
                    onClick={() => navigate("/dashboard")}
                    className="w-full flex items-center justify-center px-4 py-2.5 rounded-lg text-[14px] text-[#2f2f2f] hover:bg-[#f5f9ff] transition-colors"
                  >
                    Back to QR Codes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Delete confirm modal */}
      {showDelete && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[400px] shadow-xl">
            <h2 className="text-[18px] font-semibold text-[#1e1e1e] mb-2">Delete QR Code?</h2>
            <p className="text-[14px] text-[#45546c] mb-6">
              "<strong>{qr.name}</strong>" will be permanently deleted. This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDelete(false)}
                className="flex-1 py-2.5 border border-[#edf1f9] rounded-lg text-[14px] font-medium text-[#3f3f3f] hover:bg-[#f5f9ff] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 py-2.5 bg-[#ef4444] hover:bg-[#dc2626] rounded-lg text-[14px] font-medium text-white transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FormatIcon({ format }: { format: Format }) {
  const cls = "w-[18px] h-[18px]";
  switch (format) {
    case "png":
      return (
        <svg viewBox="0 0 18 18" fill="none" className={cls}>
          <rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="6.5" cy="6.5" r="1.5" stroke="currentColor" strokeWidth="1.2" />
          <path d="M3 13l4-4 3 3 2-2 3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "pdf":
      return (
        <svg viewBox="0 0 18 18" fill="none" className={cls}>
          <path d="M4 2h6l4 4v10H4z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M10 2v4h4" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case "svg":
      return (
        <svg viewBox="0 0 18 18" fill="none" className={cls}>
          <path d="M11 2l5 5-8 8-3 1 1-3 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M10 3l5 5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "eps":
      return (
        <svg viewBox="0 0 18 18" fill="none" className={cls}>
          <circle cx="5" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M11 3.5l2.5 4.5h-5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <rect x="9.5" y="11" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
  }
}

function SettingPill({ label, value, swatch }: { label: string; value: string; swatch?: string }) {
  return (
    <div className="flex-1 min-w-0 flex items-center gap-2 bg-[#f1f3f6] h-[42px] px-2 rounded-lg">
      {swatch && (
        <div className="w-4 h-4 rounded-full border border-[#d1d3d7] shrink-0" style={{ backgroundColor: swatch }} />
      )}
      <span className="text-[14px] text-[#2f2f2f] opacity-[0.68] truncate">
        {label} <span className="font-medium capitalize">{value}</span>
      </span>
    </div>
  );
}

/** Geometry for the framed "SCAN ME" QR, shared by the on-screen preview and exports. */
const SCAN_ME = {
  qr: 880,
  whitePad: 32,
  blackPad: 48,
  gap: 28,
  textBand: 112,
  whiteRadius: 28,
  blackRadius: 56,
};

function scanMeDims() {
  const whiteBox = SCAN_ME.qr + SCAN_ME.whitePad * 2;
  const w = whiteBox + SCAN_ME.blackPad * 2;
  const h = SCAN_ME.blackPad * 2 + whiteBox + SCAN_ME.gap + SCAN_ME.textBand;
  return { whiteBox, w, h };
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Compose the bare QR PNG into the black "SCAN ME" frame on a canvas. */
async function buildScanMeCanvas(qrPng: string): Promise<HTMLCanvasElement> {
  const { whiteBox, w, h } = scanMeDims();
  const img = await loadImage(qrPng);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#000000";
  roundRect(ctx, 0, 0, w, h, SCAN_ME.blackRadius);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  roundRect(ctx, SCAN_ME.blackPad, SCAN_ME.blackPad, whiteBox, whiteBox, SCAN_ME.whiteRadius);
  ctx.fill();

  const qrXY = SCAN_ME.blackPad + SCAN_ME.whitePad;
  ctx.drawImage(img, qrXY, qrXY, SCAN_ME.qr, SCAN_ME.qr);

  ctx.fillStyle = "#ffffff";
  ctx.font = `800 ${Math.round(SCAN_ME.textBand * 0.62)}px Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const textY = SCAN_ME.blackPad + whiteBox + SCAN_ME.gap + SCAN_ME.textBand / 2;
  ctx.fillText("SCAN ME", w / 2, textY);
  return canvas;
}

/** Compose the framed "SCAN ME" QR as an SVG (vector frame/text, embedded raster QR). */
function buildScanMeSvg(qrPng: string): string {
  const { whiteBox, w, h } = scanMeDims();
  const qrXY = SCAN_ME.blackPad + SCAN_ME.whitePad;
  const textY = SCAN_ME.blackPad + whiteBox + SCAN_ME.gap + SCAN_ME.textBand / 2;
  const fontSize = Math.round(SCAN_ME.textBand * 0.62);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" rx="${SCAN_ME.blackRadius}" fill="#000000"/>
  <rect x="${SCAN_ME.blackPad}" y="${SCAN_ME.blackPad}" width="${whiteBox}" height="${whiteBox}" rx="${SCAN_ME.whiteRadius}" fill="#ffffff"/>
  <image x="${qrXY}" y="${qrXY}" width="${SCAN_ME.qr}" height="${SCAN_ME.qr}" href="${qrPng}"/>
  <text x="${w / 2}" y="${textY}" font-family="Arial, sans-serif" font-weight="800" font-size="${fontSize}" fill="#ffffff" text-anchor="middle" dominant-baseline="central">SCAN ME</text>
</svg>`;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Minimal single-page PDF that embeds a JPEG data URL as a full-page image. */
function buildPdf(jpegDataUrl: string, pxW: number, pxH: number): Blob {
  const base64 = jpegDataUrl.split(",")[1];
  const imgBytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const enc = new TextEncoder();

  const header = "%PDF-1.4\n";
  const parts: (string | Uint8Array)[] = [];
  const offsets: number[] = [];
  let pos = header.length;
  const push = (s: string | Uint8Array) => {
    parts.push(s);
    pos += typeof s === "string" ? enc.encode(s).length : s.length;
  };

  offsets[1] = pos;
  push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  offsets[2] = pos;
  push("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
  offsets[3] = pos;
  push(`3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pxW} ${pxH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`);
  offsets[4] = pos;
  push(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pxW} /Height ${pxH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`);
  push(imgBytes);
  push("\nendstream\nendobj\n");
  const content = `q ${pxW} 0 0 ${pxH} 0 0 cm /Im0 Do Q`;
  offsets[5] = pos;
  push(`5 0 obj\n<< /Length ${content.length} >>\nstream\n${content}\nendstream\nendobj\n`);

  const xrefPos = pos;
  let xref = `xref\n0 6\n0000000000 65535 f \n`;
  for (let i = 1; i <= 5; i++) xref += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  xref += `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
  push(xref);

  const blobParts: BlobPart[] = [enc.encode(header).buffer as ArrayBuffer];
  for (const p of parts) {
    const bytes = typeof p === "string" ? enc.encode(p) : p;
    blobParts.push(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer);
  }
  return new Blob(blobParts, { type: "application/pdf" });
}
