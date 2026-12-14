"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { X } from "lucide-react";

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
      <div className="masthead">
        <div className="brand">
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden>
            <path
              fill="currentColor"
              d="M0 0H30L25 7H0ZM0 30L15 9H24L9 30ZM0 9H12L0 26ZM15 30L20 23H30V30Z"
            />
          </svg>
          {language === "zh" ? "智览时政" : "Zhilan"}
          <small>
            ZHILAN
            <br />
            PRESS
          </small>
          <time>{dateLabel}</time>
        </div>
      </div>
      <div className="navigation sticky top-0 z-40">
        <div className="page-width">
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

      <main className="page-width pb-10">
        <div>
          <section aria-labelledby="feed-heading">
            <div className="briefing">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  id="feed-heading"
                  className="font-bold"
                  data-testid="feed-heading"
                >
                  {heading}
                </h1>
                {activeTab === "recommended" && selectedCategory !== "全部" && (
                  <button
                    type="button"
                    onClick={() => handleCategorySelect("全部")}
                    className="flex items-center gap-1 text-xs text-red-800"
                    aria-label={t("allTypes")}
                  >
                    {getCategoryLabel(selectedCategory, language)}
                    <X className="size-3.5" />
                  </button>
                )}
              </div>
              <div data-testid="data-mode-label" className="issue-info">
                <span className="sr-only">
                  {feed.mode === "demo"
                    ? t("demoSampleDay")
                    : feed.mode === "snapshot"
                      ? t("collectionSnapshot")
                      : t("latestUpdate")}
                </span>
                <span>{t("eventsCount", { count: visibleEvents.length })}</span>
                <span>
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
