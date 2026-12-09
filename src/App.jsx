import React, { useState, useEffect } from "react";
import { LanguageProvider } from "./context/LanguageContext";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FeatureGrid } from "./components/FeatureGrid";
import { ComingSoonFeatures } from "./components/ComingSoonFeatures";
import { Architecture } from "./components/Architecture";
import { MobileClientSection } from "./components/MobileClientSection";
import { CommandSimulator } from "./components/CommandSimulator";
import { DownloadHub } from "./components/DownloadHub";
import { SecurityPrivacy } from "./components/SecurityPrivacy";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";
import { Modals } from "./components/Modals";
import { GeoLanguageToast } from "./components/GeoLanguageToast";
import { MsOfficePage } from "./components/MsOfficePage";
import { ClientAppPage } from "./components/ClientAppPage";
import { FileText, ArrowRight, Sparkles, Smartphone } from "lucide-react";

const resolvePageFromLocation = () => {
  if (typeof window === "undefined") return "home";
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  if (hash === "#ms-office" || path === "/ms-office" || path.startsWith("/ms-office/")) {
    return "ms-office";
  }
  if (hash === "#client-app" || path === "/client-app" || path.startsWith("/client-app/")) {
    return "client-app";
  }
  return "home";
};

export function AppContent() {
  const [activeModal, setActiveModal] = useState(null);
  const [currentPage, setCurrentPage] = useState(() => resolvePageFromLocation());

  useEffect(() => {
    const syncRoute = () => {
      const next = resolvePageFromLocation();
      setCurrentPage(next);
      if (next !== "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("popstate", syncRoute);
    window.addEventListener("hashchange", syncRoute);
    return () => {
      window.removeEventListener("popstate", syncRoute);
      window.removeEventListener("hashchange", syncRoute);
    };
  }, []);

  const navigateTo = (page) => {
    setCurrentPage(page);
    if (typeof window !== "undefined") {
      const targetPath =
        page === "ms-office"
          ? "/ms-office"
          : page === "client-app"
          ? "/client-app"
          : "/";
      if (window.history && window.history.pushState) {
        window.history.pushState({ page }, "", targetPath);
      } else {
        window.location.hash = page === "home" ? "" : `#${page}`;
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleOpenDownload = () => {
    if (currentPage !== "home") {
      navigateTo("home");
      setTimeout(() => {
        const el = document.querySelector("#downloads");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
      return;
    }
    const el = document.querySelector("#downloads");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 font-sans selection:bg-[#00F2FF]/30 selection:text-white relative">
      {/* Sticky Glass Navbar */}
      <Navbar 
        onOpenDownload={handleOpenDownload} 
        onOpenMsOffice={() => navigateTo("ms-office")}
        onOpenClientApp={() => navigateTo("client-app")}
        onGoHome={() => navigateTo("home")}
        activePage={currentPage}
      />

      {/* Conditional Page Rendering */}
      {currentPage === "ms-office" ? (
        <MsOfficePage 
          onBack={() => navigateTo("home")}
          onOpenDownload={handleOpenDownload}
        />
      ) : currentPage === "client-app" ? (
        <ClientAppPage
          onBack={() => navigateTo("home")}
          onOpenAdbGuide={() => setActiveModal("adbGuide")}
          onOpenDownload={handleOpenDownload}
        />
      ) : (
        /* Main Home Page Flow */
        <main>
          {/* Hero with 3D Command Center Visual */}
          <Hero
            onOpenDownload={handleOpenDownload}
            onOpenClientApp={() => navigateTo("client-app")}
            onOpenReleaseNotes={() => setActiveModal("releaseNotes")}
            onOpenAdbGuide={() => setActiveModal("adbGuide")}
            onOpenWaitlist={() => setActiveModal("waitlist")}
          />

          {/* Quick Suite Callout Banners: MS Office AI Suite + Android Client App */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div 
                onClick={() => navigateTo("ms-office")}
                className="relative p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#2B579A]/25 via-[#00F2FF]/10 to-[#7C3AED]/20 border border-[#00F2FF]/30 hover:border-[#00F2FF] shadow-glow-cyan/20 hover:shadow-glow-cyan/40 transition-all duration-300 cursor-pointer group flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2B579A] to-[#1e3a8a] border border-[#00F2FF]/40 shadow-glow-cyan/40 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <FileText className="w-6 h-6 text-[#00F2FF]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-[10px] font-mono font-bold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        LIVE FEATURE
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">Microsoft Office AI Suite</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#00F2FF] transition-colors">
                      মাইক্রোসফট অফিস (Word) সম্পূর্ণ ভয়েস অটোমেশন
                    </h3>
                    <p className="text-xs text-slate-300 mt-1">
                      পাসওয়ার্ড দিয়ে ফাইল লক, টেবিলের নির্দিষ্ট কলামে লেখা, প্রফেশনাল সিভি তৈরি ও রিবন অটোমেশনের গাইড।
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center self-start gap-2 text-xs font-mono font-bold px-4 py-2 rounded-xl bg-[#00F2FF] text-[#050811] group-hover:translate-x-1 transition-all">
                  <span>গাইড ও উদাহরণ দেখুন</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              <div
                onClick={() => navigateTo("client-app")}
                className="relative p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-950/50 via-teal-900/20 to-[#00F2FF]/10 border border-emerald-500/35 hover:border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.12)] hover:shadow-[0_0_35px_rgba(16,185,129,0.28)] transition-all duration-300 cursor-pointer group flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-900 border border-emerald-400/50 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Smartphone className="w-6 h-6 text-emerald-200" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        ANDROID APK v1.0.4
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">Aegis / Supervex Client App</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                      মোবাইল ক্লায়েন্ট অ্যাপ — ওয়্যারলেস ফোন ও পিসি কন্ট্রোল
                    </h3>
                    <p className="text-xs text-slate-300 mt-1">
                      কোনো Root ছাড়াই Wireless ADB ও WebSocket দিয়ে পিসি থেকে ফোন আনলক, WhatsApp/SMS ও টাচ নিয়ন্ত্রণ।
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center self-start gap-2 text-xs font-mono font-bold px-4 py-2 rounded-xl bg-emerald-400 text-[#050811] group-hover:translate-x-1 transition-all">
                  <span>ক্লায়েন্ট অ্যাপ পেজ ও ডাউনলোড লিংক</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </section>

          {/* 15 Feature Showcase Bento Grid */}
          <FeatureGrid />

          {/* Autonomous Creator Suite & Enterprise Roadmap */}
          <ComingSoonFeatures
            onOpenWaitlist={() => setActiveModal("waitlist")}
          />

          {/* CEO Agent Architecture & Telemetry */}
          <Architecture />

          {/* Dedicated Android Mobile Aegis Client Companion Section */}
          <MobileClientSection
            onOpenAdbGuide={() => setActiveModal("adbGuide")}
            onOpenQrCode={() => setActiveModal("qrCode")}
            onOpenClientApp={() => navigateTo("client-app")}
          />

          {/* Interactive Try-A-Command Simulator */}
          <CommandSimulator />

          {/* Multi-Platform Download Hub */}
          <DownloadHub
            onOpenReleaseNotes={() => setActiveModal("releaseNotes")}
            onOpenQrCode={() => setActiveModal("qrCode")}
            onOpenAdbGuide={() => setActiveModal("adbGuide")}
            onOpenWaitlist={() => setActiveModal("waitlist")}
            onOpenClientApp={() => navigateTo("client-app")}
          />

          {/* Security & Privacy Guarantees */}
          <SecurityPrivacy />

          {/* Knowledge Base & Accordion FAQ */}
          <FaqSection />
        </main>
      )}

      {/* Modern Cyber Footer with Legal Modals & Support */}
      <Footer 
        onOpenPrivacy={() => setActiveModal("privacy")}
        onOpenTerms={() => setActiveModal("terms")}
        onOpenClientApp={() => navigateTo("client-app")}
      />

      {/* Interactive Modal Overlays */}
      <Modals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
      />

      {/* Floating Geo-IP Detected Language Confirmation Toast */}
      <GeoLanguageToast />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
