import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import WizardHeader from "../components/WizardHeader";
import TemplateBanner from "../components/TemplateBanner";
import QRCanvas from "../components/QRCanvas";
import { getDraft, updateDraft, saveQRCode } from "../store/qrStore";
import type { QRDesign } from "../store/qrStore";

const DEFAULT_DESIGN: QRDesign = {
  pattern: "squares",
  fgColor: "#000000",
  bgColor: "#ffffff",
  cornerStyle: "square",
  logoUrl: null,
};

const PATTERNS: { id: QRDesign["pattern"]; label: string }[] = [
  { id: "squares", label: "Squares" },
  { id: "dots", label: "Dots" },
  { id: "rounded", label: "Rounded" },
];

const CORNER_STYLES: { id: QRDesign["cornerStyle"]; label: string }[] = [
  { id: "square", label: "Square" },
  { id: "rounded", label: "Rounded" },
  { id: "dot", label: "Dot" },
];

const PRESET_COLORS = [
  "#000000", "#1e1e1e", "#003399", "#009de2",
  "#10b981", "#f59e0b", "#ef4444", "#8b5cf6",
];

export default function QRDesignPage() {
  const navigate = useNavigate();
  const draft = getDraft();
  // Pre-fill from the draft so a template (or a return visit) keeps its design.
  const [design, setDesign] = useState<QRDesign>(draft.design ?? DEFAULT_DESIGN);

  const update = (partial: Partial<QRDesign>) =>
    setDesign((d) => {
      const next = { ...d, ...partial };
      updateDraft({ design: next });
      return next;
    });

  const handleSave = () => {
    const qr = saveQRCode({
      name: draft.name || "My QR Code",
      type: draft.type || "Website",
      url: draft.url || "https://qrgen.app",
      design,
      status: "active",
    });
    updateDraft({ design });
    navigate(`/qr/${qr.id}`);
  };

  const previewUrl = draft.url || "https://qrgen.app";

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar />
      <div className="ml-[235px] flex-1 flex flex-col overflow-hidden">
        <WizardHeader currentStep={2} />

        <div className="flex flex-1 overflow-hidden pt-[68px]">
          {/* Left: design controls */}
          <div className="flex-1 overflow-y-auto px-10 py-8">
            <div className="max-w-[560px]">
              <TemplateBanner />
              <div className="mb-6">
                <h1
                  className="text-[20px] font-semibold text-[#1e1e1e] leading-none mb-2"
                  style={{ fontFamily: "Aileron, DM Sans, sans-serif" }}
                >
                  Design your QR Code
                </h1>
                <p className="text-[14px] text-[#45546c]">
                  Customize the look and feel of your QR code
                </p>
              </div>

              <div className="flex flex-col gap-6">
                {/* Pattern */}
                <div className="border border-[#edf1f9] rounded-lg p-4 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-[#45546c] shrink-0">
                      <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    <div>
                      <p className="text-[16px] text-[#3f3f3f]">QR Pattern</p>
                      <p className="text-[12px] text-[#45546c]">Choose the shape of the QR code modules</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    {PATTERNS.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => update({ pattern: p.id })}
                        className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                          design.pattern === p.id
                            ? "border-[#009de2] bg-[#f0faff]"
                            : "border-[#edf1f9] hover:border-[#c0d8e8]"
                        }`}
                      >
                        <PatternIcon type={p.id} color={design.fgColor} />
                        <span className="text-[12px] text-[#3f3f3f]">{p.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Colors */}
                <div className="border border-[#edf1f9] rounded-lg p-4 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-[#45546c] shrink-0">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M12 3C12 3 7 8 7 12a5 5 0 0010 0c0-4-5-9-5-9z" fill="currentColor" opacity="0.3" />
                    </svg>
                    <div>
                      <p className="text-[16px] text-[#3f3f3f]">Colors</p>
                      <p className="text-[12px] text-[#45546c]">Set foreground and background colors</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    {/* Foreground */}
                    <div className="flex flex-col gap-2 flex-1">
                      <p className="text-[12px] font-medium text-[#45546c]">Foreground</p>
                      <div className="flex gap-2 flex-wrap">
                        {PRESET_COLORS.map((c) => (
                          <button
                            key={c}
                            onClick={() => update({ fgColor: c })}
                            style={{ backgroundColor: c }}
                            className={`w-7 h-7 rounded-full border-2 transition-all ${
                              design.fgColor === c ? "border-[#009de2] scale-110" : "border-transparent"
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={design.fgColor}
                          onChange={(e) => update({ fgColor: e.target.value })}
                          className="w-8 h-8 rounded cursor-pointer border border-[#edf1f9]"
                        />
                        <input
                          type="text"
                          value={design.fgColor}
                          onChange={(e) => update({ fgColor: e.target.value })}
                          className="flex-1 bg-[#f8f8f8] text-[14px] text-[#3f3f3f] px-3 py-2 rounded-lg outline-none border border-transparent focus:border-[#009de2]"
                        />
                      </div>
                    </div>

                    {/* Background */}
                    <div className="flex flex-col gap-2 flex-1">
                      <p className="text-[12px] font-medium text-[#45546c]">Background</p>
                      <div className="flex gap-2 flex-wrap">
                        {["#ffffff", "#f8f8f8", "#edf1f9", "#daf4ff", "#fff9e3", "#f0fdf4", "#fef2f2", "#faf5ff"].map((c) => (
                          <button
                            key={c}
                            onClick={() => update({ bgColor: c })}
                            style={{ backgroundColor: c }}
                            className={`w-7 h-7 rounded-full border-2 transition-all ${
                              design.bgColor === c ? "border-[#009de2] scale-110" : "border-[#d1d3d7]"
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={design.bgColor}
                          onChange={(e) => update({ bgColor: e.target.value })}
                          className="w-8 h-8 rounded cursor-pointer border border-[#edf1f9]"
                        />
                        <input
                          type="text"
                          value={design.bgColor}
                          onChange={(e) => update({ bgColor: e.target.value })}
                          className="flex-1 bg-[#f8f8f8] text-[14px] text-[#3f3f3f] px-3 py-2 rounded-lg outline-none border border-transparent focus:border-[#009de2]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Corner Style */}
                <div className="border border-[#edf1f9] rounded-lg p-4 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-[#45546c] shrink-0">
                      <rect x="4" y="4" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="14" y="4" width="6" height="6" rx="3" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="7" cy="17" r="3" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="14" y="14" width="6" height="6" rx="0" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    <div>
                      <p className="text-[16px] text-[#3f3f3f]">Corner Style</p>
                      <p className="text-[12px] text-[#45546c]">Shape of the corner finder patterns</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    {CORNER_STYLES.map((cs) => (
                      <button
                        key={cs.id}
                        onClick={() => update({ cornerStyle: cs.id })}
                        className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                          design.cornerStyle === cs.id
                            ? "border-[#009de2] bg-[#f0faff]"
                            : "border-[#edf1f9] hover:border-[#c0d8e8]"
                        }`}
                      >
                        <CornerIcon type={cs.id} />
                        <span className="text-[12px] text-[#3f3f3f]">{cs.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={handleSave}
                  className="w-full bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium h-10 rounded-lg transition-colors"
                >
                  Generate & Save QR Code
                </button>
              </div>
            </div>
          </div>

          {/* Right: live preview */}
          <div className="w-[463px] shrink-0 p-6">
            <div className="bg-[#edf1f9] rounded-2xl h-full flex flex-col">
              <div className="flex items-center justify-between px-6 pt-6 pb-4 shrink-0">
                <span className="text-[16px] text-[#45546c]" style={{ fontFamily: "Aileron, DM Sans, sans-serif" }}>
                  Live Preview
                </span>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center gap-6 pb-8">
                <div
                  className="p-4 rounded-2xl shadow-lg"
                  style={{ backgroundColor: design.bgColor }}
                >
                  <QRCanvas value={previewUrl} design={design} size={200} />
                </div>
                <div className="text-center">
                  <p className="text-[14px] font-medium text-[#1e1e1e]">{draft.name || "My QR Code"}</p>
                  <p className="text-[12px] text-[#45546c] mt-1">{draft.type || "Website"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PatternIcon({ type, color }: { type: QRDesign["pattern"]; color: string }) {
  const c = color || "#000";
  if (type === "squares")
    return (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        {[0,14,28].map((x) =>
          [0,14,28].map((y) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="10" height="10" rx="0" fill={c} opacity="0.7" />
          ))
        )}
      </svg>
    );
  if (type === "dots")
    return (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        {[5,20,35].map((cx) =>
          [5,20,35].map((cy) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill={c} opacity="0.7" />
          ))
        )}
      </svg>
    );
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      {[0,14,28].map((x) =>
        [0,14,28].map((y) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="10" height="10" rx="3" fill={c} opacity="0.7" />
        ))
      )}
    </svg>
  );
}

function CornerIcon({ type }: { type: QRDesign["cornerStyle"] }) {
  if (type === "square")
    return (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <rect x="4" y="4" width="32" height="32" rx="0" stroke="#45546c" strokeWidth="4" fill="none" />
        <rect x="10" y="10" width="20" height="20" rx="0" fill="#45546c" opacity="0.4" />
      </svg>
    );
  if (type === "rounded")
    return (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <rect x="4" y="4" width="32" height="32" rx="8" stroke="#45546c" strokeWidth="4" fill="none" />
        <rect x="10" y="10" width="20" height="20" rx="4" fill="#45546c" opacity="0.4" />
      </svg>
    );
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <rect x="4" y="4" width="32" height="32" rx="16" stroke="#45546c" strokeWidth="4" fill="none" />
      <circle cx="20" cy="20" r="10" fill="#45546c" opacity="0.4" />
    </svg>
  );
}
