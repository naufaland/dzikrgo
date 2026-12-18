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
  highlightNote: string;
}

export const HIJRI_MONTHS: HijriMonthMeta[] = [
  {
    month: 1,
    name: "Muharram",
    slug: "muharram",
    isSacredMonth: true,
    collectionSlug: "hari-raya-awal-bulan",
    highlightNote: "Salah satu bulan haram; disunnahkan puasa Asyura & doa awal bulan.",
  },
  {
    month: 2,
    name: "Safar",
    slug: "safar",
    isSacredMonth: false,
    collectionSlug: "hari-raya-awal-bulan",
    highlightNote: "Perbanyak dzikir pagi-petang dan doa awal bulan Hijriah.",
  },
  {
    month: 3,
    name: "Rabiul Awal",
    slug: "rabiul-awal",
    isSacredMonth: false,
    collectionSlug: "hari-raya-awal-bulan",
    highlightNote: "Perbanyak shalawat kepada Nabi Muhammad shallallahu 'alaihi wa sallam.",
  },
  {
    month: 4,
    name: "Rabiul Akhir",
    slug: "rabiul-akhir",
    isSacredMonth: false,
    collectionSlug: "hari-raya-awal-bulan",
    highlightNote: "Jaga konsistensi dzikir harian dan doa aktivitas sehari-hari.",
  },
  {
    month: 5,
    name: "Jumadil Awal",
    slug: "jumadil-awal",
    isSacredMonth: false,
    collectionSlug: "hari-raya-awal-bulan",
    highlightNote: "Istiqamah dengan dzikir rutin pagi, petang, dan setelah shalat.",
  },
  {
    month: 6,
    name: "Jumadil Akhir",
    slug: "jumadil-akhir",
    isSacredMonth: false,
    collectionSlug: "hari-raya-awal-bulan",
    highlightNote: "Menjelang bulan haram Rajab; persiapkan hati dengan istighfar.",
  },
  {
    month: 7,
    name: "Rajab",
    slug: "rajab",
    isSacredMonth: true,
    collectionSlug: "bulan-rajab",
    highlightNote: "Bulan haram yang mulia; gerbang persiapan ruhani menuju Ramadan.",
  },
  {
    month: 8,
    name: "Sya'ban",
    slug: "syaban",
    isSacredMonth: false,
    collectionSlug: "bulan-rajab",
    highlightNote: "Bulan diangkatnya amal; perbanyak puasa sunnah, istighfar & doa menuju Ramadan.",
  },
  {
    month: 9,
    name: "Ramadan",
    slug: "ramadan",
    isSacredMonth: false,
    collectionSlug: "bulan-ramadan",
    highlightNote: "Bulan penuh keberkahan, puasa, tilawah, dan malam Lailatul Qadar.",
  },
  {
    month: 10,
    name: "Syawal",
    slug: "syawal",
    isSacredMonth: false,
    collectionSlug: "hari-raya-awal-bulan",
    highlightNote: "Bulan kemenangan Idul Fitri dan puasa sunnah enam hari di bulan Syawal.",
  },
  {
    month: 11,
    name: "Dzulqa'dah",
    slug: "dzulqadah",
    isSacredMonth: true,
    collectionSlug: "hari-raya-awal-bulan",
    highlightNote: "Salah satu bulan haram yang mulia; jaga lisan dan perbanyak dzikir.",
  },
  {
    month: 12,
    name: "Dzulhijjah",
    slug: "dzulhijjah",
    isSacredMonth: true,
    collectionSlug: "hari-raya-awal-bulan",
    highlightNote: "10 hari terbaik, Hari Arafah (9 Dzulhijjah), takbiran & Idul Adha.",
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
