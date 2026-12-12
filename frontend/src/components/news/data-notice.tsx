import { Database, FlaskConical, Radio } from "lucide-react";

import { useLanguage } from "@/i18n/language-provider";
import { getFeedMessage } from "@/i18n/messages";
import { cn } from "@/lib/cn";
import type { FeedMode, FeedSyncState } from "@/types/news";

interface DataNoticeProps {
  mode: FeedMode;
  syncState: FeedSyncState;
}

export function DataNotice({ mode, syncState }: DataNoticeProps) {
  const { language, t } = useLanguage();
  const isDemo = mode === "demo";
  const isSnapshot = mode === "snapshot";

  return (
    <div
      className={cn(
        "liquid-panel flex items-center gap-2.5 rounded-[18px] px-3 py-2.5",
        isDemo
          ? "border-amber-200/18"
          : isSnapshot
            ? "border-sky-200/18"
            : "border-emerald-200/18",
      )}
      data-testid="demo-notice"
      role="status"
    >
      <div
        className={cn(
          "grid size-8 shrink-0 place-items-center rounded-xl border",
          isDemo
            ? "border-amber-200/20 bg-amber-200/10 text-amber-100"
            : isSnapshot
              ? "border-sky-200/20 bg-sky-200/10 text-sky-100"
              : "border-emerald-200/20 bg-emerald-200/10 text-emerald-100",
        )}
      >
        {isDemo ? (
          <FlaskConical aria-hidden="true" className="size-4" />
        ) : isSnapshot ? (
          <Database aria-hidden="true" className="size-4" />
        ) : (
          <Radio aria-hidden="true" className="size-4" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-white">
          {isDemo
            ? t("demoNoticeTitle")
            : isSnapshot
              ? t("snapshotNoticeTitle")
              : t("liveNoticeTitle")}
        </p>
        <p className="mt-0.5 truncate text-[10px] text-white/48">
          {getFeedMessage(mode, syncState, language)}
        </p>
      </div>
      <span
        className={cn(
          "shrink-0 rounded-full border px-2 py-1 text-[9px] font-medium tracking-[0.08em]",
          isDemo
            ? "border-amber-200/16 bg-amber-200/8 text-amber-100/78"
            : isSnapshot
              ? "border-sky-200/16 bg-sky-200/8 text-sky-100/78"
              : "border-emerald-200/16 bg-emerald-200/8 text-emerald-100/78",
        )}
      >
        {syncState === "connected"
          ? "API"
          : syncState === "snapshot"
            ? t("snapshot")
            : syncState === "checking"
              ? t("syncing")
              : t("local")}
      </span>
    </div>
  );
}
