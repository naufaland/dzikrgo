-- =============================================================================
-- DzikrGo - Seed Data Awal (4 Kategori Hisnul Muslim + Doa Bulan Rajab)
-- =============================================================================
-- Jalankan file ini di Supabase Dashboard -> SQL Editor SETELAH supabase/schema.sql.
-- Aman dijalankan ulang (idempotent menggunakan ON CONFLICT DO UPDATE).
-- Total koleksi: 18 | Total doa & dzikir: 87
-- =============================================================================

-- 1. Seed prayer_collections
insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('rutin', 'dzikir-pagi', 'Dzikir Pagi', 'Rangkaian dzikir pagi sesuai sunnah (Hisnul Muslim), dibaca antara Subuh hingga terbit matahari.', null, 1, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('rutin', 'dzikir-petang', 'Dzikir Petang', 'Rangkaian dzikir petang sesuai sunnah, dibaca mulai waktu Ashar hingga menjelang Maghrib.', null, 2, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('rutin', 'setelah-sholat', 'Dzikir Setelah Shalat Fardhu', 'Urutan dzikir setelah salam: istighfar, tasbih-tahmid-takbir 33x, hingga Ayat Kursi.', null, 3, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('rutin', 'sebelum-tidur', 'Dzikir Sebelum Tidur', 'Ayat Kursi, tiga surah terakhir Al-Qur''an, doa tidur, dan dzikir Fatimah (33-33-34).', null, 4, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('rutin', 'kalimat-thayyibah', 'Dzikir Harian Pendek', 'Kalimat thayyibah: Istighfar, Tasbih, Tahmid, Takbir, Tahlil, Hauqalah, dan Shalawat Nabi.', null, 5, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('aktivitas', 'tidur-kamar-mandi', 'Tidur & Kamar Mandi', 'Doa bangun tidur, sebelum tidur, serta masuk dan keluar kamar mandi.', null, 1, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('aktivitas', 'wudhu-masjid-adzan', 'Wudhu, Masjid & Adzan', 'Doa sebelum dan sesudah wudhu, masuk dan keluar masjid, serta doa setelah adzan.', null, 2, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('aktivitas', 'makan-pakaian', 'Makan, Pakaian & Bercermin', 'Doa sebelum & sesudah makan (termasuk saat lupa basmalah), berpakaian, dan bercermin.', null, 3, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('aktivitas', 'rumah-perjalanan', 'Rumah, Kendaraan & Safar', 'Doa keluar & masuk rumah, naik kendaraan, dan doa safar (bepergian jauh).', null, 4, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('situasional', 'ketenangan-hati', 'Ketenangan Hati & Kesulitan', 'Doa saat gelisah atau sedih, doa Nabi Yunus, kemudahan urusan, dan terbebas dari lilitan utang.', null, 1, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('situasional', 'kesehatan', 'Kesehatan & Kesembuhan', 'Doa menjenguk orang sakit, ruqyah mandiri, dan doa saat merasakan sakit di bagian tubuh.', null, 2, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('situasional', 'kebaikan-keluarga', 'Kebaikan Umum & Keluarga', 'Doa kedua orang tua, doa sapu jagat, ilmu bermanfaat & rezeki halal, serta ketetapan hati.', null, 3, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('situasional', 'cuaca-lingkungan', 'Cuaca & Lingkungan', 'Doa saat turun hujan, hujan lebat, angin kencang, mendengar petir, dan singgah di tempat baru.', null, 4, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('situasional', 'musibah-takziah', 'Musibah & Takziah', 'Doa saat tertimpa musibah dan doa takziah untuk keluarga yang ditinggalkan.', null, 5, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('ibadah_momen', 'bulan-rajab', 'Doa Bulan Rajab', 'Kumpulan doa keberkahan, istighfar, dan amalan dzikir menyambut bulan haram Rajab menuju Ramadan.', 7, 1, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('ibadah_momen', 'shalat-sunnah', 'Doa Shalat Sunnah', 'Doa Shalat Istikharah, Qunut Witir/Subuh, doa setelah Shalat Dhuha, dan doa Shalat Tahajud.', null, 2, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('ibadah_momen', 'bulan-ramadan', 'Doa Bulan Ramadan', 'Niat puasa Ramadan, doa berbuka puasa sesuai sunnah, dan doa malam Lailatul Qadar.', 9, 3, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayer_collections (category, slug, title, description, hijri_month, sort_order, is_published)
values ('ibadah_momen', 'hari-raya-awal-bulan', 'Hari Raya, Arafah & Awal Bulan', 'Lafadz takbiran Idul Fitri/Idul Adha, doa Hari Arafah (9 Dzulhijjah), dan doa melihat hilal awal bulan Hijriah.', 12, 4, true)
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  description = excluded.description,
  hijri_month = excluded.hijri_month,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

-- 2. Seed prayers
insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-pagi'),
  'pagi-ayat-kursi',
  'Ayat Kursi',
  'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
  'Allāhu lā ilāha illā huwal-ḥayyul-qayyūm, lā ta''khużuhū sinatuw wa lā naum, lahū mā fis-samāwāti wa mā fil-arḍ, man żallażī yasyfa''u ''indahū illā bi''iżnih, ya''lamu mā baina aidīhim wa mā khalfahum, wa lā yuḥīṭūna bisyai''im min ''ilmihī illā bimā syā'', wasi''a kursiyyuhus-samāwāti wal-arḍ, wa lā ya''ūduhū ḥifẓuhumā, wa huwal-''aliyyul-''aẓīm.',
  'Allah, tidak ada sesembahan yang berhak disembah melainkan Dia, Yang Maha Hidup lagi terus-menerus mengurus makhluk-Nya; tidak mengantuk dan tidak tidur. Milik-Nya apa yang di langit dan di bumi. Tiada yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya. Dia mengetahui apa yang di hadapan mereka dan di belakang mereka, dan mereka tidak mengetahui sesuatu pun dari ilmu-Nya melainkan apa yang Dia kehendaki. Kursi-Nya meliputi langit dan bumi, dan Dia tidak merasa berat memelihara keduanya. Dialah Yang Maha Tinggi lagi Maha Agung.',
  'QS. Al-Baqarah: 255; HR. Al-Hakim (shahih)',
  'Siapa yang membacanya di pagi hari akan dilindungi Allah dari gangguan jin hingga petang.',
  1,
  ARRAY['pagi', 'ayat kursi', 'perlindungan']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-pagi'),
  'pagi-al-ikhlas-falaq-nas',
  'Surah Al-Ikhlas, Al-Falaq & An-Nas',
  'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ۝
قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ۝
قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
  'Qul huwallāhu aḥad, Allāhuṣ-ṣamad, lam yalid wa lam yūlad, wa lam yakul lahū kufuwan aḥad. — Qul a''ūżu birabbil-falaq, min syarri mā khalaq, wa min syarri gāsiqin iżā waqab, wa min syarrin-naffāṡāti fil-''uqad, wa min syarri ḥāsidin iżā ḥasad. — Qul a''ūżu birabbin-nās, malikin-nās, ilāhin-nās, min syarril-waswāsil-khannās, allażī yuwaswisu fī ṣudūrin-nās, minal-jinnati wan-nās.',
  'Surah Al-Ikhlas, Al-Falaq, dan An-Nas — memohon tauhid yang murni serta perlindungan Allah dari segala keburukan makhluk, kegelapan malam, sihir, dengki, dan bisikan setan.',
  'HR. Abu Dawud no. 5082, Tirmidzi no. 3575',
  'Dibaca masing-masing 3 kali; mencukupi perlindungan dari segala keburukan.',
  3,
  ARRAY['pagi', 'muawwidzat', 'perlindungan']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-pagi'),
  'pagi-ashbahna-wa-ashbahal-mulku',
  'Dzikir Memasuki Waktu Pagi',
  'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ',
  'Aṣbaḥnā wa aṣbaḥal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ''alā kulli syai''in qadīr. Rabbi as''aluka khaira mā fī hāżal-yaumi wa khaira mā ba''dah, wa a''ūżu bika min syarri mā fī hāżal-yaumi wa syarri mā ba''dah.',
  'Kami telah memasuki waktu pagi dan kerajaan hanya milik Allah, segala puji bagi Allah. Tiada sesembahan yang berhak disembah selain Allah semata, tiada sekutu bagi-Nya. Bagi-Nya kerajaan dan segala pujian, dan Dia Maha Kuasa atas segala sesuatu. Wahai Rabb-ku, aku memohon kebaikan hari ini dan kebaikan setelahnya, serta aku berlindung kepada-Mu dari keburukan hari ini dan keburukan setelahnya.',
  'HR. Muslim no. 2723',
  null,
  1,
  ARRAY['pagi', 'kebaikan hari ini']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-pagi'),
  'pagi-sayyidul-istighfar',
  'Sayyidul Istighfar (Penghulu Istighfar)',
  'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
  'Allāhumma anta rabbī lā ilāha illā anta, khalaqtanī wa ana ''abduka, wa ana ''alā ''ahdika wa wa''dika mastaṭa''tu, a''ūżu bika min syarri mā ṣana''tu, abū''u laka bini''matika ''alayya, wa abū''u biżanbī fagfir lī fa''innahū lā yagfiruż-żunūba illā anta.',
  'Ya Allah, Engkau adalah Rabb-ku, tiada sesembahan yang berhak disembah selain Engkau. Engkau telah menciptakanku dan aku adalah hamba-Mu. Aku berada di atas perjanjian dan janji-Mu semampuku. Aku berlindung kepada-Mu dari keburukan apa yang aku perbuat. Aku mengakui nikmat-Mu kepadaku dan aku mengakui dosaku, maka ampunilah aku, karena sesungguhnya tiada yang dapat mengampuni dosa selain Engkau.',
  'HR. Bukhari no. 6306',
  'Barangsiapa membacanya di pagi hari dengan penuh keyakinan lalu wafat sebelum petang, ia termasuk penghuni surga.',
  1,
  ARRAY['pagi', 'istighfar', 'ampunan']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-pagi'),
  'pagi-bismillahilladzi',
  'Doa Perlindungan dari Segala Bahaya',
  'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
  'Bismillāhillażī lā yaḍurru ma''asmihī syai''un fil-arḍi wa lā fis-samā''i wa huwas-samī''ul-''alīm.',
  'Dengan menyebut nama Allah yang dengan nama-Nya tidak ada sesuatu pun di bumi maupun di langit yang dapat membahayakan, dan Dialah Yang Maha Mendengar lagi Maha Mengetahui.',
  'HR. Abu Dawud no. 5088, Tirmidzi no. 3388',
  null,
  3,
  ARRAY['pagi', 'perlindungan', 'bahaya']::text[],
  5,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-pagi'),
  'pagi-radhitu-billahi',
  'Ikrar Ridha kepada Allah, Islam & Nabi Muhammad',
  'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
  'Raḍītu billāhi rabbā, wa bil-islāmi dīnā, wa bimuḥammadin ṣallallāhu ''alaihi wa sallama nabiyyā.',
  'Aku ridha Allah sebagai Rabb-ku, Islam sebagai agamaku, dan Muhammad shallallahu ''alaihi wa sallam sebagai nabiku.',
  'HR. Abu Dawud no. 5072, Ahmad 4/337',
  null,
  3,
  ARRAY['pagi', 'ridha', 'iman']::text[],
  6,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-pagi'),
  'pagi-ilmu-rezeki-amal',
  'Doa Memohon Ilmu Bermanfaat, Rezeki Halal & Amal Diterima',
  'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
  'Allāhumma innī as''aluka ''ilman nāfi''ā, wa rizqan ṭayyibā, wa ''amalan mutaqabbalā.',
  'Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang baik (halal), dan amal yang diterima.',
  'HR. Ibnu Majah no. 925 (dibaca setelah salam Subuh)',
  null,
  1,
  ARRAY['pagi', 'ilmu', 'rezeki', 'amal']::text[],
  7,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-pagi'),
  'pagi-subhanallahi-wa-bihamdih',
  'Tasbih Penggugur Dosa',
  'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
  'Subḥānallāhi wa biḥamdih.',
  'Maha Suci Allah dan segala puji bagi-Nya.',
  'HR. Muslim no. 2692',
  'Dibaca 100 kali pada pagi dan petang.',
  100,
  ARRAY['pagi', 'tasbih', '100x']::text[],
  8,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-petang'),
  'petang-ayat-kursi',
  'Ayat Kursi',
  'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
  'Allāhu lā ilāha illā huwal-ḥayyul-qayyūm, lā ta''khużuhū sinatuw wa lā naum, lahū mā fis-samāwāti wa mā fil-arḍ, man żallażī yasyfa''u ''indahū illā bi''iżnih, ya''lamu mā baina aidīhim wa mā khalfahum, wa lā yuḥīṭūna bisyai''im min ''ilmihī illā bimā syā'', wasi''a kursiyyuhus-samāwāti wal-arḍ, wa lā ya''ūduhū ḥifẓuhumā, wa huwal-''aliyyul-''aẓīm.',
  'Allah, tidak ada sesembahan yang berhak disembah melainkan Dia, Yang Maha Hidup lagi terus-menerus mengurus makhluk-Nya; tidak mengantuk dan tidak tidur. Milik-Nya apa yang di langit dan di bumi. Tiada yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya. Dia mengetahui apa yang di hadapan mereka dan di belakang mereka, dan mereka tidak mengetahui sesuatu pun dari ilmu-Nya melainkan apa yang Dia kehendaki. Kursi-Nya meliputi langit dan bumi, dan Dia tidak merasa berat memelihara keduanya. Dialah Yang Maha Tinggi lagi Maha Agung.',
  'QS. Al-Baqarah: 255; HR. Al-Hakim (shahih)',
  'Dibaca di waktu petang sebagai penjagaan hingga pagi.',
  1,
  ARRAY['petang', 'ayat kursi', 'perlindungan']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-petang'),
  'petang-al-ikhlas-falaq-nas',
  'Surah Al-Ikhlas, Al-Falaq & An-Nas',
  'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ۝
قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ۝
قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
  'Qul huwallāhu aḥad, Allāhuṣ-ṣamad, lam yalid wa lam yūlad, wa lam yakul lahū kufuwan aḥad. — Qul a''ūżu birabbil-falaq, min syarri mā khalaq, wa min syarri gāsiqin iżā waqab, wa min syarrin-naffāṡāti fil-''uqad, wa min syarri ḥāsidin iżā ḥasad. — Qul a''ūżu birabbin-nās, malikin-nās, ilāhin-nās, min syarril-waswāsil-khannās, allażī yuwaswisu fī ṣudūrin-nās, minal-jinnati wan-nās.',
  'Surah Al-Ikhlas, Al-Falaq, dan An-Nas — memohon tauhid yang murni serta perlindungan Allah dari segala keburukan makhluk, kegelapan malam, sihir, dengki, dan bisikan setan.',
  'HR. Abu Dawud no. 5082, Tirmidzi no. 3575',
  null,
  3,
  ARRAY['petang', 'muawwidzat', 'perlindungan']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-petang'),
  'petang-amsaina-wa-amsal-mulku',
  'Dzikir Memasuki Waktu Petang',
  'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا',
  'Amsainā wa amsal-mulku lillāh, wal-ḥamdu lillāh, lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ''alā kulli syai''in qadīr. Rabbi as''aluka khaira mā fī hāżihil-lailati wa khaira mā ba''dahā, wa a''ūżu bika min syarri mā fī hāżihil-lailati wa syarri mā ba''dahā.',
  'Kami telah memasuki waktu petang dan kerajaan hanya milik Allah, segala puji bagi Allah. Tiada sesembahan yang berhak disembah selain Allah semata, tiada sekutu bagi-Nya. Bagi-Nya kerajaan dan segala pujian, dan Dia Maha Kuasa atas segala sesuatu. Wahai Rabb-ku, aku memohon kebaikan malam ini dan kebaikan setelahnya, serta aku berlindung kepada-Mu dari keburukan malam ini dan keburukan setelahnya.',
  'HR. Muslim no. 2723',
  null,
  1,
  ARRAY['petang', 'kebaikan malam']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-petang'),
  'petang-sayyidul-istighfar',
  'Sayyidul Istighfar (Penghulu Istighfar)',
  'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
  'Allāhumma anta rabbī lā ilāha illā anta, khalaqtanī wa ana ''abduka, wa ana ''alā ''ahdika wa wa''dika mastaṭa''tu, a''ūżu bika min syarri mā ṣana''tu, abū''u laka bini''matika ''alayya, wa abū''u biżanbī fagfir lī fa''innahū lā yagfiruż-żunūba illā anta.',
  'Ya Allah, Engkau adalah Rabb-ku, tiada sesembahan yang berhak disembah selain Engkau. Engkau telah menciptakanku dan aku adalah hamba-Mu. Aku berada di atas perjanjian dan janji-Mu semampuku. Aku berlindung kepada-Mu dari keburukan apa yang aku perbuat. Aku mengakui nikmat-Mu kepadaku dan aku mengakui dosaku, maka ampunilah aku, karena sesungguhnya tiada yang dapat mengampuni dosa selain Engkau.',
  'HR. Bukhari no. 6306',
  null,
  1,
  ARRAY['petang', 'istighfar']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-petang'),
  'petang-audzu-bikalimatillah',
  'Perlindungan dari Keburukan Makhluk di Malam Hari',
  'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
  'A''ūżu bikalimātillāhit-tāmmāti min syarri mā khalaq.',
  'Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari keburukan apa yang Dia ciptakan.',
  'HR. Muslim no. 2709',
  null,
  3,
  ARRAY['petang', 'perlindungan', 'malam']::text[],
  5,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-petang'),
  'petang-bismillahilladzi',
  'Doa Perlindungan dari Segala Bahaya',
  'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
  'Bismillāhillażī lā yaḍurru ma''asmihī syai''un fil-arḍi wa lā fis-samā''i wa huwas-samī''ul-''alīm.',
  'Dengan menyebut nama Allah yang dengan nama-Nya tidak ada sesuatu pun di bumi maupun di langit yang dapat membahayakan, dan Dialah Yang Maha Mendengar lagi Maha Mengetahui.',
  'HR. Abu Dawud no. 5088, Tirmidzi no. 3388',
  null,
  3,
  ARRAY['petang', 'perlindungan']::text[],
  6,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'dzikir-petang'),
  'petang-subhanallahi-wa-bihamdih',
  'Tasbih Penggugur Dosa',
  'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
  'Subḥānallāhi wa biḥamdih.',
  'Maha Suci Allah dan segala puji bagi-Nya.',
  'HR. Muslim no. 2692',
  null,
  100,
  ARRAY['petang', 'tasbih', '100x']::text[],
  7,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'setelah-sholat'),
  'sholat-istighfar',
  'Istighfar 3 Kali',
  'أَسْتَغْفِرُ اللَّهَ',
  'Astagfirullāh.',
  'Aku memohon ampun kepada Allah.',
  'HR. Muslim no. 591',
  'Dibaca 3 kali segera setelah salam.',
  3,
  ARRAY['sholat', 'istighfar']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'setelah-sholat'),
  'sholat-allahumma-antas-salam',
  'Allahumma Antas-Salam',
  'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
  'Allāhumma antas-salāmu wa minkas-salām, tabārakta yā żal-jalāli wal-ikrām.',
  'Ya Allah, Engkau Maha Sejahtera dan dari-Mu datang kesejahteraan. Maha Suci Engkau wahai Pemilik keagungan dan kemuliaan.',
  'HR. Muslim no. 591',
  null,
  1,
  ARRAY['sholat', 'salam']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'setelah-sholat'),
  'sholat-tahlil-la-mani',
  'Dzikir Tauhid & Penyerahan Diri',
  'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ',
  'Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ''alā kulli syai''in qadīr. Allāhumma lā māni''a limā a''ṭaita, wa lā mu''ṭiya limā mana''ta, wa lā yanfa''u żal-jaddi minkal-jadd.',
  'Tiada sesembahan yang berhak disembah selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan segala pujian, dan Dia Maha Kuasa atas segala sesuatu. Ya Allah, tiada yang dapat menghalangi apa yang Engkau berikan, tiada yang dapat memberi apa yang Engkau halangi, dan tidaklah bermanfaat kekayaan dan kemuliaan pemiliknya di hadapan-Mu.',
  'HR. Bukhari no. 844, Muslim no. 593',
  null,
  1,
  ARRAY['sholat', 'tahlil']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'setelah-sholat'),
  'sholat-tasbih-33',
  'Tasbih (Subhanallah)',
  'سُبْحَانَ اللَّهِ',
  'Subḥānallāh.',
  'Maha Suci Allah.',
  'HR. Muslim no. 597',
  null,
  33,
  ARRAY['sholat', 'tasbih', '33x']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'setelah-sholat'),
  'sholat-tahmid-33',
  'Tahmid (Alhamdulillah)',
  'الْحَمْدُ لِلَّهِ',
  'Alḥamdulillāh.',
  'Segala puji bagi Allah.',
  'HR. Muslim no. 597',
  null,
  33,
  ARRAY['sholat', 'tahmid', '33x']::text[],
  5,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'setelah-sholat'),
  'sholat-takbir-33',
  'Takbir (Allahu Akbar)',
  'اللَّهُ أَكْبَرُ',
  'Allāhu akbar.',
  'Allah Maha Besar.',
  'HR. Muslim no. 597',
  null,
  33,
  ARRAY['sholat', 'takbir', '33x']::text[],
  6,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'setelah-sholat'),
  'sholat-penggenap-100',
  'Penggenap Bilangan ke-100',
  'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
  'Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ''alā kulli syai''in qadīr.',
  'Tiada sesembahan yang berhak disembah selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan segala pujian, dan Dia Maha Kuasa atas segala sesuatu.',
  'HR. Muslim no. 597',
  'Menggenapkan hitungan tasbih, tahmid, dan takbir menjadi 100.',
  1,
  ARRAY['sholat', 'tahlil', 'penggenap']::text[],
  7,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'setelah-sholat'),
  'sholat-ayat-kursi',
  'Ayat Kursi',
  'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
  'Allāhu lā ilāha illā huwal-ḥayyul-qayyūm, lā ta''khużuhū sinatuw wa lā naum, lahū mā fis-samāwāti wa mā fil-arḍ, man żallażī yasyfa''u ''indahū illā bi''iżnih, ya''lamu mā baina aidīhim wa mā khalfahum, wa lā yuḥīṭūna bisyai''im min ''ilmihī illā bimā syā'', wasi''a kursiyyuhus-samāwāti wal-arḍ, wa lā ya''ūduhū ḥifẓuhumā, wa huwal-''aliyyul-''aẓīm.',
  'Allah, tidak ada sesembahan yang berhak disembah melainkan Dia, Yang Maha Hidup lagi terus-menerus mengurus makhluk-Nya; tidak mengantuk dan tidak tidur. Milik-Nya apa yang di langit dan di bumi. Tiada yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya. Dia mengetahui apa yang di hadapan mereka dan di belakang mereka, dan mereka tidak mengetahui sesuatu pun dari ilmu-Nya melainkan apa yang Dia kehendaki. Kursi-Nya meliputi langit dan bumi, dan Dia tidak merasa berat memelihara keduanya. Dialah Yang Maha Tinggi lagi Maha Agung.',
  'HR. An-Nasa''i dalam Al-Kubra no. 9928 (shahih)',
  'Barangsiapa membacanya setiap selesai shalat wajib, tidak ada yang menghalanginya masuk surga kecuali kematian.',
  1,
  ARRAY['sholat', 'ayat kursi']::text[],
  8,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'sebelum-tidur'),
  'tidur-ayat-kursi',
  'Ayat Kursi',
  'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
  'Allāhu lā ilāha illā huwal-ḥayyul-qayyūm, lā ta''khużuhū sinatuw wa lā naum, lahū mā fis-samāwāti wa mā fil-arḍ, man żallażī yasyfa''u ''indahū illā bi''iżnih, ya''lamu mā baina aidīhim wa mā khalfahum, wa lā yuḥīṭūna bisyai''im min ''ilmihī illā bimā syā'', wasi''a kursiyyuhus-samāwāti wal-arḍ, wa lā ya''ūduhū ḥifẓuhumā, wa huwal-''aliyyul-''aẓīm.',
  'Allah, tidak ada sesembahan yang berhak disembah melainkan Dia, Yang Maha Hidup lagi terus-menerus mengurus makhluk-Nya; tidak mengantuk dan tidak tidur. Milik-Nya apa yang di langit dan di bumi. Tiada yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya. Dia mengetahui apa yang di hadapan mereka dan di belakang mereka, dan mereka tidak mengetahui sesuatu pun dari ilmu-Nya melainkan apa yang Dia kehendaki. Kursi-Nya meliputi langit dan bumi, dan Dia tidak merasa berat memelihara keduanya. Dialah Yang Maha Tinggi lagi Maha Agung.',
  'HR. Bukhari no. 2311',
  'Allah akan senantiasa menjaga pembacanya dan setan tidak akan mendekatinya hingga pagi.',
  1,
  ARRAY['tidur', 'ayat kursi']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'sebelum-tidur'),
  'tidur-tiga-surah',
  'Tiga Surah Terakhir (Al-Ikhlas, Al-Falaq, An-Nas)',
  'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ۝
قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ۝
قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
  'Qul huwallāhu aḥad, Allāhuṣ-ṣamad, lam yalid wa lam yūlad, wa lam yakul lahū kufuwan aḥad. — Qul a''ūżu birabbil-falaq, min syarri mā khalaq, wa min syarri gāsiqin iżā waqab, wa min syarrin-naffāṡāti fil-''uqad, wa min syarri ḥāsidin iżā ḥasad. — Qul a''ūżu birabbin-nās, malikin-nās, ilāhin-nās, min syarril-waswāsil-khannās, allażī yuwaswisu fī ṣudūrin-nās, minal-jinnati wan-nās.',
  'Surah Al-Ikhlas, Al-Falaq, dan An-Nas — memohon tauhid yang murni serta perlindungan Allah dari segala keburukan makhluk, kegelapan malam, sihir, dengki, dan bisikan setan.',
  'HR. Bukhari no. 5017',
  'Kumpulkan kedua telapak tangan, tiup perlahan lalu baca ketiga surah dan usapkan ke seluruh tubuh yang terjangkau. Ulangi 3 kali.',
  3,
  ARRAY['tidur', 'muawwidzat']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'sebelum-tidur'),
  'tidur-bismika-allahumma',
  'Doa Hendak Tidur',
  'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
  'Bismikallāhumma amūtu wa aḥyā.',
  'Dengan nama-Mu ya Allah, aku mati dan aku hidup.',
  'HR. Bukhari no. 6324',
  null,
  1,
  ARRAY['tidur', 'doa tidur']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'sebelum-tidur'),
  'tidur-fatimah-tasbih',
  'Dzikir Fatimah — Subhanallah (33x)',
  'سُبْحَانَ اللَّهِ',
  'Subḥānallāh.',
  'Maha Suci Allah.',
  'HR. Bukhari no. 3705, Muslim no. 2727',
  'Bagian pertama dari dzikir yang diajarkan Rasulullah kepada Fatimah dan Ali radhiyallahu ''anhuma sebelum tidur.',
  33,
  ARRAY['tidur', 'dzikir fatimah', 'tasbih']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'sebelum-tidur'),
  'tidur-fatimah-tahmid',
  'Dzikir Fatimah — Alhamdulillah (33x)',
  'الْحَمْدُ لِلَّهِ',
  'Alḥamdulillāh.',
  'Segala puji bagi Allah.',
  'HR. Bukhari no. 3705, Muslim no. 2727',
  null,
  33,
  ARRAY['tidur', 'dzikir fatimah', 'tahmid']::text[],
  5,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'sebelum-tidur'),
  'tidur-fatimah-takbir',
  'Dzikir Fatimah — Allahu Akbar (34x)',
  'اللَّهُ أَكْبَرُ',
  'Allāhu akbar.',
  'Allah Maha Besar.',
  'HR. Bukhari no. 3705, Muslim no. 2727',
  null,
  34,
  ARRAY['tidur', 'dzikir fatimah', 'takbir']::text[],
  6,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kalimat-thayyibah'),
  'thayyibah-istighfar',
  'Istighfar',
  'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ',
  'Astagfirullāhal-''aẓīma wa atūbu ilaih.',
  'Aku memohon ampun kepada Allah Yang Maha Agung dan aku bertaubat kepada-Nya.',
  'HR. Bukhari no. 6307, Muslim no. 2702',
  null,
  100,
  ARRAY['harian', 'istighfar', 'taubat']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kalimat-thayyibah'),
  'thayyibah-tasbih',
  'Tasbih',
  'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
  'Subḥānallāhi wa biḥamdih, subḥānallāhil-''aẓīm.',
  'Maha Suci Allah dengan segala puji-Nya, Maha Suci Allah Yang Maha Agung.',
  'HR. Bukhari no. 6406, Muslim no. 2694',
  'Dua kalimat yang ringan di lisan, berat di timbangan amal, dan dicintai Ar-Rahman.',
  33,
  ARRAY['harian', 'tasbih']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kalimat-thayyibah'),
  'thayyibah-tahmid',
  'Tahmid',
  'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
  'Alḥamdulillāhi rabbil-''ālamīn.',
  'Segala puji bagi Allah, Rabb semesta alam.',
  'HR. Muslim no. 223',
  'Alhamdulillah memenuhi timbangan amal.',
  33,
  ARRAY['harian', 'tahmid', 'syukur']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kalimat-thayyibah'),
  'thayyibah-takbir',
  'Takbir',
  'اللَّهُ أَكْبَرُ',
  'Allāhu akbar.',
  'Allah Maha Besar.',
  'HR. Muslim no. 2695',
  null,
  33,
  ARRAY['harian', 'takbir']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kalimat-thayyibah'),
  'thayyibah-tahlil',
  'Tahlil',
  'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
  'Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ''alā kulli syai''in qadīr.',
  'Tiada sesembahan yang berhak disembah selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan segala pujian, dan Dia Maha Kuasa atas segala sesuatu.',
  'HR. Bukhari no. 3293, Muslim no. 2691',
  null,
  100,
  ARRAY['harian', 'tahlil', 'tauhid']::text[],
  5,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kalimat-thayyibah'),
  'thayyibah-hauqalah',
  'Hauqalah',
  'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
  'Lā ḥaula wa lā quwwata illā billāh.',
  'Tiada daya dan upaya melainkan dengan pertolongan Allah.',
  'HR. Bukhari no. 4205, Muslim no. 2704',
  'Salah satu perbendaharaan dari perbendaharaan surga.',
  33,
  ARRAY['harian', 'hauqalah', 'kekuatan']::text[],
  6,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kalimat-thayyibah'),
  'thayyibah-shalawat',
  'Shalawat Nabi',
  'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَىٰ نَبِيِّنَا مُحَمَّدٍ',
  'Allāhumma ṣalli wa sallim ''alā nabiyyinā Muḥammad.',
  'Ya Allah, limpahkanlah shalawat dan salam kepada Nabi kami Muhammad.',
  'HR. Muslim no. 408; Hisnul Muslim',
  'Barangsiapa bershalawat kepada Nabi sekali, Allah bershalawat (melimpahkan rahmat) kepadanya sepuluh kali.',
  10,
  ARRAY['harian', 'shalawat', 'nabi']::text[],
  7,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'tidur-kamar-mandi'),
  'doa-bangun-tidur',
  'Doa Bangun Tidur',
  'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
  'Alḥamdulillāhillażī aḥyānā ba''da mā amātanā wa ilaihin-nusyūr.',
  'Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan (menidurkan) kami, dan kepada-Nya kami dibangkitkan.',
  'HR. Bukhari no. 6312',
  null,
  1,
  ARRAY['bangun tidur', 'pagi', 'aktivitas']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'tidur-kamar-mandi'),
  'doa-sebelum-tidur',
  'Doa Sebelum Tidur',
  'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
  'Bismikallāhumma amūtu wa aḥyā.',
  'Dengan nama-Mu ya Allah, aku mati dan aku hidup.',
  'HR. Bukhari no. 6324',
  null,
  1,
  ARRAY['tidur', 'malam', 'aktivitas']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'tidur-kamar-mandi'),
  'doa-masuk-kamar-mandi',
  'Doa Masuk Kamar Mandi',
  'بِسْمِ اللَّهِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
  'Bismillāh, Allāhumma innī a''ūżu bika minal-khubuṡi wal-khabā''iṡ.',
  'Dengan nama Allah. Ya Allah, sesungguhnya aku berlindung kepada-Mu dari godaan setan laki-laki dan setan perempuan.',
  'HR. Bukhari no. 142, Muslim no. 375',
  'Dahulukan kaki kiri saat masuk kamar mandi.',
  1,
  ARRAY['kamar mandi', 'wc', 'toilet']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'tidur-kamar-mandi'),
  'doa-keluar-kamar-mandi',
  'Doa Keluar Kamar Mandi',
  'غُفْرَانَكَ',
  'Gufrānak.',
  'Aku memohon ampunan-Mu (ya Allah).',
  'HR. Abu Dawud no. 30, Tirmidzi no. 7',
  'Dahulukan kaki kanan saat keluar kamar mandi.',
  1,
  ARRAY['kamar mandi', 'wc', 'toilet']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'wudhu-masjid-adzan'),
  'doa-sebelum-wudhu',
  'Bacaan Sebelum Wudhu',
  'بِسْمِ اللَّهِ',
  'Bismillāh.',
  'Dengan menyebut nama Allah.',
  'HR. Abu Dawud no. 101, Ibnu Majah no. 397',
  null,
  1,
  ARRAY['wudhu', 'bersuci']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'wudhu-masjid-adzan'),
  'doa-sesudah-wudhu',
  'Doa Sesudah Wudhu',
  'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ',
  'Asyhadu allā ilāha illallāhu waḥdahū lā syarīka lah, wa asyhadu anna Muḥammadan ''abduhū wa rasūluh. Allāhummaj''alnī minat-tawwābīna waj''alnī minal-mutaṭahhirīn.',
  'Aku bersaksi bahwa tiada sesembahan yang berhak disembah selain Allah semata, tiada sekutu bagi-Nya, dan aku bersaksi bahwa Muhammad adalah hamba dan utusan-Nya. Ya Allah, jadikanlah aku termasuk orang-orang yang bertaubat dan jadikanlah aku termasuk orang-orang yang menyucikan diri.',
  'HR. Muslim no. 234 & Tirmidzi no. 55',
  null,
  1,
  ARRAY['wudhu', 'bersuci']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'wudhu-masjid-adzan'),
  'doa-masuk-masjid',
  'Doa Masuk Masjid',
  'بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَىٰ رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
  'Bismillāhi waṣ-ṣalātu was-salāmu ''alā rasūlillāh, Allāhummaftaḥ lī abwāba raḥmatik.',
  'Dengan nama Allah, semoga shalawat dan salam tercurah kepada Rasulullah. Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.',
  'HR. Muslim no. 713, Abu Dawud no. 465',
  'Dahulukan kaki kanan ketika melangkah masuk masjid.',
  1,
  ARRAY['masjid', 'sholat']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'wudhu-masjid-adzan'),
  'doa-keluar-masjid',
  'Doa Keluar Masjid',
  'بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَىٰ رَسُولِ اللَّهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
  'Bismillāhi waṣ-ṣalātu was-salāmu ''alā rasūlillāh, Allāhumma innī as''aluka min faḍlik.',
  'Dengan nama Allah, semoga shalawat dan salam tercurah kepada Rasulullah. Ya Allah, sesungguhnya aku memohon kepada-Mu sebagian dari karunia-Mu.',
  'HR. Muslim no. 713, Ibnu Majah no. 773',
  'Dahulukan kaki kiri ketika keluar masjid.',
  1,
  ARRAY['masjid', 'sholat']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'wudhu-masjid-adzan'),
  'doa-setelah-adzan',
  'Doa Setelah Adzan',
  'اللَّهُمَّ رَبَّ هَٰذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
  'Allāhumma rabba hāżihid-da''watit-tāmmah, waṣ-ṣalātil-qā''imah, āti Muḥammadanil-wasīlata wal-faḍīlah, wab''aṡhu maqāmam maḥmūdanillażī wa''adtah.',
  'Ya Allah, Rabb pemilik seruan yang sempurna ini dan shalat yang akan didirikan, berikanlah kepada Nabi Muhammad wasilah dan keutamaan, serta bangkitkanlah beliau pada kedudukan yang terpuji yang telah Engkau janjikan kepadanya.',
  'HR. Bukhari no. 614',
  'Disunnahkan menjawab adzan terlebih dahulu, bershalawat kepada Nabi, lalu membaca doa ini.',
  1,
  ARRAY['adzan', 'sholat', 'syafaat']::text[],
  5,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'makan-pakaian'),
  'doa-sebelum-makan',
  'Doa Sebelum Makan',
  'بِسْمِ اللَّهِ',
  'Bismillāh.',
  'Dengan menyebut nama Allah.',
  'HR. Bukhari no. 5376, Muslim no. 2022',
  null,
  1,
  ARRAY['makan', 'minum']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'makan-pakaian'),
  'doa-lupa-basmalah-makan',
  'Doa Saat Lupa Membaca Basmalah Sebelum Makan',
  'بِسْمِ اللَّهِ فِي أَوَّلِهِ وَآخِرِهِ',
  'Bismillāhi fī awwalihī wa ākhirih.',
  'Dengan menyebut nama Allah pada awalnya dan akhirnya.',
  'HR. Abu Dawud no. 3767, Tirmidzi no. 1858',
  'Dibaca ketika baru teringat di tengah-tengah makan.',
  1,
  ARRAY['makan', 'lupa basmalah']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'makan-pakaian'),
  'doa-sesudah-makan',
  'Doa Sesudah Makan',
  'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
  'Alḥamdulillāhillażī aṭ''amanī hāżā wa razaqanīhi min gairi ḥaulin minnī wa lā quwwah.',
  'Segala puji bagi Allah yang telah memberiku makanan ini dan merezekikannya kepadaku tanpa daya dan kekuatan dariku.',
  'HR. Abu Dawud no. 4023, Tirmidzi no. 3458',
  null,
  1,
  ARRAY['makan', 'syukur']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'makan-pakaian'),
  'doa-memakai-pakaian',
  'Doa Memakai Pakaian',
  'الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَٰذَا الثَّوْبَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
  'Alḥamdulillāhillażī kasānī hāżaṡ-ṡauba wa razaqanīhi min gairi ḥaulin minnī wa lā quwwah.',
  'Segala puji bagi Allah yang telah memakaikan kepadaku pakaian ini dan merezekikannya kepadaku tanpa daya dan kekuatan dariku.',
  'HR. Abu Dawud no. 4023, Tirmidzi no. 3458',
  null,
  1,
  ARRAY['pakaian', 'baju']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'makan-pakaian'),
  'doa-melepas-pakaian',
  'Bacaan Saat Melepas Pakaian',
  'بِسْمِ اللَّهِ',
  'Bismillāh.',
  'Dengan menyebut nama Allah.',
  'HR. Tirmidzi no. 606',
  'Menjadi penghalang antara pandangan jin dan aurat anak Adam.',
  1,
  ARRAY['pakaian', 'baju', 'aurat']::text[],
  5,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'makan-pakaian'),
  'doa-bercermin',
  'Doa Bercermin / Memohon Akhlak Mulia',
  'اللَّهُمَّ كَمَا حَسَّنْتَ خَلْقِي فَحَسِّنْ خُلُقِي',
  'Allāhumma kamā ḥassanta khalqī faḥassin khuluqī.',
  'Ya Allah, sebagaimana Engkau telah memperindah penciptaanku (fisikku), maka perindahlah pula akhlakku.',
  'HR. Ahmad no. 24392 (shahih menurut Al-Albani)',
  null,
  1,
  ARRAY['bercermin', 'akhlak']::text[],
  6,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'rumah-perjalanan'),
  'doa-keluar-rumah',
  'Doa Keluar Rumah',
  'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
  'Bismillāh, tawakkaltu ''alallāh, wa lā ḥaula wa lā quwwata illā billāh.',
  'Dengan nama Allah, aku bertawakkal kepada Allah, dan tiada daya serta kekuatan melainkan dengan pertolongan Allah.',
  'HR. Abu Dawud no. 5095, Tirmidzi no. 3426',
  'Dikatakan kepadanya: engkau telah diberi petunjuk, dicukupi, dan dijaga, sehingga setan pun menjauh.',
  1,
  ARRAY['rumah', 'keluar rumah', 'tawakkal']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'rumah-perjalanan'),
  'doa-masuk-rumah',
  'Doa Masuk Rumah',
  'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَىٰ رَبِّنَا تَوَكَّلْنَا',
  'Bismillāhi walajnā, wa bismillāhi kharajnā, wa ''alā rabbinā tawakkalnā.',
  'Dengan nama Allah kami masuk, dengan nama Allah kami keluar, dan kepada Rabb kami, kami bertawakkal.',
  'HR. Abu Dawud no. 5096; lalu ucapkan salam kepada penghuni rumah',
  null,
  1,
  ARRAY['rumah', 'masuk rumah']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'rumah-perjalanan'),
  'doa-naik-kendaraan',
  'Doa Naik Kendaraan',
  'بِسْمِ اللَّهِ، الْحَمْدُ لِلَّهِ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ',
  'Bismillāh, alḥamdulillāh, subḥānallażī sakhkhara lanā hāżā wa mā kunnā lahū muqrinīn, wa innā ilā rabbinā lamunqalibūn.',
  'Dengan nama Allah, segala puji bagi Allah. Maha Suci Dzat yang telah menundukkan kendaraan ini bagi kami, padahal kami sebelumnya tidak mampu menguasainya, dan sesungguhnya kepada Rabb kami, kami akan kembali.',
  'QS. Az-Zukhruf: 13–14; HR. Abu Dawud no. 2602, Tirmidzi no. 3446',
  null,
  1,
  ARRAY['kendaraan', 'perjalanan', 'mobil', 'motor']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'rumah-perjalanan'),
  'doa-safar',
  'Doa Safar (Bepergian Jauh)',
  'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَٰذَا الْبِرَّ وَالتَّقْوَىٰ، وَمِنَ الْعَمَلِ مَا تَرْضَىٰ، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَٰذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ',
  'Allāhu akbar (3x). Subḥānallażī sakhkhara lanā hāżā wa mā kunnā lahū muqrinīn, wa innā ilā rabbinā lamunqalibūn. Allāhumma innā nas''aluka fī safarinā hāżal-birra wat-taqwā, wa minal-''amali mā tarḍā. Allāhumma hawwin ''alainā safaranā hāżā waṭwi ''annā bu''dah. Allāhumma antaṣ-ṣāḥibu fis-safar, wal-khalīfatu fil-ahl. Allāhumma innī a''ūżu bika min wa''ṡā''is-safar, wa ka''ābatil-manẓar, wa sū''il-munqalabi fil-māli wal-ahl.',
  'Allah Maha Besar (3x). Maha Suci Dzat yang menundukkan kendaraan ini bagi kami padahal kami tidak mampu menguasainya, dan kepada Rabb kami akan kembali. Ya Allah, kami memohon kebaikan dan ketakwaan dalam perjalanan ini serta amal yang Engkau ridhai. Ya Allah, mudahkanlah perjalanan ini dan dekatkanlah jaraknya. Ya Allah, Engkaulah teman dalam safar dan penjaga bagi keluarga yang ditinggalkan. Ya Allah, aku berlindung kepada-Mu dari kesulitan safar, pemandangan yang menyedihkan, dan keburukan saat kembali pada harta dan keluarga.',
  'HR. Muslim no. 1342',
  null,
  1,
  ARRAY['safar', 'perjalanan', 'mudik', 'traveling']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'ketenangan-hati'),
  'doa-gelisah-sedih',
  'Doa Saat Gelisah, Sedih & Gundah',
  'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',
  'Allāhumma innī a''ūżu bika minal-hammi wal-ḥazan, wal-''ajzi wal-kasal, wal-bukhli wal-jubn, wa ḍala''id-daini wa galabatir-rijāl.',
  'Ya Allah, sesungguhnya aku berlindung kepada-Mu dari rasa gundah dan sedih, dari kelemahan dan kemalasan, dari sifat kikir dan pengecut, serta dari lilitan utang dan penindasan orang lain.',
  'HR. Bukhari no. 6369',
  null,
  1,
  ARRAY['gelisah', 'sedih', 'cemas', 'utang', 'stres']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'ketenangan-hati'),
  'doa-nabi-yunus',
  'Doa Nabi Yunus (Saat Kesulitan Berat)',
  'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
  'Lā ilāha illā anta subḥānaka innī kuntu minaẓ-ẓālimīn.',
  'Tiada sesembahan yang berhak disembah selain Engkau, Maha Suci Engkau, sesungguhnya aku termasuk orang-orang yang zalim.',
  'QS. Al-Anbiya: 87; HR. Tirmidzi no. 3505',
  'Tidaklah seorang muslim berdoa dengannya dalam suatu urusan kecuali Allah akan mengabulkannya.',
  1,
  ARRAY['nabi yunus', 'kesulitan', 'gelisah', 'sedih']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'ketenangan-hati'),
  'doa-dimudahkan-urusan',
  'Doa Dimudahkan Urusan & Kelapangan Dada',
  'رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي، يَفْقَهُوا قَوْلِي',
  'Rabbisyraḥ lī ṣadrī, wa yassir lī amrī, waḥlul ''uqdatam mil-lisānī, yafqahū qaulī.',
  'Ya Rabb-ku, lapangkanlah dadaku, mudahkanlah untukku urusanku, dan lepaskanlah kekakuan dari lidahku agar mereka mengerti perkataanku.',
  'QS. Thaha: 25–28',
  null,
  1,
  ARRAY['dimudahkan', 'urusan', 'ujian', 'presentasi', 'kesulitan']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'ketenangan-hati'),
  'doa-terbebas-utang',
  'Doa Terbebas dari Lilitan Utang',
  'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ',
  'Allāhummakfinī biḥalālika ''an ḥarāmik, wa agninī bifaḍlika ''amman siwāk.',
  'Ya Allah, cukupkanlah aku dengan rezeki-Mu yang halal dari yang Engkau haramkan, dan kayakanlah aku dengan karunia-Mu dari selain-Mu.',
  'HR. Tirmidzi no. 3563 (hasan)',
  null,
  1,
  ARRAY['utang', 'rezeki', 'halal', 'kesulitan']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kesehatan'),
  'doa-menjenguk-orang-sakit',
  'Doa Menjenguk Orang Sakit',
  'لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ',
  'Lā ba''sa ṭahūrun in syā''allāh.',
  'Tidak mengapa, semoga sakit ini menjadi penyuci (dari dosa), insya Allah.',
  'HR. Bukhari no. 3616',
  'Bisa juga membaca: As''alullāhal-''aẓīma rabbal-''arsyil-''aẓīmi an yasyfiyaka (7 kali).',
  1,
  ARRAY['sakit', 'menjenguk', 'kesehatan']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kesehatan'),
  'doa-ruqyah-kesembuhan',
  'Doa Memohon Kesembuhan (Ruqyah Mandiri)',
  'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
  'Allāhumma rabban-nāsi ażhibil-ba''s, isyfi antasy-syāfī, lā syifā''a illā syifā''uk, syifā''an lā yugādiru saqamā.',
  'Ya Allah, Rabb manusia, hilangkanlah penyakit ini. Sembuhkanlah, karena Engkaulah Yang Maha Menyembuhkan. Tiada kesembuhan selain kesembuhan dari-Mu, kesembuhan yang tidak meninggalkan rasa sakit sedikit pun.',
  'HR. Bukhari no. 5743, Muslim no. 2191',
  null,
  1,
  ARRAY['sakit', 'sembuh', 'ruqyah', 'kesehatan']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kesehatan'),
  'doa-sakit-bagian-tubuh',
  'Doa Saat Merasakan Sakit di Bagian Tubuh Tertentu',
  'بِسْمِ اللَّهِ (٣×) — أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ',
  'Bismillāh (3x) — A''ūżu billāhi wa qudratihī min syarri mā ajidu wa uḥāżir.',
  'Dengan nama Allah (3x). Aku berlindung kepada Allah dan kekuasaan-Nya dari keburukan apa yang aku rasakan dan aku khawatirkan.',
  'HR. Muslim no. 2202',
  'Letakkan tangan kanan pada bagian tubuh yang sakit, baca Bismillah 3x, lalu baca doa ini 7 kali.',
  7,
  ARRAY['sakit', 'nyeri', 'tubuh', 'ruqyah']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kebaikan-keluarga'),
  'doa-kedua-orang-tua',
  'Doa untuk Kedua Orang Tua',
  'رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
  'Rabbigfir lī wa liwālidayya warḥamhumā kamā rabbayānī ṣagīrā.',
  'Ya Rabb-ku, ampunilah aku dan kedua orang tuaku, serta sayangilah mereka berdua sebagaimana mereka telah mendidikku di waktu kecil.',
  'QS. Al-Isra: 24 & QS. Nuh: 28',
  null,
  1,
  ARRAY['orang tua', 'ibu', 'ayah', 'keluarga']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kebaikan-keluarga'),
  'doa-sapu-jagat',
  'Doa Sapu Jagat (Kebaikan Dunia & Akhirat)',
  'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
  'Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ''ażāban-nār.',
  'Ya Rabb kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari siksa api neraka.',
  'QS. Al-Baqarah: 201; HR. Bukhari no. 6389',
  null,
  1,
  ARRAY['sapu jagat', 'kebaikan', 'dunia', 'akhirat']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kebaikan-keluarga'),
  'doa-ilmu-rezeki-halal',
  'Doa Memohon Ilmu Bermanfaat & Rezeki Halal',
  'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
  'Allāhumma innī as''aluka ''ilman nāfi''ā, wa rizqan ṭayyibā, wa ''amalan mutaqabbalā.',
  'Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang baik (halal), dan amal yang diterima.',
  'HR. Ibnu Majah no. 925',
  null,
  1,
  ARRAY['ilmu', 'rezeki', 'halal', 'amal']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'kebaikan-keluarga'),
  'doa-ketetapan-hati',
  'Doa Ketetapan Hati (Ya Muqallibal Qulub)',
  'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَىٰ دِينِكَ',
  'Yā muqallibal-qulūbi ṡabbit qalbī ''alā dīnik.',
  'Wahai Dzat yang membolak-balikkan hati, teguhkanlah hatiku di atas agama-Mu.',
  'HR. Tirmidzi no. 2140 (shahih)',
  'Doa yang paling sering dibaca oleh Rasulullah shallallahu ''alaihi wa sallam.',
  1,
  ARRAY['istiqamah', 'hati', 'iman']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'cuaca-lingkungan'),
  'doa-turun-hujan',
  'Doa Saat Turun Hujan',
  'اللَّهُمَّ صَيِّبًا نَافِعًا',
  'Allāhumma ṣayyiban nāfi''ā.',
  'Ya Allah, turunkanlah hujan yang bermanfaat.',
  'HR. Bukhari no. 1032',
  null,
  1,
  ARRAY['hujan', 'cuaca']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'cuaca-lingkungan'),
  'doa-hujan-terlalu-lebat',
  'Doa Saat Hujan Terlalu Lebat / Khawatir Banjir',
  'اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا، اللَّهُمَّ عَلَى الْآكَامِ وَالظِّرَابِ، وَبُطُونِ الْأَوْدِيَةِ، وَمَنَابِتِ الشَّجَرِ',
  'Allāhumma ḥawālainā wa lā ''alainā, Allāhumma ''alal-ākāmi waẓ-ẓirābi wa buṭūnil-audiyati wa manābitisy-syajar.',
  'Ya Allah, turunkanlah hujan di sekitar kami, bukan yang membahayakan kami. Ya Allah, turunkanlah di dataran tinggi, bukit-bukit, lembah-lembah, dan tempat tumbuhnya pepohonan.',
  'HR. Bukhari no. 1014, Muslim no. 897',
  null,
  1,
  ARRAY['hujan', 'banjir', 'cuaca']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'cuaca-lingkungan'),
  'doa-angin-kencang',
  'Doa Saat Angin Kencang',
  'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّهَا',
  'Allāhumma innī as''aluka khairahā, wa a''ūżu bika min syarrihā.',
  'Ya Allah, sesungguhnya aku memohon kepada-Mu kebaikan angin ini dan aku berlindung kepada-Mu dari keburukannya.',
  'HR. Abu Dawud no. 5097, Ibnu Majah no. 3727',
  null,
  1,
  ARRAY['angin', 'badai', 'cuaca']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'cuaca-lingkungan'),
  'doa-mendengar-petir',
  'Doa Saat Mendengar Petir',
  'سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ',
  'Subḥānallażī yusabbiḥur-ra''du biḥamdihī wal-malā''ikatu min khīfatih.',
  'Maha Suci Allah yang petir bertasbih dengan memuji-Nya dan para malaikat pun bertasbih karena takut kepada-Nya.',
  'Al-Muwaththa'' Imam Malik no. 3641 (mauquf shahih dari Abdullah bin Zubair)',
  null,
  1,
  ARRAY['petir', 'guntur', 'hujan', 'cuaca']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'cuaca-lingkungan'),
  'doa-singgah-tempat-baru',
  'Doa Saat Singgah di Tempat Baru',
  'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
  'A''ūżu bikalimātillāhit-tāmmāti min syarri mā khalaq.',
  'Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari keburukan apa yang Dia ciptakan.',
  'HR. Muslim no. 2708',
  'Tidak ada sesuatu pun yang dapat membahayakannya hingga ia meninggalkan tempat tersebut.',
  1,
  ARRAY['tempat baru', 'hotel', 'singgah', 'safar']::text[],
  5,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'musibah-takziah'),
  'doa-tertimpa-musibah',
  'Doa Saat Tertimpa Musibah',
  'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا',
  'Innā lillāhi wa innā ilaihi rāji''ūn. Allāhumma''jurnī fī muṣībatī wa akhlif lī khairam minhā.',
  'Sesungguhnya kami milik Allah dan kepada-Nya kami akan kembali. Ya Allah, berilah aku pahala atas musibahku ini dan gantilah untukku dengan sesuatu yang lebih baik darinya.',
  'HR. Muslim no. 918',
  null,
  1,
  ARRAY['musibah', 'duka', 'ujian']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'musibah-takziah'),
  'doa-takziah',
  'Doa Takziah (Menghibur Keluarga yang Berduka)',
  'إِنَّ لِلَّهِ مَا أَخَذَ وَلَهُ مَا أَعْطَىٰ، وَكُلُّ شَيْءٍ عِنْدَهُ بِأَجَلٍ مُسَمًّى، فَلْتَصْبِرْ وَلْتَحْتَسِبْ',
  'Inna lillāhi mā akhaża wa lahū mā a''ṭā, wa kullu syai''in ''indahū bi''ajalim musammā, faltaṣbir waltaḥtasib.',
  'Sesungguhnya milik Allah apa yang Dia ambil dan milik-Nya pula apa yang Dia berikan. Segala sesuatu di sisi-Nya memiliki batas waktu yang ditentukan. Maka bersabarlah dan berharaplah pahala dari Allah.',
  'HR. Bukhari no. 1284, Muslim no. 923',
  null,
  1,
  ARRAY['takziah', 'meninggal', 'musibah', 'duka']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'bulan-rajab'),
  'doa-masuk-bulan-rajab',
  'Doa Memasuki Bulan Rajab',
  'اللَّهُمَّ بَارِكْ لَنَا فِي رَجَبَ وَشَعْبَانَ وَبَلِّغْنَا رَمَضَانَ',
  'Allāhumma bārik lanā fī Rajaba wa Sya''bāna wa ballignā Ramaḍān.',
  'Ya Allah, berkahilah kami di bulan Rajab dan Sya''ban, serta sampaikanlah umur kami hingga bulan Ramadan.',
  'HR. Ahmad no. 2346, Al-Bazzar, Ath-Thabrani',
  'Populer dibaca kaum muslimin saat memasuki bulan Rajab sebagai doa harapan dipertemukan dengan Ramadan. Sebagian ulama hadits menilai sanadnya dha''if, namun maknanya baik dan boleh dipanjatkan sebagai doa umum tanpa meyakininya sebagai sunnah khusus yang pasti.',
  1,
  ARRAY['rajab', 'syaban', 'ramadan', 'bulanan', 'hijriah']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'bulan-rajab'),
  'rajab-doa-awal-bulan-hilal',
  'Doa Awal Bulan Hijriah (Melihat Hilal Rajab)',
  'اللَّهُ أَكْبَرُ، اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، وَالتَّوْفِيقِ لِمَا تُحِبُّ رَبَّنَا وَتَرْضَىٰ، رَبُّنَا وَرَبُّكَ اللَّهُ',
  'Allāhu akbar, Allāhumma ahillahū ''alainā bil-amni wal-īmān, was-salāmati wal-islām, wat-taufīqi limā tuḥibbu rabbanā wa tarḍā, rabbunā wa rabbukallāh.',
  'Allah Maha Besar. Ya Allah, tampakkanlah bulan sabit ini kepada kami dengan keamanan dan keimanan, keselamatan dan Islam, serta taufik kepada apa yang Engkau cintai dan ridhai wahai Rabb kami. Rabb kami dan Rabb-mu (wahai bulan) adalah Allah.',
  'HR. Tirmidzi no. 3451, Ad-Darimi no. 1697 (hasan)',
  'Sunnah dibaca di setiap awal bulan Hijriah, termasuk saat memasuki bulan Rajab.',
  1,
  ARRAY['rajab', 'hilal', 'awal bulan', 'hijriah']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'bulan-rajab'),
  'rajab-istighfar-bulan-haram',
  'Istighfar & Taubat di Bulan Haram Rajab',
  'رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الْغَفُورُ',
  'Rabbigfir lī wa tub ''alayya innaka antat-tawwābul-gafūr.',
  'Ya Rabb-ku, ampunilah aku dan terimalah taubatku. Sesungguhnya Engkau Maha Penerima taubat lagi Maha Pengampun.',
  'HR. Abu Dawud no. 1516, Tirmidzi no. 3434 (shahih)',
  'Rajab termasuk salah satu dari 4 bulan haram (asyhurul hurum) yang dimuliakan Allah (QS. At-Taubah: 36), sehingga sangat dianjurkan memperbanyak taubat, istighfar, dan menjaga diri dari maksiat.',
  70,
  ARRAY['rajab', 'istighfar', 'taubat', 'bulan haram']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'bulan-rajab'),
  'rajab-doa-ibadah-persiapan-ramadan',
  'Doa Pertolongan dalam Dzikir, Syukur & Ibadah',
  'اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
  'Allāhumma a''innī ''alā żikrika wa syukrika wa ḥusni ''ibādatik.',
  'Ya Allah, tolonglah aku untuk senantiasa mengingat-Mu, bersyukur kepada-Mu, dan memperbagus ibadah kepada-Mu.',
  'HR. Abu Dawud no. 1522, An-Nasa''i no. 1303 (shahih)',
  'Sangat baik dibaca rutin di bulan Rajab sebagai persiapan ruhani menyongsong Ramadan.',
  1,
  ARRAY['rajab', 'ibadah', 'syukur', 'persiapan ramadan']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'shalat-sunnah'),
  'doa-istikharah',
  'Doa Shalat Istikharah',
  'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَٰذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَٰذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ',
  'Allāhumma innī astakhīruka bi''ilmika, wa astaqdiruka biqudratika, wa as''aluka min faḍlikal-''aẓīm, fa''innaka taqdiru wa lā aqdiru, wa ta''lamu wa lā a''lamu, wa anta ''allāmul-guyūb. Allāhumma in kunta ta''lamu anna hāżal-amra khairul lī fī dīnī wa ma''āsyī wa ''āqibati amrī faqdurhu lī wa yassirhu lī ṡumma bārik lī fīh, wa in kunta ta''lamu anna hāżal-amra syarrul lī fī dīnī wa ma''āsyī wa ''āqibati amrī faṣrifhu ''annī waṣrifnī ''anhu waqdur liyal-khaira ḥaiṡu kāna ṡumma arḍinī bih.',
  'Ya Allah, sesungguhnya aku memohon pilihan yang tepat kepada-Mu dengan ilmu-Mu, memohon kemampuan dengan kekuasaan-Mu, dan memohon karunia-Mu yang agung. Sesungguhnya Engkau Maha Kuasa sedang aku tidak kuasa, Engkau Maha Mengetahui sedang aku tidak mengetahui, dan Engkau Maha Mengetahui perkara yang gaib. Ya Allah, jika Engkau mengetahui bahwa urusan ini baik bagiku dalam agamaku, kehidupanku, dan akhir urusanku, maka takdirkanlah ia bagiku, mudahkanlah, dan berkahilah aku di dalamnya. Dan jika Engkau mengetahui urusan ini buruk bagiku dalam agamaku, kehidupanku, dan akhir urusanku, maka palingkanlah ia dariku dan palingkanlah aku darinya, takdirkanlah kebaikan bagiku di mana pun berada, lalu jadikanlah aku ridha dengannya.',
  'HR. Bukhari no. 1162',
  'Sebutkan hajat atau perkara yang sedang dimintakan petunjuk ketika membaca bagian ''hadzal-amra''.',
  1,
  ARRAY['istikharah', 'shalat sunnah', 'pilihan', 'petunjuk']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'shalat-sunnah'),
  'doa-qunut-witir',
  'Doa Qunut (Witir / Subuh)',
  'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَىٰ عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ',
  'Allāhummahdinī fīman hadait, wa ''āfinī fīman ''āfait, wa tawallanī fīman tawallait, wa bārik lī fīmā a''ṭait, wa qinī syarra mā qaḍait, fa''innaka taqḍī wa lā yuqḍā ''alaik, wa innahū lā yażillu man wālait, wa lā ya''izzu man ''ādait, tabārakta rabbanā wa ta''ālait.',
  'Ya Allah, berilah aku petunjuk sebagaimana orang yang Engkau beri petunjuk, berilah aku keselamatan sebagaimana orang yang Engkau beri keselamatan, lindungilah aku sebagaimana orang yang Engkau lindungi, berkahilah apa yang Engkau berikan kepadaku, dan lindungilah aku dari keburukan apa yang Engkau tetapkan. Sesungguhnya Engkau yang menetapkan dan tidak ada yang dapat menetapkan atas-Mu. Tidak akan hina orang yang Engkau lindungi dan tidak akan mulia orang yang Engkau musuhi. Maha Suci Engkau wahai Rabb kami dan Maha Tinggi.',
  'HR. Abu Dawud no. 1425, Tirmidzi no. 464 (shahih)',
  null,
  1,
  ARRAY['qunut', 'witir', 'subuh', 'shalat sunnah']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'shalat-sunnah'),
  'doa-setelah-dhuha',
  'Doa Setelah Shalat Dhuha',
  'رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ',
  'Rabbigfir lī wa tub ''alayya innaka antat-tawwābur-raḥīm.',
  'Ya Rabb-ku, ampunilah aku dan terimalah taubatku. Sesungguhnya Engkau Maha Penerima taubat lagi Maha Penyayang.',
  'HR. Bukhari dalam Al-Adab Al-Mufrad no. 619 (shahih)',
  'Diriwayatkan Aisyah radhiyallahu ''anha bahwa Rasulullah membaca istighfar ini hingga 100 kali setelah shalat Dhuha.',
  100,
  ARRAY['dhuha', 'shalat sunnah', 'istighfar', 'rezeki']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'shalat-sunnah'),
  'doa-shalat-tahajud',
  'Doa Shalat Tahajud (Qiyamul Lail)',
  'اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ الْحَقُّ وَوَعْدُكَ الْحَقُّ وَلِقَاؤُكَ حَقٌّ، اللَّهُمَّ لَكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَإِلَيْكَ أَنَبْتُ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، أَنْتَ إِلَٰهِي لَا إِلَٰهَ إِلَّا أَنْتَ',
  'Allāhumma lakal-ḥamdu anta qayyimus-samāwāti wal-arḍi wa man fīhinn, wa lakal-ḥamdu anta nūrus-samāwāti wal-arḍi wa man fīhinn, wa lakal-ḥamdu antal-ḥaqqu wa wa''dukal-ḥaqqu wa liqā''uka ḥaqq. Allāhumma laka aslamtu, wa bika āmantu, wa ''alaika tawakkaltu, wa ilaika anabtu, fagfir lī mā qaddamtu wa mā akhkhartu, wa mā asrartu wa mā a''lantu, anta ilāhī lā ilāha illā anta.',
  'Ya Allah, bagi-Mu segala puji, Engkau penegak langit dan bumi beserta seluruh isinya. Bagi-Mu segala puji, Engkau cahaya langit dan bumi beserta seluruh isinya. Bagi-Mu segala puji, Engkau Maha Benar, janji-Mu benar, dan pertemuan dengan-Mu benar. Ya Allah, kepada-Mu aku berserah diri, kepada-Mu aku beriman, kepada-Mu aku bertawakkal, dan kepada-Mu aku kembali. Maka ampunilah dosaku yang telah lalu maupun yang akan datang, yang aku sembunyikan maupun yang aku tampakkan. Engkaulah sesembahanku, tiada sesembahan selain Engkau.',
  'HR. Bukhari no. 1120, Muslim no. 769 (ringkas)',
  null,
  1,
  ARRAY['tahajud', 'malam', 'shalat sunnah', 'qiyamul lail']::text[],
  4,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'bulan-ramadan'),
  'niat-puasa-ramadan',
  'Niat Puasa Ramadan',
  'نَوَيْتُ صَوْمَ غَدٍ عَنْ أَدَاءِ فَرْضِ شَهْرِ رَمَضَانَ هَٰذِهِ السَّنَةِ لِلَّهِ تَعَالَىٰ',
  'Nawaitu ṣauma gadin ''an adā''i farḍi syahri Ramaḍāna hāżihis-sanati lillāhi ta''ālā.',
  'Aku berniat berpuasa esok hari untuk menunaikan kewajiban bulan Ramadan tahun ini karena Allah Ta''ala.',
  'Mazhab Syafi''i (niat tempatnya di dalam hati pada malam hari sebelum fajar)',
  null,
  1,
  ARRAY['ramadan', 'puasa', 'niat', 'bulanan']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'bulan-ramadan'),
  'doa-berbuka-puasa',
  'Doa Berbuka Puasa',
  'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',
  'Żahabaẓ-ẓama''u wabtallatil-''urūq, wa ṡabatal-ajru in syā''allāh.',
  'Telah hilang rasa dahaga, telah basah urat-urat (tenggorokan), dan telah tetap pahala, insya Allah.',
  'HR. Abu Dawud no. 2357 (hasan)',
  'Dibaca saat mulai membatalkan puasa (setelah meneguk air/makan kurma).',
  1,
  ARRAY['ramadan', 'buka puasa', 'iftar']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'bulan-ramadan'),
  'doa-lailatul-qadar',
  'Doa Malam Lailatul Qadar',
  'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
  'Allāhumma innaka ''afuwwun tuḥibbul-''afwa fa''fu ''annī.',
  'Ya Allah, sesungguhnya Engkau Maha Pemaaf dan mencintai pemaafan, maka maafkanlah aku.',
  'HR. Tirmidzi no. 3513, Ibnu Majah no. 3850 (shahih)',
  'Diperbanyak pada 10 malam terakhir bulan Ramadan, terutama malam-malam ganjil.',
  1,
  ARRAY['ramadan', 'lailatul qadar', '10 malam terakhir', 'ampunan']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'hari-raya-awal-bulan'),
  'lafadz-takbiran',
  'Lafadz Takbiran Idul Fitri & Idul Adha',
  'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، وَلِلَّهِ الْحَمْدُ',
  'Allāhu akbar, Allāhu akbar, lā ilāha illallāh, wallāhu akbar, Allāhu akbar, wa lillāhil-ḥamd.',
  'Allah Maha Besar, Allah Maha Besar, tiada sesembahan yang berhak disembah selain Allah. Allah Maha Besar, Allah Maha Besar, dan segala puji hanya bagi Allah.',
  'Riwayat Ibnu Mas''ud radhiyallahu ''anhu (Mushannaf Ibnu Abi Syaibah, shahih)',
  null,
  3,
  ARRAY['takbiran', 'idul fitri', 'idul adha', 'hari raya']::text[],
  1,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'hari-raya-awal-bulan'),
  'doa-hari-arafah',
  'Dzikir & Doa Terbaik Hari Arafah (9 Dzulhijjah)',
  'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
  'Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ''alā kulli syai''in qadīr.',
  'Tiada sesembahan yang berhak disembah selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan segala pujian, dan Dia Maha Kuasa atas segala sesuatu.',
  'HR. Tirmidzi no. 3585 (hasan)',
  'Rasulullah bersabda bahwa sebaik-baik doa adalah doa pada hari Arafah, dan sebaik-baik ucapan para nabi adalah kalimat tauhid ini.',
  1,
  ARRAY['arafah', 'dzulhijjah', 'haji', 'idul adha']::text[],
  2,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.prayers (collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order, is_published)
