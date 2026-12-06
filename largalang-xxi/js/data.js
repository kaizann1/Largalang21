/*
  ============================================================
  DATA LOMBA — edit this file to update the website content.
  ------------------------------------------------------------
  • Confirmed information comes from the official poster/brief.
  • Anything marked "PLACEHOLDER" or left empty is not yet
    verified and is shown as "akan diumumkan" on the site.
  • Do not invent schedules, sponsors, judges or regulations.
  ============================================================
*/
window.SITE_DATA = {

  event: {
    shortName: "LARGALANG XXI",
    fullName: "Lomba Antar Regu Penggalang (LARGALANG) XXI",
    subtitle: "Lomba Pramuka Antar Regu Penggalang Se-Jawa Barat dan Banten",
    ambalan: "Ambalan Jendral Soedirman & Cut Meutia",
    gugusDepan: "Gugus Depan 01.071 & 01.072",
    organizer: "SMA Pesantren Terpadu Hayatan Thayyibah",
    participants: "Pramuka Penggalang SMP/MTs sederajat se-Jawa Barat dan Banten",
    date: "16 Januari 2027",
    // ISO datetime with WIB offset (+07:00). Used by the countdown.
    startISO: "2027-01-16T06:30:00+07:00",
    time: "06:30 WIB – selesai",
    location: "SMA Pesantren Terpadu Hayatan Thayyibah",
    address: "Jl. Karamat No. 123, Kecamatan Gunung Puyuh, Kota Sukabumi, Jawa Barat",
    fee: "Rp220.000",
    feeNote: "per regu",
    registrationStart: "2026-11-17",
    registrationEnd: "2027-01-01",
    registrationPeriodText: "17 November 2026 – 1 Januari 2027",
    // PLACEHOLDER: paste the registration link here ONLY after you have
    // verified it works. Leave null to show a "coming soon" message.
    registrationUrl: null,
    // Objectives — PLACEHOLDER until the committee confirms the official text.
    objectives: null
  },

  contact: {
    instagram: { label: "@largalangofficial", url: "https://instagram.com/largalangofficial" },
    tiktok: { label: "@largalang_21", url: "https://www.tiktok.com/@largalang_21" },
    email: "largalangofficial@gmail.com",
    committee: [
      { name: "Kak Nugie", phone: "+62 878-2342-7168" },
      { name: "Kak Salwa", phone: "+62 858-1768-6138" }
    ],
    // Schools and visitors can reach the committee on WhatsApp.
    address: "Jl. Karamat No. 123, Kecamatan Gunung Puyuh, Kota Sukabumi, Jawa Barat"
  },

  // The ten competition categories. "guide" = path to the official
  // guideline PDF. Leave null until the committee uploads it.
  categories: [
    { id: "tari-kreasi", name: "Tari Kreasi", icon: "music",
      description: null, rules: null, guide: null },
    { id: "sms", name: "SMS", icon: "flag",
      description: null, rules: null, guide: null },
    { id: "p3k", name: "P3K", icon: "medkit",
      description: null, rules: null, guide: null },
    { id: "pupk", name: "PUPK", icon: "brain",
      description: null, rules: null, guide: null },
    { id: "bongpasten", name: "Bongpasten", icon: "tent",
      description: null, rules: null, guide: null },
    { id: "pioneering", name: "Pioneering", icon: "rope",
      description: null, rules: null, guide: null },
    { id: "yel-yel", name: "Yel-Yel", icon: "megaphone",
      description: null, rules: null, guide: null },
    { id: "lkbbt", name: "LKBBT", icon: "group",
      description: null, rules: null, guide: null },
    { id: "kim", name: "KIM", icon: "target",
      description: null, rules: null, guide: null },
    { id: "video-kreatif", name: "Video Kreatif", icon: "camera",
      description: null, rules: null, guide: null }
  ],

  // Awards targeted by the event (from the official poster).
  awards: [
    "Juara Umum",
    "Juara 1, 2 & 3 Mata Lomba Pramuka",
    "Yel-Yel Terbaik",
    "Kostum Ter-unik",
    "Video Kreatif Terbaik",
    "Tari Kreasi Terbaik",
    "Pengirim Regu Terbanyak"
  ],

  // Important dates. "status" is calculated automatically from today's date.
  // Leave `date` as null for schedules not yet confirmed.
  schedule: [
    { title: "Pendaftaran dibuka", date: "2026-11-17", time: null,
      note: "Pendaftaran regu dimulai." },
    { title: "Batas akhir pendaftaran", date: "2027-01-01", time: null,
      note: "Pendaftaran regu ditutup." },
    { title: "Rapat teknis", date: null, time: null,
      note: "Akan diumumkan panitia." },
    { title: "Hari pelaksanaan LARGALANG XXI", date: "2027-01-16", time: "06:30 WIB – selesai",
      note: "SMA Pesantren Terpadu Hayatan Thayyibah." }
  ],

  // Official announcements. Add new items at the TOP of the list.
  // { date: "2026-12-10", title: "...", body: "..." }
  news: [],

  // FAQ. Answers marked with null show a placeholder.
  faq: [
    { q: "Siapa yang boleh mengikuti LARGALANG XXI?",
      a: "Pramuka Penggalang SMP/MTs sederajat se-Jawa Barat dan Banten." },
    { q: "Berapa biaya pendaftaran?",
      a: "Rp220.000 per regu." },
    { q: "Kapan pendaftaran dibuka?",
      a: "Pendaftaran dibuka 17 November 2026 dan ditutup 1 Januari 2027." },
    { q: "Bagaimana cara mendaftar?",
      a: null },
    { q: "Dokumen apa saja yang diperlukan?",
      a: null },
    { q: "Apa saja mata lomba yang diperlombakan?",
      a: "Tari Kreasi, SMS, P3K, PUPK, Bongpasten, Pioneering, Yel-Yel, LKBBT, KIM, dan Video Kreatif." },
    { q: "Apakah ada ketentuan kostum atau peralatan?",
      a: null }
  ],

  // Sponsors — leave empty until confirmed by the committee.
  // { name: "Nama Sponsor", logo: "assets/img/sponsors/nama.webp", url: "https://..." }
  sponsors: [],

  // Media partners (logos extracted from the official sponsor artwork).
  mediaPartners: [
    { name: "EventSukabumi", logo: "assets/img/partners/eventsukabumi.webp" },
    { name: "Info Pramuka", logo: "assets/img/partners/infopramuka.webp" },
    { name: "Cerita Pramuka", logo: "assets/img/partners/ceritapramuka.webp" },
    { name: "LP", logo: "assets/img/partners/lp.webp" },
    { name: "Gerakan Pramuka", logo: "assets/img/partners/gerakanpramuka.webp" }
  ]
};
