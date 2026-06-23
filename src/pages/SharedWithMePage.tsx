import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { getSharedProjects, type Project } from "../store/projectStore";
import { getCurrentUser } from "../store/sessionStore";
import { getMembers } from "../store/teamStore";
import { getQRCodes } from "../store/qrStore";

/* ── Shared project card ─────────────────────────────────────── */
function SharedProjectCard({
  project,
  ownerName,
  permission,
  count,
  onOpen,
}: {
  project: Project;
  ownerName: string;
  permission: "view" | "edit";
  count: number;
  onOpen: () => void;
}) {
  return (
    <button
      onClick={onOpen}
      className="group text-left rounded-2xl border border-[#e7ecf4] bg-white p-5 hover:shadow-md transition-all flex flex-col"
    >
      <div className="flex items-start justify-between">
        <span
          className="w-11 h-11 rounded-lg flex items-center justify-center mb-4"
          style={{ backgroundColor: `${project.accent}1f`, color: project.accent }}
        >
          <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
            <path d="M2.5 6C2.5 5 3.2 4.3 4 4.3h3.8L9.5 6h6.5c.8 0 1.5.7 1.5 1.5V14c0 .8-.7 1.5-1.5 1.5h-12C3.2 15.5 2.5 14.8 2.5 14V6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </span>
        <span
          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
            permission === "edit" ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#f1f5f9] text-[#475569]"
          }`}
        >
          {permission === "edit" ? "Edit" : "View"}
        </span>
      </div>
      <p className="text-[16px] font-semibold text-[#1e1e1e] truncate">{project.name}</p>
      <p className="text-[13px] text-[#45546c] mt-1">
        {count} QR {count === 1 ? "code" : "codes"}
      </p>
      <p className="text-[12px] text-[#94a3b8] mt-3 truncate">Shared by {ownerName}</p>
    </button>
  );
}

/* ── Page ────────────────────────────────────────────────────── */
export default function SharedWithMePage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [projects, setProjects] = useState<Project[]>([]);
  const [codes, setCodes] = useState(getQRCodes());

  useEffect(() => {
    setProjects(getSharedProjects(user.email));
    setCodes(getQRCodes());
  }, [user.email]);

  const countFor = (id: string) => codes.filter((c) => c.projectId === id).length;
  const ownerNameFor = (id: string) => getMembers().find((m) => m.id === id)?.name ?? "Someone";
  const permissionFor = (p: Project): "view" | "edit" =>
    p.sharedWith.find((s) => s.email.toLowerCase() === user.email.toLowerCase())?.permission ?? "view";

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      <Sidebar />
      <main className="ml-[235px] flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-[#edf1f9] h-[68px] flex items-center px-10 shrink-0">
          <h1
            className="text-[20px] font-semibold text-[#1e1e1e]"
            style={{ fontFamily: "Aileron, DM Sans, sans-serif" }}
          >
            Shared with me
          </h1>
        </div>

        <div className="flex-1 overflow-y-auto px-10 py-8">
          {projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-24">
              <div className="w-16 h-16 rounded-2xl bg-[#f0faff] flex items-center justify-center mb-5 text-[#009de2]">
                <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
                  <circle cx="7" cy="9" r="3" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="17" cy="5" r="2.4" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="17" cy="17" r="2.4" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M9.5 7.8l5-1.8M9.5 10.4l5 4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
              <h2 className="font-aileron text-[18px] text-[#1e1e1e] mb-1">Nothing shared with you yet</h2>
              <p className="text-[14px] text-[#45546c] max-w-[360px]">
                When someone shares a project with you, it will show up here.
              </p>
            </div>
          ) : (
            <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
              {projects.map((p) => (
                <SharedProjectCard
                  key={p.id}
                  project={p}
                  ownerName={ownerNameFor(p.ownerId)}
                  permission={permissionFor(p)}
                  count={countFor(p.id)}
                  onOpen={() => navigate(`/projects/${p.id}`)}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
