# AGENTS.md — uygar-dev.com AI Kılavuzu & Kural Kitabı

Bu belge, **uygar-dev.com** kişisel portföy web sitesi deposunda çalışan tüm Yapay Zeka (AI) asistanları için **bağlayıcı kural kitabıdır**. Projede kod yazarken, yeni bir özellik, bileşen, blog yazısı veya proje eklerken buradaki kurallara ve mimari standartlara istisnasız uyulmalıdır.

---

## 1. Projenin Amacı ve Felsefesi

`uygar-dev.com`, Full Stack Developer **Uygar Görmez**'in kişisel portföyünü, projelerini, staj ve iş deneyimlerini, katıldığı yazılım yarışmalarını (hackathon), blog yazılarını ve sertifikalarını sergileyen yüksek performanslı, çift dilli (TR/EN) bir web uygulamasıdır.

- **Tasarım Dili:** Cyberpunk/Matrix estetiği ile harmanlanan modern koyu tema (`#08090D` birincil arka plan, `#F5F6FA` birincil metin rengi, neon mor/mavi/pembe degrade vurguları).
- **Tipografi:** Başlıklar için `Space Grotesk`, gövde metinleri için `Inter`, rozet ve etiketler için `Outfit`.
- **Temel Prensip:** Kod kalitesi, temiz ayrım (veri modelleri `src/data/` içinde, arayüz `src/component/` içinde), kesintisiz çift dil desteği ve sıfır derleme/linter hatası.

---

## 2. Teknoloji Yığını (Tech Stack)

| Katman | Kütüphane / Araç | Sürüm |
|---|---|---|
| **Çekirdek** | React (JSX) | `^19.2.0` |
| **Derleyici / Build** | Vite (Rolldown) | `7.2.5` |
| **Stil & CSS** | Tailwind CSS + PostCSS + Autoprefixer | `^3.4.19` |
| **Yönlendirme** | React Router DOM | `^7.12.0` |
| **İkon Seti** | Lucide React | `^0.562.0` |
| **Slider / Carousel** | Swiper | `^12.1.2` |
| **Dil Yönetimi** | React Context (`LanguageContext`) + `localStorage` | Yerel |

---

## 3. Klasör ve Dosya Hiyerarşisi

```text
uygar-dev.com/
├── public/
│   ├── cv/                  # Uygar_Gormez_CV.pdf
│   ├── img/                 # Matrix arka planı, blog görselleri, proje ekran görüntüleri
│   ├── projeler/            # Proje detay ekranları ve görselleri
│   ├── sertifika/           # Sertifika görselleri ve PDF'ler
│   └── favicon.ico / .svg   # Site ikonları
├── src/
│   ├── component/           # Arayüz bileşenleri ve sayfalar
│   │   ├── Home.jsx         # Ana sayfa (tüm tek sayfa bölümlerini kapsar)
│   │   ├── Navbar.jsx       # Sabit navigasyon, bölüm gözlemcisi (IntersectionObserver), TR/EN butonu
│   │   ├── Hero.jsx         # İki sütunlu giriş ekranı (DEVELOPER, Uygar Görmez, CTA butonları, 2x2 istatistik kutuları)
│   │   ├── UpcomingCompetition.jsx # SaaS Future Bridge Buildathon '26 duyuru kartı
│   │   ├── About.jsx        # Hakkımda, yetkinlikler ve sertifikalar
│   │   ├── Projects.jsx     # Öne çıkan projeler grid / vitrini
│   │   ├── Resume.jsx       # Eğitim, staj ve iş deneyimleri zaman çizelgesi
│   │   ├── References.jsx   # Tavsiye mektupları ve referanslar
│   │   ├── Certificates.jsx # Katılınan etkinlikler ve sertifikalar slider'ı
│   │   ├── Blog.jsx         # Son blog yazıları Swiper slider'ı
│   │   ├── Contact.jsx      # İletişim formu ve sosyal medya bağlantıları
│   │   ├── Footer.jsx       # Alt bilgi alanı
│   │   ├── ProjectDetail.jsx# Proje detay sayfası (/project/:id)
│   │   ├── EventDetail.jsx  # Etkinlik detay sayfası (/event/:id)
│   │   ├── BlogDetail.jsx   # Blog detay sayfası (/blog/:id)
│   │   ├── FadeIn.jsx       # Görünüm animasyon kapsayıcısı
│   │   └── ScrollToTop.jsx  # Yukarı kaydırma butonu ve sayfa geçiş resetleyicisi
│   ├── context/
│   │   └── LanguageContext.jsx # 'tr' ve 'en' durum yönetimi
│   ├── data/
│   │   ├── projects.js      # Tüm projelerin TR/EN veri dizisi
│   │   ├── blogs.js         # Tüm blog yazılarının TR/EN veri dizisi
│   │   ├── events.js        # Etkinlik ve sertifika verileri
│   │   └── references.js    # Referans kişi ve yorumları
│   ├── App.jsx              # Rota tanımlamaları ve LanguageProvider
│   ├── main.jsx             # React DOM kök render
│   └── index.css            # Tailwind direktifleri, Space Grotesk/Inter font importları, yardımcı sınıflar
├── tailwind.config.js       # Özel renk paleti (bg, brand, content), font aileleri, container genişliği
└── vite.config.js           # Vite yapılandırması
```

