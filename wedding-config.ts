// Wedding Invitation Configuration
// Edit this file to customize your wedding invitation

export const weddingConfig = {
  // Couple Information
  couple: {
    partner1: {
      name: "محمود",
      nameArabic: "محمود",
    },
    partner2: {
      name: "Charlotte",
      nameArabic: "هاجر",
    },
  },

  // Wedding Date & Time
  wedding: {
    date: "2027-03-21", // YYYY-MM-DD format
    displayDate: "21 March 2027",
    displayDateArabic: "٢١ مارس ٢٠٢٧",
    startTime: "5:00 PM",
    endTime: "2:00 AM",
    dayOfWeek: "Sunday",
    dayOfWeekArabic: "الأحد",
  },

  // Venue Information
  venue: {
    name: "ORO Plaza Hotel",
    nameArabic: "فندق أورو بلازا",
    shortName: "ORO Plaza",
    shortNameArabic: "أورو بلازا",
    city: "New Cairo",
    cityArabic: "القاهرة الجديدة",
    country: "Egypt",
    countryArabic: "مصر",
    address: "",
    mapsLink: "https://maps.app.goo.gl/JHx1Gx2pKFG15gim7",
    mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.0!2d31.4701995!3d30.0888372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14581970dfe8d9ff%3A0x327a884ae29c1662%2sORO%20Plaza%20Hotel!5e0!3m2!1sen!2seg!4v1",
  },

  // Story / About Section
  story: {
    english: "From the very first moment, we knew our story was meant to be celebrated. We would be honoured to have you with us as we begin this new chapter — surrounded by the people we love most.",
    arabic: "ندعوكم بكل فرح للاحتفال بأجمل لحظة في حياتنا — يومًا نتذكره معًا ومعكم إلى الأبد. ستجدون هنا كل التفاصيل التي تحتاجونها.",
    timeline: [
      {
        year: "2020",
        title: "We Met",
        titleArabic: "تعارفنا",
        description: "Our paths crossed on a beautiful summer day.",
        descriptionArabic: "التقينا في يوم صيفي جميل.",
      },
      {
        year: "2022",
        title: "First Date",
        titleArabic: "أول موعد",
        description: "A magical evening that changed everything.",
        descriptionArabic: "مساء سحري غير كل شيء.",
      },
      {
        year: "2024",
        title: "The Proposal",
        titleArabic: "الخطبة",
        description: "He asked, she said yes, and our journey began.",
        descriptionArabic: "طلب يدها ووافقت، وبدأت رحلتنا.",
      },
    ],
  },

  // Schedule / Timeline
  schedule: [
    {
      time: "5:00 PM",
      title: "Reception",
      titleArabic: "الاستقبال",
      description: "Welcome drinks & guest arrival.",
      descriptionArabic: "مشروبات الترحيب ووصول الضيوف.",
    },
    {
      time: "7:00 PM",
      title: "Ceremony",
      titleArabic: "عقد القران",
      description: "The vows begin.",
      descriptionArabic: "بدء مراسم الزفاف.",
    },
    {
      time: "9:00 PM",
      title: "Dinner",
      titleArabic: "العشاء",
      description: "A celebratory dinner with live music.",
      descriptionArabic: "عشاء احتفالي مع موسيقى حية.",
    },
    {
      time: "11:00 PM",
      title: "Party",
      titleArabic: "الحفل",
      description: "Dancing into the night.",
      descriptionArabic: "الرقص حتى الصباح.",
    },
  ],

  // Dress Code
  dressCode: {
    women: "Cocktail or formal dress",
    womenArabic: "فستان كوكتيل أو رسمي",
    men: "Dark suit and tie",
    menArabic: "بدلة داكنة وربطة عنق",
  },

  // Gifts Message
  gifts: {
    message: "Your presence is the greatest gift we could receive.",
    messageArabic: "حضوركم هو أعظم هدية يمكن أن نتلقاها.",
  },

  // Kids Note
  kidsNote: {
    enabled: true,
    message: "We love your little ones! We kindly ask that children remain off the dance floor.",
    messageArabic: "نحب أطفالكم! نطلب منكم لطفًا أن يبقى الأطفال بعيدًا عن منطقة الرقص.",
    closing: "See you there!",
    closingArabic: "نراكم هناك!",
  },

  // Gallery Photos
  gallery: [
    "/gallery/gallery-1.jpg",
    "/gallery/gallery-2.jpg",
    "/gallery/gallery-3.jpg",
    "/gallery/gallery-4.jpg",
    "/gallery/gallery-5.jpg",
    "/gallery/gallery-6.jpg",
  ],

  // Theme Colors - Royal Luxury Palette
  colors: {
    background: "#FDFBF7", // Ivory
    foreground: "#2C2C2C", // Dark charcoal
    accent: "#C9A962", // Champagne gold
    gold: "#D4AF37", // Rich gold
    secondary: "#F5E6D3", // Soft beige
    white: "#FFFFFF",
  },

  // Theme
  theme: {
    name: "royal",
    envelopePoster: "/envelopes/goldleaf-terracotta-open-poster.jpg",
    envelopeVideo: "/envelopes/goldleaf-terracotta-open.mp4",
    music: "/finca/intro-music.mp3",
    monogram: "W&C", // Royal monogram
  },

  // RSVP Settings
  rsvp: {
    enabled: true,
    mode: "detailed", // 'simple' or 'detailed'
    requirePhone: true,
    allowGuestCount: true,
    requireEmail: false,
  },

  // Language Settings
  language: {
    default: "en",
    showToggle: true,
    enabled: ["en", "ar"],
  },

  // SEO
  seo: {
    title: "You're invited — William & Charlotte",
    description: "Join us as we celebrate our wedding on Sunday, March 21, 2027.",
  },

  // Opening Experience
  opening: {
    showMonogram: true,
    showParticles: true,
    animationDuration: 2000, // ms
  },

  // Music Settings
  music: {
    autoPlay: false,
    loop: true,
    volume: 0.5,
  },

  // Guest Greeting
  guestGreeting: {
    enabled: true,
    defaultMessage: "Dear Guest, we are delighted to invite you...",
    defaultMessageArabic: "عزيزي الضيف، نحن سعداء بدعوتكم...",
  },
};
