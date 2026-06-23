import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import QRCode from "qrcode";
import Sidebar from "../components/Sidebar";
import MoveToProjectModal from "../components/MoveToProjectModal";
import ShareProjectModal from "../components/ShareProjectModal";
import { getProjects, addProject, renameProject, deleteProject } from "../store/projectStore";
import type { Project } from "../store/projectStore";
import { getCurrentUser } from "../store/sessionStore";
import {
  getQRCodes,
  clearDraft,
  moveQRsToProject,
  duplicateQRCode,
  updateQRCode,
  deleteQRCode,
} from "../store/qrStore";
import type { QRCode as QRCodeType } from "../store/qrStore";

/* ── Mini QR canvas (rendered on a black thumbnail) ──────────── */
function QRThumb({ qr, size = 140 }: { qr: QRCodeType; size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    QRCode.toCanvas(ref.current, qr.url || "https://qrgen.app", {
      width: size,
      margin: 1,
      color: { dark: qr.design.fgColor, light: qr.design.bgColor },
    });
  }, [qr, size]);
  return <canvas ref={ref} width={size} height={size} style={{ display: "block" }} />;
}

/* ── Draggable QR card ───────────────────────────────────────── */
function WorkspaceQRCard({
  qr,
  onOpen,
  onChanged,
  onDragStart,
  onDragEnd,
}: {
  qr: QRCodeType;
  onOpen: () => void;
  onChanged: () => void;
  onDragStart: () => void;
  onDragEnd: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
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

  const handleDuplicate = () => {
    setMenuOpen(false);
    duplicateQRCode(qr.id);
    onChanged();
  };

  const handleDelete = () => {
    setMenuOpen(false);
    if (window.confirm(`Delete "${qr.name}"? This cannot be undone.`)) {
      deleteQRCode(qr.id);
      onChanged();
    }
  };

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", qr.id);
        e.dataTransfer.effectAllowed = "move";
        onDragStart();
      }}
      onDragEnd={onDragEnd}
      className="group relative bg-white rounded-2xl border border-[#edf1f9] shadow-sm hover:shadow-md transition-shadow flex flex-col cursor-grab active:cursor-grabbing"
    >
      {/* 3-dot menu (top-right, on hover) */}
      <div className="absolute top-3 right-3 z-30" ref={menuRef}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((o) => !o);
          }}
          title="More actions"
          className={`w-8 h-8 flex items-center justify-center rounded-full transition-all ${
            menuOpen
              ? "bg-white text-[#009de2] opacity-100 shadow-sm"
              : "bg-white/90 text-[#45546c] opacity-0 group-hover:opacity-100 hover:text-[#009de2] shadow-sm"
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
              onClick={handleDuplicate}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-[14px] text-[#1e1e1e] hover:bg-[#f5f9ff] transition-colors"
            >
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#45546c]">
                <rect x="5" y="5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
                <path d="M3 11V3a1 1 0 011-1h7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              Duplicate
            </button>
            <button
              onClick={() => {
                setMenuOpen(false);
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

      {/* Rename modal */}
      {renaming && (
        <RenameModal
          title="Rename QR code"
          initial={qr.name}
          onClose={() => setRenaming(false)}
          onSave={(name) => {
            updateQRCode(qr.id, { name });
            onChanged();
          }}
        />
      )}

      {/* Move to project modal (non-drag alternative) */}
      {moving && (
        <MoveToProjectModal
          qrIds={[qr.id]}
          currentProjectId={qr.projectId}
          onClose={() => setMoving(false)}
          onMoved={onChanged}
        />
      )}

      {/* Black thumbnail with grip handle */}
      <button onClick={onOpen} className="relative p-4 cursor-pointer">
        <span
          title="Drag to a project"
          className="absolute top-6 left-6 text-white/60 group-hover:text-white/90 transition-colors"
        >
          <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
            <circle cx="5" cy="3" r="1.2" />
            <circle cx="11" cy="3" r="1.2" />
            <circle cx="5" cy="8" r="1.2" />
            <circle cx="11" cy="8" r="1.2" />
            <circle cx="5" cy="13" r="1.2" />
            <circle cx="11" cy="13" r="1.2" />
          </svg>
        </span>
        <div className="bg-black rounded-xl py-5 flex flex-col items-center gap-2">
          <div className="bg-white rounded-lg p-2">
            <QRThumb qr={qr} size={140} />
          </div>
          <span className="text-white text-[15px] font-extrabold tracking-wider leading-none pb-0.5">
            SCAN ME
          </span>
        </div>
      </button>

      {/* Info */}
      <div className="px-4 pb-4 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[15px] font-semibold text-[#1e1e1e] truncate flex-1">{qr.name}</span>
          <span
            className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
              qr.status === "active"
                ? "bg-[#dcfce7] text-[#15803d]"
                : "bg-[#fef9c3] text-[#a16207]"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full inline-block ${
                qr.status === "active" ? "bg-[#15803d]" : "bg-[#a16207]"
              }`}
            />
            {qr.status === "active" ? "Active" : "Paused"}
          </span>
        </div>
        <p className="text-[13px] text-[#45546c] -mt-0.5">{qr.type}</p>

        {/* Action icons */}
        <div className="flex items-center justify-around border-t border-[#edf1f9] pt-2.5 mt-1">
          <ActionBtn title="Download" onClick={onOpen}>
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <path d="M8 3v7M5 8l3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </ActionBtn>
          <ActionBtn title="Analytics" onClick={onOpen}>
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <rect x="1" y="9" width="3" height="6" rx="1" fill="currentColor" opacity="0.4" />
              <rect x="6" y="5" width="3" height="10" rx="1" fill="currentColor" opacity="0.7" />
              <rect x="11" y="1" width="3" height="14" rx="1" fill="currentColor" />
            </svg>
          </ActionBtn>
          <ActionBtn title="Edit" onClick={onOpen}>
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <path d="M11 2l3 3-7 7H4V9l7-7z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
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

