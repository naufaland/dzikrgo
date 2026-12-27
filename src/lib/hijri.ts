export interface HijriDateInfo {
  day: number;
  month: number; // 1..12
  year: number;
  monthName: string;
  formatted: string;
}

export interface HijriMonthMeta {
  month: number;
  name: string;
  slug: string;
  isSacredMonth: boolean;
  collectionSlug: string | null;
  ctaLabel: string | null;
  highlightNote: string;
}

export const HIJRI_MONTHS: HijriMonthMeta[] = [
  {
    month: 1,
    name: "Muharram",
    slug: "muharram",
    isSacredMonth: true,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Bulan pertama dalam kalender Hijriah sekaligus salah satu dari 4 bulan haram yang dimuliakan Allah. Dikenal dengan keutamaan memperbanyak puasa sunnah, terutama puasa Asyura (10 Muharram).",
  },
  {
    month: 2,
    name: "Safar",
    slug: "safar",
    isSacredMonth: false,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Bulan kedua Hijriah yang dalam Islam memiliki kedudukan baik sama seperti bulan lainnya—bukan bulan kesialan. Momentum tenang untuk menjaga tawakal dan konsistensi ibadah harian.",
  },
  {
    month: 3,
    name: "Rabiul Awal",
    slug: "rabiul-awal",
    isSacredMonth: false,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Bulan ketiga Hijriah yang dikenal dalam sejarah Islam sebagai bulan kelahiran sekaligus hijrahnya Nabi Muhammad ﷺ ke Madinah. Waktu yang indah untuk mengenang sirah beliau dan memperbanyak shalawat.",
  },
  {
    month: 4,
    name: "Rabiul Akhir",
    slug: "rabiul-akhir",
    isSacredMonth: false,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Bulan keempat Hijriah yang secara bahasa bermakna musim semi kedua. Waktu yang baik untuk menjaga ritme dzikir pagi-petang dan terus memperbaiki amal sehari-hari.",
  },
  {
    month: 5,
    name: "Jumadil Awal",
    slug: "jumadil-awal",
    isSacredMonth: false,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Bulan kelima dalam penanggalan Hijriah yang menandai pertengahan awal tahun Islam. Saat yang tepat untuk memperbarui niat dan menjaga istiqamah dalam ketaatan.",
  },
  {
    month: 6,
    name: "Jumadil Akhir",
    slug: "jumadil-akhir",
    isSacredMonth: false,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Bulan keenam yang menutup paruh pertama tahun Hijriah sekaligus menjadi jembatan menuju bulan haram Rajab. Momen tepat untuk bermuhasabah dan menata kesiapan ruhani.",
  },
  {
    month: 7,
    name: "Rajab",
    slug: "rajab",
    isSacredMonth: true,
    collectionSlug: "bulan-rajab",
    ctaLabel: "Baca Doa Bulan Rajab",
    highlightNote:
      "Bulan ketujuh sekaligus salah satu dari 4 bulan haram yang dimuliakan Allah. Dikenal sebagai gerbang persiapan ruhani menuju Ramadan dengan memperbanyak istighfar, taubat, dan amal shalih.",
  },
  {
    month: 8,
    name: "Sya'ban",
    slug: "syaban",
    isSacredMonth: false,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Bulan kedelapan di antara Rajab dan Ramadan yang dikenal sebagai waktu diangkatnya amal kepada Allah. Rasulullah ﷺ banyak berpuasa sunnah di bulan ini sebagai persiapan menyambut Ramadan.",
  },
  {
    month: 9,
    name: "Ramadan",
    slug: "ramadan",
    isSacredMonth: false,
    collectionSlug: "bulan-ramadan",
    ctaLabel: "Baca Doa Ramadan",
    highlightNote:
      "Bulan kesembilan yang paling mulia—bulan diturunkannya Al-Qur'an, diwajibkannya puasa, dan hadirnya malam Lailatul Qadar yang lebih baik dari seribu bulan.",
  },
  {
    month: 10,
    name: "Syawal",
    slug: "syawal",
    isSacredMonth: false,
    collectionSlug: "hari-raya-awal-bulan",
    ctaLabel: "Lihat Takbiran Idul Fitri",
    highlightNote:
      "Bulan kesepuluh yang bermakna peningkatan; diawali hari raya Idul Fitri dengan lantunan takbir kemenangan, lalu dilanjutkan anjuran puasa sunnah enam hari di bulan Syawal.",
  },
  {
    month: 11,
    name: "Dzulqa'dah",
    slug: "dzulqadah",
    isSacredMonth: true,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Bulan kesebelas dan termasuk 4 bulan haram yang secara tradisi menjadi masa tenang persiapan ibadah haji. Momentum mulia untuk menjaga lisan, menjauhi maksiat, dan memperbanyak dzikir.",
  },
  {
    month: 12,
    name: "Dzulhijjah",
    slug: "dzulhijjah",
    isSacredMonth: true,
    collectionSlug: "hari-raya-awal-bulan",
    ctaLabel: "Baca Doa Arafah & Takbiran",
    highlightNote:
      "Bulan penutup tahun Hijriah sekaligus bulan haram tempat berlangsungnya ibadah haji. Sepuluh hari pertamanya adalah hari-hari paling utama untuk beramal, berpuncak pada Hari Arafah dan Idul Adha.",
  },
];

export function getHijriMonthMeta(monthNumber: number): HijriMonthMeta {
  return (
    HIJRI_MONTHS.find((m) => m.month === monthNumber) ?? HIJRI_MONTHS[6]
  );
}

export function getHijriDate(baseDate: Date = new Date(), dayOffset = 0): HijriDateInfo {
  const adjusted = new Date(baseDate.getTime() + dayOffset * 86_400_000);

  const calendars = ["islamic-umalqura", "islamic-civil", "islamic"];
  for (const cal of calendars) {
    try {
      const formatter = new Intl.DateTimeFormat(`en-US-u-ca-${cal}`, {
        day: "numeric",
        month: "numeric",
        year: "numeric",
      });
      const parts = formatter.formatToParts(adjusted);
      const day = Number(parts.find((p) => p.type === "day")?.value ?? 1);
      const month = Number(parts.find((p) => p.type === "month")?.value ?? 7);
      const year = Number(parts.find((p) => p.type === "year")?.value ?? 1448);

      if (
        Number.isFinite(day) &&
        Number.isFinite(month) &&
        month >= 1 &&
        month <= 12 &&
        Number.isFinite(year)
      ) {
        const meta = getHijriMonthMeta(month);
        return {
          day,
          month,
          year,
          monthName: meta.name,
          formatted: `${day} ${meta.name} ${year} H`,
        };
      }
    } catch {
      // Coba kalender berikutnya jika browser tidak mendukung variasi ini
    }
  }

  return {
    day: 1,
    month: 7,
    year: 1448,
    monthName: "Rajab",
    formatted: "1 Rajab 1448 H",
  };
}
