import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import QRCode from "qrcode";
import Sidebar from "../components/Sidebar";
import { clearDraft, updateDraft } from "../store/qrStore";
import type { QRDesign } from "../store/qrStore";
import { getSavedTemplates, deleteSavedTemplate } from "../store/templateStore";

/* ── Template model ───────────────────────────────────────────── */
type Frame =
  | { kind: "none" }
  | { kind: "bottom"; label: string }
  | { kind: "top"; label: string }
  | { kind: "rounded"; label: string };

interface Template {
  id: string;
  name: string;
  categories: string[];
  pro?: boolean;
  custom?: boolean;
  design: QRDesign;
  accent: string; // frame / label color
  frame: Frame;
}

const TEMPLATES: Template[] = [
  {
    id: "classic-black",
    name: "Classic",
    categories: ["Popular", "Business"],
    design: { pattern: "squares", fgColor: "#1e1e1e", bgColor: "#ffffff", cornerStyle: "square", logoUrl: null },
    accent: "#1e1e1e",
    frame: { kind: "bottom", label: "SCAN ME" },
  },
  {
    id: "ocean-dots",
    name: "Ocean",
    categories: ["Popular", "Marketing"],
    design: { pattern: "dots", fgColor: "#009de2", bgColor: "#ffffff", cornerStyle: "dot", logoUrl: null },
    accent: "#009de2",
    frame: { kind: "rounded", label: "SCAN ME" },
  },
  {
    id: "midnight",
    name: "Midnight",
    categories: ["Popular", "Business"],
    pro: true,
    design: { pattern: "rounded", fgColor: "#f8fafc", bgColor: "#0f172a", cornerStyle: "rounded", logoUrl: null },
    accent: "#0f172a",
    frame: { kind: "bottom", label: "SCAN ME" },
  },
  {
    id: "sunset",
    name: "Sunset",
    categories: ["Marketing", "Events"],
    design: { pattern: "dots", fgColor: "#f97316", bgColor: "#fff7ed", cornerStyle: "dot", logoUrl: null },
    accent: "#f97316",
    frame: { kind: "top", label: "SCAN FOR MORE" },
  },
  {
    id: "forest",
    name: "Forest",
    categories: ["Business", "Restaurants"],
    design: { pattern: "rounded", fgColor: "#15803d", bgColor: "#f0fdf4", cornerStyle: "rounded", logoUrl: null },
    accent: "#15803d",
    frame: { kind: "rounded", label: "VIEW MENU" },
  },
  {
    id: "royal",
    name: "Royal",
    categories: ["Business", "Events"],
    pro: true,
    design: { pattern: "rounded", fgColor: "#6d28d9", bgColor: "#faf5ff", cornerStyle: "rounded", logoUrl: null },
    accent: "#6d28d9",
    frame: { kind: "bottom", label: "SCAN ME" },
  },
  {
    id: "ruby",
    name: "Ruby",
    categories: ["Marketing", "Restaurants"],
    design: { pattern: "squares", fgColor: "#dc2626", bgColor: "#ffffff", cornerStyle: "square", logoUrl: null },
    accent: "#dc2626",
    frame: { kind: "top", label: "GET 20% OFF" },
  },
  {
    id: "minimal",
    name: "Minimal",
    categories: ["Popular", "Personal"],
    design: { pattern: "dots", fgColor: "#1e1e1e", bgColor: "#ffffff", cornerStyle: "dot", logoUrl: null },
    accent: "#1e1e1e",
    frame: { kind: "none" },
  },
  {
    id: "navy-card",
    name: "Navy Card",
    categories: ["Business", "Personal"],
    design: { pattern: "rounded", fgColor: "#003399", bgColor: "#f5f9ff", cornerStyle: "rounded", logoUrl: null },
    accent: "#003399",
    frame: { kind: "rounded", label: "MY CONTACT" },
  },
  {
    id: "rose",
    name: "Rose",
    categories: ["Events", "Personal"],
    pro: true,
    design: { pattern: "dots", fgColor: "#db2777", bgColor: "#fdf2f8", cornerStyle: "dot", logoUrl: null },
    accent: "#db2777",
    frame: { kind: "bottom", label: "YOU'RE INVITED" },
  },
  {
    id: "teal",
    name: "Teal",
    categories: ["Marketing", "Business"],
    design: { pattern: "rounded", fgColor: "#0d9488", bgColor: "#f0fdfa", cornerStyle: "rounded", logoUrl: null },
    accent: "#0d9488",
    frame: { kind: "rounded", label: "SCAN ME" },
  },
  {
    id: "amber",
    name: "Amber",
    categories: ["Restaurants", "Marketing"],
    design: { pattern: "squares", fgColor: "#b45309", bgColor: "#fffbeb", cornerStyle: "square", logoUrl: null },
    accent: "#b45309",
    frame: { kind: "top", label: "ORDER NOW" },
  },
];

const CATEGORIES = [
  "All",
  "My Templates",
  "Popular",
  "Business",
  "Marketing",
  "Restaurants",
  "Events",
  "Personal",
];

/* ── QR canvas ────────────────────────────────────────────────── */
function TemplateQR({ design, size = 150 }: { design: QRDesign; size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    QRCode.toCanvas(ref.current, "https://qrgen.app/template", {
      width: size,
      margin: 1,
      color: { dark: design.fgColor, light: design.bgColor },
    });
  }, [design, size]);
  return <canvas ref={ref} width={size} height={size} style={{ display: "block" }} />;
}

