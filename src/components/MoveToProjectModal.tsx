import { useState } from "react";
import { getProjects, addProject } from "../store/projectStore";
import { moveQRsToProject } from "../store/qrStore";
import type { Project } from "../store/projectStore";

/**
 * Picker for assigning one or more QR codes to a project. Lets the user
 * create a project inline when none exists yet, then moves the QR(s).
 */
export default function MoveToProjectModal({
  qrIds,
  currentProjectId,
  onClose,
  onMoved,
}: {
  qrIds: string[];
  currentProjectId?: string;
  onClose: () => void;
  onMoved: () => void;
}) {
  const [projects, setProjects] = useState<Project[]>(getProjects());
  const [creating, setCreating] = useState(projects.length === 0);
  const [newName, setNewName] = useState("");

  const move = (projectId: string | null) => {
    moveQRsToProject(qrIds, projectId);
    onMoved();
    onClose();
  };

  const handleCreate = () => {
    const name = newName.trim();
    if (!name) return;
    const project = addProject(name);
    setProjects(getProjects());
    move(project.id);
  };

  const count = qrIds.length;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl w-[420px] max-h-[80vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#edf1f9]">
          <h2 className="text-[16px] font-semibold text-[#1e1e1e]">
            Move {count > 1 ? `${count} QR codes` : "QR code"} to…
          </h2>
          <button onClick={onClose} className="text-[#94a3b8] hover:text-[#1e1e1e]">
            <svg viewBox="0 0 16 16" fill="none" className="w-5 h-5">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="p-4 flex flex-col gap-1">
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => move(p.id)}
              disabled={p.id === currentProjectId}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                p.id === currentProjectId
                  ? "bg-[#f5f9ff] cursor-default"
                  : "hover:bg-[#f5f9ff]"
              }`}
            >
              <span className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${p.accent}1a` }}>
                <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px]" style={{ color: p.accent }}>
                  <path d="M2 5.5C2 4.67 2.67 4 3.5 4H7l1.5 1.5h6c.83 0 1.5.67 1.5 1.5v6c0 .83-.67 1.5-1.5 1.5h-11C2.67 14.5 2 13.83 2 13V5.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-[14px] text-[#1e1e1e] flex-1 truncate">{p.name}</span>
              {p.id === currentProjectId && (
                <span className="text-[12px] text-[#45546c]">Current</span>
              )}
            </button>
          ))}

          {currentProjectId && (
            <button
              onClick={() => move(null)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-[#f5f9ff] transition-colors"
            >
              <span className="w-8 h-8 rounded-lg bg-[#f1f3f6] flex items-center justify-center shrink-0 text-[#45546c]">
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                  <path d="M4 8h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
              <span className="text-[14px] text-[#45546c] flex-1">Remove from project</span>
            </button>
          )}

          {/* Create new */}
          {creating ? (
            <div className="flex items-center gap-2 px-3 py-2.5">
              <input
                autoFocus
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleCreate();
                  if (e.key === "Escape") setCreating(false);
                }}
                placeholder="New project name"
                className="flex-1 border border-[#009de2] rounded-lg px-3 py-2 text-[14px] outline-none"
              />
              <button
                onClick={handleCreate}
                className="px-3 py-2 bg-[#009de2] hover:bg-[#0088c7] text-white text-[13px] font-medium rounded-lg transition-colors shrink-0"
              >
                Create
              </button>
            </div>
          ) : (
            <button
              onClick={() => setCreating(true)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-[#009de2] hover:bg-[#f0faff] transition-colors mt-1"
            >
              <span className="w-8 h-8 rounded-lg bg-[#f0faff] flex items-center justify-center shrink-0">
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                  <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
              <span className="text-[14px] font-medium">Create new project</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
