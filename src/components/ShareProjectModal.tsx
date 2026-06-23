import { useState } from "react";
import {
  getProject,
  shareProject,
  updateShare,
  revokeShare,
  type Project,
  type SharePermission,
} from "../store/projectStore";
import { getMembers } from "../store/teamStore";
import { getCurrentUser } from "../store/sessionStore";

/**
 * Owner-side modal to share a project by email at a "view" or "edit" level,
 * and manage the people it's already shared with.
 */
export default function ShareProjectModal({
  project,
  onClose,
  onChanged,
}: {
  project: Project;
  onClose: () => void;
  onChanged: () => void;
}) {
  // Re-read from the store so the shared list reflects every change live.
  const [current, setCurrent] = useState<Project>(project);
  const [email, setEmail] = useState("");
  const [permission, setPermission] = useState<SharePermission>("view");
  const [error, setError] = useState("");

  const members = getMembers();
  const nameFor = (e: string) =>
    members.find((m) => m.email.toLowerCase() === e.toLowerCase())?.name ?? e.split("@")[0];

  const reload = () => {
    const fresh = getProject(project.id);
    if (fresh) setCurrent(fresh);
    onChanged();
  };

  const handleShare = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Enter a valid email address");
      return;
    }
    if (value.toLowerCase() === getCurrentUser().email.toLowerCase()) {
      setError("You already own this project");
      return;
    }
    setError("");
    shareProject(project.id, value, permission);
    setEmail("");
    setPermission("view");
    reload();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-[480px] max-h-[82vh] flex flex-col shadow-xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#edf1f9]">
          <div className="min-w-0">
            <h2 className="text-[16px] font-semibold text-[#1e1e1e] truncate">Share "{current.name}"</h2>
            <p className="text-[12px] text-[#45546c] mt-0.5">Invite people to this project only</p>
          </div>
          <button onClick={onClose} className="text-[#94a3b8] hover:text-[#1e1e1e] shrink-0">
            <svg viewBox="0 0 16 16" fill="none" className="w-5 h-5">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Invite form */}
        <div className="px-5 pt-4">
          <form onSubmit={handleShare} className="flex gap-2 items-stretch">
            <input
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              className="flex-1 h-10 px-3 rounded-lg border border-[#edf1f9] bg-[#f8fafc] text-[14px] text-[#1e1e1e] outline-none focus:border-[#009de2] focus:bg-white transition-colors placeholder-[#94a3b8]"
            />
            <select
              value={permission}
              onChange={(e) => setPermission(e.target.value as SharePermission)}
              className="h-10 rounded-lg border border-[#edf1f9] bg-white text-[13px] text-[#1e1e1e] px-2 outline-none focus:border-[#009de2] cursor-pointer"
            >
              <option value="view">Can view</option>
              <option value="edit">Can edit</option>
            </select>
            <button
              type="submit"
              className="h-10 px-4 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium rounded-lg transition-colors shrink-0"
            >
              Send invite
            </button>
          </form>
          {error && <p className="text-[13px] text-[#ef4444] mt-2">{error}</p>}
          <p className="text-[12px] text-[#45546c] mt-2">
            People you invite see only this project under <strong>Shared with me</strong> after they sign in.
          </p>
        </div>

        {/* Shared list */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#45546c] mb-2">
            People with access
          </h3>
          {current.sharedWith.length === 0 ? (
            <p className="text-[13px] text-[#45546c] py-4 text-center">Not shared with anyone yet.</p>
          ) : (
            <div className="flex flex-col gap-1">
              {current.sharedWith.map((s) => (
                <div key={s.email} className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-[#f8fafc]">
                  <div className="w-9 h-9 rounded-full bg-[#f0faff] text-[#009de2] flex items-center justify-center text-[13px] font-semibold shrink-0 uppercase">
                    {nameFor(s.email).slice(0, 2)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-medium text-[#1e1e1e] truncate">{nameFor(s.email)}</p>
                    <p className="text-[12px] text-[#45546c] truncate">{s.email}</p>
                  </div>
                  <select
                    value={s.permission}
                    onChange={(e) => {
                      updateShare(project.id, s.email, e.target.value as SharePermission);
                      reload();
                    }}
                    className="h-8 rounded-lg border border-[#edf1f9] bg-white text-[13px] text-[#1e1e1e] px-2 outline-none focus:border-[#009de2] cursor-pointer shrink-0"
                  >
                    <option value="view">Can view</option>
                    <option value="edit">Can edit</option>
                  </select>
                  <button
                    onClick={() => {
                      revokeShare(project.id, s.email);
                      reload();
                    }}
                    title="Revoke access"
                    className="h-8 px-3 rounded-lg text-[13px] font-medium text-[#ef4444] hover:bg-[#fef2f2] transition-colors shrink-0"
                  >
                    Revoke
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
