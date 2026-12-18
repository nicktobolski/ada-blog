"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

// Shows an instant as a time of day. The server (and the static HTML) renders
// it in Pacific time, where Ada runs; the browser re-renders it in the
// reader's own timezone. useSyncExternalStore's server snapshot keeps
// hydration consistent, so there's no mismatch warning, and a Pacific reader
// sees no change at all.
//
// If the instant lands on a different calendar day for the reader than the
// post's `date` (late-evening Pacific updates read from Europe or Asia), the
// local date is included so the time isn't misread as being on `date`.
export default function LocalTime({ iso, postDate }: { iso: string; postDate: string }) {
  const text = useSyncExternalStore(
    noopSubscribe,
    () => format(iso, postDate, undefined, undefined),
    () => format(iso, postDate, "en-US", "America/Los_Angeles"),
  );
  const pacific = format(iso, postDate, "en-US", "America/Los_Angeles");

  return (
    <time dateTime={iso} title={`${pacific} (Santa Monica)`}>
      {text}
    </time>
  );
}

function format(
  iso: string,
  postDate: string,
  locale: string | undefined,
  timeZone: string | undefined,
): string {
  const instant = new Date(iso);
  const time = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
    timeZone,
  }).format(instant);

  // en-CA formats as YYYY-MM-DD, directly comparable with frontmatter dates.
  const localDay = new Intl.DateTimeFormat("en-CA", { timeZone }).format(instant);
  if (localDay === postDate) return time;

  const day = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    timeZone,
  }).format(instant);
  return `${day}, ${time}`;
}
