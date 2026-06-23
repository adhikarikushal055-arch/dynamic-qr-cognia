import React from "react";

const mountainImg = "https://www.figma.com/api/mcp/asset/6723d329-e0ab-4952-b624-a004d9ecb546";

export default function EBLFooter() {
  return (
    <footer className="bg-[#f7fbfe] w-full overflow-hidden">
      {/* Top footer content */}
      <div className="px-[88px] pt-[60px] pb-8">
        <div className="flex items-start justify-between gap-12">
          {/* Logo + Contact */}
          <div className="w-[280px] shrink-0">
            <div className="flex items-center gap-2 mb-6">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <path d="M18 3L3 33H33L18 3Z" fill="#b41518" />
                <path d="M18 10L7 31H29L18 10Z" fill="white" opacity="0.2" />
              </svg>
              <div>
                <p className="text-[#1e1e1e] font-semibold text-base leading-none" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>Everest Bank</p>
                <p className="text-[9px] text-gray-400 tracking-widest">LIMITED</p>
              </div>
            </div>
            <p className="text-[13px] font-semibold text-[#1e1e1e] mb-3" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>Customer Support</p>
            <div className="space-y-2 text-[13px] text-[#1e1e1e] opacity-80">
              <p>support@everestbankltd.com</p>
              <p>+977-1-5971817, +977-1-5970015</p>
              <p>1660-01-66777 (Toll Free)</p>
              <p>SWIFT: EVBLNPKA</p>
            </div>
          </div>

          {/* About links */}
          <div className="w-[200px]">
            <p className="text-[15px] font-semibold text-[#1e1e1e] mb-5" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>About Everest Bank</p>
            <ul className="space-y-3 text-[13px] text-[#1e1e1e] opacity-80">
              {["About", "Find Us", "News & Notices", "Press Release", "Careers", "Privacy Policy", "Terms of Use", "EBL Gunaso Portal", "Customer Satisfaction Survey - 2083"].map((item) => (
                <li key={item}><a href="#" className="hover:text-[#b41518] hover:opacity-100">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Explore links */}
          <div className="w-[200px]">
            <p className="text-[15px] font-semibold text-[#1e1e1e] mb-5" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>Explore</p>
            <ul className="space-y-3 text-[13px] text-[#1e1e1e] opacity-80">
              {["Apply for loans", "Fixed Deposit", "Apply for Cards", "Send Money to Nepal", "Online Account Opening", "Check Loan Eligibility", "Cybersecurity Awareness", "Pratibimba", "e-Calendar 2082", "e-Calendar 2083"].map((item) => (
                <li key={item}><a href="#" className="hover:text-[#b41518] hover:opacity-100">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Miscellaneous */}
          <div className="w-[200px]">
            <p className="text-[15px] font-semibold text-[#1e1e1e] mb-5" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>Miscellaneous</p>
            <ul className="space-y-3 text-[13px] text-[#1e1e1e] opacity-80">
              {["FD Calculator", "EMI Calculator", "Rates and Fees", "Banking Hours", "Branch Network", "Extension Counter", "Learning and Development", "Downloads", "Videos", "Disclaimer", "Sitemap"].map((item) => (
                <li key={item}><a href="#" className="hover:text-[#b41518] hover:opacity-100">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Socials + App */}
          <div className="w-[160px] shrink-0">
            <p className="text-[15px] font-semibold text-[#1e1e1e] mb-5" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>Socials:</p>
            <div className="space-y-3 mb-8">
              {[
                { name: "Facebook", icon: "f" },
                { name: "Instagram", icon: "in" },
                { name: "LinkedIn", icon: "li" },
                { name: "YouTube", icon: "▶" },
              ].map((s) => (
                <a key={s.name} href="#" className="flex items-center gap-2 text-[13px] text-[#1e1e1e] hover:text-[#b41518]">
                  <span className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center text-[10px] font-bold">{s.icon}</span>
                  {s.name}
                </a>
              ))}
            </div>
            <p className="text-[14px] font-semibold text-[#1e1e1e] mb-3" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>Get EBL Touch App</p>
            <div className="space-y-2">
              <a href="#" className="flex items-center gap-2 bg-[#222] text-white rounded-md px-3 py-2 w-[120px] hover:bg-[#333]">
                <span className="text-lg">▶</span>
                <div>
                  <p className="text-[8px] uppercase tracking-wide opacity-70">Get it on</p>
                  <p className="text-[12px] font-semibold leading-tight">Google Play</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-2 bg-[#222] text-white rounded-md px-3 py-2 w-[120px] hover:bg-[#333]">
                <span className="text-lg"></span>
                <div>
                  <p className="text-[8px] opacity-70">Download on the</p>
                  <p className="text-[13px] font-semibold leading-tight">App Store</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Officers */}
        <div className="mt-10 flex items-center justify-end gap-16 border-t border-gray-100 pt-8">
          {[
            { role: "Grievance Handling Officer", name: "Mr. Ashutosh Sharma", phones: ["+977-9851074410", "01-4543377 (Ext:1006)"], email: "ashutosh@ebl.com.np" },
            { role: "Information Officer", name: "Mr. Keshab Raj Paudel", phones: ["+977-9851074405", "01-4543377 (Ext:1200)"], email: "keshab@ebl.com.np" },
          ].map((officer) => (
            <div key={officer.name} className="flex items-center gap-4">
              <div className="w-[100px] h-[80px] bg-gray-200 rounded-[80px] overflow-hidden shrink-0">
                <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-500 text-2xl">👤</div>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#1e1e1e] mb-1" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>{officer.role}</p>
                <p className="text-[13px] font-medium text-[#1e1e1e]">{officer.name}</p>
                {officer.phones.map((p) => <p key={p} className="text-[12px] text-gray-600">{p}</p>)}
                <p className="text-[12px] text-gray-600">{officer.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mountain panorama with Nepali text */}
      <div className="relative h-[200px] overflow-hidden mt-4">
        <img src={mountainImg} alt="Nepal mountains" className="w-full h-full object-cover object-center opacity-70" />
        {/* Blur overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f7fbfe] via-transparent to-[#f7fbfe] opacity-60" />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#f7fbfe] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f7fbfe] to-transparent" />
        {/* Nepali tagline */}
        <div className="absolute bottom-4 inset-x-0 text-center">
          <p className="text-[#bb2127] font-bold text-5xl" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>
            दिगो • दरिलो • विश्वासिलो
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-[88px] py-5 border-t border-gray-100 flex items-center justify-between">
        <div>
          <div className="flex gap-16 mb-2">
            <a href="#" className="text-[14px] font-semibold text-[#1e1e1e] hover:text-[#b41518]" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>Site Map</a>
            <a href="#" className="text-[14px] font-semibold text-[#1e1e1e] hover:text-[#b41518]" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>Privacy Policy</a>
          </div>
          <p className="text-[12px] text-[#1e1e1e] opacity-80">Copyright © 2026 Everest Bank Limited. All Rights Reserved.</p>
        </div>
        <div className="flex items-center gap-3 text-[13px] text-[#1e1e1e] opacity-80">
          <span>Designed by: <span className="underline">Bigbrackets</span></span>
          <span className="opacity-40">|</span>
          <span>Powered by: <span className="underline">Prixa Technologies</span></span>
        </div>
      </div>
    </footer>
  );
}