---

## 4. Kesin Kurallar (Dos and Don'ts)

### ❌ KESİNLİKLE YASAKLAR:
- ❌ **Tek Dilli (Hardcoded) Metin Eklemek:** Kullanıcı arayüzünde görünen herhangi bir metni yalnızca Türkçe veya yalnızca İngilizce yazmak YASAKTIR. Bileşen içinde daima `language === 'tr' ? "..." : "..."` kontrolü yapılmalı; veri dosyalarında ise `{ tr: "...", en: "..." }` şeması kullanılmalıdır.
- ❌ **Harici CDN ve Ağ Bağımlılığı Eklemek:** Google Fonts CDN dışındaki fontlar, harici resim URL'leri (`unsplash.com/xxx` vb.) veya CDN scriptleri eklemek YASAKTIR. Tüm görseller `public/` altına indirilmeli, ikonlar için yalnızca `lucide-react` kullanılmalıdır.
- ❌ **Veriyi Bileşen İçine Gömme (Hardcoded Mock Data):** Blog yazısı, proje veya referans gibi liste öğelerini doğrudan JSX bileşeni içine yazmak YASAKTIR. Veri daima `src/data/*.js` dosyalarına eklenmeli ve oradan `import` edilmelidir.
- ❌ **Hero Metinlerini Bozmak:** Hero bölümündeki `"Tasarlıyor, kodluyor ve fikirleri çalışan projelere dönüştürüyorum."` açıklaması ve `"Projelerimi Keşfet"` / `"CV'm"` buton metinleri değiştirilmemelidir.
- ❌ **Matrix Arka Planının Oranını ve Dikey Hizalamasını Bozmak:** Arka plan `style={{ backgroundPosition: "center 20%" }}` dikey hizalamasında tutulmalıdır; böylece görseldeki Neo'nun kafası ve çalışma masası navbar ile içerik arasındaki orta alanda görünür kalır.
- ❌ **TypeScript Dosyaları Açmak:** Depo saf JavaScript (JSX) standardındadır. Yeni dosyalarda `.tsx` veya `.ts` kullanılmaz.

### ✅ ZORUNLU GEREKSİNİMLER:
- ✅ **Linter & Build Kontrolü:** Yapılan her değişiklikten sonra `npm run lint` ve `npm run build` çalıştırılmalı; 0 hata ve 0 uyarı ile tamamlandığı teyit edilmelidir.
- ✅ **Semantik Renk ve Tailwind Değişkenleri:**
  - Ana Zemin: `bg-[#08090D]` / `bg-bg-primary`
  - Metinler: `text-content-primary` (`#F5F6FA`), `text-content-secondary` (`#A4A8B8`)
  - Vurgular: `text-gradient` (`bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500`)
  - Kartlar: `bg-[#08090D]/80 backdrop-blur-md border border-white/10` veya `.glass-card`