/* ── Create QR add card ──────────────────────────────────────── */
function AddCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-2xl border-2 border-dashed border-[#d1d9e8] hover:border-[#009de2] hover:bg-[#f0faff] transition-all flex flex-col items-center justify-center gap-4 min-h-[300px] group"
    >
      <div className="w-14 h-14 rounded-2xl bg-[#edf1f9] group-hover:bg-[#daf4ff] flex items-center justify-center transition-colors">
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-[#009de2]">
          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <span className="text-[15px] font-semibold text-[#45546c] group-hover:text-[#009de2] transition-colors">
        Create QR code
      </span>
    </button>
  );
}

/* ── Project folder card (drop target) ───────────────────────── */
function FolderStripCard({
  project,
  count,
  dragging,
  isOver,
  onOpen,
  onShare,
  onChanged,
  onDragOver,
  onDragLeave,
  onDrop,
}: {
  project: Project;
  count: number;
  dragging: boolean;
  isOver: boolean;
  onOpen: () => void;
  onShare: () => void;
  onChanged: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  // The dropdown is rendered position:fixed (anchored to the trigger) so it
  // escapes the horizontally-scrolling strip's overflow clipping.
  const [menuPos, setMenuPos] = useState<{ top: number; left: number } | null>(null);

  const MENU_WIDTH = 160; // matches w-40

  const toggleMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!menuOpen && triggerRef.current) {
      const r = triggerRef.current.getBoundingClientRect();
      setMenuPos({ top: r.bottom + 4, left: r.right - MENU_WIDTH });
    }
    setMenuOpen((o) => !o);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    // Close on scroll/resize so the fixed dropdown can't detach from the card.
    const onReflow = () => setMenuOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onReflow, true);
    window.addEventListener("resize", onReflow);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onReflow, true);
      window.removeEventListener("resize", onReflow);
    };
  }, [menuOpen]);

  const handleDelete = () => {
    setMenuOpen(false);
    if (window.confirm(`Delete "${project.name}"? Its QR codes move back to the workspace.`)) {
      deleteProject(project.id);
      onChanged();
    }
  };

  const shareCount = project.sharedWith.length;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onOpen();
      }}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={`group relative shrink-0 w-[200px] text-left rounded-2xl border p-4 cursor-pointer transition-all ${
        isOver
          ? "border-[#009de2] border-dashed bg-[#e0f2fe] ring-2 ring-[#009de2]"
          : dragging
          ? "border-[#009de2] border-dashed bg-[#f0faff]"
          : "border-[#e7ecf4] bg-white hover:shadow-md"
      }`}
    >
      {/* 3-dot menu (hidden while dragging) */}
      {!dragging && (
        <div ref={menuRef}>
          <button
            ref={triggerRef}
            onClick={toggleMenu}
            title="More actions"
            className={`absolute top-3 right-3 z-30 w-7 h-7 flex items-center justify-center rounded-full transition-all ${
              menuOpen
                ? "bg-white text-[#009de2] opacity-100 shadow-sm"
                : "text-[#45546c] opacity-0 group-hover:opacity-100 hover:bg-white hover:text-[#009de2]"
            }`}
          >
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <circle cx="8" cy="3" r="1.2" fill="currentColor" />
              <circle cx="8" cy="8" r="1.2" fill="currentColor" />
              <circle cx="8" cy="13" r="1.2" fill="currentColor" />
            </svg>
          </button>

          {menuOpen && menuPos && (
            <div
              style={{ position: "fixed", top: menuPos.top, left: menuPos.left, width: MENU_WIDTH }}
              className="bg-white rounded-xl border border-[#edf1f9] shadow-lg py-1.5 overflow-hidden z-50">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpen(false);
                  onShare();
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-[14px] text-[#1e1e1e] hover:bg-[#f5f9ff] transition-colors"
              >
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#45546c]">
                  <circle cx="4" cy="8" r="1.6" stroke="currentColor" strokeWidth="1.3" />
                  <circle cx="12" cy="4" r="1.6" stroke="currentColor" strokeWidth="1.3" />
                  <circle cx="12" cy="12" r="1.6" stroke="currentColor" strokeWidth="1.3" />
                  <path d="M5.5 7.2l5-2.4M5.5 8.8l5 2.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
                Share
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpen(false);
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
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete();
                }}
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
      )}

      {/* Rename modal */}
      {renaming && (
        <RenameModal
          title="Rename project"
          initial={project.name}
          onClose={() => setRenaming(false)}
          onSave={(name) => {
            renameProject(project.id, name);
            onChanged();
          }}
        />
      )}

      <span
        className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
        style={{ backgroundColor: `${project.accent}1f`, color: project.accent }}
      >
        {isOver ? (
          /* open folder */
          <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
            <path d="M2.5 6C2.5 5 3.2 4.3 4 4.3h3.8L9.5 6h6c.8 0 1.4.6 1.4 1.4v.6H6.2c-.7 0-1.3.4-1.5 1.1L2.6 15V6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M4.7 9.7C4.9 9 5.5 8.6 6.2 8.6H18l-2 5.6c-.2.7-.8 1.1-1.5 1.1H2.6l2.1-5.6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        ) : (
          /* closed folder */
          <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
            <path d="M2.5 6C2.5 5 3.2 4.3 4 4.3h3.8L9.5 6h6.5c.8 0 1.5.7 1.5 1.5V14c0 .8-.7 1.5-1.5 1.5h-12C3.2 15.5 2.5 14.8 2.5 14V6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <p className="text-[15px] font-semibold text-[#1e1e1e] truncate pr-6">{project.name}</p>
      {isOver ? (
        <p className="text-[12px] font-medium text-[#009de2] mt-0.5">Drop here</p>
      ) : (
        <p className="text-[12px] text-[#45546c] mt-0.5">
          {count} QR {count === 1 ? "code" : "codes"}
        </p>
      )}

      {/* Subtle "shared" indicator — only when this project has been shared. */}
      {shareCount > 0 && !isOver && (
        <span
          title={`Shared with ${shareCount} ${shareCount === 1 ? "person" : "people"}`}
          className="absolute bottom-3 right-3 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#f0faff] text-[#009de2]"
        >
          <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
            <circle cx="6" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.2" />
            <path d="M2.5 13c0-2 1.6-3.4 3.5-3.4S9.5 11 9.5 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M10.5 4.2A2.2 2.2 0 0111.8 8.4M11 9.7c1.6.1 2.9 1.4 2.9 3.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <span className="text-[10px] font-semibold leading-none">{shareCount}</span>
        </span>
      )}
    </div>
  );
}

/* ── Rename modal (shared by QR codes and projects) ──────────── */
function RenameModal({
  title,
  initial,
  onClose,
  onSave,
}: {
  title: string;
  initial: string;
  onClose: () => void;
  onSave: (name: string) => void;
}) {
  const [value, setValue] = useState(initial);
  const save = () => {
    const v = value.trim();
    if (v) onSave(v);
    onClose();
  };
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-[400px] p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-[16px] font-semibold text-[#1e1e1e] mb-4">{title}</h2>
        <input
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") onClose();
          }}
          className="w-full border border-[#e2e8f0] focus:border-[#009de2] rounded-lg px-4 py-3 text-[15px] outline-none"
        />
        <div className="flex justify-end gap-2 mt-5">
          <button
            onClick={onClose}
            className="px-4 py-2 text-[14px] font-medium text-[#45546c] rounded-lg hover:bg-[#f5f9ff] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={save}
            className="px-4 py-2 text-[14px] font-medium text-white bg-[#009de2] hover:bg-[#0088c7] rounded-lg transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── New project modal ───────────────────────────────────────── */
function NewProjectModal({ onClose, onCreated }: { onClose: () => void; onCreated: () => void }) {
  const [name, setName] = useState("");
  const handleCreate = () => {
    const n = name.trim();
    if (!n) return;
    addProject(n);
    onCreated();
    onClose();
  };
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-[400px] p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-[16px] font-semibold text-[#1e1e1e] mb-4">New project</h2>
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleCreate();
            if (e.key === "Escape") onClose();
          }}
          placeholder="e.g. Marketing Campaign"
          className="w-full border border-[#e2e8f0] focus:border-[#009de2] rounded-lg px-4 py-3 text-[15px] outline-none"
        />
        <div className="flex justify-end gap-2 mt-5">
          <button
            onClick={onClose}
            className="px-4 py-2 text-[14px] font-medium text-[#45546c] rounded-lg hover:bg-[#f5f9ff] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            className="px-4 py-2 text-[14px] font-medium text-white bg-[#009de2] hover:bg-[#0088c7] rounded-lg transition-colors"
          >
            Create project
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Workspace Page ──────────────────────────────────────────── */
export default function WorkspacePage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [codes, setCodes] = useState<QRCodeType[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [creatingProject, setCreatingProject] = useState(false);
  const [sharingProject, setSharingProject] = useState<Project | null>(null);

  // Drag state: which QR is being dragged, and which folder it's hovering over.
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const refresh = () => {
    setCodes(getQRCodes());
    setProjects(getProjects());
  };
  useEffect(refresh, []);

  const handleCreateQR = () => {
    clearDraft();
    navigate("/create/type");
  };

  const countFor = (id: string) => codes.filter((c) => c.projectId === id).length;

  // The grid shows only unassigned QR codes; assigned ones live inside their folder.
  const unassigned = codes.filter((c) => !c.projectId);
  const filtered = unassigned.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.type.toLowerCase().includes(search.toLowerCase())
  );

  // Workspace shows only the projects the current user owns.
  const ownedProjects = projects.filter((p) => p.ownerId === user.id);

  const hasProjects = ownedProjects.length > 0;
  const dragging = draggingId !== null;

  const resetDrag = () => {
    setDraggingId(null);
    setDragOverId(null);
  };

  const handleDropOn = (projectId: string) => (e: React.DragEvent) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain") || draggingId;
    if (id) {
      moveQRsToProject([id], projectId);
      refresh();
    }
    resetDrag();
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      <Sidebar />
      <main className="ml-[235px] flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="bg-white border-b border-[#edf1f9] h-[68px] flex items-center justify-between px-10 shrink-0">
          <h1
            className="text-[20px] font-semibold text-[#1e1e1e]"
            style={{ fontFamily: "Aileron, DM Sans, sans-serif" }}
          >
            Workspace
          </h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#f8f8f8] px-3 py-2 rounded-lg border border-[#edf1f9]">
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#45546c] shrink-0">
                <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.3" />
                <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent text-[14px] text-[#3f3f3f] outline-none placeholder-[#45546c] w-[160px]"
              />
            </div>
            {hasProjects && (
              <button
                onClick={() => setCreatingProject(true)}
                className="flex items-center gap-2 px-4 py-2 border border-[#d1d9e8] text-[#3f3f3f] hover:bg-[#f5f9ff] text-[14px] font-medium rounded-lg transition-colors"
              >
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                  <path d="M2 5.5C2 4.67 2.67 4 3.5 4H7l1.5 1.5h6c.83 0 1.5.67 1.5 1.5v6c0 .83-.67 1.5-1.5 1.5h-11C2.67 14.5 2 13.83 2 13V5.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  <path d="M9 8.5v3M7.5 10h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
                New project
              </button>
            )}
            <button
              onClick={handleCreateQR}
              className="flex items-center gap-2 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium px-4 py-2 rounded-lg transition-colors"
            >
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                <path d="M8 3v10M3 8h10" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              Create QR code
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-10 py-8">
          {/* State 1 — no projects: dashed hint banner */}
          {!hasProjects && (
            <button
              onClick={() => setCreatingProject(true)}
              className="w-full flex items-center gap-4 rounded-2xl border-2 border-dashed border-[#cdd9ec] bg-white hover:border-[#009de2] hover:bg-[#f0faff] transition-all px-6 py-5 mb-8 text-left group"
            >
              <span className="w-12 h-12 rounded-xl bg-[#f0faff] group-hover:bg-[#daf4ff] flex items-center justify-center text-[#009de2] transition-colors shrink-0">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                  <path d="M3 7C3 6 3.8 5.3 4.7 5.3H9l2 2h8c1 0 1.7.8 1.7 1.7V17c0 1-.8 1.7-1.7 1.7H4.7C3.8 18.7 3 17.9 3 17V7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  <path d="M12 11v4M10 13h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-semibold text-[#1e1e1e]">Create a project to organise your QR codes</p>
                <p className="text-[13px] text-[#45546c] mt-0.5">Drag and drop QR codes into folders once created</p>
              </div>
            </button>
          )}

          {/* State 2 / 3 — projects strip */}
          {hasProjects && (
            <section className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[12px] font-semibold uppercase tracking-wider text-[#45546c]">Projects</h2>
                {dragging && (
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#009de2] text-white text-[12px] font-medium">
                    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                      <path d="M8 3v7M5 8l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Drop here to assign
                  </span>
                )}
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {ownedProjects.map((p) => (
                  <FolderStripCard
                    key={p.id}
                    project={p}
                    count={countFor(p.id)}
                    dragging={dragging}
                    isOver={dragOverId === p.id}
                    onOpen={() => navigate(`/projects/${p.id}`)}
                    onShare={() => setSharingProject(p)}
                    onChanged={refresh}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.dataTransfer.dropEffect = "move";
                      setDragOverId(p.id);
                    }}
                    onDragLeave={() => setDragOverId((cur) => (cur === p.id ? null : cur))}
                    onDrop={handleDropOn(p.id)}
                  />
                ))}
                {/* Dashed "New" card */}
                <button
                  onClick={() => setCreatingProject(true)}
                  className="shrink-0 w-[200px] rounded-2xl border-2 border-dashed border-[#d1d9e8] hover:border-[#009de2] hover:bg-[#f0faff] transition-all flex flex-col items-center justify-center gap-2 text-[#45546c] hover:text-[#009de2]"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <span className="text-[14px] font-medium">New</span>
                </button>
              </div>
            </section>
          )}

          {/* Divider between projects and QR codes */}
          {hasProjects && <div className="border-t border-[#edf1f9] mb-8" />}

          {/* QR CODES grid */}
          <section>
            <h2 className="text-[12px] font-semibold uppercase tracking-wider text-[#45546c] mb-4">QR Codes</h2>
            {filtered.length === 0 && search ? (
              <div className="text-center py-16 text-[14px] text-[#45546c]">
                No QR codes match "<strong>{search}</strong>"
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((qr) => (
                  <WorkspaceQRCard
                    key={qr.id}
                    qr={qr}
                    onOpen={() => navigate(`/qr/${qr.id}`)}
                    onChanged={refresh}
                    onDragStart={() => setDraggingId(qr.id)}
                    onDragEnd={resetDrag}
                  />
                ))}
                {!search && <AddCard onClick={handleCreateQR} />}
              </div>
            )}
          </section>
        </div>
      </main>

      {creatingProject && (
        <NewProjectModal onClose={() => setCreatingProject(false)} onCreated={refresh} />
      )}

      {sharingProject && (
        <ShareProjectModal
          project={sharingProject}
          onClose={() => setSharingProject(null)}
          onChanged={refresh}
        />
      )}
    </div>
  );
}
