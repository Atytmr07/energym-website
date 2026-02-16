export const config = {
  business: {
    name: "EnerGyM",
    slogan: "Hareket Et, Değişimi Başlat.",
    phone: "0544 791 97 88",
    whatsappLink: "https://wa.me/905447919788",
    address: "Çankaya Mah. Barış Manço Blv. Topçuoğlu Park Evleri Sitesi No:207, Kepez/Antalya",
    googleMapsLink: "https://www.google.com/maps/dir//EnerGyM+Antalya+Masada%C4%9F%C4%B1/@36.9378291,30.6774265,15z/",
    instagram: "@energym_07",
    instagramLink: "https://instagram.com/energym_07",
  },

  hero: {
    headline: "MASADAĞI'NIN EN YÜKSEK ENERJİSİ.",
    subhead: "Barış Manço Bulvarı üzerinde, tam donanımlı ekipmanlar ve profesyonel ortam.",
    ctaPrimary: "FİYAT BİLGİSİ AL",
    ctaSecondary: "YOL TARİFİ",
    video: "/videos/hero-gym.mp4", // Placeholder for local video
  },

  features: [
    {
      title: "Merkezi Konum",
      description: "Masadağı'nın kalbinde, evinize yürüme mesafesinde.",
      icon: "MapPin"
    },
    {
      title: "Ekipman Çeşitliliği",
      description: "Sıra beklemeden antrenman yapmanızı sağlayan geniş makine parkuru.",
      icon: "Dumbbell"
    },
    {
      title: "Motivasyon Dolu Ortam",
      description: "Sizi hedefinize kilitleyen dinamik atmosfer.",
      icon: "Zap"
    }
  ],

  services: [
    {
      title: "Fitness & Vücut Geliştirme",
      description: "En son teknoloji ekipmanlarla kas kütlenizi artırın ve formunuzu koruyun.",
      icon: "Dumbbell",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop"
    },
    {
      title: "Cardio & Yağ Yakımı",
      description: "Modern koşu bantları ve bisikletlerle dayanıklılığınızı artırın.",
      icon: "Timer",
      image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=1469&auto=format&fit=crop"
    },
    {
      title: "Personal Training",
      description: "Uzman eğitmenlerimizle birebir çalışarak hedeflerinize hızlı ulaşın.",
      icon: "Users",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1470&auto=format&fit=crop"
    },
    {
      title: "Kilo Alma & Verme",
      description: "Size özel beslenme ve antrenman programlarıyla ideal kilonuza ulaşın.",
      icon: "Scale",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1470&auto=format&fit=crop"
    }
  ],

  // TODO: Add real Google Maps API Key
  googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",

  // Placeholder images for now (using Unsplash or similar if needed, but we'll use solid colors/text first)
  images: {
    heroBg: "/images/hero-bg.jpg",
    gallery: [
      "/images/foto1.jpg",
      "/images/foto2.jpg",
      "/images/foto3.jpg",
      "/images/foto4.jpg",
      "/images/foto5.jpg",
      "/images/foto6.jpg",
      "/images/foto7.jpg",
    ]
  }
};
