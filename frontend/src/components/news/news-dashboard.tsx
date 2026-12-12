"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { Radio } from "lucide-react";

import { useFollowedEvents } from "@/hooks/use-followed-events";
import { useLanguage } from "@/i18n/language-provider";
import { getCategoryLabel } from "@/i18n/messages";
import { createDemoFeedState, requestNewsFeed } from "@/lib/api";
import { formatEventDate } from "@/lib/format";
import type { FeedState, FeedTab, NewsCategoryFilter } from "@/types/news";

import { CategoryPanel } from "./category-panel";
import { EventDetailSheet } from "./event-detail-sheet";
import { NewsFeed } from "./news-feed";
import { SearchSheet } from "./search-sheet";
import { TopBar } from "./top-bar";

export function NewsDashboard() {
  const { language, t } = useLanguage();
  const [feed, setFeed] = useState<FeedState>(() => createDemoFeedState());
  const [activeTab, setActiveTab] = useState<FeedTab>("recommended");
  const [selectedCategory, setSelectedCategory] =
    useState<NewsCategoryFilter>("全部");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const { followedIds, toggleFollow } = useFollowedEvents();

  useEffect(() => {
    let active = true;

    requestNewsFeed().then((nextFeed) => {
      if (active) {
        setFeed(nextFeed);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const visibleEvents = useMemo(() => {
    if (activeTab === "following") {
      return feed.items.filter((event) => followedIds.includes(event.id));
    }

    if (selectedCategory === "全部") {
      return feed.items;
    }

    return feed.items.filter((event) => event.category === selectedCategory);
  }, [activeTab, feed.items, followedIds, selectedCategory]);

  const selectedEvent =
    feed.items.find((event) => event.id === selectedEventId) ?? null;
  const dateLabel = feed.items[0]
    ? formatEventDate(feed.items[0].publishedAt, language)
    : t("today");

  const closeDetail = useCallback(() => setSelectedEventId(null), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  function openSearch() {
    setCategoryOpen(false);
    setSearchOpen(true);
  }

  function handleSearchSelect(eventId: string) {
    setSearchOpen(false);
    setSelectedEventId(eventId);
  }

  function handleTabChange(tab: FeedTab) {
    if (tab === "recommended") {
      setActiveTab("recommended");
      setCategoryOpen(activeTab === "recommended" ? !categoryOpen : true);
      return;
    }

    setActiveTab("following");
    setCategoryOpen(false);
  }

  function handleCategorySelect(category: NewsCategoryFilter) {
    setSelectedCategory(category);
    setCategoryOpen(false);
  }

  const heading = activeTab === "following" ? t("myFollowing") : t("todayHot");
  const kicker =
    activeTab === "following"
      ? t("watchlistKicker")
      : `${t("dailySignal")} / ${
          selectedCategory === "全部"
            ? t("allTypesShort")
            : getCategoryLabel(selectedCategory, language)
        }`;

  return (
    <div className="min-h-full">
      <div className="sticky top-0 z-40 px-2.5 pt-[max(0.65rem,env(safe-area-inset-top))]">
        <div className="mx-auto w-full max-w-[376px]">
          <TopBar
            activeTab={activeTab}
            categoryOpen={categoryOpen}
            onTabChange={handleTabChange}
            onSearchOpen={openSearch}
          />
          <CategoryPanel
            open={activeTab === "recommended" && categoryOpen}
            selected={selectedCategory}
            onSelect={handleCategorySelect}
          />
        </div>
      </div>

      <main className="mx-auto w-full max-w-[376px] px-2.5 pt-1.5 pb-10">
        <div>
          <section aria-labelledby="feed-heading">
            <div className="flex items-start justify-between gap-3 px-1 pt-2 pb-3">
              <div>
                <p className="text-[9px] font-medium tracking-[0.18em] text-white/30 uppercase">
                  {kicker} ·{" "}
                  {feed.mode === "demo"
                    ? t("demoDataNonRealtime")
                    : feed.mode === "snapshot"
                      ? t("snapshotNonRealtime")
                      : t("apiData")}
                </p>
                <h1
                  id="feed-heading"
                  className="mt-1 text-[26px] font-semibold tracking-normal text-white/94"
                  data-testid="feed-heading"
                >
                  {heading}
                </h1>
              </div>
              <div
                className="shrink-0 pb-0.5 text-right"
                data-testid="data-mode-label"
              >
                <p className="text-[10px] text-white/40">
                  {feed.mode === "demo"
                    ? t("demoSampleDay")
                    : feed.mode === "snapshot"
                      ? t("collectionSnapshot")
                      : t("latestUpdate")}{" "}
                  · {dateLabel}
                </p>
                <p className="mt-1 flex items-center justify-end gap-1.5 text-[10px] text-white/28">
                  <Radio aria-hidden="true" className="size-3" />
                  {t("eventsCount", { count: visibleEvents.length })}
                </p>
              </div>
            </div>

            <NewsFeed
              events={visibleEvents}
              followedIds={followedIds}
              onOpen={setSelectedEventId}
              onToggleFollow={toggleFollow}
              selectedCategory={selectedCategory}
              tab={activeTab}
            />
          </section>
        </div>
      </main>

      {searchOpen && (
        <SearchSheet
          events={feed.items}
          mode={feed.mode}
          onClose={closeSearch}
          onSelectEvent={handleSearchSelect}
        />
      )}

      {selectedEvent && (
        <EventDetailSheet
          event={selectedEvent}
          events={feed.items}
          onClose={closeDetail}
          onSelectEvent={setSelectedEventId}
        />
      )}
    </div>
  );
}
