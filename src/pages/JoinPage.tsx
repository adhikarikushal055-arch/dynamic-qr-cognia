import { useState, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getInvite,
  acceptInvite,
  OWNER,
  ROLE_LABEL,
  ROLE_DESC,
} from "../store/teamStore";

function QRLogo() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <rect width="40" height="40" rx="10" fill="#009de2" />
      <rect x="8" y="8" width="10" height="10" rx="2" fill="white" />
      <rect x="10" y="10" width="6" height="6" rx="1" fill="#009de2" />
      <rect x="22" y="8" width="10" height="10" rx="2" fill="white" />
      <rect x="24" y="10" width="6" height="6" rx="1" fill="#009de2" />
      <rect x="8" y="22" width="10" height="10" rx="2" fill="white" />
      <rect x="10" y="24" width="6" height="6" rx="1" fill="#009de2" />
      <rect x="22" y="22" width="4" height="4" rx="1" fill="white" />
      <rect x="28" y="22" width="4" height="4" rx="1" fill="white" />
      <rect x="22" y="28" width="4" height="4" rx="1" fill="white" />
      <rect x="28" y="28" width="4" height="4" rx="1" fill="white" />
    </svg>
  );
}

export default function JoinPage() {
  const { token = "" } = useParams();
  const navigate = useNavigate();
  const invite = useMemo(() => getInvite(token), [token]);

  const [name, setName] = useState("");
  const [done, setDone] = useState(false);

  const handleAccept = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const member = acceptInvite(token, name);
    if (member) setDone(true);
  };

  const Shell = ({ children }: { children: React.ReactNode }) => (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-6 py-12" style={{ fontFamily: "DM Sans, sans-serif" }}>
      <div className="w-full max-w-[440px]">
        <div className="flex items-center justify-center gap-3 mb-8">
          <QRLogo />
          <span className="text-[#1e1e1e] text-[20px] font-bold">DynamicQR</span>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-[#edf1f9] p-8">{children}</div>
      </div>
    </div>
  );

  // Invalid / expired / already-used invite
  if (!invite || invite.status !== "pending") {
    return (
      <Shell>
        <div className="flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#fef2f2] flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-[#ef4444]">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
              <path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className="text-[20px] font-bold text-[#1e1e1e]">Invite not found</h1>
          <p className="text-[14px] text-[#45546c]">
            This invitation link is invalid, was revoked, or has already been used.
          </p>
          <button
            onClick={() => navigate("/")}
            className="mt-2 h-11 px-5 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-semibold rounded-xl transition-colors"
          >
            Go to sign in
          </button>
        </div>
      </Shell>
    );
  }

  // Accepted
  if (done) {
    return (
      <Shell>
        <div className="flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#dcfce7] flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-[#15803d]">
              <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 className="text-[20px] font-bold text-[#1e1e1e]">You're in! 🎉</h1>
          <p className="text-[14px] text-[#45546c]">
            You've joined <strong className="text-[#1e1e1e]">{OWNER.name}'s</strong> workspace as an{" "}
            <strong className="text-[#1e1e1e]">{ROLE_LABEL[invite.role]}</strong>.
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="mt-2 h-11 px-5 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-semibold rounded-xl transition-colors"
          >
            Go to dashboard
          </button>
        </div>
      </Shell>
    );
  }

  // Accept form
  return (
    <Shell>
      <div className="mb-6 text-center">
        <h1 className="text-[22px] font-bold text-[#1e1e1e] mb-1">Join the team</h1>
        <p className="text-[14px] text-[#45546c]">
          <strong className="text-[#1e1e1e]">{invite.invitedBy}</strong> invited{" "}
          <strong className="text-[#1e1e1e]">{invite.email}</strong> to collaborate.
        </p>
      </div>

      {/* Role summary */}
      <div className="rounded-xl bg-[#f0faff] border border-[#cce8f6] p-4 mb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#dcfce7] text-[#15803d]">
            {ROLE_LABEL[invite.role]}
          </span>
          <span className="text-[13px] font-medium text-[#1e1e1e]">Your role</span>
        </div>
        <p className="text-[13px] text-[#45546c] mt-1.5">{ROLE_DESC[invite.role]}</p>
      </div>

      <form onSubmit={handleAccept} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#45546c]">Your name</label>
          <input
            autoFocus
            type="text"
            placeholder="e.g. Alex Carter"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 px-4 rounded-xl border border-[#edf1f9] bg-[#f8fafc] text-[14px] text-[#1e1e1e] outline-none focus:border-[#009de2] focus:bg-white transition-colors placeholder-[#45546c]/40"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#45546c]">Email</label>
          <input
            type="email"
            value={invite.email}
            disabled
            className="h-11 px-4 rounded-xl border border-[#edf1f9] bg-[#f1f5f9] text-[14px] text-[#45546c] outline-none cursor-not-allowed"
          />
        </div>
        <button
          type="submit"
          disabled={!name.trim()}
          className="w-full h-11 bg-[#009de2] hover:bg-[#0088c7] disabled:bg-[#9bd6f2] disabled:cursor-not-allowed text-white text-[14px] font-semibold rounded-xl transition-colors mt-1"
        >
          Accept &amp; join as {ROLE_LABEL[invite.role]}
        </button>
      </form>
    </Shell>
  );
}
