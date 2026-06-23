import React, { useState } from "react";

const navItems = [
  {
    label: "Personal",
    mega: {
      products: [
        { label: "Accounts", sub: ["Savings Account", "Current Account", "Fixed Deposit", "Recurring Deposit", "FCY Deposit"] },
        { label: "Cards", sub: ["Debit Cards", "Credit Cards", "Prepaid Dollar Card", "Virtual Credit Card"] },
        { label: "Loans", sub: ["Home Loan", "Personal Loan", "Education Loan", "Vehicle Loan", "Retail Loan"] },
        { label: "Digital Banking", sub: ["Mobile Banking", "Internet Banking", "QR Payment", "E-Statement", "Cross Border Transfer"] },
        { label: "Investments", sub: ["Shares", "ASBA / C-ASBA", "Depository Participant (DP)"] },
      ],
      services: [
        { label: "Everyday Banking", sub: ["Locker Facility", "Branch Locator", "ATM Locator", "Forex Rates"] },
        { label: "Tools", sub: ["EMI Calculator", "FD Calculator", "Eligibility Checker"] },
        { label: "Security", sub: ["Cyber Security", "Online Verification", "Security Awareness"] },
      ],
      featured: [
        { title: "Open Account", desc: "Only in 3 minutes", href: "#" },
        { title: "Apply For Loan", desc: "Home · Auto · Personal", href: "#" },
        { title: "EBL Digital", desc: "Mobile & Internet Banking", href: "#" },
      ],
      quickLinks: ["Open Account", "Apply For Loan", "Apply For Credit Card", "Open Fixed Deposit", "Login to EBL Digital", "Track Forex Rates", "Branch & ATM Locator", "Contact Support"],
    },
  },
  {
    label: "Business",
    mega: {
      products: [
        { label: "SME Banking", sub: ["SME Loans", "Working Capital"] },
        { label: "Corporate Banking", sub: ["Corporate Loans", "Corporate Accounts", "Treasury Services"] },
        { label: "Trade & Government", sub: ["Trade Finance", "Government Business", "Collection of Taxes"] },
        { label: "Payment Solutions", sub: ["Corporate Pay", "Merchant QR", "Payroll Services", "QR Soundbox"] },
      ],
      services: [
        { label: "Digital Business Banking", sub: ["Corporate Internet Banking", "Corporate Pay"] },
        { label: "Resources", sub: ["Rates & Fees", "Documentation", "Downloads"] },
      ],
      featured: [
        { title: "SME Loans", desc: "Fast business financing", href: "#" },
        { title: "Corporate Pay", desc: "Payroll & payments", href: "#" },
      ],
      quickLinks: ["SME Loans", "Corporate Accounts", "Trade Finance", "Corporate Internet Banking"],
    },
  },
  {
    label: "Remittance",
    mega: {
      products: [
        { label: "Send Money", sub: ["Outward Remittance", "Student Payments", "Travel Payments"] },
        { label: "Receive Money", sub: ["Inward Remittance", "Indo Nepal Remittance"] },
        { label: "Locations", sub: ["Payout Locations", "Representatives Worldwide"] },
        { label: "Digital", sub: ["Online Remittance Portal"] },
      ],
      services: [],
      featured: [
        { title: "Send Money", desc: "Fast & secure transfers", href: "#" },
        { title: "Track Transfer", desc: "Real-time status", href: "#" },
      ],
      quickLinks: ["Send Money", "Receive Money", "Payout Locations", "Online Remittance Portal"],
    },
  },
  {
    label: "About",
    mega: {
      products: [
        { label: "About Everest", sub: ["Profile", "Mission & Vision", "Leadership Team", "Board of Directors", "Branch Network"] },
        { label: "Investor Relations", sub: ["Annual Reports", "Quarterly Reports", "Capital Adequacy", "AGM Information"] },
      ],
      services: [
        { label: "Media & Updates", sub: ["News", "Notices", "Awards & Recognition"] },
        { label: "Careers & CSR", sub: ["Careers", "CSR"] },
      ],
      featured: [
        { title: "Annual Report", desc: "FY 2082-83", href: "#" },
        { title: "Careers", desc: "Join our team", href: "#" },
      ],
      quickLinks: ["Profile", "Annual Reports", "News", "Careers"],
    },
  },
];

