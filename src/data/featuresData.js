export const FEATURES_DATA = [
  {
    id: "core-voice",
    number: "01",
    agentCode: "CORE::VOICE_LIVE",
    title: "Core AI & Voice Engine (Gemini Live)",
    category: "core",
    badge: "Real-Time Duplex Audio",
    accent: "cyan",
    shortDesc: "Natural, human-like voice conversation powered by Gemini Live with continuous Voice Activity Detection (VAD).",
    description: "Experience lightning-fast full-duplex spoken conversations with conversational interruptions, zero wake-word fatigue, and seamless CEO Agent delegation for multi-step reasoning, planning, and live coding.",
    highlights: [
      "Gemini Live First-Connect priority with single-session WebSocket lock",
      "Hardware Echo Cancellation (AEC), Noise Suppression & 600ms acoustic decay gate",
      "Sub-120ms Voice Activity Detection (VAD) & seamless natural interruption",
      "Automatic Google HTTP MP3 TTS fallback when Edge-TTS hits network limits"
    ],
    sampleCommand: "Supervex, let's design an automated backup plan for my project folder.",
    toolSnippet: `// Gemini Live Duplex Stream
const session = await geminiLive.connect({
  model: "gemini-2.5-flash-native-audio",
  duplex: true,
  vad: { sensitivity: 0.85, speechCutoffMs: 250 }
});
session.on("interruption", () => agent.haltPlayback());`
  },
  {
    id: "file-management",
    number: "02",
    agentCode: "SYS::FILE_SYSTEM",
    title: "Advanced File Management",
    category: "desktop",
    badge: "Safe Execution & Undo",
    accent: "violet",
    shortDesc: "Context-aware folder navigation, batch move/rename, one-click Recycle Bin purge, and instant undo.",
    description: "A robust file operations agent that retains spatial context. Say 'back' to return to your previous directory, batch-process hundreds of files with regular expressions, and rest easy with irreversible action protection and instant undo restore.",
    highlights: [
      "Context-aware spatial memory (navigate with 'open', 'back', 'cd')",
      "Batch operations by extension or pattern (move all .mp4 to Videos)",
      "Safe Execution Engine: Protected roots (C:\\Windows, System32)",
      "1-Click Recycle Bin purge and full Undo history recovery"
    ],
    sampleCommand: "Move all screenshot PNGs to Desktop\\Screenshots and undo if I made a mistake.",
    toolSnippet: `// File Agent with Undo Buffer
const fileOp = await fileAgent.batchMove({
  source: "~/Downloads/*.png",
  destination: "~/Desktop/Screenshots",
  safeMode: true,
  enableUndo: true
});
console.log("Undo token registered:", fileOp.undoId);`
  },
  {
    id: "browser-automation",
    number: "03",
    agentCode: "WEB::PLAYWRIGHT_STEALTH",
    title: "Browser Automation (Browser Agent)",
    category: "web_mobile",
    badge: "Stealth & Ad-Blocker",
    accent: "cyan",
    shortDesc: "Autonomous Playwright stealth browsing, native YouTube ad-blocking, player controls, and deep web research.",
    description: "Launch hardened headless or headed Playwright browsers equipped with intelligent anti-bot bypass. Enjoy ad-free YouTube streaming, automated video playback control, and synthesize complex research across dozens of web pages.",
    highlights: [
      "Playwright stealth mode bypassing common anti-bot traps",
      "Built-in YouTube ad-blocker without requiring browser extensions",
      "Voice-guided media control (play, pause, seek, volume, speed)",
      "Multi-tab research extraction with structured summarization"
    ],
    sampleCommand: "Play lofi chill beats on YouTube without ads and pause after 45 minutes.",
    toolSnippet: `// Playwright Stealth & Ad-Blocker
const browser = await playwrightAgent.launch({
  stealth: true,
  adBlocker: { youtube: true, genericOverlays: true }
});
await browser.navigate("https://youtube.com/watch?v=...");
await browser.player.setVolume(70);`
  },
  {
    id: "mobile-adb",
    number: "04",
    agentCode: "MOBILE::ADB_BRIDGE",
    title: "Mobile Control & ADB (Supervex Companion)",
    category: "web_mobile",
    badge: "PC-to-Android Bridge",
    accent: "emerald",
    shortDesc: "Seamless PC-to-Android control: wireless PIN unlock, app launcher, touch & swipe gestures, screenshots, and SMS.",
    description: "Turn your PC into a command hub for your Android phone. Pair via high-speed Wireless ADB or USB to unlock screens via secure PIN, launch apps, send SMS messages, simulate natural touch gestures, and stream screen frames.",
    highlights: [
      "Zero-cable Wireless ADB connection over local Wi-Fi",
      "Automated secure PIN unlock and display wake",
      "Natural touch, tap, and swipe coordinate simulation",
      "Direct SMS sending, notification reading, and screenshot grab"
    ],
    sampleCommand: "Unlock my phone, open Spotify, and like the currently playing track.",
    toolSnippet: `// Wireless ADB Companion Bridge
const phone = await adbBridge.connectWireless("192.168.1.104:5555");
await phone.wakeAndUnlock({ pin: "2849" });
await phone.launchApp("com.spotify.music");
await phone.simulateTap({ x: 540, y: 1920 });`
  },
  {
    id: "whatsapp-web",
    number: "05",
    agentCode: "COMM::WHATSAPP_ROUTER",
    title: "WhatsApp Web Automation",
    category: "web_mobile",
    badge: "Hands-Free Messaging",
    accent: "emerald",
    shortDesc: "Intelligent contact resolution and automated hands-free messaging straight through WhatsApp Web.",
    description: "Never leave your keyboard or flow state. Simply dictate your message and recipient name; Supervex resolves the closest contact match, opens the chat session, formats text, and dispatches it in seconds.",
    highlights: [
      "Fuzzy contact matching from local or synced address books",
      "Hands-free message dictation and confirmation preview",
      "Automated chat navigation and scheduled delivery",
      "Zero API fees ? runs locally through secure web session"
    ],
    sampleCommand: "Send WhatsApp to Sarah saying I will be 10 minutes late to the sync.",
    toolSnippet: `// WhatsApp Automation Plugin
const contact = await whatsapp.resolveContact("Sarah");
await whatsapp.sendMessage({
  recipient: contact.phone,
  message: "I will be 10 minutes late to the sync.",
  requireConfirmation: false
});`
  },
  {
    id: "desktop-control",
    number: "06",
    agentCode: "OS::DESKTOP_AGENT",
    title: "Desktop Control & CLI Execution",
    category: "desktop",
    badge: "Native App Dispatcher",
    accent: "violet",
    shortDesc: "Instant native app launching (VS Code, Notepad, VLC) and secure CLI script execution.",
    description: "Full control over your operating system environment. Supervex launches native applications, handles window states, runs automated PowerShell/Bash developer workflows, and manages background processes safely.",
    highlights: [
      "Universal launcher for native desktop programs and utilities",
      "Pure ctypes CoreAudio volume & WMI + Dxva2 display brightness control",
      "Script runner with output capturing and error recovery",
      "Granular 10s Yes/No confirmation gates for risky OS power commands"
    ],
    sampleCommand: "Open VS Code in my project directory and run the dev server in PowerShell.",
    toolSnippet: `// Native OS Application Dispatcher
await desktopAgent.launchApplication("code", {
  args: ["C:\\Projects\\Supervex-Web"],
  workspace: true
});
await desktopAgent.runScript("npm run dev", { background: true });`
  },
  {
    id: "vision-screen",
    number: "07",
    agentCode: "VISION::MULTI_MODAL",
    title: "Vision & Screen Analysis",
    category: "vision_tasks",
    badge: "see_screen & see_camera",
    accent: "cyan",
    shortDesc: "Real-time display screen capture analysis (see_screen) and webcam environmental perception (see_camera).",
    description: "Give your AI real eyes. Supervex inspects whatever is on your desktop monitor to diagnose coding bugs, summarize charts, inspect UI layouts, or switch to your webcam to see physical documents and objects in your room.",
    highlights: [
      "High-speed display frame capture with privacy redaction",
      "Multi-modal OCR, UI widget recognition, and error log debugging",
      "Real-time webcam environmental perception (see_camera)",
      "Strict in-memory processing: zero image logs saved to disk"
    ],
    sampleCommand: "Take a look at this error on my screen and tell me what went wrong.",
    toolSnippet: `// Vision Multi-Modal Engine
const screenFrame = await visionAgent.captureDisplay({ monitor: 1 });
const analysis = await geminiVision.analyze({
  image: screenFrame,
  prompt: "Diagnose error message in red terminal box"
});
return analysis.summary;`
  },
  {
    id: "command-center-ui",
    number: "08",
    agentCode: "TELEMETRY::DASHBOARD",
    title: "Command Center UI",
    category: "desktop",
    badge: "Glassy React & Tailwind",
    accent: "cyan",
    shortDesc: "A futuristic glassmorphism dashboard monitoring AI core telemetry, system resources, and active agents.",
    description: "An ultra-modern, cyberpunk desktop cockpit. Built with React and Tailwind CSS, the Command Center streams live hardware health, token metrics, active agent sub-processes, and instant toggleable controls.",
    highlights: [
      "Live telemetry for CPU, RAM, and GPU load",
      "Real-time AI core status (Gemini Live latency, token usage)",
      "Interactive module health badges with hot-reload diagnostics",
      "Glassmorphic design with customizable dark cyberpunk skins"
    ],
    sampleCommand: "Show system health and current AI core latency on the Command Center.",
    toolSnippet: `// Telemetry WebSocket Stream
const dashboard = new SupervexTelemetryStream();
dashboard.subscribe(["cpu", "memory", "agent_status", "llm_latency"]);
dashboard.on("metric_update", (telemetry) => {
  renderGlassHud(telemetry);
});`
  },
  {
    id: "task-management",
    number: "09",
    agentCode: "CRON::TASK_DAEMON",
    title: "Task Management & Proactive Reminders",
    category: "vision_tasks",
    badge: "manage_tasks & Cron",
    accent: "violet",
    shortDesc: "Proactive reminders, recurring todo scheduling, deadline tracking, and autonomous task execution.",
    description: "A proactive task daemon that never forgets. Schedule reminders, organize nested todo lists, trigger automated routines at specific times, and receive audible spoken heads-ups when important deadlines approach.",
    highlights: [
      "Natural language reminder syntax ('remind me in 30 minutes to commit code')",
      "Autonomous background cron jobs and recurring routines",
      "Priority-tiered todo queues with persistent local storage",
      "Spoken voice notifications synced with Windows Action Center"
    ],
    sampleCommand: "Remind me in 45 minutes to review the security audit PR and mark task #12 as completed.",
    toolSnippet: `// Autonomous Task & Reminder Daemon
await taskManager.createTask({
  title: "Review security audit PR",
  dueAt: Date.now() + 45 * 60 * 1000,
  priority: "HIGH",
  voiceNotification: true,
  actionHooks: ["notify_desktop", "speak_gemini_live"]
});`
  },
  {
    id: "cognitive-memory",
    number: "10",
    agentCode: "BRAIN::COGNITIVE_MEMORY",
    title: "Cognitive Total-System Memory & Crash Recovery",
    category: "core",
    badge: "4-Tier WAL Brain",
    accent: "cyan",
    shortDesc: "4-tier write-ahead cognitive memory that remembers every open app, workflow step, and chat across restarts or power loss.",
    description: "Supervex never loses your train of thought. Built with Sensory/Spatial window tracking, Episodic multi-step workflow journaling, Semantic fact consolidation, and a Write-Ahead Turn Journal — resuming your exact session, draft text, and unfinished tasks automatically.",
    highlights: [
      "Automatic detection & seamless resume after unexpected laptop shutdown",
      "Tracks exact active window, MS Word document, and Supervex UI tab",
      "Silently pre-loads into Gemini Live brain — answers when asked 'where did I stop?'",
      "Contradiction-resolving semantic memory store & one-command forget"
    ],
    sampleCommand: "ল্যাপটপ বন্ধ হওয়ার আগে আমি কোথায় ছিলাম এবং কোন কাজটি বাকি ছিল?",
    toolSnippet: `// 4-Tier Crash-Resilient Cognitive Continuity
const resumeState = await continuityManager.bootstrapResume(sessionId);
if (resumeState.wasUnexpectedShutdown) {
  await workflowEngine.resumeEpisode(resumeState.interruptedEpisodeId);
}`
  },
  {
    id: "hardware-safety-gate",
    number: "11",
    agentCode: "SYS::HARDWARE_GUARD",
    title: "Advanced OS & Hardware Control + 10s Safety Gate",
    category: "desktop",
    badge: "2-Stage Yes/No Gate",
    accent: "violet",
    shortDesc: "Real Windows volume, brightness, Wi-Fi/Bluetooth & power control protected by a 2-stage 10-second Yes/No safety confirmation.",
    description: "True OS-level hardware actuation engineered in pure ctypes CoreAudio (thread-safe across STA/MTA COM), WMI + Dxva2 display brightness, and SeShutdownPrivilege power control. Risky power actions require explicit voice or chat Yes/No approval before triggering a 10s cancellable timer.",
    highlights: [
      "Thread-safe Win32 CoreAudio volume control & Dxva2/WMI brightness",
      "Voice & chat control for Wi-Fi, Bluetooth, Lock, Shutdown, Restart, Sleep & Hibernate",
      "Mandatory 2-stage Yes/No confirmation gate + 10-second safety countdown",
      "Automatic pre-power cognitive memory flush before Shutdown/Restart"
    ],
    sampleCommand: "ল্যাপটপ শাটডাউন করো -> (১০ সেকেন্ড ওয়েট ও অনুমতি) -> হ্যাঁ, নিশ্চিত করো।",
    toolSnippet: `// RiskyActionGate 2-Stage Confirmation
const gate = await riskyActionGate.requestApproval({
  action: "shutdown_laptop",
  timeoutSeconds: 10,
  onConfirmed: () => powerController.shutdownLaptop(10)
});`
  },
  {
    id: "osint-hub",
    number: "12",
    agentCode: "INTEL::OSINT_HUB",
    title: "OSINT Hub & Intelligence Suite",
    category: "intelligence",
    badge: "Photo & Identity OSINT",
    accent: "emerald",
    shortDesc: "Integrated cyber intelligence workspace for Photo GEOINT, identity & username footprinting, domain/IP & public profile recon.",
    description: "Launch a dedicated cyber intelligence console that opens cleanly above the main Supervex UI. Perform multi-source username & email reconnaissance, visual Photo OSINT & GEOINT hypothesis ranking, EXIF forensic inspection, and structured dossier exports.",
    highlights: [
      "Multi-platform username, email, phone, and public profile enumeration",
      "AI-powered Photo OSINT & visual geolocation (GEOINT) workbench",
      "EXIF metadata forensics & automated next-step OSINT query links",
      "Clean Z-order popup management opening right above the main window"
    ],
    sampleCommand: "Open OSINT Hub and analyze uploaded photo for geolocation and public footprints.",
    toolSnippet: `// OSINT Hub & Photo GEOINT Dispatch
const intelReport = await osintAgent.investigate({
  targetType: "photo_geoint",
  runVisualHypotheses: true,
  extractExifForensics: true
});`
  },
  {
    id: "ms-word-suite",
    number: "13",
    agentCode: "OFFICE::WORD_SUITE",
    title: "MS Word Complete Ribbon & Table Engine",
    category: "desktop",
    badge: "Full Ribbon Automation",
    accent: "cyan",
    shortDesc: "Complete voice & text automation across MS Word's Home, Insert, Design, Layout, References, and View tabs plus table cell editing.",
    description: "Turn spoken Bengali or English instructions into formatted Word documents. Automate cover pages, shapes, hyperlinks, page borders, multi-column layouts, themes, CV auto-fill from your Executive Profile, password encryption, and deep table cell Find & Replace.",
    highlights: [
      "Full Ribbon control: Cover Pages, Themes, Borders, Columns, Drop Caps & View modes",
      "Precision Table Engine: edit 1st row, specific columns, or every cell via voice",
      "STA COM Worker Thread ensuring crash-free live Microsoft Word automation",
      "Auto-generate professional CVs & formal letters using your Executive Profile"
    ],
    sampleCommand: "ওয়ার্ডে একটা প্রফেশনাল ৩ কলামের টেবিল তৈরি করে প্রথম সারিতে হেডার লেখো।",
    toolSnippet: `// Live MS Word STA COM Worker Automation
await wordAgent.execute({
  action: "format_table_and_ribbon",
  theme: "Executive Slate",
  protectWithPassword: true
});`
  },
  {
    id: "gmail-executive-profile",
    number: "14",
    agentCode: "AUTH::EXECUTIVE_ID",
    title: "1-Click Gmail OAuth & Executive Profile",
    category: "core",
    badge: "Personalized '<Name> Sir'",
    accent: "violet",
    shortDesc: "Instant 1-Click Gmail & Firebase sign-in with customizable Executive Profile photo, bio, skills & personalized '<Name> Sir' addressing.",
    description: "Personalize Supervex AI to match your executive identity. Authenticate with Firebase / 1-Click Gmail OAuth inside Settings → Account & Profile, upload your photo, store organization & academic details, and have Gemini Live address you naturally as '<Name> Sir'.",
    highlights: [
      "1-Click Gmail & Firebase Cloud OAuth login/signup with verified badge",
      "Dynamic '<Name> Sir' voice & chat addressing in Bengali and English",
      "Custom profile photo upload (PNG/JPG/WebP) + executive presets",
      "Zero-effort auto-fill into Word CVs, formal letters, and cover templates"
    ],
    sampleCommand: "আমার প্রোফাইল আপডেট করে নাম Zinnah Khan সেট করো এবং আমাকে Sir বলে ডাকো।",
    toolSnippet: `// Executive Identity & Voice Personalization
const profile = await authManager.signInWithGmailOAuth();
geminiLive.setAddressingTitle(profile.addressTitle); // "Zinnah Sir"`
  },
  {
    id: "window-zorder",
    number: "15",
    agentCode: "WIN::ZORDER_CTRL",
    title: "On-Demand Window Pin-on-Top Manager",
    category: "desktop",
    badge: "Smart Z-Order",
    accent: "emerald",
    shortDesc: "Zero forced global always-on-top; tell Supervex via voice or chat to pin or unpin any specific app window on top whenever you need.",
    description: "No more fighting windows that block your screen. Supervex keeps its main UI unobstructed so OSINT Hub, browsers, and editors appear naturally in front — while giving you instant voice control to force or unpin Notepad, Chrome, Word, or any window on top.",
    highlights: [
      "Main UI always-on-top disabled by default so child hubs open naturally on top",
      "Voice commands like 'Notepad কে টপে ফোর্স করো' or 'Pin Chrome on top'",
      "Instant unpin single window or 'unpin all' via Win32 SetWindowPos",
      "Real-time spatial tracking remembers your pinned windows across turns"
    ],
    sampleCommand: "Notepad কে টপে ফোর্স করে রাখো, আর কাজ শেষে সব অ্যাপ টপ থেকে সরিয়ে দাও।",
    toolSnippet: `// On-Demand Win32 Topmost Window Control
await focusManager.setWindowTopmost("notepad", { pinned: true });
// Later: unpin everything cleanly
await focusManager.unpinAllWindows();`
  }
];
