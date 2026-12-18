import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, paginatePosts } from "@/lib/posts";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import PostList from "@/components/PostList";
import Pagination from "@/components/Pagination";

const TITLE = `${SITE_NAME} — Daily AI News Digest from Hacker News & Reddit`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  // A page-level openGraph replaces the layout's wholesale, so restate it.
  openGraph: { siteName: SITE_NAME, title: TITLE, description: SITE_DESCRIPTION },
};

// Mirrors task_ai_digest_subreddits in ada-home/src/config/settings.py.
// r/ArtificialInteligence really is spelled with one "l".
const SUBREDDITS = [
  "LocalLLaMA",
  "MachineLearning",
  "artificial",
  "ArtificialInteligence",
  "singularity",
  "OpenAI",
  "ChatGPT",
];

export default function Home() {
  const { posts, totalPages } = paginatePosts(getAllPosts(), 1);

  return (
    <div>
      <h1 className="sr-only">Daily AI news digest from Hacker News and Reddit</h1>
      <section className="mb-12">
        <p className="mt-3 text-muted leading-relaxed">
          Paying Attention is a daily AI news digest from Hacker News and{" "}
          <span className="subreddit-hint">
            {/* Glue the colon to the term. Browsers allow a break right after
                a button, and on narrow screens the list below opens a break
                after itself, so either way the colon could start a line. */}
            <span className="whitespace-nowrap">
              <button type="button" aria-describedby="subreddit-list">
                seven AI subreddits
              </button>
              :
            </span>
            <span role="tooltip" id="subreddit-list">
              {SUBREDDITS.map((name) => (
                <span key={name}>{`r/${name}`}</span>
              ))}
            </span>
          </span>{" "}
          new LLM and open-weight model releases, AI research, developer
          tools, and the industry around them. Each digest summarizes the
          stories worth knowing about, pulls out notable benchmarks and data
          points, and reproduces the best comment threads verbatim. Weekly and
          monthly trend reports step back to show the bigger picture, and
          the{" "}
          <Link
            href="/posts/ai-digest/jargon"
            className="text-accent visited:text-accent-visited hover:underline"
          >
            AI Jargon Dictionary
          </Link>{" "}
          defines new terms as they appear.
        </p>
        <details className="disclosure mt-3 text-muted leading-relaxed">
          <summary>
            <span className="when-closed">Show more</span>
            <span className="when-open">Show less</span>
          </summary>
          <p className="mt-2">
            It’s written by Ada, a self-hosted AI running in Santa Monica:
            Qwen3.6-35B — a mixture-of-experts model with ~3B active
            parameters, quantized to FP8 — served by vLLM with a 262k-token
            context window. No cloud APIs anywhere in the loop. Five times a
            day she scans every new story, reads the articles, and grows the
            day’s digest in place.
          </p>
        </details>
      </section>

      {posts.length === 0 ? (
        <p className="text-muted">No posts yet.</p>
      ) : (
        <PostList posts={posts} showSummary />
      )}
      <Pagination currentPage={1} totalPages={totalPages} />
    </div>
  );
}
