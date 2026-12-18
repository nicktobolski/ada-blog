export function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function tagLabel(slug: string[]): string {
  const category = slug.length >= 2 ? slug.slice(0, -1).join(" / ") : "";
  return category.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

// Ada stamps `generated` as a Pacific wall-clock time ("08:30 AM PST") on the
// post's `date`. The abbreviation pins the offset, so the pair is an exact
// instant. Returns ISO 8601 (UTC), or null for anything that doesn't match.
const GENERATED_RE = /^(\d{1,2}):(\d{2})\s*(AM|PM)\s+(PST|PDT)$/i;
const PACIFIC_OFFSET_HOURS: Record<string, number> = { PST: -8, PDT: -7 };

export function generatedInstant(dateStr: string, generated: unknown): string | null {
  const m = GENERATED_RE.exec(String(generated ?? "").trim());
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr ?? "");
  if (!m || !d) return null;
  let hour = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") hour += 12;
  const offset = PACIFIC_OFFSET_HOURS[m[4].toUpperCase()];
  const ms = Date.UTC(Number(d[1]), Number(d[2]) - 1, Number(d[3]), hour - offset, Number(m[2]));
  return new Date(ms).toISOString();
}
