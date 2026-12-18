import type { PrayerCollection, PrayerItem } from "@/types/prayer";

export const AKTIVITAS_COLLECTIONS: PrayerCollection[] = [
  {
    id: "col-tidur-kamar-mandi",
    category: "aktivitas",
    slug: "tidur-kamar-mandi",
    title: "Tidur & Kamar Mandi",
    description: "Doa bangun tidur, sebelum tidur, serta masuk dan keluar kamar mandi.",
    hijriMonth: null,
    sortOrder: 1,
  },
  {
    id: "col-wudhu-masjid-adzan",
    category: "aktivitas",
    slug: "wudhu-masjid-adzan",
    title: "Wudhu, Masjid & Adzan",
    description: "Doa sebelum dan sesudah wudhu, masuk dan keluar masjid, serta doa setelah adzan.",
    hijriMonth: null,
    sortOrder: 2,
  },
  {
    id: "col-makan-pakaian",
    category: "aktivitas",
    slug: "makan-pakaian",
    title: "Makan, Pakaian & Bercermin",
    description: "Doa sebelum & sesudah makan (termasuk saat lupa basmalah), berpakaian, dan bercermin.",
    hijriMonth: null,
    sortOrder: 3,
  },
  {
    id: "col-rumah-perjalanan",
    category: "aktivitas",
    slug: "rumah-perjalanan",
    title: "Rumah, Kendaraan & Safar",
    description: "Doa keluar & masuk rumah, naik kendaraan, dan doa safar (bepergian jauh).",
    hijriMonth: null,
    sortOrder: 4,
  },
];