export default function EBLHeader() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <header className="w-full font-sans">
      {/* Utility Bar */}
      <div className="bg-[#f9fcfe] border-b border-gray-100 px-[88px] py-2 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-1">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <path d="M15 2L2 28H28L15 2Z" fill="#b41518" />
                <path d="M15 8L5 26H25L15 8Z" fill="white" opacity="0.3" />
              </svg>
              <span className="text-[#b41518] font-bold text-lg leading-none tracking-tight" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>Everest Bank</span>
            </div>
            <span className="text-[9px] text-gray-400 tracking-widest ml-8">LIMITED</span>
          </div>
        </div>

        {/* Utility links */}
        <div className="flex items-center gap-1 text-[13px] text-[#38332f]">
          {[
            { icon: "🔔", label: "Notice", dot: true },
            { icon: "⚖️", label: "Auction Notice" },
            { icon: "📅", label: "Calendar 2023" },
            { icon: "📈", label: "Forex Rates" },
            { icon: "📍", label: "ATM / Branch" },
          ].map((item) => (
            <button
              key={item.label}
              className="flex items-center gap-1 px-2 py-1.5 hover:bg-gray-100 rounded relative"
            >
              {item.dot && <span className="absolute top-1.5 left-2 w-2 h-2 bg-[#b41518] rounded-full" />}
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
          <button className="flex items-center gap-1 px-2 py-1.5 hover:bg-gray-100 rounded">
            <span>English</span>
            <span>▾</span>
          </button>
          <div className="flex items-center gap-1 px-2">
            <span className="text-[#ff8c10] font-semibold text-base">A</span>
            <span className="text-[#38332f] text-sm">A</span>
            <span className="text-[#38332f] text-xs">A</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="bg-[#b41518] px-[88px] flex items-center justify-between relative z-50">
        {/* Nav items */}
        <div className="flex items-center">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`flex items-center gap-1 px-4 py-[11px] text-[15px] font-medium transition-colors ${
                activeMenu === item.label
                  ? "bg-[#f9fcfe] text-[#b41518]"
                  : "text-[#ffeaea] hover:bg-[#9d1215]"
              }`}
              onMouseEnter={() => setActiveMenu(item.label)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              {item.label}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="opacity-70">
                <path d="M3 5L7 9L11 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          ))}
        </div>

        {/* Search + Login */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-white rounded px-2 py-1.5 w-[200px]">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="6" cy="6" r="4.5" stroke="#999" strokeWidth="1.2" />
              <path d="M9.5 9.5L12 12" stroke="#999" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            <span className="text-[13px] text-gray-400">Search Anything</span>
          </div>
          <button className="bg-[#ff8c10] text-white text-[13px] px-3 py-1.5 rounded hover:bg-[#e07a0e] transition-colors whitespace-nowrap">
            Login To EBL Digital
          </button>
        </div>

        {/* Mega Menu */}
        {activeMenu && (() => {
          const menu = navItems.find((n) => n.label === activeMenu)?.mega;
          if (!menu) return null;
          return (
            <div
              className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t-2 border-[#b41518] z-50"
              onMouseEnter={() => setActiveMenu(activeMenu)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <div className="px-[88px] py-8 grid grid-cols-[220px_1fr_300px] gap-8">
                {/* Products column */}
                <div className="space-y-6">
                  {menu.products.map((group) => (
                    <div key={group.label}>
                      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">{group.label}</p>
                      <ul className="space-y-0.5">
                        {group.sub.map((s) => (
                          <li key={s}>
                            <a href="#" className="text-[13px] text-[#2a150c] hover:text-[#b41518] py-1 block hover:pl-1 transition-all">
                              {s}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Services column */}
                <div className="border-l border-gray-100 pl-8 space-y-6">
                  {menu.services.map((group) => (
                    <div key={group.label}>
                      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">{group.label}</p>
                      <ul className="space-y-0.5">
                        {group.sub.map((s) => (
                          <li key={s}>
                            <a href="#" className="text-[13px] text-[#2a150c] hover:text-[#b41518] py-1 block hover:pl-1 transition-all">
                              {s}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {/* Quick Links */}
                  <div>
                    <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Quick Links</p>
                    <div className="flex flex-wrap gap-2">
                      {menu.quickLinks.map((ql) => (
                        <a key={ql} href="#" className="text-[12px] bg-[#fff5ed] text-[#b41518] px-3 py-1 rounded-full hover:bg-[#b41518] hover:text-white transition-colors">
                          {ql}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Featured cards */}
                <div className="border-l border-gray-100 pl-8 space-y-3">
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Featured</p>
                  {menu.featured.map((f) => (
                    <a key={f.title} href={f.href} className="flex items-center justify-between p-4 bg-[#f7fbfe] rounded-xl hover:bg-[#fff5ed] border border-transparent hover:border-[#b41518] transition-all group">
                      <div>
                        <p className="text-[14px] font-semibold text-[#2a150c] group-hover:text-[#b41518]">{f.title}</p>
                        <p className="text-[12px] text-gray-500 mt-0.5">{f.desc}</p>
                      </div>
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-[#b41518] opacity-0 group-hover:opacity-100 transition-opacity">
                        <path d="M4 14L14 4M14 4H7M14 4V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}
      </nav>
    </header>
  );
}
