import { useState } from "react";
import { useNavigate } from "react-router-dom";

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg viewBox="0 0 20 20" fill="none" className="w-[18px] h-[18px]">
      <path d="M1 10s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" fill="none" className="w-[18px] h-[18px]">
      <path d="M3 3l14 14M8.5 8.6A2.5 2.5 0 0012.4 12M6.5 5.6C4.3 7 2.6 9.1 2 10c1.1 1.9 4 6 8 6a8 8 0 004.5-1.5M9 5.1A8.3 8.3 0 0110 5c4 0 6.9 4.1 8 6-.5.9-1.5 2.3-3 3.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
      <path d="M18.17 10.2c0-.63-.06-1.25-.17-1.84H10v3.48h4.59a3.93 3.93 0 01-1.7 2.58v2.14h2.75c1.6-1.48 2.53-3.65 2.53-6.36z" fill="#4285F4"/>
      <path d="M10 19c2.3 0 4.23-.76 5.64-2.06l-2.75-2.14c-.76.51-1.74.82-2.89.82-2.22 0-4.1-1.5-4.77-3.51H2.4v2.2A8.5 8.5 0 0010 19z" fill="#34A853"/>
      <path d="M5.23 12.11A5.1 5.1 0 014.97 10c0-.73.13-1.44.37-2.1V5.7H2.4A8.5 8.5 0 001.5 10c0 1.37.33 2.67.9 3.82l2.83-1.71z" fill="#FBBC05"/>
      <path d="M10 4.38c1.25 0 2.37.43 3.25 1.27l2.44-2.44C14.23 1.84 12.3 1 10 1A8.5 8.5 0 002.4 5.7l2.83 2.2C5.9 5.88 7.78 4.38 10 4.38z" fill="#EA4335"/>
    </svg>
  );
}

function QRLogo() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <rect width="40" height="40" rx="10" fill="#009de2" />
      <rect x="8" y="8" width="10" height="10" rx="2" fill="white" />
      <rect x="10" y="10" width="6" height="6" rx="1" fill="#009de2" />
      <rect x="22" y="8" width="10" height="10" rx="2" fill="white" />
      <rect x="24" y="10" width="6" height="6" rx="1" fill="#009de2" />
      <rect x="8" y="22" width="10" height="10" rx="2" fill="white" />
      <rect x="10" y="24" width="6" height="6" rx="1" fill="#009de2" />
      <rect x="22" y="22" width="4" height="4" rx="1" fill="white" />
      <rect x="28" y="22" width="4" height="4" rx="1" fill="white" />
      <rect x="22" y="28" width="4" height="4" rx="1" fill="white" />
      <rect x="28" y="28" width="4" height="4" rx="1" fill="white" />
    </svg>
  );
}

