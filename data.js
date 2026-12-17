/* =========================================================
   PORTFOLYO İÇERİĞİ  /  PORTFOLIO CONTENT
   ---------------------------------------------------------
   Sitedeki tüm yazılar bu dosyadan gelir.
   İki dilli alanlar şöyle yazılır:
       { tr: "Türkçe metin", en: "English text" }
   Sadece tırnak içindeki metinleri değiştir, kaydet,
   tarayıcıda sayfayı yenile (F5).
   ========================================================= */

const SITE = {
  // ---- Renkler ----
  renkler: {
    kagit: "#f4f2ee", // arka plan
    yazi: "#1d1c1a", // yazı
    vurgu: "#a3201b", // kırmızı — buradan değiştir
  },
  varsayilanDil: "tr", // site ilk açıldığında: "tr" veya "en"

  // ---- Kimlik ----
  ad: "Esma Dado",
  unvan: { tr: "Mimar", en: "Architect" },
  konum: { tr: "İstanbul, Türkiye", en: "Istanbul, Turkey" },
  // İletişim bölümünde Konum'un altında küçük not (boşsa gizlenir)
  konumNotu: { tr: "İstanbul'da yaşıyorum; şu an iş nedeniyle Kayseri'de ikamet ediyorum.", en: "My home is in Istanbul; I am currently based in Kayseri for work." },
  yil: "2026",
  koordinat: "41°00′ N — 28°58′ E", // girişte küçük pafta notu; gizlemek için "" yap
  profilFoto: "assets/ben.jpg", // boş bırakırsan gizlenir
  cvLinki: { tr: "assets/cv/Esma-Dado-CV.pdf", en: "assets/cv/Esma-Dado-CV-EN.pdf" }, // boşsa ("") gizlenir

  // ---- 01 Hakkımda ----
  ozet: {
    tr: "Konut, kentsel tasarım ve iç mimarlık alanlarında çalışıyorum. İşlevsellik ile estetiği bir araya getirerek kullanıcı odaklı ve özgün mekânlar tasarlıyorum.",
    en: "I work across housing, urban design and interior architecture, combining functionality and aesthetics to create user-centred, original spaces.",
  },
  hakkimda: {
    tr: "Benim için mimarlık yalnızca mekân tasarlamak değil, insanların hayatına dokunan deneyimler yaratmaktır. Sürecin her aşamasında yenilikçi ve özgün bakış açıları geliştirmeyi amaçlıyorum.",
    en: "For me, architecture is not only about designing spaces but about creating experiences that touch people's lives. I aim to bring innovative and original perspectives to every stage of the process.",
  },
  // Öne çıkanlar — Hakkımda bölümünde kırmızı çizgiyle vurgulanır
  oneCikanlar: [
    {
      baslik: { tr: "Fuar deneyimi — İMAR 2026", en: "Trade fair — İMAR 2026" },
      aciklama: {
        tr: "Hazırlık sürecinden stant tanıtımına kadar aktif rol: portfolyo, baskılar, sunumlar ve ziyaretçilerle birebir iletişim.",
        en: "An active role from preparation to the stand itself: portfolio, print, presentations and face-to-face visitor engagement.",
      },
    },
    {
      baslik: { tr: "Yapay zekâ destekli tasarım", en: "AI-assisted design" },
      aciklama: {
        tr: "Yapay zekâ araçlarını konsept geliştirme, görselleştirme ve sunum süreçlerine entegre ediyorum.",
        en: "Integrating AI tools into concept development, visualization and presentation workflows.",
      },
    },
  ],
  yetkinlikler: {
    tr: ["Görselleştirme", "Problem çözme", "Eleştirel düşünme", "Detay odaklılık", "İş birliği", "Zaman yönetimi", "Hızlı öğrenme"],
    en: ["Visualization", "Problem solving", "Critical thinking", "Detail-oriented", "Collaboration", "Time management", "Fast learning"],
  },
  // Yapay zekâ araçları — Hakkımda bölümünde ayrı sütun
  // not: aracın altında görünen kısa açıklama (TASLAK — kendi kullanımına göre düzelt)
  yapayZeka: [
    { ad: "Claude", not: { tr: "Proje metinleri, sunum dili ve araştırma", en: "Project texts, presentation copy and research" } },
    { ad: "Claude Code", not: { tr: "Bu portfolyo sitesinin kodlanması", en: "Coding this portfolio website" } },
    { ad: "ChatGPT", not: { tr: "Konsept geliştirme ve fikir üretimi", en: "Concept development and ideation" } },
    { ad: "Gemini", not: { tr: "Görsel üretim ve araştırma", en: "Image generation and research" } },
    { ad: "Magnific", not: { tr: "Render iyileştirme ve detay artırma", en: "Render enhancement and upscaling" } },
  ],

  // ---- Yapay zekâ bölümünün girişi: ofisteki deneyim (kartlardan önce okunur) ----
  aiGiris: {
    baslik: {
      tr: "Ofisteki işlerin yapay zekâya geçişini içeriden yaşadım.",
      en: "I lived the office's shift to AI from the inside.",
    },
    metin: {
      tr: "Çalıştığım mimarlık ofisinde kullandığımız ana yazılımların geliştirilmesinde aktif rol aldım. Bugün ofisteki işlerin büyük kısmı yapay zekâ destekli süreçlerle yürüyor; bu dönüşümü hem kuran hem de her gün projelerde kullanan ekibin içindeydim. Aşağıdaki araçlar ise ofisin değil, tamamen bana ait: bu deneyimden öğrendiklerimle kendi çalışma sistemim için kurduğum araçlar.",
      en: "At the architecture office where I work, I took an active role in developing the main software we use. Today most of the office's work runs through AI-assisted processes, and I was part of the team that both built this shift and uses it on projects every day. The tools below, however, are entirely my own, not the office's: tools I built for my own workflow, drawing on what that experience taught me.",
    },
    maddeler: [
      {
        baslik: { tr: "Ofis yazılımlarının geliştirilmesi", en: "Building the office's software" },
        aciklama: {
          tr: "Ofisin ana iş araçlarının ihtiyaçlarının belirlenmesinden günlük kullanıma geçişine kadar sürecin içinde yer aldım.",
          en: "Involved from defining what the office's main tools needed to do through to putting them into daily use.",
        },
      },
      {
        baslik: { tr: "İş akışlarının yapay zekâya taşınması", en: "Moving workflows onto AI" },
        aciklama: {
          tr: "Sunum, görselleştirme, proje metinleri ve yazışma gibi günlük işlerin çoğu yapay zekâ destekli süreçlere dahil edildi.",
          en: "Most everyday work — presentations, visualization, project texts and correspondence — was brought into AI-assisted processes.",
        },
      },
      {
        baslik: { tr: "Gerçek projelerde deneyim", en: "Hands-on, on real projects" },
        aciklama: {
          tr: "Yapay zekâyı her gün gerçek projelerde kullanarak nerede hız kazandırdığını, nerede mimarın gözünün şart olduğunu deneyimledim.",
          en: "Using AI daily on real projects taught me where they save time and where an architect's eye is still essential.",
        },
      },
    ],
  },

  // ---- Yapay zekâ ile yapılan işler (Projeler'in altında ayrı bölüm) ----
  // gorsel: "assets/ai/01.jpg" — boşsa kırmızı bir alan görünür
  // onizleme: tıklanınca kendi kendine oynayan, etkileşimi kapalı canlı önizleme
  aiIsler: [
    {
      baslik: { tr: "Sosyal Medya Şablonları", en: "Social Media Templates" },
      arac: "Claude",
      aciklama: {
        tr: "Instagram gönderi ve story tasarımlarını, paylaşmadan önce akışta nasıl görüneceğiyle birlikte hazırlayan bir araç. 12 şablon, sürüklenebilir yazılar ve PNG dışa aktarma.",
        en: "A tool for designing Instagram posts and stories while previewing how they will look in the feed. 12 templates, draggable text and PNG export.",
      },
      gorsel: "assets/ai/paylasim-masasi.jpg",
      onizleme: "ai/paylasim-masasi.html",
      etkilesimli: true,
      link: "",
    },
    {
      baslik: { tr: "Sunum Paftası Aracı", en: "Presentation Board Tool" },
      arac: "Claude",
      aciklama: {
        tr: "Plan, analiz ve render görsellerini sürükle-bırak ile sunum paftalarına dizen arayüz. Sunumlar otomatik kaydedilir, PNG ya da tek PDF olarak dışa aktarılır.",
        en: "An interface for laying out plans, analyses and renders onto presentation boards by drag and drop. Boards save automatically and export as PNG or a single PDF.",
      },
      gorsel: "assets/ai/sunum-altligi.jpg",
      onizleme: "ai/sunum-altligi.html",
      etkilesimli: true,
      link: "",
    },
    {
      baslik: { tr: "Malzeme Panosu", en: "Material Board" },
      arac: "Claude",
      aciklama: {
        tr: "Bir renderdan malzeme ve renk paletini çıkarıp kolaj, malzeme panosu ve konsept panosu hazırlayan stüdyo. Panolar PDF olarak indirilebiliyor.",
        en: "A studio that pulls the materials and colour palette out of a render and builds collages, material boards and concept boards, exportable as PDF.",
      },
      gorsel: "assets/ai/moodboard-studyosu.jpg",
      onizleme: "ai/moodboard-studyosu.html",
      etkilesimli: true,
      link: "",
    },
    {
      baslik: { tr: "Kat Kat Villa Diyagramı", en: "Floor-by-Floor Villa Diagram" },
      arac: "Claude",
      aciklama: {
        tr: "Aurel villasının çizim setinden kurulan 3D aksonometrik diyagram. Kaydırdıkça katlar kat kat yükseliyor, ayrılıp mahallerini gösteriyor; ardından gün ışığı sabahtan geceye dönüyor ve kesitlerde iç mekân yerleşimi açılıyor.",
        en: "A 3D axonometric diagram built from Aurel villa's drawing set. As you scroll, the floors rise one by one, separate to reveal their rooms, then daylight moves from morning to night and cut-away views open up the interior layout.",
      },
      gorsel: "assets/ai/aurel-yapim-turu.jpg",
      onizleme: "ai/aurel-yapim-turu.html",
      etkilesimli: true,
      link: "",
    },
    {
      baslik: { tr: "Şantiye Eskizi", en: "Site Sketch Overlay" },
      arac: "Claude",
      aciklama: {
        tr: "Şantiye fotoğrafının üstüne aynı açıdaki render'ı el çizimi gibi beyaz çizgilerle bindiren araç. Çizgiler render'dan otomatik çıkarılıyor; hizalama, silgi, el yazısı notlar ve oklarla paylaşıma hazır görsel üretiyor.",
        en: "A tool that overlays a render onto a construction-site photo taken from the same angle, as white hand-drawn-style lines. Lines are extracted from the render automatically; alignment, an eraser, handwritten notes and arrows turn it into a share-ready image.",
      },
      gorsel: "assets/ai/santiye-eskiz.jpg",
      onizleme: "ai/santiye-eskiz.html",
      etkilesimli: true,
      link: "",
    },
    {
      baslik: { tr: "Portfolyo Sitesi", en: "Portfolio Website" },
      arac: "Claude Code",
      aciklama: {
        tr: "Tasarımdan iki dilli içeriğe kadar bu siteyi yapay zekâ ile birlikte kodladım.",
        en: "I built this site together with AI — from the design to the bilingual content.",
      },
      gorsel: "assets/ai/portfolyo-sitesi.jpg",
      link: "",
    },
  ],
  // Yazılımlar ve seviyeleri — seviye: 1 (başlangıç) … 5 (ileri)
  // Gruplara ayrılmış yazılımlar — her grup Hakkımda'da ayrı sütun olur
  yazilimlar: [
    {
      grup: { tr: "2D", en: "2D" },
      liste: [
        { ad: "AutoCAD", seviye: 5 },
        { ad: "Rayon", seviye: 5 },
        { ad: "BricsCAD", seviye: 5 },
      ],
    },
    {
      grup: { tr: "3D & Render", en: "3D & Render" },
      liste: [
        { ad: "Revit", seviye: 3 },
        { ad: "SketchUp", seviye: 5 },
        { ad: "3ds Max", seviye: 3 },
        { ad: "D5 Render", seviye: 5 },
        { ad: "Lumion", seviye: 3 },
        { ad: "Corona", seviye: 3 },
      ],
    },
    {
      grup: { tr: "Sunum", en: "Presentation" },
      liste: [
        { ad: "Photoshop", seviye: 5 },
        { ad: "InDesign", seviye: 5 },
        { ad: "Affinity", seviye: 4 },
        { ad: "Procreate", seviye: 3 },
      ],
    },
  ],
  diller: {
    tr: ["Türkçe (ana dil)", "Arapça (ana dil)", "İngilizce (B2)"],
    en: ["Turkish (native)", "Arabic (native)", "English (B2)"],
  },

  // ---- 02 Deneyim ----
  deneyim: [
    {
      tarih: { tr: "2023 — Halen", en: "2023 — Present" },
      baslik: { tr: "Mimari Tasarımcı", en: "Architectural Designer" },
      yer: "İkon Proje",
      aciklama: {
        tr: "Toplu konut, teknopark, okul, otel, AVM, hangar ve villa projelerinde şantiye uygulaması, yapım teknikleri ve detaylandırma; ardından AVM, konut, otel ve villalar için iç ve dış mekân konsept tasarımı ve 3D görselleştirme.",
        en: "Site implementation, construction techniques and detailing on mass housing, technoparks, schools, hotels, malls, hangars and villas; followed by interior and exterior concept design and 3D visualization for malls, residences, hotels and villas.",
      },
    },
    {
      tarih: { tr: "Halen", en: "Present" },
      baslik: { tr: "Serbest Mimar", en: "Freelance Architect" },
      yer: { tr: "Uzaktan", en: "Remote" },
      aciklama: {
        tr: "Konut iç mekân projeleri ve mimari yarışmalar: konsept, 2D/3D çizim, görselleştirme ve müşteri iletişimi. 2025 — 2026: Riviera Hotel, Dubai için uzaktan iç mimari proje koordinasyonu ve ürün tedariki.",
        en: "Residential interiors and architectural competitions: concept, 2D/3D drawings, visualization and client communication. 2025 — 2026: remote interior design project coordination and product procurement for the Riviera Hotel, Dubai.",
      },
    },
    {
      tarih: "2022",
      baslik: { tr: "Mimarlık Stajyeri", en: "Architecture Intern" },
      yer: "Esküp Yapı",
      aciklama: {
        tr: "Villa projelerinde 2D ve 3D çizimler, şantiyede yapım detayları ve deprem riskli binaların incelenmesi.",
        en: "2D and 3D drawings for villa projects, on-site construction details and inspection of earthquake-risk buildings.",
      },
    },
  ],
  // ---- Referanslar (Deneyim bölümünde, Sertifikalar'ın altında; boşsa gizlenir) ----
  // Örnek: { ad: "Prof. Dr. Ad Soyad", unvan: { tr: "Stüdyo hocam", en: "Studio tutor" },
  //          kurum: { tr: "Erciyes Üniversitesi, Mimarlık Fakültesi", en: "Erciyes University, Faculty of Architecture" },
  //          gorus: { tr: "…", en: "…" }, iletisim: "" }
  // Referans formu: https://esmaadaado-hub.github.io/referans/
  referanslar: [
    {
      ad: "Fazıl Akdağ",
      unvan: { tr: "Doç. Dr.", en: "Assoc. Prof. Dr." },
      kurum: { tr: "Erciyes Üniversitesi Mimarlık Fakültesi · Bina Bilgisi Anabilim Dalı", en: "Erciyes University, Faculty of Architecture · Building Science" },
    },
    {
      ad: "Sultan Şimşek",
      unvan: { tr: "Öğr. Gör. Dr.", en: "Lecturer, Dr." },
      kurum: { tr: "Erciyes Üniversitesi Mimarlık Fakültesi · Yapı Bilgisi Anabilim Dalı", en: "Erciyes University, Faculty of Architecture · Building Technology" },
    },
    {
      ad: "Melikşah Koca",
      unvan: { tr: "Arş. Gör. Dr.", en: "Research Assistant, Dr." },
      kurum: { tr: "Erciyes Üniversitesi Mimarlık Fakültesi · Restorasyon Anabilim Dalı", en: "Erciyes University, Faculty of Architecture · Restoration" },
      iliski: { tr: "Stüdyo / proje hocam · Mimari Tasarım ve Tarihi Çevre Koruma ve Belgeleme I–II", en: "Studio / project tutor · Architectural Design and Historic Environment Conservation and Documentation I–II" },
      gorus: {
        tr: "Esma, mimari tasarım ve tarihi çevre koruma çalışmalarında yaratıcılığı, titizliği ve sorumluluk bilinciyle öne çıkan bir öğrencimdir. Araştırmaya açık yaklaşımı, güçlü tasarım duyarlılığı ve aldığı geri bildirimleri projelerine başarıyla yansıtması oldukça değerlidir. Kendisinin mesleki yaşamında da başarılı çalışmalar gerçekleştireceğine yürekten inanıyorum.",
        en: "Esma is a student of mine who stands out in architectural design and historic environment conservation for her creativity, meticulousness and sense of responsibility. Her research-minded approach, strong design sensitivity and the way she successfully carries feedback into her projects are truly valuable. I sincerely believe she will produce successful work in her professional life as well.",
      },
    },
    {
      ad: "Sevde Güner",
      unvan: { tr: "Arş. Gör. Dr.", en: "Research Assistant, Dr." },
      kurum: { tr: "Erciyes Üniversitesi Mimarlık Fakültesi · Bina Bilgisi Anabilim Dalı", en: "Erciyes University, Faculty of Architecture · Building Science" },
    },
  ],
  // ---- Sertifikalar (Deneyim bölümünde, Eğitim'in altında) ----
  sertifikalar: [
    {
      tarih: { tr: "Kasım 2026", en: "November 2026" },
      baslik: { tr: "Sıfırdan İleri Seviyeye Şantiye Eğitimi (Temelden Çatıya)", en: "Construction Site Training, Beginner to Advanced (Foundation to Roof)" },
      kurum: { tr: "Udemy · 7 saat", en: "Udemy · 7 hours" },
      gorsel: "assets/sertifika/santiye-egitimi.jpg",
      link: "https://ude.my/UC-a312721d-4d64-47f1-9734-2f7271afc663",
    },
    {
      tarih: { tr: "Şubat 2024", en: "February 2024" },
      baslik: { tr: "Tasarım Odaklı Düşünme Eğitimi", en: "Design Thinking Training" },
      kurum: { tr: "Çiğdem Sezer Akademi · İkon Proje Mimarlık ekibi için", en: "Çiğdem Sezer Academy · for the İkon Proje architecture team" },
      gorsel: "assets/sertifika/tasarim-odakli-dusunme.jpg",
    },
  ],
  egitim: [
    {
      tarih: "2020 — 2024",
      baslik: { tr: "Mimarlık Lisans", en: "B.Arch, Architecture" },
      yer: { tr: "Erciyes Üniversitesi, Mimarlık Fakültesi", en: "Erciyes University, Faculty of Architecture" },
    },
  ],

  // ---- 03 Fuar ----
  fuar: {
    ad: "İMAR 2026",
    firma: "İkon Proje",
    yer: { tr: "Şam, Suriye", en: "Damascus, Syria" },
    rol: { tr: "Fuar hazırlığı & stant temsilcisi", en: "Fair preparation & stand representative" },
    giris: {
      tr: "İkon Proje adına katıldığım İMAR 2026'da, fuarın hazırlık sürecinden stanttaki tanıtımlara kadar her aşamada aktif rol aldım.",
      en: "At İMAR 2026, representing İkon Proje, I took an active role at every stage, from preparing for the fair to presenting at the stand.",
    },
    gorevler: [
      {
        baslik: { tr: "Hazırlık süreci", en: "Preparation" },
        aciklama: { tr: "Fuar öncesi planlama ve hazırlıkların yürütülmesi.", en: "Planning and coordinating the run-up to the fair." },
      },
      {
        baslik: { tr: "Şirket portfolyosu", en: "Company portfolio" },
        aciklama: { tr: "Firma projelerinin portfolyo olarak derlenmesi ve tasarlanması.", en: "Compiling and designing the company's project portfolio." },
      },
      {
        baslik: { tr: "Baskılar & paftalar", en: "Print & display boards" },
        aciklama: { tr: "Stantta sergilenen paftaların ve basılı materyallerin hazırlanması.", en: "Producing the boards and printed material shown at the stand." },
      },
      {
        baslik: { tr: "Sunumlar", en: "Presentations" },
        aciklama: { tr: "Proje sunumlarının hazırlanması.", en: "Preparing the project presentations." },
      },
      {
        baslik: { tr: "Firma tanıtımı", en: "Company presentations" },
        aciklama: { tr: "Ziyaretçilere ve potansiyel müşterilere firmayı ve projeleri iki dilde tanıtmak.", en: "Presenting the company and its projects to visitors and prospective clients in two languages." },
      },
      {
        baslik: { tr: "Network", en: "Networking" },
        aciklama: { tr: "Yeni iş bağlantıları ve iş birlikleri kurmak.", en: "Building new business contacts and partnerships." },
      },
    ],
    gorsel: "assets/fuar-imar-2026.jpg",
    // LinkedIn'deki fuar gönderileri (istediğin kadar ekleyebilirsin)
    linkler: [
      "https://www.linkedin.com/posts/ikonproje_imar2026-internationalexhibitionforbuildingsyria-activity-7504117474909470720-D0I0",
      "https://www.linkedin.com/posts/ikonproje_imar2026-damascus-syria-activity-7505282683304976385-YCzW",
    ],
  },

  // ---- Projeler bölümünün başındaki kısa not (vurgu: koyu yazılan cümle) ----
  projeNotu: {
    giris: { tr: "Farklı profesyonel ve akademik bağlamlarda geliştirdiğim mimari ve tasarım çalışmalarından bir seçki.", en: "A selection of architectural and design work developed across professional and academic contexts." },
    vurgu: { tr: "Müşteri gizliliği gereği proje adları ve bazı detaylar değiştirilmiştir.", en: "Project names and some details have been changed to protect client confidentiality." },
    son: { tr: "Odak yalnızca sonuçta değil; her projenin ardındaki düşünce ve tasarım sürecinde.", en: "The focus is not only on the result, but on the thinking and design process behind each project." },
  },

  // ---- 04 Projeler (23 adet) ----
  // gorsel: kapak görseli — boşsa renkli bir alan görünür
  projeler: [
    // ---- 1 ----
    {
      baslik: "Ateliera",
      tur: { tr: "Kamusal alan / Peyzaj", en: "Public space / Landscape" },
      yer: "",
      yil: "",
      aciklama: {
        tr: "Cami, dere ve tarihi köy dokusu arasında yeniden kurgulanan bir köy meydanı. Ahşap oturma adaları, yeşil cepler ve dereye inen seyir terasları ile köyün buluşma noktası. Tasarımı ve renderları tamamen bana ait.",
        en: "A village square reimagined between the mosque, the stream and the historic village fabric: timber seating islands, green pockets and viewing terraces stepping down to the water make it the village's meeting place. The design and renders are entirely my work.",
      },
      roller: { tr: ["Tasarım (tamamı)", "Render ve görselleştirme (tamamı)"], en: ["Design (in full)", "Renders and visualization (in full)"] },
      gorsel: "assets/proje1/01.jpg",
      gorseller: ["assets/proje1/01.jpg", "assets/proje1/02.jpg", "assets/proje1/03.jpg", "assets/proje1/04.jpg", "assets/proje1/05.jpg", "assets/proje1/06.jpg", "assets/proje1/07.jpg", "assets/proje1/08.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 2 ----
    {
      baslik: "Eunoia",
      tur: { tr: "Konut · ekip projesi", en: "Residential · team project" },
      yer: "",
      yil: "",
      aciklama: {
        tr: "Peyzajlı iç avlular, gölet ve ticari zemin katlar etrafında kurgulanan çok bloklu bir konut sitesi. Ekip olarak yürütülen projede 3D model ve DWG çizim süreçlerinde yer aldım; M1–M2 tip bloklarını üstlendim. Ortak bir dosya üzerinde, ekiple uyum içinde üretmeyi seviyorum.",
        en: "A multi-block residential complex arranged around landscaped courtyards, a pond and retail ground floors. As part of the project team I worked on the 3D model and the DWG drawing sets, taking on the M1–M2 type blocks. I enjoy producing within a shared model, in step with a team.",
      },
      roller: {
        tr: ["Ekip içinde 3D model üretimi", "DWG çizim setlerine katkı", "M1–M2 tip blokların çizimleri", "Ortak dosya düzeninde çalışma"],
        en: ["3D modelling within the team", "Contribution to the DWG drawing sets", "Drawings for the M1–M2 type blocks", "Shared-file workflow"],
      },
      gorsel: "assets/proje2/04.jpg",
      gorseller: ["assets/proje2/04.jpg", "assets/proje2/01.jpg", "assets/proje2/02.jpg", "assets/proje2/03.jpg", "assets/proje2/05.jpg", "assets/proje2/06.jpg", "assets/proje2/07.jpg"],
      dosyalar: [
        { ad: { tr: "M1–M2 blokları (DWG · 32 MB)", en: "M1–M2 blocks (DWG · 32 MB)" }, link: "" },
      ],
      link: "",
    },
    {
      baslik: "Terra Nova",
      tur: { tr: "Master plan", en: "Master planning" },
      yer: { tr: "Suriye", en: "Syria" },
      yil: "",
      aciklama: {
        tr: "Suriye bakanlığı için hazırlanan, Kilis–Halep aksında yeni bir yaşam bölgesi master planı. Avlulu konut adaları, ticari akslar, cami ve meydanlar. Taslaktan sunuma kadar müşteri ve bakanlıklarla iletişimi yürüttüm; 3D model ve renderları üstlendim.",
        en: "A master plan for a new district on the Kilis–Aleppo axis, prepared for the Syrian ministry: courtyard housing blocks, commercial streets, a mosque and public squares. I handled communication with the client and the ministries from draft to presentation, and produced the 3D model and renders.",
      },
      gorsel: "assets/proje3/01.jpg",
      gorseller: ["assets/proje3/01.jpg", "assets/proje3/02.jpg", "assets/proje3/03.jpg", "assets/proje3/04.jpg", "assets/proje3/05.jpg"],
      roller: {
        tr: ["Master plan taslağı", "Müşteriyle iletişim", "Bakanlıklarla iletişim ve koordinasyon", "3D model", "Render ve görselleştirme"],
        en: ["Master plan draft", "Client communication", "Liaison and coordination with the ministries", "3D model", "Renders and visualization"],
      },
      dosyalar: [],
      // Dosya paylaşılmadığında "Dosyalar" başlığı altında gösterilen not
      dosyaNotu: {
        tr: "Bakanlık, projeye ait bazı verilerin gizli tutulmasını talep ettiğinden çizim ve model dosyaları paylaşılmamaktadır.",
        en: "Drawings and model files are not shared, as the ministry has requested that certain project data remain confidential.",
      },
      link: "",
    },
    // ---- 4 ----
    {
      baslik: "Nexora",
      tur: { tr: "Karma kullanım · ekip projesi", en: "Mixed-use · team project" },
      yer: "",
      yil: "2025",
      aciklama: {
        tr: "Ağaç formlu taşıyıcıların altında açılan bir iç avlu etrafında kurgulanan açık hava yaşam merkezi. Ekip olarak yürütülen projede taslak tasarım aşamasında yer aldım.",
        en: "An open-air lifestyle centre arranged around a courtyard beneath tree-like canopy structures. I was part of the team during the schematic design stage.",
      },
      roller: {
        tr: ["Taslak tasarım", "Ekip içinde konsept geliştirme"],
        en: ["Schematic design", "Concept development within the team"],
      },
      gorsel: "assets/proje4/01.jpg",
      gorseller: ["assets/proje4/01.jpg", "assets/proje4/02.jpg", "assets/proje4/03.jpg", "assets/proje4/04.jpg"],
      dosyalar: [],
      link: "",
    },
    {
      baslik: "Sylvora",
      tur: { tr: "Konut / Villa", en: "Residential / Villa" },
      yer: { tr: "Altınoluk, Balıkesir", en: "Altınoluk, Balıkesir" },
      yil: "",
      aciklama: {
        tr: "Ağaçlık bir yamaca yerleşen bahçeli villa sitesi. Projenin ruhsat ve uygulama sürecini baştan sona üstlendim. Tuğla ve sıva dokulu cepheler, bahçeye açılan geniş camlı yaşam alanları.",
        en: "A garden villa community on a wooded slope. I led the project's permit and construction-documentation process from start to finish. Brick and render façades, generously glazed living spaces opening onto the gardens.",
      },
      gorsel: "assets/proje5/01.jpg",
      gorseller: ["assets/proje5/01.jpg", "assets/proje5/02.jpg", "assets/proje5/03.jpg", "assets/proje5/04.jpg", "assets/proje5/05.jpg"],
      roller: {
        tr: ["Ruhsat projeleri ve belediye süreci", "Uygulama projeleri", "Vaziyet planı ve tip villa çizimleri", "Süreç takibi ve koordinasyon"],
        en: ["Permit drawings and municipal approvals", "Construction documentation", "Site plan and type-villa drawings", "Process management and coordination"],
      },
      dosyalar: [
        { ad: { tr: "Tip-B villa projesi (DWG)", en: "Type-B villa drawings (DWG)" }, link: "" },      ],
      link: "",
    },
    {
      baslik: "Aurel",
      tur: { tr: "İç mimari", en: "Interior architecture" },
      yer: "",
      yil: "",
      aciklama: {
        tr: "Konseptten uygulamaya kadar A'dan Z'ye üstlendiğim bir konut iç mekânı. Sıcak ahşap yüzeyler, yumuşak kavisler ve gizli aydınlatmayla sakin, bütünlüklü bir yaşam alanı.",
        en: "A residential interior I led end to end, from concept to completion. Warm timber, soft curves and concealed lighting shape a calm, cohesive home.",
      },
      // Proje sayfasında "Üstlendiğim işler" listesi
      roller: {
        tr: ["Konsept ve iç mekân tasarımı", "3D modelleme ve görselleştirme", "Uygulama projeleri ve detaylar", "Malzeme ve ürün seçimi", "Şantiye takibi ve uygulama kontrolü"],
        en: ["Concept and interior design", "3D modelling and visualization", "Construction drawings and details", "Material and product selection", "Site supervision and quality control"],
      },
      // Kapak görseli + proje sayfasındaki tüm görseller (assets/proje6 klasörü)
      gorsel: "assets/proje6/01.jpg",
      gorseller: [
        "assets/proje6/01.jpg", "assets/proje6/02.jpg", "assets/proje6/03.jpg", "assets/proje6/04.jpg", "assets/proje6/05.jpg",
        "assets/proje6/06.jpg", "assets/proje6/07.jpg", "assets/proje6/08.jpg", "assets/proje6/09.jpg", "assets/proje6/10.jpg",
      ],
      // İndirilebilir dosyalar — DWG'yi "assets/dosyalar" klasörüne koyup yolunu yaz
      // ya da Google Drive / WeTransfer linkini yapıştır. Link boşsa gösterilmez.
      dosyalar: [
        { ad: { tr: "Uygulama detayları (DWG)", en: "Construction details (DWG)" }, link: "" },
      ],
    },
    // ---- 7–12: boş alanlar — görseller gelince doldurulacak ----
    // ---- 7 ----
    {
      baslik: "Elysia",
      tur: { tr: "Villa konut", en: "Villa residence" },
      yer: "",
      yil: "",
      aciklama: {
        tr: "Ormanlık bir yamacın eteğinde, bahçeli villalardan oluşan küçük bir yerleşke. Taş, sıva ve bronz tonlu metal detaylarla doğayla uyumlu sakin cepheler. Uygulama çizimlerinden ruhsata kadar tüm süreci ben yürüttüm.",
        en: "A small enclave of garden villas at the foot of a wooded hillside. Stone, render and bronze-toned metal details give calm façades in tune with the landscape. I handled the whole process, from construction drawings through to the building permit.",
      },
      roller: { tr: ["Uygulama çizimleri", "Ruhsata kadar tüm süreç"], en: ["Construction drawings", "Full process through to the building permit"] },
      gorsel: "assets/proje7/01.jpg",
      gorseller: ["assets/proje7/01.jpg", "assets/proje7/02.jpg", "assets/proje7/03.jpg", "assets/proje7/04.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 8 ----
    {
      baslik: "Vantera",
      tur: { tr: "Ticaret / Perakende", en: "Commercial / Retail" },
      yer: "",
      yil: "",
      aciklama: {
        tr: "Kafe ve mağazaların iki kat boyunca sıralandığı, önünde geniş bir meydan açan açık hava alışveriş merkezi. Teraslar, saçak altı aydınlatmalar ve sokakla iç içe bir zemin kat. Tadilat dosyası, Kent Estetik Kurulu dosyası ve 3D model süreçlerinde yer aldım.",
        en: "An open-air shopping centre with cafés and shops lining two levels around a generous public plaza: terraces, lit soffits and a ground floor that merges with the street. I worked on the renovation file, the Urban Aesthetics Board submission and the 3D model.",
      },
      roller: { tr: ["Tadilat projesi dosyası", "Kent Estetik Kurulu dosyası", "3D model"], en: ["Renovation project file", "Urban Aesthetics Board submission", "3D model"] },
      gorsel: "assets/proje8/01.jpg",
      gorseller: ["assets/proje8/01.jpg", "assets/proje8/02.jpg", "assets/proje8/03.jpg", "assets/proje8/04.jpg"],
      dosyalar: [
        { ad: { tr: "As-built proje (DWG · 28 MB)", en: "As-built drawings (DWG · 28 MB)" }, link: "" },
      ],
      link: "",
    },
    // ---- 9 ----
    {
      baslik: "Azurea",
      tur: { tr: "Konut", en: "Residential" },
      yer: { tr: "Kuşadası, Aydın", en: "Kuşadası, Aydın" },
      yil: "2026",
      aciklama: {
        tr: "Eğimli arazide kademelenerek yükselen, akışkan beyaz saçaklarla tanımlanan teraslı bir konut yapısı. Her katta denize bakan geniş teraslar, havuz bahçesi ve yeşille iç içe bir zemin. Taslak çözümde, 3D modelde ve sunum hazırlığında yer aldım.",
        en: "A terraced residential building that steps up the sloping site, defined by flowing white bands. Generous sea-facing terraces on every level, a pool garden and a ground floor woven into the greenery. I worked on the schematic solution, the 3D model and the presentation.",
      },
      roller: { tr: ["Taslak çözüm", "3D model", "Sunum"], en: ["Schematic solution", "3D model", "Presentation"] },
      gorsel: "assets/proje9/01.jpg",
      gorseller: ["assets/proje9/01.jpg", "assets/proje9/02.jpg", "assets/proje9/03.jpg", "assets/proje9/04.jpg", "assets/proje9/05.jpg", "assets/proje9/06.jpg"],
      dosyalar: [
        { ad: { tr: "3D model (SKP · 17 MB)", en: "3D model (SKP · 17 MB)" }, link: "" },
      ],
      link: "",
    },
    // ---- 10 ----
    {
      baslik: "Thalassa",
      tur: { tr: "Turizm / Konaklama", en: "Hospitality" },
      yer: { tr: "Didim, Aydın", en: "Didim, Aydın" },
      yil: "",
      aciklama: {
        tr: "Ege kıyısında, havuz avlusu etrafında kurgulanan iki katlı bir sahil oteli. Sahile açılan ticari birimlerin üzerinde yeşil çatılı teraslar ve palmiyelerle çevrili bir bahçe. Projenin 3D model sürecinde yer aldım.",
        en: "A two-storey beach hotel on the Aegean coast, arranged around a pool courtyard. Green-roofed terraces sit above beach-facing retail units, all framed by a palm garden. I worked on the project's 3D model.",
      },
      roller: { tr: ["3D model"], en: ["3D model"] },
      gorsel: "assets/proje10/01.jpg",
      gorseller: ["assets/proje10/01.jpg", "assets/proje10/02.jpg", "assets/proje10/03.jpg", "assets/proje10/04.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 11 ----
    {
      baslik: "Aureon",
      tur: { tr: "Karma kullanım", en: "Mixed-use" },
      yer: "",
      yil: "",
      aciklama: {
        tr: "Kademeli ticaret katlarının üzerinde yükselen konut blokları. Cadde boyunca uzanan süs havuzları, teras restoranlar ve tramvay hattına açılan canlı bir kent cephesi. 3D model ve mimari proje detaylarında çalıştım.",
        en: "Residential towers rising above stepped retail terraces. Ornamental pools along the avenue, terrace restaurants and a lively street front facing the tram line. I worked on the 3D model and the architectural project details.",
      },
      roller: { tr: ["3D model", "Mimari proje detayları"], en: ["3D model", "Architectural project details"] },
      gorsel: "assets/proje11/01.jpg",
      gorseller: ["assets/proje11/01.jpg", "assets/proje11/02.jpg", "assets/proje11/03.jpg", "assets/proje11/04.jpg", "assets/proje11/05.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 12 ----
    {
      baslik: "Lumora",
      tur: { tr: "Sanayi / Hangar", en: "Industrial / Hangar" },
      yer: { tr: "Ankara", en: "Ankara" },
      yil: "2025",
      aciklama: {
        tr: "Ostim'de, yola paralel uzanan tek bir blokta sıralanan hangar ve atölye birimleri. Her birimin önünde turuncu çerçeveli yükleme kapısı, aralarında ise camlı ve iki katlı ofis girişleri var; bunlar uzun cepheyi ritimli parçalara bölüyor.",
        en: "Hangar and workshop units lined up in a single block parallel to the road in Ostim. Each unit has an orange-framed loading door, and glazed two-storey office entrances between them break the long façade into a steady rhythm.",
      },
      roller: {
        tr: ["3D model", "Render ve görselleştirme"],
        en: ["3D model", "Renders and visualization"],
      },
      gorsel: "assets/proje12/01.jpg",
      gorseller: ["assets/proje12/01.jpg", "assets/proje12/02.jpg", "assets/proje12/03.jpg", "assets/proje12/04.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 13 ----
    {
      baslik: "Veloria",
      tur: { tr: "Ticari / Ofis · ekip projesi", en: "Commercial / Office · team project" },
      yer: "",
      yil: "2025",
      aciklama: {
        tr: "Köşe parselde yükselen beş katlı bir ofis binası. Zemin katta cam cepheli bir estetik merkezi; üstünde beyaz çerçeveli ofis katları, ahşap saçaklı çatı terası ve cepheyi dikeyde bölen ahşap kaplı bir kütle var. Projenin 3D modelinde ekip içinde yer aldım.",
        en: "A five-storey office building on a corner plot. A fully glazed aesthetics clinic on the ground floor, white-framed office floors above, a roof terrace under a timber canopy, and a timber-clad volume that breaks the façade vertically. I worked on the 3D model as part of the project team.",
      },
      roller: {
        tr: ["Ekip içinde 3D model üretimi"],
        en: ["3D modelling within the team"],
      },
      gorsel: "assets/proje13/01.jpg",
      gorseller: ["assets/proje13/01.jpg", "assets/proje13/02.jpg", "assets/proje13/03.jpg", "assets/proje13/04.jpg", "assets/proje13/05.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 14 ----
    {
      baslik: "Novaris",
      tur: { tr: "Teknopark / Ofis", en: "Technology park / Office" },
      yer: { tr: "İzmir", en: "İzmir" },
      yil: "2023",
      aciklama: {
        tr: "Eğimli, palmiyelerle çevrili bir arazide kademelenen teknopark ofis blokları. Cam giydirme cepheleri boydan boya saran sarı bir bant birbirine bağlıyor; zemin kotları peyzajlı merdivenler ve rampalarla yola iniyor. Projenin teknik çizim kısımlarında çalıştım.",
        en: "Technology-park office blocks stepping down a sloping, palm-planted site. A yellow band running along the glazed curtain walls ties the blocks together, and landscaped stairs and ramps bring each level down to the street. I worked on the project's technical drawings.",
      },
      roller: { tr: ["Teknik çizimler"], en: ["Technical drawings"] },
      gorsel: "assets/proje14/01.jpg",
      gorseller: ["assets/proje14/01.jpg", "assets/proje14/02.jpg", "assets/proje14/03.jpg", "assets/proje14/04.jpg", "assets/proje14/05.jpg", "assets/proje14/06.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 15 ----
    {
      baslik: "Calyra",
      tur: { tr: "Konut / Villa", en: "Residential / Villa" },
      yer: "",
      yil: "",
      aciklama: {
        tr: "Yeşil bir yamaçta, güvenlikli girişi olan küçük bir villa yerleşimi. İki katlı villalar koyu taş kaplama, gri paneller ve ahşap saçak altlarıyla bir arada okunuyor; bahçe terasları her villayı peyzaja bağlıyor. Projenin uygulama çizimlerinin tamamı bana ait.",
        en: "A small gated villa settlement on a green hillside. Two-storey villas read as one family through dark stone cladding, grey panels and timber soffits, while garden terraces tie each house to the landscape. The project's construction drawings are entirely my work.",
      },
      roller: {
        tr: ["Uygulama projesi (tamamı)", "Kat planları ve detaylar"],
        en: ["Construction drawings (in full)", "Floor plans and details"],
      },
      gorsel: "assets/proje15/01.jpg",
      gorseller: ["assets/proje15/01.jpg", "assets/proje15/02.jpg", "assets/proje15/03.jpg", "assets/proje15/04.jpg", "assets/proje15/05.jpg", "assets/proje15/06.jpg", "assets/proje15/07.jpg", "assets/proje15/08.jpg", "assets/proje15/09.jpg", "assets/proje15/10.jpg", "assets/proje15/11.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 16 ----
    {
      baslik: "Seraya",
      tur: { tr: "İç mimari / Otel · freelance", en: "Interior design / Hotel · freelance" },
      yer: { tr: "Dubai, BAE", en: "Dubai, UAE" },
      yil: "2025 — 2026",
      aciklama: {
        tr: "Dubai'de bir otel için hazırlanan, Arap ve İslam mimarisini çağdaş bir dille yorumlayan iç mekân konsepti. Oturma alanları, yatak odaları, banyo ve mutfak için malzeme ve ürün panoları: kemerler, geometrik desenler, traverten, pirinç ve el yapımı karolar. Freelance olarak uzaktan yürüttüğüm projede konsept panolarını hazırladım, ürün seçimini ve tedarikini koordine ettim.",
        en: "An interior concept for a hotel in Dubai that reinterprets Arabic and Islamic architecture in a contemporary language. Material and product boards for the sitting areas, bedrooms, bath and kitchen: arches, geometric patterns, travertine, brass and handmade tiles. Working remotely as a freelancer, I prepared the concept boards and coordinated product selection and procurement.",
      },
      roller: {
        tr: ["Konsept ve moodboard tasarımı", "Malzeme ve ürün seçimi", "Ürün tedariki", "Uzaktan proje koordinasyonu"],
        en: ["Concept and mood boards", "Material and product selection", "Product procurement", "Remote project coordination"],
      },
      gorsel: "assets/proje16/01.jpg",
      gorseller: ["assets/proje16/01.jpg", "assets/proje16/02.jpg", "assets/proje16/03.jpg", "assets/proje16/04.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 17 ----
    {
      baslik: "Ardena",
      tur: { tr: "İç mimari / Mutfak · freelance", en: "Interior design / Kitchen · freelance" },
      yer: "",
      yil: "2026",
      aciklama: {
        tr: "Ahşap çıtalı tavan bandı, antrasit dolaplar ve damarlı mermer tezgâhlarla kurgulanan bir konut mutfağı. Cam vitrin dolaplar ve gizli LED aydınlatmalı açık raflar mekânı yumuşatıyor; ada tezgâhı aynı zamanda kahvaltı alanı. Freelance olarak uygulama çizimlerini ve mutfak detaylarını hazırladım.",
        en: "A residential kitchen built around a timber-slatted ceiling band, anthracite cabinetry and veined marble worktops. Glass display cabinets and open shelving with concealed LED lighting soften the space, and the island doubles as a breakfast counter. As a freelancer I prepared the construction drawings and kitchen details.",
      },
      roller: {
        tr: ["Uygulama çizimleri", "Mutfak detayları", "Görselleştirme"],
        en: ["Construction drawings", "Kitchen details", "Visualization"],
      },
      gorsel: "assets/proje17/01.jpg",
      gorseller: ["assets/proje17/01.jpg", "assets/proje17/02.jpg", "assets/proje17/03.jpg", "assets/proje17/04.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 18 ----
    {
      baslik: "Nektra",
      tur: { tr: "Anıt / Mimari yarışma", en: "Memorial / Architectural competition" },
      yer: { tr: "Güngören, İstanbul", en: "Güngören, Istanbul" },
      yil: "2025",
      aciklama: {
        tr: "ALT+Q yarışmasına katıldığım, 27 Temmuz 2008 Güngören saldırısında hayatını kaybedenler için tasarlanan bir anıt mekân: “Nektra: Sessizliğin izi.” Loş beton bir salonda omuz hizasında biten yansıtıcı yüzeyler, ışıkla kazınmış isimler ve kumu akmayan, ters duran bir kum saati. Mermer, cam ve toprak; kadınları, çocukları ve erkekleri temsil ediyor. Konsepti, 3D modeli ve yarışma paftalarını hazırladım.",
        en: "A memorial space for those who lost their lives in the Güngören attack of 27 July 2008, designed for the ALT+Q competition I took part in: “Nektra: the trace of silence.” In a dim concrete hall, reflective surfaces that end at shoulder height, names carved with light, and an upturned hourglass whose sand no longer runs. Marble, glass and earth stand for the women, children and men. I developed the concept, the 3D model and the competition boards.",
      },
      roller: {
        tr: ["Yarışma katılımı (ALT+Q)", "Konsept", "3D model ve görselleştirme", "Yarışma paftaları"],
        en: ["Competition entry (ALT+Q)", "Concept", "3D model and visualization", "Competition boards"],
      },
      gorsel: "assets/proje18/02.jpg",
      gorseller: ["assets/proje18/02.jpg", "assets/proje18/01.jpg", "assets/proje18/03.jpg", "assets/proje18/04.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 19 ----
    {
      baslik: "Verda",
      tur: { tr: "Toplu konut · TOKİ", en: "Social housing · TOKİ" },
      yer: { tr: "Erzincan", en: "Erzincan" },
      yil: "2026",
      aciklama: {
        tr: "Erzincan'da TOKİ için hazırlanan, yeşil bir yamaçta kurgulanan toplu konut yerleşimi. Kiremit rengi ve krem panellerle bölünen dört-beş katlı bloklar, taş kaplı zemin katlar, bahçe içinde yürüyüş yolları ve gece aydınlatmasıyla canlanan bir mahalle dokusu. Projenin render çalışmalarının tamamı bana ait.",
        en: "A social housing settlement for TOKİ in Erzincan, laid out on a green hillside. Four- and five-storey blocks divided by terracotta and cream panels, stone-clad ground floors, footpaths through the gardens and a neighbourhood that comes alive with its night lighting. All of the project's renders are my work.",
      },
      roller: {
        tr: ["Render ve görselleştirme (tamamı)", "Gündüz, gece ve kuşbakışı görseller"],
        en: ["Renders and visualization (in full)", "Day, night and aerial views"],
      },
      gorsel: "assets/proje19/01.jpg",
      gorseller: ["assets/proje19/01.jpg", "assets/proje19/02.jpg", "assets/proje19/03.jpg", "assets/proje19/04.jpg", "assets/proje19/05.jpg", "assets/proje19/06.jpg", "assets/proje19/07.jpg", "assets/proje19/08.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 20 ----
    {
      baslik: "Lookbook 2026",
      tur: { tr: "Kurumsal yayın / Grafik tasarım · İkon Proje", en: "Corporate publication / Graphic design · İkon Proje" },
      yer: "",
      yil: "2026",
      aciklama: {
        tr: "Çalıştığım İkon Proje için hazırladığım, ofisin 2010–2026 arasındaki seçili işlerini bir araya getiren lookbook. Firma tanıtımı, uzmanlık alanları ve Türkiye'den dünyaya projeler; ardından kentsel tasarımdan otele dokuz kategoride proje sayfaları. Kitabın tasarımı, sayfa düzeni ve görsellerin hazırlanması bana ait.",
        en: "A lookbook I designed for İkon Proje, the office I work at, bringing together its selected work from 2010 to 2026. A company introduction, areas of expertise and projects from Turkey to the world, followed by project pages in nine categories, from urban design to hotels. The book's design, layout and image preparation are my work.",
      },
      roller: {
        tr: ["Yayın tasarımı ve sayfa düzeni (InDesign)", "Görsellerin seçimi ve düzenlenmesi", "Kategori ve içerik kurgusu"],
        en: ["Publication design and layout (InDesign)", "Selecting and editing the images", "Structuring the categories and content"],
      },
      gorsel: "assets/proje20/01.jpg",
      gorseller: ["assets/proje20/01.jpg", "assets/proje20/02.jpg", "assets/proje20/03.jpg", "assets/proje20/04.jpg", "assets/proje20/05.jpg", "assets/proje20/06.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 21 ----
    {
      baslik: "Penumbra",
      tur: { tr: "Mezuniyet projesi · Konaklama / Kültür", en: "Graduation project · Hospitality / Culture" },
      yer: { tr: "Reşadiye, Zincidere", en: "Reşadiye, Zincidere" },
      yil: "2024 — 2025",
      aciklama: {
        tr: "“Penumbra — Yarı-gölge”: Erciyes Üniversitesi Mimari Tasarım 8 stüdyosunda geliştirdiğim mezuniyet projem. Işık ile gölge arasındaki geçişi, mekânın çok katmanlı ve geçişken alanlarını tanımlayan bir metafor olarak ele alıyor. Kayalık yamaca oturan teraslı konaklama birimleri, yerel taşla örülen duvarlar ve gün batımında içeriden yanan cam cepheler. Proje Yapı Dergisi'nde yayınlandı.",
        en: "“Penumbra — half-shadow”: my graduation project, developed in the Architectural Design 8 studio at Erciyes University. It treats the passage between light and shadow as a metaphor for layered, in-between spaces. Terraced guest units settle into the rocky slope, walls are built from local stone, and glazed façades glow from within at sunset. The project was published in Yapı magazine.",
      },
      roller: {
        tr: ["Konsept ve tasarım (tamamı)", "Planlar ve kesitler", "3D model ve render", "Pafta tasarımı"],
        en: ["Concept and design (in full)", "Plans and sections", "3D model and renders", "Board design"],
      },
      yayin: { ad: { tr: "Yapı Dergisi'nde yayınlandı", en: "Published in Yapı magazine" }, link: "https://www.linkedin.com/feed/update/urn:li:activity:7321232707399634945/" },
      gorsel: "assets/proje21/01.jpg",
      gorseller: ["assets/proje21/01.jpg", "assets/proje21/02.jpg", "assets/proje21/03.jpg", "assets/proje21/04.jpg", "assets/proje21/05.jpg", "assets/proje21/06.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 22 ----
    {
      baslik: "Talvera",
      tur: { tr: "Konut + ticaret", en: "Residential + retail" },
      yer: { tr: "Boğazlıyan, Yozgat", en: "Boğazlıyan, Yozgat" },
      yil: "",
      aciklama: {
        tr: "Boğazlıyan'da, ticari bir podyum üzerinde yükselen konut kuleleri. Ahşap dokulu dikey şeritler ve beyaz balkon bantlarıyla hareketlenen cepheler, podyum çatısında ortak teras ve kafe alanı, blokların arasında peyzajlı otopark. Bu proje, İstanbul dışındaki belediyelerin imar ve proje yönetmeliklerine de hâkim olduğum işlerden biri: proje, ilgili belediyenin yönetmeliğine göre çalışıldı.",
        en: "Residential towers rising from a retail podium in Boğazlıyan. Façades animated by timber-textured vertical strips and white balcony bands, a shared terrace and café on the podium roof, and landscaped parking between the blocks. It is one of the projects that reflect my command of zoning and building regulations beyond Istanbul: the scheme was developed to the local municipality's regulations.",
      },
      roller: {
        tr: ["Belediye imar ve proje yönetmeliğine uygunluk", "Mimari proje çizimleri"],
        en: ["Compliance with municipal zoning and building regulations", "Architectural drawings"],
      },
      gorsel: "assets/proje22/01.jpg",
      gorseller: ["assets/proje22/01.jpg", "assets/proje22/02.jpg", "assets/proje22/03.jpg", "assets/proje22/04.jpg", "assets/proje22/05.jpg", "assets/proje22/06.jpg", "assets/proje22/07.jpg", "assets/proje22/08.jpg"],
      dosyalar: [],
      link: "",
    },
    // ---- 23 ----
    {
      baslik: "Zelora",
      tur: { tr: "Ofis binası · Uluslararası", en: "Office building · International" },
      yer: { tr: "Cezayir", en: "Algeria" },
      yil: "2023",
      aciklama: {
        tr: "Cezayir için tasarlanan bir ofis binası. Yerel geometrik motiflerden esinlenen mavi delikli cephe paneli, kırmızı çerçeveyle vurgulanan çatı ve köşe, yuvarlatılmış döşeme bantları ve bitkilendirilmiş teraslar. Avlu çevresinde kurgulanan bloklar, ön bahçe ve otoparkla birlikte bir kampüs gibi çalışıyor. Türkiye dışında yürütülen projelerden biri.",
        en: "An office building designed for Algeria. A blue perforated façade screen inspired by local geometric motifs, a roof and corner accented by a red frame, rounded floor bands and planted terraces. Arranged around a courtyard, the blocks work together with the front garden and parking like a small campus. One of the projects carried out outside Turkey.",
      },
      roller: {
        tr: ["Ekip içinde mimari proje çalışması", "Görsellerin düzenlenmesi"],
        en: ["Architectural design work within the team", "Editing the visuals"],
      },
      gorsel: "assets/proje23/01.jpg",
      gorseller: ["assets/proje23/01.jpg", "assets/proje23/02.jpg", "assets/proje23/03.jpg", "assets/proje23/04.jpg", "assets/proje23/05.jpg", "assets/proje23/06.jpg", "assets/proje23/07.jpg"],
      dosyalar: [],
      link: "",
    },
  ],

  // ---- İletişim ----
  eposta: "esmaadaado@gmail.com",
  telefon: "+90 530 645 33 68", // gizlemek için "" yap
  sosyal: {
    LinkedIn: "https://www.linkedin.com/in/esma-dado/",
    Instagram: "https://www.instagram.com/archesmaa/",
    Behance: "",
  },
};
