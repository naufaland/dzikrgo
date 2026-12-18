import type { PrayerCollection, PrayerItem } from "@/types/prayer";

export const IBADAH_MOMEN_COLLECTIONS: PrayerCollection[] = [
  {
    id: "col-bulan-rajab",
    category: "ibadah_momen",
    slug: "bulan-rajab",
    title: "Doa Bulan Rajab",
    description:
      "Kumpulan doa keberkahan, istighfar, dan amalan dzikir menyambut bulan haram Rajab menuju Ramadan.",
    hijriMonth: 7,
    sortOrder: 1,
  },
  {
    id: "col-shalat-sunnah",
    category: "ibadah_momen",
    slug: "shalat-sunnah",
    title: "Doa Shalat Sunnah",
    description:
      "Doa Shalat Istikharah, Qunut Witir/Subuh, doa setelah Shalat Dhuha, dan doa Shalat Tahajud.",
    hijriMonth: null,
    sortOrder: 2,
  },
  {
    id: "col-bulan-ramadan",
    category: "ibadah_momen",
    slug: "bulan-ramadan",
    title: "Doa Bulan Ramadan",
    description:
      "Niat puasa Ramadan, doa berbuka puasa sesuai sunnah, dan doa malam Lailatul Qadar.",
    hijriMonth: 9,
    sortOrder: 3,
  },
  {
    id: "col-hari-raya-awal-bulan",
    category: "ibadah_momen",
    slug: "hari-raya-awal-bulan",
    title: "Hari Raya, Arafah & Awal Bulan",
    description:
      "Lafadz takbiran Idul Fitri/Idul Adha, doa Hari Arafah (9 Dzulhijjah), dan doa melihat hilal awal bulan Hijriah.",
    hijriMonth: 12,
    sortOrder: 4,
  },
];