/* ── Template card ────────────────────────────────────────────── */
function TemplateCard({ tpl, onUse, onDelete }: { tpl: Template; onUse: () => void; onDelete?: () => void }) {
  const { frame, accent, design } = tpl;

  return (
    <div className="group bg-white rounded-2xl border border-[#edf1f9] overflow-hidden flex flex-col shadow-sm hover:shadow-md hover:border-[#dce2ed] transition-all">
      {/* Preview */}
      <div className="relative flex items-center justify-center p-6 bg-[#f8fafc] min-h-[220px]">
        {tpl.pro && (
          <span className="absolute top-3 left-3 z-10 bg-[#1e1e1e] text-white text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-md">
            PRO
          </span>
        )}
        {tpl.custom && (
          <span className="absolute top-3 left-3 z-10 bg-[#009de2] text-white text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-md">
            CUSTOM
          </span>
        )}
        {onDelete && (
          <button
            onClick={onDelete}
            className="absolute top-2.5 right-2.5 z-10 p-1.5 rounded-lg bg-white/90 text-[#ef4444] opacity-0 group-hover:opacity-100 hover:bg-[#fef2f2] transition-all"
            title="Delete template"
          >
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <path d="M2 4h12M5 4V3h6v1M6 7v5M10 7v5M3 4l1 9h8l1-9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}

        {/* Framed QR */}
        <div
          className="rounded-2xl overflow-hidden shadow-sm"
          style={{
            backgroundColor: frame.kind === "none" ? "transparent" : accent,
            padding: frame.kind === "none" ? 0 : frame.kind === "rounded" ? 8 : 0,
          }}
        >
          {frame.kind === "top" && (
            <div className="text-center py-1.5 text-[11px] font-bold tracking-widest text-white">
              {frame.label}
            </div>
          )}
          <div
            className="overflow-hidden"
            style={{
              backgroundColor: design.bgColor,
              borderRadius: frame.kind === "rounded" ? 12 : 0,
            }}
          >
            <TemplateQR design={design} size={150} />
          </div>
          {(frame.kind === "bottom" || frame.kind === "rounded") && (
            <div
              className="text-center py-1.5 text-[11px] font-bold tracking-widest text-white"
              style={{ marginTop: frame.kind === "rounded" ? 6 : 0 }}
            >
              {frame.label}
            </div>
          )}
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[#0f172a]/0 group-hover:bg-[#0f172a]/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
          <button
            onClick={onUse}
            className="bg-white text-[#1e1e1e] text-[14px] font-semibold px-5 py-2.5 rounded-lg shadow-lg hover:bg-[#f5f9ff] transition-colors translate-y-1 group-hover:translate-y-0 transition-transform"
          >
            Use template
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-[#edf1f9]">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full border border-[#edf1f9]" style={{ backgroundColor: accent }} />
          <span className="text-[14px] font-medium text-[#1e1e1e]">{tpl.name}</span>
        </div>
        <button
          onClick={onUse}
          className="text-[13px] font-medium text-[#009de2] hover:text-[#0088c7] transition-colors"
        >
          Use
        </button>
      </div>
    </div>
  );
}

/* ── Templates Page ───────────────────────────────────────────── */
export default function TemplatesPage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [customTemplates, setCustomTemplates] = useState<Template[]>([]);

  const loadCustom = () => {
    setCustomTemplates(
      getSavedTemplates().map((t) => ({
        id: t.id,
        name: t.name,
        categories: ["My Templates"],
        custom: true,
        design: t.design,
        accent: t.accent,
        frame: { kind: "bottom", label: t.label } as Frame,
      }))
    );
  };

  useEffect(() => {
    loadCustom();
  }, []);

  const allTemplates = [...customTemplates, ...TEMPLATES];

  const filtered = allTemplates.filter((t) => {
    const matchCat = activeCategory === "All" || t.categories.includes(activeCategory);
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleUse = (tpl: Template) => {
    clearDraft();
    updateDraft({
      design: tpl.design,
      name: `${tpl.name} QR`,
      fromTemplate: true,
      templateName: tpl.name,
    });
    navigate("/create/type");
  };

  const handleDelete = (id: string) => {
    deleteSavedTemplate(id);
    loadCustom();
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      <Sidebar />
      <main className="ml-[235px] flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-[#edf1f9] h-[68px] flex items-center justify-between px-10 shrink-0">
          <h1
            className="text-[20px] font-semibold text-[#1e1e1e]"
            style={{ fontFamily: "Aileron, DM Sans, sans-serif" }}
          >
            Templates
          </h1>
          <div className="flex items-center gap-2 bg-[#f8f8f8] px-3 py-2 rounded-lg border border-[#edf1f9]">
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#45546c] shrink-0">
              <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.3" />
              <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Search templates..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-[14px] text-[#3f3f3f] outline-none placeholder-[#45546c] w-[180px]"
            />
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-10 py-8">
          {/* Intro */}
          <div className="mb-6">
            <h2
              className="text-[18px] font-semibold text-[#1e1e1e] mb-1"
              style={{ fontFamily: "Aileron, DM Sans, sans-serif" }}
            >
              Start with a template
            </h2>
            <p className="text-[14px] text-[#45546c]">
              Pick a ready-made design and customize it to fit your brand.
            </p>
          </div>

          {/* Category pills */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-[14px] transition-colors ${
                  activeCategory === cat
                    ? "bg-[#009de2] text-white"
                    : "bg-white border border-[#edf1f9] text-[#3f3f3f] hover:bg-[#f5f9ff]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-[14px] text-[#45546c]">
              No templates match "<strong>{search}</strong>"
            </div>
          ) : (
            <div
              className="grid gap-5"
              style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}
            >
              {filtered.map((tpl) => (
                <TemplateCard
                  key={tpl.id}
                  tpl={tpl}
                  onUse={() => handleUse(tpl)}
                  onDelete={tpl.custom ? () => handleDelete(tpl.id) : undefined}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
