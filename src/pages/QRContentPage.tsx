import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import WizardHeader from "../components/WizardHeader";
import TemplateBanner from "../components/TemplateBanner";
import PhonePreview from "../components/PhonePreview";
import { updateDraft, getDraft } from "../store/qrStore";

// ─── Icons ────────────────────────────────────────────────────────────────────

function ChevronDown({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronUp({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M18 15l-6-6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Shared components ────────────────────────────────────────────────────────

function InfoBox({ text }: { text: string }) {
  return (
    <div className="bg-[#fff9e3] flex gap-2 items-start p-4 rounded-lg">
      <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 shrink-0 mt-0.5 text-[#b08b00]">
        <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 5v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="8" cy="11" r="0.5" fill="currentColor" />
      </svg>
      <p className="text-[14px] text-[#45546c] leading-[1.4] flex-1">{text}</p>
    </div>
  );
}

function Toggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`relative w-9 h-5 rounded-full transition-colors ${enabled ? "bg-[#2563eb]" : "bg-[#d1d3d7]"}`}
    >
      <span
        className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
          enabled ? "translate-x-[18px]" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

function FieldLabel({ text, required }: { text: string; required?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[12px] font-medium text-[#45546c]">{text}</span>
      {required && <span className="text-[12px] font-medium text-[#e30000]">*</span>}
    </div>
  );
}

function FormInput({
  placeholder, value, onChange, disabled, type = "text", prefix,
}: {
  placeholder: string; value: string; onChange: (v: string) => void;
  disabled?: boolean; type?: string; prefix?: React.ReactNode;
}) {
  return (
    <div className={`flex items-center gap-2 h-[42px] px-3 rounded-lg w-full ${disabled ? "bg-[#d2d5da]" : "bg-[#f8f8f8]"}`}>
      {prefix}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="flex-1 text-[14px] text-[#3f3f3f] bg-transparent outline-none placeholder-[#3f3f3f] placeholder-opacity-50"
      />
    </div>
  );
}

function TextArea({ placeholder, value, onChange }: {
  placeholder: string; value: string; onChange: (v: string) => void;
}) {
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={3}
      className="bg-[#f8f8f8] w-full px-3 py-2.5 rounded-lg text-[14px] text-[#3f3f3f] outline-none placeholder-[#3f3f3f] placeholder-opacity-50 resize-none"
    />
  );
}

function SelectInput({ placeholder, value, onChange, options }: {
  placeholder: string; value: string; onChange: (v: string) => void; options: { label: string; value: string }[];
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-[#f8f8f8] w-full h-[42px] px-3 rounded-lg text-[14px] text-[#3f3f3f] outline-none cursor-pointer"
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown className="w-4 h-4 text-[#45546c] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
    </div>
  );
}

function SectionDivider() {
  return <div className="border-t border-[#edf1f9] w-full" />;
}

// ─── Shared accordion sections ────────────────────────────────────────────────

function SchedulingSection() {
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  return (
    <div className="border border-[#edf1f9] rounded-lg p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-[#45546c] shrink-0">
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <p className="text-[16px] text-[#3f3f3f]">Date and Time Scheduling</p>
            <p className="text-[12px] text-[#45546c]">Create time ranges and apply them to your QR codes.</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Toggle enabled={enabled} onToggle={() => setEnabled(!enabled)} />
          <button onClick={() => setOpen(!open)}>
            {open ? <ChevronUp /> : <ChevronDown className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <>
          <SectionDivider />
          <div className="flex flex-col gap-1">
            <FieldLabel text="Name" />
            <FormInput placeholder="Write the name of time range" value={name} onChange={setName} disabled={!enabled} />
          </div>
          <div className="flex gap-4">
            <div className="flex flex-col gap-1 flex-1">
              <FieldLabel text="Days" />
              <SelectInput
                placeholder="Select"
                value=""
                onChange={() => {}}
                options={[
                  { label: "Mon–Fri", value: "weekdays" },
                  { label: "Sat–Sun", value: "weekends" },
                  { label: "Every day", value: "daily" },
                ]}
              />
            </div>
            <div className="flex flex-col gap-1 w-[130px]">
              <FieldLabel text="Start" />
              <SelectInput placeholder="08:00 am" value="" onChange={() => {}} options={[
                { label: "08:00 am", value: "08:00" },
                { label: "09:00 am", value: "09:00" },
              ]} />
            </div>
            <div className="flex flex-col gap-1 w-[130px]">
              <FieldLabel text="End" />
              <SelectInput placeholder="08:00 pm" value="" onChange={() => {}} options={[
                { label: "06:00 pm", value: "18:00" },
                { label: "08:00 pm", value: "20:00" },
              ]} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function ManageConfigSection({ project, setProject }: { project: string; setProject: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const [projectOpen, setProjectOpen] = useState(true);
  const [domainOpen, setDomainOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [passwordEnabled, setPasswordEnabled] = useState(false);

  return (
    <div className="border border-[#edf1f9] rounded-lg p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-[#45546c] shrink-0">
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 8v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <p className="text-[16px] text-[#3f3f3f]">Manage Configuration</p>
            <p className="text-[12px] text-[#45546c]">Customized settings to optimize your experience</p>
          </div>
        </div>
        <button onClick={() => setOpen(!open)}>
          {open ? <ChevronUp /> : <ChevronDown className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col">
          {/* Project */}
          <div className="border-t border-b border-[#edf1f9] py-4 flex flex-col gap-3">
            <button className="flex items-center gap-2" onClick={() => setProjectOpen(!projectOpen)}>
              {projectOpen ? <ChevronDown className="w-4 h-4 text-[#45546c]" /> : <ChevronRight className="w-4 h-4 text-[#45546c]" />}
              <span className="text-[14px] font-medium text-[#45546c]">Project</span>
            </button>
            {projectOpen && (
              <div className="pl-6 flex flex-col gap-1">
                <FieldLabel text="Select Project" />
                <SelectInput
                  placeholder="Select your project"
                  value={project}
                  onChange={setProject}
                  options={[
                    { label: "Marketing Campaign", value: "marketing" },
                    { label: "Product Launch", value: "product" },
                    { label: "Social Media", value: "social" },
                  ]}
                />
              </div>
            )}
          </div>

          {/* Domain */}
          <div className="border-b border-[#edf1f9] py-4 flex flex-col gap-3">
            <button className="flex items-start gap-2" onClick={() => setDomainOpen(!domainOpen)}>
              <ChevronDown className={`w-4 h-4 text-[#45546c] mt-0.5 transition-transform ${domainOpen ? "" : "-rotate-90"}`} />
              <div className="text-left">
                <p className="text-[14px] font-medium text-[#45546c]">Domain</p>
                <p className="text-[12px] text-[#45546c] mt-1">Add and configure a custom domain for your QR codes.</p>
              </div>
            </button>
            {domainOpen && (
              <div className="pl-6 flex flex-col gap-1">
                <FieldLabel text="Select Domain" />
                <SelectInput placeholder="qrgen.com" value="qrgen.com" onChange={() => {}} options={[
                  { label: "qrgen.com", value: "qrgen.com" },
                ]} />
              </div>
            )}
          </div>

          {/* Password */}
          <div className="pt-4 pb-2 flex flex-col gap-3">
            <button className="flex items-start gap-2" onClick={() => setPasswordOpen(!passwordOpen)}>
              <ChevronDown className={`w-4 h-4 text-[#45546c] mt-0.5 transition-transform ${passwordOpen ? "" : "-rotate-90"}`} />
              <div className="text-left">
                <p className="text-[14px] font-medium text-[#45546c]">Password</p>
                <p className="text-[12px] text-[#45546c] mt-1">Add access control — a password will be requested each time the QR is scanned.</p>
              </div>
            </button>
            {passwordOpen && (
              <div className="pl-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <div
                    onClick={() => setPasswordEnabled(!passwordEnabled)}
                    className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                      passwordEnabled ? "bg-[#2563eb] border-[#2563eb]" : "bg-white border-[#d2d5da]"
                    }`}
                  >
                    {passwordEnabled && (
                      <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                        <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span className="text-[14px] font-medium text-[#45546c]">Activate password to access the QR code</span>
                </label>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Type-specific forms ──────────────────────────────────────────────────────

const COUNTRY_CODES = [
  { label: "🇺🇸 +1 (US)", value: "+1" },
  { label: "🇬🇧 +44 (UK)", value: "+44" },
  { label: "🇮🇳 +91 (India)", value: "+91" },
  { label: "🇦🇺 +61 (Australia)", value: "+61" },
  { label: "🇨🇦 +1 (Canada)", value: "+1-CA" },
  { label: "🇩🇪 +49 (Germany)", value: "+49" },
  { label: "🇫🇷 +33 (France)", value: "+33" },
  { label: "🇧🇷 +55 (Brazil)", value: "+55" },
  { label: "🇲🇽 +52 (Mexico)", value: "+52" },
  { label: "🇿🇦 +27 (South Africa)", value: "+27" },
  { label: "🇳🇵 +977 (Nepal)", value: "+977" },
  { label: "🇦🇪 +971 (UAE)", value: "+971" },
];

const SOCIAL_PLATFORMS = [
  { label: "Instagram", value: "instagram", color: "#E1306C", handle: "@username", baseUrl: "instagram.com/" },
  { label: "Facebook", value: "facebook", color: "#1877F2", handle: "username or page name", baseUrl: "facebook.com/" },
  { label: "TikTok", value: "tiktok", color: "#010101", handle: "@username", baseUrl: "tiktok.com/@" },
  { label: "YouTube", value: "youtube", color: "#FF0000", handle: "channel name", baseUrl: "youtube.com/@" },
  { label: "LinkedIn", value: "linkedin", color: "#0A66C2", handle: "in/username", baseUrl: "linkedin.com/in/" },
  { label: "X (Twitter)", value: "x", color: "#000000", handle: "@username", baseUrl: "x.com/" },
  { label: "Pinterest", value: "pinterest", color: "#E60023", handle: "username", baseUrl: "pinterest.com/" },
  { label: "Snapchat", value: "snapchat", color: "#FFFC00", handle: "@username", baseUrl: "snapchat.com/add/" },
];

function WebsiteForm({
  data, onChange,
}: {
  data: {
    destinationUrl: string; customSlug: string; utmSource: string;
    utmMedium: string; utmCampaign: string; activeStatus: string;
  };
  onChange: (k: string, v: string) => void;
}) {
  const [utmOpen, setUtmOpen] = useState(false);
  const [slugOpen, setSlugOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      {/* Destination URL */}
      <div className="flex flex-col gap-2">
        <FieldLabel text="Destination URL" required />
        <FormInput
          placeholder="https://yourwebsite.com"
          value={data.destinationUrl}
          onChange={(v) => onChange("destinationUrl", v)}
        />
        <InfoBox text="This is the URL users will be redirected to when they scan your QR code." />
      </div>

      {/* Active/Inactive status */}
      <div className="flex flex-col gap-2">
        <FieldLabel text="Status" />
        <div className="flex gap-3">
          {(["active", "inactive"] as const).map((s) => (
            <button
              key={s}
              onClick={() => onChange("activeStatus", s)}
              className={`flex-1 h-[42px] rounded-lg border text-[14px] font-medium transition-all capitalize ${
                data.activeStatus === s
                  ? s === "active"
                    ? "bg-[#e8f7ee] border-[#2ecc71] text-[#1a7a40]"
                    : "bg-[#fef2f2] border-[#f87171] text-[#b91c1c]"
                  : "bg-[#f8f8f8] border-[#edf1f9] text-[#45546c] hover:border-[#009de2]"
              }`}
            >
              {s === "active" ? "🟢 Active" : "⏸ Inactive"}
            </button>
          ))}
        </div>
      </div>

      {/* Custom short slug */}
      <div className="border border-[#edf1f9] rounded-lg p-4 flex flex-col gap-3">
        <button className="flex items-center justify-between w-full" onClick={() => setSlugOpen(!slugOpen)}>
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 text-[#45546c]">
              <path d="M13 7l2-2a2 2 0 112.83 2.83l-3 3A2 2 0 0112 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M7 13l-2 2a2 2 0 01-2.83-2.83l3-3A2 2 0 018 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div className="text-left">
              <p className="text-[14px] font-medium text-[#3f3f3f]">Custom Short Slug</p>
              <p className="text-[12px] text-[#45546c]">Personalize your short link ending</p>
            </div>
          </div>
          {slugOpen ? <ChevronUp className="w-5 h-5 text-[#45546c]" /> : <ChevronDown className="w-5 h-5 text-[#45546c]" />}
        </button>
        {slugOpen && (
          <div className="flex flex-col gap-2">
            <FieldLabel text="Custom Slug" />
            <FormInput
              placeholder="my-brand"
              value={data.customSlug}
              onChange={(v) => onChange("customSlug", v)}
              prefix={<span className="text-[13px] text-[#45546c] shrink-0">qrgen.app/</span>}
            />
            <InfoBox text="Choose a memorable slug for your short link, e.g. qrgen.app/my-brand" />
          </div>
        )}
      </div>

      {/* UTM Parameters */}
      <div className="border border-[#edf1f9] rounded-lg p-4 flex flex-col gap-3">
        <button className="flex items-center justify-between w-full" onClick={() => setUtmOpen(!utmOpen)}>
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 text-[#45546c]">
              <rect x="2" y="2" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.5" />
              <path d="M6 7h8M6 10h5M6 13h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div className="text-left">
              <p className="text-[14px] font-medium text-[#3f3f3f]">UTM Parameters</p>
              <p className="text-[12px] text-[#45546c]">Track campaign performance in analytics</p>
            </div>
          </div>
          {utmOpen ? <ChevronUp className="w-5 h-5 text-[#45546c]" /> : <ChevronDown className="w-5 h-5 text-[#45546c]" />}
        </button>
        {utmOpen && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <FieldLabel text="UTM Source" />
              <FormInput placeholder="e.g. google, newsletter" value={data.utmSource} onChange={(v) => onChange("utmSource", v)} />
            </div>
            <div className="flex flex-col gap-1">
              <FieldLabel text="UTM Medium" />
              <FormInput placeholder="e.g. cpc, email, social" value={data.utmMedium} onChange={(v) => onChange("utmMedium", v)} />
            </div>
            <div className="flex flex-col gap-1">
              <FieldLabel text="UTM Campaign" />
              <FormInput placeholder="e.g. summer_sale, launch" value={data.utmCampaign} onChange={(v) => onChange("utmCampaign", v)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function WhatsAppForm({
  data, onChange,
}: {
  data: { countryCode: string; phoneNumber: string; whatsappMessage: string };
  onChange: (k: string, v: string) => void;
}) {
  const preview = data.phoneNumber
    ? `wa.me/${(data.countryCode || "+1").replace("+", "").replace("-CA", "")}${data.phoneNumber.replace(/\D/g, "")}`
    : null;

  return (
    <div className="flex flex-col gap-6">
      {/* Phone */}
      <div className="flex flex-col gap-2">
        <FieldLabel text="Phone Number" required />
        <div className="flex gap-2">
          <div className="w-[160px] shrink-0">
            <SelectInput
              placeholder="Country"
              value={data.countryCode}
              onChange={(v) => onChange("countryCode", v)}
              options={COUNTRY_CODES}
            />
          </div>
          <FormInput
            placeholder="712 345 6789"
            value={data.phoneNumber}
            onChange={(v) => onChange("phoneNumber", v)}
            type="tel"
          />
        </div>
        {preview && (
          <p className="text-[12px] text-[#009de2] px-1">→ {preview}</p>
        )}
      </div>

      {/* Pre-filled message */}
      <div className="flex flex-col gap-2">
        <FieldLabel text="Pre-filled Message" />
        <TextArea
          placeholder="Hey! I'd like to get in touch..."
          value={data.whatsappMessage}
          onChange={(v) => onChange("whatsappMessage", v)}
        />
        <InfoBox text="This message will be pre-filled in WhatsApp when users open the chat. They can edit it before sending." />
      </div>
    </div>
  );
}

function SocialMediaForm({
  data, onChange,
}: {
  data: {
    socialPlatform: string; socialUrl: string; socialUsername: string;
    socialFallbackUrl: string; socialInputMode: string;
  };
  onChange: (k: string, v: string) => void;
}) {
  const platform = SOCIAL_PLATFORMS.find((p) => p.value === data.socialPlatform);
  const inputMode = (data.socialInputMode || "url") as "url" | "username";

  return (
    <div className="flex flex-col gap-6">
      {/* Platform selector */}
      <div className="flex flex-col gap-2">
        <FieldLabel text="Platform" required />
        <div className="grid grid-cols-4 gap-2">
          {SOCIAL_PLATFORMS.map((p) => (
            <button
              key={p.value}
              onClick={() => onChange("socialPlatform", p.value)}
              className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-lg border text-[12px] font-medium transition-all ${
                data.socialPlatform === p.value
                  ? "border-[#009de2] bg-[#f0f9ff] text-[#009de2]"
                  : "border-[#edf1f9] bg-[#f8f8f8] text-[#45546c] hover:border-[#009de2]"
              }`}
            >
              <SocialIcon platform={p.value} color={data.socialPlatform === p.value ? p.color : "#45546c"} />
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input mode toggle */}
      {data.socialPlatform && (
        <>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1 bg-[#f8f8f8] rounded-lg p-1">
              <button
                onClick={() => onChange("socialInputMode", "url")}
                className={`flex-1 h-8 rounded-md text-[13px] font-medium transition-all ${
                  inputMode === "url" ? "bg-white shadow text-[#1e1e1e]" : "text-[#45546c]"
                }`}
              >
                Paste full URL
              </button>
              <button
                onClick={() => onChange("socialInputMode", "username")}
                className={`flex-1 h-8 rounded-md text-[13px] font-medium transition-all ${
                  inputMode === "username" ? "bg-white shadow text-[#1e1e1e]" : "text-[#45546c]"
                }`}
              >
                Enter username
              </button>
            </div>

            {inputMode === "url" ? (
              <div className="flex flex-col gap-1">
                <FieldLabel text="Profile URL" required />
                <FormInput
                  placeholder={`https://${platform?.baseUrl || ""}your-profile`}
                  value={data.socialUrl}
                  onChange={(v) => onChange("socialUrl", v)}
                />
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                <FieldLabel text={`Username / Handle`} required />
                <FormInput
                  placeholder={platform?.handle || "@username"}
                  value={data.socialUsername}
                  onChange={(v) => onChange("socialUsername", v)}
                  prefix={
                    platform ? (
                      <span className="text-[13px] text-[#45546c] shrink-0">{platform.baseUrl}</span>
                    ) : undefined
                  }
                />
                {data.socialUsername && platform && (
                  <p className="text-[12px] text-[#009de2] px-1">
                    → https://{platform.baseUrl}{data.socialUsername.replace(/^@/, "")}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Fallback URL */}
          <div className="flex flex-col gap-2">
            <FieldLabel text="Fallback URL (optional)" />
            <FormInput
              placeholder="https://yourwebsite.com"
              value={data.socialFallbackUrl}
              onChange={(v) => onChange("socialFallbackUrl", v)}
            />
            <InfoBox text="If the social profile URL is unavailable, users will be redirected to this fallback URL instead." />
          </div>
        </>
      )}

      {!data.socialPlatform && (
        <InfoBox text="Select a platform above to configure your social media QR code." />
      )}
    </div>
  );
}

function SocialIcon({ platform, color }: { platform: string; color: string }) {
  const s = { width: 20, height: 20, fill: "none" as const };
  switch (platform) {
    case "instagram":
      return <svg {...s} viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" stroke={color} strokeWidth="1.8"/><circle cx="12" cy="12" r="4" stroke={color} strokeWidth="1.8"/><circle cx="17.5" cy="6.5" r="1" fill={color}/></svg>;
    case "facebook":
      return <svg {...s} viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/></svg>;
    case "tiktok":
      return <svg {...s} viewBox="0 0 24 24"><path d="M9 12a4 4 0 104 4V4a5 5 0 005 5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    case "youtube":
      return <svg {...s} viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="4" stroke={color} strokeWidth="1.8"/><path d="M10 9l5 3-5 3V9z" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/></svg>;
    case "linkedin":
      return <svg {...s} viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" stroke={color} strokeWidth="1.8"/><path d="M7 10v7M7 7v.5M12 10v7M12 13a3 3 0 016 0v4" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></svg>;
    case "x":
      return <svg {...s} viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></svg>;
    case "pinterest":
      return <svg {...s} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.8"/><path d="M12 8c-2.2 0-4 1.8-4 4 0 1.7 1 3.2 2.5 3.8-.1-.4-.1-.9 0-1.4l.7-2.8c-.2-.4-.3-.8-.3-1.2 0-1.1.6-2 1.5-2 .7 0 1 .5 1 1.2 0 .7-.5 1.8-.7 2.8-.2.8.4 1.5 1.2 1.5 1.4 0 2.4-1.8 2.4-4 0-2-1.4-3.5-3.3-3.5z" stroke={color} strokeWidth="1.5"/></svg>;
    case "snapchat":
      return <svg {...s} viewBox="0 0 24 24"><path d="M12 3c-3 0-5 2-5 5v1c-.5.2-1.5.4-1.5 1s.8.9 1 1c-.3.8-1 2-2.5 2.5.5.3 1 .5 2 .7.1.2.2.8 1 .8.6 0 1.5-.3 2.5-.3 1.2 0 2 .8 3.5.8s2.3-.8 3.5-.8c1 0 1.9.3 2.5.3.8 0 .9-.6 1-.8 1-.2 1.5-.4 2-.7-1.5-.5-2.2-1.7-2.5-2.5.2-.1 1-.4 1-1s-1-.8-1.5-1V8c0-3-2-5-5-5z" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/></svg>;
    default:
      return <svg {...s} viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8"/></svg>;
  }
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function QRContentPage() {
  const navigate = useNavigate();
  const draft = getDraft();
  const qrType = (draft.type || "website").toLowerCase();

  const [qrName, setQrName] = useState(draft.name || "");
  const [project, setProject] = useState(draft.project || "");

  // Website fields
  const [websiteData, setWebsiteData] = useState({
    destinationUrl: draft.destinationUrl || "",
    customSlug: draft.customSlug || "",
    utmSource: draft.utmSource || "",
    utmMedium: draft.utmMedium || "",
    utmCampaign: draft.utmCampaign || "",
    activeStatus: draft.activeStatus || "active",
  });

  // WhatsApp fields
  const [waData, setWaData] = useState({
    countryCode: draft.countryCode || "+1",
    phoneNumber: draft.phoneNumber || "",
    whatsappMessage: draft.whatsappMessage || "",
  });

  // Social media fields
  const [socialData, setSocialData] = useState({
    socialPlatform: draft.socialPlatform || "",
    socialUrl: draft.socialUrl || "",
    socialUsername: draft.socialUsername || "",
    socialFallbackUrl: draft.socialFallbackUrl || "",
    socialInputMode: draft.socialInputMode || "url",
  });

  const isWebsite = qrType === "website";
  const isWhatsApp = qrType === "whatsapp";
  const isSocial = qrType === "social media" || qrType === "social";

  function handleWebsiteChange(k: string, v: string) {
    setWebsiteData((prev) => ({ ...prev, [k]: v }));
  }

  function handleWaChange(k: string, v: string) {
    setWaData((prev) => ({ ...prev, [k]: v }));
  }

  function handleSocialChange(k: string, v: string) {
    setSocialData((prev) => ({ ...prev, [k]: v }));
  }

  function getDestinationUrl(): string {
    if (isWebsite) return websiteData.destinationUrl || "https://qrgen.app";
    if (isWhatsApp) {
      const num = waData.phoneNumber.replace(/\D/g, "");
      const code = waData.countryCode.replace(/\D/g, "").replace("1CA", "1");
      const msg = encodeURIComponent(waData.whatsappMessage);
      return `https://wa.me/${code}${num}${msg ? "?text=" + msg : ""}`;
    }
    if (isSocial) {
      const platform = SOCIAL_PLATFORMS.find((p) => p.value === socialData.socialPlatform);
      if (socialData.socialInputMode === "username" && socialData.socialUsername && platform) {
        return `https://${platform.baseUrl}${socialData.socialUsername.replace(/^@/, "")}`;
      }
      return socialData.socialUrl || socialData.socialFallbackUrl || "https://qrgen.app";
    }
    return "https://qrgen.app";
  }

  function handleNext() {
    updateDraft({
      name: qrName,
      project,
      url: getDestinationUrl(),
      ...(isWebsite ? websiteData : {}),
      ...(isWhatsApp ? waData : {}),
      ...(isSocial ? socialData : {}),
    });
    navigate("/create/design");
  }

  function getTypeLabel() {
    if (isWebsite) return "Website / URL QR";
    if (isWhatsApp) return "WhatsApp QR";
    if (isSocial) return "Social Media QR";
    return `${draft.type} QR`;
  }

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar />
      <div className="ml-[235px] flex-1 flex flex-col overflow-hidden">
        <WizardHeader currentStep={1} />

        <div className="flex flex-1 overflow-hidden pt-[68px]">
          <div className="flex-1 overflow-y-auto px-10 py-8">
            <div className="max-w-[560px]">
              <TemplateBanner />
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <h1 className="text-[20px] font-semibold text-[#1e1e1e] leading-none" style={{ fontFamily: "Aileron, DM Sans, sans-serif" }}>
                    Fill the content of the QR
                  </h1>
                  <span className="text-[12px] bg-[#edf1f9] text-[#45546c] px-2 py-0.5 rounded-full font-medium">{getTypeLabel()}</span>
                </div>
                <p className="text-[14px] text-[#45546c]">Please include the details for your QR code</p>
              </div>

              <div className="flex flex-col gap-6">
                {/* QR Name — always shown */}
                <div className="flex flex-col gap-2">
                  <FieldLabel text="QR Name" required />
                  <FormInput placeholder="Name for your QR" value={qrName} onChange={setQrName} />
                  <p className="text-[12px] text-[#45546c] px-1">Give your QR code a memorable name to identify it in your dashboard.</p>
                </div>

                {/* Type-specific fields */}
                {isWebsite && <WebsiteForm data={websiteData} onChange={handleWebsiteChange} />}
                {isWhatsApp && <WhatsAppForm data={waData} onChange={handleWaChange} />}
                {isSocial && <SocialMediaForm data={socialData} onChange={handleSocialChange} />}

                {/* Common sections */}
                <SchedulingSection />
                <ManageConfigSection project={project} setProject={setProject} />

                {/* CTA */}
                <button
                  onClick={handleNext}
                  className="w-full bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium h-10 rounded-lg transition-colors"
                >
                  Now, Choose your QR Design
                </button>
              </div>
            </div>
          </div>

          <div className="w-[463px] shrink-0 p-6">
            <PhonePreview />
          </div>
        </div>
      </div>
    </div>
  );
}