- ✅ **Mobil ve Duyarlı (Responsive) Tasarım:** Eklenen her bileşen masaüstü (1024px+), tablet (768px) ve mobil (390px) ekranlarda test edilmeli; yatay kaydırma çubuğu (`overflow-x`) oluşturmamalıdır.
- ✅ **Kart Yükseklik Eşitlemesi:** Blog, etkinlik ve proje kartları slider/grid içinde flex düzeni (`!h-auto flex`, `h-full flex-col`, `mt-auto`) ile eşit dikey yükseklikte olmalıdır.
- ✅ **Erişilebilirlik (a11y):** Buton ve bağlantılarda `aria-label` bulunmalı, dış bağlantılarda `target="_blank" rel="noopener noreferrer"` unutulmamalıdır.

---

## 5. Rota ve Sayfa Haritası

| URL Yolu | Bileşen | Açıklama |
|---|---|---|
| `/` | `Home.jsx` | Tüm ana bölümleri barındıran tek sayfa akışı (Navbar çapa linkleri `#home`, `#about`, `#projects`, `#resume`, `#references`, `#certificates`, `#blog`, `#contact`). |
| `/project/:id` | `ProjectDetail.jsx` | Tıklanan projenin ekran görüntüleri, detaylı açıklaması, kullanılan teknolojiler ve canlı/GitHub linkleri. |
| `/event/:id` | `EventDetail.jsx` | Katılınan hackathon veya etkinliğin detay sayfası, görseller ve başarı özetleri. |
| `/blog/:id` | `BlogDetail.jsx` | İlgili blog yazısının tam metni, hero banner görseli ve okuma akışı. |

---

## 6. İçerik Ekleme Rehberi

### Yeni Bir Blog Yazısı Eklerken (`src/data/blogs.js`)
Her blog nesnesi şu yapıda olmalıdır:
```javascript
{
  id: 7, // benzersiz artan id
  title: {
    tr: "Türkçe Başlık",
    en: "English Title"
  },
  excerpt: {
    tr: "Türkçe kısa özet...",
    en: "English short excerpt..."
  },
  date: {
    tr: "17 Kasım 2026",
    en: "November 17, 2026"
  },
  readTime: "4 min read",
  author: "Uygar Görmez",
  category: {
    tr: "Kategori Adı",
    en: "Category Name"
  },
  image: "/img/yeni-gorsel.png",
  imageClass: "object-cover", // veya içerik taşmaması için "object-contain p-3"
  bgClass: "bg-[#1b1b1b]",   // gerekiyorsa contain görsel arkası tamamlayıcı renk
  content: {
    tr: `Paragraf 1...\n\nParagraf 2...`,
    en: `Paragraph 1...\n\nParagraph 2...`
  }
}
```

### Yeni Bir Proje Eklerken (`src/data/projects.js`)
Proje nesnesi `title`, `description`, `tags`, `image`, `github`, `demo` ve detay alanlarını TR/EN destekli içermelidir.

---

## 7. AI Çalışma ve Doğrulama Protokolü

Bir AI asistanı bu depoda değişiklik yaparken sırasıyla şu adımları izler:

1. **İncele:** Değişiklik yapılacak bileşeni ve varsa `src/data/` altındaki ilgili veri dosyasını oku.
2. **Kural Kontrolü:** TR/EN dil desteği, Tailwind semantik sınıfları ve Matrix estetiğini gözeterek en küçük etkili değişikliği yap.
3. **Linter Çalıştır:** `npm run lint` komutunun hatasız geçtiğinden emin ol.
4. **Build Doğrula:** `npm run build` ile Vite üretim paketinin başarıyla derlendiğini gör.
5. **Raporla:** Yapılan değişikliği, değiştirilen dosyaları ve kullanıcı için test önerisini kısaca açıkla.
