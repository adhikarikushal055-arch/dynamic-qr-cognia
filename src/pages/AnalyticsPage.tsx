import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import QRCode from "qrcode";
import Sidebar from "../components/Sidebar";
import { getQRCodes } from "../store/qrStore";
import type { QRCode as QRCodeType } from "../store/qrStore";

/* ── Tiny QR thumbnail ───────────────────────────────────────── */
function MiniQR({ qr }: { qr: QRCodeType }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    QRCode.toCanvas(ref.current, qr.url || "https://qrgen.app", {
      width: 40, margin: 1,
      color: { dark: qr.design.fgColor, light: qr.design.bgColor },
    });
  }, [qr]);
  return <canvas ref={ref} width={40} height={40} style={{ display: "block", borderRadius: 4 }} />;
}

/* ── Sparkline SVG chart ─────────────────────────────────────── */
function Sparkline({ data, color = "#009de2" }: { data: number[]; color?: string }) {
  const w = 600, h = 120;
  const max = Math.max(...data, 1);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - (v / max) * (h - 16) - 8;
    return `${x},${y}`;
  });
  const area = `M0,${h} L${pts.join(" L")} L${w},${h} Z`;
  const line = `M${pts.join(" L")}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0.01" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#grad)" />
      <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ── Generate fake daily data for demo ───────────────────────── */
function generateDailyData(days = 30, totalScans = 0) {
  const base = Math.max(totalScans, 0);
  return Array.from({ length: days }, (_, i) => {
    const trend = Math.sin((i / days) * Math.PI) * base * 0.6;
    return Math.max(0, Math.round(trend + Math.random() * (base * 0.2)));
  });
}

function generateLabels(days = 30) {
  return Array.from({ length: days }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (days - 1 - i));
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  });
}

/* ── Stat card ───────────────────────────────────────────────── */
function StatCard({
  label, value, sub, icon, color,
}: { label: string; value: string; sub?: string; icon: React.ReactNode; color: string }) {
  return (
    <div className="bg-white border border-[#edf1f9] rounded-xl p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium text-[#45546c]">{label}</span>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center`} style={{ backgroundColor: `${color}18` }}>
          <span style={{ color }}>{icon}</span>
        </div>
      </div>
      <p className="text-[28px] font-bold text-[#1e1e1e] leading-none">{value}</p>
      {sub && <p className="text-[12px] text-[#45546c]">{sub}</p>}
    </div>
  );
}

