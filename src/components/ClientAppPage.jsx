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
  Radio,
  Terminal,
  Mic,
  CheckCircle2,
  ExternalLink,
  Monitor,
  Layers,
  Hand,
  ArrowUpDown,
  Keyboard,
  AppWindow,
  Camera,
  Home,
  Play,
  Activity
} from "lucide-react";

const TEST_ACTIONS = [
  {
    key: "tap",
    label: "tap (x, y)",
    bnLabel: "ট্যাপ করুন",
    icon: Hand,
    params: { x: 540, y: 1280 },
    ackResult: "tapped at (540,1280)"
  },
  {
    key: "swipe",
    label: "swipe (gesture)",
    bnLabel: "সোয়াইপ করুন",
    icon: ArrowUpDown,
    params: { x1: 540, y1: 1800, x2: 540, y2: 500, duration_ms: 300 },
    ackResult: "swiped (540,1800) → (540,500)"
  },
  {
    key: "type",
    label: "type (text)",
    bnLabel: "টেক্সট লিখুন",
    icon: Keyboard,
    params: { text: "আসসালামু আলাইকুম স্যার!" },
    ackResult: "typed 22 chars"
  },
  {
    key: "launch_app",
    label: "launch_app",
    bnLabel: "অ্যাপ খুলুন",
    icon: AppWindow,
    params: { package_name: "com.whatsapp" },
    ackResult: "Launched com.whatsapp"
  },
  {
    key: "unlock_device",
    label: "unlock_device",
    bnLabel: "স্ক্রিন ওয়েক/আনলক",
    icon: Lock,
    params: { wake_lock: "SCREEN_BRIGHT_WAKE_LOCK", full_screen_intent: true },
    ackResult: "Screen woken and unlock initiated."
  },
  {
    key: "get_screen",
    label: "get_screen",
    bnLabel: "লাইভ স্ক্রিনশট",
    icon: Camera,
    params: { api_level: "Android 11+ Accessibility", format: "base64_png" },
    ackResult: "data:image/png;base64,iVBORw0KGgoAAA...(184 KB)"
  },
  {
    key: "home",
    label: "home",
    bnLabel: "হোম স্ক্রিন",
    icon: Home,
    params: {},
    ackResult: "Pressed Android GLOBAL_ACTION_HOME"
  }
];

const CLIENT_CAPABILITIES = [
  {
    icon: Radio,
    title: "Persistent OkHttp WebSocket Service",
    bnTitle: "পোর্ট ৮৭৬৫ ও Cloudflare Tunnel ব্রিজ",
    desc: "Runs as an Android Foreground Service (DATA_SYNC) connecting directly to ws://<PC-IP>:8765 or wss://api.aegis-mobile.space with 20s ping keepalive and 2s→30s exponential auto-reconnect.",
    badge: "PORT 8765 / WSS"
  },
  {
    icon: Zap,
    title: "7 Real Remote Dispatcher Actions",
    bnTitle: "৭টি রিয়েল অ্যাক্সেসিবিলিটি কমান্ড",
    desc: "CommandDispatcher.kt executes tap, swipe, type, launch_app, unlock_device, get_screen, and home via AccessibilityNodeInfo & GestureDescription without root.",
    badge: "NO ROOT NEEDED"
  },
  {
    icon: Lock,
    title: "WakeLock & Secure PIN Vault",
    bnTitle: "স্ক্রিন ওয়েক ও এনক্রিপ্টেড পিন ভল্ট",
    desc: "Uses SCREEN_BRIGHT_WAKE_LOCK + high-priority fullScreenIntent alarm channel to wake locked screens while PC stores encrypted device PINs locally.",
    badge: "ENCRYPTED VAULT"
  },
  {
    icon: Terminal,
    title: "Live 50-Entry Terminal Console UI",
    bnTitle: "ইন-অ্যাপ লাইভ টার্মিনাল ও স্ট্যাটাস রিং",
    desc: "Jetpack Compose dashboard showing live connectionStatus, rotating StatusRing, custom device_id (aegis-<id>), real-time JSON ACK feed, and 1-tap SYS_CFG FAB.",
    badge: "COMPOSE UI"
  },
  {
    icon: Camera,
    title: "Android 11+ Live Screen Grab",
    bnTitle: "রিমোট স্ক্রিনশট ক্যাপচার (Base64)",
    desc: "Captures real-time phone display screenshots straight over the Accessibility API (`get_screen`) so Supervex Desktop AI can see & guide taps.",
    badge: "GET_SCREEN API"
  },
  {
    icon: Wifi,
    title: "Multi-Device Registration & History",
    bnTitle: "একাধিক ডিভাইস ও কমান্ড হিস্ট্রি",
    desc: "Supports multiple simultaneous mobile clients mapped by device_id in MobileSocketServer with 10s ACK futures and audit history.",
    badge: "MULTI-DEVICE"
  }
];