export const AKTIVITAS_PRAYERS: PrayerItem[] = [
  // ==================== TIDUR & KAMAR MANDI ====================
  {
    id: "akt-1",
    collectionSlug: "tidur-kamar-mandi",
    slug: "doa-bangun-tidur",
    title: "Doa Bangun Tidur",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    transliteration:
      "Alḥamdulillāhillażī aḥyānā ba'da mā amātanā wa ilaihin-nusyūr.",
    translation:
      "Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan (menidurkan) kami, dan kepada-Nya kami dibangkitkan.",
    reference: "HR. Bukhari no. 6312",
    repeatCount: 1,
    tags: ["bangun tidur", "pagi", "aktivitas"],
    sortOrder: 1,
  },
  {
    id: "akt-2",
    collectionSlug: "tidur-kamar-mandi",
    slug: "doa-sebelum-tidur",
    title: "Doa Sebelum Tidur",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismikallāhumma amūtu wa aḥyā.",
    translation: "Dengan nama-Mu ya Allah, aku mati dan aku hidup.",
    reference: "HR. Bukhari no. 6324",
    repeatCount: 1,
    tags: ["tidur", "malam", "aktivitas"],
    sortOrder: 2,
  },
  {
    id: "akt-3",
    collectionSlug: "tidur-kamar-mandi",
    slug: "doa-masuk-kamar-mandi",
    title: "Doa Masuk Kamar Mandi",
    arabic: "بِسْمِ اللَّهِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
    transliteration: "Bismillāh, Allāhumma innī a'ūżu bika minal-khubuṡi wal-khabā'iṡ.",
    translation:
      "Dengan nama Allah. Ya Allah, sesungguhnya aku berlindung kepada-Mu dari godaan setan laki-laki dan setan perempuan.",
    reference: "HR. Bukhari no. 142, Muslim no. 375",
    notes: "Dahulukan kaki kiri saat masuk kamar mandi.",
    repeatCount: 1,
    tags: ["kamar mandi", "wc", "toilet"],
    sortOrder: 3,
  },
  {
    id: "akt-4",
    collectionSlug: "tidur-kamar-mandi",
    slug: "doa-keluar-kamar-mandi",
    title: "Doa Keluar Kamar Mandi",
    arabic: "غُفْرَانَكَ",
    transliteration: "Gufrānak.",
    translation: "Aku memohon ampunan-Mu (ya Allah).",
    reference: "HR. Abu Dawud no. 30, Tirmidzi no. 7",
    notes: "Dahulukan kaki kanan saat keluar kamar mandi.",
    repeatCount: 1,
    tags: ["kamar mandi", "wc", "toilet"],
    sortOrder: 4,
  },

  // ==================== WUDHU, MASJID & ADZAN ====================
  {
    id: "akt-5",
    collectionSlug: "wudhu-masjid-adzan",
    slug: "doa-sebelum-wudhu",
    title: "Bacaan Sebelum Wudhu",
    arabic: "بِسْمِ اللَّهِ",
    transliteration: "Bismillāh.",
    translation: "Dengan menyebut nama Allah.",
    reference: "HR. Abu Dawud no. 101, Ibnu Majah no. 397",
    repeatCount: 1,
    tags: ["wudhu", "bersuci"],
    sortOrder: 1,
  },
  {
    id: "akt-6",
    collectionSlug: "wudhu-masjid-adzan",
    slug: "doa-sesudah-wudhu",
    title: "Doa Sesudah Wudhu",
    arabic:
      "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ",
    transliteration:
      "Asyhadu allā ilāha illallāhu waḥdahū lā syarīka lah, wa asyhadu anna Muḥammadan 'abduhū wa rasūluh. Allāhummaj'alnī minat-tawwābīna waj'alnī minal-mutaṭahhirīn.",
    translation:
      "Aku bersaksi bahwa tiada sesembahan yang berhak disembah selain Allah semata, tiada sekutu bagi-Nya, dan aku bersaksi bahwa Muhammad adalah hamba dan utusan-Nya. Ya Allah, jadikanlah aku termasuk orang-orang yang bertaubat dan jadikanlah aku termasuk orang-orang yang menyucikan diri.",
    reference: "HR. Muslim no. 234 & Tirmidzi no. 55",
    repeatCount: 1,
    tags: ["wudhu", "bersuci"],
    sortOrder: 2,
  },
  {
    id: "akt-7",
    collectionSlug: "wudhu-masjid-adzan",
    slug: "doa-masuk-masjid",
    title: "Doa Masuk Masjid",
    arabic:
      "بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَىٰ رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    transliteration:
      "Bismillāhi waṣ-ṣalātu was-salāmu 'alā rasūlillāh, Allāhummaftaḥ lī abwāba raḥmatik.",
    translation:
      "Dengan nama Allah, semoga shalawat dan salam tercurah kepada Rasulullah. Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.",
    reference: "HR. Muslim no. 713, Abu Dawud no. 465",
    notes: "Dahulukan kaki kanan ketika melangkah masuk masjid.",
    repeatCount: 1,
    tags: ["masjid", "sholat"],
    sortOrder: 3,
  },
  {
    id: "akt-8",
    collectionSlug: "wudhu-masjid-adzan",
    slug: "doa-keluar-masjid",
    title: "Doa Keluar Masjid",
    arabic:
      "بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَىٰ رَسُولِ اللَّهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    transliteration:
      "Bismillāhi waṣ-ṣalātu was-salāmu 'alā rasūlillāh, Allāhumma innī as'aluka min faḍlik.",
    translation:
      "Dengan nama Allah, semoga shalawat dan salam tercurah kepada Rasulullah. Ya Allah, sesungguhnya aku memohon kepada-Mu sebagian dari karunia-Mu.",
    reference: "HR. Muslim no. 713, Ibnu Majah no. 773",
    notes: "Dahulukan kaki kiri ketika keluar masjid.",
    repeatCount: 1,
    tags: ["masjid", "sholat"],
    sortOrder: 4,
  },
  {
    id: "akt-9",
    collectionSlug: "wudhu-masjid-adzan",
    slug: "doa-setelah-adzan",
    title: "Doa Setelah Adzan",
    arabic:
      "اللَّهُمَّ رَبَّ هَٰذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ",
    transliteration:
      "Allāhumma rabba hāżihid-da'watit-tāmmah, waṣ-ṣalātil-qā'imah, āti Muḥammadanil-wasīlata wal-faḍīlah, wab'aṡhu maqāmam maḥmūdanillażī wa'adtah.",
    translation:
      "Ya Allah, Rabb pemilik seruan yang sempurna ini dan shalat yang akan didirikan, berikanlah kepada Nabi Muhammad wasilah dan keutamaan, serta bangkitkanlah beliau pada kedudukan yang terpuji yang telah Engkau janjikan kepadanya.",
    reference: "HR. Bukhari no. 614",
    notes: "Disunnahkan menjawab adzan terlebih dahulu, bershalawat kepada Nabi, lalu membaca doa ini.",
    repeatCount: 1,
    tags: ["adzan", "sholat", "syafaat"],
    sortOrder: 5,
  },

  // ==================== MAKAN, PAKAIAN & BERCERMIN ====================
  {
    id: "akt-10",
    collectionSlug: "makan-pakaian",
    slug: "doa-sebelum-makan",
    title: "Doa Sebelum Makan",
    arabic: "بِسْمِ اللَّهِ",
    transliteration: "Bismillāh.",
    translation: "Dengan menyebut nama Allah.",
    reference: "HR. Bukhari no. 5376, Muslim no. 2022",
    repeatCount: 1,
    tags: ["makan", "minum"],
    sortOrder: 1,
  },
  {
    id: "akt-11",
    collectionSlug: "makan-pakaian",
    slug: "doa-lupa-basmalah-makan",
    title: "Doa Saat Lupa Membaca Basmalah Sebelum Makan",
    arabic: "بِسْمِ اللَّهِ فِي أَوَّلِهِ وَآخِرِهِ",
    transliteration: "Bismillāhi fī awwalihī wa ākhirih.",
    translation: "Dengan menyebut nama Allah pada awalnya dan akhirnya.",
    reference: "HR. Abu Dawud no. 3767, Tirmidzi no. 1858",
    notes: "Dibaca ketika baru teringat di tengah-tengah makan.",
    repeatCount: 1,
    tags: ["makan", "lupa basmalah"],
    sortOrder: 2,
  },
  {
    id: "akt-12",
    collectionSlug: "makan-pakaian",
    slug: "doa-sesudah-makan",
    title: "Doa Sesudah Makan",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    transliteration:
      "Alḥamdulillāhillażī aṭ'amanī hāżā wa razaqanīhi min gairi ḥaulin minnī wa lā quwwah.",
    translation:
      "Segala puji bagi Allah yang telah memberiku makanan ini dan merezekikannya kepadaku tanpa daya dan kekuatan dariku.",
    reference: "HR. Abu Dawud no. 4023, Tirmidzi no. 3458",
    repeatCount: 1,
    tags: ["makan", "syukur"],
    sortOrder: 3,
  },
  {
    id: "akt-13",
    collectionSlug: "makan-pakaian",
    slug: "doa-memakai-pakaian",
    title: "Doa Memakai Pakaian",
    arabic:
      "الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَٰذَا الثَّوْبَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    transliteration:
      "Alḥamdulillāhillażī kasānī hāżaṡ-ṡauba wa razaqanīhi min gairi ḥaulin minnī wa lā quwwah.",
    translation:
      "Segala puji bagi Allah yang telah memakaikan kepadaku pakaian ini dan merezekikannya kepadaku tanpa daya dan kekuatan dariku.",
    reference: "HR. Abu Dawud no. 4023, Tirmidzi no. 3458",
    repeatCount: 1,
    tags: ["pakaian", "baju"],
    sortOrder: 4,
  },
  {
    id: "akt-14",
    collectionSlug: "makan-pakaian",
    slug: "doa-melepas-pakaian",
    title: "Bacaan Saat Melepas Pakaian",
    arabic: "بِسْمِ اللَّهِ",
    transliteration: "Bismillāh.",
    translation: "Dengan menyebut nama Allah.",
    reference: "HR. Tirmidzi no. 606",
    notes: "Menjadi penghalang antara pandangan jin dan aurat anak Adam.",
    repeatCount: 1,
    tags: ["pakaian", "baju", "aurat"],
    sortOrder: 5,
  },
  {
    id: "akt-15",
    collectionSlug: "makan-pakaian",
    slug: "doa-bercermin",
    title: "Doa Bercermin / Memohon Akhlak Mulia",
    arabic: "اللَّهُمَّ كَمَا حَسَّنْتَ خَلْقِي فَحَسِّنْ خُلُقِي",
    transliteration: "Allāhumma kamā ḥassanta khalqī faḥassin khuluqī.",
    translation:
      "Ya Allah, sebagaimana Engkau telah memperindah penciptaanku (fisikku), maka perindahlah pula akhlakku.",
    reference: "HR. Ahmad no. 24392 (shahih menurut Al-Albani)",
    repeatCount: 1,
    tags: ["bercermin", "akhlak"],
    sortOrder: 6,
  },

  // ==================== RUMAH, KENDARAAN & SAFAR ====================
  {
    id: "akt-16",
    collectionSlug: "rumah-perjalanan",
    slug: "doa-keluar-rumah",
    title: "Doa Keluar Rumah",
    arabic:
      "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration:
      "Bismillāh, tawakkaltu 'alallāh, wa lā ḥaula wa lā quwwata illā billāh.",
    translation:
      "Dengan nama Allah, aku bertawakkal kepada Allah, dan tiada daya serta kekuatan melainkan dengan pertolongan Allah.",
    reference: "HR. Abu Dawud no. 5095, Tirmidzi no. 3426",
    notes: "Dikatakan kepadanya: engkau telah diberi petunjuk, dicukupi, dan dijaga, sehingga setan pun menjauh.",
    repeatCount: 1,
    tags: ["rumah", "keluar rumah", "tawakkal"],
    sortOrder: 1,
  },
  {
    id: "akt-17",
    collectionSlug: "rumah-perjalanan",
    slug: "doa-masuk-rumah",
    title: "Doa Masuk Rumah",
    arabic:
      "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَىٰ رَبِّنَا تَوَكَّلْنَا",
    transliteration:
      "Bismillāhi walajnā, wa bismillāhi kharajnā, wa 'alā rabbinā tawakkalnā.",
    translation:
      "Dengan nama Allah kami masuk, dengan nama Allah kami keluar, dan kepada Rabb kami, kami bertawakkal.",
    reference: "HR. Abu Dawud no. 5096; lalu ucapkan salam kepada penghuni rumah",
    repeatCount: 1,
    tags: ["rumah", "masuk rumah"],
    sortOrder: 2,
  },
  {
    id: "akt-18",
    collectionSlug: "rumah-perjalanan",
    slug: "doa-naik-kendaraan",
    title: "Doa Naik Kendaraan",
    arabic:
      "بِسْمِ اللَّهِ، الْحَمْدُ لِلَّهِ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ",
    transliteration:
      "Bismillāh, alḥamdulillāh, subḥānallażī sakhkhara lanā hāżā wa mā kunnā lahū muqrinīn, wa innā ilā rabbinā lamunqalibūn.",
    translation:
      "Dengan nama Allah, segala puji bagi Allah. Maha Suci Dzat yang telah menundukkan kendaraan ini bagi kami, padahal kami sebelumnya tidak mampu menguasainya, dan sesungguhnya kepada Rabb kami, kami akan kembali.",
    reference: "QS. Az-Zukhruf: 13–14; HR. Abu Dawud no. 2602, Tirmidzi no. 3446",
    repeatCount: 1,
    tags: ["kendaraan", "perjalanan", "mobil", "motor"],
    sortOrder: 3,
  },
  {
    id: "akt-19",
    collectionSlug: "rumah-perjalanan",
    slug: "doa-safar",
    title: "Doa Safar (Bepergian Jauh)",
    arabic:
      "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَٰذَا الْبِرَّ وَالتَّقْوَىٰ، وَمِنَ الْعَمَلِ مَا تَرْضَىٰ، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَٰذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ",
    transliteration:
      "Allāhu akbar (3x). Subḥānallażī sakhkhara lanā hāżā wa mā kunnā lahū muqrinīn, wa innā ilā rabbinā lamunqalibūn. Allāhumma innā nas'aluka fī safarinā hāżal-birra wat-taqwā, wa minal-'amali mā tarḍā. Allāhumma hawwin 'alainā safaranā hāżā waṭwi 'annā bu'dah. Allāhumma antaṣ-ṣāḥibu fis-safar, wal-khalīfatu fil-ahl. Allāhumma innī a'ūżu bika min wa'ṡā'is-safar, wa ka'ābatil-manẓar, wa sū'il-munqalabi fil-māli wal-ahl.",
    translation:
      "Allah Maha Besar (3x). Maha Suci Dzat yang menundukkan kendaraan ini bagi kami padahal kami tidak mampu menguasainya, dan kepada Rabb kami akan kembali. Ya Allah, kami memohon kebaikan dan ketakwaan dalam perjalanan ini serta amal yang Engkau ridhai. Ya Allah, mudahkanlah perjalanan ini dan dekatkanlah jaraknya. Ya Allah, Engkaulah teman dalam safar dan penjaga bagi keluarga yang ditinggalkan. Ya Allah, aku berlindung kepada-Mu dari kesulitan safar, pemandangan yang menyedihkan, dan keburukan saat kembali pada harta dan keluarga.",
    reference: "HR. Muslim no. 1342",
    repeatCount: 1,
    tags: ["safar", "perjalanan", "mudik", "traveling"],
    sortOrder: 4,
  },
];
