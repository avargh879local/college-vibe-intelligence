export type SourceLink = {
  label: string;
  url: string;
  updatedAt: string;
};

export type VibeSubscores = {
  studentSentiment: number;
  campusActivity: number;
  safetyTrend: number;
  outcomeValue: number;
  affordabilityFit: number;
};

export type StudentMix = {
  womenPct: number;
  menPct: number;
  firstGenPct: number;
  internationalPct: number;
};

export type HousingSnapshot = {
  onCampusRatePct: number;
  typicalRentRange: string;
  nearbyAreas: string[];
  cleanlinessScore: number;
};

export type College = {
  id: string;
  name: string;
  city: string;
  state: string;
  schoolType: "Public" | "Private";
  undergrads: number;
  tuitionInState: number;
  tuitionOutState: number;
  acceptanceRatePct: number;
  graduationRatePct: number;
  medianEarnings10yr: number;
  safetyIncidentsPer1000: number;
  studentMix: StudentMix;
  sportsKnownFor: string[];
  campusPulse: string[];
  vibeTags: string[];
  vibeSummary: string;
  oneLineEnvironment: string;
  realityVsBrochure: {
    brochure: string;
    reality: string;
  };
  placementHighlights: string[];
  subscores: VibeSubscores;
  confidence: number;
  lastUpdated: string;
  sources: SourceLink[];
  bullyingHistoryNote: string;
  politicsSnapshot: string;
  datingSceneSnapshot: string;
  historyHighlight: string;
};

export type ReviewCategoryScores = {
  academics: number;
  social: number;
  dorms: number;
  safety: number;
  career: number;
};

export type ReviewStatus = "approved" | "pending" | "rejected";

export type StudentReview = {
  id: string;
  collegeId: string;
  authorAlias: string;
  verified: boolean;
  graduationYear?: number;
  createdAt: string;
  text: string;
  scores: ReviewCategoryScores;
  status: ReviewStatus;
};

export type ChatterSentiment = "positive" | "mixed" | "negative";

export type ChatterItem = {
  id: string;
  collegeId: string;
  source: "Reddit" | "Forum" | "Community";
  sourceUrl: string;
  authorAlias: string;
  postedAt: string;
  text: string;
  topics: string[];
  sentiment: ChatterSentiment;
  upvotes?: number;
};
