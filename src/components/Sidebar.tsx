import { NavLink } from "react-router-dom";
import { getProjects } from "../store/projectStore";

const navItems = [
  {
    label: "QR Codes",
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
    label: "Projects",
    to: "/projects",
    icon: (
      <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px] shrink-0">
        <path d="M2 5.5C2 4.67 2.67 4 3.5 4H7l1.5 1.5H14.5C15.33 5.5 16 6.17 16 7v7c0 .83-.67 1.5-1.5 1.5h-11C2.67 15.5 2 14.83 2 14V5.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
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

export default function Sidebar() {
  const projectCount = getProjects().length;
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
          {navItems.map((item) => {
            const badge =
              item.to === "/projects" && projectCount > 0 ? String(projectCount) : undefined;
            return (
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
                  {badge && (
                    <span className="bg-[#dce2ed] text-[#3f3f3f] text-[10px] px-2 py-0.5 rounded-full">
                      {badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
            );
          })}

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

        {/* User */}
        <div>
          <div className="border-t border-[#edf1f9] mb-4" />
          <div className="flex items-center gap-2 px-2 py-2 rounded-lg">
            <div className="w-8 h-8 rounded-lg bg-[#f2f6ff] flex items-center justify-center text-[13px] font-semibold text-[#009de2]">
              K
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-[14px] font-medium text-[#3f3f3f] leading-none truncate">
                Kushal Adhikari
              </span>
              <span className="text-[12px] text-[#45546c] leading-none truncate">
                adhikarikushal055@gmail.com
              </span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