/* ── QR Selector ─────────────────────────────────────────────── */
function QRSelector({
  codes,
  onSelect,
}: {
  codes: QRCodeType[];
  onSelect: (qr: QRCodeType) => void;
}) {
  const [search, setSearch] = useState("");
  const filtered = codes.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-10">
      <div className="w-full max-w-[560px] flex flex-col gap-6">
        {/* Icon + heading */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-14 h-14 bg-[#f0faff] rounded-2xl flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-[#009de2]">
              <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
              <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
              <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
              <rect x="14" y="14" width="3" height="3" rx="0.5" fill="currentColor"/>
              <rect x="18" y="14" width="3" height="3" rx="0.5" fill="currentColor"/>
              <rect x="14" y="18" width="3" height="3" rx="0.5" fill="currentColor"/>
              <rect x="18" y="18" width="3" height="3" rx="0.5" fill="currentColor"/>
            </svg>
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-[#1e1e1e]" style={{ fontFamily: "Aileron, DM Sans, sans-serif" }}>
              Select a QR Code to Analyze
            </h2>
            <p className="text-[14px] text-[#45546c] mt-1">
              Choose one of your QR codes to view its performance data
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="bg-[#f8f8f8] border border-[#edf1f9] flex items-center gap-2 px-4 py-3 rounded-xl">
          <svg viewBox="0 0 18 18" fill="none" className="w-4 h-4 text-[#45546c] shrink-0">
            <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M12.5 12.5L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            placeholder="Search by QR name or type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-[14px] text-[#3f3f3f] outline-none placeholder-[#45546c]"
          />
        </div>

        {/* QR list */}
        {filtered.length === 0 ? (
          <div className="text-center py-10 text-[14px] text-[#45546c]">
            {search ? `No QR codes match "${search}"` : "No QR codes yet. Create one first!"}
          </div>
        ) : (
          <div className="flex flex-col gap-2 max-h-[380px] overflow-y-auto pr-1">
            {filtered.map((qr) => (
              <button
                key={qr.id}
                onClick={() => onSelect(qr)}
                className="flex items-center gap-4 p-4 bg-white border border-[#edf1f9] rounded-xl hover:border-[#009de2] hover:bg-[#f0faff] transition-all text-left group"
              >
                <div className="shrink-0 rounded-lg overflow-hidden border border-[#edf1f9]" style={{ backgroundColor: qr.design.bgColor }}>
                  <MiniQR qr={qr} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-semibold text-[#1e1e1e] truncate">{qr.name}</p>
                  <p className="text-[12px] text-[#45546c]">{qr.type} · {qr.scanCount} scans</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 ${
                  qr.status === "active" ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#f3f4f6] text-[#6b7280]"
                }`}>
                  {qr.status === "active" ? "Active" : "Paused"}
                </span>
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#45546c] group-hover:text-[#009de2] transition-colors shrink-0">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Analytics dashboard for a selected QR ───────────────────── */
function QRAnalytics({ qr, onBack }: { qr: QRCodeType; onBack: () => void }) {
  const navigate = useNavigate();
  const [range, setRange] = useState<7 | 30 | 90>(30);
  const dailyData = generateDailyData(range, qr.scanCount);
  const labels = generateLabels(range);
  const totalViews = dailyData.reduce((a, b) => a + b, 0);
  const peakDay = labels[dailyData.indexOf(Math.max(...dailyData))];
  const avgDaily = totalViews > 0 ? (totalViews / range).toFixed(1) : "0";

  return (
    <div className="flex-1 overflow-y-auto px-10 py-8">
      {/* QR header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[13px] text-[#45546c] font-medium hover:text-[#009de2] transition-colors"
          >
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            All QR Codes
          </button>
          <span className="text-[#d1d3d7]">/</span>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded border border-[#edf1f9] overflow-hidden" style={{ backgroundColor: qr.design.bgColor }}>
              <MiniQR qr={{ ...qr }} />
            </div>
            <span className="text-[15px] font-semibold text-[#1e1e1e]">{qr.name}</span>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
              qr.status === "active" ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#f3f4f6] text-[#6b7280]"
            }`}>
              {qr.status === "active" ? "Active" : "Paused"}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[13px] text-[#45546c]">View QR:</span>
          <button
            onClick={() => navigate(`/qr/${qr.id}`)}
            className="text-[13px] text-[#009de2] font-medium hover:underline"
          >
            {qr.name}
          </button>
        </div>
      </div>

      {/* Summary stat cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Scans"
          value={qr.scanCount.toString()}
          sub="All time"
          color="#009de2"
          icon={
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.3"/>
              <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.3"/>
            </svg>
          }
        />
        <StatCard
          label="Period Visits"
          value={totalViews.toString()}
          sub={`Last ${range} days`}
          color="#8b5cf6"
          icon={
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <rect x="1" y="9" width="3" height="6" rx="1" fill="currentColor" opacity="0.5"/>
              <rect x="6" y="5" width="3" height="10" rx="1" fill="currentColor" opacity="0.7"/>
              <rect x="11" y="1" width="3" height="14" rx="1" fill="currentColor"/>
            </svg>
          }
        />
        <StatCard
          label="Peak Visit Date"
          value={totalViews > 0 ? peakDay : "—"}
          sub="Highest traffic day"
          color="#f59e0b"
          icon={
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <rect x="2" y="3" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
              <path d="M5 2v2M11 2v2M2 7h12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
            </svg>
          }
        />
        <StatCard
          label="Daily Average"
          value={avgDaily}
          sub="Scans per day"
          color="#10b981"
          icon={
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <path d="M2 12l4-4 3 3 5-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
        />
      </div>

      {/* Daily chart */}
      <div className="bg-white border border-[#edf1f9] rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-[15px] font-semibold text-[#1e1e1e]">Daily Analytics</h3>
            <p className="text-[12px] text-[#45546c] mt-0.5">Track your QR code performance over time</p>
          </div>
          <div className="flex gap-1 bg-[#f8f8f8] rounded-lg p-1">
            {([7, 30, 90] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
                  range === r ? "bg-white text-[#1e1e1e] shadow-sm" : "text-[#45546c] hover:text-[#1e1e1e]"
                }`}
              >
                {r}d
              </button>
            ))}
          </div>
        </div>

        {/* Y-axis labels + chart */}
        <div className="flex gap-3">
          <div className="flex flex-col justify-between text-[11px] text-[#45546c] py-1 w-8 text-right shrink-0">
            {[...Array(5)].map((_, i) => {
              const max = Math.max(...dailyData, 1);
              return <span key={i}>{Math.round(max - (max / 4) * i)}</span>;
            })}
          </div>
          <div className="flex-1">
            <div className="h-[140px] relative">
              {totalViews === 0 ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-[13px] text-[#45546c]">No data yet — scans will appear here</p>
                </div>
              ) : (
                <Sparkline data={dailyData} />
              )}
            </div>
            {/* X-axis ticks — show every ~5th */}
            <div className="flex justify-between mt-2 text-[10px] text-[#45546c] overflow-hidden">
              {labels
                .filter((_, i) => i % Math.ceil(range / 8) === 0 || i === range - 1)
                .map((l) => (
                  <span key={l}>{l}</span>
                ))}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex gap-4 mt-4 border-t border-[#edf1f9] pt-4">
          <span className="flex items-center gap-1.5 text-[12px] text-[#45546c]">
            <span className="w-3 h-0.5 bg-[#009de2] rounded inline-block" />
            Total Visits
          </span>
          <span className="flex items-center gap-1.5 text-[12px] text-[#45546c]">
            <span className="w-3 h-0.5 bg-[#8b5cf6] rounded inline-block border-dashed border border-[#8b5cf6]" />
            Unique Visits
          </span>
        </div>
      </div>

      {/* Bottom panels: Countries + Devices */}
      <div className="grid grid-cols-2 gap-4">
        {/* Countries */}
        <div className="bg-white border border-[#edf1f9] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-[#f0faff] flex items-center justify-center">
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#009de2]">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3"/>
                <ellipse cx="8" cy="8" rx="3" ry="6.5" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M1.5 6h13M1.5 10h13" stroke="currentColor" strokeWidth="1.3"/>
              </svg>
            </div>
            <div>
              <p className="text-[14px] font-semibold text-[#1e1e1e]">Countries</p>
              <p className="text-[11px] text-[#45546c]">See where your audience is scanning</p>
            </div>
          </div>
          {totalViews === 0 ? (
            <EmptyState text="Scan your QR code to see country data" />
          ) : (
            <div className="flex flex-col gap-2">
              {[
                { country: "United States", pct: 38, flag: "🇺🇸" },
                { country: "United Kingdom", pct: 22, flag: "🇬🇧" },
                { country: "Canada", pct: 15, flag: "🇨🇦" },
                { country: "Germany", pct: 12, flag: "🇩🇪" },
                { country: "Others", pct: 13, flag: "🌍" },
              ].map((row) => (
                <div key={row.country} className="flex items-center gap-3">
                  <span className="text-base shrink-0">{row.flag}</span>
                  <span className="text-[13px] text-[#3f3f3f] flex-1 truncate">{row.country}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="w-20 h-1.5 bg-[#edf1f9] rounded-full overflow-hidden">
                      <div className="h-full bg-[#009de2] rounded-full" style={{ width: `${row.pct}%` }} />
                    </div>
                    <span className="text-[12px] text-[#45546c] w-8 text-right">{row.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Devices */}
        <div className="bg-white border border-[#edf1f9] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-[#f5f3ff] flex items-center justify-center">
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#8b5cf6]">
                <rect x="4" y="1" width="8" height="14" rx="2" stroke="currentColor" strokeWidth="1.3"/>
                <circle cx="8" cy="12.5" r="0.75" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <p className="text-[14px] font-semibold text-[#1e1e1e]">Devices</p>
              <p className="text-[11px] text-[#45546c]">Find out which platforms your audience uses</p>
            </div>
          </div>
          {totalViews === 0 ? (
            <EmptyState text="Scan your QR code to see device data" />
          ) : (
            <div className="flex flex-col gap-2">
              {[
                { device: "Mobile", pct: 72, icon: "📱" },
                { device: "Tablet", pct: 14, icon: "📟" },
                { device: "Desktop", pct: 11, icon: "💻" },
                { device: "Other", pct: 3, icon: "❓" },
              ].map((row) => (
                <div key={row.device} className="flex items-center gap-3">
                  <span className="text-base shrink-0">{row.icon}</span>
                  <span className="text-[13px] text-[#3f3f3f] flex-1">{row.device}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="w-20 h-1.5 bg-[#edf1f9] rounded-full overflow-hidden">
                      <div className="h-full bg-[#8b5cf6] rounded-full" style={{ width: `${row.pct}%` }} />
                    </div>
                    <span className="text-[12px] text-[#45546c] w-8 text-right">{row.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Browsers */}
        <div className="bg-white border border-[#edf1f9] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-[#fff7ed] flex items-center justify-center">
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#f59e0b]">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3"/>
                <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <p className="text-[14px] font-semibold text-[#1e1e1e]">Browsers</p>
              <p className="text-[11px] text-[#45546c]">Identify which browsers your audience prefers</p>
            </div>
          </div>
          {totalViews === 0 ? (
            <EmptyState text="Scan your QR code to see browser data" />
          ) : (
            <div className="flex flex-col gap-2">
              {[
                { name: "Chrome Mobile", pct: 41 },
                { name: "Safari", pct: 28 },
                { name: "Chrome Desktop", pct: 16 },
                { name: "Firefox", pct: 9 },
                { name: "Other", pct: 6 },
              ].map((row) => (
                <div key={row.name} className="flex items-center gap-3">
                  <span className="text-[13px] text-[#3f3f3f] flex-1 truncate">{row.name}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="w-20 h-1.5 bg-[#edf1f9] rounded-full overflow-hidden">
                      <div className="h-full bg-[#f59e0b] rounded-full" style={{ width: `${row.pct}%` }} />
                    </div>
                    <span className="text-[12px] text-[#45546c] w-8 text-right">{row.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Operating Systems */}
        <div className="bg-white border border-[#edf1f9] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-[#f0fdf4] flex items-center justify-center">
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#10b981]">
                <rect x="2" y="3" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M5 14h6M8 12v2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <p className="text-[14px] font-semibold text-[#1e1e1e]">Operating Systems</p>
              <p className="text-[11px] text-[#45546c]">Find out which OS your audience uses</p>
            </div>
          </div>
          {totalViews === 0 ? (
            <EmptyState text="Scan your QR code to see OS data" />
          ) : (
            <div className="flex flex-col gap-2">
              {[
                { name: "iOS", pct: 48, icon: "🍎" },
                { name: "Android", pct: 35, icon: "🤖" },
                { name: "Windows", pct: 10, icon: "🪟" },
                { name: "macOS", pct: 5, icon: "🖥️" },
                { name: "Other", pct: 2, icon: "❓" },
              ].map((row) => (
                <div key={row.name} className="flex items-center gap-3">
                  <span className="text-base shrink-0">{row.icon}</span>
                  <span className="text-[13px] text-[#3f3f3f] flex-1">{row.name}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="w-20 h-1.5 bg-[#edf1f9] rounded-full overflow-hidden">
                      <div className="h-full bg-[#10b981] rounded-full" style={{ width: `${row.pct}%` }} />
                    </div>
                    <span className="text-[12px] text-[#45546c] w-8 text-right">{row.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-8 gap-2">
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10 text-[#d1d3d7]">
        <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2"/>
        <path d="M14 20h12M20 14v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <p className="text-[12px] text-[#45546c] text-center">{text}</p>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────── */
export default function AnalyticsPage() {
  const [codes, setCodes] = useState<QRCodeType[]>([]);
  const [selected, setSelected] = useState<QRCodeType | null>(null);

  useEffect(() => {
    setCodes(getQRCodes());
  }, []);

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      <Sidebar />
      <div className="ml-[235px] flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="bg-white border-b border-[#edf1f9] h-[68px] flex items-center justify-between px-10 shrink-0">
          <h1 className="text-[20px] font-semibold text-[#1e1e1e]" style={{ fontFamily: "Aileron, DM Sans, sans-serif" }}>
            Analytics
          </h1>
          {selected && (
            <div className="flex items-center gap-2 bg-[#f8f8f8] border border-[#edf1f9] px-3 py-2 rounded-lg">
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-[#45546c] shrink-0">
                <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              <span className="text-[14px] text-[#45546c] mr-1">Viewing:</span>
              <span className="text-[14px] font-medium text-[#1e1e1e]">{selected.name}</span>
              <button
                onClick={() => setSelected(null)}
                className="ml-2 text-[#45546c] hover:text-[#ef4444] transition-colors"
              >
                <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5">
                  <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Body */}
        {selected ? (
          <QRAnalytics qr={selected} onBack={() => setSelected(null)} />
        ) : (
          <QRSelector codes={codes} onSelect={setSelected} />
        )}
      </div>
    </div>
  );
}
