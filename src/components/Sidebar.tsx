import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { getCurrentUser, setCurrentUser, toSessionUser, type SessionUser } from "../store/sessionStore";
import { getMembers } from "../store/teamStore";
import { getProjects, getSharedProjects } from "../store/projectStore";

const GUEST_COLORS = ["#7c3aed", "#db2777", "#ea580c", "#0d9488", "#2563eb", "#65a30d"];

/**
 * Everyone who could be "logged in" in this demo: the owner, accepted team
 * members, plus any email a project has been shared with (so you can switch
 * into a recipient's view to test project sharing).
 */
function getSwitchableUsers(): SessionUser[] {
  const members = getMembers().map(toSessionUser);
  const known = new Set(members.map((m) => m.email.toLowerCase()));
  const guests: SessionUser[] = [];
  for (const p of getProjects()) {
    for (const s of p.sharedWith) {
      const e = s.email.toLowerCase();
      if (known.has(e)) continue;
      known.add(e);
      guests.push({
        id: `guest:${e}`,
        name: s.email.split("@")[0],
        email: s.email,
        avatarColor: GUEST_COLORS[guests.length % GUEST_COLORS.length],
      });
    }
  }
  return [...members, ...guests];
}

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

const navItems = [
  {
    label: "Workspace",
    to: "/dashboard",
    icon: (
      <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px] shrink-0">
        <rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="1" y="11" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="11" width="3" height="3" rx="0.5" fill="currentColor" />
        <rect x="15" y="11" width="2" height="2" rx="0.5" fill="currentColor" />
        <rect x="11" y="15" width="2" height="2" rx="0.5" fill="currentColor" />
        <rect x="14" y="14" width="3" height="3" rx="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Analytics",
    to: "/analytics",
    icon: (
      <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px] shrink-0">
        <rect x="1" y="10" width="3" height="7" rx="1" fill="currentColor" />
        <rect x="6" y="6" width="3" height="11" rx="1" fill="currentColor" />
        <rect x="11" y="2" width="3" height="15" rx="1" fill="currentColor" />
        <rect x="16" y="8" width="2" height="9" rx="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Templates",
    to: "/templates",
    icon: (
      <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px] shrink-0">
        <rect x="2" y="2" width="14" height="3" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="2" y="7" width="6" height="9" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="7" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="13" width="6" height="3" rx="1" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Custom Domains",
    to: "/domains",
    icon: (
      <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px] shrink-0">
        <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="9" cy="9" rx="3" ry="7.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M1.5 6.5h15M1.5 11.5h15" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Plans and Payments",
    to: "/plans",
    icon: (
      <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px] shrink-0">
        <path d="M3 7h12M3 11h12M9 3v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

const bottomItems = [
  {
    label: "Invite Team",
    to: "/invite",
    icon: (
      <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px] shrink-0">
        <circle cx="7" cy="6" r="3.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M1 15c0-3.31 2.69-6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 11v6M11 14h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Settings",
    to: "/settings",
    icon: (
      <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px] shrink-0">
        <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 1v2M9 15v2M1 9h2M15 9h2M3.22 3.22l1.41 1.41M13.36 13.36l1.42 1.42M3.22 14.78l1.41-1.41M13.36 4.64l1.42-1.42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Help Center",
    to: "/help",
    icon: (
      <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px] shrink-0">
        <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 7c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2v1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="9" cy="13" r="0.75" fill="currentColor" />
      </svg>
    ),
  },
];

const sharedNavItem = {
  label: "Shared with me",
  to: "/shared",
  icon: (
    <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px] shrink-0">
      <circle cx="6" cy="7" r="2.4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="13.5" cy="4.5" r="1.8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="13.5" cy="13.5" r="1.8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 6l3.5-1.2M8 8.2l3.7 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
};

export default function Sidebar() {
  const current = getCurrentUser();
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);
  const users = getSwitchableUsers();

  // Show "Shared with me" right below Workspace, only when something is shared.
  const hasShared = getSharedProjects(current.email).length > 0;
  const items = hasShared ? [navItems[0], sharedNavItem, ...navItems.slice(1)] : navItems;

  useEffect(() => {
    if (!switcherOpen) return;
    const onDown = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) setSwitcherOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [switcherOpen]);

  const switchTo = (u: SessionUser) => {
    setCurrentUser(u);
    // Reload so every page re-reads identity-scoped data with the new user.
    window.location.reload();
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-[235px] bg-white border-r border-[#edf1f9] flex flex-col z-10">
      {/* Logo */}
      <div className="h-[68px] flex items-center px-5 border-b border-[#edf1f9] shrink-0">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 29 29" fill="none" className="w-7 h-7">
            <rect x="1" y="1" width="11" height="11" rx="2" fill="#009de2" />
            <rect x="1" y="17" width="11" height="11" rx="2" fill="#009de2" />
            <rect x="17" y="1" width="11" height="11" rx="2" fill="#009de2" />
            <rect x="17" y="17" width="5" height="5" rx="1" fill="#009de2" />
            <rect x="23" y="17" width="5" height="5" rx="1" fill="#1e1e1e" />
            <rect x="17" y="23" width="5" height="5" rx="1" fill="#1e1e1e" />
            <rect x="23" y="23" width="5" height="5" rx="1" fill="#009de2" />
          </svg>
          <span className="text-[15px] font-semibold text-[#1e1e1e] tracking-tight">QRgen</span>
        </div>
      </div>

      {/* Nav */}
      <div className="flex flex-col flex-1 justify-between p-3 overflow-hidden">
        <nav className="flex flex-col gap-[5px]">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) =>
                `flex items-center gap-1 px-2 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-[#edf1f9] text-[#1e1e1e] font-medium"
                    : "text-[#3f3f3f] hover:bg-[#f5f9ff]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={isActive ? "text-[#1e1e1e]" : "text-[#3f3f3f]"}>
                    {item.icon}
                  </span>
                  <span className="flex-1 min-w-0">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}

          <div className="my-1 border-t border-[#edf1f9]" />

          {bottomItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className="flex items-center gap-1 px-2 py-2 rounded-lg text-sm text-[#3f3f3f] hover:bg-[#f5f9ff] transition-colors"
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* User switcher */}
        <div className="relative" ref={switcherRef}>
          <div className="border-t border-[#edf1f9] mb-4" />
          <button
            onClick={() => setSwitcherOpen((o) => !o)}
            className="w-full flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-[#f5f9ff] transition-colors"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[13px] font-semibold text-white shrink-0"
              style={{ backgroundColor: current.avatarColor }}
            >
              {initials(current.name)}
            </div>
            <div className="flex flex-col gap-0.5 min-w-0 flex-1 text-left">
              <span className="text-[14px] font-medium text-[#3f3f3f] leading-none truncate">
                {current.name}
              </span>
              <span className="text-[12px] text-[#45546c] leading-none truncate">
                {current.email}
              </span>
            </div>
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#94a3b8] shrink-0">
              <path d="M4 10l4-4 4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {switcherOpen && (
            <div className="absolute bottom-full left-0 right-0 mb-1 bg-white rounded-xl border border-[#edf1f9] shadow-lg py-1.5 max-h-[260px] overflow-y-auto z-20">
              <p className="px-3 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#94a3b8]">
                Switch account
              </p>
              {users.map((u) => {
                const active = u.email.toLowerCase() === current.email.toLowerCase();
                return (
                  <button
                    key={u.id}
                    onClick={() => switchTo(u)}
                    className="w-full flex items-center gap-2 px-3 py-2 hover:bg-[#f5f9ff] transition-colors text-left"
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-[12px] font-semibold text-white shrink-0"
                      style={{ backgroundColor: u.avatarColor }}
                    >
                      {initials(u.name)}
                    </div>
                    <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                      <span className="text-[13px] font-medium text-[#1e1e1e] leading-none truncate">{u.name}</span>
                      <span className="text-[11px] text-[#45546c] leading-none truncate">{u.email}</span>
                    </div>
                    {active && (
                      <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#009de2] shrink-0">
                        <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
