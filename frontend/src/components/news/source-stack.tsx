"use client";

import { useLanguage } from "@/i18n/language-provider";
import type { NewsSource } from "@/types/news";

interface SourceStackProps {
  sources: NewsSource[];
  sourceCount: number;
}

const AVATAR_COLORS = ["#047e80", "#a65c34", "#365cac", "#a0486a", "#6452a4"];

export function SourceStack({ sources, sourceCount }: SourceStackProps) {
  const { language, t } = useLanguage();
  const visibleSources = sources.slice(0, 3);
  const sourceNames =
    sources.length > 0
      ? sources
          .map((source) => source.name)
          .join(language === "en" ? ", " : "、")
      : t("sourceCount", { count: sourceCount });

  return (
    <div className="flex min-w-0 items-center gap-2" title={sourceNames}>
      <div className="flex shrink-0 -space-x-1.5">
        {visibleSources.map((source, index) => (
          <span
            key={source.id}
            className="grid size-6 place-items-center rounded-full border border-[#132137] text-[9px] font-semibold text-white/90"
            style={{
              backgroundColor:
                AVATAR_COLORS[
                  source.shortName.charCodeAt(0) % AVATAR_COLORS.length
                ],
              zIndex: visibleSources.length - index,
            }}
            title={`${source.name} · ${source.region}`}
          >
            {Array.from(source.shortName).slice(0, 2).join("")}
          </span>
        ))}
      </div>
      <span className="text-xs leading-4 font-medium text-slate-300">
        {sources.length > 0
          ? language === "en"
            ? `${sources[0].name}${
                sourceCount > 1 ? ` +${sourceCount - 1} more` : ""
              }`
            : `${sources[0].name}${sourceCount > 1 ? ` 等 ${sourceCount} 家` : ""}`
          : t("sourceCount", { count: sourceCount })}
      </span>
    </div>
  );
}
