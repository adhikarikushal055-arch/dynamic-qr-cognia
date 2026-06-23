import React, { useState } from "react";
import EBLHeader from "../components/EBLHeader";
import EBLFooter from "../components/EBLFooter";

// ── Asset URLs ────────────────────────────────────────────────────────────────
const heroImg   = "https://www.figma.com/api/mcp/asset/02c3e596-5f90-4f32-a85f-ecca214f973b";
const farmImg   = "https://www.figma.com/api/mcp/asset/247cd73d-77a8-4b85-8204-d5a1855dc62e";
const farmImg2  = "https://www.figma.com/api/mcp/asset/b9cd8674-b061-4441-b319-64cf4a1edac3";
const cropImg   = "https://www.figma.com/api/mcp/asset/fdc4cbe9-1d5c-4f56-890e-16eb73bf21f5";
const appImg    = "https://www.figma.com/api/mcp/asset/3fd65b76-af5c-4f56-9da5-fc9d9602e761";
const mountainImg = "https://www.figma.com/api/mcp/asset/6723d329-e0ab-4952-b624-a004d9ecb546";

// ── Data ──────────────────────────────────────────────────────────────────────
const heroSlides = [
  {
    heading: "Consistent, Strong and Dependable",
    sub: "Trusted banking solutions designed to help you save, grow, and achieve your financial goals with confidence.",
    cta: "Open Your Account in 3 Minutes",
    featureImg: heroImg,
    featureText: "Build healthy financial habits with secure and rewarding savings solutions.",
    featureLink: "Starts Saving",
    img: heroImg,
  },
  {
    heading: "Grow Your Business With Smart Financing",
    sub: "Flexible business loans and credit solutions tailored to help your enterprise reach its full potential.",
    cta: "Explore Business Loans",
    featureImg: farmImg,
    featureText: "Agriculture, SME and trade finance options to strengthen your business foundations.",
    featureLink: "Explore Loans",
    img: farmImg,
  },
  {
    heading: "Send Money Home Instantly",
    sub: "Fast, reliable remittance services connecting you to your loved ones across Nepal and beyond.",
    cta: "Start Remittance",
    featureImg: cropImg,
    featureText: "Competitive exchange rates and zero hidden fees on international transfers.",
    featureLink: "See Rates",
    img: cropImg,
  },
];

const quickActions = [
  { icon: "🏦", label: "Open Account", sub: "Only in 3 minutes" },
  { icon: "🏛️", label: "Personal Loans", sub: "Home · Auto · Personal" },
  { icon: "📱", label: "Mobile Banking", sub: "EBL Mobile · 2.5M Users" },
  { icon: "💸", label: "Money Transfer", sub: "Send & Receive Instantly" },
  { icon: "💳", label: "Cards", sub: "Debit · Credit · Premium" },
  { icon: "🏦", label: "Fixed Deposits", sub: "Grow Savings, Better Returns" },
  { icon: "📈", label: "Investments", sub: "ASBA · Demat · IPO Services" },
];

const loanCards = [
  { title: "Making Your Dream Home More Attainable", img: heroImg, large: true },
  { title: "Drive Forward With Smarter Financial Support", img: farmImg },
  { title: "Simple Financing Solutions For Everyday Goals", img: cropImg },
];

const newsItems = [
  { title: "Borrowers Availing Subsidized Loan As On Chaitra End 2082", desc: "By the end of Chaitra 2082, borrowers have been leveraging subsidized loans, easing their financial burdens." },
  { title: "Koshi Province Loan Report, Q3 2083", desc: "Comprehensive report covering loan disbursement activity across Koshi province for the third quarter." },
  { title: "Madhesh Province Loan Report, Q3 2083", desc: "Detailed analysis of agricultural and personal loan activity in the Madhesh province for 2083 Q3." },
  { title: "EBL Opens New Branch in Pokhara Metropolitan", desc: "Everest Bank Limited expands its reach with a new full-service branch in the heart of Pokhara." },
];

