import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { getProjects, addProject, renameProject, deleteProject } from "../store/projectStore";
import type { Project } from "../store/projectStore";
import { getQRCodes } from "../store/qrStore";

export default function ProjectsPage() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>(getProjects());
  const [search, setSearch] = useState("");
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");

  const codes = getQRCodes();
  const countFor = (id: string) => codes.filter((c) => c.projectId === id).length;
  const scansFor = (id: string) =>
    codes.filter((c) => c.projectId === id).reduce((sum, c) => sum + c.scanCount, 0);

  const refresh = () => setProjects(getProjects());

  const handleCreate = () => {
    const name = newName.trim();
    if (!name) return;
    addProject(name);
    setNewName("");
    setCreating(false);
    refresh();
  };

  const filtered = projects.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
  const unfiledCount = codes.filter((c) => !c.projectId).length;

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar />
      <main className="ml-[235px] flex-1 overflow-y-auto">
        {/* Top bar */}
        <div className="sticky top-0 bg-white border-b border-[#edf1f9] h-[68px] flex items-center justify-between px-10 z-10">
          <h1 className="font-aileron text-[20px] text-[#1e1e1e]">Projects</h1>
          <button
            onClick={() => setCreating(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium rounded-lg transition-colors"
          >
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <path d="M8 3v10M3 8h10" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            New project
          </button>
        </div>

        <div className="px-10 py-8 max-w-[1000px]">
          {/* Search */}
          <div className="flex items-center gap-2 bg-[#f8fafc] border border-[#edf1f9] rounded-lg px-3 py-2.5 mb-8 max-w-[320px]">
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#45546c] shrink-0">
              <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.3" />
              <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="bg-transparent text-[14px] text-[#3f3f3f] outline-none flex-1 placeholder-[#94a3b8]"
            />
          </div>

          {projects.length === 0 ? (
            <EmptyState onCreate={() => setCreating(true)} />
          ) : (
            <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
              {/* Unfiled pseudo-folder */}
              <FolderCard
                name="All QR codes"
                count={unfiledCount}
                scans={codes.filter((c) => !c.projectId).reduce((s, c) => s + c.scanCount, 0)}
                accent="#94a3b8"
                onOpen={() => navigate("/dashboard")}
                muted
              />
              {filtered.map((p) => (
                <FolderCard
                  key={p.id}
                  name={p.name}
                  count={countFor(p.id)}
                  scans={scansFor(p.id)}
                  accent={p.accent}
                  onOpen={() => navigate(`/projects/${p.id}`)}
                  onRename={(name) => {
                    renameProject(p.id, name);
                    refresh();
                  }}
                  onDelete={() => {
                    if (window.confirm(`Delete "${p.name}"? Its QR codes move back to All.`)) {
                      deleteProject(p.id);
                      refresh();
                    }
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {creating && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={() => setCreating(false)}>
          <div className="bg-white rounded-2xl w-[400px] p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-[16px] font-semibold text-[#1e1e1e] mb-4">New project</h2>
            <input
              autoFocus
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCreate();
                if (e.key === "Escape") setCreating(false);
              }}
              placeholder="e.g. Marketing Campaign"
              className="w-full border border-[#e2e8f0] focus:border-[#009de2] rounded-lg px-4 py-3 text-[15px] outline-none"
            />
            <div className="flex justify-end gap-2 mt-5">
              <button
                onClick={() => setCreating(false)}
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
      )}
    </div>
  );
}

/* ── Folder card ──────────────────────────────────────────────── */
function FolderCard({
  name,
  count,
  scans,
  accent,
  onOpen,
  onRename,
  onDelete,
  muted,
}: {
  name: string;
  count: number;
  scans: number;
  accent: string;
  onOpen: () => void;
  onRename?: (name: string) => void;
  onDelete?: () => void;
  muted?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [value, setValue] = useState(name);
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
    <div className="group relative">
      <button onClick={onOpen} className="block w-full text-left">
        <div className="relative transition-transform group-hover:-translate-y-1">
          {/* Folder tab */}
          <div
            className="absolute -top-2 left-4 w-20 h-4 rounded-t-lg"
            style={{ backgroundColor: muted ? "#e2e8f1" : `${accent}33` }}
          />
          {/* Folder face */}
          <div
            className="relative rounded-2xl rounded-tl-md border border-[#e7ecf4] p-5 min-h-[148px] flex flex-col justify-end shadow-sm group-hover:shadow-md transition-shadow"
            style={{ background: muted ? "#f3f6fb" : `linear-gradient(160deg, ${accent}14, #ffffff 70%)` }}
          >
            <span
              className="absolute top-4 left-5 w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: muted ? "#e2e8f1" : `${accent}1f`, color: muted ? "#94a3b8" : accent }}
            >
              <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
                <path d="M2.5 6C2.5 5 3.2 4.3 4 4.3h3.8L9.5 6h6.5c.8 0 1.5.7 1.5 1.5V14c0 .8-.7 1.5-1.5 1.5h-12C3.2 15.5 2.5 14.8 2.5 14V6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </span>

            {renaming ? (
              <input
                autoFocus
                value={value}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  e.stopPropagation();
                  if (e.key === "Enter") {
                    onRename?.(value);
                    setRenaming(false);
                  }
                  if (e.key === "Escape") setRenaming(false);
                }}
                onBlur={() => {
                  onRename?.(value);
                  setRenaming(false);
                }}
                className="text-[16px] font-semibold text-[#1e1e1e] bg-white border border-[#009de2] rounded px-1.5 py-0.5 outline-none mb-1"
              />
            ) : (
              <p className="text-[16px] font-semibold text-[#1e1e1e] truncate">{name}</p>
            )}
            <p className="text-[13px] text-[#45546c]">{count} QR {count === 1 ? "code" : "codes"}</p>
            <p className="text-[12px] text-[#94a3b8] mt-1.5">{scans} total scans</p>
          </div>
        </div>
      </button>

      {/* Folder menu */}
      {(onRename || onDelete) && (
        <div className="absolute top-3 right-3 z-10" ref={menuRef}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((o) => !o);
            }}
            className="w-7 h-7 flex items-center justify-center rounded-full text-[#45546c] hover:bg-white/80 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <circle cx="8" cy="3" r="1.2" fill="currentColor" />
              <circle cx="8" cy="8" r="1.2" fill="currentColor" />
              <circle cx="8" cy="13" r="1.2" fill="currentColor" />
            </svg>
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-1 w-40 bg-white rounded-xl border border-[#edf1f9] shadow-lg py-1.5">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  setValue(name);
                  setRenaming(true);
                }}
                className="w-full text-left px-4 py-2 text-[14px] text-[#1e1e1e] hover:bg-[#f5f9ff]"
              >
                Rename
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onDelete?.();
                }}
                className="w-full text-left px-4 py-2 text-[14px] text-[#ef4444] hover:bg-[#fef2f2]"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24">
      <div className="w-16 h-16 rounded-2xl bg-[#f0faff] flex items-center justify-center mb-5 text-[#009de2]">
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
          <path d="M3 7C3 6 3.8 5.3 4.7 5.3H9l2 2h8c1 0 1.7.8 1.7 1.7V17c0 1-.8 1.7-1.7 1.7H4.7C3.8 18.7 3 17.9 3 17V7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
      <h2 className="font-aileron text-[18px] text-[#1e1e1e] mb-1">No projects yet</h2>
      <p className="text-[14px] text-[#45546c] mb-5 max-w-[360px]">
        Group your QR codes into folders to keep campaigns, clients, and teams organized.
      </p>
      <button
        onClick={onCreate}
        className="flex items-center gap-2 px-5 py-2.5 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium rounded-lg transition-colors"
      >
        <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
          <path d="M8 3v10M3 8h10" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        Create your first project
      </button>
    </div>
  );
}
