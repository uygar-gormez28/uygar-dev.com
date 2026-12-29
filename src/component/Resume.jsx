import React, { useState, useEffect } from "react";
import FadeIn from "./FadeIn";
import { useLanguage } from "../context/LanguageContext";

const Resume = () => {
  const { language } = useLanguage();
  const [activeCertModal, setActiveCertModal] = useState(null);

  useEffect(() => {
    if (!activeCertModal) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveCertModal(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeCertModal]);

  const timelineList = language === 'tr' ? [
    {
      badge: "EĞİTİM",
      dotColor: "bg-orange-500",
      badgeColor: "bg-orange-500/15 text-orange-300",
      bulletColor: "text-orange-400",
      title: "Nişantaşı Üniversitesi",
      subtitle: "Bilgisayar Mühendisliği (Lisans)",
      period: "Eyl 2021 - Tem 2026",
      duration: "5 yıl",
      location: "İstanbul, Türkiye",
      items: [
        <>
          İstanbul Nişantaşı Üniversitesi bünyesinde,{" "}
          <a
            href="/sertifika/B2%20Level.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-400 hover:text-orange-300 underline underline-offset-4 decoration-orange-500/50 hover:decoration-orange-400 transition-all font-medium"
          >
            B2 Seviye İngilizce Hazırlık
          </a>{" "}
          eğitimini başarıyla tamamladım.
        </>,
        "Bilgisayar Mühendisliği lisans programından mezun oldum.",
      ],
    },
    {
      badge: "DENEYİM",
      dotColor: "bg-[#86396E]",
      badgeColor: "bg-[#86396E]/25 text-[#E5A3CF]",
      bulletColor: "text-[#D47EB6]",
      title: "Lotus-AI Yapay Zeka ve Bilişim Çözümleri A.Ş.",
      subtitle: "Yazılım Stajyeri",
      period: "Kas 2025 - Oca 2026",
      duration: "3 ay",
      location: "Remote, Türkiye",
      items: [
        <>KNIME üzerinde veri işleme ve workflow geliştirme süreçlerinde görev alarak veri hazırlama ve analiz çalışmalarına katkı sağladım.</>,
        <><strong className="font-semibold text-white">Python, SQLite, Plotly ve Pandas</strong> kullanarak veri analizi, ETL süreçleri ve temel makine öğrenmesi uygulamaları geliştirdim.</>,
        <><strong className="font-semibold text-white">Matplotlib</strong> ile veri görselleştirme çalışmaları gerçekleştirerek analiz sonuçlarının raporlanmasına katkıda bulundum.</>,
        <>Yapay zekâ destekli fitoterapi (bitkisel tedavi) araştırması kapsamında literatür incelemeleri ve akademik araştırma süreçlerinde görev aldım.</>,
        <>Geliştirdiğim çalışmaların ilerleyişini günlük faaliyet raporları ve haftalık teknik sunumlarla düzenli olarak dokümante ederek proje süreçlerine katkı sağladım.</>,
      ],
    },
    {
      badge: "DENEYİM",
      dotColor: "bg-[#86396E]",
      badgeColor: "bg-[#86396E]/25 text-[#E5A3CF]",
      bulletColor: "text-[#D47EB6]",
      title: "Gaziosmanpaşa Belediyesi | Bilgi İşlem Müdürlüğü",
      subtitle: "IT Stajyeri",
      period: "Şub 2026 - Mayıs 2026",
      duration: "3 ay",
      location: "İstanbul, Türkiye",
      items: [
        <>Belediye birimlerinden gelen donanım, ağ ve yazılım kaynaklı teknik sorunlara yerinde müdahale ederek sistemlerin kesintisiz çalışmasına katkı sağladım.</>,
        <>Kurumsal ölçekte <strong className="font-semibold text-white">Windows ve Linux</strong> tabanlı sistemlerin kurulumu, yapılandırılması ve temel yönetim süreçlerinde aktif görev aldım.</>,
        <>Bilgisayarlar, sunucular ve ağ bileşenlerinin kurulumu, bakım ve arıza giderme süreçlerine destek vererek kurumsal BT altyapısının sürdürülebilirliğine katkı sağladım.</>,
      ],
    },
    {
      badge: "DENEYİM",
      dotColor: "bg-[#86396E]",
      badgeColor: "bg-[#86396E]/25 text-[#E5A3CF]",
      bulletColor: "text-[#D47EB6]",
      title: "Max Potential Sporcu Kuluçka Merkezi",
      subtitle: "Yazılım Stajyeri (LMS Proje Sorumlusu)",
      period: "Mayıs 2026 - Haziran 2026",
      duration: "2 ay",
      location: "İstanbul, Türkiye",
      items: [
        <>Sporcu gelişimine odaklanan <strong className="font-semibold text-white">Certifi Learning Management System (LMS)</strong> platformunun geliştirme sürecinde aktif yazılım geliştiricisi olarak görev aldım.</>,
        <><strong className="font-semibold text-white">Next.js, React, TypeScript, Tailwind CSS ve Supabase</strong> teknolojilerini kullanarak öğrenci, eğitmen ve yönetici panellerinin geliştirilmesine katkı sağladım.</>,
        <>Eğitim programları, içerik yönetimi, sertifikalar, kullanıcı deneyimi ve modern arayüz bileşenleri gibi birçok modülün geliştirilmesinde aktif rol aldım.</>,
        <>Ekip arkadaşları ve proje yöneticileri ile gerçekleştirilen haftalık sprint ve değerlendirme toplantılarına katılarak geliştirme süreçlerini planladım, geri bildirimler doğrultusunda sistemi sürekli iyileştirdim.</>,
        <>Git tabanlı geliştirme süreçlerinde görev alarak versiyon kontrolü, kod düzeni ve ekip içi iş akışlarına uygun şekilde geliştirmeler gerçekleştirdim.</>,
      ],
    },
    {
      badge: "EĞİTİM",
      dotColor: "bg-orange-500",
      badgeColor: "bg-orange-500/15 text-orange-300",
      bulletColor: "text-orange-400",
      title: "Anadolu Üniversitesi",
      subtitle: "Yapay Zekâ Destekli Kodlama (Ön Lisans)",
      period: "Ekim 2026 - Devam Ediyor",
      location: "Açıköğretim, Türkiye",
      items: [
        "Yapay Zekâ Destekli Kodlama ön lisans programında eğitimime devam ediyorum.",
      ],
    },
    {
      badge: "EĞİTİM",
      dotColor: "bg-orange-500",
      badgeColor: "bg-orange-500/15 text-orange-300",
      bulletColor: "text-orange-400",
      title: "Veri Bilimi ve Makine Öğrenmesi Bootcamp",
      subtitle: "Teknopark Ankara • NAR Kampüs • Türkiye Yapay Zeka Akademisi",
      period: "Kasım 2026 - 27 Aralık 2026",
      items: [
        <>Seçili 100 katılımcı ile 4 haftalık yoğun program kapsamında <strong className="font-semibold text-white">Python, Pandas, NumPy, Matplotlib ve Scikit-learn</strong> araçlarıyla veri analizi ve makine öğrenmesi uygulamalarını 27 Aralık 2026 itibarıyla başarıyla tamamladım.</>,
        <>
          Eğitimi başarıyla tamamlayarak{" "}
          <button
            type="button"
            onClick={() =>
              setActiveCertModal({
                name: "Veri Bilimi ve Makine Öğrenmesi Bootcamp",
                issuer: "Teknopark Ankara • NAR Kampüs • Türkiye Yapay Zeka Akademisi",
                image: "/sertifika/veri-bilimi-ml-bootcamp.png",
              })
            }
            aria-label="Veri Bilimi ve Makine Öğrenmesi Bootcamp sertifika görselini görüntüle"
            className="text-orange-400 hover:text-orange-300 underline underline-offset-4 decoration-orange-500/50 hover:decoration-orange-400 transition-all font-medium cursor-pointer"
          >
            Bitirme Sertifikası
          </button>{" "}
          almaya hak kazandım.
        </>,
      ],
    },
  ] : [
    {
      badge: "EDUCATION",
      dotColor: "bg-orange-500",
      badgeColor: "bg-orange-500/15 text-orange-300",
      bulletColor: "text-orange-400",
      title: "Nişantaşı University",
      subtitle: "Computer Engineering (Bachelor's Degree)",
      period: "Sep 2021 - Jul 2026",
      duration: "5 years",
      location: "Istanbul, Turkey",
      items: [
        <>
          Successfully completed the{" "}
          <a
            href="/sertifika/B2%20Level.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-400 hover:text-orange-300 underline underline-offset-4 decoration-orange-500/50 hover:decoration-orange-400 transition-all font-medium"
          >
            B2 Level English Preparatory
          </a>{" "}
          education at Istanbul Nişantaşı University.
        </>,
        "Graduated from the Computer Engineering undergraduate program.",
      ],
    },
    {
      badge: "EXPERIENCE",
      dotColor: "bg-[#86396E]",
      badgeColor: "bg-[#86396E]/25 text-[#E5A3CF]",
      bulletColor: "text-[#D47EB6]",
      title: "Lotus-AI Artificial Intelligence and IT Solutions Inc.",
      subtitle: "Software Intern",
      period: "Nov 2025 - Jan 2026",
      duration: "3 months",
      location: "Remote, Turkey",
      items: [
        <>Participated in data processing and workflow development on KNIME, contributing to data preparation and analysis tasks.</>,
        <>Developed data analysis, ETL processes, and basic machine learning applications using <strong className="font-semibold text-white">Python, SQLite, Plotly, and Pandas</strong>.</>,
        <>Performed data visualization tasks with <strong className="font-semibold text-white">Matplotlib</strong>, contributing to the reporting of analysis results.</>,
        <>Conducted literature reviews and academic research within the scope of AI-assisted phytotherapy (herbal treatment) research.</>,
        <>Regularly documented the progress of my work with daily activity reports and weekly technical presentations, contributing to project management.</>,
      ],
    },
    {
      badge: "EXPERIENCE",
      dotColor: "bg-[#86396E]",
      badgeColor: "bg-[#86396E]/25 text-[#E5A3CF]",
      bulletColor: "text-[#D47EB6]",
      title: "Gaziosmanpaşa Municipality | IT Department",
      subtitle: "IT Intern",
      period: "Feb 2026 - May 2026",
      duration: "3 months",
      location: "Istanbul, Turkey",
      items: [
        <>Responded on-site to technical problems originating from hardware, network, and software received from municipal units, contributing to uninterrupted system operations.</>,
        <>Actively participated in the installation, configuration, and basic administration of <strong className="font-semibold text-white">Windows and Linux</strong>-based systems on an enterprise scale.</>,
        <>Supported the installation, maintenance, and troubleshooting processes of computers, servers, and network components, contributing to the sustainability of the corporate IT infrastructure.</>,
      ],
    },
    {
      badge: "EXPERIENCE",
      dotColor: "bg-[#86396E]",
      badgeColor: "bg-[#86396E]/25 text-[#E5A3CF]",
      bulletColor: "text-[#D47EB6]",
      title: "Max Potential Athlete Incubator Center",
      subtitle: "Software Intern (LMS Project Lead)",
      period: "May 2026 - Jun 2026",
      duration: "2 months",
      location: "Istanbul, Turkey",
      items: [
        <>Worked as an active software developer in the development of the <strong className="font-semibold text-white">Certifi Learning Management System (LMS)</strong> platform focused on athlete development.</>,
        <>Contributed to the development of student, instructor, and admin panels using <strong className="font-semibold text-white">Next.js, React, TypeScript, Tailwind CSS, and Supabase</strong>.</>,
        <>Took an active role in developing modules such as training programs, content management, certificates, user experience, and modern UI components.</>,
        <>Participated in weekly sprint and evaluation meetings with team members and project managers to plan development and continuously improve the system based on feedback.</>,
        <>Worked in Git-based development processes, performing updates in accordance with version control, code structure, and team workflows.</>,
      ],
    },
    {
      badge: "EDUCATION",
      dotColor: "bg-orange-500",
      badgeColor: "bg-orange-500/15 text-orange-300",
      bulletColor: "text-orange-400",
      title: "Anadolu University",
      subtitle: "AI-Assisted Coding (Associate Degree)",
      period: "Oct 2026 - Present",
      location: "Open Education, Turkey",
      items: [
        "Continuing my education in the AI-Assisted Coding associate degree program.",
      ],
    },
    {
      badge: "EDUCATION",
      dotColor: "bg-orange-500",
      badgeColor: "bg-orange-500/15 text-orange-300",
      bulletColor: "text-orange-400",
      title: "Data Science and Machine Learning Bootcamp",
      subtitle: "Teknopark Ankara • NAR Kampüs • Türkiye Yapay Zeka Akademisi",
      period: "November 2026 - December 27, 2026",
      items: [
        <>Successfully completed hands-on data analysis and machine learning applications using <strong className="font-semibold text-white">Python, Pandas, NumPy, Matplotlib, and Scikit-learn</strong> within a 4-week intensive program among 100 selected participants on December 27, 2026.</>,
        <>
          Earned the{" "}
          <button
            type="button"
            onClick={() =>
              setActiveCertModal({
                name: "Data Science and Machine Learning Bootcamp",
                issuer: "Teknopark Ankara • NAR Kampüs • Türkiye Yapay Zeka Akademisi",
                image: "/sertifika/veri-bilimi-ml-bootcamp.png",
              })
            }
            aria-label="View Data Science and Machine Learning Bootcamp certificate image"
            className="text-orange-400 hover:text-orange-300 underline underline-offset-4 decoration-orange-500/50 hover:decoration-orange-400 transition-all font-medium cursor-pointer"
          >
            Completion Certificate
          </button>{" "}
          upon successfully completing the program.
        </>,
      ],
    },
  ];

  return (
    <section id="resume" className="py-20 px-4 bg-bg-primary relative">
      <div className="container mx-auto max-w-5xl">
        
        {/* Section Heading - Clean without eyebrow label */}
        <FadeIn>
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading">
              <span className="text-gradient">
                {language === 'tr' ? "Özgeçmiş & Deneyim" : "Resume & Experience"}
              </span>
            </h2>
          </div>
        </FadeIn>

        {/* Timeline Container */}
        <div className="relative">
          <div className="absolute left-4 sm:left-8 -translate-x-1/2 top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#86396E] via-[#B84A58] to-[#F97316]" />

          {timelineList.map((item, index) => (
            <FadeIn key={item.title} delay={index * 100}>
              <div className="mb-10 relative">
                <div className={`absolute left-4 sm:left-8 -translate-x-1/2 top-6 sm:top-7 w-4 h-4 ${item.dotColor} rounded-full border-4 border-[#08090D] z-10 shadow-sm`} />
                <div className="ml-10 sm:ml-20">
                  <div className="bg-zinc-900/90 backdrop-blur-md rounded-2xl p-6 sm:p-7 border border-zinc-800 hover:border-orange-500/45 transition-all duration-300 shadow-xl">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className={`${item.badgeColor} px-3 py-1 rounded-full text-xs font-semibold`}>
                        {item.badge}
                      </span>
                      <span className="text-gray-400 text-sm font-medium">
                        {item.period} {item.duration ? `• ${item.duration}` : ""}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">{item.title}</h3>
                    <p className="text-orange-400 font-semibold mb-3">{item.subtitle}</p>
                    <ul className="space-y-2">
                      {item.items.map((detail, idx) => (
                        <li key={idx} className="text-gray-300 text-sm sm:text-base leading-relaxed flex items-start">
                          <span className={`${item.bulletColor} mr-2 shrink-0`}>•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Compact, Visually Polished CV Download Button */}
        <FadeIn delay={400}>
          <div className="text-center mt-12">
            <a
              href="/cv/Uygar_Gormez_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-[#86396E] via-[#B84A58] to-[#EA580C] hover:from-[#9B4380] hover:via-[#C85665] hover:to-[#F97316] shadow-lg shadow-orange-900/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
            >
              <span>{language === 'tr' ? "CV İndir" : "Download CV"}</span>
            </a>
          </div>
        </FadeIn>
      </div>

      {/* Certificate Lightbox Modal */}
      {activeCertModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200"
          onClick={() => setActiveCertModal(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] bg-[#12131A] border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-2 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label={language === 'tr' ? "Kapat" : "Close"}
              className="absolute top-4 right-4 z-10 bg-black/70 hover:bg-black text-white rounded-full w-9 h-9 flex items-center justify-center transition-colors border border-white/15 cursor-pointer text-sm font-bold"
              onClick={() => setActiveCertModal(null)}
            >
              ✕
            </button>
            <div className="overflow-auto flex items-center justify-center p-2">
              <img
                src={activeCertModal.image}
                alt={activeCertModal.name}
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-lg"
              />
            </div>
            <div className="text-center text-content-primary py-3 px-4 font-semibold text-sm border-t border-white/[0.08] bg-black/40">
              {activeCertModal.name} — <span className="text-orange-400">{activeCertModal.issuer}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Resume;
