import { useState } from "react";
import Sidebar from "../components/Sidebar";
import {
  getDomains,
  addDomain,
  updateDomain,
  deleteDomain,
  setDefaultDomain,
  dnsParts,
  isValidDomain,
  CNAME_TARGET,
  APEX_IP,
} from "../store/domainStore";
import type { CustomDomain } from "../store/domainStore";

const SAMPLE_SLUG = "a9kL2p";

export default function DomainsPage() {
  const [domains, setDomains] = useState<CustomDomain[]>(getDomains());
  const [modal, setModal] = useState<{ open: boolean; resume: CustomDomain | null }>({
    open: false,
    resume: null,
  });

  const refresh = () => setDomains(getDomains());

  const openAdd = () => setModal({ open: true, resume: null });
  const openResume = (d: CustomDomain) => setModal({ open: true, resume: d });
  const closeModal = () => {
    setModal({ open: false, resume: null });
    refresh();
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar />
      <main className="ml-[235px] flex-1 overflow-y-auto">
        {/* Top bar */}
        <div className="sticky top-0 bg-white border-b border-[#edf1f9] h-[68px] flex items-center justify-between px-10 z-10">
          <h1 className="font-aileron text-[20px] text-[#1e1e1e]">Custom domains</h1>
          {domains.length > 0 && (
            <button
              onClick={openAdd}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium rounded-lg transition-colors"
            >
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                <path d="M8 3v10M3 8h10" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              Add domain
            </button>
          )}
        </div>

        <div className="px-10 py-8 max-w-[920px]">
          {/* Hero */}
          <div className="bg-[#f4f6fa] rounded-2xl p-8 mb-8">
            <div className="flex items-start gap-4 max-w-[760px]">
              <div className="w-11 h-11 rounded-xl bg-[#fef3c7] flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-[#d97706]">
                  <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
                  <ellipse cx="12" cy="12" rx="4" ry="9.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M2.5 9h19M2.5 15h19" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
              <div>
                <h2 className="font-aileron text-[24px] text-[#1e1e1e] mb-2">
                  Turn every QR scan into a branded experience
                </h2>
                <p className="text-[15px] text-[#45546c] leading-relaxed">
                  Use your own domain across QR codes and short links to increase trust, strengthen
                  brand recall, and drive up to 2.3× more clicks.
                </p>
              </div>
            </div>

            {/* Before / after */}
            <div className="flex items-center gap-4 mt-7 flex-wrap">
              <div className="flex-1 min-w-[260px] border border-dashed border-[#cbd5e1] rounded-xl px-5 py-4 bg-white/40">
                <p className="text-[11px] font-semibold tracking-wide text-[#94a3b8] uppercase mb-1.5">
                  Generic short link
                </p>
                <p className="flex items-center gap-2 text-[15px] text-[#94a3b8] line-through font-mono">
                  <span className="text-[#cbd5e1]">✕</span> qrgen.app/{SAMPLE_SLUG}
                </p>
              </div>
              <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-[#16a34a] shrink-0">
                <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="flex-1 min-w-[260px] border-2 border-[#bbf7d0] rounded-xl px-5 py-4 bg-[#f0fdf4]">
                <p className="text-[11px] font-semibold tracking-wide text-[#16a34a] uppercase mb-1.5">
                  Your branded domain
                </p>
                <p className="flex items-center gap-2 text-[15px] text-[#1e1e1e] font-mono">
                  <span className="text-[#16a34a]">✓</span> go.brand.com/{SAMPLE_SLUG}
                </p>
              </div>
            </div>

            {domains.length === 0 && (
              <div className="flex items-center gap-3 mt-7">
                <button
                  onClick={openAdd}
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium rounded-lg transition-colors"
                >
                  <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                    <path d="M8 3v10M3 8h10" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  Add domain
                </button>
                <button className="px-5 py-2.5 bg-white border border-[#e2e8f0] text-[#1e1e1e] text-[14px] font-medium rounded-lg hover:bg-[#f8fafc] transition-colors">
                  Contact us
                </button>
              </div>
            )}
          </div>

          {/* Domain list */}
          {domains.length > 0 && (
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-medium text-[#45546c]">
                Your domains ({domains.length})
              </p>
              {domains.map((d) => (
                <DomainCard
                  key={d.id}
                  domain={d}
                  onChanged={refresh}
                  onVerify={() => openResume(d)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {modal.open && (
        <AddDomainModal resume={modal.resume} onClose={closeModal} />
      )}
    </div>
  );
}

/* ── Domain card ──────────────────────────────────────────────── */
function DomainCard({
  domain,
  onChanged,
  onVerify,
}: {
  domain: CustomDomain;
  onChanged: () => void;
  onVerify: () => void;
}) {
  const [editingFallback, setEditingFallback] = useState(false);
  const [fallback, setFallback] = useState(domain.fallbackUrl);
  const active = domain.status === "active";

  return (
    <div className="border border-[#e7ecf4] rounded-xl p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-[#f0faff] flex items-center justify-center shrink-0 text-[#009de2]">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
              <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
              <ellipse cx="12" cy="12" rx="4" ry="9.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M2.5 9h19M2.5 15h19" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-[16px] font-medium text-[#1e1e1e] truncate font-mono">{domain.domain}</p>
              {domain.isDefault && (
                <span className="text-[11px] font-medium bg-[#eef2ff] text-[#4f6bed] px-2 py-0.5 rounded-full shrink-0">
                  Default
                </span>
              )}
            </div>
            <p className="text-[13px] text-[#45546c] mt-0.5">Applies to {domain.scope}</p>
          </div>
        </div>
        <StatusBadge active={active} ssl={domain.sslIssued} />
      </div>

      {/* Branded preview / DNS prompt */}
      {active ? (
        <div className="flex items-center gap-2 bg-[#f8fafc] rounded-lg px-4 py-2.5">
          <span className="text-[12px] text-[#45546c]">Branded link</span>
          <span className="text-[13px] font-mono text-[#1e1e1e] truncate">
            https://{domain.domain}/{SAMPLE_SLUG}
          </span>
          <button
            onClick={() => navigator.clipboard.writeText(`https://${domain.domain}/${SAMPLE_SLUG}`)}
            className="ml-auto text-[12px] font-medium text-[#009de2] hover:opacity-70 shrink-0"
          >
            Copy
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3 bg-[#fffbeb] border border-[#fde68a] rounded-lg px-4 py-3">
          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#d97706] shrink-0">
            <path d="M8 1.5l6.5 11.5h-13L8 1.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M8 6.5v3M8 11.5v.01" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <p className="text-[13px] text-[#92400e] flex-1">
            DNS records not verified yet. Add them at your provider, then verify.
          </p>
          <button
            onClick={onVerify}
            className="text-[13px] font-medium text-[#009de2] hover:opacity-70 shrink-0"
          >
            View & verify
          </button>
        </div>
      )}

      {/* Fallback page */}
      <div className="flex items-center gap-3">
        <span className="text-[13px] text-[#45546c] shrink-0">Default fallback page</span>
        {editingFallback ? (
          <>
            <input
              value={fallback}
              onChange={(e) => setFallback(e.target.value)}
              className="flex-1 min-w-0 border border-[#009de2] rounded-lg px-3 py-1.5 text-[13px] font-mono text-[#1e1e1e] outline-none"
            />
            <button
              onClick={() => {
                updateDomain(domain.id, { fallbackUrl: fallback });
                setEditingFallback(false);
                onChanged();
              }}
              className="text-[13px] font-medium text-[#009de2] shrink-0"
            >
              Save
            </button>
          </>
        ) : (
          <>
            <span className="flex-1 min-w-0 text-[13px] font-mono text-[#1e1e1e] truncate">
              {domain.fallbackUrl}
            </span>
            <button
              onClick={() => setEditingFallback(true)}
              className="text-[13px] font-medium text-[#009de2] hover:opacity-70 shrink-0"
            >
              Edit
            </button>
          </>
        )}
      </div>

      {/* Footer actions */}
      <div className="flex items-center gap-4 pt-1 border-t border-[#f1f3f6]">
        {active && !domain.isDefault && (
          <button
            onClick={() => {
              setDefaultDomain(domain.id);
              onChanged();
            }}
            className="text-[13px] font-medium text-[#45546c] hover:text-[#1e1e1e] transition-colors pt-3"
          >
            Set as default
          </button>
        )}
        <button
          onClick={() => {
            if (window.confirm(`Remove ${domain.domain}?`)) {
              deleteDomain(domain.id);
              onChanged();
            }
          }}
          className="text-[13px] font-medium text-[#ef4444] hover:opacity-70 transition-opacity pt-3 ml-auto"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

function StatusBadge({ active, ssl }: { active: boolean; ssl: boolean }) {
  if (active) {
    return (
      <span className="flex items-center gap-1.5 text-[13px] font-medium bg-[#e7faef] text-[#084722] px-3 py-1 rounded-full shrink-0">
        <span className="w-2 h-2 rounded-full bg-[#16a34a]" />
        Active{ssl ? " · SSL" : ""}
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1.5 text-[13px] font-medium bg-[#fffbeb] text-[#92400e] px-3 py-1 rounded-full shrink-0">
      <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
      Pending DNS
    </span>
  );
}

/* ── Add domain modal (stepper) ───────────────────────────────── */
type Step = "input" | "dns" | "verifying" | "ssl" | "done";

function AddDomainModal({ resume, onClose }: { resume: CustomDomain | null; onClose: () => void }) {
  const [step, setStep] = useState<Step>(resume ? "dns" : "input");
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [domain, setDomain] = useState<CustomDomain | null>(resume);

  const handleAdd = () => {
    if (!isValidDomain(value)) {
      setError("Enter a valid domain like go.brand.com");
      return;
    }
    const created = addDomain(value);
    setDomain(created);
    setStep("dns");
  };

  const handleVerify = () => {
    setStep("verifying");
    // Simulate DNS propagation check, then SSL issuance.
    setTimeout(() => {
      setStep("ssl");
      setTimeout(() => {
        if (domain) updateDomain(domain.id, { status: "active", sslIssued: true });
        setStep("done");
      }, 1600);
    }, 2400);
  };

  const stepIndex = { input: 0, dns: 1, verifying: 2, ssl: 2, done: 3 }[step];

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-[560px] max-h-[90vh] overflow-y-auto shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#edf1f9]">
          <h2 className="text-[18px] font-semibold text-[#1e1e1e]">Add custom domain</h2>
          <button onClick={onClose} className="text-[#94a3b8] hover:text-[#1e1e1e]">
            <svg viewBox="0 0 16 16" fill="none" className="w-5 h-5">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Stepper */}
        <div className="flex items-center gap-2 px-6 py-4">
          {["Domain", "DNS records", "Verify", "Done"].map((label, i) => (
            <div key={label} className="flex items-center gap-2 flex-1">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-semibold shrink-0 ${
                  i < stepIndex
                    ? "bg-[#16a34a] text-white"
                    : i === stepIndex
                    ? "bg-[#009de2] text-white"
                    : "bg-[#edf1f9] text-[#94a3b8]"
                }`}
              >
                {i < stepIndex ? "✓" : i + 1}
              </span>
              <span className={`text-[12px] ${i <= stepIndex ? "text-[#1e1e1e]" : "text-[#94a3b8]"} hidden sm:block`}>
                {label}
              </span>
              {i < 3 && <span className="flex-1 h-px bg-[#edf1f9]" />}
            </div>
          ))}
        </div>

        <div className="px-6 pb-6">
          {step === "input" && (
            <div className="flex flex-col gap-4">
              <p className="text-[14px] text-[#45546c]">
                Enter a domain or subdomain you own. A subdomain like{" "}
                <span className="font-mono text-[#1e1e1e]">go.brand.com</span> is recommended.
              </p>
              <div>
                <input
                  autoFocus
                  value={value}
                  onChange={(e) => {
                    setValue(e.target.value);
                    setError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                  placeholder="go.brand.com"
                  className={`w-full border rounded-lg px-4 py-3 text-[15px] font-mono outline-none transition-colors ${
                    error ? "border-[#ef4444]" : "border-[#e2e8f0] focus:border-[#009de2]"
                  }`}
                />
                {error && <p className="text-[12px] text-[#ef4444] mt-1.5">{error}</p>}
              </div>
              <button
                onClick={handleAdd}
                className="w-full bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium py-3 rounded-lg transition-colors"
              >
                Continue
              </button>
            </div>
          )}

          {step === "dns" && domain && <DnsStep domain={domain} onVerify={handleVerify} />}

          {(step === "verifying" || step === "ssl") && (
            <div className="flex flex-col items-center text-center py-8 gap-4">
              <div className="w-12 h-12 border-4 border-[#e2e8f0] border-t-[#009de2] rounded-full animate-spin" />
              <div>
                <p className="text-[16px] font-medium text-[#1e1e1e]">
                  {step === "verifying" ? "Checking DNS records…" : "Issuing SSL certificate…"}
                </p>
                <p className="text-[13px] text-[#45546c] mt-1">
                  {step === "verifying"
                    ? "Looking up your CNAME and verification records."
                    : "Securing your domain with HTTPS. Almost there."}
                </p>
              </div>
            </div>
          )}

          {step === "done" && domain && (
            <div className="flex flex-col items-center text-center py-6 gap-4">
              <div className="w-14 h-14 rounded-full bg-[#e7faef] flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-[#16a34a]">
                  <path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="text-[18px] font-semibold text-[#1e1e1e]">Domain verified & live</p>
                <p className="text-[14px] text-[#45546c] mt-1">
                  <span className="font-mono text-[#1e1e1e]">{domain.domain}</span> is active with SSL.
                  Your branded links are ready.
                </p>
              </div>
              <div className="w-full bg-[#f8fafc] rounded-lg px-4 py-3 text-left">
                <p className="text-[12px] text-[#45546c] mb-1">Example branded link</p>
                <p className="text-[14px] font-mono text-[#1e1e1e]">
                  https://{domain.domain}/{SAMPLE_SLUG}
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-full bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium py-3 rounded-lg transition-colors"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── DNS instructions step ────────────────────────────────────── */
function DnsStep({ domain, onVerify }: { domain: CustomDomain; onVerify: () => void }) {
  const { host, apex } = dnsParts(domain.domain);
  const records = apex
    ? [
        { type: "A", name: "@", value: APEX_IP },
        { type: "TXT", name: "_qrgen-challenge", value: domain.verifyToken },
      ]
    : [
        { type: "CNAME", name: host, value: CNAME_TARGET },
        { type: "TXT", name: `_qrgen-challenge.${host}`, value: domain.verifyToken },
      ];

  return (
    <div className="flex flex-col gap-4">
      <p className="text-[14px] text-[#45546c]">
        Add these records in your DNS provider for{" "}
        <span className="font-mono text-[#1e1e1e]">{domain.domain}</span>. Changes can take a few
        minutes to propagate.
      </p>

      <div className="border border-[#e7ecf4] rounded-lg overflow-hidden">
        <div className="grid grid-cols-[70px_1fr_auto] gap-3 px-4 py-2.5 bg-[#f8fafc] text-[11px] font-semibold uppercase tracking-wide text-[#94a3b8]">
          <span>Type</span>
          <span>Name / Host</span>
          <span>Value</span>
        </div>
        {records.map((r, i) => (
          <div
            key={i}
            className="grid grid-cols-[70px_1fr_auto] gap-3 px-4 py-3 items-center border-t border-[#f1f3f6]"
          >
            <span className="text-[12px] font-semibold text-[#1e1e1e]">{r.type}</span>
            <span className="text-[12px] font-mono text-[#45546c] truncate">{r.name}</span>
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[12px] font-mono text-[#1e1e1e] truncate max-w-[180px]">{r.value}</span>
              <button
                onClick={() => navigator.clipboard.writeText(r.value)}
                className="text-[#009de2] hover:opacity-70 shrink-0"
                title="Copy value"
              >
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                  <rect x="5" y="5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
                  <path d="M3 11V3h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-start gap-2 text-[12px] text-[#45546c] bg-[#f0faff] rounded-lg px-3 py-2.5">
        <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#009de2] shrink-0 mt-0.5">
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M8 7.5v3.5M8 5v.01" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
        <span>
          The TXT record proves ownership. The {apex ? "A" : "CNAME"} record routes traffic to QRgen,
          which auto-provisions SSL once verified.
        </span>
      </div>

      <button
        onClick={onVerify}
        className="w-full bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium py-3 rounded-lg transition-colors"
      >
        I've added the records — Verify domain
      </button>
    </div>
  );
}
