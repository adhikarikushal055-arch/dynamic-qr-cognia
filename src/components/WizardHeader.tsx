import { useNavigate } from "react-router-dom";

type Step = { label: string; number: string };

const STEPS: Step[] = [
  { number: "01", label: "QR Type" },
  { number: "02", label: "Content" },
  { number: "03", label: "Design" },
];

interface Props {
  currentStep: number; // 0-based
  onBack?: () => void;
  onNext?: () => void;
}

export default function WizardHeader({ currentStep, onBack }: Props) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) return onBack();
    navigate(-1);
  };

  return (
    <header className="fixed top-0 left-[235px] right-0 h-[68px] bg-white border-b border-[#edf1f9] flex items-center justify-between px-10 z-10">
      <button
        onClick={handleBack}
        className="flex items-center gap-1 text-[12px] text-[#3f3f3f] font-medium hover:opacity-70 transition-opacity"
      >
        <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
          <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Go Back
      </button>

      <div className="flex items-center gap-0">
        {STEPS.map((step, i) => {
          const isActive = i === currentStep;
          const isPast = i < currentStep;
          return (
            <div key={step.label} className="flex items-center">
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-[14px] font-medium transition-colors ${
                  isActive
                    ? "bg-[#daf4ff] text-[#1e1e1e]"
                    : isPast
                    ? "text-[#009de2]"
                    : "text-[#3f3f3f]"
                }`}
              >
                {isActive && <span>{step.number}</span>}
                <span>{step.label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <svg viewBox="0 0 24 2" fill="none" className="w-6 mx-0" xmlns="http://www.w3.org/2000/svg">
                  <line x1="0" y1="1" x2="24" y2="1" stroke="#d1d3d7" strokeWidth="1" />
                </svg>
              )}
            </div>
          );
        })}
      </div>

      {/* spacer to balance the back button */}
      <div className="w-[100px]" />
    </header>
  );
}
