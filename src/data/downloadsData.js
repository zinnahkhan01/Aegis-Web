export const DOWNLOADS_DATA = {
  windows: {
    title: "Windows Desktop Application",
    version: "v1.0.6",
    architecture: "x64 (64-bit Native)",
    size: "433.0 MB",
    osSupport: "Windows 10 / Windows 11 (Build 19041+)",
    sha256: "f7c3180d81b619adf0ac1a7f9dd7413e0c9811ad932dce666eb7204d0c60d453",
    installerUrl: "https://github.com/zinnahkhan01/Aegis-Web/releases/download/v1.0.6/Supervex-AI-Setup-v1.0.6-x64.exe",
    portableUrl: "https://github.com/zinnahkhan01/Aegis-Web/releases/download/v1.0.6/Supervex-AI-Portable-v1.0.6-x64.zip",
    releaseDate: "December 2026",
    features: [
      "Main-UI OSINT Execution & Reporting: Run Username, Email, Phone, Domain, IP, Facebook & Photo OSINT directly from Home, Chat, or Voice",
      "Interactive OSINT Report Card & Exports: Spoken Bengali executive summary + 1-click HTML, PDF, JSON, KML & OSINT Hub deep-link",
      "Gemini Live & Legacy Voice OSINT Sync: Real-time `osint_investigate` tool calling with automatic Main-UI visual report delivery",
      "Advanced OS & Hardware Control + 10s Safety Gate: Pure ctypes Volume/Brightness, Wi-Fi/Bluetooth & Power Confirmation",
      "Cognitive Total-System Memory, Crash Recovery, MS Word Ribbon Automation & Wireless Android Companion Bridge"
    ]
  },
  android: {
    title: "Android Mobile Companion",
    version: "v1.0.4",
    packageName: "com.zinnah.aegis_client",
    size: "12.7 MB",
    sha256: "0f1ca21f3052c3c703728a74bdb7da4c4d8dfd7bed833291a6860bd2da9f7af3",
    osSupport: "Android 10.0+ (API Level 29+)",
    apkUrl: "/downloads/Supervex-Companion-v1.0.4.apk",
    githubApkUrl: "https://github.com/zinnahkhan01/Aegis-Web/releases/download/v1.0.5/Supervex-Companion-v1.0.4.apk",
    githubAegisClientUrl: "https://github.com/zinnahkhan01/Aegis-Web/releases/download/v1.0.5/Aegis-Client.apk",
    releaseDate: "December 2026",
    features: [
      "Direct WebSocket & Cloudflare Tunnel remote control",
      "Accessibility Service for UI tap, swipe & scroll gestures",
      "Secure keyguard PIN unlock receiver",
      "WhatsApp, SMS & app launcher background bridge",
      "Low battery drain background service"
    ]
  },
  ios: {
    title: "iOS Ecosystem Bridge",
    version: "v1.0-beta (TestFlight)",
    status: "Private Beta / Waitlist",
    osSupport: "iOS 16.4+ / iPadOS 16.4+",
    features: [
      "Web Companion Dashboard (PWA)",
      "Siri Shortcuts voice integration bridge",
      "Encrypted WebRTC telemetry stream",
      "Cross-device clipboard & task sync"
    ]
  },
  requirements: {
    minimum: {
      os: "Windows 10 64-bit",
      cpu: "Intel Core i5 (8th Gen) or AMD Ryzen 5 2600",
      ram: "8 GB DDR4",
      storage: "5 GB Free SSD Space",
      network: "Broadband connection for Gemini Live audio stream",
      gpu: "Integrated Graphics (DirectX 11 compatible)"
    },
    recommended: {
      os: "Windows 11 64-bit (Latest build)",
      cpu: "Intel Core i7/i9 (12th Gen+) or AMD Ryzen 7 5800X+",
      ram: "16 GB - 32 GB DDR4/DDR5",
      storage: "10 GB NVMe M.2 SSD",
      network: "Low-latency Wi-Fi 6 or Gigabit Ethernet",
      gpu: "NVIDIA RTX 3060+ / AMD RX 6700+ (CUDA/Vulkan hardware acceleration)"
    }
  },
  releaseNotes: [
    {
      version: "v1.0.6",
      date: "December 27, 2026",
      tag: "Latest Stable Release",
      items: [
        "Main-UI OSINT Execution & Reporting: Trigger full Username, Email, Phone, Domain, IP, Facebook & Photo OSINT investigations directly from Home, Chat, or Voice (`/osint` or natural Bengali/English commands) without switching windows.",
        "Direct Photo OSINT Attachment (`📎`) in Home & Chat: Upload any photo directly from the command bar via `/api/v1/chat/osint-photo` (20 MB limit, EXIF/Device/Geolocation/Forensics) and receive a structured Report Card with KML map export.",
        "Gemini Live & Legacy Voice OSINT Integration: Added `osint_investigate` realtime tool calling and live WebSocket progress/report sync (`osint.main_ui_progress`, `osint.report_ready`) delivering both spoken Bengali executive briefings and visual Report Cards.",
        "Interactive `OSINTReportCard` & Blob-Safe Exports: View risk score, severity, findings, warnings, entity graph stats, and download HTML, PDF, JSON, and KML dossiers cleanly inside Electron or jump directly to OSINT Hub.",
        "Frozen-Mode & Program Files Hardening: Centralized `core/osint/storage/paths.py` so OSINT media vault, custom site rules, and caches write safely to `%APPDATA%\\Aegis-AI` under read-only installs."
      ]
    },
    {
      version: "v1.0.5",
      date: "December 4, 2026",
      tag: "Previous Release",
      items: [
        "Advanced OS & Hardware Control + 10s Yes/No Safety Gate: Thread-safe pure ctypes CoreAudio volume control (resolving COM RPC_E_CHANGED_MODE), WMI + Dxva2 display brightness, Wi-Fi/Bluetooth toggles, and privilege-enabled Lock/Shutdown/Restart/Sleep/Hibernate with a mandatory 2-stage Yes/No permission gate & 10-second countdown.",
        "Cognitive Total-System Memory & Crash-Resilient Continuity: Write-ahead SQLite turn journal, multi-step workflow persistence, spatial active-app observer, and automatic restoration of exact conversation, active tab, draft input, and interrupted tasks after sudden laptop shutdown.",
        "Gemini Live First-Connect & Hardware AEC Echo Shield: Connects directly to Gemini Live at startup with single-active-session WebSocket locking, 600ms post-speech acoustic decay cooldown, 1.0s startup warmup gate, and hardware echoCancellation/noiseSuppression/autoGainControl.",
        "On-Demand Window Pin-on-Top & OSINT Hub Z-Order: Removed forced global alwaysOnTop from the main UI so OSINT Hub and external tools open cleanly on top; added voice/chat commands to pin or unpin any app on demand.",
        "Resilient Voice TTS & Tool Execution: Automatic Google Translate HTTP MP3 fallback when Edge-TTS returns HTTP 403, isolated Gemini Live tool error handling, and internal thought-chunk filtering."
      ]
    },
    {
      version: "v1.0.4",
      date: "October 30, 2026",
      tag: "Previous Release",
      items: [
        "1-Click Gmail & Firebase Real OAuth Login/Signup: Authenticate with real Google OAuth accounts or instant 1-Click Gmail sign-in inside Settings → Account & Profile, complete with verified Google badges.",
        "Editable Executive Profile & Photo Upload: Upload custom profile photos (PNG/JPG/WebP), choose executive presets, edit full professional/academic details (Organization, Skills, Bio, Social Links), and auto-fill Word CVs & letters.",
        "Personalized '<Name> Sir' AI Voice & Chat Addressing: Dynamic '<Name> Sir' addressing (e.g., 'Zinnah Sir') across Gemini Live duplex voice, startup greeting, and all desktop/document agents in Bengali & English.",
        "MS Word Full Ribbon Automation (Insert, Design, Layout & View Tabs): Automate Cover Pages, Shapes (Rectangle, Circle, Arrow, Star, Banner), Text Boxes, Hyperlinks, Page Numbers, Drop Caps, 7 Document Themes, Page Background Colors, 4-Sided Page Borders, Multi-Column Layouts (1/2/3 cols), Line Numbers, and Zoom/View Modes.",
        "Advanced MS Word Table Cell & Row/Column Engine: Target 1st row, 1st column, last row, specific cells, or every cell across all tables with Bengali/English voice commands plus deep Find & Replace inside tables.",
        "Live Download & User Telemetry Dashboard: Real-time GitHub Releases download counter across all versions + verified Firebase/Gmail user account telemetry directly inside the app.",
        "Android Mobile Companion APK (v1.0.4) & Official Support: Direct 1-click APK & QR code download on the website and official support at supervexai@gmail.com."
      ]
    },
    {
      version: "v1.0.3",
      date: "October 29, 2026",
      tag: "Voice & Office Engine Update",
      items: [
        "Upgraded Edge-TTS to v7.3.1 (Sec-MS-GECDRM Chromium 143.0.3650.96) resolving HTTP 403 neural speech synthesis errors for Bengali & English voices.",
        "Enhanced UniversalFocusManager with full Bengali application name resolution ('মাইক্রোসফট ওয়ার্ড' → winword.exe, 'নোটপ্যাড' → notepad.exe, 'ক্রোম' → chrome.exe).",
        "Added STA COM Worker Thread architecture for thread-safe live Microsoft Word automation."
      ]
    },
    {
      version: "v1.0.1 Beta",
      date: "October 2026",
      tag: "Multi-Platform Release",
      items: [
        "Android Mobile Companion APK: Direct WebSocket & Cloudflare Tunnel mobile remote control with Accessibility gesture service.",
        "Gemini Live Native Duplex Audio: Zero-lag voice streaming with automatic speech interruption handling.",
        "Stealth Playwright Engine: Complete YouTube video ad-blocking and native playback controls without third-party extensions.",
        "Transactional File Undo Buffer: Persistent SQLite journal for all file deletions, moves, and renames with instant single-click undo."
      ]
    },
    {
      version: "v0.9.0 Alpha",
      date: "September 2026",
      tag: "Internal Preview",
      items: [
        "Reduced standby idle memory consumption using lazy sub-agent loading.",
        "Added WhatsApp contact name fuzzy resolution algorithm.",
        "Fixed multi-monitor screen capture coordinate calculation in see_screen."
      ]
    }
  ]
};