export const IBADAH_MOMEN_PRAYERS: PrayerItem[] = [
  // ==================== BULAN RAJAB (Bulan Hijriah ke-7) ====================
  {
    id: "momen-rajab-1",
    collectionSlug: "bulan-rajab",
    slug: "doa-masuk-bulan-rajab",
    title: "Doa Memasuki Bulan Rajab",
    arabic:
      "اللَّهُمَّ بَارِكْ لَنَا فِي رَجَبَ وَشَعْبَانَ وَبَلِّغْنَا رَمَضَانَ",
    transliteration:
      "Allāhumma bārik lanā fī Rajaba wa Sya'bāna wa ballignā Ramaḍān.",
    translation:
      "Ya Allah, berkahilah kami di bulan Rajab dan Sya'ban, serta sampaikanlah umur kami hingga bulan Ramadan.",
    reference: "HR. Ahmad no. 2346, Al-Bazzar, Ath-Thabrani",
    notes:
      "Populer dibaca kaum muslimin saat memasuki bulan Rajab sebagai doa harapan dipertemukan dengan Ramadan. Sebagian ulama hadits menilai sanadnya dha'if, namun maknanya baik dan boleh dipanjatkan sebagai doa umum tanpa meyakininya sebagai sunnah khusus yang pasti.",
    repeatCount: 1,
    tags: ["rajab", "syaban", "ramadan", "bulanan", "hijriah"],
    sortOrder: 1,
  },
  {
    id: "momen-rajab-2",
    collectionSlug: "bulan-rajab",
    slug: "rajab-doa-awal-bulan-hilal",
    title: "Doa Awal Bulan Hijriah (Melihat Hilal Rajab)",
    arabic:
      "اللَّهُ أَكْبَرُ، اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، وَالتَّوْفِيقِ لِمَا تُحِبُّ رَبَّنَا وَتَرْضَىٰ، رَبُّنَا وَرَبُّكَ اللَّهُ",
    transliteration:
      "Allāhu akbar, Allāhumma ahillahū 'alainā bil-amni wal-īmān, was-salāmati wal-islām, wat-taufīqi limā tuḥibbu rabbanā wa tarḍā, rabbunā wa rabbukallāh.",
    translation:
      "Allah Maha Besar. Ya Allah, tampakkanlah bulan sabit ini kepada kami dengan keamanan dan keimanan, keselamatan dan Islam, serta taufik kepada apa yang Engkau cintai dan ridhai wahai Rabb kami. Rabb kami dan Rabb-mu (wahai bulan) adalah Allah.",
    reference: "HR. Tirmidzi no. 3451, Ad-Darimi no. 1697 (hasan)",
    notes: "Sunnah dibaca di setiap awal bulan Hijriah, termasuk saat memasuki bulan Rajab.",
    repeatCount: 1,
    tags: ["rajab", "hilal", "awal bulan", "hijriah"],
    sortOrder: 2,
  },
  {
    id: "momen-rajab-3",
    collectionSlug: "bulan-rajab",
    slug: "rajab-istighfar-bulan-haram",
    title: "Istighfar & Taubat di Bulan Haram Rajab",
    arabic:
      "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الْغَفُورُ",
    transliteration:
      "Rabbigfir lī wa tub 'alayya innaka antat-tawwābul-gafūr.",
    translation:
      "Ya Rabb-ku, ampunilah aku dan terimalah taubatku. Sesungguhnya Engkau Maha Penerima taubat lagi Maha Pengampun.",
    reference: "HR. Abu Dawud no. 1516, Tirmidzi no. 3434 (shahih)",
    notes:
      "Rajab termasuk salah satu dari 4 bulan haram (asyhurul hurum) yang dimuliakan Allah (QS. At-Taubah: 36), sehingga sangat dianjurkan memperbanyak taubat, istighfar, dan menjaga diri dari maksiat.",
    repeatCount: 70,
    tags: ["rajab", "istighfar", "taubat", "bulan haram"],
    sortOrder: 3,
  },
  {
    id: "momen-rajab-4",
    collectionSlug: "bulan-rajab",
    slug: "rajab-doa-ibadah-persiapan-ramadan",
    title: "Doa Pertolongan dalam Dzikir, Syukur & Ibadah",
    arabic: "اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    transliteration:
      "Allāhumma a'innī 'alā żikrika wa syukrika wa ḥusni 'ibādatik.",
    translation:
      "Ya Allah, tolonglah aku untuk senantiasa mengingat-Mu, bersyukur kepada-Mu, dan memperbagus ibadah kepada-Mu.",
    reference: "HR. Abu Dawud no. 1522, An-Nasa'i no. 1303 (shahih)",
    notes: "Sangat baik dibaca rutin di bulan Rajab sebagai persiapan ruhani menyongsong Ramadan.",
    repeatCount: 1,
    tags: ["rajab", "ibadah", "syukur", "persiapan ramadan"],
    sortOrder: 4,
  },

  // ==================== SHALAT SUNNAH ====================
  {
    id: "momen-sunnah-1",
    collectionSlug: "shalat-sunnah",
    slug: "doa-istikharah",
    title: "Doa Shalat Istikharah",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَٰذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَٰذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ",
    transliteration:
      "Allāhumma innī astakhīruka bi'ilmika, wa astaqdiruka biqudratika, wa as'aluka min faḍlikal-'aẓīm, fa'innaka taqdiru wa lā aqdiru, wa ta'lamu wa lā a'lamu, wa anta 'allāmul-guyūb. Allāhumma in kunta ta'lamu anna hāżal-amra khairul lī fī dīnī wa ma'āsyī wa 'āqibati amrī faqdurhu lī wa yassirhu lī ṡumma bārik lī fīh, wa in kunta ta'lamu anna hāżal-amra syarrul lī fī dīnī wa ma'āsyī wa 'āqibati amrī faṣrifhu 'annī waṣrifnī 'anhu waqdur liyal-khaira ḥaiṡu kāna ṡumma arḍinī bih.",
    translation:
      "Ya Allah, sesungguhnya aku memohon pilihan yang tepat kepada-Mu dengan ilmu-Mu, memohon kemampuan dengan kekuasaan-Mu, dan memohon karunia-Mu yang agung. Sesungguhnya Engkau Maha Kuasa sedang aku tidak kuasa, Engkau Maha Mengetahui sedang aku tidak mengetahui, dan Engkau Maha Mengetahui perkara yang gaib. Ya Allah, jika Engkau mengetahui bahwa urusan ini baik bagiku dalam agamaku, kehidupanku, dan akhir urusanku, maka takdirkanlah ia bagiku, mudahkanlah, dan berkahilah aku di dalamnya. Dan jika Engkau mengetahui urusan ini buruk bagiku dalam agamaku, kehidupanku, dan akhir urusanku, maka palingkanlah ia dariku dan palingkanlah aku darinya, takdirkanlah kebaikan bagiku di mana pun berada, lalu jadikanlah aku ridha dengannya.",
    reference: "HR. Bukhari no. 1162",
    notes: "Sebutkan hajat atau perkara yang sedang dimintakan petunjuk ketika membaca bagian 'hadzal-amra'.",
    repeatCount: 1,
    tags: ["istikharah", "shalat sunnah", "pilihan", "petunjuk"],
    sortOrder: 1,
  },
  {
    id: "momen-sunnah-2",
    collectionSlug: "shalat-sunnah",
    slug: "doa-qunut-witir",
    title: "Doa Qunut (Witir / Subuh)",
    arabic:
      "اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَىٰ عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ",
    transliteration:
      "Allāhummahdinī fīman hadait, wa 'āfinī fīman 'āfait, wa tawallanī fīman tawallait, wa bārik lī fīmā a'ṭait, wa qinī syarra mā qaḍait, fa'innaka taqḍī wa lā yuqḍā 'alaik, wa innahū lā yażillu man wālait, wa lā ya'izzu man 'ādait, tabārakta rabbanā wa ta'ālait.",
    translation:
      "Ya Allah, berilah aku petunjuk sebagaimana orang yang Engkau beri petunjuk, berilah aku keselamatan sebagaimana orang yang Engkau beri keselamatan, lindungilah aku sebagaimana orang yang Engkau lindungi, berkahilah apa yang Engkau berikan kepadaku, dan lindungilah aku dari keburukan apa yang Engkau tetapkan. Sesungguhnya Engkau yang menetapkan dan tidak ada yang dapat menetapkan atas-Mu. Tidak akan hina orang yang Engkau lindungi dan tidak akan mulia orang yang Engkau musuhi. Maha Suci Engkau wahai Rabb kami dan Maha Tinggi.",
    reference: "HR. Abu Dawud no. 1425, Tirmidzi no. 464 (shahih)",
    repeatCount: 1,
    tags: ["qunut", "witir", "subuh", "shalat sunnah"],
    sortOrder: 2,
  },
  {
    id: "momen-sunnah-3",
    collectionSlug: "shalat-sunnah",
    slug: "doa-setelah-dhuha",
    title: "Doa Setelah Shalat Dhuha",
    arabic: "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",
    transliteration:
      "Rabbigfir lī wa tub 'alayya innaka antat-tawwābur-raḥīm.",
    translation:
      "Ya Rabb-ku, ampunilah aku dan terimalah taubatku. Sesungguhnya Engkau Maha Penerima taubat lagi Maha Penyayang.",
    reference: "HR. Bukhari dalam Al-Adab Al-Mufrad no. 619 (shahih)",
    notes: "Diriwayatkan Aisyah radhiyallahu 'anha bahwa Rasulullah membaca istighfar ini hingga 100 kali setelah shalat Dhuha.",
    repeatCount: 100,
    tags: ["dhuha", "shalat sunnah", "istighfar", "rezeki"],
    sortOrder: 3,
  },
  {
    id: "momen-sunnah-4",
    collectionSlug: "shalat-sunnah",
    slug: "doa-shalat-tahajud",
    title: "Doa Shalat Tahajud (Qiyamul Lail)",
    arabic:
      "اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ الْحَقُّ وَوَعْدُكَ الْحَقُّ وَلِقَاؤُكَ حَقٌّ، اللَّهُمَّ لَكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَإِلَيْكَ أَنَبْتُ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، أَنْتَ إِلَٰهِي لَا إِلَٰهَ إِلَّا أَنْتَ",
    transliteration:
      "Allāhumma lakal-ḥamdu anta qayyimus-samāwāti wal-arḍi wa man fīhinn, wa lakal-ḥamdu anta nūrus-samāwāti wal-arḍi wa man fīhinn, wa lakal-ḥamdu antal-ḥaqqu wa wa'dukal-ḥaqqu wa liqā'uka ḥaqq. Allāhumma laka aslamtu, wa bika āmantu, wa 'alaika tawakkaltu, wa ilaika anabtu, fagfir lī mā qaddamtu wa mā akhkhartu, wa mā asrartu wa mā a'lantu, anta ilāhī lā ilāha illā anta.",
    translation:
      "Ya Allah, bagi-Mu segala puji, Engkau penegak langit dan bumi beserta seluruh isinya. Bagi-Mu segala puji, Engkau cahaya langit dan bumi beserta seluruh isinya. Bagi-Mu segala puji, Engkau Maha Benar, janji-Mu benar, dan pertemuan dengan-Mu benar. Ya Allah, kepada-Mu aku berserah diri, kepada-Mu aku beriman, kepada-Mu aku bertawakkal, dan kepada-Mu aku kembali. Maka ampunilah dosaku yang telah lalu maupun yang akan datang, yang aku sembunyikan maupun yang aku tampakkan. Engkaulah sesembahanku, tiada sesembahan selain Engkau.",
    reference: "HR. Bukhari no. 1120, Muslim no. 769 (ringkas)",
    repeatCount: 1,
    tags: ["tahajud", "malam", "shalat sunnah", "qiyamul lail"],
    sortOrder: 4,
  },

  // ==================== BULAN RAMADAN (Bulan Hijriah ke-9) ====================
  {
    id: "momen-ramadan-1",
    collectionSlug: "bulan-ramadan",
    slug: "niat-puasa-ramadan",
    title: "Niat Puasa Ramadan",
    arabic:
      "نَوَيْتُ صَوْمَ غَدٍ عَنْ أَدَاءِ فَرْضِ شَهْرِ رَمَضَانَ هَٰذِهِ السَّنَةِ لِلَّهِ تَعَالَىٰ",
    transliteration:
      "Nawaitu ṣauma gadin 'an adā'i farḍi syahri Ramaḍāna hāżihis-sanati lillāhi ta'ālā.",
    translation:
      "Aku berniat berpuasa esok hari untuk menunaikan kewajiban bulan Ramadan tahun ini karena Allah Ta'ala.",
    reference: "Mazhab Syafi'i (niat tempatnya di dalam hati pada malam hari sebelum fajar)",
    repeatCount: 1,
    tags: ["ramadan", "puasa", "niat", "bulanan"],
    sortOrder: 1,
  },
  {
    id: "momen-ramadan-2",
    collectionSlug: "bulan-ramadan",
    slug: "doa-berbuka-puasa",
    title: "Doa Berbuka Puasa",
    arabic:
      "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ",
    transliteration:
      "Żahabaẓ-ẓama'u wabtallatil-'urūq, wa ṡabatal-ajru in syā'allāh.",
    translation:
      "Telah hilang rasa dahaga, telah basah urat-urat (tenggorokan), dan telah tetap pahala, insya Allah.",
    reference: "HR. Abu Dawud no. 2357 (hasan)",
    notes: "Dibaca saat mulai membatalkan puasa (setelah meneguk air/makan kurma).",
    repeatCount: 1,
    tags: ["ramadan", "buka puasa", "iftar"],
    sortOrder: 2,
  },
  {
    id: "momen-ramadan-3",
    collectionSlug: "bulan-ramadan",
    slug: "doa-lailatul-qadar",
    title: "Doa Malam Lailatul Qadar",
    arabic:
      "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
    transliteration: "Allāhumma innaka 'afuwwun tuḥibbul-'afwa fa'fu 'annī.",
    translation:
      "Ya Allah, sesungguhnya Engkau Maha Pemaaf dan mencintai pemaafan, maka maafkanlah aku.",
    reference: "HR. Tirmidzi no. 3513, Ibnu Majah no. 3850 (shahih)",
    notes: "Diperbanyak pada 10 malam terakhir bulan Ramadan, terutama malam-malam ganjil.",
    repeatCount: 1,
    tags: ["ramadan", "lailatul qadar", "10 malam terakhir", "ampunan"],
    sortOrder: 3,
  },

  // ==================== HARI RAYA, ARAFAH & AWAL BULAN ====================
  {
    id: "momen-raya-1",
    collectionSlug: "hari-raya-awal-bulan",
    slug: "lafadz-takbiran",
    title: "Lafadz Takbiran Idul Fitri & Idul Adha",
    arabic:
      "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، وَلِلَّهِ الْحَمْدُ",
    transliteration:
      "Allāhu akbar, Allāhu akbar, lā ilāha illallāh, wallāhu akbar, Allāhu akbar, wa lillāhil-ḥamd.",
    translation:
      "Allah Maha Besar, Allah Maha Besar, tiada sesembahan yang berhak disembah selain Allah. Allah Maha Besar, Allah Maha Besar, dan segala puji hanya bagi Allah.",
    reference: "Riwayat Ibnu Mas'ud radhiyallahu 'anhu (Mushannaf Ibnu Abi Syaibah, shahih)",
    repeatCount: 3,
    tags: ["takbiran", "idul fitri", "idul adha", "hari raya"],
    sortOrder: 1,
  },
  {
    id: "momen-raya-2",
    collectionSlug: "hari-raya-awal-bulan",
    slug: "doa-hari-arafah",
    title: "Dzikir & Doa Terbaik Hari Arafah (9 Dzulhijjah)",
    arabic:
      "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa 'alā kulli syai'in qadīr.",
    translation:
      "Tiada sesembahan yang berhak disembah selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan segala pujian, dan Dia Maha Kuasa atas segala sesuatu.",
    reference: "HR. Tirmidzi no. 3585 (hasan)",
    notes: "Rasulullah bersabda bahwa sebaik-baik doa adalah doa pada hari Arafah, dan sebaik-baik ucapan para nabi adalah kalimat tauhid ini.",
    repeatCount: 1,
    tags: ["arafah", "dzulhijjah", "haji", "idul adha"],
    sortOrder: 2,
  },
  {
    id: "momen-raya-3",
    collectionSlug: "hari-raya-awal-bulan",
    slug: "doa-melihat-hilal",
    title: "Doa Melihat Hilal di Awal Bulan Hijriah",
    arabic:
      "اللَّهُ أَكْبَرُ، اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، وَالتَّوْفِيقِ لِمَا تُحِبُّ رَبَّنَا وَتَرْضَىٰ، رَبُّنَا وَرَبُّكَ اللَّهُ",
    transliteration:
      "Allāhu akbar, Allāhumma ahillahū 'alainā bil-amni wal-īmān, was-salāmati wal-islām, wat-taufīqi limā tuḥibbu rabbanā wa tarḍā, rabbunā wa rabbukallāh.",
    translation:
      "Allah Maha Besar. Ya Allah, tampakkanlah bulan sabit ini kepada kami dengan keamanan dan keimanan, keselamatan dan Islam, serta taufik kepada apa yang Engkau cintai dan ridhai wahai Rabb kami. Rabb kami dan Rabb-mu adalah Allah.",
    reference: "HR. Tirmidzi no. 3451, Ad-Darimi no. 1697 (hasan)",
    repeatCount: 1,
    tags: ["hilal", "awal bulan", "hijriah"],
    sortOrder: 3,
  },
];
