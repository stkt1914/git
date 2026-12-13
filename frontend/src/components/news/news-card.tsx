import type { CSSProperties } from "react";

import { Bookmark, ChevronRight } from "lucide-react";

import { getCategoryVisual } from "@/data/category-config";
import { useLanguage } from "@/i18n/language-provider";
import { getCategoryLabel } from "@/i18n/messages";
import { cn } from "@/lib/cn";
import { formatEventTime, formatEventDate } from "@/lib/format";
import type { NewsEvent } from "@/types/news";

import { SourceStack } from "./source-stack";

interface NewsCardProps {
  event: NewsEvent;
  index: number;
  followed: boolean;
  onOpen: (eventId: string) => void;
  onToggleFollow: (eventId: string) => void;
}

export function NewsCard({
  event,
  index,
  followed,
  onOpen,
  onToggleFollow,
}: NewsCardProps) {
  const { language, t } = useLanguage();
  const visual = getCategoryVisual(event.category);

  return (
    <article
      className="news-card liquid-panel animate-card-in relative overflow-hidden rounded-[20px]"
      data-testid="news-card"
      style={
        {
          "--card-accent": visual.accent,
          "--card-soft": visual.soft,
          "--delay": `${Math.min(index, 4) * 45}ms`,
        } as CSSProperties
      }
    >
      <div className="flex min-h-13 items-center gap-2 pr-1.5 pl-4 text-xs text-slate-400">
        <span
          className="flex items-center gap-1.5 rounded-lg px-2 py-1 font-semibold"
          style={{ backgroundColor: visual.soft, color: visual.accent }}
        >
          <visual.icon aria-hidden className="size-3.5" />
          {getCategoryLabel(event.category, language)}
        </span>
        <time dateTime={event.publishedAt} className="tabular-nums">
          {!event.isDemo && formatEventDate(event.publishedAt, language)}{" "}
          {formatEventTime(event.publishedAt, language)}
        </time>
        <span className="text-[11px]">
          · {event.isDemo ? t("demo") : t("api")}
        </span>
        <button
          type="button"
          aria-label={
            followed
              ? t("unfollowEvent", { title: event.title })
              : t("followEvent", { title: event.title })
          }
          aria-pressed={followed}
          className={cn(
            "relative z-10 ml-auto grid size-11 shrink-0 place-items-center rounded-full transition active:bg-white/10",
            followed ? "text-cyan-300" : "text-slate-400 hover:text-white",
          )}
          data-testid={`follow-${event.id}`}
          onClick={() => onToggleFollow(event.id)}
          title={followed ? t("unfollow") : t("follow")}
        >
          <Bookmark
            aria-hidden
            className="size-5"
            fill={followed ? "currentColor" : "none"}
            strokeWidth={1.75}
          />
        </button>
      </div>
      <h2 className="px-4 text-[18px] leading-[1.48] font-semibold text-slate-50">
        <button
          type="button"
          aria-label={t("viewEvent", { title: event.title })}
          className="text-left after:absolute after:inset-0"
          data-testid="open-event"
          onClick={() => onOpen(event.id)}
        >
          {event.title}
        </button>
      </h2>
      {event.summary && event.summary !== event.title && (
        <p className="mt-2 line-clamp-3 px-4 text-sm leading-[1.65] text-[#b4c3d8]">
          {event.summary}
        </p>
      )}
      <div className="mx-4 mt-3 flex min-h-13 items-center justify-between gap-2 border-t border-white/10 py-2.5">
        <SourceStack sources={event.sources} sourceCount={event.sourceCount} />
        <span className="flex shrink-0 items-center gap-0.5 text-xs text-sky-300">
          {event.sourceCount > 1
            ? t("reportCount", { count: event.reportCount })
            : t("sourceTrace")}
          <ChevronRight aria-hidden className="size-4" />
        </span>
      </div>
    </article>
  );
}
