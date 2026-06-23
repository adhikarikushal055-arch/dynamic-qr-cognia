import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import QRCode from "qrcode";
import Sidebar from "../components/Sidebar";
import MoveToProjectModal from "../components/MoveToProjectModal";
import { getQRCodes, clearDraft, deleteQRCode, updateQRCode } from "../store/qrStore";
import type { QRCode as QRCodeType } from "../store/qrStore";

/* ── Mini QR canvas ─────────────────────────────────────────── */
function QRCardCanvas({ qr, size = 180 }: { qr: QRCodeType; size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    QRCode.toCanvas(ref.current, qr.url || "https://qrgen.app", {
      width: size,
      margin: 2,
      color: { dark: qr.design.fgColor, light: qr.design.bgColor },
    });
  }, [qr, size]);
  return <canvas ref={ref} width={size} height={size} style={{ display: "block" }} />;
}

/* ── Single QR card ─────────────────────────────────────────── */
function QRCard({ qr, onChanged }: { qr: QRCodeType; onChanged: () => void }) {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState(qr.name);
  const [moving, setMoving] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on outside click / Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const handleRename = () => {
    const name = renameValue.trim();
    if (name && name !== qr.name) {
      updateQRCode(qr.id, { name });
      onChanged();
    }
    setRenaming(false);
  };

  const handleDelete = () => {
    setMenuOpen(false);
    if (window.confirm(`Delete "${qr.name}"? This cannot be undone.`)) {
      deleteQRCode(qr.id);
      onChanged();
    }
  };

  const shortUrl = `https://qrgen.co/${qr.id.slice(0, 8)}`;
  const createdToday =
    new Date(qr.createdAt).toDateString() === new Date().toDateString();
  const createdLabel = createdToday
    ? "Today"
    : new Date(qr.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });

  return (
    <div className="bg-white rounded-2xl border border-[#edf1f9] overflow-visible relative flex flex-col shadow-sm hover:shadow-md transition-shadow">
      {/* Three-dot — opens the actions menu */}
      <div className="absolute top-3 right-3 z-20" ref={menuRef}>
        <button
          onClick={() => setMenuOpen((o) => !o)}
          title="More actions"
          className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${
            menuOpen ? "bg-[#f0faff] text-[#009de2]" : "hover:bg-[#f5f9ff] text-[#45546c]"
          }`}
        >
          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
            <circle cx="8" cy="3" r="1.2" fill="currentColor" />
            <circle cx="8" cy="8" r="1.2" fill="currentColor" />
            <circle cx="8" cy="13" r="1.2" fill="currentColor" />
          </svg>
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl border border-[#edf1f9] shadow-lg py-1.5 overflow-hidden">
            <button
              onClick={() => {
                setMenuOpen(false);
                setRenameValue(qr.name);
                setRenaming(true);
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-[14px] text-[#1e1e1e] hover:bg-[#f5f9ff] transition-colors"
            >
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#45546c]">
                <path d="M3 13h10M8 3v8M5 3h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              Rename
            </button>
            <button
              onClick={() => {
                setMenuOpen(false);
                setMoving(true);
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-[14px] text-[#1e1e1e] hover:bg-[#f5f9ff] transition-colors"
            >
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#45546c]">
                <path d="M2 5a1 1 0 011-1h3l1.5 1.5H13a1 1 0 011 1V12a1 1 0 01-1 1H3a1 1 0 01-1-1V5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                <path d="M8 7.5v3M6.5 9h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              {qr.projectId ? "Change project" : "Move to project"}
            </button>
            <div className="my-1.5 h-px bg-[#edf1f9]" />
            <button
              onClick={handleDelete}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-[14px] text-[#ef4444] hover:bg-[#fef2f2] transition-colors"
            >
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                <path d="M3 4h10M6 4V2.5h4V4M5 4l.5 9h5l.5-9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Move to project modal */}
      {moving && (
        <MoveToProjectModal
          qrIds={[qr.id]}
          currentProjectId={qr.projectId}
          onClose={() => setMoving(false)}
          onMoved={onChanged}
        />
      )}

      {/* Rename modal */}
      {renaming && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4"
          onClick={() => setRenaming(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-[360px] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[16px] font-semibold text-[#1e1e1e] mb-4">Rename QR code</h3>
            <input
              autoFocus
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleRename();
                if (e.key === "Escape") setRenaming(false);
              }}
              className="w-full border border-[#d1d9e8] rounded-lg px-3 py-2.5 text-[14px] text-[#1e1e1e] outline-none focus:border-[#009de2]"
              placeholder="QR code name"
            />
            <div className="flex justify-end gap-2 mt-5">
              <button
                onClick={() => setRenaming(false)}
                className="px-4 py-2 text-[14px] font-medium text-[#45546c] rounded-lg hover:bg-[#f5f9ff] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleRename}
                className="px-4 py-2 text-[14px] font-medium text-white bg-[#009de2] hover:bg-[#0088c7] rounded-lg transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QR image area */}
      <button
        onClick={() => navigate(`/qr/${qr.id}`)}
        className="flex flex-col items-center pt-6 pb-0 px-6 cursor-pointer"
      >
        <div
          className="rounded-xl overflow-hidden border border-[#edf1f9]"
          style={{ backgroundColor: qr.design.bgColor }}
        >
          <QRCardCanvas qr={qr} size={180} />
        </div>
        {/* SCAN ME label */}
        <div
          className="w-full mt-0 py-2 text-center text-[13px] font-bold tracking-widest rounded-b-xl"
          style={{ backgroundColor: qr.design.fgColor, color: qr.design.bgColor }}
        >
          SCAN ME
        </div>
      </button>

      {/* Info area */}
      <div className="px-4 pt-4 pb-3 flex flex-col gap-3 flex-1">
        {/* Name + status */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[16px] font-semibold text-[#1e1e1e] leading-none">{qr.name}</span>
          <button className="text-[#45546c] hover:text-[#009de2] transition-colors">
            <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5">
              <path d="M9 2l3 3-7 7H2V9l7-7z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
            </svg>
          </button>
          <span className={`ml-auto flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
            qr.status === "active" ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#f3f4f6] text-[#6b7280]"
          }`}>
            {qr.status === "active" && <span className="w-1.5 h-1.5 rounded-full bg-[#15803d] inline-block" />}
            {qr.status === "active" ? "Active" : "Paused"}
          </span>
        </div>

        {/* Type */}
        <p className="text-[13px] text-[#45546c] -mt-1">{qr.type}</p>

        {/* Visits + date */}
        <div className="flex items-center gap-3 text-[12px] text-[#45546c]">
          <span className="flex items-center gap-1">
            <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
              <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.3"/>
              <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.3"/>
            </svg>
            <strong className="text-[#3f3f3f]">{qr.scanCount}</strong> VISITS
          </span>
          <span className="flex items-center gap-1">
            <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
              <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3"/>
              <path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {createdLabel}
          </span>
        </div>

        {/* Short URL */}
        <div className="flex items-center gap-2 bg-[#f5f9ff] rounded-lg px-3 py-2">
          <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5 text-[#009de2] shrink-0">
            <path d="M5 7a3 3 0 004.24 0l1.5-1.5a3 3 0 00-4.24-4.24L5.38 2.38" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
            <path d="M9 7a3 3 0 00-4.24 0L3.26 8.5A3 3 0 007.5 12.74L8.62 11.62" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          <span className="flex-1 text-[12px] text-[#009de2] font-medium truncate">{shortUrl}</span>
          <button
            onClick={() => navigator.clipboard.writeText(shortUrl)}
            className="text-[#45546c] hover:text-[#009de2] transition-colors shrink-0"
          >
            <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5">
              <rect x="4" y="4" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M2 10V2h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Action icons */}
        <div className="flex items-center justify-around border-t border-[#edf1f9] pt-3 mt-auto">
          <ActionBtn title="Download" onClick={() => navigate(`/qr/${qr.id}`)}>
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <path d="M8 3v7M5 8l3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </ActionBtn>
          <ActionBtn title="Analytics" onClick={() => navigate(`/qr/${qr.id}`)}>
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <rect x="1" y="9" width="3" height="6" rx="1" fill="currentColor" opacity="0.4"/>
              <rect x="6" y="5" width="3" height="10" rx="1" fill="currentColor" opacity="0.7"/>
              <rect x="11" y="1" width="3" height="14" rx="1" fill="currentColor"/>
            </svg>
          </ActionBtn>
          <ActionBtn title="Edit" onClick={() => navigate(`/qr/${qr.id}`)}>
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <path d="M11 2l3 3-7 7H4V9l7-7z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
            </svg>
          </ActionBtn>
          <ActionBtn title="QR Style" onClick={() => navigate("/create/design")}>
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3"/>
              <rect x="10" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3"/>
              <rect x="1" y="10" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3"/>
              <rect x="10" y="10" width="2.5" height="2.5" rx="0.5" fill="currentColor"/>
              <rect x="13.5" y="10" width="1.5" height="1.5" rx="0.5" fill="currentColor"/>
              <rect x="10" y="13.5" width="1.5" height="1.5" rx="0.5" fill="currentColor"/>
              <rect x="13" y="13" width="2" height="2" rx="0.5" fill="currentColor"/>
            </svg>
          </ActionBtn>
          <ActionBtn title="Settings" onClick={() => navigate(`/qr/${qr.id}`)}>
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.3"/>
              <path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3.22 3.22l1.06 1.06M11.72 11.72l1.06 1.06M3.22 12.78l1.06-1.06M11.72 4.28l1.06-1.06" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
            </svg>
          </ActionBtn>
        </div>
      </div>
    </div>
  );
}

function ActionBtn({ title, onClick, children }: { title: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      title={title}
      onClick={onClick}
      className="flex items-center justify-center w-8 h-8 rounded-lg text-[#45546c] hover:text-[#009de2] hover:bg-[#f0faff] transition-colors"
    >
      {children}
    </button>
  );
}

/* ── Add card ────────────────────────────────────────────────── */
function AddCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-2xl border-2 border-dashed border-[#d1d9e8] hover:border-[#009de2] hover:bg-[#f0faff] transition-all flex flex-col items-center justify-center gap-4 min-h-[420px] group"
    >
      <div className="w-16 h-16 rounded-2xl bg-[#edf1f9] group-hover:bg-[#daf4ff] flex items-center justify-center transition-colors">
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-[#009de2]">
          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>
      <span className="text-[16px] font-semibold text-[#45546c] group-hover:text-[#009de2] transition-colors">
        Create QR code
      </span>
    </button>
  );
}

/* ── Pagination ──────────────────────────────────────────────── */
function getPageItems(page: number, pageCount: number): (number | "…")[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const items: (number | "…")[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(pageCount - 1, page + 1);
  if (start > 2) items.push("…");
  for (let i = start; i <= end; i++) items.push(i);
  if (end < pageCount - 1) items.push("…");
  items.push(pageCount);
  return items;
}

function Pagination({
  page,
  pageCount,
  onChange,
}: {
  page: number;
  pageCount: number;
  onChange: (p: number) => void;
}) {
  const items = getPageItems(page, pageCount);
  const arrow = "w-9 h-9 flex items-center justify-center rounded-lg border border-[#edf1f9] text-[#45546c] hover:bg-[#f0faff] hover:text-[#009de2] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[#45546c] transition-colors";

  return (
    <div className="flex items-center justify-center gap-1.5 mt-8">
      <button onClick={() => onChange(page - 1)} disabled={page === 1} className={arrow} title="Previous">
        <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
          <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {items.map((it, i) =>
        it === "…" ? (
          <span key={`e${i}`} className="w-9 h-9 flex items-center justify-center text-[#94a3b8] text-[14px]">
            …
          </span>
        ) : (
          <button
            key={it}
            onClick={() => onChange(it)}
            className={`w-9 h-9 flex items-center justify-center rounded-lg text-[14px] font-medium transition-colors ${
              it === page
                ? "bg-[#009de2] text-white"
                : "border border-[#edf1f9] text-[#45546c] hover:bg-[#f0faff] hover:text-[#009de2]"
            }`}
          >
            {it}
          </button>
        )
      )}

      <button onClick={() => onChange(page + 1)} disabled={page === pageCount} className={arrow} title="Next">
        <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
          <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}

/* ── Dashboard Page ──────────────────────────────────────────── */
const PAGE_SIZE = 8;

export default function DashboardPage() {
  const navigate = useNavigate();
  const [codes, setCodes] = useState<QRCodeType[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setCodes(getQRCodes());
  }, []);

  // Reset to the first page whenever the search query changes.
  useEffect(() => {
    setPage(1);
  }, [search]);

  const handleCreate = () => {
    clearDraft();
    navigate("/create/type");
  };

  const filtered = codes.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.type.toLowerCase().includes(search.toLowerCase())
  );

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const paged = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const isLastPage = currentPage === pageCount;

  const isEmpty = codes.length === 0;

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      <Sidebar />
      <main className="ml-[235px] flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-[#edf1f9] h-[68px] flex items-center justify-between px-10 shrink-0">
          <h1
            className="text-[20px] font-semibold text-[#1e1e1e]"
            style={{ fontFamily: "Aileron, DM Sans, sans-serif" }}
          >
            QR Codes
          </h1>
          <div className="flex items-center gap-3">
            {!isEmpty && (
              <div className="flex items-center gap-2 bg-[#f8f8f8] px-3 py-2 rounded-lg border border-[#edf1f9]">
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#45546c] shrink-0">
                  <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-transparent text-[14px] text-[#3f3f3f] outline-none placeholder-[#45546c] w-[160px]"
                />
              </div>
            )}
            {!isEmpty && (
              <button
                onClick={handleCreate}
                className="flex items-center gap-2 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium px-4 py-2 rounded-lg transition-colors"
              >
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                  <path d="M8 3v10M3 8h10" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Create QR Code
              </button>
            )}
          </div>
        </div>

        {isEmpty ? (
          /* ── Empty state ── */
          <div className="flex-1 flex items-center justify-center">
            <div className="flex flex-col items-center gap-6 text-center">
              <div className="w-[232px] h-[202px]">
                <svg viewBox="0 0 232 202" fill="none" className="w-full h-full">
                  <g opacity="0.6">
                    <rect x="45" y="60" width="90" height="110" rx="8" fill="#cce8f6" stroke="#99d1ed" strokeWidth="1.5"/>
                    <rect x="55" y="76" width="50" height="6" rx="3" fill="#99d1ed"/>
                    <rect x="55" y="88" width="70" height="6" rx="3" fill="#99d1ed"/>
                    <rect x="55" y="100" width="60" height="6" rx="3" fill="#99d1ed"/>
                    <rect x="55" y="112" width="40" height="6" rx="3" fill="#99d1ed"/>
                  </g>
                  <rect x="30" y="48" width="100" height="118" rx="10" fill="white" stroke="#cce8f6" strokeWidth="2"/>
                  <rect x="44" y="68" width="60" height="8" rx="4" fill="#cce8f6"/>
                  <rect x="44" y="82" width="72" height="6" rx="3" fill="#e8f4fc"/>
                  <rect x="44" y="94" width="55" height="6" rx="3" fill="#e8f4fc"/>
                  <rect x="44" y="106" width="65" height="6" rx="3" fill="#e8f4fc"/>
                  <rect x="110" y="40" width="52" height="52" rx="8" fill="white" stroke="#cce8f6" strokeWidth="1.5"/>
                  <rect x="116" y="46" width="14" height="14" rx="2" stroke="#99d1ed" strokeWidth="1.5" fill="none"/>
                  <rect x="136" y="46" width="14" height="14" rx="2" stroke="#99d1ed" strokeWidth="1.5" fill="none"/>
                  <rect x="116" y="66" width="14" height="14" rx="2" stroke="#99d1ed" strokeWidth="1.5" fill="none"/>
                  <rect x="136" y="66" width="6" height="6" rx="1" fill="#99d1ed"/>
                  <rect x="144" y="66" width="6" height="6" rx="1" fill="#99d1ed"/>
                  <rect x="136" y="74" width="6" height="6" rx="1" fill="#99d1ed"/>
                  <rect x="144" y="74" width="6" height="6" rx="1" fill="#99d1ed"/>
                  <circle cx="148" cy="116" r="18" fill="#ef4444"/>
                  <line x1="140" y1="108" x2="156" y2="124" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                  <line x1="156" y1="108" x2="140" y2="124" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                  <line x1="80" y1="34" x2="80" y2="42" stroke="#009de2" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="76" y1="38" x2="84" y2="38" stroke="#009de2" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="155" y1="28" x2="155" y2="34" stroke="#009de2" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="152" y1="31" x2="158" y2="31" stroke="#009de2" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="flex flex-col items-center gap-5">
                <h2 className="text-[24px] font-semibold text-[#1e1e1e]" style={{ fontFamily: "Aileron, DM Sans, sans-serif" }}>
                  Create Your First Dynamic QR
                </h2>
                <button onClick={handleCreate} className="bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium px-5 py-2.5 rounded-lg h-10 transition-colors">
                  Create QR Code
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ── Card grid ── */
          <div className="flex-1 overflow-y-auto px-10 py-8">
            {filtered.length === 0 && search ? (
              <div className="text-center py-20 text-[14px] text-[#45546c]">
                No QR codes match "<strong>{search}</strong>"
              </div>
            ) : (
              <>
                <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
                  {paged.map((qr) => (
                    <QRCard key={qr.id} qr={qr} onChanged={() => setCodes(getQRCodes())} />
                  ))}
                  {/* Add card — shown on the last page only */}
                  {!search && isLastPage && <AddCard onClick={handleCreate} />}
                </div>

                {pageCount > 1 && (
                  <Pagination page={currentPage} pageCount={pageCount} onChange={setPage} />
                )}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
