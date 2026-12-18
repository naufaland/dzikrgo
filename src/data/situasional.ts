import type { PrayerCollection, PrayerItem } from "@/types/prayer";

export const SITUASIONAL_COLLECTIONS: PrayerCollection[] = [
  {
    id: "col-ketenangan-hati",
    category: "situasional",
    slug: "ketenangan-hati",
    title: "Ketenangan Hati & Kesulitan",
    description:
      "Doa saat gelisah atau sedih, doa Nabi Yunus, kemudahan urusan, dan terbebas dari lilitan utang.",
    hijriMonth: null,
    sortOrder: 1,
  },
  {
    id: "col-kesehatan",
    category: "situasional",
    slug: "kesehatan",
    title: "Kesehatan & Kesembuhan",
    description:
      "Doa menjenguk orang sakit, ruqyah mandiri, dan doa saat merasakan sakit di bagian tubuh.",
    hijriMonth: null,
    sortOrder: 2,
  },
  {
    id: "col-kebaikan-keluarga",
    category: "situasional",
    slug: "kebaikan-keluarga",
    title: "Kebaikan Umum & Keluarga",
    description:
      "Doa kedua orang tua, doa sapu jagat, ilmu bermanfaat & rezeki halal, serta ketetapan hati.",
    hijriMonth: null,
    sortOrder: 3,
  },
  {
    id: "col-cuaca-lingkungan",
    category: "situasional",
    slug: "cuaca-lingkungan",
    title: "Cuaca & Lingkungan",
    description:
      "Doa saat turun hujan, hujan lebat, angin kencang, mendengar petir, dan singgah di tempat baru.",
    hijriMonth: null,
    sortOrder: 4,
  },
  {
    id: "col-musibah-takziah",
    category: "situasional",
    slug: "musibah-takziah",
    title: "Musibah & Takziah",
    description: "Doa saat tertimpa musibah dan doa takziah untuk keluarga yang ditinggalkan.",
    hijriMonth: null,
    sortOrder: 5,
  },
];

