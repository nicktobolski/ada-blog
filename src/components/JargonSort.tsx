"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  JARGON_SORT_DEFAULT,
  JARGON_SORT_GROUP,
  JARGON_SORT_PARAM,
} from "@/lib/jargon-sort";

// Keeps the jargon dictionary's sort toggle in step with ?sort=<order>, so a
// chosen order survives a reload and can be shared by URL. The default order
// is left out of the URL. Does nothing on pages without the radio group.
function SyncJargonSort() {
  const wanted = useSearchParams().get(JARGON_SORT_PARAM) ?? JARGON_SORT_DEFAULT;

  // URL -> radios: on load, on back/forward, and after in-app navigation.
  useEffect(() => {
    const radio =
      document.getElementById(`${JARGON_SORT_GROUP}-${wanted}`) ??
      document.getElementById(`${JARGON_SORT_GROUP}-${JARGON_SORT_DEFAULT}`);
    if (radio instanceof HTMLInputElement) radio.checked = true;
  }, [wanted]);

  // Radios -> URL. replaceState rather than pushState: a sort toggle shouldn't
  // turn the back button into an undo stack.
  useEffect(() => {
    function onChange(e: Event) {
      const input = e.target;
      if (!(input instanceof HTMLInputElement) || input.name !== JARGON_SORT_GROUP) return;
      const order = input.id.slice(JARGON_SORT_GROUP.length + 1);
      const url = new URL(window.location.href);
      if (order === JARGON_SORT_DEFAULT) url.searchParams.delete(JARGON_SORT_PARAM);
      else url.searchParams.set(JARGON_SORT_PARAM, order);
      window.history.replaceState(null, "", url);
    }
    document.addEventListener("change", onChange);
    return () => document.removeEventListener("change", onChange);
  }, []);

  return null;
}

// useSearchParams needs a Suspense boundary on statically rendered pages.
export default function JargonSort() {
  return (
    <Suspense>
      <SyncJargonSort />
    </Suspense>
  );
}
