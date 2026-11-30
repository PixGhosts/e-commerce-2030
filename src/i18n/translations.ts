import type { Dict, Lang } from "./types";
import { uz } from "./uz";
import { ru } from "./ru";
import { en } from "./en";
import { ko } from "./ko";
export const translations: Record<Lang, Dict> = { uz, ru, en, ko };
export * from "./types";
