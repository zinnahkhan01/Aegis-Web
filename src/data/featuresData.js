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
    title: "WhatsApp Web 10-Capability Suite",
    category: "web_mobile",
    badge: "10 Media & Msg Tools",
    accent: "emerald",
    shortDesc: "Send texts, documents, photos/videos, live webcam snaps, voice notes, polls, stickers, contact cards, live location, and undo deletes via WhatsApp Web.",
    description: "Never leave your keyboard or flow state. Simply speak in Bengali or English to resolve fuzzy contacts, snap a photo from your webcam, attach documents/audio, create polls, share live locations, or delete the last message — all automatically through WhatsApp Web.",
    highlights: [
      "Send Text, Documents (.pdf/.docx/.txt), Photos, Videos & Audio Voice Notes",
      "Snap instant Camera Photo (`action='camera'`) and dispatch directly via voice",
      "Create Interactive Polls, Stickers, Contact Cards & Share Current/Live Location",
      "Fuzzy contact matching, Open WhatsApp Web & 1-command Delete Last Message"
    ],
    sampleCommand: "ক্যামেরা দিয়ে ছবি তুলে সারাহকে হোয়াটসঅ্যাপে পাঠাও বা একটা পোল তৈরি করো।",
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
      "High-speed display frame capture (`see_screen`) with privacy redaction",
      "Document Reader & UI Detector for pixel-accurate button & text parsing",
      "Real-time webcam environmental perception (`see_camera`) & live Camera Feed",
      "Strict ephemeral in-RAM processing: zero image logs saved to disk"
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
    title: "OSINT Hub & 22-Scanner Intelligence Suite",
    category: "intelligence",
    badge: "22 Scanners • GEOINT Map",
    accent: "emerald",
    shortDesc: "Dedicated intelligence workspace featuring 22 specialized scanners: Photo Forensics/ELA, GEOINT Map, Identity, Username, Phone, Email & Domain Recon.",
    description: "Launch an interactive cyber intelligence console opening cleanly above the main UI. Run 22 scanners covering Photo GEOINT & ELA forensics, chrono/device analysis, interactive Leaflet evidence mapping, username/email/phone/Facebook dossiers, and mega-platform enumeration.",
    highlights: [
      "22 Specialized Scanners: Photo Forensics/ELA, Chrono, Device & Geo-Hints",
      "Interactive Leaflet Photo Evidence Map & Top-3 Visual GEOINT Hypotheses",
      "Multi-Source Identity, Username, Email, Phone, Facebook & Domain/IP Dossier",
      "Clean Z-order popup console with automated next-step OSINT query links"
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
  },
  {
    id: "coding-agent",
    number: "16",
    agentCode: "DEV::CODING_AGENT",
    title: "Autonomous Coding Agent (7 Dev Skills)",
    category: "coding_workflows",
    badge: "Generate • Debug • Test",
    accent: "cyan",
    shortDesc: "End-to-end software engineer: generates code, debugs tracebacks, refactors modules, reviews PRs, writes unit tests, and inspects whole repositories.",
    description: "Delegate complete engineering tasks inside your workspace. Equipped with 7 specialized coding skills, Supervex analyzes project architecture, writes multi-file patches, generates pytest/vitest suites, and executes code inside sandboxed checks.",
    highlights: [
      "7 Built-in Skills: Generate, Debug, Refactor, Code Review & Test Generation",
      "Safe code execution runner (`execute_code`) & multi-file Project Analysis",
      "Automatic traceback diagnosis from terminal logs or screen vision captures",
      "Seamless VS Code / IDE integration with workspace-aware diffing"
    ],
    sampleCommand: "Analyze the auth module, fix the token expiry bug, and generate unit tests.",
    toolSnippet: `// Autonomous 7-Skill Coding Agent
await codingAgent.executePipeline({
  skills: ["project_analysis", "debug_code", "refactor_code", "test_generation"],
  verifyWith: "pytest"
});`
  },
  {
    id: "research-agent",
    number: "17",
    agentCode: "INTEL::RESEARCH_AGENT",
    title: "Deep Research & Summarization Agent",
    category: "intelligence",
    badge: "Web Search & Synthesis",
    accent: "violet",
    shortDesc: "Autonomous web search, multi-document summarization, symbolic math computation, and semantic vector memory retrieval with cited synthesis.",
    description: "Conduct rapid deep-dive investigations across live web sources and your persistent ChromaDB/SQLite vector memory. Distills lengthy technical articles into structured executive briefs.",
    highlights: [
      "Live web search & multi-source cross-verification (`web_search`)",
      "Structured PDF/page summarization (`summarize`) & cited briefings",
      "Precision math & financial calculation engine (`math`)",
      "Reads/updates long-term semantic memory (`search_memory`, `save_memory`)"
    ],
    sampleCommand: "Research the latest WebSocket compression benchmarks and save a concise summary.",
    toolSnippet: `// Research & Vector Memory Synthesis
const findings = await researchAgent.deepSearch("WebSocket permessage-deflate latency");
await researchAgent.saveMemory({ topic: "ws_benchmarks", summary: findings.brief });`
  },
  {
    id: "goal-planner",
    number: "18",
    agentCode: "CORE::DAG_PLANNER",
    title: "Goal & DAG Multi-Step Planner Agent",
    category: "coding_workflows",
    badge: "9 Skills + Checkpoints",
    accent: "cyan",
    shortDesc: "Decomposes ambitious user goals into validated Dependency Graphs (DAG) with automatic step optimization, live progress tracking, and adaptive replanning.",
    description: "Powered by 9 planning skills (`goal_analysis`, `task_decomposition`, `dependency_analysis`, `plan_validation`, `replanning`, `checkpoint`), the Planner Agent turns a single voice sentence into a crash-safe multi-step execution pipeline.",
    highlights: [
      "Goal analysis & automated DAG task decomposition across multiple agents",
      "Dependency resolution, plan validation & critical-path optimization",
      "Durable SQLite checkpoints at every step for crash-resilient resumption",
      "Automatic dynamic replanning if any tool or API step fails mid-flight"
    ],
    sampleCommand: "Plan a complete deployment checklist for my app and execute step by step with checkpoints.",
    toolSnippet: `// 9-Skill DAG Planner with Checkpoints
const dag = await plannerAgent.buildPlan("Build & deploy Supervex release");
await workflowEngine.runWithCheckpoints(dag, { autoReplan: true });`
  },
  {
    id: "workflow-builder",
    number: "19",
    agentCode: "AUTO::WORKFLOW_ENGINE",
    title: "Visual Automation & Workflow Builder",
    category: "coding_workflows",
    badge: "No-Code Automation",
    accent: "emerald",
    shortDesc: "Dedicated Automation Dashboard with Visual Workflow Builder, Execution Feed, trigger scheduling, and reusable multi-agent macros.",
    description: "Chain desktop apps, scripts, browser tasks, WhatsApp dispatches, and hardware actions into one-click or voice-triggered visual workflows monitored in real time.",
    highlights: [
      "Visual WorkflowBuilder UI for chaining multi-agent step pipelines",
      "Real-time ExecutionFeed & AutomationStats telemetry inside Command Center",
      "Reusable parameterized WorkflowCards triggered by voice, UI, or schedule",
      "Full policy-engine validation and durable SQLite execution logs"
    ],
    sampleCommand: "Run my morning developer workflow: open VS Code, start server, and brief today's tasks.",
    toolSnippet: `// Visual Workflow Builder & Execution Engine
await workflowEngine.triggerWorkflow("morning_dev_setup", {
  steps: ["launch_vscode", "run_backend_dev", "read_daily_tasks"]
});`
  },
  {
    id: "plugin-system",
    number: "20",
    agentCode: "SYS::PLUGIN_HUB",
    title: "Extensible Plugin System & Dashboard",
    category: "platform",
    badge: "Hot-Loadable Plugins",
    accent: "violet",
    shortDesc: "Modular PluginDashboard hosting hot-loadable capabilities: WhatsApp Web, MS Word, YouTube Ad-Free, AdBlocker, Mobile WS Backend & System Automation.",
    description: "Discover, inspect, enable, and manage builtin and custom plugins directly from the Command Center. Every plugin exposes declarative capabilities callable cleanly by both Brain and Gemini Live.",
    highlights: [
      "Interactive PluginDashboard displaying live health & capability bindings",
      "Built-in suite: whatsapp_web, word, youtube, adblocker, mobile_app_backend, system_automation",
      "Manifest-driven capability discovery (`plugin_manager.discover_plugins()`)",
      "Strict compliance & policy sandboxing per plugin namespace"
    ],
    sampleCommand: "Open the Plugins dashboard and show which capabilities are active right now.",
    toolSnippet: `// Declarative Plugin Capability Invocation
const pm = new PluginManager();
await pm.executeCapability("adblocker", "shield.get_stats", {});`
  },
  {
    id: "assistant-suite",
    number: "21",
    agentCode: "LIFE::ASSISTANT_SUITE",
    title: "Executive Assistant Suite & Live Widgets",
    category: "vision_tasks",
    badge: "Email • Calendar • Weather",
    accent: "cyan",
    shortDesc: "Integrated daily cockpit with Email, Calendar, Notes, Reminder skills, Live Weather Widget, Headlines, and proactive Smart Suggestions.",
    description: "Manage your workday from a unified executive assistant suite. Draft emails, check calendar schedules, capture quick markdown notes, track weather, and act on context-aware smart suggestions.",
    highlights: [
      "Email drafting, Calendar scheduling, Notes & Reminder agent skills",
      "Right-panel Live Weather Widget, Tasks & Projects progress tracker",
      "Smart contextual Suggestions API & real-time Headlines surface",
      "Spoken morning/session briefings tailored to your `<Name> Sir` profile"
    ],
    sampleCommand: "What is today's weather in Dhaka, my calendar schedule, and pending projects?",
    toolSnippet: `// Executive Assistant Suite Dispatch
const weather = await assistantAgent.runSkill("weather_skill", { location: "Dhaka" });
const agenda = await assistantAgent.runSkill("calendar_skill", { range: "today" });`
  },
  {
    id: "subagent-manager",
    number: "22",
    agentCode: "OPS::SUBAGENT_MONITOR",
    title: "Sub-Agent Manager & Live Activity Feed",
    category: "platform",
    badge: "Real-Time Agent Registry",
    accent: "emerald",
    shortDesc: "Inspect every running neural sub-agent, loaded skills, latency metrics, and live event streams through SubAgentManager & AgentDetailsDrawer.",
    description: "Full observability into your multi-agent operating system. Watch sub-agents initialize skills on demand, inspect step latency, and diagnose tool invocations in real time.",
    highlights: [
      "SubAgentManager UI grid with live idle/working state indicators",
      "AgentActivityFeed streaming skill load times and orchestrator transitions",
      "AgentDetailsDrawer for inspecting registered capabilities & permissions",
      "Dynamic event bus telemetry synced over FastAPI REST + WebSockets"
    ],
    sampleCommand: "Open Agents monitor and check the latency of DesktopAgent and BrowserAgent.",
    toolSnippet: `// Live Agent Registry & Activity Telemetry
const registryStatus = await fetch("/api/v1/agents/status").then(r => r.json());`
  },
  {
    id: "windows-power-skills",
    number: "23",
    agentCode: "OS::POWER_USER_SUITE",
    title: "Windows Power-User Desktop Skills",
    category: "desktop",
    badge: "22 Desktop Skills",
    accent: "violet",
    shortDesc: "Deep Windows automation covering Virtual Desktops, Clipboard History, Process Control, Registry Skill, IDE & Rich Text Editor Control.",
    description: "Go far beyond launching apps. Switch Windows Virtual Desktops, manage clipboard contents safely, inspect/terminate background processes, control IDE terminals, and automate mouse/keyboard macros.",
    highlights: [
      "Virtual Desktop switching & multi-window snapping (`virtual_desktop_skill`)",
      "Clipboard preservation & instant Unicode/Bengali paste (`clipboard_skill`)",
      "Process monitoring (`process_skill`), Registry inspection & System Info",
      "Precision Mouse, Keyboard, Selection, Rich-Text & IDE Editor skills"
    ],
    sampleCommand: "Switch to Virtual Desktop 2, check running Python processes, and focus VS Code.",
    toolSnippet: `// 22-Skill DesktopAgent Power Suite
await desktopAgent.runSkill("virtual_desktop_skill", { action: "switch", desktop: 2 });`
  },
  {
    id: "youtube-music-updater",
    number: "24",
    agentCode: "MEDIA::MUSIC_AND_UPDATES",
    title: "YouTube Music Player, Auto-Updater & Alerts",
    category: "platform",
    badge: "Ad-Free Music & 1-Click Update",
    accent: "emerald",
    shortDesc: "Built-in YouTubeMusicPlayer widget with ad-free playback, 1-Click differential Auto-Updater (UpdateBanner + latest.yml), and Notification Center.",
    description: "Enjoy seamless background music right inside Supervex AI, stay notified cleanly via the Notification Center Drawer, and receive automatic differential desktop updates via `.blockmap` without losing your data or memory.",
    highlights: [
      "Built-in `YouTubeMusicPlayer` floating widget synced with voice media controls",
      "1-Click `electron-updater` checks GitHub Releases `latest.yml` + `.blockmap` deltas",
      "`UpdateBanner` download progress & restart-to-install preserving local SQLite/AppData",
      "Unified `NotificationCenterDrawer` for task alerts, system events & updates"
    ],
    sampleCommand: "Play focus music on the built-in player and check if a Supervex update is available.",
    toolSnippet: `// In-App Music Widget & Differential Auto-Updater
autoUpdater.checkForUpdatesAndNotify(); // Verifies latest.yml SHA-512 & .blockmap`
  }
];
