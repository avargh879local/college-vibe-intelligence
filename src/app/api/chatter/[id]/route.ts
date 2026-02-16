import { NextRequest, NextResponse } from "next/server";
import { fetchRedditCollegeChatter } from "@/lib/reddit";
import { getCollegeById, listChatter } from "@/lib/repository";

type Context = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, context: Context) {
  const { id } = await context.params;
  const college = getCollegeById(id);

  if (!college) {
    return NextResponse.json({ error: "College not found" }, { status: 404 });
  }

  const includeLive = request.nextUrl.searchParams.get("live") === "1";
  const seed = listChatter(id, 8);

  if (!includeLive) {
    return NextResponse.json({ mode: "seed", collegeId: id, count: seed.length, rows: seed });
  }

  const live = await fetchRedditCollegeChatter(college.name);

  const merged = [...live.map((item) => ({ ...item, collegeId: id })), ...seed]
    .sort((a, b) => b.postedAt.localeCompare(a.postedAt))
    .slice(0, 12);

  return NextResponse.json({
    mode: live.length ? "live+seed" : "seed-fallback",
    collegeId: id,
    count: merged.length,
    rows: merged,
  });
}
