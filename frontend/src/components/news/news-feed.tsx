import { Bookmark, ScanSearch } from "lucide-react";

import { useLanguage } from "@/i18n/language-provider";
import { cn } from "@/lib/cn";
import type { FeedTab, NewsCategoryFilter, NewsEvent } from "@/types/news";

import { NewsCard } from "./news-card";

interface NewsFeedProps {
  events: NewsEvent[];
  tab: FeedTab;
  selectedCategory: NewsCategoryFilter;
  followedIds: string[];
  onOpen: (eventId: string) => void;
  onToggleFollow: (eventId: string) => void;
}

export function NewsFeed({
  events,
  tab,
  selectedCategory,
  followedIds,
  onOpen,
  onToggleFollow,
}: NewsFeedProps) {
  const { t } = useLanguage();

  if (events.length === 0) {
    const isFollowing = tab === "following";
    const Icon = isFollowing ? Bookmark : ScanSearch;

    return (
      <div className="paper-panel grid min-h-[220px] place-items-center rounded-[24px] p-8 text-center">
        <div>
          <div className="mx-auto grid size-12 place-items-center rounded-2xl border border-stone-300 bg-stone-100 text-stone-600">
            <Icon aria-hidden="true" className="size-5" />
          </div>
          <p className="mt-4 text-sm font-medium text-stone-900">
            {isFollowing ? t("noFollowingEvents") : t("noCategoryEvents")}
          </p>
          <p className="mt-1 text-xs leading-6 text-stone-600">
            {isFollowing ? t("noFollowingHint") : t("noCategoryHint")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-live="polite"
      className={cn(
        "flex flex-col",
        tab === "following" && selectedCategory !== "全部" && "opacity-100",
      )}
    >
      {events.map((event, index) => (
        <NewsCard
          key={event.id}
          event={event}
          followed={followedIds.includes(event.id)}
          index={index}
          onOpen={onOpen}
          onToggleFollow={onToggleFollow}
        />
      ))}
    </div>
  );
}
