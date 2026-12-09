import React, { useState } from "react";
import DecayCard from "./DecayCard";
import FadeContent from "./FadeContent/FadeContent";
import LightTunnel from "./LightTunnel";
import TechText from "./TechText";
import { Icon } from "./Icons";
import {
  APP_VERSION,
  DOWNLOAD_INSTALLER,
  DOWNLOAD_PORTABLE,
  WINGET_COMMAND,
} from "../constants";

export function Hero({ onTriggerDownload, theme }) {
  const [copiedWinget, setCopiedWinget] = useState(false);

  const copyWinget = () => {
    navigator.clipboard.writeText(WINGET_COMMAND);
    setCopiedWinget(true);
    setTimeout(() => setCopiedWinget(false), 2000);
  };

  const keySpecs = [
    { label: "0 ms Cloud Latency", desc: "100% Local Execution", icon: "zap" },
    { label: "$0 Free Forever", desc: "No Subscriptions Ever", icon: "shield" },
    { label: "60 FPS GPU Zoom", desc: "Native Rust Engine", icon: "cpu" },
    { label: "Air-Gapped Privacy", desc: "Zero Telemetry & Tracking", icon: "lock" },
  ];

  return (
    <section className="product-hero relative pt-10 sm:pt-16 pb-14 sm:pb-20 overflow-hidden">
      <div className="product-hero-tunnel" aria-hidden="true">
        <LightTunnel
          cableColor="#a99bff"
          pulseColor="#e2dbff"
          tunnelColor="#6746ec"
          tunnelOpacity={0.28}
          cableCount={44}
          pulseDensity={0.36}
          speed={0.07}
          opacity={0.8}
          dpr={1}
          intro={false}
          mouseInteraction={false}
          clickSurge={false}
          centerX={0.27}
          lightMode={theme === "light"}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="product-hero-intro">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
              <span className="linear-badge">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                NATIVE WINDOWS APP · {APP_VERSION}
              </span>
            </div>

            <h1 className="product-wordmark" aria-label="PDFCatalyst">
              <TechText
                text="PDFCatalyst"
                fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                fontSize={110}
                fontWeight={800}
                letterSpacing={0}
                align="left"
                intro="none"
                sweep={false}
                draggable={false}
                clickKick={false}
                accentColor={theme === "light" ? "#5d41c5" : "#b9aaff"}
                specks={6}
              />
            </h1>
            <p className="product-hero-title">The offline PDF workbench.</p>

            {/* Punchy Essential Subtitle */}
            <p className="max-w-lg text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-6 sm:mb-8 leading-relaxed">
              Permanently redact sensitive text, run OCR on scanned documents, and measure CAD blueprints. Everything runs locally on Windows.
            </p>

            {/* Primary Download CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <a
                href={DOWNLOAD_INSTALLER}
                onClick={() => onTriggerDownload?.("installer")}
                className="btn-primary text-xs sm:text-sm py-3 sm:py-2.5 px-5 shadow-cyan-500/20 shadow-xl"
              >
                <Icon name="download" size={16} />
                <span>Download for Windows (x64)</span>
                <span className="text-[11px] font-mono opacity-80 ml-1 py-0.5 px-1.5 bg-black/20 rounded">
                  19.8 MB
                </span>
              </a>

              <a
                href={DOWNLOAD_PORTABLE}
                onClick={() => onTriggerDownload?.("portable")}
                className="btn-secondary text-xs sm:text-sm py-3 sm:py-2.5 px-4"
              >
                <Icon name="zap" size={15} />
                <span>Portable .exe</span>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 ml-1">
                  18.2 MB
                </span>
              </a>
            </div>

            {/* Terminal Winget Copy Pill */}
            <div className="inline-flex items-center gap-2 p-1.5 pl-3 pr-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-[11px] sm:text-xs font-mono text-slate-800 dark:text-slate-300 max-w-full overflow-x-auto scrollbar-none shadow-sm">
              <span className="text-emerald-600 dark:text-emerald-400 font-bold select-none">$</span>
              <span className="truncate">{WINGET_COMMAND}</span>
              <button
                onClick={copyWinget}
                className="p-1 sm:p-1.5 rounded-lg bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 text-slate-700 dark:text-slate-300 transition-colors flex items-center gap-1 shrink-0"
                title="Copy command to clipboard"
              >
                <Icon name={copiedWinget ? "check" : "copy"} size={12} />
                <span className="text-[10px]">{copiedWinget ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>
          <div className="product-hero-art hidden md:block" aria-hidden="true">
            <DecayCard
              image="/media/blueprint_cad.jpg"
              width="100%"
              height="auto"
              intensity={0.45}
              hoverDecay={0.28}
              idle={0}
              travel={12}
              tilt={3}
              scope="card"
              radius={22}
              className="aspect-[4/5]"
            />
          </div>
        </div>

        {/* Desktop App Window Showcase */}
        <FadeContent
          duration={0.45}
          threshold={0.05}
          className="relative mx-auto rounded-2xl p-1 bg-gradient-to-b from-slate-300 dark:from-white/15 via-slate-200 dark:via-white/5 to-transparent border border-slate-300 dark:border-white/15 shadow-2xl mb-8 sm:mb-12"
        >
          {/* Window Header */}
          <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-slate-100 dark:bg-[#10141f] rounded-t-xl border-b border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-rose-500 inline-block" />
              <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-amber-500 inline-block" />
              <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-emerald-500 inline-block" />
            </div>
            <div className="text-[10px] sm:text-[11px] font-mono text-slate-700 dark:text-slate-400 flex items-center gap-1.5 truncate max-w-[200px] sm:max-w-none">
              <Icon name="shield" size={12} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="truncate">PDFCatalyst Desktop — Native Rust (x64)</span>
            </div>
            <div className="text-right">
              <span className="text-[9px] sm:text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                OFFLINE
              </span>
            </div>
          </div>

          {/* Screenshot Container */}
          <div className="bg-slate-900 dark:bg-[#090a0f] rounded-b-xl overflow-hidden aspect-[16/10] sm:aspect-[16/9] relative">
            <img
              src="/app-screenshot.png"
              alt="PDFCatalyst Desktop Interface"
              className="w-full h-full object-cover object-top"
              loading="eager"
            />
            {/* Bottom overlay shimmer */}
            <div className="absolute inset-x-0 bottom-0 h-10 sm:h-14 bg-gradient-to-t from-slate-950/80 dark:from-[#090a0f] to-transparent pointer-events-none" />
          </div>
        </FadeContent>

        {/* 4 Essential High-Signal Specs Grid as Trust Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 text-left">
          {keySpecs.map((spec, i) => (
            <div
              key={i}
              className="p-3 sm:p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] shadow-sm"
            >
              <div className="flex items-center gap-1.5 sm:gap-2 text-emerald-600 dark:text-emerald-400 mb-1">
                <Icon name={spec.icon} size={14} className="shrink-0" />
                <span className="text-[11px] sm:text-xs font-semibold text-slate-900 dark:text-white truncate">
                  {spec.label}
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 font-mono truncate">
                {spec.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
