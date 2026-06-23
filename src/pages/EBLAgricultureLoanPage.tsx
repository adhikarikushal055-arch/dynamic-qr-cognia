import React, { useState } from "react";
import { Link } from "react-router-dom";
import EBLHeader from "../components/EBLHeader";
import EBLFooter from "../components/EBLFooter";

const heroImg = "https://www.figma.com/api/mcp/asset/31c27000-374a-4c86-a873-cb5b3b198267";
const farmImg = "https://www.figma.com/api/mcp/asset/02c3e596-5f90-4f32-a85f-ecca214f973b";
const farmImg2 = "https://www.figma.com/api/mcp/asset/b9cd8674-b061-4441-b319-64cf4a1edac3";
const imgGreenPowerGreenEnergy = "https://www.figma.com/api/mcp/asset/9bdf1ba9-8b94-44ab-81d6-6d26295897d7";
const imgCursorsHandPointing = "https://www.figma.com/api/mcp/asset/4215dc8a-3861-4b98-bf46-67222f6126cd";
const imgPageEditTextDocumentFile = "https://www.figma.com/api/mcp/asset/81f99933-14fe-468a-95b6-bb02aad7b804";
const cropImg = "https://www.figma.com/api/mcp/asset/247cd73d-77a8-4b85-8204-d5a1855dc62e";
const livestockImg = "https://www.figma.com/api/mcp/asset/fdc4cbe9-1d5c-4f56-890e-16eb73bf21f5";
const machineryImg = "https://www.figma.com/api/mcp/asset/3fd65b76-af5c-4f56-9da5-fc9d9602e761";
const vectorImg = "https://www.figma.com/api/mcp/asset/ac55b8ab-35e6-42ed-9b94-9982c130c295";

const faqs = [
  { q: "What types of agricultural activities can be financed under the Agriculture Loan?", a: "Immovable property may be provided as security via registered mortgage, the most common collateral option for term loan facilities." },
  { q: "Who is eligible to apply for an Agriculture Loan?", a: "" },
  { q: "How much financing can I receive through the Agriculture Loan?", a: "" },
  { q: "What documents are required when applying for the loan?", a: "" },
  { q: "How long does the loan approval process take?", a: "" },
  { q: "Can I use the loan to purchase agricultural machinery and improve farm infrastructure?", a: "" },
];

const steps = [
  "Discuss your project",
  "Submit documents",
  "Loan evaluation",
  "Receive financing",
];

