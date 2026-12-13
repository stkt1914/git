"use client";

import {
  ChevronRight,
  ExternalLink,
  Languages,
  Network,
  Radio,
  X,
} from "lucide-react";

import { getCategoryVisual } from "@/data/category-config";
import { useDialogDismiss } from "@/hooks/use-dialog-dismiss";
import { useLanguage } from "@/i18n/language-provider";
import { getCategoryLabel } from "@/i18n/messages";
import { formatEventTime, formatLanguageList } from "@/lib/format";
import type { NewsEvent, NewsSource } from "@/types/news";

import { SourceStack } from "./source-stack";

interface EventDetailSheetProps {
  event: NewsEvent;
  events: NewsEvent[];
  onClose: () => void;
  onSelectEvent: (eventId: string) => void;
}

export function EventDetailSheet({
  event,
  events,
  onClose,
  onSelectEvent,
}: EventDetailSheetProps) {
  const { language, t } = useLanguage();
  const visual = getCategoryVisual(event.category);
  const relatedEvents = event.relatedEventIds
    .map((id) => events.find((item) => item.id === id))
    .filter((item): item is NewsEvent => Boolean(item));

  useDialogDismiss(true, onClose);

  return (
    <div
      aria-label={t("eventDetailLabel", { title: event.title })}
      aria-modal="true"
      className="animate-overlay-in fixed inset-0 z-50 flex items-stretch bg-[#01040c]/68 p-2 pt-[max(4rem,calc(env(safe-area-inset-top)+0.75rem))] backdrop-blur-md sm:justify-end sm:p-4"
      data-testid="event-detail"
      role="dialog"
    >
      <button
        type="button"
        aria-label={t("closeEventDetail")}
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        tabIndex={-1}
      />

      <article
        className="event-detail-scroll liquid-panel animate-sheet-in relative h-full max-h-full w-full rounded-[28px] p-5 pb-8 shadow-[0_30px_100px_rgba(0,0,0,0.5)] sm:ml-auto sm:w-[480px] sm:p-6 sm:pb-9"
        key={event.id}
        data-testid="event-detail-scroll"
      >
        <div className="sticky -top-5 z-10 -mx-5 -mt-5 mb-3 flex items-center justify-between border-b border-white/10 bg-[#101e33]/95 px-4 py-2 backdrop-blur-xl sm:-top-6">
          <div className="flex items-center gap-2">
            <span
              className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold"
              style={{
                backgroundColor: visual.soft,
                borderColor: `${visual.accent}32`,
                color: visual.accent,
              }}
            >
              <visual.icon className="size-3" strokeWidth={1.8} />
              {getCategoryLabel(event.category, language)}
            </span>
            <span className="rounded-full border border-amber-200/16 bg-amber-200/8 px-2.5 py-1 text-[10px] text-amber-100/70">
              {event.isDemo ? t("demoEvent") : t("backendEvent")}
            </span>
          </div>
          <button
            type="button"
            aria-label={t("closeEventDetail")}
            className="grid size-11 place-items-center rounded-full border border-white/8 bg-white/[0.04] text-white/70 transition hover:bg-white/10 hover:text-white"
            onClick={onClose}
            title={t("close")}
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        <h2 className="text-[25px] leading-[1.36] font-semibold text-white/94">
          {event.title}
        </h2>
        <p className="mt-3 text-[15px] leading-7 text-slate-300">
          {event.summary}
        </p>

        <div className="mt-5 grid grid-cols-3 divide-x divide-white/8 rounded-[18px] border border-white/8 bg-black/12 py-3">
          <DetailMetric value={event.sourceCount} label={t("sources")} />
          <DetailMetric value={event.reportCount} label={t("reports")} />
          <DetailMetric value={event.languages.length} label={t("languages")} />
        </div>

        <div className="mt-6 flex items-center gap-2 border-b border-white/8 pb-3">
          <Network aria-hidden="true" className="size-4 text-emerald-200/70" />
          <h3 className="text-sm font-semibold text-white/78">
            {t("eventRelations")}
          </h3>
          <span className="ml-auto text-[10px] text-white/60">
            {t("updated", {
              time: formatEventTime(event.updatedAt, language),
            })}
          </span>
        </div>

        {event.relationSteps.length > 0 ? (
          <ol className="mt-4 space-y-0">
            {event.relationSteps.map((step, index) => (
              <li key={step.id} className="relative flex gap-3 pb-5 last:pb-0">
                {index < event.relationSteps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-3 bottom-0 left-[5px] w-px bg-white/10"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="relative mt-1 size-[11px] shrink-0 rounded-full border-2 border-[#0a1714]"
                  style={{ backgroundColor: visual.accent }}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-white/30 tabular-nums">
                      {step.at}
                    </span>
                    <p className="text-xs font-medium text-white/68">
                      {step.title}
                    </p>
                  </div>
                  <p className="mt-1 text-[11px] leading-5 text-white/36">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-4 rounded-[16px] border border-white/7 bg-white/[0.03] px-3 py-3 text-[11px] leading-5 text-white/36">
            {t("backendNoRelations")}
          </p>
        )}

        <div className="mt-6 flex items-center gap-2 border-b border-white/8 pb-3">
          <Radio aria-hidden="true" className="size-4 text-sky-200/70" />
          <h3 className="text-sm font-semibold text-white/78">
            {t("sourceTrace")}
          </h3>
          <span className="ml-auto text-[10px] text-white/60">
            {t("sourceCount", { count: event.sourceCount })}
          </span>
        </div>

        {event.sources.length > 0 ? (
          <div className="mt-3 space-y-2">
            {event.sources.map((source) => (
              <SourceTraceItem key={source.id} source={source} />
            ))}
            <p className="px-1 pt-1 text-[9px] leading-4 text-white/24">
              {event.isDemo ? t("demoNoLinks") : t("rssNotice")}
            </p>
          </div>
        ) : (
          <p className="mt-4 text-[11px] leading-5 text-white/36">
            {t("noSourceDetails")}
          </p>
        )}

        <div className="mt-6 flex items-center gap-2 border-b border-white/8 pb-3">
          <Languages aria-hidden="true" className="size-4 text-amber-200/70" />
          <h3 className="text-sm font-semibold text-white/78">
            {t("relatedEvents")}
          </h3>
          <span className="ml-auto text-[10px] text-white/60">
            {formatLanguageList(event.languages, language)}
          </span>
        </div>

        {relatedEvents.length > 0 ? (
          <div className="mt-3 space-y-2">
            {relatedEvents.map((relatedEvent) => (
              <button
                key={relatedEvent.id}
                type="button"
                className="flex w-full items-center gap-3 rounded-[16px] border border-white/7 bg-white/[0.025] px-3 py-3 text-left transition hover:bg-white/[0.055]"
                onClick={() => onSelectEvent(relatedEvent.id)}
              >
                <SourceStack
                  sources={relatedEvent.sources}
                  sourceCount={relatedEvent.sourceCount}
                />
                <span className="min-w-0 flex-1 truncate text-[11px] text-white/56">
                  {relatedEvent.title}
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-white/24"
                />
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-[11px] leading-5 text-white/36">
            {t("noRelatedEvents")}
          </p>
        )}
      </article>
    </div>
  );
}

function SourceTraceItem({ source }: { source: NewsSource }) {
  const { t } = useLanguage();
  const content = (
    <>
      <span className="grid size-8 shrink-0 place-items-center rounded-[11px] border border-white/10 bg-white/[0.055] text-[11px] font-semibold text-white/70">
        {source.shortName}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-medium text-white/68">
          {source.name}
        </p>
        <p className="mt-0.5 text-[9px] text-white/60">
          {source.region} · {source.language}
        </p>
      </div>
    </>
  );

  if (source.originalUrl) {
    return (
      <a
        className="flex items-center gap-3 rounded-[16px] border border-sky-200/12 bg-sky-200/[0.035] px-3 py-2.5 transition hover:border-sky-200/22 hover:bg-sky-200/[0.065]"
        href={source.originalUrl}
        rel="noreferrer"
        target="_blank"
      >
        {content}
        <span className="flex shrink-0 items-center gap-1 rounded-full border border-sky-200/14 bg-sky-200/8 px-2 py-1 text-[8px] text-sky-100/65">
          {t("original")}
          <ExternalLink aria-hidden="true" className="size-2.5" />
        </span>
      </a>
    );
  }

  return (
    <div className="flex items-center gap-3 rounded-[16px] border border-white/7 bg-white/[0.025] px-3 py-2.5">
      {content}
      <span className="shrink-0 rounded-full border border-amber-200/12 bg-amber-200/6 px-2 py-0.5 text-[8px] text-amber-100/50">
        {t("demo")}
      </span>
    </div>
  );
}

function DetailMetric({ value, label }: { value: number; label: string }) {
  return (
    <div className="px-2 text-center">
      <p className="text-lg font-semibold text-white/88 tabular-nums">
        {value}
      </p>
      <p className="mt-0.5 text-[9px] tracking-[0.08em] text-white/60">
        {label}
      </p>
    </div>
  );
}
