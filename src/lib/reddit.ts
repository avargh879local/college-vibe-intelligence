import type { ChatterItem } from "@/lib/types";

type RedditChild = {
  data: {
    id: string;
    title: string;
    selftext?: string;
    permalink: string;
    author: string;
    ups: number;
    created_utc: number;
  };
};

type RedditSearchPayload = {
  data?: {
    children?: RedditChild[];
  };
};

function redditUserAgent(): string {
  return process.env.REDDIT_USER_AGENT ?? "college-vibe-intelligence/0.1 (by /u/collegevibeapp)";
}

async function getRedditAccessToken(): Promise<string | null> {
  const clientId = process.env.REDDIT_CLIENT_ID;
  const clientSecret = process.env.REDDIT_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return null;
  }

  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  const response = await fetch("https://www.reddit.com/api/v1/access_token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": redditUserAgent(),
    },
    body: new URLSearchParams({ grant_type: "client_credentials" }),
    cache: "no-store",
  });

  if (!response.ok) {
    return null;
  }

  const payload = (await response.json()) as { access_token?: string };
  return payload.access_token ?? null;
}

export async function fetchRedditCollegeChatter(collegeName: string): Promise<ChatterItem[]> {
  const token = await getRedditAccessToken();
  if (!token) {
    return [];
  }

  const query = `"${collegeName}" (dorm OR housing OR campus OR classes OR social life OR internships)`;
  const params = new URLSearchParams({
    q: query,
    sort: "new",
    limit: "10",
    type: "link",
    t: "month",
  });

  const response = await fetch(`https://oauth.reddit.com/search?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "User-Agent": redditUserAgent(),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    return [];
  }

  const payload = (await response.json()) as RedditSearchPayload;
  const children = payload.data?.children ?? [];

  return children.slice(0, 8).map((entry) => {
    const headline = entry.data.title.trim();
    const body = entry.data.selftext?.trim();

    return {
      id: `live-${entry.data.id}`,
      collegeId: "live",
      source: "Reddit",
      sourceUrl: `https://www.reddit.com${entry.data.permalink}`,
      authorAlias: entry.data.author,
      postedAt: new Date(entry.data.created_utc * 1000).toISOString().slice(0, 10),
      text: body ? `${headline} — ${body}`.slice(0, 320) : headline.slice(0, 320),
      topics: inferTopics(`${headline} ${body ?? ""}`),
      sentiment: inferSentiment(`${headline} ${body ?? ""}`),
      upvotes: entry.data.ups,
    } satisfies ChatterItem;
  });
}

function inferSentiment(text: string): ChatterItem["sentiment"] {
  const lower = text.toLowerCase();
  if (/(great|love|excellent|amazing|helpful|worth|best)/.test(lower)) return "positive";
  if (/(bad|awful|hate|unsafe|burnout|stressed|expensive|problem)/.test(lower)) return "negative";
  return "mixed";
}

function inferTopics(text: string): string[] {
  const lower = text.toLowerCase();
  const topics: string[] = [];

  if (/(dorm|housing|rent|apartment)/.test(lower)) topics.push("housing");
  if (/(internship|career|job|recruit)/.test(lower)) topics.push("career");
  if (/(party|dating|social|friends|club)/.test(lower)) topics.push("social life");
  if (/(class|exam|study|professor|major)/.test(lower)) topics.push("academics");
  if (/(safe|safety|crime|incident)/.test(lower)) topics.push("safety");

  return topics.length ? topics.slice(0, 3) : ["campus life"];
}
