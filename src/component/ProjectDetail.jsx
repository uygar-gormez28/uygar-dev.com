import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';
import { 
  ArrowLeft, 
  ArrowRight, 
  ExternalLink, 
  Github, 
  Target, 
  Briefcase, 
  Calendar, 
  Code, 
  Activity, 
  X,
  Maximize2
} from 'lucide-react';

const ProjectDetail = () => {
  const { id } = useParams();
  const { language, toggleLanguage } = useLanguage();
  const [activeModalImage, setActiveModalImage] = useState(null);

  const currentIndex = projects.findIndex((p) => p.id === id);
  const project = projects[currentIndex];

  const prevProject = currentIndex >= 0 
    ? projects[(currentIndex - 1 + projects.length) % projects.length] 
    : null;
  const nextProject = currentIndex >= 0 
    ? projects[(currentIndex + 1) % projects.length] 
    : null;

  // Keyboard navigation for image lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModalImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#08090D] flex flex-col items-center justify-center text-white px-4">
        <h1 className="text-3xl font-bold font-heading mb-4">
          {language === 'tr' ? "Proje Bulunamadı" : "Project Not Found"}
        </h1>
        <p className="text-content-secondary mb-6">
          {language === 'tr' 
            ? "Aradığınız proje mevcut değil veya kaldırılmış olabilir." 
            : "The project you are looking for does not exist."}
        </p>
        <Link 
          to="/#projects" 
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'tr' ? "Projeler Sayfasına Dön" : "Back to Projects"}</span>
        </Link>
      </div>
    );
  }

  const cs = project.caseStudy || {};
  const isTr = language === 'tr';

  return (
    <div className="min-h-screen bg-[#08090D] text-content-primary antialiased selection:bg-[#86396E]/40">
      
      {/* ─────────────────────────────────────────────────────────────
          1. TOP NAVIGATION BAR (STICKY)
      ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-[#08090D]/85 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link 
            to="/#projects" 
            className="group inline-flex items-center gap-2 text-sm font-semibold text-neutral-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>{isTr ? "Projeler" : "All Projects"}</span>
          </Link>

          <div className="hidden sm:block text-xs font-mono text-neutral-500 truncate max-w-xs">
            {project.title[language]} <span className="text-neutral-600">/</span> {isTr ? "Vaka Analizi" : "Case Study"}
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={toggleLanguage}
              aria-label={isTr ? "Switch to English" : "Türkçe diline geç"}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/[0.04] hover:bg-white/[0.08] text-neutral-300 hover:text-white border border-white/10 transition-all cursor-pointer"
            >
              <span className={language === 'tr' ? 'text-orange-400 font-bold' : 'text-neutral-500'}>TR</span>
              <span className="text-neutral-600">|</span>
              <span className={language === 'en' ? 'text-[#E5A3CF] font-bold' : 'text-neutral-500'}>EN</span>
            </button>
          </div>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          2. HERO SECTION
      ───────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-10 sm:pt-16 pb-12 sm:pb-20 border-b border-white/[0.06]">
        {/* Ambient subtle glow background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#86396E]/15 via-[#B84A58]/10 to-[#F97316]/12 blur-[120px] pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Pill */}
          {project.category && (
            <div className="mb-4">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-[#86396E]/15 text-[#E5A3CF] border border-[#86396E]/30">
                {project.category[language]}
              </span>
            </div>
          )}

          {/* Project Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight leading-tight mb-5">
            {project.title[language]}
          </h1>

          {/* Short Project Description */}
          <p className="text-base sm:text-xl text-neutral-300 leading-relaxed max-w-4xl mb-8">
            {project.description[language]}
          </p>

          {/* Metadata Specifications Bar */}
          {cs.clientOrContext && (
            <div className="bg-[#101116]/90 border border-white/[0.08] rounded-2xl p-5 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 shadow-xl">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-medium">
                  <Briefcase className="w-3.5 h-3.5 text-orange-400" />
                  <span>{isTr ? "Kurum / Bağlam" : "Client / Context"}</span>
                </div>
                <div className="text-sm sm:text-base font-semibold text-white">
                  {cs.clientOrContext[language]}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-[#D47EB6]" />
                  <span>{isTr ? "Zaman Çizelgesi" : "Timeline"}</span>
                </div>
                <div className="text-sm sm:text-base font-semibold text-white">
                  {cs.timeline[language]}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-medium">
                  <Code className="w-3.5 h-3.5 text-amber-400" />
                  <span>{isTr ? "Üstlendiğim Rol" : "My Role"}</span>
                </div>
                <div className="text-sm sm:text-base font-semibold text-white">
                  {cs.role[language]}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-medium">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{isTr ? "Mevcut Durum" : "Project Status"}</span>
                </div>
                <div className="text-sm sm:text-base font-semibold text-white">
                  {cs.status[language]}
                </div>
              </div>
            </div>
          )}

          {/* Tags & Action Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span 
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-white/[0.04] text-neutral-200 border border-white/[0.08]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col items-start sm:items-end gap-2">
              <div className="flex flex-wrap items-center gap-3">
                {project.website && (
                  <a 
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#86396E] via-[#B84A58] to-[#EA580C] hover:opacity-95 shadow-lg shadow-orange-900/35 transition-all"
                  >
                    <span>
                      {project.website.includes("vercel.app")
                        ? (isTr ? "Vercel Canlı Demo" : "Vercel Live Demo")
                        : (isTr ? "Canlı Web Sitesi" : "Live Demo")}
                    </span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                {project.github && project.github.startsWith("http") && (
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>{isTr ? "Kaynak Kodu" : "GitHub Repo"}</span>
                  </a>
                )}
              </div>

              {project.liveDemoNote && (
                <p className="text-xs italic text-neutral-400">
                  {project.liveDemoNote[language]}
                </p>
              )}
            </div>
          </div>

          {/* Large Project Hero Screenshot Showcase */}
          <div 
            onClick={() => setActiveModalImage({ url: project.image, caption: project.title[language] })}
            className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/[0.12] bg-[#101116] shadow-2xl cursor-pointer transition-all duration-300 hover:border-orange-500/40"
          >
            {/* Mock browser top bar */}
            <div className="h-10 bg-[#0d0e13] px-4 flex items-center justify-between border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/70 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70 inline-block" />
                <span className="w-3 h-3 rounded-full bg-green-500/70 inline-block" />
              </div>
              <div className="text-[11px] font-mono text-neutral-400 truncate max-w-xs px-3 py-0.5 rounded bg-white/[0.03] border border-white/[0.05]">
                {project.website || `https://${project.id}.uygar-dev.com`}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-neutral-400 group-hover:text-orange-300 transition-colors">
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline font-mono text-[11px]">{isTr ? "Büyüt" : "Expand"}</span>
              </div>
            </div>

            {/* Image container */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-black/40">
              <img 
                src={project.image} 
                alt={project.title[language]} 
                className={`w-full h-full ${project.imageClass || 'object-cover object-top'} group-hover:scale-[1.015] transition-transform duration-500`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-transparent opacity-30" />
            </div>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. CASE STUDY SECTIONS (01–03)
      ───────────────────────────────────────────────────────────── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">

        {/* 01 — PROJECT OVERVIEW */}
        {cs.overview && (
          <section className="bg-[#101116]/80 backdrop-blur-sm border border-white/[0.08] rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-xl">
            <div className="mb-4">
              <span className="text-xs font-mono font-bold tracking-widest text-gradient uppercase">
                01 — {isTr ? "Proje Genel Bakışı" : "Project Overview"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight mb-5">
              {isTr ? "Projenin Kapsamı ve Amacı" : "Scope & Mission"}
            </h2>
            <div className="text-neutral-300 leading-relaxed text-base sm:text-lg">
              <p>{cs.overview[language]}</p>
            </div>
          </section>
        )}

        {/* 02 — THE PROBLEM */}
        {cs.problem && (
          <section className="bg-[#101116]/80 backdrop-blur-sm border border-white/[0.08] rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-xl">
            <div className="mb-4">
              <span className="text-xs font-mono font-bold tracking-widest text-gradient uppercase">
                02 — {isTr ? "Problem ve İhtiyaç" : "The Problem"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight mb-5">
              {isTr ? "Çözülmesi Gereken Gerçek Dünya Problemi" : "The Real-World Engineering Friction"}
            </h2>
            <div className="border-l-2 border-[#B84A58]/70 pl-5 sm:pl-6 py-2 bg-[#86396E]/[0.04] rounded-r-xl">
              <p className="text-neutral-300 leading-relaxed text-base sm:text-lg">
                {cs.problem[language]}
              </p>
            </div>
          </section>
        )}

        {/* 03 — PROJECT GOALS */}
        {cs.goals && cs.goals[language] && (
          <section className="bg-[#101116]/80 backdrop-blur-sm border border-white/[0.08] rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-xl">
            <div className="mb-4">
              <span className="text-xs font-mono font-bold tracking-widest text-gradient uppercase">
                03 — {isTr ? "Proje Hedefleri" : "Project Goals"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight mb-6">
              {isTr ? "Temel Mühendislik Hedefleri" : "Key Engineering Objectives"}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {cs.goals[language].map((goal, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#86396E]/35 transition-all"
                >
                  <Target className="w-5 h-5 text-orange-400 mt-0.5 shrink-0" />
                  <span className="text-sm sm:text-base text-neutral-300 leading-snug">{goal}</span>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>

      {/* ─────────────────────────────────────────────────────────────
          4. BOTTOM PROJECT NAVIGATION (PREV / ALL / NEXT)
      ───────────────────────────────────────────────────────────── */}
      <footer className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 border-t border-white/[0.08]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          
          {/* Previous Project */}
          {prevProject && (
            <Link 
              to={`/project/${prevProject.id}`}
              className="group flex flex-col p-4 sm:p-5 rounded-2xl bg-white/[0.02] hover:bg-[#1C1412]/60 border border-white/[0.06] hover:border-orange-500/40 transition-all"
            >
              <div className="flex items-center gap-1.5 text-xs font-mono text-neutral-400 group-hover:text-orange-300 mb-1">
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                <span>{isTr ? "Önceki Proje" : "Previous Project"}</span>
              </div>
              <div className="text-base font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#86396E] group-hover:to-[#F97316] truncate">
                {prevProject.title[language]}
              </div>
              <div className="text-xs text-neutral-400 truncate mt-0.5">
                {prevProject.category[language]}
              </div>
            </Link>
          )}

          {/* All Projects Center Link */}
          <div className="flex justify-center order-last sm:order-none">
            <Link 
              to="/#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-white/[0.04] hover:bg-white/[0.08] text-neutral-300 hover:text-white border border-white/10 transition-all"
            >
              <span>{isTr ? "Tüm Projeleri Görüntüle" : "View All Projects"}</span>
            </Link>
          </div>

          {/* Next Project */}
          {nextProject && (
            <Link 
              to={`/project/${nextProject.id}`}
              className="group flex flex-col text-right sm:items-end p-4 sm:p-5 rounded-2xl bg-white/[0.02] hover:bg-[#1C1412]/60 border border-white/[0.06] hover:border-orange-500/40 transition-all"
            >
              <div className="flex items-center justify-end gap-1.5 text-xs font-mono text-neutral-400 group-hover:text-orange-300 mb-1">
                <span>{isTr ? "Sonraki Proje" : "Next Project"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="text-base font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#86396E] group-hover:to-[#F97316] truncate">
                {nextProject.title[language]}
              </div>
              <div className="text-xs text-neutral-400 truncate mt-0.5">
                {nextProject.category[language]}
              </div>
            </Link>
          )}

        </div>
      </footer>

      {/* ─────────────────────────────────────────────────────────────
          5. IMAGE LIGHTBOX MODAL
      ───────────────────────────────────────────────────────────── */}
      {activeModalImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setActiveModalImage(null)}
        >
          {/* Close button */}
          <button 
            type="button"
            aria-label={isTr ? "Kapat" : "Close"}
            onClick={() => setActiveModalImage(null)}
            className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal content */}
          <div 
            className="max-w-5xl max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={activeModalImage.url} 
              alt={activeModalImage.caption || "Preview"}
              className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl border border-white/10"
            />
            {activeModalImage.caption && (
              <p className="mt-4 text-sm font-medium text-neutral-300 text-center max-w-2xl px-4">
                {activeModalImage.caption}
              </p>
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default ProjectDetail;
