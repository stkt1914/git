"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { Radio, X } from "lucide-react";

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
  const dashboard = useRef<HTMLDivElement>(null);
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
    dashboard.current?.parentElement?.scrollTo(0, 0);
    if (tab === "recommended") {
      setActiveTab("recommended");
      setCategoryOpen(activeTab === "recommended" ? !categoryOpen : true);
      return;
    }

    setActiveTab("following");
    setCategoryOpen(false);
  }

  function handleCategorySelect(category: NewsCategoryFilter) {
    dashboard.current?.parentElement?.scrollTo(0, 0);
    setSelectedCategory(category);
    setCategoryOpen(false);
  }

  const heading = activeTab === "following" ? t("myFollowing") : t("todayHot");
  return (
    <div className="min-h-full" ref={dashboard}>
      <div className="sticky top-0 z-40 bg-[#091932]/80 px-3.5 pt-[max(0.65rem,env(safe-area-inset-top))] pb-2 backdrop-blur-xl">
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

      <main className="mx-auto w-full max-w-[420px] px-3.5 pb-10">
        <div>
          <section aria-labelledby="feed-heading">
            <div className="briefing relative isolate flex min-h-28 flex-col justify-center gap-2 px-1 py-4">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  id="feed-heading"
                  className="text-[26px] leading-tight font-bold"
                  data-testid="feed-heading"
                >
                  {heading}
                </h1>
                {activeTab === "recommended" && selectedCategory !== "全部" && (
                  <button
                    type="button"
                    onClick={() => handleCategorySelect("全部")}
                    className="flex items-center gap-1 rounded-full bg-sky-950 px-3 py-2 text-xs text-sky-200"
                    aria-label={t("allTypes")}
                  >
                    {getCategoryLabel(selectedCategory, language)}
                    <X className="size-3.5" />
                  </button>
                )}
              </div>
              <div
                data-testid="data-mode-label"
                className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-300"
              >
                <span className="sr-only">
                  {feed.mode === "demo"
                    ? t("demoSampleDay")
                    : feed.mode === "snapshot"
                      ? t("collectionSnapshot")
                      : t("latestUpdate")}
                </span>
                <span>{dateLabel}</span>
                <span aria-hidden>·</span>
                <span>{t("eventsCount", { count: visibleEvents.length })}</span>
                <span className="flex items-center gap-1.5 text-sky-200">
                  <Radio className="size-3.5" />
                  {feed.mode === "demo"
                    ? t("demoDataNonRealtime")
                    : feed.mode === "snapshot"
                      ? t("snapshotNonRealtime")
                      : t("apiData")}
                </span>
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
