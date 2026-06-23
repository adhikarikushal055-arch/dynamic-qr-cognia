import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { getSettings, updateSettings, generateApiKey } from "../store/settingsStore";
import type { AppSettings } from "../store/settingsStore";

type SectionId = "profile" | "workspace" | "notifications" | "security" | "api" | "danger";

const SECTIONS: { id: SectionId; label: string; icon: JSX.Element }[] = [
  { id: "profile", label: "Profile", icon: <IconUser /> },
  { id: "workspace", label: "Workspace & Branding", icon: <IconBuilding /> },
  { id: "notifications", label: "Notifications", icon: <IconBell /> },
  { id: "security", label: "Security", icon: <IconShield /> },
  { id: "api", label: "API & Integrations", icon: <IconCode /> },
  { id: "danger", label: "Danger Zone", icon: <IconAlert /> },
];

export default function SettingsPage() {
  const [section, setSection] = useState<SectionId>("profile");
  const [settings, setSettings] = useState<AppSettings>(getSettings());

  const save = (partial: Partial<AppSettings>) => {
    updateSettings(partial);
    setSettings(getSettings());
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar />
      <main className="ml-[235px] flex-1 overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-[#edf1f9] h-[68px] flex items-center px-10 z-10">
          <h1 className="font-aileron text-[20px] text-[#1e1e1e]">Settings</h1>
        </div>

        <div className="px-10 py-8 flex gap-8 max-w-[1000px]">
          {/* In-page nav */}
          <nav className="w-[220px] shrink-0 flex flex-col gap-1">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => setSection(s.id)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] text-left transition-colors ${
                  section === s.id
                    ? s.id === "danger"
                      ? "bg-[#fef2f2] text-[#ef4444] font-medium"
                      : "bg-[#f0faff] text-[#009de2] font-medium"
                    : "text-[#45546c] hover:bg-[#f5f9ff]"
                }`}
              >
                {s.icon}
                {s.label}
              </button>
            ))}
          </nav>

          {/* Panel */}
          <div className="flex-1 min-w-0">
            {section === "profile" && <ProfileSection settings={settings} save={save} />}
            {section === "workspace" && <WorkspaceSection settings={settings} save={save} />}
            {section === "notifications" && <NotificationsSection settings={settings} save={save} />}
            {section === "security" && <SecuritySection settings={settings} save={save} />}
            {section === "api" && <ApiSection settings={settings} save={save} />}
            {section === "danger" && <DangerSection />}
          </div>
        </div>
      </main>
    </div>
  );
}

type SectionProps = { settings: AppSettings; save: (p: Partial<AppSettings>) => void };

/* ── Profile ──────────────────────────────────────────────────── */
function ProfileSection({ settings, save }: SectionProps) {
  const [fullName, setFullName] = useState(settings.fullName);
  const [email, setEmail] = useState(settings.email);
  const [language, setLanguage] = useState(settings.language);
  const [timezone, setTimezone] = useState(settings.timezone);
  const [dateFormat, setDateFormat] = useState(settings.dateFormat);
  const [saved, setSaved] = useState(false);

  const onSave = () => {
    save({ fullName, email, language, timezone, dateFormat });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Card title="Profile" desc="Your personal account details and preferences.">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-2xl bg-[#f2f6ff] flex items-center justify-center text-[24px] font-semibold text-[#009de2]">
          {fullName.charAt(0) || "U"}
        </div>
        <div>
          <button className="px-4 py-2 text-[13px] font-medium border border-[#e2e8f0] rounded-lg hover:bg-[#f5f9ff] transition-colors">
            Upload photo
          </button>
          <p className="text-[12px] text-[#94a3b8] mt-1.5">JPG or PNG, up to 2MB.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Full name" value={fullName} onChange={setFullName} />
        <Field label="Email address" value={email} onChange={setEmail} type="email" />
        <Select label="Language" value={language} onChange={setLanguage} options={["English", "नेपाली", "Español", "Français", "Deutsch", "日本語"]} />
        <Select label="Timezone" value={timezone} onChange={setTimezone} options={["Asia/Kathmandu (GMT+5:45)", "Asia/Kolkata (GMT+5:30)", "UTC (GMT+0)", "America/New_York (GMT-5)", "Europe/London (GMT+0)"]} />
        <Select label="Date format" value={dateFormat} onChange={setDateFormat} options={["MMM D, YYYY", "DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"]} />
      </div>

      <SaveBar saved={saved} onSave={onSave} />
    </Card>
  );
}

/* ── Workspace & Branding ─────────────────────────────────────── */
function WorkspaceSection({ settings, save }: SectionProps) {
  const navigate = useNavigate();
  const [orgName, setOrgName] = useState(settings.orgName);
  const [defaultDomain, setDefaultDomain] = useState(settings.defaultDomain);
  const [fg, setFg] = useState(settings.defaultFg);
  const [bg, setBg] = useState(settings.defaultBg);
  const [saved, setSaved] = useState(false);

  const onSave = () => {
    save({ orgName, defaultDomain, defaultFg: fg, defaultBg: bg });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      <Card title="Workspace" desc="Settings that apply to your whole organization.">
        <div className="grid grid-cols-2 gap-4">
          <Field label="Organization name" value={orgName} onChange={setOrgName} />
          <Field label="Default short domain" value={defaultDomain} onChange={setDefaultDomain} />
        </div>
        <div className="flex items-center gap-2 mt-4 text-[13px] text-[#45546c]">
          Want a branded domain?
          <button onClick={() => navigate("/domains")} className="text-[#009de2] font-medium hover:opacity-70">
            Manage custom domains →
          </button>
        </div>
      </Card>

      <Card title="Default QR branding" desc="New QR codes start with these colors. You can override per code.">
        <div className="flex items-center gap-6">
          <ColorField label="Foreground" value={fg} onChange={setFg} />
          <ColorField label="Background" value={bg} onChange={setBg} />
          <div className="ml-auto flex items-center justify-center w-20 h-20 rounded-xl border border-[#edf1f9]" style={{ background: bg }}>
            <div className="grid grid-cols-3 gap-0.5">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} className="w-2.5 h-2.5 rounded-[1px]" style={{ background: i % 2 === 0 ? fg : "transparent" }} />
              ))}
            </div>
          </div>
        </div>
        <SaveBar saved={saved} onSave={onSave} />
      </Card>
    </div>
  );
}

/* ── Notifications ────────────────────────────────────────────── */
function NotificationsSection({ settings, save }: SectionProps) {
  return (
    <Card title="Notifications" desc="Choose what we email you about.">
      <div className="flex flex-col divide-y divide-[#f1f3f6]">
        <ToggleRow
          label="Scan milestone alerts"
          desc="Get notified when a QR hits 100, 1K, 10K scans."
          checked={settings.notifyScanMilestones}
          onChange={(v) => save({ notifyScanMilestones: v })}
        />
        <ToggleRow
          label="Weekly performance report"
          desc="A summary of scans and top QR codes every Monday."
          checked={settings.notifyWeeklyReport}
          onChange={(v) => save({ notifyWeeklyReport: v })}
        />
        <ToggleRow
          label="Product updates"
          desc="New features and improvements from QRgen."
          checked={settings.notifyProductUpdates}
          onChange={(v) => save({ notifyProductUpdates: v })}
        />
        <ToggleRow
          label="Security alerts"
          desc="Important notices about your account security."
          checked={settings.notifySecurityAlerts}
          onChange={(v) => save({ notifySecurityAlerts: v })}
        />
      </div>
    </Card>
  );
}

/* ── Security ─────────────────────────────────────────────────── */
function SecuritySection({ settings, save }: SectionProps) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");

  const changePassword = () => {
    if (!current || !next) return setMsg("Fill in your current and new password.");
    if (next.length < 8) return setMsg("New password must be at least 8 characters.");
    if (next !== confirm) return setMsg("New passwords don't match.");
    setMsg("Password updated.");
    setCurrent(""); setNext(""); setConfirm("");
    setTimeout(() => setMsg(""), 2500);
  };

  return (
    <div className="flex flex-col gap-6">
      <Card title="Password" desc="Use a strong, unique password.">
        <div className="flex flex-col gap-4 max-w-[420px]">
          <Field label="Current password" value={current} onChange={setCurrent} type="password" />
          <Field label="New password" value={next} onChange={setNext} type="password" />
          <Field label="Confirm new password" value={confirm} onChange={setConfirm} type="password" />
          {msg && <p className={`text-[13px] ${msg === "Password updated." ? "text-[#16a34a]" : "text-[#ef4444]"}`}>{msg}</p>}
          <button onClick={changePassword} className="self-start px-4 py-2.5 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium rounded-lg transition-colors">
            Update password
          </button>
        </div>
      </Card>

      <Card title="Two-factor authentication" desc="Add an extra layer of security at sign-in.">
        <ToggleRow
          label="Authenticator app (2FA)"
          desc={settings.twoFactor ? "Enabled — you'll be asked for a code at login." : "Disabled."}
          checked={settings.twoFactor}
          onChange={(v) => save({ twoFactor: v })}
          flush
        />
      </Card>

      <Card title="Active sessions" desc="Devices currently signed in to your account.">
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#f0faff] flex items-center justify-center text-[#009de2]">
              <IconLaptop />
            </div>
            <div>
              <p className="text-[14px] text-[#1e1e1e]">This device · macOS · Chrome</p>
              <p className="text-[12px] text-[#45546c]">Kathmandu, NP · Active now</p>
            </div>
          </div>
          <span className="text-[12px] font-medium bg-[#e7faef] text-[#084722] px-2.5 py-1 rounded-full">Current</span>
        </div>
        <button className="mt-3 text-[13px] font-medium text-[#ef4444] hover:opacity-70">Sign out all other sessions</button>
      </Card>
    </div>
  );
}

/* ── API & Integrations ───────────────────────────────────────── */
function ApiSection({ settings, save }: SectionProps) {
  const [copied, setCopied] = useState(false);
  const key = settings.apiKey;

  return (
    <div className="flex flex-col gap-6">
      <Card title="API keys" desc="Use the API to create and manage QR codes programmatically.">
        {key ? (
          <div className="flex items-center gap-2 bg-[#f8fafc] border border-[#edf1f9] rounded-lg px-4 py-3">
            <span className="flex-1 min-w-0 text-[13px] font-mono text-[#1e1e1e] truncate">{key}</span>
            <button
              onClick={() => { navigator.clipboard.writeText(key); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
              className="text-[13px] font-medium text-[#009de2] hover:opacity-70 shrink-0"
            >
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              onClick={() => { if (window.confirm("Revoke this key? Apps using it will stop working.")) save({ apiKey: null }); }}
              className="text-[13px] font-medium text-[#ef4444] hover:opacity-70 shrink-0 ml-2"
            >
              Revoke
            </button>
          </div>
        ) : (
          <button onClick={() => generateApiKey()} className="px-4 py-2.5 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium rounded-lg transition-colors">
            Generate API key
          </button>
        )}
      </Card>

      <Card title="Integrations" desc="Connect QRgen to the tools you already use.">
        <div className="flex flex-col gap-2">
          <IntegrationRow name="Google Analytics" desc="Send scan events to GA4." />
          <IntegrationRow name="Zapier" desc="Automate workflows with 6,000+ apps." />
          <IntegrationRow name="Slack" desc="Get scan alerts in a channel." />
          <IntegrationRow name="Webhooks" desc="POST scan data to your endpoint." />
        </div>
      </Card>
    </div>
  );
}

function IntegrationRow({ name, desc }: { name: string; desc: string }) {
  const [connected, setConnected] = useState(false);
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#f1f3f6] last:border-0">
      <div>
        <p className="text-[14px] text-[#1e1e1e]">{name}</p>
        <p className="text-[12px] text-[#45546c]">{desc}</p>
      </div>
      <button
        onClick={() => setConnected((c) => !c)}
        className={`px-4 py-2 text-[13px] font-medium rounded-lg transition-colors ${
          connected ? "bg-[#e7faef] text-[#084722] hover:bg-[#d6f5e3]" : "border border-[#e2e8f0] text-[#1e1e1e] hover:bg-[#f5f9ff]"
        }`}
      >
        {connected ? "Connected" : "Connect"}
      </button>
    </div>
  );
}

/* ── Danger zone ──────────────────────────────────────────────── */
function DangerSection() {
  const navigate = useNavigate();
  const deleteAccount = () => {
    if (!window.confirm("Delete your account and all QR codes? This cannot be undone.")) return;
    if (!window.confirm("Are you absolutely sure? This is permanent.")) return;
    ["dqr_codes", "dqr_draft", "dqr_templates", "dqr_domains", "dqr_projects", "dqr_settings"].forEach((k) =>
      localStorage.removeItem(k)
    );
    navigate("/");
  };

  return (
    <div className="border border-[#fecaca] rounded-xl overflow-hidden">
      <div className="px-5 py-4 bg-[#fef2f2] border-b border-[#fecaca]">
        <h2 className="text-[16px] font-semibold text-[#b91c1c]">Danger zone</h2>
      </div>
      <div className="p-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-[14px] font-medium text-[#1e1e1e]">Delete account</p>
          <p className="text-[13px] text-[#45546c] mt-0.5">
            Permanently delete your account, QR codes, projects, and all data.
          </p>
        </div>
        <button
          onClick={deleteAccount}
          className="shrink-0 px-4 py-2.5 bg-[#ef4444] hover:bg-[#dc2626] text-white text-[14px] font-medium rounded-lg transition-colors"
        >
          Delete account
        </button>
      </div>
    </div>
  );
}

/* ── Reusable bits ────────────────────────────────────────────── */
function Card({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="border border-[#e7ecf4] rounded-xl p-6">
      <h2 className="text-[16px] font-semibold text-[#1e1e1e]">{title}</h2>
      {desc && <p className="text-[13px] text-[#45546c] mt-1 mb-5">{desc}</p>}
      {!desc && <div className="mb-5" />}
      {children}
    </div>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-medium text-[#45546c]">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-[#e2e8f0] focus:border-[#009de2] rounded-lg px-3.5 py-2.5 text-[14px] text-[#1e1e1e] outline-none transition-colors"
      />
    </label>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-medium text-[#45546c]">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-[#e2e8f0] focus:border-[#009de2] rounded-lg px-3 py-2.5 text-[14px] text-[#1e1e1e] outline-none transition-colors bg-white"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[13px] font-medium text-[#45546c]">{label}</span>
      <div className="flex items-center gap-2">
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="w-9 h-9 rounded-lg border border-[#e2e8f0] cursor-pointer" />
        <input value={value} onChange={(e) => onChange(e.target.value)} className="w-24 border border-[#e2e8f0] focus:border-[#009de2] rounded-lg px-3 py-2 text-[13px] font-mono outline-none" />
      </div>
    </div>
  );
}

function ToggleRow({ label, desc, checked, onChange, flush }: { label: string; desc: string; checked: boolean; onChange: (v: boolean) => void; flush?: boolean }) {
  return (
    <div className={`flex items-center justify-between gap-4 ${flush ? "" : "py-4 first:pt-0 last:pb-0"}`}>
      <div>
        <p className="text-[14px] text-[#1e1e1e]">{label}</p>
        <p className="text-[12px] text-[#45546c] mt-0.5">{desc}</p>
      </div>
      <button onClick={() => onChange(!checked)} className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${checked ? "bg-[#009de2]" : "bg-[#d1d5db]"}`}>
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${checked ? "translate-x-5" : ""}`} />
      </button>
    </div>
  );
}

function SaveBar({ saved, onSave }: { saved: boolean; onSave: () => void }) {
  return (
    <div className="flex items-center gap-3 mt-6">
      <button onClick={onSave} className="px-4 py-2.5 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-medium rounded-lg transition-colors">
        Save changes
      </button>
      {saved && <span className="text-[13px] text-[#16a34a]">Saved ✓</span>}
    </div>
  );
}

/* ── Icons ────────────────────────────────────────────────────── */
function IconUser() {
  return <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px]"><circle cx="9" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" /><path d="M3.5 15a5.5 5.5 0 0111 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>;
}
function IconBuilding() {
  return <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px]"><rect x="3" y="2" width="12" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><path d="M6 5h2M10 5h2M6 8h2M10 8h2M6 11h2M10 11h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>;
}
function IconBell() {
  return <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px]"><path d="M9 2a4.5 4.5 0 00-4.5 4.5c0 4-1.5 5-1.5 5h12s-1.5-1-1.5-5A4.5 4.5 0 009 2zM7.5 14.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>;
}
function IconShield() {
  return <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px]"><path d="M9 2l5.5 2v4c0 4-2.5 6.5-5.5 8-3-1.5-5.5-4-5.5-8V4L9 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>;
}
function IconCode() {
  return <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px]"><path d="M6 5L2.5 9 6 13M12 5l3.5 4L12 13M10.5 4l-3 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function IconAlert() {
  return <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px]"><path d="M9 2l7 13H2L9 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M9 7v3.5M9 13v.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>;
}
function IconLaptop() {
  return <svg viewBox="0 0 18 18" fill="none" className="w-[18px] h-[18px]"><rect x="3" y="4" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" /><path d="M1.5 15h15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>;
}
