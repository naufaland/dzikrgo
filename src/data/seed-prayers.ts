import type { PrayerCollection, PrayerItem } from "@/types/prayer";
import { RUTIN_COLLECTIONS, RUTIN_PRAYERS } from "./rutin";
import { AKTIVITAS_COLLECTIONS, AKTIVITAS_PRAYERS } from "./aktivitas";
import { SITUASIONAL_COLLECTIONS, SITUASIONAL_PRAYERS } from "./situasional";
import { IBADAH_MOMEN_COLLECTIONS, IBADAH_MOMEN_PRAYERS } from "./ibadah-momen";

export const SEED_COLLECTIONS: PrayerCollection[] = [
  ...RUTIN_COLLECTIONS,
  ...AKTIVITAS_COLLECTIONS,
  ...SITUASIONAL_COLLECTIONS,
  ...IBADAH_MOMEN_COLLECTIONS,
];

export const SEED_PRAYERS: PrayerItem[] = [
  ...RUTIN_PRAYERS,
  ...AKTIVITAS_PRAYERS,
  ...SITUASIONAL_PRAYERS,
  ...IBADAH_MOMEN_PRAYERS,
];
