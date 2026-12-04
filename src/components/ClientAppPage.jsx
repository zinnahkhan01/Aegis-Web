import React, { useState } from "react";
import { DOWNLOADS_DATA } from "../data/downloadsData";
import {
  Smartphone,
  ArrowLeft,
  Download,
  QrCode,
  ShieldCheck,
  Check,
  Copy,
  Wifi,
  Zap,
  Lock,
  MessageSquare,
  BatteryCharging,
  Radio,
  Terminal,
  Mic,
  CheckCircle2,
  ExternalLink,
  Monitor,
  Layers
} from "lucide-react";

const CLIENT_CAPABILITIES = [
  {
    icon: Wifi,
    accent: "emerald",
    title: "Wireless ADB & WebSocket Tunnel",
    bnTitle: "ওয়্যারলেস এডিবি ও ওয়েবসকেট ব্রিজ",
    desc: "Connect your Android handset over Wi-Fi port 5555 or Cloudflare Tunnel without USB cables. Auto-reconnects on LAN.",
    badge: "ZERO CABLES"
  },
  {
    icon: Zap,
    accent: "cyan",
    title: "Accessibility Gesture Engine",
    bnTitle: "অ্যাক্সেসিবিলিটি টাচ ও সোয়াইপ ইঞ্জিন",
    desc: "Perform exact taps, swipes, scrolls, back, home, and UI node inspection across any Android app without root access.",
    badge: "NO ROOT NEEDED"
  },
  {
    icon: Lock,
    accent: "violet",
    title: "Secure Keyguard PIN Unlock",
    bnTitle: "নিরাপদ স্ক্রিন ওয়েক ও পিন আনলক",
    desc: "Wake the phone display remotely and enter your locally encrypted PIN to run urgent hands-free mobile tasks.",
    badge: "ENCRYPTED PIN"
  },
  {
    icon: MessageSquare,
    accent: "emerald",
    title: "WhatsApp, SMS & Call Bridge",
    bnTitle: "ভয়েসে হোয়াটসঅ্যাপ ও এসএমএস পাঠানো",
    desc: "Tell your PC in Bengali or English to send WhatsApp messages, SMS alerts, or launch mobile apps directly.",
    badge: "VOICE RELAY"
  },
  {
    icon: BatteryCharging,
    accent: "cyan",
    title: "Live Device Telemetry Sync",
    bnTitle: "লাইভ ব্যাটারি ও ডিভাইস হিস্ট্রি সিঙ্ক",
    desc: "Streams battery percentage, Wi-Fi status, active screen state, and action history directly to Supervex Desktop.",
    badge: "REAL-TIME TELEMETRY"
  },
  {
    icon: Radio,
    accent: "violet",
    title: "Low-Power Background Daemon",
    bnTitle: "হালকা ব্যাকগ্রাউন্ড সার্ভিস",
    desc: "Runs quietly on Android 10+ (API 29+) with minimal battery footprint and strict local-network/encrypted auth.",
    badge: "12.7 MB APK"
  }
];

const SETUP_STEPS = [
  {
    step: "01",
    title: "APK ডাউনলোড ও ইনস্টল করুন",
    desc: "উপরের Download APK বাটনে ক্লিক করে অথবা QR কোড স্ক্যান করে ফোনে Supervex-Companion-v1.0.4.apk ডাউনলোড ও ইনস্টল করুন (Unknown Sources অনুমোদন দিন)।"
  },
  {
    step: "02",
    title: "Accessibility Service চালু করুন",
    desc: "অ্যাপটি ওপেন করে Settings → Accessibility → Installed Services → Aegis / Supervex Client অন করুন, যাতে টাচ, সোয়াইপ ও টাইপিং কাজ করে।"
  },
  {
    step: "03",
    title: "Wireless Debugging অন করুন",
    desc: "ফোনের Developer Options থেকে Wireless Debugging চালু করে ফোনের IP ও Port (যেমন 192.168.1.104:5555) নোট করুন বা USB কেবলে একবার পেয়ার করুন।"
  },
  {
    step: "04",
    title: "পিসির সাথে কানেক্ট ও কমান্ড দিন",
    desc: "পিসিতে Supervex AI চালু রাখুন। অ্যাপের Pair / WebSocket বাটনে পিসির ঠিকানা দিলেই কানেক্ট হবে — এবার ভয়েসেই ফোন নিয়ন্ত্রণ করুন!"
  }
];