// ── Component ─────────────────────────────────────────────────────────────────
export default function EBLLandingPage() {
  const [slide, setSlide] = useState(0);
  const current = heroSlides[slide];

  return (
    <div className="bg-white min-h-screen" style={{ fontFamily: "Inter, sans-serif" }}>
      <EBLHeader />

      {/* ── Hero ── */}
      <section className="bg-white overflow-hidden">
        <div className="px-[88px] pt-[56px] pb-[48px] flex items-start gap-[60px] max-w-[1440px] mx-auto relative">

          {/* Left ── text content */}
          <div className="flex flex-col gap-0 pt-[8px] flex-1 min-w-0">
            {/* Heading */}
            <h1
              className="text-[#2a150c] font-semibold leading-[0.92] mb-8"
              style={{
                fontFamily: "Anek Devanagari, sans-serif",
                fontSize: 64,
                fontVariationSettings: '"wdth" 100',
              }}
            >
              {current.heading}
            </h1>

            {/* Sub-text */}
            <p className="text-[#636363] text-[18px] leading-[1.5] mb-8 max-w-[480px]">
              {current.sub}
            </p>

            {/* CTA button */}
            <button
              className="bg-[#b41518] hover:bg-[#9d1215] text-white px-7 py-3.5 rounded-full font-medium text-[15px] transition-colors self-start"
            >
              {current.cta}
            </button>

            {/* Feature teaser ── bottom of left column */}
            <div className="flex items-center gap-5 mt-14">
              {/* Circular thumbnail */}
              <div className="w-[100px] h-[100px] rounded-full overflow-hidden shrink-0 border-4 border-white shadow-md">
                <img src={current.featureImg} alt="" className="w-full h-full object-cover" />
              </div>

              {/* Text + link */}
              <div>
                <p className="text-[#2a150c] text-[18px] font-medium leading-[1.3] mb-3 max-w-[320px]"
                   style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}>
                  {current.featureText}
                </p>
                <a
                  href="#"
                  className="text-[#dd3a10] text-[14px] font-medium flex items-center gap-1 hover:gap-2 transition-all underline underline-offset-2"
                >
                  {current.featureLink} <span className="text-[16px]">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right ── hero image card */}
          <div className="relative shrink-0 w-[622px] h-[556px]">
            <div className="w-full h-full rounded-tl-[8px] rounded-tr-[80px] rounded-bl-[8px] rounded-br-[8px] overflow-hidden">
              <img
                src={current.img}
                alt=""
                className="w-full h-full object-cover transition-opacity duration-500"
              />
            </div>

            {/* Carousel dots */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === slide
                      ? "w-8 h-[4px] bg-white"
                      : "w-[6px] h-[6px] bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Accessibility widget */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-3 bg-[#fcfad2] rounded-tl-[16px] rounded-bl-[16px] px-[10px] py-[14px]">
            <button className="w-9 h-9 flex items-center justify-center text-[#2a150c] hover:text-[#b41518] transition-colors" title="Accessibility">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <circle cx="12" cy="4" r="2" />
                <path d="M12 7c-2.67 0-8 1.34-8 4v1h16v-1c0-2.66-5.33-4-8-4zm0 14c-1.1 0-2-.9-2-2h4c0 1.1-.9 2-2 2zm-2-5v-2h4v2h-4z" />
              </svg>
            </button>
            <button className="w-9 h-9 flex items-center justify-center text-[#2a150c] hover:text-[#b41518] transition-colors" title="Settings">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── Quick Actions Grid ── */}
      <section className="bg-white px-[88px] pb-[60px]">
        <div className="border border-gray-100 rounded-2xl overflow-hidden">
          {/* Row 1 – 3 large */}
          <div className="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100">
            {quickActions.slice(0, 3).map((item, i) => (
              <a
                key={item.label}
                href="#"
                className={`group p-8 flex flex-col gap-6 hover:bg-[#fff9f5] transition-colors relative ${i === 0 ? "bg-[#fffcf2]" : "bg-white"}`}
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-sm border border-gray-100">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-[22px] font-semibold text-[#2a150c] leading-tight"
                     style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}>
                    {item.sub}
                  </p>
                </div>
                <span className="text-[#b41518] text-[13px] font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  Learn more ↗
                </span>
              </a>
            ))}
          </div>
          {/* Row 2 – 4 smaller */}
          <div className="grid grid-cols-4 divide-x divide-gray-100 bg-white">
            {quickActions.slice(3).map((item) => (
              <a
                key={item.label}
                href="#"
                className="group p-6 flex flex-col gap-4 hover:bg-[#fff9f5] transition-colors"
              >
                <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-xl border border-gray-100">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-[15px] font-semibold text-[#2a150c] leading-tight"
                     style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}>
                    {item.sub}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Loans Section ── */}
      <section className="bg-[#f7fbfe] px-[88px] py-[60px]">
        <div className="flex items-end justify-between mb-10">
          <h2
            className="text-[42px] font-semibold text-[#2a150c] leading-tight max-w-[580px]"
            style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}
          >
            Financial support designed around life's biggest milestones.
          </h2>
          <a href="#" className="text-[13px] text-[#b41518] border border-[#b41518] px-5 py-2.5 rounded-full hover:bg-[#b41518] hover:text-white transition-colors whitespace-nowrap shrink-0">
            See more about Loans
          </a>
        </div>

        <div className="grid grid-cols-[491px_1fr] gap-6">
          {/* Large left card */}
          <div className="rounded-2xl overflow-hidden group cursor-pointer">
            <div className="relative h-[354px]">
              <img src={loanCards[0].img} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="bg-white p-6 border border-gray-100 border-t-0">
              <h3 className="text-[22px] font-semibold text-[#2a150c] mb-4"
                  style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}>
                {loanCards[0].title}
              </h3>
              <a href="#" className="text-[#b41518] text-[13px] font-medium flex items-center gap-1 hover:gap-2 transition-all">
                Apply now <span>↗</span>
              </a>
            </div>
          </div>

          {/* Right 2-card column */}
          <div className="flex flex-col gap-6">
            {loanCards.slice(1).map((card) => (
              <div key={card.title} className="rounded-2xl overflow-hidden group cursor-pointer flex h-[245px]">
                <div className="relative w-[340px] shrink-0">
                  <img src={card.img} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="bg-white flex-1 p-6 border border-gray-100 border-l-0 flex flex-col justify-between">
                  <h3 className="text-[20px] font-semibold text-[#2a150c] leading-tight"
                      style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}>
                    {card.title}
                  </h3>
                  <a href="#" className="text-[#b41518] text-[13px] font-medium flex items-center gap-1 hover:gap-2 transition-all">
                    Apply now <span>↗</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Digital Banking / App ── */}
      <section className="bg-white px-[88px] py-[60px]">
        <div className="flex items-center gap-[80px]">
          <div className="w-[580px] h-[400px] rounded-2xl overflow-hidden shrink-0">
            <img src={appImg} alt="EBL App" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <h2
              className="text-[38px] font-semibold text-[#2a150c] leading-tight mb-8"
              style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}
            >
              Save smarter, stay connected, and achieve more with modern banking.
            </h2>
            <div className="flex items-center gap-6 mb-8">
              <div className="w-[110px] h-[110px] bg-gray-100 rounded-xl border border-gray-200 flex items-center justify-center text-3xl">
                📱
              </div>
              <p className="text-[14px] text-gray-500 max-w-[200px] leading-relaxed">Scan to download Everest Bank mobile app</p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: "🧮", label: "EMI Calculator" },
                { icon: "🏧", label: "ATM & Branches" },
                { icon: "💬", label: "Give Feedback" },
              ].map((item) => (
                <a
                  key={item.label}
                  href="#"
                  className="flex flex-col items-center gap-2 p-5 bg-[#f7fbfe] rounded-xl hover:bg-[#fff9f5] hover:border-[#dd3a10] border border-transparent transition-all text-center group"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-[12px] text-gray-600 font-medium group-hover:text-[#b41518] transition-colors">{item.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CSR / Creating Positive Change ── */}
      <section className="bg-[#f7fbfe] px-[88px] py-[60px]">
        <div className="grid grid-cols-[380px_1fr] gap-16 items-start">
          <div>
            <h2
              className="text-[40px] font-semibold text-[#2a150c] leading-tight mb-6"
              style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}
            >
              Creating positive change beyond banking for a better tomorrow
            </h2>
            <div className="flex items-center gap-3 mt-6">
              <div className="flex -space-x-3">
                {["#b41518", "#ff8c10", "#636363", "#2a150c", "#dd3a10"].map((color, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: color }}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <p className="text-[13px] text-gray-600">100K+ Customers</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 rounded-2xl overflow-hidden relative h-[285px]">
              <img src={farmImg2} alt="CSR" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-6 right-6">
                <button className="bg-white text-[#b41518] font-medium text-[13px] px-5 py-2.5 rounded-full hover:bg-[#b41518] hover:text-white transition-colors">
                  Explore our CSR activities
                </button>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 h-[220px] flex flex-col justify-between">
              <div className="w-12 h-12 bg-[#e8f4fd] rounded-xl flex items-center justify-center text-2xl">🛡️</div>
              <div>
                <h3 className="text-[18px] font-semibold text-[#2a150c] mb-2"
                    style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}>
                  Cyber Security
                </h3>
                <a href="#" className="text-[#b41518] text-[13px] font-medium flex items-center gap-1 hover:gap-2 transition-all">
                  Explore Cyber Security ↗
                </a>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 h-[220px] flex flex-col justify-between">
              <div className="w-12 h-12 bg-[#fff5ed] rounded-xl flex items-center justify-center text-2xl">🔗</div>
              <div>
                <h3 className="text-[18px] font-semibold text-[#2a150c] mb-2"
                    style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}>
                  Punjab National Bank
                </h3>
                <a href="#" className="text-[#b41518] text-[13px] font-medium flex items-center gap-1 hover:gap-2 transition-all">
                  Read More ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 30+ Years of Trust ── */}
      <section className="relative overflow-hidden h-[480px]">
        <img src={mountainImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2a150c]/90 via-[#2a150c]/60 to-transparent" />
        <div className="relative px-[88px] h-full flex flex-col justify-center">
          <p
            className="text-white/10 font-black leading-none select-none"
            style={{ fontSize: 200, fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}
          >
            30+
          </p>
          <p
            className="text-white text-[32px] font-semibold absolute bottom-14 left-[88px]"
            style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}
          >
            Years of Trust
          </p>
        </div>
      </section>

      {/* ── News & Updates ── */}
      <section className="bg-white px-[88px] py-[60px]">
        <div className="flex items-center justify-between mb-10">
          <h2
            className="text-[32px] font-semibold text-[#2a150c]"
            style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}
          >
            Stay updated With Everest Bank
          </h2>
          <a href="#" className="text-[13px] text-white bg-[#b41518] px-5 py-2.5 rounded-full hover:bg-[#9d1215] transition-colors">
            See more
          </a>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {newsItems.map((item, i) => (
            <div key={i} className="border border-gray-100 rounded-xl p-6 hover:border-[#b41518]/30 hover:shadow-sm transition-all cursor-pointer group">
              <h3
                className="text-[17px] font-semibold text-[#2a150c] mb-3 group-hover:text-[#b41518] transition-colors leading-snug"
                style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}
              >
                {item.title}
              </h3>
              <p className="text-[13px] text-gray-500 mb-4 leading-relaxed">{item.desc}</p>
              <a href="#" className="text-[#b41518] text-[13px] font-medium hover:underline">Read more</a>
            </div>
          ))}
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="bg-[#f7fbfe] px-[88px] py-[60px]">
        <div className="border border-gray-100 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-[400px_1fr]">
            <div className="bg-[#2a150c] p-10 flex flex-col justify-between min-h-[300px]">
              <h2
                className="text-[36px] font-semibold text-white leading-tight"
                style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}
              >
                Get in touch with us anytime.
              </h2>
              <div className="space-y-4">
                <button className="w-full bg-white text-[#2a150c] font-medium text-[15px] px-6 py-3 rounded-full hover:bg-[#fff5ed] transition-colors">
                  Know More About Us
                </button>
                <a href="mailto:everestsupport@ebl.com.np" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-[13px]">
                  <span>✉️</span> everestsupport@ebl.com.np
                </a>
              </div>
            </div>
            <div className="p-10 space-y-8">
              <div className="border-b border-gray-100 pb-8">
                <h3 className="text-[20px] font-semibold text-[#2a150c] mb-2"
                    style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}>
                  Need help with your account?
                </h3>
                <p className="text-[13px] text-gray-500 mb-4 leading-relaxed">
                  Our customer support team is available to assist you with banking services, account access, digital banking, and everyday financial needs.
                </p>
                <a href="#" className="text-[#b41518] text-[13px] font-medium flex items-center gap-1 hover:gap-2 transition-all">
                  Call for support ↗
                </a>
              </div>
              <div>
                <h3 className="text-[20px] font-semibold text-[#2a150c] mb-2"
                    style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}>
                  Looking for quick answers?
                </h3>
                <p className="text-[13px] text-gray-500 mb-4 leading-relaxed">
                  Browse frequently asked questions, banking guides, and helpful resources to quickly find information online.
                </p>
                <a href="#" className="text-[#b41518] text-[13px] font-medium flex items-center gap-1 hover:gap-2 transition-all">
                  See FAQs ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EBLFooter />
    </div>
  );
}
