import { useState } from "react";
import { getDraft, updateDraft } from "../store/qrStore";

/**
 * Shown across the create wizard when the user entered the flow from a
 * Templates page design. Reassures them the QR style is already chosen and
 * lets them drop the template to start the design from scratch.
 */
export default function TemplateBanner() {
  const [dismissed, setDismissed] = useState(false);
  const draft = getDraft();
  if (dismissed || !draft.fromTemplate) return null;

  const startFromScratch = () => {
    updateDraft({ fromTemplate: false, templateName: undefined, design: undefined });
    setDismissed(true);
  };

  return (
    <div className="flex items-center gap-3 bg-[#f0faff] border border-[#cdeafe] rounded-lg px-4 py-3 mb-6">
      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0 text-[#009de2]">
        <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px]">
          <path d="M4 2.5h8a.5.5 0 01.5.5v10l-4.5-2.5L3.5 13V3a.5.5 0 01.5-.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[14px] font-medium text-[#1e1e1e] leading-snug">
          Using {draft.templateName ? `“${draft.templateName}”` : "a"} template design
        </p>
        <p className="text-[12px] text-[#45546c] leading-snug">
          Your QR style is already set — just pick a type and add your content. You can fine-tune the design at the last step.
        </p>
      </div>
      <button
        onClick={startFromScratch}
        className="shrink-0 text-[13px] font-medium text-[#45546c] hover:text-[#1e1e1e] underline underline-offset-2 transition-colors"
      >
        Start from scratch
      </button>
    </div>
  );
}