export default function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirm, setConfirm] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    navigate("/dashboard");
  }

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "DM Sans, sans-serif" }}>
      {/* Left panel — branding */}
      <div
        className="hidden lg:flex flex-col w-[480px] shrink-0 relative overflow-hidden"
        style={{ background: "linear-gradient(145deg, #003d5c 0%, #005f8a 40%, #009de2 100%)" }}
      >
        {/* Grid pattern overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        <div className="relative z-10 flex flex-col h-full p-10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <QRLogo />
            <span className="text-white text-[22px] font-bold tracking-tight">DynamicQR</span>
          </div>

          {/* Center content */}
          <div className="flex-1 flex flex-col justify-center gap-8">
            <div>
              <h2 className="text-white text-[32px] font-bold leading-tight mb-3">
                Turn every scan<br />into an insight
              </h2>
              <p className="text-white/70 text-[15px] leading-relaxed max-w-[320px]">
                Create dynamic QR codes that you can edit anytime, track in real-time, and style to match your brand.
              </p>
            </div>

            {/* Feature pills */}
            <div className="flex flex-col gap-3">
              {[
                { icon: "📊", text: "Real-time scan analytics" },
                { icon: "✏️", text: "Edit destination URL anytime" },
                { icon: "🎨", text: "Full design customization" },
                { icon: "🔗", text: "Custom short links & slugs" },
              ].map((f) => (
                <div key={f.text} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/15 rounded-lg flex items-center justify-center text-[15px]">{f.icon}</div>
                  <span className="text-white/85 text-[14px]">{f.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom stat strip */}
          <div className="flex gap-8">
            {[
              { value: "2M+", label: "QR codes created" },
              { value: "50M+", label: "Total scans" },
              { value: "99.9%", label: "Uptime" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-white text-[20px] font-bold">{s.value}</p>
                <p className="text-white/60 text-[12px]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center bg-[#f8fafc] px-6 py-12">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-3 mb-8">
          <QRLogo />
          <span className="text-[#1e1e1e] text-[20px] font-bold">DynamicQR</span>
        </div>

        <div className="w-full max-w-[420px]">
          {/* Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#edf1f9] p-8">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-[24px] font-bold text-[#1e1e1e] mb-1">
                {mode === "login" ? "Welcome back" : "Create your account"}
              </h1>
              <p className="text-[14px] text-[#45546c]">
                {mode === "login"
                  ? "Sign in to manage your QR codes"
                  : "Start creating dynamic QR codes for free"}
              </p>
            </div>

            {/* Google button */}
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="w-full flex items-center justify-center gap-3 h-11 rounded-xl border border-[#edf1f9] bg-white hover:bg-[#f8fafc] text-[14px] font-medium text-[#1e1e1e] transition-colors mb-5"
            >
              <GoogleIcon />
              {mode === "login" ? "Continue with Google" : "Sign up with Google"}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-px bg-[#edf1f9]" />
              <span className="text-[12px] text-[#45546c]">or</span>
              <div className="flex-1 h-px bg-[#edf1f9]" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {mode === "signup" && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-medium text-[#45546c]">Full Name</label>
                  <input
                    type="text"
                    placeholder="Kushal Adhikari"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-11 px-4 rounded-xl border border-[#edf1f9] bg-[#f8fafc] text-[14px] text-[#1e1e1e] outline-none focus:border-[#009de2] focus:bg-white transition-colors placeholder-[#45546c]/40"
                  />
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-medium text-[#45546c]">Email address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 px-4 rounded-xl border border-[#edf1f9] bg-[#f8fafc] text-[14px] text-[#1e1e1e] outline-none focus:border-[#009de2] focus:bg-white transition-colors placeholder-[#45546c]/40"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[13px] font-medium text-[#45546c]">Password</label>
                  {mode === "login" && (
                    <button type="button" className="text-[12px] text-[#009de2] hover:underline">
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-11 px-4 pr-11 rounded-xl border border-[#edf1f9] bg-[#f8fafc] text-[14px] text-[#1e1e1e] outline-none focus:border-[#009de2] focus:bg-white transition-colors placeholder-[#45546c]/40"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#45546c] hover:text-[#1e1e1e] transition-colors"
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>
              </div>

              {mode === "signup" && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-medium text-[#45546c]">Confirm Password</label>
                  <div className="relative">
                    <input
                      type={showConfirm ? "text" : "password"}
                      placeholder="••••••••"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      className="w-full h-11 px-4 pr-11 rounded-xl border border-[#edf1f9] bg-[#f8fafc] text-[14px] text-[#1e1e1e] outline-none focus:border-[#009de2] focus:bg-white transition-colors placeholder-[#45546c]/40"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#45546c] hover:text-[#1e1e1e] transition-colors"
                    >
                      <EyeIcon open={showConfirm} />
                    </button>
                  </div>
                </div>
              )}

              {mode === "signup" && (
                <label className="flex items-start gap-2.5 cursor-pointer mt-1">
                  <input type="checkbox" className="mt-0.5 accent-[#009de2]" />
                  <span className="text-[13px] text-[#45546c] leading-snug">
                    I agree to the{" "}
                    <span className="text-[#009de2] cursor-pointer hover:underline">Terms of Service</span>
                    {" "}and{" "}
                    <span className="text-[#009de2] cursor-pointer hover:underline">Privacy Policy</span>
                  </span>
                </label>
              )}

              <button
                type="submit"
                className="w-full h-11 bg-[#009de2] hover:bg-[#0088c7] text-white text-[14px] font-semibold rounded-xl transition-colors mt-1"
              >
                {mode === "login" ? "Sign in" : "Create account"}
              </button>
            </form>
          </div>

          {/* Switch mode */}
          <p className="text-center text-[14px] text-[#45546c] mt-5">
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setMode(mode === "login" ? "signup" : "login")}
              className="text-[#009de2] font-semibold hover:underline"
            >
              {mode === "login" ? "Sign up free" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
