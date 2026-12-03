import React, { useState, useEffect, useMemo } from "react";
import FadeIn from "./FadeIn";
import { useLanguage } from "../context/LanguageContext";
import { ArrowRight, FileText, Code2 } from "lucide-react";

const getPrefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Hero = () => {
  const { language } = useLanguage();
  const isTr = language === "tr";

  const [typingProgress, setTypingProgress] = useState(() =>
    getPrefersReducedMotion() ? 1 : 0.05
  );
  const [showStats, setShowStats] = useState(() => getPrefersReducedMotion());

  const isTypingDone = typingProgress >= 1;

  useEffect(() => {
    if (getPrefersReducedMotion()) return;

    let rafId;
    let statsTimer;
    const duration = 2700;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const nextProgress = Math.min(1, 0.05 + (elapsed / duration) * 0.95);
      setTypingProgress(nextProgress);

      if (nextProgress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        statsTimer = setTimeout(() => {
          setShowStats(true);
        }, 150);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (statsTimer) clearTimeout(statsTimer);
    };
  }, []);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const codeLines = useMemo(
    () => [
      {
        num: "01",
        indentClass: "",
        tokens: [
          { text: "export const ", className: "text-[#E28AC3]" },
          { text: "developer ", className: "text-orange-400" },
          { text: "= ", className: "text-neutral-500" },
          { text: "{", className: "text-neutral-400" },
        ],
      },
      {
        num: "02",
        indentClass: "pl-4",
        tokens: [
          { text: "name", className: "text-amber-300" },
          { text: ": ", className: "text-neutral-500" },
          { text: '"Uygar Görmez"', className: "text-orange-100" },
          { text: ",", className: "text-neutral-500" },
        ],
      },
      {
        num: "03",
        indentClass: "pl-4",
        tokens: [
          { text: "education", className: "text-amber-300" },
          { text: ": ", className: "text-neutral-500" },
          {
            text: isTr
              ? '"Bilgisayar Mühendisliği (B.Sc.)"'
              : '"Computer Engineering (B.Sc.)"',
            className: "text-orange-100",
          },
          { text: ",", className: "text-neutral-500" },
        ],
      },
      {
        num: "04",
        indentClass: "pl-4",
        tokens: [
          { text: "focus", className: "text-amber-300" },
          { text: ": ", className: "text-neutral-500" },
          { text: "[", className: "text-neutral-400" },
        ],
      },
      {
        num: "05",
        indentClass: "pl-8",
        tokens: [
          { text: '"Full-Stack Web & Mobile"', className: "text-orange-100" },
          { text: ",", className: "text-neutral-500" },
        ],
      },
      {
        num: "06",
        indentClass: "pl-8",
        tokens: [
          { text: '"AI Agents & LLM Workflows"', className: "text-orange-100" },
          { text: ",", className: "text-neutral-500" },
        ],
      },
      {
        num: "07",
        indentClass: "pl-4",
        tokens: [
          { text: "]", className: "text-neutral-400" },
          { text: ",", className: "text-neutral-500" },
        ],
      },
      {
        num: "08",
        indentClass: "pl-4",
        tokens: [
          { text: "experience", className: "text-amber-300" },
          { text: ": ", className: "text-neutral-500" },
          {
            text: isTr
              ? '"3 Staj Deneyimi (Software Dev, Data Science, IT)"'
              : '"3 Internships (Software Dev, Data Science, IT)"',
            className: "text-orange-100",
          },
          { text: ",", className: "text-neutral-500" },
        ],
      },
      {
        num: "09",
        indentClass: "pl-4",
        tokens: [
          { text: "status", className: "text-amber-300" },
          { text: ": ", className: "text-neutral-500" },
          {
            text: '"Building scalable SaaS & AI products"',
            className: "text-orange-100",
          },
          { text: ",", className: "text-neutral-500" },
        ],
      },
      {
        num: "10",
        indentClass: "",
        tokens: [
          { text: "}", className: "text-neutral-400" },
          { text: ";", className: "text-neutral-500" },
        ],
      },
    ],
    [isTr]
  );

  const totalChars = useMemo(
    () =>
      codeLines.reduce(
        (acc, line) =>
          acc +
          line.tokens.reduce(
            (sum, token) => sum + Array.from(token.text).length,
            0
          ),
        0
      ),
    [codeLines]
  );

  const visibleCharCount = isTypingDone
    ? totalChars
    : Math.max(12, Math.floor(typingProgress * totalChars));

  const typedLines = useMemo(() => {
    let remaining = visibleCharCount;
    const result = [];

    for (let i = 0; i < codeLines.length; i += 1) {
      const line = codeLines[i];
      if (remaining <= 0) break;

      const slicedTokens = [];
      let lineComplete = true;

      for (const token of line.tokens) {
        if (remaining <= 0) {
          lineComplete = false;
          break;
        }
        const chars = Array.from(token.text);
        if (remaining >= chars.length) {
          slicedTokens.push({ text: token.text, className: token.className });
          remaining -= chars.length;
        } else {
          slicedTokens.push({
            text: chars.slice(0, remaining).join(""),
            className: token.className,
          });
          remaining = 0;
          lineComplete = false;
        }
      }

      const isActiveLine =
        !isTypingDone && (!lineComplete || remaining === 0 || i === codeLines.length - 1);

      result.push({
        num: line.num,
        indentClass: line.indentClass,
        tokens: slicedTokens,
        isActiveLine,
      });
    }

    return result;
  }, [codeLines, visibleCharCount, isTypingDone]);

  const statItems = [
    {
      key: "internships",
      type: "button",
      onClick: () => handleScrollTo("resume"),
      ariaLabel: isTr
        ? "Staj bölümüne git"
        : "Go to Internships in Resume",
      value: "3",
      label: isTr ? "Staj" : "Internships",
    },
    {
      key: "projects",
      type: "button",
      onClick: () => handleScrollTo("projects"),
      ariaLabel: isTr
        ? "Canlı Projeler bölümüne git"
        : "Go to Live Projects",
      value: "4+",
      label: isTr ? "Canlı Proje" : "Live Projects",
    },
    {
      key: "github",
      type: "link",
      href: "https://github.com/uygar-gormez28",
      ariaLabel: isTr
        ? "GitHub profilini yeni sekmede aç"
        : "Open GitHub profile in a new tab",
      value: "50+",
      label: isTr ? "GitHub Reposu" : "GitHub Repos",
    },
  ];

  const pillClasses =
    "group inline-flex items-center gap-2 py-1.5 text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer";

  return (
    <section className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center justify-center pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-bg-primary">
      {/* Restored Matrix / Desk Background Image (Centered Silhouette Between Columns) */}
      <img
        src="/img/Matrix.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 z-0 w-full h-full object-cover object-[55%_22%] lg:object-[center_22%] opacity-25 blur-[1px] lg:scale-[1.2] lg:-translate-x-[7%] pointer-events-none select-none"
      />

      {/* Dark Radial Gradient Overlay (darker center for readability, lighter edges) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.58) 55%, rgba(0, 0, 0, 0.5) 100%)",
        }}
      />

      {/* Subtle 40x40 Grid Texture with Radial Edge Fade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 opacity-60 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, #000 35%, transparent 100%)",
        }}
      />

      {/* Low-Opacity Bottom-Right Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-20 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full bg-gradient-to-tl from-[#431407]/50 via-[#7C2D12]/25 to-transparent blur-[120px] pointer-events-none z-0"
      />

      {/* Bottom Seamless Fade-Out into Page Primary Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-[#08090D]/20 to-[#08090D] pointer-events-none"
      />

      {/* Main 2-Column Content */}
      <div className="relative z-10 w-full max-w-container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Introduction & Value Proposition */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <FadeIn delay={100} className="w-full">
              {/* Role Eyebrow */}
              <p className="text-sm sm:text-base font-mono font-semibold tracking-wider text-[#E5A3CF] mb-4">
                COMPUTER ENGINEER • FULL-STACK &amp; AI DEVELOPER
              </p>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold font-heading tracking-tight leading-[1.1] mb-5">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#86396E] via-[#C2410C] to-[#F97316]">
                  Uygar Görmez
                </span>
              </h1>

              {/* Value Proposition */}
              <p className="text-content-secondary text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                {isTr
                  ? "Web, mobil ve yapay zeka tabanlı uçtan uca ürünler geliştiren Bilgisayar Mühendisi. Fikirleri ölçeklenebilir ve hızlı çalışan yazılım mimarilerine dönüştürüyorum."
                  : "Computer Engineer building end-to-end web, mobile, and AI-powered products. Turning ideas into scalable, high-performance software architectures."}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 mb-10 sm:mb-12">
                <button
                  type="button"
                  onClick={() => handleScrollTo("projects")}
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-[#86396E] to-[#EA580C] hover:from-[#9B4380] hover:to-[#F97316] shadow-lg shadow-orange-950/30 hover:shadow-orange-900/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {isTr ? "Projelerimi Keşfet" : "Explore Projects"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleScrollTo("resume")}
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full font-semibold text-sm sm:text-base text-content-primary bg-[#1C1412]/60 hover:bg-[#291A16]/80 border border-[#43281E]/80 hover:border-orange-500/45 backdrop-blur-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-4 h-4 text-orange-400" />
                  <span>{isTr ? "Özgeçmişi İncele" : "View Resume"}</span>
                </button>

                <a
                  href="/cv/Uygar_Gormez_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  title={isTr ? "CV'yi Görüntüle" : "View CV"}
                  aria-label={isTr ? "CV'yi Görüntüle" : "View CV"}
                  className="relative inline-flex items-center justify-center w-12 h-12 shrink-0 rounded-full p-[2px] overflow-hidden group hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-200 cursor-pointer bg-[#1C1412]/80 shadow-lg hover:shadow-orange-900/35"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-[-100%] animate-cv-orbit"
                    style={{
                      background:
                        "conic-gradient(from 0deg, transparent 0deg 25deg, #86396E 45deg, #1E3A8A 85deg, transparent 105deg 205deg, #F97316 235deg, #EA580C 275deg, transparent 295deg 360deg)",
                    }}
                  />
                  <span className="relative z-10 w-full h-full rounded-full bg-[#140F0E] group-hover:bg-[#1C1412] flex items-center justify-center font-semibold text-xs sm:text-sm tracking-wide text-content-primary group-hover:text-orange-300 transition-colors">
                    CV
                  </span>
                </a>
              </div>

              {/* Sleek Horizontal Metrics with Staggered Entrance Animation */}
              <div className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-3">
                {statItems.map((item, index) => (
                  <div
                    key={item.key}
                    className={`transition-all duration-500 ease-out ${
                      showStats
                        ? "opacity-100 translate-y-0 translate-x-0"
                        : "opacity-0 -translate-y-3 translate-x-3 pointer-events-none"
                    }`}
                    style={{
                      transitionDelay: showStats ? `${index * 150}ms` : "0ms",
                    }}
                  >
                    {item.type === "button" ? (
                      <button
                        type="button"
                        onClick={item.onClick}
                        aria-label={item.ariaLabel}
                        className={pillClasses}
                      >
                        <span className="text-2xl font-bold font-heading text-white group-hover:text-gradient transition-colors leading-none shrink-0">
                          {item.value}
                        </span>
                        <span className="text-xs text-zinc-400 group-hover:text-white transition-colors leading-tight max-w-[95px]">
                          {item.label}
                        </span>
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.ariaLabel}
                        className={pillClasses}
                      >
                        <span className="text-2xl font-bold font-heading text-white group-hover:text-gradient transition-colors leading-none shrink-0">
                          {item.value}
                        </span>
                        <span className="text-xs text-zinc-400 group-hover:text-white transition-colors leading-tight max-w-[95px]">
                          {item.label}
                        </span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Developer Code Editor Card (Vertically Centered) */}
          <div className="lg:col-span-6 w-full flex items-center">
            <FadeIn delay={200} className="w-full">
              {/* Glassmorphism Developer Card */}
              <div className="w-full rounded-2xl bg-[#0B0F19]/90 backdrop-blur-md border border-slate-800/80 shadow-2xl shadow-black/60 overflow-hidden">
                {/* Window Header Bar */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800/80 bg-[#0D121F]/80">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300">
                    <Code2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>uygar.config.ts</span>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider text-blue-300 bg-slate-800/80 border border-slate-700/50">
                    TS
                  </span>
                </div>

                {/* Syntax-Highlighted Typewriter Code Block */}
                <div className="p-4 sm:p-5 overflow-x-auto">
                  <pre className="relative font-mono text-xs sm:text-[13px] leading-relaxed">
                    {/* Invisible ghost lines lock final card dimensions to prevent layout shift */}
                    <code
                      aria-hidden="true"
                      className="invisible select-none pointer-events-none block"
                    >
                      {codeLines.map((line) => (
                        <div key={line.num} className="flex gap-3 sm:gap-4">
                          <span className="w-5 text-right shrink-0">
                            {line.num}
                          </span>
                          <span className={`whitespace-nowrap ${line.indentClass}`}>
                            {line.tokens.map((t, idx) => (
                              <span key={idx}>{t.text}</span>
                            ))}
                          </span>
                        </div>
                      ))}
                    </code>

                    {/* Active progressive typewriter overlay */}
                    <code className="absolute inset-0 block">
                      {typedLines.map((line) => (
                        <div key={line.num} className="flex gap-3 sm:gap-4">
                          <span
                            aria-hidden="true"
                            className="select-none text-neutral-600 w-5 text-right shrink-0"
                          >
                            {line.num}
                          </span>
                          <span className={`whitespace-nowrap ${line.indentClass}`}>
                            {line.tokens.map((token, idx) => (
                              <span key={idx} className={token.className}>
                                {token.text}
                              </span>
                            ))}
                            {line.isActiveLine && (
                              <span
                                aria-hidden="true"
                                className="inline-block w-[7px] h-[14px] bg-orange-400 align-middle ml-0.5 animate-pulse"
                              />
                            )}
                          </span>
                        </div>
                      ))}
                    </code>
                  </pre>

                  {/* Terminal Greeting Output */}
                  <div
                    className={`mt-3 pt-2.5 border-t border-slate-800/70 flex items-center gap-1.5 font-mono text-xs sm:text-[13px] transition-all duration-500 ease-out ${
                      isTypingDone
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-1"
                    }`}
                  >
                    <span className="text-orange-400 font-bold">&gt;</span>
                    <span className="text-emerald-300 font-medium">
                      {isTr ? "Selam 👋" : "Hello 👋"}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-block w-[7px] h-[14px] bg-orange-400 align-middle animate-pulse"
                    />
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