const SETUP_STEPS = [
  {
    step: "01",
    title: "APK ডাউনলোড ও ইনস্টল করুন",
    desc: "উপরের Download Client App APK বাটনে চাপ দিয়ে বা QR কোড স্ক্যান করে ফোনে Supervex-Companion-v1.0.4.apk (12.7 MB) ইনস্টল করুন।"
  },
  {
    step: "02",
    title: "SYS_CFG দিয়ে Accessibility অন করুন",
    desc: "অ্যাপের ডানপাশের নিচে থাকা SYS_CFG বাটনে ট্যাপ করুন → Installed Services → Aegis / Supervex Client অন করুন যাতে tap, swipe, type ও get_screen কাজ করে।"
  },
  {
    step: "03",
    title: "Server WebSocket URL দিন",
    desc: "লোকাল Wi-Fi-তে থাকলে ws://<আপনার-PC-IP>:8765 দিন, অথবা ইন্টারনেট থেকে চালাতে wss://api.aegis-mobile.space (Cloudflare Tunnel) বসিয়ে দিন।"
  },
  {
    step: "04",
    title: "Connect চাপুন ও পিসিতে টেস্ট করুন",
    desc: "Status Ring সবুজ হয়ে 'CONNECTED' দেখালে পিসিতে বলুন 'আমার ফোনে হোয়াটসঅ্যাপ ওপেন করো' — TerminalConsole-এ সাথে সাথে ACK দেখতে পাবেন!"
  }
];

const SAMPLE_VOICE_COMMANDS = [
  {
    id: "cmd-wake-wa",
    title: "ফোন ওয়েক করে WhatsApp খোলা",
    prompt: "আমার ফোন ওয়েক করে WhatsApp অ্যাপ ওপেন করো।"
  },
  {
    id: "cmd-screen-grab",
    title: "ফোনের লাইভ স্ক্রিনশট দেখা",
    prompt: "আমার মোবাইলের স্ক্রিন এখন কী দেখাচ্ছে তা স্ক্রিনশট নিয়ে বলো।"
  },
  {
    id: "cmd-scroll-tap",
    title: "স্ক্রল ও টাইপ অটোমেশন",
    prompt: "ফোনে নিচের দিকে সোয়াইপ করো এবং সার্চ বক্সে Supervex AI টাইপ করো।"
  },
  {
    id: "cmd-list-devices",
    title: "কানেক্টেড ডিভাইস তালিকা দেখা",
    prompt: "পিসির সাথে এখন কোন কোন মোবাইল ক্লায়েন্ট কানেক্টেড আছে দেখাও।"
  }
];

