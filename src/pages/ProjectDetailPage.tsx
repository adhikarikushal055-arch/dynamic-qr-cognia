import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import QRCode from "qrcode";
import Sidebar from "../components/Sidebar";
import MoveToProjectModal from "../components/MoveToProjectModal";
import { getProject, deleteProject, getProjectAccess } from "../store/projectStore";
import { getQRCodes, moveQRsToProject } from "../store/qrStore";
import { getCurrentUser } from "../store/sessionStore";
import { getMembers } from "../store/teamStore";
import type { Project, ProjectAccess } from "../store/projectStore";
import type { QRCode as QRCodeType } from "../store/qrStore";

function QRMini({ qr, size = 120 }: { qr: QRCodeType; size?: number }) {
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

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [access, setAccess] = useState<ProjectAccess>(null);
  const [codes, setCodes] = useState<QRCodeType[]>([]);
  const [adding, setAdding] = useState(false);
  const [moveTarget, setMoveTarget] = useState<string | null>(null);

  const refresh = () => setCodes(getQRCodes());

  useEffect(() => {
    if (!id) return;
    const p = getProject(id);
    if (!p) { navigate("/dashboard"); return; }
    const acc = getProjectAccess(p, getCurrentUser());
    if (!acc) { navigate("/dashboard"); return; } // no access to this project
    setProject(p);
    setAccess(acc);
    refresh();
  }, [id, navigate]);

  if (!project) return null;

  const isOwner = access === "owner";
  const canEdit = access === "owner" || access === "edit";
  const ownerName = getMembers().find((m) => m.id === project.ownerId)?.name ?? "the owner";

  const inProject = codes.filter((c) => c.projectId === project.id);
  const totalScans = inProject.reduce((s, c) => s + c.scanCount, 0);

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar />
      <main className="ml-[235px] flex-1 overflow-y-auto">
        {/* Top bar */}
        <div className="sticky top-0 bg-white border-b border-[#edf1f9] h-[68px] flex items-center justify-between px-10 z-10">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/dashboard")} className="text-[#45546c] hover:text-[#1e1e1e]">
              <svg viewBox="0 0 16 16" fill="none" className="w-5 h-5">
                <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${project.accent}1f`, color: project.accent }}>
              <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
                <path d="M2.5 6C2.5 5 3.2 4.3 4 4.3h3.8L9.5 6h6.5c.8 0 1.5.7 1.5 1.5V14c0 .8-.7 1.5-1.5 1.5h-12C3.2 15.5 2.5 14.8 2.5 14V6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-aileron text-[18px] text-[#1e1e1e] leading-none">{project.name}</h1>
                {!isOwner && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      canEdit ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#f1f5f9] text-[#475569]"
                    }`}
                  >
                    Shared · {canEdit ? "Can edit" : "View only"}
                  </span>
                )}
              </div>
              <p className="text-[12px] text-[#45546c] mt-1">
                {inProject.length} QR {inProject.length === 1 ? "code" : "codes"} · {totalScans} scans
                {!isOwner && ` · Shared by ${ownerName}`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {canEdit && (
              <button
                onClick={() => setAdding(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium rounded-lg transition-colors"
              >
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                  <path d="M8 3v10M3 8h10" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                Add QR codes
              </button>
            )}
            {/* Only the owner can delete the project itself. */}
            {isOwner && (
              <button
                onClick={() => {
                  if (window.confirm(`Delete "${project.name}"? Its QR codes move back to All.`)) {
                    deleteProject(project.id);
                    navigate("/dashboard");
                  }
                }}
                className="px-3 py-2.5 text-[14px] font-medium text-[#ef4444] rounded-lg hover:bg-[#fef2f2] transition-colors"
              >
                Delete
              </button>
            )}
          </div>
        </div>

        <div className="px-10 py-8">
          {inProject.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-24">
              <div className="w-16 h-16 rounded-2xl bg-[#f0faff] flex items-center justify-center mb-5 text-[#009de2]">
                <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </div>
              <h2 className="font-aileron text-[18px] text-[#1e1e1e] mb-1">No QR codes here yet</h2>
              <p className="text-[14px] text-[#45546c] mb-5 max-w-[360px]">
                {canEdit
                  ? "Add existing QR codes to this project to keep them organized."
                  : "This project doesn't have any QR codes yet."}
              </p>
              {canEdit && (
                <button
                  onClick={() => setAdding(true)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium rounded-lg transition-colors"
                >
                  <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                    <path d="M8 3v10M3 8h10" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  Add QR codes
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))" }}>
              {inProject.map((qr) => (
                <QRProjectCard
                  key={qr.id}
                  qr={qr}
                  canEdit={canEdit}
                  onOpen={() => navigate(`/qr/${qr.id}`)}
                  onMove={() => setMoveTarget(qr.id)}
                  onRemove={() => {
                    moveQRsToProject([qr.id], null);
                    refresh();
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {adding && (
        <AddQRsModal
          projectId={project.id}
          onClose={() => {
            setAdding(false);
            refresh();
          }}
        />
      )}

      {moveTarget && (
        <MoveToProjectModal
          qrIds={[moveTarget]}
          currentProjectId={project.id}
          onClose={() => setMoveTarget(null)}
          onMoved={refresh}
        />
      )}
    </div>
  );
}

/* ── QR card inside a project ─────────────────────────────────── */
function QRProjectCard({
  qr,
  canEdit,
  onOpen,
  onMove,
  onRemove,
}: {
  qr: QRCodeType;
  canEdit: boolean;
  onOpen: () => void;
  onMove: () => void;
  onRemove: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menuOpen]);

  return (
    <div className="relative border border-[#e7ecf4] rounded-xl p-4 flex flex-col items-center gap-3 hover:shadow-md transition-shadow">
      {/* Management actions are hidden for view-only (read-only) access. */}
      {canEdit && (
        <div className="absolute top-2 right-2 z-10" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="w-7 h-7 flex items-center justify-center rounded-full text-[#45546c] hover:bg-[#f5f9ff]"
          >
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <circle cx="8" cy="3" r="1.2" fill="currentColor" />
              <circle cx="8" cy="8" r="1.2" fill="currentColor" />
              <circle cx="8" cy="13" r="1.2" fill="currentColor" />
            </svg>
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-1 w-44 bg-white rounded-xl border border-[#edf1f9] shadow-lg py-1.5">
              <button onClick={() => { setMenuOpen(false); onOpen(); }} className="w-full text-left px-4 py-2 text-[14px] text-[#1e1e1e] hover:bg-[#f5f9ff]">
                Open
              </button>
              <button onClick={() => { setMenuOpen(false); onMove(); }} className="w-full text-left px-4 py-2 text-[14px] text-[#1e1e1e] hover:bg-[#f5f9ff]">
                Move to…
              </button>
              <button onClick={() => { setMenuOpen(false); onRemove(); }} className="w-full text-left px-4 py-2 text-[14px] text-[#ef4444] hover:bg-[#fef2f2]">
                Remove from project
              </button>
            </div>
          )}
        </div>
      )}

      <button onClick={onOpen} className="flex flex-col items-center gap-3 w-full">
        <div className="rounded-lg overflow-hidden border border-[#edf1f9] p-2" style={{ backgroundColor: qr.design.bgColor }}>
          <QRMini qr={qr} size={120} />
        </div>
        <div className="text-center w-full">
          <p className="text-[14px] font-medium text-[#1e1e1e] truncate">{qr.name}</p>
          <p className="text-[12px] text-[#45546c] mt-0.5">{qr.type} · {qr.scanCount} scans</p>
        </div>
      </button>
    </div>
  );
}

/* ── Add QR codes modal (bulk) ────────────────────────────────── */
function AddQRsModal({ projectId, onClose }: { projectId: string; onClose: () => void }) {
  const all = getQRCodes();
  const candidates = all.filter((c) => c.projectId !== projectId);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");

  const filtered = candidates.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.type.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (id: string) =>
    setSelected((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const handleAdd = () => {
    if (selected.size === 0) return;
    moveQRsToProject([...selected], projectId);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-[520px] max-h-[82vh] flex flex-col shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#edf1f9]">
          <h2 className="text-[16px] font-semibold text-[#1e1e1e]">Add QR codes to project</h2>
          <button onClick={onClose} className="text-[#94a3b8] hover:text-[#1e1e1e]">
            <svg viewBox="0 0 16 16" fill="none" className="w-5 h-5">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="px-5 pt-4">
          <div className="flex items-center gap-2 bg-[#f8fafc] border border-[#edf1f9] rounded-lg px-3 py-2.5">
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#45546c] shrink-0">
              <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.3" />
              <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search QR codes..."
              className="bg-transparent text-[14px] outline-none flex-1 placeholder-[#94a3b8]"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-3">
          {filtered.length === 0 ? (
            <p className="text-center text-[14px] text-[#45546c] py-12">
              {candidates.length === 0 ? "All your QR codes are already here." : "No matching QR codes."}
            </p>
          ) : (
            <div className="flex flex-col gap-1">
              {filtered.map((qr) => {
                const checked = selected.has(qr.id);
                return (
                  <button
                    key={qr.id}
                    onClick={() => toggle(qr.id)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                      checked ? "bg-[#f0faff]" : "hover:bg-[#f5f9ff]"
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        checked ? "bg-[#009de2] border-[#009de2]" : "border-[#cbd5e1]"
                      }`}
                    >
                      {checked && (
                        <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 text-white">
                          <path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </span>
                    <div className="w-9 h-9 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: qr.design.bgColor, border: "1px solid #edf1f9" }}>
                      <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: qr.design.fgColor }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] text-[#1e1e1e] truncate">{qr.name}</p>
                      <p className="text-[12px] text-[#45546c]">
                        {qr.type}
                        {qr.projectId ? " · in another project" : ""}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between px-5 py-4 border-t border-[#edf1f9]">
          <span className="text-[13px] text-[#45546c]">{selected.size} selected</span>
          <div className="flex gap-2">
            <button onClick={onClose} className="px-4 py-2 text-[14px] font-medium text-[#45546c] rounded-lg hover:bg-[#f5f9ff] transition-colors">
              Cancel
            </button>
            <button
              onClick={handleAdd}
              disabled={selected.size === 0}
              className="px-4 py-2 text-[14px] font-medium text-white bg-[#009de2] hover:bg-[#0088c7] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              Add {selected.size > 0 ? selected.size : ""}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
