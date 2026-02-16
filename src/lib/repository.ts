import { colleges, seedReviews } from "@/data/seed-data";
import { seedChatter } from "@/data/chatter-seed";
import { calculateVibeScore } from "@/lib/scoring";
import type { ChatterItem, College, ReviewStatus, StudentReview } from "@/lib/types";

type CollegeFilters = {
  search?: string;
  state?: string;
  schoolType?: string;
  vibeTag?: string;
};

type ReviewStore = {
  reviews: StudentReview[];
};

const globalForReviews = globalThis as unknown as {
  __collegeVibeReviewStore?: ReviewStore;
};

function getReviewStore(): ReviewStore {
  if (!globalForReviews.__collegeVibeReviewStore) {
    globalForReviews.__collegeVibeReviewStore = {
      reviews: [...seedReviews],
    };
  }

  return globalForReviews.__collegeVibeReviewStore;
}

export function listColleges(filters: CollegeFilters = {}): College[] {
  const searchLower = filters.search?.toLowerCase().trim() ?? "";

  return colleges
    .filter((college) => {
      if (filters.state && college.state !== filters.state) {
        return false;
      }

      if (filters.schoolType && college.schoolType !== filters.schoolType) {
        return false;
      }

      if (filters.vibeTag && !college.vibeTags.includes(filters.vibeTag)) {
        return false;
      }

      if (!searchLower) {
        return true;
      }

      return [college.name, college.city, college.state, ...college.vibeTags]
        .join(" ")
        .toLowerCase()
        .includes(searchLower);
    })
    .sort((a, b) => {
      const scoreDiff = calculateVibeScore(b.subscores) - calculateVibeScore(a.subscores);
      if (scoreDiff !== 0) {
        return scoreDiff;
      }

      return a.name.localeCompare(b.name);
    });
}

export function getCollegeById(id: string): College | undefined {
  return colleges.find((college) => college.id === id);
}

export function listStates(): string[] {
  return [...new Set(colleges.map((college) => college.state))].sort((a, b) =>
    a.localeCompare(b),
  );
}

export function listVibeTags(): string[] {
  return [...new Set(colleges.flatMap((college) => college.vibeTags))].sort((a, b) =>
    a.localeCompare(b),
  );
}

export function listReviews(collegeId: string, status: ReviewStatus = "approved"): StudentReview[] {
  return getReviewStore().reviews
    .filter((review) => review.collegeId === collegeId && review.status === status)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function listPendingReviews(): StudentReview[] {
  return getReviewStore().reviews
    .filter((review) => review.status === "pending")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createPendingReview(
  input: Omit<StudentReview, "id" | "status" | "createdAt">,
): StudentReview {
  const review: StudentReview = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString().slice(0, 10),
    status: "pending",
  };

  getReviewStore().reviews.push(review);
  return review;
}

export function getCompareColleges(ids: string[]): College[] {
  const clean = ids.filter(Boolean);
  return clean
    .map((id) => getCollegeById(id))
    .filter((college): college is College => Boolean(college));
}

export function listChatter(collegeId: string, limit = 8): ChatterItem[] {
  return seedChatter
    .filter((item) => item.collegeId === collegeId)
    .sort((a, b) => b.postedAt.localeCompare(a.postedAt))
    .slice(0, limit);
}