export const SITUASIONAL_PRAYERS: PrayerItem[] = [
  // ==================== KETENANGAN HATI & KESULITAN ====================
  {
    id: "sit-1",
    collectionSlug: "ketenangan-hati",
    slug: "doa-gelisah-sedih",
    title: "Doa Saat Gelisah, Sedih & Gundah",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
    transliteration:
      "Allāhumma innī a'ūżu bika minal-hammi wal-ḥazan, wal-'ajzi wal-kasal, wal-bukhli wal-jubn, wa ḍala'id-daini wa galabatir-rijāl.",
    translation:
      "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari rasa gundah dan sedih, dari kelemahan dan kemalasan, dari sifat kikir dan pengecut, serta dari lilitan utang dan penindasan orang lain.",
    reference: "HR. Bukhari no. 6369",
    repeatCount: 1,
    tags: ["gelisah", "sedih", "cemas", "utang", "stres"],
    sortOrder: 1,
  },
  {
    id: "sit-2",
    collectionSlug: "ketenangan-hati",
    slug: "doa-nabi-yunus",
    title: "Doa Nabi Yunus (Saat Kesulitan Berat)",
    arabic:
      "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    transliteration: "Lā ilāha illā anta subḥānaka innī kuntu minaẓ-ẓālimīn.",
    translation:
      "Tiada sesembahan yang berhak disembah selain Engkau, Maha Suci Engkau, sesungguhnya aku termasuk orang-orang yang zalim.",
    reference: "QS. Al-Anbiya: 87; HR. Tirmidzi no. 3505",
    notes: "Tidaklah seorang muslim berdoa dengannya dalam suatu urusan kecuali Allah akan mengabulkannya.",
    repeatCount: 1,
    tags: ["nabi yunus", "kesulitan", "gelisah", "sedih"],
    sortOrder: 2,
  },
  {
    id: "sit-3",
    collectionSlug: "ketenangan-hati",
    slug: "doa-dimudahkan-urusan",
    title: "Doa Dimudahkan Urusan & Kelapangan Dada",
    arabic:
      "رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي، يَفْقَهُوا قَوْلِي",
    transliteration:
      "Rabbisyraḥ lī ṣadrī, wa yassir lī amrī, waḥlul 'uqdatam mil-lisānī, yafqahū qaulī.",
    translation:
      "Ya Rabb-ku, lapangkanlah dadaku, mudahkanlah untukku urusanku, dan lepaskanlah kekakuan dari lidahku agar mereka mengerti perkataanku.",
    reference: "QS. Thaha: 25–28",
    repeatCount: 1,
    tags: ["dimudahkan", "urusan", "ujian", "presentasi", "kesulitan"],
    sortOrder: 3,
  },
  {
    id: "sit-4",
    collectionSlug: "ketenangan-hati",
    slug: "doa-terbebas-utang",
    title: "Doa Terbebas dari Lilitan Utang",
    arabic:
      "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
    transliteration:
      "Allāhummakfinī biḥalālika 'an ḥarāmik, wa agninī bifaḍlika 'amman siwāk.",
    translation:
      "Ya Allah, cukupkanlah aku dengan rezeki-Mu yang halal dari yang Engkau haramkan, dan kayakanlah aku dengan karunia-Mu dari selain-Mu.",
    reference: "HR. Tirmidzi no. 3563 (hasan)",
    repeatCount: 1,
    tags: ["utang", "rezeki", "halal", "kesulitan"],
    sortOrder: 4,
  },

  // ==================== KESEHATAN ====================
  {
    id: "sit-5",
    collectionSlug: "kesehatan",
    slug: "doa-menjenguk-orang-sakit",
    title: "Doa Menjenguk Orang Sakit",
    arabic: "لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ",
    transliteration: "Lā ba'sa ṭahūrun in syā'allāh.",
    translation: "Tidak mengapa, semoga sakit ini menjadi penyuci (dari dosa), insya Allah.",
    reference: "HR. Bukhari no. 3616",
    notes: "Bisa juga membaca: As'alullāhal-'aẓīma rabbal-'arsyil-'aẓīmi an yasyfiyaka (7 kali).",
    repeatCount: 1,
    tags: ["sakit", "menjenguk", "kesehatan"],
    sortOrder: 1,
  },
  {
    id: "sit-6",
    collectionSlug: "kesehatan",
    slug: "doa-ruqyah-kesembuhan",
    title: "Doa Memohon Kesembuhan (Ruqyah Mandiri)",
    arabic:
      "اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا",
    transliteration:
      "Allāhumma rabban-nāsi ażhibil-ba's, isyfi antasy-syāfī, lā syifā'a illā syifā'uk, syifā'an lā yugādiru saqamā.",
    translation:
      "Ya Allah, Rabb manusia, hilangkanlah penyakit ini. Sembuhkanlah, karena Engkaulah Yang Maha Menyembuhkan. Tiada kesembuhan selain kesembuhan dari-Mu, kesembuhan yang tidak meninggalkan rasa sakit sedikit pun.",
    reference: "HR. Bukhari no. 5743, Muslim no. 2191",
    repeatCount: 1,
    tags: ["sakit", "sembuh", "ruqyah", "kesehatan"],
    sortOrder: 2,
  },
  {
    id: "sit-7",
    collectionSlug: "kesehatan",
    slug: "doa-sakit-bagian-tubuh",
    title: "Doa Saat Merasakan Sakit di Bagian Tubuh Tertentu",
    arabic:
      "بِسْمِ اللَّهِ (٣×) — أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ",
    transliteration:
      "Bismillāh (3x) — A'ūżu billāhi wa qudratihī min syarri mā ajidu wa uḥāżir.",
    translation:
      "Dengan nama Allah (3x). Aku berlindung kepada Allah dan kekuasaan-Nya dari keburukan apa yang aku rasakan dan aku khawatirkan.",
    reference: "HR. Muslim no. 2202",
    notes: "Letakkan tangan kanan pada bagian tubuh yang sakit, baca Bismillah 3x, lalu baca doa ini 7 kali.",
    repeatCount: 7,
    tags: ["sakit", "nyeri", "tubuh", "ruqyah"],
    sortOrder: 3,
  },

  // ==================== KEBAIKAN UMUM & KELUARGA ====================
  {
    id: "sit-8",
    collectionSlug: "kebaikan-keluarga",
    slug: "doa-kedua-orang-tua",
    title: "Doa untuk Kedua Orang Tua",
    arabic: "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    transliteration:
      "Rabbigfir lī wa liwālidayya warḥamhumā kamā rabbayānī ṣagīrā.",
    translation:
      "Ya Rabb-ku, ampunilah aku dan kedua orang tuaku, serta sayangilah mereka berdua sebagaimana mereka telah mendidikku di waktu kecil.",
    reference: "QS. Al-Isra: 24 & QS. Nuh: 28",
    repeatCount: 1,
    tags: ["orang tua", "ibu", "ayah", "keluarga"],
    sortOrder: 1,
  },
  {
    id: "sit-9",
    collectionSlug: "kebaikan-keluarga",
    slug: "doa-sapu-jagat",
    title: "Doa Sapu Jagat (Kebaikan Dunia & Akhirat)",
    arabic:
      "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    transliteration:
      "Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā 'ażāban-nār.",
    translation:
      "Ya Rabb kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari siksa api neraka.",
    reference: "QS. Al-Baqarah: 201; HR. Bukhari no. 6389",
    repeatCount: 1,
    tags: ["sapu jagat", "kebaikan", "dunia", "akhirat"],
    sortOrder: 2,
  },
  {
    id: "sit-10",
    collectionSlug: "kebaikan-keluarga",
    slug: "doa-ilmu-rezeki-halal",
    title: "Doa Memohon Ilmu Bermanfaat & Rezeki Halal",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    transliteration:
      "Allāhumma innī as'aluka 'ilman nāfi'ā, wa rizqan ṭayyibā, wa 'amalan mutaqabbalā.",
    translation:
      "Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang baik (halal), dan amal yang diterima.",
    reference: "HR. Ibnu Majah no. 925",
    repeatCount: 1,
    tags: ["ilmu", "rezeki", "halal", "amal"],
    sortOrder: 3,
  },
  {
    id: "sit-11",
    collectionSlug: "kebaikan-keluarga",
    slug: "doa-ketetapan-hati",
    title: "Doa Ketetapan Hati (Ya Muqallibal Qulub)",
    arabic: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَىٰ دِينِكَ",
    transliteration: "Yā muqallibal-qulūbi ṡabbit qalbī 'alā dīnik.",
    translation:
      "Wahai Dzat yang membolak-balikkan hati, teguhkanlah hatiku di atas agama-Mu.",
    reference: "HR. Tirmidzi no. 2140 (shahih)",
    notes: "Doa yang paling sering dibaca oleh Rasulullah shallallahu 'alaihi wa sallam.",
    repeatCount: 1,
    tags: ["istiqamah", "hati", "iman"],
    sortOrder: 4,
  },

  // ==================== CUACA & LINGKUNGAN ====================
  {
    id: "sit-12",
    collectionSlug: "cuaca-lingkungan",
    slug: "doa-turun-hujan",
    title: "Doa Saat Turun Hujan",
    arabic: "اللَّهُمَّ صَيِّبًا نَافِعًا",
    transliteration: "Allāhumma ṣayyiban nāfi'ā.",
    translation: "Ya Allah, turunkanlah hujan yang bermanfaat.",
    reference: "HR. Bukhari no. 1032",
    repeatCount: 1,
    tags: ["hujan", "cuaca"],
    sortOrder: 1,
  },
  {
    id: "sit-13",
    collectionSlug: "cuaca-lingkungan",
    slug: "doa-hujan-terlalu-lebat",
    title: "Doa Saat Hujan Terlalu Lebat / Khawatir Banjir",
    arabic:
      "اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا، اللَّهُمَّ عَلَى الْآكَامِ وَالظِّرَابِ، وَبُطُونِ الْأَوْدِيَةِ، وَمَنَابِتِ الشَّجَرِ",
    transliteration:
      "Allāhumma ḥawālainā wa lā 'alainā, Allāhumma 'alal-ākāmi waẓ-ẓirābi wa buṭūnil-audiyati wa manābitisy-syajar.",
    translation:
      "Ya Allah, turunkanlah hujan di sekitar kami, bukan yang membahayakan kami. Ya Allah, turunkanlah di dataran tinggi, bukit-bukit, lembah-lembah, dan tempat tumbuhnya pepohonan.",
    reference: "HR. Bukhari no. 1014, Muslim no. 897",
    repeatCount: 1,
    tags: ["hujan", "banjir", "cuaca"],
    sortOrder: 2,
  },
  {
    id: "sit-14",
    collectionSlug: "cuaca-lingkungan",
    slug: "doa-angin-kencang",
    title: "Doa Saat Angin Kencang",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّهَا",
    transliteration: "Allāhumma innī as'aluka khairahā, wa a'ūżu bika min syarrihā.",
    translation:
      "Ya Allah, sesungguhnya aku memohon kepada-Mu kebaikan angin ini dan aku berlindung kepada-Mu dari keburukannya.",
    reference: "HR. Abu Dawud no. 5097, Ibnu Majah no. 3727",
    repeatCount: 1,
    tags: ["angin", "badai", "cuaca"],
    sortOrder: 3,
  },
  {
    id: "sit-15",
    collectionSlug: "cuaca-lingkungan",
    slug: "doa-mendengar-petir",
    title: "Doa Saat Mendengar Petir",
    arabic:
      "سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ",
    transliteration:
      "Subḥānallażī yusabbiḥur-ra'du biḥamdihī wal-malā'ikatu min khīfatih.",
    translation:
      "Maha Suci Allah yang petir bertasbih dengan memuji-Nya dan para malaikat pun bertasbih karena takut kepada-Nya.",
    reference: "Al-Muwaththa' Imam Malik no. 3641 (mauquf shahih dari Abdullah bin Zubair)",
    repeatCount: 1,
    tags: ["petir", "guntur", "hujan", "cuaca"],
    sortOrder: 4,
  },
  {
    id: "sit-16",
    collectionSlug: "cuaca-lingkungan",
    slug: "doa-singgah-tempat-baru",
    title: "Doa Saat Singgah di Tempat Baru",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration: "A'ūżu bikalimātillāhit-tāmmāti min syarri mā khalaq.",
    translation:
      "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari keburukan apa yang Dia ciptakan.",
    reference: "HR. Muslim no. 2708",
    notes: "Tidak ada sesuatu pun yang dapat membahayakannya hingga ia meninggalkan tempat tersebut.",
    repeatCount: 1,
    tags: ["tempat baru", "hotel", "singgah", "safar"],
    sortOrder: 5,
  },

  // ==================== MUSIBAH & TAKZIAH ====================
  {
    id: "sit-17",
    collectionSlug: "musibah-takziah",
    slug: "doa-tertimpa-musibah",
    title: "Doa Saat Tertimpa Musibah",
    arabic:
      "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
    transliteration:
      "Innā lillāhi wa innā ilaihi rāji'ūn. Allāhumma'jurnī fī muṣībatī wa akhlif lī khairam minhā.",
    translation:
      "Sesungguhnya kami milik Allah dan kepada-Nya kami akan kembali. Ya Allah, berilah aku pahala atas musibahku ini dan gantilah untukku dengan sesuatu yang lebih baik darinya.",
    reference: "HR. Muslim no. 918",
    repeatCount: 1,
    tags: ["musibah", "duka", "ujian"],
    sortOrder: 1,
  },
  {
    id: "sit-18",
    collectionSlug: "musibah-takziah",
    slug: "doa-takziah",
    title: "Doa Takziah (Menghibur Keluarga yang Berduka)",
    arabic:
      "إِنَّ لِلَّهِ مَا أَخَذَ وَلَهُ مَا أَعْطَىٰ، وَكُلُّ شَيْءٍ عِنْدَهُ بِأَجَلٍ مُسَمًّى، فَلْتَصْبِرْ وَلْتَحْتَسِبْ",
    transliteration:
      "Inna lillāhi mā akhaża wa lahū mā a'ṭā, wa kullu syai'in 'indahū bi'ajalim musammā, faltaṣbir waltaḥtasib.",
    translation:
      "Sesungguhnya milik Allah apa yang Dia ambil dan milik-Nya pula apa yang Dia berikan. Segala sesuatu di sisi-Nya memiliki batas waktu yang ditentukan. Maka bersabarlah dan berharaplah pahala dari Allah.",
    reference: "HR. Bukhari no. 1284, Muslim no. 923",
    repeatCount: 1,
    tags: ["takziah", "meninggal", "musibah", "duka"],
    sortOrder: 2,
  },
];
