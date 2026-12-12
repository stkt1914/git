import type { Language } from "@/i18n/messages";

const LANGUAGE_NAMES: Record<Language, Record<string, string>> = {
  zh: {
    zh: "中文",
    en: "英语",
    fr: "法语",
    de: "德语",
    ja: "日语",
    es: "西班牙语",
    ar: "阿拉伯语",
    ru: "俄语",
    中文: "中文",
    英语: "英语",
    法语: "法语",
    德语: "德语",
    日语: "日语",
    西班牙语: "西班牙语",
    阿拉伯语: "阿拉伯语",
    俄语: "俄语",
  },
  en: {
    zh: "Chinese",
    en: "English",
    fr: "French",
    de: "German",
    ja: "Japanese",
    es: "Spanish",
    ar: "Arabic",
    ru: "Russian",
    中文: "Chinese",
    英语: "English",
    法语: "French",
    德语: "German",
    日语: "Japanese",
    西班牙语: "Spanish",
    阿拉伯语: "Arabic",
    俄语: "Russian",
  },
};

export function formatEventTime(
  value: string,
  language: Language = "zh",
): string {
  return new Intl.DateTimeFormat(language === "en" ? "en-US" : "zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Shanghai",
  }).format(new Date(value));
}

export function formatEventDate(
  value: string,
  language: Language = "zh",
): string {
  return new Intl.DateTimeFormat(language === "en" ? "en-US" : "zh-CN", {
    month: "short",
    day: "numeric",
    timeZone: "Asia/Shanghai",
  }).format(new Date(value));
}

export function formatLanguageList(
  languages: string[],
  language: Language = "zh",
): string {
  return languages
    .map((item) => LANGUAGE_NAMES[language][item] ?? item)
    .join(" / ");
}

export function formatRelationLabel(label: string, language: Language): string {
  if (language === "zh") {
    return label;
  }

  const mediaMatch = label.match(/(\d+)\s*家媒体关联\s*·\s*(\d+)\s*种语言/);
  if (mediaMatch) {
    return `${mediaMatch[1]} media · ${mediaMatch[2]} languages`;
  }

  if (label.includes("单来源报道")) {
    return "Single-source report · awaiting event clustering";
  }

  return label;
}
