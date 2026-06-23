import { useState, useEffect, useRef } from "react";
import Sidebar from "../components/Sidebar";
import {
  getMembers,
  getInvites,
  createInvite,
  resendInvite,
  revokeInvite,
  removeMember,
  updateMemberRole,
  inviteLink,
  ROLE_LABEL,
  ROLE_DESC,
  type TeamRole,
  type TeamMember,
  type TeamInvite,
} from "../store/teamStore";

const ROLE_OPTIONS: TeamRole[] = ["editor", "viewer", "admin"];

/* ── Role badge ──────────────────────────────────────────────── */
function RoleBadge({ role }: { role: TeamMember["role"] }) {
  const styles: Record<string, string> = {
    owner: "bg-[#fef3c7] text-[#92400e]",
    admin: "bg-[#ede9fe] text-[#6d28d9]",
    editor: "bg-[#dcfce7] text-[#15803d]",
    viewer: "bg-[#f1f5f9] text-[#475569]",
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${styles[role]}`}>
      {ROLE_LABEL[role]}
    </span>
  );
}

/* ── Avatar ──────────────────────────────────────────────────── */
function Avatar({ name, color }: { name: string; color: string }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-semibold text-white shrink-0"
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────── */
export default function InvitePage() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [invites, setInvites] = useState<TeamInvite[]>([]);

  const [email, setEmail] = useState("");
  const [role, setRole] = useState<TeamRole>("editor");
  const [roleOpen, setRoleOpen] = useState(false);
  const [error, setError] = useState("");
  const [lastLink, setLastLink] = useState<{ token: string; email: string } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const roleRef = useRef<HTMLDivElement>(null);

  const refresh = () => {
    setMembers(getMembers());
    setInvites(getInvites());
  };
  useEffect(refresh, []);

  // close role dropdown on outside click
  useEffect(() => {
    if (!roleOpen) return;
    const onDown = (e: MouseEvent) => {
      if (roleRef.current && !roleRef.current.contains(e.target as Node)) setRoleOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [roleOpen]);

  const copy = (token: string) => {
    navigator.clipboard.writeText(inviteLink(token));
    setCopied(token);
    setTimeout(() => setCopied((c) => (c === token ? null : c)), 1800);
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Enter a valid email address");
      return;
    }
    if (members.some((m) => m.email.toLowerCase() === value.toLowerCase())) {
      setError("That person is already on your team");
      return;
    }
    setError("");
    const invite = createInvite(value, role);
    setLastLink({ token: invite.token, email: invite.email });
    setEmail("");
    refresh();
  };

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
            Invite your team
          </h1>
        </div>

        <div className="flex-1 overflow-y-auto px-10 py-8">
          <div className="max-w-[760px] mx-auto flex flex-col gap-6">
            {/* Intro */}
            <div>
              <h2 className="text-[18px] font-semibold text-[#1e1e1e]">Collaborate on your QR codes</h2>
              <p className="text-[14px] text-[#45546c] mt-1">
                Invite teammates by email and choose what they can do. Editors can create and manage
                QR codes and analytics alongside you.
              </p>
            </div>

            {/* Invite form card */}
            <div className="bg-white rounded-2xl border border-[#edf1f9] shadow-sm p-6">
              <form onSubmit={handleInvite} className="flex flex-col sm:flex-row gap-3 items-start">
                {/* Email */}
                <div className="flex-1 w-full">
                  <input
                    type="email"
                    placeholder="teammate@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    className="w-full h-11 px-4 rounded-xl border border-[#edf1f9] bg-[#f8fafc] text-[14px] text-[#1e1e1e] outline-none focus:border-[#009de2] focus:bg-white transition-colors placeholder-[#45546c]/40"
                  />
                </div>

                {/* Role select */}
                <div className="relative w-full sm:w-[150px]" ref={roleRef}>
                  <button
                    type="button"
                    onClick={() => setRoleOpen((o) => !o)}
                    className="w-full h-11 px-4 rounded-xl border border-[#edf1f9] bg-[#f8fafc] text-[14px] text-[#1e1e1e] flex items-center justify-between hover:border-[#009de2] transition-colors"
                  >
                    {ROLE_LABEL[role]}
                    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#45546c]">
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {roleOpen && (
                    <div className="absolute right-0 mt-1 w-[260px] bg-white rounded-xl border border-[#edf1f9] shadow-lg py-1.5 z-20">
                      {ROLE_OPTIONS.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => {
                            setRole(r);
                            setRoleOpen(false);
                          }}
                          className="w-full text-left px-4 py-2.5 hover:bg-[#f5f9ff] transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[14px] font-medium text-[#1e1e1e]">{ROLE_LABEL[r]}</span>
                            {role === r && (
                              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#009de2]">
                                <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </div>
                          <p className="text-[12px] text-[#45546c] mt-0.5">{ROLE_DESC[r]}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full sm:w-auto h-11 px-5 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-semibold rounded-xl transition-colors shrink-0"
                >
                  Send invite
                </button>
              </form>

              {error && <p className="text-[13px] text-[#ef4444] mt-2.5">{error}</p>}

              {/* Success — shareable link */}
              {lastLink && (
                <div className="mt-4 rounded-xl bg-[#f0faff] border border-[#cce8f6] p-4">
                  <p className="text-[13px] text-[#1e1e1e] font-medium">
                    Invite ready for <span className="text-[#009de2]">{lastLink.email}</span>
                  </p>
                  <p className="text-[12px] text-[#45546c] mt-0.5 mb-3">
                    Share this link so they can join your team. (No email is sent in this demo.)
                  </p>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 text-[12px] text-[#009de2] bg-white border border-[#cce8f6] rounded-lg px-3 py-2 truncate">
                      {inviteLink(lastLink.token)}
                    </code>
                    <button
                      onClick={() => copy(lastLink.token)}
                      className="h-9 px-3 rounded-lg bg-[#009de2] hover:bg-[#0088c7] text-white text-[13px] font-medium transition-colors shrink-0"
                    >
                      {copied === lastLink.token ? "Copied!" : "Copy link"}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Pending invites */}
            {invites.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#edf1f9] shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-[#edf1f9] flex items-center gap-2">
                  <h3 className="text-[15px] font-semibold text-[#1e1e1e]">Pending invitations</h3>
                  <span className="bg-[#edf1f9] text-[#45546c] text-[11px] font-semibold px-2 py-0.5 rounded-full">
                    {invites.length}
                  </span>
                </div>
                <div className="divide-y divide-[#edf1f9]">
                  {invites.map((inv) => (
                    <div key={inv.token} className="px-6 py-3.5 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#f5f9ff] flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#45546c]">
                          <rect x="1.5" y="3" width="13" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
                          <path d="M2 4l6 4 6-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-medium text-[#1e1e1e] truncate">{inv.email}</p>
                        <p className="text-[12px] text-[#45546c]">Invited as {ROLE_LABEL[inv.role]} · Pending</p>
                      </div>
                      <button
                        onClick={() => copy(inv.token)}
                        title="Copy invite link"
                        className="h-8 px-3 rounded-lg text-[13px] font-medium text-[#009de2] hover:bg-[#f0faff] transition-colors"
                      >
                        {copied === inv.token ? "Copied!" : "Copy link"}
                      </button>
                      <button
                        onClick={() => {
                          resendInvite(inv.token);
                          refresh();
                        }}
                        title="Resend"
                        className="h-8 px-3 rounded-lg text-[13px] font-medium text-[#45546c] hover:bg-[#f5f9ff] transition-colors"
                      >
                        Resend
                      </button>
                      <button
                        onClick={() => {
                          revokeInvite(inv.token);
                          if (lastLink?.token === inv.token) setLastLink(null);
                          refresh();
                        }}
                        title="Revoke"
                        className="h-8 px-3 rounded-lg text-[13px] font-medium text-[#ef4444] hover:bg-[#fef2f2] transition-colors"
                      >
                        Revoke
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Members */}
            <div className="bg-white rounded-2xl border border-[#edf1f9] shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-[#edf1f9] flex items-center gap-2">
                <h3 className="text-[15px] font-semibold text-[#1e1e1e]">Team members</h3>
                <span className="bg-[#edf1f9] text-[#45546c] text-[11px] font-semibold px-2 py-0.5 rounded-full">
                  {members.length}
                </span>
              </div>
              <div className="divide-y divide-[#edf1f9]">
                {members.map((m) => (
                  <div key={m.id} className="px-6 py-3.5 flex items-center gap-3">
                    <Avatar name={m.name} color={m.avatarColor} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-[14px] font-medium text-[#1e1e1e] truncate">{m.name}</p>
                        {m.role === "owner" && <span className="text-[11px] text-[#45546c]">(You)</span>}
                      </div>
                      <p className="text-[12px] text-[#45546c] truncate">{m.email}</p>
                    </div>

                    {m.role === "owner" ? (
                      <RoleBadge role={m.role} />
                    ) : (
                      <>
                        <select
                          value={m.role}
                          onChange={(e) => {
                            updateMemberRole(m.id, e.target.value as TeamRole);
                            refresh();
                          }}
                          className="h-8 rounded-lg border border-[#edf1f9] bg-white text-[13px] text-[#1e1e1e] px-2 outline-none focus:border-[#009de2] cursor-pointer"
                        >
                          {ROLE_OPTIONS.map((r) => (
                            <option key={r} value={r}>
                              {ROLE_LABEL[r]}
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={() => {
                            if (window.confirm(`Remove ${m.name} from your team?`)) {
                              removeMember(m.id);
                              refresh();
                            }
                          }}
                          title="Remove member"
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-[#45546c] hover:text-[#ef4444] hover:bg-[#fef2f2] transition-colors"
                        >
                          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                            <path d="M3 4h10M6 4V2.5h4V4M5 4l.5 9h5l.5-9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