values (
  (select id from public.prayer_collections where slug = 'hari-raya-awal-bulan'),
  'doa-melihat-hilal',
  'Doa Melihat Hilal di Awal Bulan Hijriah',
  'اللَّهُ أَكْبَرُ، اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، وَالتَّوْفِيقِ لِمَا تُحِبُّ رَبَّنَا وَتَرْضَىٰ، رَبُّنَا وَرَبُّكَ اللَّهُ',
  'Allāhu akbar, Allāhumma ahillahū ''alainā bil-amni wal-īmān, was-salāmati wal-islām, wat-taufīqi limā tuḥibbu rabbanā wa tarḍā, rabbunā wa rabbukallāh.',
  'Allah Maha Besar. Ya Allah, tampakkanlah bulan sabit ini kepada kami dengan keamanan dan keimanan, keselamatan dan Islam, serta taufik kepada apa yang Engkau cintai dan ridhai wahai Rabb kami. Rabb kami dan Rabb-mu adalah Allah.',
  'HR. Tirmidzi no. 3451, Ad-Darimi no. 1697 (hasan)',
  null,
  1,
  ARRAY['hilal', 'awal bulan', 'hijriah']::text[],
  3,
  true
)
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  title = excluded.title,
  arabic = excluded.arabic,
  transliteration = excluded.transliteration,
  translation = excluded.translation,
  reference = excluded.reference,
  notes = excluded.notes,
  repeat_count = excluded.repeat_count,
  tags = excluded.tags,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

