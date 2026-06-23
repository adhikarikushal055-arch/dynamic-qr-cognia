import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import WizardHeader from "../components/WizardHeader";
import TemplateBanner from "../components/TemplateBanner";
import PhonePreview from "../components/PhonePreview";
import { updateDraft } from "../store/qrStore";

type QRTypeItem = {
  id: string;
  label: string;
  description: string;
  categories: string[];
  icon: React.ReactNode;
};

const QR_TYPES: QRTypeItem[] = [
  { id: "website", label: "Website", description: "Redirect to any URL", categories: ["Popular", "Business", "Marketing"], icon: <GlobeIcon /> },
  { id: "social", label: "Social Media", description: "Link all social profiles", categories: ["Popular", "Marketing"], icon: <GlobeIcon /> },
  { id: "pdf", label: "PDF Download", description: "Share a PDF document", categories: ["Popular", "Business"], icon: <GlobeIcon /> },
  { id: "coupon", label: "Coupons", description: "Share discount codes", categories: ["Business", "Restaurants"], icon: <GlobeIcon /> },
  { id: "vcard", label: "Digital Business Card", description: "Share contact details", categories: ["Popular", "Business"], icon: <GlobeIcon /> },
  { id: "whatsapp", label: "Whatsapp", description: "Open a WhatsApp chat", categories: ["Popular", "Marketing"], icon: <GlobeIcon /> },
  { id: "deeplink", label: "Deep Link", description: "Link into mobile apps", categories: ["Business"], icon: <GlobeIcon /> },
  { id: "email", label: "Email", description: "Open compose window", categories: ["Business", "Marketing"], icon: <GlobeIcon /> },
  { id: "menu", label: "Menu", description: "Digital restaurant menu", categories: ["Restaurants"], icon: <GlobeIcon /> },
  { id: "payment", label: "Payment", description: "Accept payments", categories: ["Business", "Restaurants"], icon: <GlobeIcon /> },
  { id: "feedback", label: "Feedbacks", description: "Collect reviews", categories: ["Business", "Restaurants"], icon: <GlobeIcon /> },
  { id: "filedownload", label: "File Download", description: "Share any file", categories: ["Business"], icon: <GlobeIcon /> },
  { id: "landing", label: "Landing Page", description: "Build a mini page", categories: ["Popular", "Marketing"], icon: <GlobeIcon /> },
  { id: "appstore", label: "App Store", description: "Redirect to app store", categories: ["Marketing"], icon: <GlobeIcon /> },
  { id: "digitallink", label: "Digital Link", description: "GS1 Digital Link", categories: ["Business"], icon: <GlobeIcon /> },
  { id: "vcardplus", label: "vCard", description: "Standard vCard contact", categories: ["Business"], icon: <GlobeIcon /> },
];

const CATEGORIES = ["Popular", "Business", "Marketing", "Restaurants"];

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 shrink-0 text-[#45546c]">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="4" ry="9.5" stroke="currentColor" strokeWidth="1.5" />
      <line x1="2.5" y1="9" x2="21.5" y2="9" stroke="currentColor" strokeWidth="1.5" />
      <line x1="2.5" y1="15" x2="21.5" y2="15" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function QRTypePage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("Popular");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = QR_TYPES.filter(
    (t) =>
      t.categories.includes(activeCategory) &&
      t.label.toLowerCase().includes(search.toLowerCase())
  );

  const left = filtered.slice(0, Math.ceil(filtered.length / 2));
  const right = filtered.slice(Math.ceil(filtered.length / 2));

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar />
      <div className="ml-[235px] flex-1 flex flex-col overflow-hidden">
        <WizardHeader currentStep={0} />

        <div className="flex flex-1 overflow-hidden pt-[68px]">
          {/* Content area */}
          <div className="flex-1 overflow-y-auto px-10 py-8">
            <div className="max-w-[560px]">
              <TemplateBanner />
              <div className="mb-6">
                <h1
                  className="text-[20px] font-semibold text-[#1e1e1e] leading-none mb-2"
                  style={{ fontFamily: "Aileron, DM Sans, sans-serif" }}
                >
                  Choose your type for Dynamic QR
                </h1>
                <p className="text-[14px] text-[#45546c]">Pick the best solution for your QR needs</p>
              </div>

              {/* Category pills */}
              <div className="flex gap-2 mb-4 flex-wrap">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-[60px] text-[14px] transition-colors ${
                      activeCategory === cat
                        ? "bg-[#009de2] text-white"
                        : "bg-[#f5f9ff] text-[#3f3f3f] hover:bg-[#edf1f9]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="bg-[#f8f8f8] flex items-center gap-2 px-3 py-3 rounded-lg mb-4">
                <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px] text-[#45546c] shrink-0">
                  <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M12.5 12.5L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <input
                  type="text"
                  placeholder="Search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-transparent flex-1 text-[14px] text-[#3f3f3f] outline-none placeholder-[#3f3f3f] placeholder-opacity-50"
                />
              </div>

              {/* Type grid — two columns */}
              <div className="flex gap-[22px]">
                <div className="flex flex-col gap-4 flex-1">
                  {left.map((type) => (
                    <TypeCard
                      key={type.id}
                      type={type}
                      isSelected={selected === type.id}
                      onSelect={() => setSelected(type.id)}
                      onProceed={() => navigate("/create/content")}
                    />
                  ))}
                </div>
                <div className="flex flex-col gap-4 flex-1">
                  {right.map((type) => (
                    <TypeCard
                      key={type.id}
                      type={type}
                      isSelected={selected === type.id}
                      onSelect={() => setSelected(type.id)}
                      onProceed={() => navigate("/create/content")}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Preview panel */}
          <div className="w-[463px] shrink-0 p-6">
            <PhonePreview />
          </div>
        </div>
      </div>
    </div>
  );
}

function TypeCard({
  type,
  isSelected,
  onSelect,
  onProceed,
}: {
  type: QRTypeItem;
  isSelected: boolean;
  onSelect: () => void;
  onProceed: () => void;
}) {
  return (
    <button
      onClick={() => {
        updateDraft({ type: type.label });
      onSelect();
      onProceed();
      }}
      className={`w-full flex items-center gap-4 p-4 rounded-lg border text-left transition-all group ${
        isSelected
          ? "bg-[#edf1f9] border-[#edf1f9]"
          : "border-[#edf1f9] hover:bg-[#f5f9ff] hover:border-[#009de2]"
      }`}
    >
      <span className="text-[#45546c] group-hover:text-[#009de2] transition-colors">
        {type.icon}
      </span>
      <div className="flex flex-col gap-1 min-w-0">
        <span className="text-[16px] text-[#3f3f3f] leading-none whitespace-nowrap">{type.label}</span>
        <span className="text-[12px] text-[#45546c]">{type.description}</span>
      </div>
    </button>
  );
}
