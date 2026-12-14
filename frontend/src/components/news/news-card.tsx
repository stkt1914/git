import { cn } from "@/lib/cn";
import { Bookmark } from "lucide-react";

import { useLanguage } from "@/i18n/language-provider";
import { getCategoryLabel } from "@/i18n/messages";
import { formatEventTime, formatEventDate } from "@/lib/format";
import type { NewsEvent } from "@/types/news";

import { StoryArt } from "./story-art";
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

  return (
    <article data-testid="news-card" className="story animate-card-in">
      <StoryArt category={event.category} lead={index === 0} />
      <div className="story-copy">
        <div className="byline">
          <strong>{getCategoryLabel(event.category, language)}</strong>
          <time dateTime={event.publishedAt}>
            {!event.isDemo && formatEventDate(event.publishedAt, language)}{" "}
            {formatEventTime(event.publishedAt, language)}
          </time>
          <span>{event.isDemo ? t("demo") : t("api")}</span>
        </div>
        <h2>
          <button
            type="button"
            className="text-left after:absolute after:inset-0"
            aria-label={t("viewEvent", { title: event.title })}
            data-testid="open-event"
            onClick={() => onOpen(event.id)}
          >
            {event.title.split(/(?<=，)/u).map((clause, i) => (
              <span className="inline-block max-w-full" key={i}>
                {clause}
              </span>
            ))}
          </button>
        </h2>
        {index === 0 && event.summary && event.summary !== event.title && (
          <p>{event.summary}</p>
        )}
        <footer>
          <span>{t("sourceCount", { count: event.sourceCount })}</span>
          <span>{t("reportCount", { count: event.reportCount })}</span>
          <button
            type="button"
            aria-label={
              followed
                ? t("unfollowEvent", { title: event.title })
                : t("followEvent", { title: event.title })
            }
            aria-pressed={followed}
            className={cn(
              "relative z-10 ml-auto grid size-11 shrink-0 place-items-center rounded-full transition active:bg-black/5",
              followed ? "text-[#bd3525]" : "text-stone-600 hover:text-red-800",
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
        </footer>
      </div>
    </article>
  );
}
