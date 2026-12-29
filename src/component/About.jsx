import React, { useState } from "react";
import FadeIn from "./FadeIn";
import { useLanguage } from "../context/LanguageContext";

const About = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const { language } = useLanguage();

  const techCategories = [
    {
      title: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5 & CSS3"],
    },
    {
      title: "Backend",
      skills: ["C#", "Supabase", "PostgreSQL", "Python", "REST APIs"],
    },
    {
      title: "Mobile",
      skills: ["React Native", "Expo"],
    },
    {
      title: "Tools & DevOps",
      skills: ["Git & GitHub", "Vercel", "Linux", "KNIME"],
    },
  ];

  const certificates = [
    {
      name: language === 'tr'
        ? "Veri Bilimi ve Makine Öğrenmesi Bootcamp"
        : "Data Science and Machine Learning Bootcamp",
      issuer: "Teknopark Ankara • NAR Kampüs • TYZA",
      image: "/sertifika/veri-bilimi-ml-bootcamp.png"
    },
    {
      name: "Claude 101",
      issuer: "Anthropic",
      image: "/sertifika/claude-101.png"
    },
    {
      name: "Claude Code in Action",
      issuer: "Anthropic",
      image: "/sertifika/claude-code-action.jpg"
    },
    {
      name: "Model Context Protocol: Advanced Topics",
      issuer: "Anthropic",
      image: "/sertifika/mcp-advanced.png"
    },
    {
      name: "Introduction to Large Language Models",
      issuer: "Google Cloud",
      image: "/sertifika/google-intro-llm.jpg"
    },
    {
      name: "Introduction to Agent Skills",
      issuer: "DeepLearning.AI",
      image: "/sertifika/agent-skills.png"
    },
    {
      name: "AI Fluency: Framework & Foundations",
      issuer: "Anthropic",
      image: "/sertifika/ai-fluency-framework.jpg"
    },
    {
      name: "AI Fluency for Educators",
      issuer: "Anthropic",
      image: "/sertifika/ai-fluency.png"
    },
    {
      name: "AI Fluency for students",
      issuer: "Anthropic",
      image: "/sertifika/ai-fluency-students.jpg"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-bg-primary relative">
      <div className="max-w-container mx-auto">
        
        {/* Section Heading */}
        <FadeIn>
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading">
              <span className="text-gradient">
                {language === 'tr' ? "Hakkımda" : "About Me"}
              </span>
            </h2>
          </div>
        </FadeIn>

        {/* Section 1: Bio & Portrait Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16 max-w-5xl mx-auto">
          
          {/* Left Column: Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <FadeIn delay={100}>
              <div className="space-y-4 text-content-secondary text-base sm:text-lg leading-relaxed font-normal">
                {language === 'tr' ? (
                  <>
                    <p>
                      Bilgisayar Mühendisliği mezunuyum; eş zamanlı olarak Anadolu Üniversitesi Yapay Zeka Destekli Kodlama bölümünde eğitimime devam ediyorum. Veri bilimi, IT altyapısı ve yazılım geliştirme alanlarında tamamladığım üç farklı stajın ardından son olarak <strong className="text-white font-semibold">Max Potential</strong>&apos;da <strong className="text-white font-semibold">Certifi LMS</strong> platformunun full-stack geliştirme süreçlerinde görev aldım.
                    </p>
                    <p>
                      Kurumsal stajlarımın yanı sıra freelance web projeleri geliştiriyor; buildathon ve hackathon gibi yarışmalarda <span className="text-orange-400 font-medium">Koby AI</span> gibi gerçek zamanlı veri çekme ve yapay zeka odaklı ürünler üretiyorum. Başarıyla tamamladığım <strong className="text-white font-semibold">Teknopark Ankara &amp; NAR Kampüs Veri Bilimi ve Makine Öğrenmesi Bootcamp</strong>&apos;i ile veri işleme ve modelleme tarafındaki pratiğimi ileri taşıdım.
                    </p>
                    <p>
                      Yeni teknolojileri hızla üretime dönüştürmeyi seven bir mühendis olarak kariyerime; yazılım geliştirme altyapımı <span className="text-orange-400 font-medium">Veri Bilimi, Veri Mühendisliği ve Yapay Zeka</span> çözümleriyle birleştirerek devam etmeyi hedefliyorum.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      I am a Computer Engineering graduate, concurrently continuing my education in the AI-Assisted Coding program at Anadolu University. Following three internships across data science, IT infrastructure, and software development, I most recently took part in the full-stack development of the <strong className="text-white font-semibold">Certifi LMS</strong> platform at <strong className="text-white font-semibold">Max Potential</strong>.
                    </p>
                    <p>
                      Alongside my corporate internships, I build freelance web projects and ship real-time data extraction and AI-focused products like <span className="text-orange-400 font-medium">Koby AI</span> in buildathons and hackathons. Through the <strong className="text-white font-semibold">Teknopark Ankara &amp; NAR Kampüs Data Science and Machine Learning Bootcamp</strong> that I successfully completed, I advanced my practical skills in data processing and modeling.
                    </p>
                    <p>
                      As an engineer who enjoys rapidly turning emerging technologies into production-ready work, I aim to continue my career by combining my software development foundation with <span className="text-orange-400 font-medium">Data Science, Data Engineering, and Artificial Intelligence</span> solutions.
                    </p>
                  </>
                )}
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Portrait Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <FadeIn delay={200}>
              <div className="flex flex-col items-center">
                <div 
                  onClick={() => setIsModalOpen(true)}
                  className="group relative cursor-pointer"
                  title={language === 'tr' ? "Fotoğrafı büyüt" : "Expand photo"}
                >
                  {/* Subtle backlight aura */}
                  <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#86396E]/30 via-[#B84A58]/20 to-[#F97316]/25 blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                  
                  <div className="h-60 w-60 sm:h-72 sm:w-72 lg:h-80 lg:w-80 rounded-full overflow-hidden border-2 border-white/20 group-hover:border-orange-400/60 shadow-2xl transition-all duration-300 relative">
                    <img
                      src="/img/profil.jpeg"
                      alt="Uygar Görmez"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                <div className="mt-5 text-center">
                  <h3 className="text-2xl font-bold font-heading text-white">Uygar Görmez</h3>
                  <p className="text-orange-400 text-xs font-semibold uppercase tracking-wider mt-1.5">
                    Full Stack Developer
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>

        {/* Section 2: Technical Skills Grid */}
        <div className="pt-8 max-w-5xl mx-auto">
          <FadeIn delay={250}>
            <div className="mb-6">
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                {language === 'tr' ? "Teknik Yetkinlikler" : "Technical Skills"}
              </h3>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {techCategories.map((category) => (
                <div key={category.title} className="flex flex-col">
                  <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-orange-400 mb-3">
                    {category.title}
                  </h4>
                  <ul className="space-y-1.5">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-sm text-content-secondary hover:text-white transition-colors font-medium"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Section 3: Professional Certificates Grid */}
        <div className="mt-14 pt-8 max-w-5xl mx-auto">
          <FadeIn delay={300}>
            <div className="mb-6">
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                {language === 'tr' ? "Sertifikalar" : "Certificates"}
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {certificates.map((cert) => (
                <button
                  key={cert.name}
                  onClick={() => setSelectedCert(cert)}
                  className="flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-orange-500/50 transition-all duration-300 text-left group w-full cursor-pointer relative overflow-hidden min-h-[140px] shadow-sm hover:shadow-xl hover:shadow-orange-950/30"
                >
                  {/* Hover Certificate Image Background Preview */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#0E1017]">
                    <img
                      src={cert.image}
                      alt={cert.name}
                      className="w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Foreground Content - Fades out smoothly on hover */}
                  <div className="relative z-10 flex flex-col justify-between h-full w-full transition-opacity duration-300 group-hover:opacity-0">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-orange-400 mb-1.5 block">
                        {cert.issuer}
                      </span>
                      <span className="text-content-primary font-semibold text-sm leading-snug block drop-shadow-sm">
                        {cert.name}
                      </span>
                    </div>

                    <div className="mt-4 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
                      <span className="text-[11px] text-content-secondary font-medium">
                        {language === 'tr' ? "Görüntüle →" : "View Certificate →"}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </FadeIn>
        </div>

      </div>

      {/* Lightbox Modal: Profile Photo */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md cursor-zoom-out p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 overflow-hidden rounded-full border-4 border-[#86396E]/50 shadow-2xl animate-in zoom-in-95 duration-200">
            <img 
              src="/img/profil.jpeg" 
              alt="Uygar Görmez" 
              className="w-full h-full object-cover select-none"
            />
          </div>
        </div>
      )}

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedCert(null)}
        >
          <div 
            className="relative max-w-4xl w-full max-h-[90vh] bg-[#12131A] border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-2 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              aria-label="Kapat"
              className="absolute top-4 right-4 z-10 bg-black/70 hover:bg-black text-white rounded-full w-9 h-9 flex items-center justify-center transition-colors border border-white/15 cursor-pointer text-sm font-bold"
              onClick={() => setSelectedCert(null)}
            >
              ✕
            </button>
            <div className="overflow-auto flex items-center justify-center p-2">
              <img 
                src={selectedCert.image} 
                alt={selectedCert.name} 
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-lg"
              />
            </div>
            <div className="text-center text-content-primary py-3 px-4 font-semibold text-sm border-t border-white/[0.08] bg-black/40">
              {selectedCert.name} — <span className="text-orange-400">{selectedCert.issuer}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default About;