export default function EBLAgricultureLoanPage() {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [income, setIncome] = useState("");
  const [rate, setRate] = useState("8");

  return (
    <div className="bg-white min-h-screen" style={{ fontFamily: "Inter, sans-serif" }}>
      <EBLHeader />

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ height: 528 }}>
        <div className="absolute inset-0 bg-[#fff5ed]">
          <img src={heroImg} alt="Agriculture" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(76deg, rgba(0,0,0,0.70) 21%, rgba(0,0,0,0) 71%)" }} />
        </div>

        {/* Breadcrumb */}
        <div className="relative px-[88px] pt-4 flex items-center gap-2 bg-black/24">
          <Link to="/ebl" className="text-white/80 hover:text-white">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1L1 8h2v6h4v-4h2v4h4V8h2L8 1z" /></svg>
          </Link>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4l4 4-4 4" stroke="white" strokeWidth="1.2" opacity="0.6" /></svg>
          <span className="text-white text-[13px]">Personal</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4l4 4-4 4" stroke="white" strokeWidth="1.2" opacity="0.6" /></svg>
          <span className="text-white text-[13px]">Loans</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4l4 4-4 4" stroke="white" strokeWidth="1.2" opacity="0.6" /></svg>
          <span className="text-white text-[13px]">Agriculture Loan</span>
        </div>

        {/* Hero text */}
        <div className="relative px-[88px] pt-[220px]">
          <div className="max-w-[713px]">
            <h1 className="text-white font-semibold leading-[0.92] mb-8" style={{ fontFamily: "Anek Devanagari, sans-serif", fontSize: 60, fontVariationSettings: '"wdth" 100' }}>
              Everest Agriculture Loan
            </h1>
            <p className="text-white text-[17px] leading-[1.3] mb-6 max-w-[646px]">
              Financing designed for the people who cultivate Nepal's future. From crop farming and livestock to irrigation and agricultural equipment, our Agriculture Loan helps turn ambition into long-term growth.
            </p>
            <div className="flex items-center gap-4">
              <button className="bg-[#b41518] hover:bg-[#9d1215] text-white px-6 py-3 rounded-full font-medium text-[15px] transition-colors flex items-center gap-2">
                Check Eligibility
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 13L13 3M13 3H7M13 3V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </button>
              <button className="bg-white hover:bg-gray-50 text-[#ba2025] px-6 py-3 rounded-full font-medium text-[15px] transition-colors flex items-center gap-2">
                Share
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M15 3L9 9M15 3H10M15 3V8M7 5H4a1 1 0 00-1 1v8a1 1 0 001 1h8a1 1 0 001-1v-3" stroke="#ba2025" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="px-[88px] py-12 border-b border-gray-100">
        <div className="flex items-start gap-0">
          {[
            { value: "NPR 50 Lakh +", label: "Maximum Loan Amount" },
            { value: "From 8%", label: "Competitive Interest Rate" },
            { value: "Upto 75%", label: "Project Financing" },
            { value: "12 Months+", label: "Flexible Tenure" },
          ].map((stat, i) => (
            <div key={i} className="flex-1 border-r border-gray-100 last:border-r-0 pr-8 pl-8 first:pl-0">
              <p className="text-[#b41518] font-semibold text-[32px] leading-none mb-3" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>
                {stat.value}
              </p>
              <p className="text-[#636363] text-[20px]" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About / Eligibility — node 588:8068 */}
      <section>
        <div className="content-stretch flex gap-[134px] items-center px-[88px] py-[60px] relative w-full">
          {/* Left */}
          <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-[675px]">
            <div className="flex flex-col gap-[32px] items-start w-full">
              <p
                className="font-medium leading-[0.92] text-[#2a150c] text-[32px] w-[455px]"
                style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}
              >
                Investing in agriculture means investing in the future.
              </p>
              <p className="font-normal leading-[1.2] text-[#636363] text-[20px] w-[576px]" style={{ fontFamily: "Inter, sans-serif" }}>
                Agriculture remains one of Nepal's most important economic foundations. Through flexible financing solutions, we help farmers and agribusinesses strengthen productivity, improve efficiency, and unlock long-term growth opportunities.
              </p>
            </div>
            <div className="border border-[#dd3a10] flex h-[46px] items-center justify-center px-[24px] rounded-[1000px] cursor-pointer hover:bg-[#dd3a10] hover:text-white transition-colors group">
              <p className="font-medium text-[#dd3a10] text-[14px] whitespace-nowrap group-hover:text-white transition-colors" style={{ fontFamily: "Inter, sans-serif" }}>
                Explore Agriculture Financing
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-[24px] items-start justify-center relative shrink-0 w-[455px]">
            {/* Orange Eligibility card */}
            <div className="bg-[#f27225] flex flex-col h-[200px] items-start justify-between p-[32px] relative rounded-bl-[8px] rounded-br-[8px] rounded-tl-[60px] rounded-tr-[8px] w-full">
              <img src={imgGreenPowerGreenEnergy} alt="" className="size-[52px]" />
              <div className="flex flex-col gap-[16px] text-white w-full">
                <p
                  className="font-medium leading-none text-[32px]"
                  style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}
                >
                  Eligibility Check
                </p>
                <p className="font-normal leading-[1.2] text-[16px] w-[318px]" style={{ fontFamily: "Inter, sans-serif" }}>
                  Discover if your agricultural project qualifies for financing support.
                </p>
              </div>
              <div className="absolute left-[318px] overflow-clip size-[32px] top-[111px]">
                <img src={imgCursorsHandPointing} alt="" className="w-full h-full" />
              </div>
            </div>

            {/* Cream Application Process card */}
            <div className="bg-[#fffcf2] flex flex-col h-[200px] items-start justify-between p-[32px] rounded-[8px] w-full">
              <img src={imgPageEditTextDocumentFile} alt="" className="size-[52px]" />
              <p
                className="font-normal leading-none text-[#2a150c] text-[32px] whitespace-nowrap"
                style={{ fontFamily: "Anek Devanagari, sans-serif", fontVariationSettings: '"wdth" 100' }}
              >
                Application Process
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Borrowing Power Calculator */}
      <section className="px-[88px] py-[60px]">
        <div className="flex items-center gap-[168px]">
          {/* Left image */}
          <div className="w-[583px] h-[385px] rounded-tl-[192px] rounded-tr-lg rounded-bl-lg rounded-br-lg overflow-hidden shrink-0 relative">
            <img src={farmImg} alt="Farm" className="absolute inset-0 w-full h-full object-cover" />
            <img src={farmImg2} alt="Farm overlay" className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-50" />
          </div>

          {/* Right calculator */}
          <div className="flex-1">
            <h2 className="text-[32px] font-medium text-[#2a150c] leading-[0.92] mb-8" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>
              Borrowing power calculator
            </h2>
            <div className="space-y-5">
              {/* Loan type */}
              <div>
                <label className="text-[#636363] text-[15px] block mb-2">Loan Type</label>
                <div className="border border-[rgba(99,99,99,0.5)] rounded-lg h-[52px] flex items-center justify-between px-4">
                  <span className="text-[#636363] font-medium text-[15px]">Agriculture Loan</span>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 6l5 5 5-5" stroke="#636363" strokeWidth="1.5" strokeLinecap="round" /></svg>
                </div>
              </div>
              {/* Income */}
              <div>
                <label className="text-[#636363] text-[15px] block mb-2">Gross Monthly Income</label>
                <div className="border border-[rgba(99,99,99,0.5)] rounded-lg h-[52px] flex items-center px-4 gap-2">
                  <span className="text-[#636363] font-medium">Rs.</span>
                  <input
                    type="number"
                    value={income}
                    onChange={(e) => setIncome(e.target.value)}
                    placeholder="Enter amount"
                    className="flex-1 outline-none text-[#636363] font-medium bg-transparent text-[15px]"
                  />
                </div>
              </div>
              {/* Interest rate */}
              <div>
                <label className="text-[#636363] text-[15px] block mb-2">Interest Rate</label>
                <div className="border border-[rgba(99,99,99,0.5)] rounded-lg h-[52px] flex items-center justify-between px-4">
                  <input
                    type="number"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    className="w-16 outline-none text-[#636363] font-medium bg-transparent text-[15px]"
                  />
                  <span className="text-[#636363] text-[13px]">%</span>
                </div>
              </div>
              {/* Buttons */}
              <div className="flex items-center gap-8">
                <button className="flex-1 bg-[#dd3a10] border border-[#dd3a10] text-white h-[46px] rounded-full font-medium text-[14px] hover:bg-[#c2320d] transition-colors">
                  Calculate
                </button>
                <button className="flex items-center gap-2 text-[#636363] text-[14px] font-medium hover:text-[#b41518] transition-colors">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M15 9A6 6 0 119 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><path d="M15 3v6h-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Financing Categories */}
      <section className="bg-white px-[88px] py-[60px]">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-[48px] font-medium text-[#2a150c] leading-[0.92] max-w-[558px]" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>
            Financing built around every stage of agriculture.
          </h2>
          <a href="#" className="border border-[#dd3a10] text-[#dd3a10] px-6 py-2.5 rounded-full text-[14px] font-medium hover:bg-[#dd3a10] hover:text-white transition-colors whitespace-nowrap">
            Start Your Growth Journey
          </a>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {[
            { title: "Crop Farming", img: cropImg },
            { title: "Livestock & Dairy", img: livestockImg },
            { title: "Machinery & Irrigation", img: machineryImg },
          ].map((cat) => (
            <div key={cat.title} className="relative h-[372px] rounded-2xl overflow-hidden group cursor-pointer">
              <img src={cat.img} alt={cat.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent from-50% to-black/60" />
              <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                <h3 className="text-white font-medium text-[36px] leading-none max-w-[172px]" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>{cat.title}</h3>
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/40 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 16L16 4M16 4H8M16 4V12" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Application Steps */}
      <section className="bg-white px-[88px] py-[60px]">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-[48px] font-medium text-[#2a150c] leading-[0.92] max-w-[640px]" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>
            From application to cultivation, a simple path forward.
          </h2>
          <a href="#" className="border border-[#dd3a10] text-[#dd3a10] px-6 py-2.5 rounded-full text-[14px] font-medium hover:bg-[#dd3a10] hover:text-white transition-colors whitespace-nowrap">
            Apply for the Loan
          </a>
        </div>
        <div className="flex items-center gap-[168px]">
          {/* Steps list */}
          <div className="w-[558px]">
            {steps.map((step, i) => (
              <button
                key={step}
                onClick={() => setActiveStep(i)}
                className={`w-full flex items-start justify-between py-8 border-b border-gray-100 transition-all text-left ${i === activeStep ? "opacity-100" : "opacity-40"}`}
              >
                <span className={`text-[22px] ${i === activeStep ? "text-[#b41518]" : "text-[#b41518]"}`} style={{ fontFamily: "Inter, sans-serif" }}>
                  0{i + 1}
                </span>
                <span className="text-[#b41518] text-[38px] font-medium leading-[0.92] max-w-[390px]" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>
                  {step}
                </span>
              </button>
            ))}
          </div>
          {/* Image */}
          <div className="flex-1 h-[437px] rounded-tl-[192px] rounded-tr-lg rounded-bl-lg rounded-br-lg overflow-hidden">
            <img src={farmImg} alt="Application" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Red CTA Banner */}
      <section className="bg-[#b41518] px-[88px] py-[120px] relative overflow-hidden">
        <div className="max-w-[696px]">
          <h2 className="text-white font-medium text-[56px] leading-[0.92] mb-12" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>
            Agriculture grows stronger when opportunity reaches every field.
          </h2>
          <p className="text-white text-[17px] leading-[1.2] max-w-[535px] mb-8">
            From cultivating new farmland and improving irrigation systems to investing in livestock and agricultural equipment, access to the right financing creates opportunities that last far beyond a single season.
          </p>
          <button className="bg-white text-[#ba2025] font-medium text-[15px] px-6 py-3 rounded-full hover:bg-[#fff5ed] transition-colors">
            Start Your Journey
          </button>
        </div>
        {/* Vector decoration */}
        <div className="absolute right-[88px] top-[105px] opacity-20">
          <img src={vectorImg} alt="" className="w-[364px] h-[528px] object-contain" />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[#fffcf2] px-[265px] py-[120px]">
        <h2 className="text-[48px] font-medium text-[#2a150c] leading-[0.92] text-center mb-12" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>
          Quick FAQs for Agriculture Loan
        </h2>
        <div className="border-t border-[#cedce7]">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#cedce7]">
              <button
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/50 transition-colors"
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
              >
                <span className="text-[#2a150c] text-[22px] leading-[1.2] max-w-[696px] pr-6" style={{ fontFamily: "Anek Devanagari, sans-serif" }}>
                  {faq.q}
                </span>
                <span className="w-6 h-6 flex items-center justify-center shrink-0">
                  {openFaq === i ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 12h14" stroke="#2a150c" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#2a150c" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  )}
                </span>
              </button>
              {openFaq === i && faq.a && (
                <div className="px-6 pb-6">
                  <p className="text-[#2f2f2f] text-[17px] opacity-80 leading-relaxed max-w-[706px]">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <EBLFooter />
    </div>
  );
}
