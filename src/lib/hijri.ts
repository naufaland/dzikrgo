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
      "Salah satu dari 4 bulan haram. Disunnahkan memperbanyak puasa sunnah, terutama puasa Asyura (10 Muharram). Tidak ada bacaan doa khusus tersendiri di bulan ini.",
  },
  {
    month: 2,
    name: "Safar",
    slug: "safar",
    isSacredMonth: false,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Tidak ada bacaan doa khusus yang disyariatkan tersendiri di bulan Safar. Tetap istiqamah menjaga dzikir pagi-petang dan doa harian.",
  },
  {
    month: 3,
    name: "Rabiul Awal",
    slug: "rabiul-awal",
    isSacredMonth: false,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Tidak ada bacaan doa khusus yang dikhususkan untuk bulan ini. Perbanyak shalawat kepada Nabi ﷺ dan jaga dzikir rutin setiap hari.",
  },
  {
    month: 4,
    name: "Rabiul Akhir",
    slug: "rabiul-akhir",
    isSacredMonth: false,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Tidak ada bacaan doa khusus tersendiri untuk bulan Rabiul Akhir. Jaga konsistensi dzikir pagi, petang, setelah shalat, dan doa aktivitas sehari-hari.",
  },
  {
    month: 5,
    name: "Jumadil Awal",
    slug: "jumadil-awal",
    isSacredMonth: false,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Tidak ada bacaan doa khusus tersendiri untuk bulan Jumadil Awal. Istiqamahkan dzikir rutin harian dan doa dalam setiap aktivitas.",
  },
  {
    month: 6,
    name: "Jumadil Akhir",
    slug: "jumadil-akhir",
    isSacredMonth: false,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Tidak ada bacaan doa khusus tersendiri untuk bulan Jumadil Akhir. Tetap jaga dzikir rutin harian menjelang masuknya bulan haram Rajab.",
  },
  {
    month: 7,
    name: "Rajab",
    slug: "rajab",
    isSacredMonth: true,
    collectionSlug: "bulan-rajab",
    ctaLabel: "Baca Doa Bulan Rajab",
    highlightNote:
      "Salah satu dari 4 bulan haram yang dimuliakan Allah. Dianjurkan memperbanyak istighfar, taubat, dan doa persiapan menuju Ramadan.",
  },
  {
    month: 8,
    name: "Sya'ban",
    slug: "syaban",
    isSacredMonth: false,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Bulan diangkatnya amal; Rasulullah ﷺ banyak berpuasa sunnah di bulan ini. Tidak ada bacaan doa khusus tersendiri — perbanyak istighfar dan doa umum menuju Ramadan.",
  },
  {
    month: 9,
    name: "Ramadan",
    slug: "ramadan",
    isSacredMonth: false,
    collectionSlug: "bulan-ramadan",
    ctaLabel: "Baca Doa Ramadan",
    highlightNote:
      "Bulan diwajibkannya puasa dan diturunkannya Al-Qur'an. Disunnahkan membaca doa berbuka puasa serta memperbanyak doa malam Lailatul Qadar di 10 malam terakhir.",
  },
  {
    month: 10,
    name: "Syawal",
    slug: "syawal",
    isSacredMonth: false,
    collectionSlug: "hari-raya-awal-bulan",
    ctaLabel: "Lihat Takbiran Idul Fitri",
    highlightNote:
      "Diawali hari raya Idul Fitri dengan sunnah mengumandangkan takbir, dilanjutkan anjuran puasa sunnah enam hari di bulan Syawal.",
  },
  {
    month: 11,
    name: "Dzulqa'dah",
    slug: "dzulqadah",
    isSacredMonth: true,
    collectionSlug: null,
    ctaLabel: null,
    highlightNote:
      "Salah satu dari 4 bulan haram yang dimuliakan Allah. Tidak ada bacaan doa khusus tersendiri — jaga lisan, jauhi maksiat, dan perbanyak dzikir rutin.",
  },
  {
    month: 12,
    name: "Dzulhijjah",
    slug: "dzulhijjah",
    isSacredMonth: true,
    collectionSlug: "hari-raya-awal-bulan",
    ctaLabel: "Baca Doa Arafah & Takbiran",
    highlightNote:
      "Bulan haram dengan 10 hari terbaik; disunnahkan memperbanyak dzikir Hari Arafah (9 Dzulhijjah) serta takbiran Idul Adha dan hari Tasyrik.",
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
