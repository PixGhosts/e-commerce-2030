import type { Dict, Lang } from "./types";
import { uz } from "./uz";
import { ru } from "./ru";
import { en } from "./en";
import { kaa } from "./kaa";
import { ko } from "./ko";
export const translations: Record<Lang, Dict> = { uz, ru, en, kaa, ko };
export * from "./types";