const SAMPLE_VOICE_COMMANDS = [
  {
    id: "cmd-unlock-wa",
    title: "ফোন আনলক ও হোয়াটসঅ্যাপ মেসেজ",
    prompt: "আমার ফোন আনলক করে রাহুলকে হোয়াটসঅ্যাপে মেসেজ পাঠাও যে আমি ১০ মিনিটে আসছি।"
  },
  {
    id: "cmd-app-launch",
    title: "মোবাইলে যেকোনো অ্যাপ ওপেন",
    prompt: "Open YouTube Music on my Android phone and swipe down notifications."
  },
  {
    id: "cmd-sms-send",
    title: "হ্যান্ডস-ফ্রি এসএমএস পাঠানো",
    prompt: "আমার ফোনের ব্যাটারি কত পার্সেন্ট আছে দেখো এবং আব্বুকে একটা এসএমএস পাঠাও।"
  },
  {
    id: "cmd-scroll-tap",
    title: "স্ক্রল ও বাটন ক্লিক অটোমেশন",
    prompt: "Unlock phone, open Chrome, scroll down on the page and take a screenshot."
  }
];

export function ClientAppPage({ onBack, onOpenAdbGuide, onOpenDownload }) {
  const [copiedSha, setCopiedSha] = useState(false);
  const [copiedCmdId, setCopiedCmdId] = useState(null);

  const apkVersion = DOWNLOADS_DATA.android.version || "v1.0.4";
  const apkSize = DOWNLOADS_DATA.android.size || "12.7 MB";
  const apkSha256 = DOWNLOADS_DATA.android.sha256;
  const primaryApkUrl = DOWNLOADS_DATA.android.githubApkUrl;
  const mirrorApkUrl = DOWNLOADS_DATA.android.githubAegisClientUrl || DOWNLOADS_DATA.android.githubApkUrl;
  const localFallbackUrl = DOWNLOADS_DATA.android.apkUrl || "/downloads/Supervex-Companion-v1.0.4.apk";

  const handleCopySha = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(apkSha256);
      setCopiedSha(true);
      setTimeout(() => setCopiedSha(false), 2500);
    }
  };

  const handleCopyCmd = (text, id) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedCmdId(id);
      setTimeout(() => setCopiedCmdId(null), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-white pt-24 pb-20">
      {/* Ambient Cyber Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-[700px] h-[420px] bg-gradient-to-b from-emerald-500/12 via-[#00F2FF]/10 to-transparent blur-[140px] rounded-full" />
        <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#7C3AED]/12 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all text-xs font-mono font-medium cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-400 group-hover:-translate-x-0.5 transition-transform" />
            <span>হোম পেজে ফিরে যান (Back to Home)</span>
          </button>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-mono font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>AEGIS / SUPERVEX CLIENT APP • {apkVersion} • {apkSize}</span>
          </div>
        </div>

        {/* Hero & Direct Download Hub Card */}
        <section className="rounded-3xl bg-[#0a0f1e]/95 border border-emerald-500/35 p-6 sm:p-10 shadow-[0_0_50px_rgba(16,185,129,0.12)] relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Details & Primary Download CTAs */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00F2FF]/10 border border-[#00F2FF]/30 text-[#00F2FF] text-xs font-mono">
                <Smartphone className="w-3.5 h-3.5" />
                <span>ANDROID COMPANION • WIRELESS ADB + WEBSOCKET BRIDGE</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Supervex{" "}
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-[#00F2FF] bg-clip-text text-transparent">
                  Android Client App
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                আপনার অ্যান্ড্রয়েড ফোনকে সরাসরি Supervex Desktop AI-এর সাথে যুক্ত করুন। কোনো Root ছাড়াই ওয়্যারলেস ADB ও সিকিউর WebSocket-এর মাধ্যমে পিসি থেকেই ভয়েস কমান্ডে ফোন আনলক, অ্যাপ ওপেন, হোয়াটসঅ্যাপ/এসএমএস পাঠানো ও স্ক্রিন কন্ট্রোল করুন।
              </p>

              {/* Direct Verified Download Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={primaryApkUrl}
                  download="Supervex-Companion-v1.0.4.apk"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-[#00F2FF] hover:brightness-110 text-slate-950 font-extrabold text-sm tracking-wide shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all inline-flex items-center gap-2.5"
                >
                  <Download className="w-4 h-4 text-slate-950" />
                  <span>Download Client App APK ({apkVersion} • {apkSize})</span>
                </a>

                <a
                  href={mirrorApkUrl}
                  download="Aegis-Client.apk"
                  className="px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-emerald-400/50 text-slate-200 text-xs sm:text-sm font-mono font-semibold transition-all inline-flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4 text-emerald-400" />
                  <span>Aegis-Client.apk (Mirror)</span>
                </a>

                <a
                  href={localFallbackUrl}
                  download="Supervex-Companion-v1.0.4.apk"
                  className="px-4 py-3.5 rounded-xl bg-[#050811] hover:bg-white/5 border border-white/10 text-slate-400 hover:text-white text-xs font-mono transition-all inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Direct Web Fallback</span>
                </a>
              </div>

              {/* Package Metadata Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono pt-1">
                <div className="p-3 rounded-xl bg-[#050811] border border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase block">Package ID</span>
                  <span className="text-emerald-400 font-bold truncate block">{DOWNLOADS_DATA.android.packageName}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#050811] border border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase block">Android Support</span>
                  <span className="text-slate-200 font-bold block">Android 10+ (API 29+)</span>
                </div>
                <div className="p-3 rounded-xl bg-[#050811] border border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase block">Root Status</span>
                  <span className="text-emerald-400 font-bold block">Zero Root Required</span>
                </div>
                <div className="p-3 rounded-xl bg-[#050811] border border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase block">License</span>
                  <span className="text-cyan-300 font-bold block">100% Free • Official</span>
                </div>
              </div>

              {/* SHA-256 Bar */}
              <div className="p-3.5 rounded-xl bg-[#050811] border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <div className="flex items-center gap-2 text-slate-400 overflow-hidden">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-emerald-400 font-bold shrink-0">SHA-256:</span>
                  <span className="truncate text-[11px] text-slate-300">{apkSha256}</span>
                </div>
                <button
                  onClick={handleCopySha}
                  className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  {copiedSha ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy Hash</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Scannable QR Code Card */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#050811] border border-emerald-500/30 text-center space-y-4">
              <div className="text-xs font-mono font-bold text-emerald-300 flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-emerald-400" />
                <span>ফোনের ক্যামেরা দিয়ে সরাসরি স্ক্যান করুন</span>
              </div>
              <div className="w-48 h-48 p-3 bg-white rounded-2xl shadow-[0_0_30px_rgba(16,185,129,0.25)] flex items-center justify-center">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(primaryApkUrl)}`}
                  alt="Scan QR to Download Supervex Android Client App APK"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Android ফোনের ক্যামেরা দিয়ে এই QR কোড স্ক্যান করলেই সরাসরি অফিসিয়াল GitHub Release থেকে <code className="text-emerald-300">{apkSize}</code> APK ডাউনলোড শুরু হবে।
              </p>
              <button
                onClick={onOpenAdbGuide}
                className="w-full px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Wireless ADB Setup Guide খুলুন</span>
              </button>
            </div>
          </div>
        </section>

        {/* 6 Core Capabilities Grid */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00F2FF]/10 border border-[#00F2FF]/30 text-[#00F2FF] text-xs font-mono mb-3">
                <Layers className="w-3.5 h-3.5" />
                <span>CLIENT APP CAPABILITIES</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
                ক্লায়েন্ট অ্যাপে যা যা থাকছে
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md">
              পিসির Supervex Desktop অ্যাপের সাথে সিঙ্ক হয়ে আপনার অ্যান্ড্রয়েড ফোনের সব কাজ স্বয়ংক্রিয়ভাবে সম্পন্ন করে।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CLIENT_CAPABILITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#0a0f1e]/90 border border-white/10 hover:border-emerald-500/40 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                      {item.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                    <div className="text-xs font-mono text-emerald-300 mt-0.5">{item.bnTitle}</div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4-Step Setup & Pairing Guide */}
        <section className="rounded-3xl bg-[#0a0f1e]/90 border border-white/10 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                ৪ ধাপে সেটআপ ও পিসির সাথে কানেকশন
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                মাত্র ২ মিনিটে কোনো Root ছাড়াই আপনার ফোন ও ল্যাপটপ যুক্ত করুন।
              </p>
            </div>
            <button
              onClick={onOpenDownload}
              className="px-4 py-2.5 rounded-xl bg-[#00F2FF]/15 hover:bg-[#00F2FF]/25 border border-[#00F2FF]/40 text-[#00F2FF] text-xs font-mono font-bold transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <Monitor className="w-4 h-4" />
              <span>Supervex PC v1.0.5 ডাউনলোড করুন</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SETUP_STEPS.map((st) => (
              <div
                key={st.step}
                className="p-5 rounded-2xl bg-[#050811] border border-white/10 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-mono font-bold">
                    STEP {st.step}
                  </span>
                  <h3 className="font-display text-base font-bold text-white">{st.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{st.desc}</p>
                </div>
                <div className="pt-2 flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Workflow</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sample Voice Prompts for Client App */}
        <section className="space-y-5">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              নমুনা ভয়েস কমান্ড (পিসি থেকে ফোন নিয়ন্ত্রণ)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              পেয়ার করার পর Supervex Desktop-এ নিচের মতো যেকোনো বাংলা বা ইংরেজি ভয়েস কমান্ড দিন:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SAMPLE_VOICE_COMMANDS.map((cmd) => (
              <div
                key={cmd.id}
                className="p-5 rounded-2xl bg-[#0a0f1e]/90 border border-white/10 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
                    <Mic className="w-3.5 h-3.5 text-emerald-400" />
                    {cmd.title}
                  </span>
                  <button
                    onClick={() => handleCopyCmd(cmd.prompt, cmd.id)}
                    className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedCmdId === cmd.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="p-3 rounded-xl bg-[#050811] border border-white/5 text-xs font-mono text-slate-200 italic">
                  "{cmd.prompt}"
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ClientAppPage;