export function ClientAppPage({ onBack, onOpenAdbGuide, onOpenDownload }) {
  const [copiedSha, setCopiedSha] = useState(false);
  const [copiedCmdId, setCopiedCmdId] = useState(null);
  const [wsEndpoint, setWsEndpoint] = useState("wss://api.aegis-mobile.space");
  const [selectedActionKey, setSelectedActionKey] = useState("launch_app");
  const [terminalLogs, setTerminalLogs] = useState([
    { time: "22:30:01", action: "register", status: "SUCCESS", detail: "device_id=aegis-7f3a9b12 registered on port 8765" },
    { time: "22:30:04", action: "unlock_device", status: "SUCCESS", detail: "Screen woken and unlock initiated." }
  ]);
  const [lastPacket, setLastPacket] = useState({
    command: {
      command_id: "cmd-9a14c2e0",
      action: "launch_app",
      parameters: { package_name: "com.whatsapp" }
    },
    ack: {
      command_id: "cmd-9a14c2e0",
      status: "success",
      result: "Launched com.whatsapp",
      device_id: "aegis-7f3a9b12"
    }
  });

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

  const handleSimulateAction = (act) => {
    setSelectedActionKey(act.key);
    const cmdId = `cmd-${Math.random().toString(16).slice(2, 10)}`;
    const now = new Date();
    const timeStr = now.toTimeString().slice(0, 8);
    setLastPacket({
      command: {
        command_id: cmdId,
        action: act.key,
        parameters: act.params
      },
      ack: {
        command_id: cmdId,
        status: "success",
        result: act.ackResult,
        device_id: "aegis-7f3a9b12"
      }
    });
    setTerminalLogs((prev) => [
      { time: timeStr, action: act.key, status: "SUCCESS", detail: act.ackResult },
      ...prev.slice(0, 7)
    ]);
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
            <span>AEGIS NEURAL LINK • {apkVersion} • {apkSize}</span>
          </div>
        </div>

        {/* Hero & Direct Download Hub Card */}
        <section className="rounded-3xl bg-[#0a0f1e]/95 border border-emerald-500/35 p-6 sm:p-10 shadow-[0_0_50px_rgba(16,185,129,0.12)] relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Details & Primary Download CTAs */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00F2FF]/10 border border-[#00F2FF]/30 text-[#00F2FF] text-xs font-mono">
                <Smartphone className="w-3.5 h-3.5" />
                <span>AEGIS NEURAL LINK • PERSISTENT WEBSOCKET PORT 8765 &amp; CLOUDFLARE TUNNEL</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Aegis Neural Link —{" "}
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-[#00F2FF] bg-clip-text text-transparent">
                  Mobile Controller App
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                আমাদের আসল অ্যান্ড্রয়েড মোবাইল কন্ট্রোলার অ্যাপ (<code className="text-emerald-300">com.zinnah.aegis_client</code>)। OkHttp WebSocket Foreground Service ও Android Accessibility-র মাধ্যমে কোনো Root ছাড়াই পিসি থেকে ফোনে <strong>Tap, Swipe, Type, Launch App, Screen Wake/Unlock, Live Screenshot &amp; Home</strong> পরিচালনা করুন।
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
                  <span>Direct Web Mirror</span>
                </a>
              </div>

              {/* Package Metadata Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono pt-1">
                <div className="p-3 rounded-xl bg-[#050811] border border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase block">Package ID</span>
                  <span className="text-emerald-400 font-bold truncate block">{DOWNLOADS_DATA.android.packageName}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#050811] border border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase block">Transport</span>
                  <span className="text-slate-200 font-bold block">WS :8765 / WSS Tunnel</span>
                </div>
                <div className="p-3 rounded-xl bg-[#050811] border border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase block">Actions</span>
                  <span className="text-emerald-400 font-bold block">7 Native Commands</span>
                </div>
                <div className="p-3 rounded-xl bg-[#050811] border border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase block">Root Status</span>
                  <span className="text-cyan-300 font-bold block">Zero Root • Free</span>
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
                  alt="Scan QR to Download Aegis Neural Link APK"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                ফোনের ক্যামেরা দিয়ে স্ক্যান করলেই সরাসরি অফিসিয়াল GitHub Release থেকে <code className="text-emerald-300">{apkSize}</code> APK ডাউনলোড হবে।
              </p>
              <button
                onClick={onOpenAdbGuide}
                className="w-full px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Connection &amp; ADB Guide</span>
              </button>
            </div>
          </div>
        </section>

        {/* Interactive AEGIS NEURAL LINK Mobile Controller Tester */}
        <section className="rounded-3xl bg-[#0a0f1e]/95 border border-[#00F2FF]/30 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-mono mb-2">
                <Activity className="w-3.5 h-3.5 animate-pulse" />
                <span>INTERACTIVE MOBILE CONTROLLER SIMULATOR</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                আসল AEGIS NEURAL LINK ও ৭টি রিমোট কমান্ড টেস্ট করুন
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                অ্যাপের ভেতরে যে <code className="text-cyan-300">CommandDispatcher.kt</code> চলে, ডানপাশের বাটনে ক্লিক করে তার লাইভ JSON Command ও ACK দেখুন:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Phone Mockup matching AegisMainScreen.kt */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[340px] rounded-[36px] p-4 bg-[#070B14] border-2 border-[#00F2FF]/45 shadow-[0_0_45px_rgba(0,242,255,0.16)] font-mono text-xs space-y-4 relative">
                {/* Top App Header */}
                <div className="flex items-center gap-2.5 pt-1">
                  <div className="w-8 h-8 rounded-full border-2 border-[#00F2FF] bg-[#00F2FF]/10 flex items-center justify-center text-[#00F2FF] font-bold">
                    A
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm font-black tracking-widest text-[#00F2FF]">AEGIS NEURAL LINK</span>
                </div>

                {/* ServerConfigCard matching Compose card */}
                <div className="p-3.5 rounded-2xl bg-[#0D1426] border border-[#00F2FF]/35 space-y-2.5">
                  <div className="text-[10px] text-slate-400 uppercase">WebSocket Server URL</div>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => setWsEndpoint("wss://api.aegis-mobile.space")}
                      className={`px-2 py-1 rounded text-[10px] cursor-pointer border ${
                        wsEndpoint.startsWith("wss://")
                          ? "bg-[#00F2FF]/20 border-[#00F2FF] text-[#00F2FF]"
                          : "bg-black/40 border-white/10 text-slate-400"
                      }`}
                    >
                      Cloudflare WSS
                    </button>
                    <button
                      onClick={() => setWsEndpoint("ws://192.168.1.105:8765")}
                      className={`px-2 py-1 rounded text-[10px] cursor-pointer border ${
                        wsEndpoint.startsWith("ws://")
                          ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                          : "bg-black/40 border-white/10 text-slate-400"
                      }`}
                    >
                      Local LAN :8765
                    </button>
                  </div>
                  <div className="px-2.5 py-2 rounded-lg bg-[#050811] border border-white/10 text-[11px] text-cyan-200 truncate">
                    {wsEndpoint}
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>DEVICE_ID: <strong className="text-white">aegis-7f3a9b12</strong></span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">CONNECTED</span>
                  </div>
                </div>

                {/* Status Ring */}
                <div className="flex justify-center py-1">
                  <div className="w-24 h-24 rounded-full border-4 border-emerald-400/70 bg-emerald-500/10 flex flex-col items-center justify-center shadow-[0_0_24px_rgba(16,185,129,0.28)]">
                    <span className="text-[11px] font-bold text-emerald-300">ONLINE</span>
                    <span className="text-[9px] text-slate-400">Ping 20s OK</span>
                  </div>
                </div>

                {/* TerminalConsole */}
                <div className="p-3 rounded-xl bg-[#04070E] border border-white/10 space-y-1.5 max-h-44 overflow-y-auto">
                  <div className="flex items-center justify-between text-[10px] text-slate-500 border-b border-white/5 pb-1">
                    <span>TERMINAL_CONSOLE</span>
                    <span>SYS_CFG READY</span>
                  </div>
                  {terminalLogs.map((log, i) => (
                    <div key={i} className="text-[10px] leading-snug">
                      <span className="text-slate-500">[{log.time}]</span>{" "}
                      <span className="text-emerald-400 font-bold">{log.action}</span>{" "}
                      <span className="text-cyan-300">→ {log.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 7 Action Test Buttons + Live JSON Command/ACK Inspector */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h3 className="text-sm font-mono font-bold text-slate-300 mb-3 flex items-center gap-2">
                  <Play className="w-4 h-4 text-[#00F2FF]" />
                  <span>CommandDispatcher.kt-এর ৭টি অ্যাকশন ক্লিক করে টেস্ট করুন:</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TEST_ACTIONS.map((act) => {
                    const Icon = act.icon;
                    const isSelected = selectedActionKey === act.key;
                    return (
                      <button
                        key={act.key}
                        onClick={() => handleSimulateAction(act)}
                        className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          isSelected
                            ? "bg-emerald-500/15 border-emerald-400 text-white shadow-[0_0_18px_rgba(16,185,129,0.2)]"
                            : "bg-[#050811] border-white/10 hover:border-cyan-400/50 text-slate-300"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#00F2FF]">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-mono font-bold text-white">{act.label}</div>
                            <div className="text-[11px] text-slate-400">{act.bnLabel}</div>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#00F2FF]/15 text-[#00F2FF]">
                          Run →
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live JSON Wire Payload + ACK */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] font-mono">
                <div className="p-4 rounded-2xl bg-[#050811] border border-cyan-500/30 space-y-1.5">
                  <div className="text-[10px] font-bold text-[#00F2FF] uppercase">PC → Android (WebSocket JSON)</div>
                  <pre className="text-slate-300 whitespace-pre-wrap break-all">
                    {JSON.stringify(lastPacket.command, null, 2)}
                  </pre>
                </div>
                <div className="p-4 rounded-2xl bg-[#050811] border border-emerald-500/30 space-y-1.5">
                  <div className="text-[10px] font-bold text-emerald-400 uppercase">Android → PC (CommandAck JSON)</div>
                  <pre className="text-emerald-200 whitespace-pre-wrap break-all">
                    {JSON.stringify(lastPacket.ack, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6 Core Capabilities Grid */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00F2FF]/10 border border-[#00F2FF]/30 text-[#00F2FF] text-xs font-mono mb-3">
                <Layers className="w-3.5 h-3.5" />
                <span>REAL ANDROID ARCHITECTURE</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
                ক্লায়েন্ট অ্যাপের ভেতরের আসল ফিচারসমূহ
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md">
              পিসির MobileSocketServer (:8765) ও অ্যান্ড্রয়েডের OkHttp Foreground Service একসাথে কাজ করে রিয়েল-টাইমে ফোন কন্ট্রোল করে।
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
