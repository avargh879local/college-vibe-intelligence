#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";

const API_KEY = process.env.SCORECARD_API_KEY ?? "DEMO_KEY";
const BASE_URL = "https://api.data.gov/ed/collegescorecard/v1/schools";

const TARGETS = [
  "The University of Texas at Austin",
  "University of California-Los Angeles",
  "Georgia Institute of Technology-Main Campus",
  "Arizona State University Campus Immersion",
  "University of Michigan-Ann Arbor",
  "New York University",
  "University of Florida",
  "Purdue University-Main Campus",
  "Northeastern University",
  "Ohio State University-Main Campus",
  "University of Washington-Seattle Campus",
  "Pennsylvania State University-Main Campus",
];

const FIELDS = [
  "id",
  "school.name",
  "school.city",
  "school.state",
  "latest.student.size",
  "latest.admissions.admission_rate.overall",
  "latest.completion.rate_4yr_100nt",
  "latest.earnings.10_yrs_after_entry.median",
  "latest.cost.tuition.in_state",
  "latest.cost.tuition.out_of_state",
].join(",");

async function fetchSchool(name) {
  const params = new URLSearchParams({
    api_key: API_KEY,
    school_name: name,
    fields: FIELDS,
    per_page: "3",
  });

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await fetch(`${BASE_URL}?${params.toString()}`);

    if (response.status === 429 && attempt < 2) {
      await new Promise((resolve) => setTimeout(resolve, 1200 * (attempt + 1)));
      continue;
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} for ${name}`);
    }

    const payload = await response.json();
    const first = payload.results?.[0];
    if (!first) {
      return null;
    }

    return {
      id: first.id,
      name: first["school.name"],
      city: first["school.city"],
      state: first["school.state"],
      undergrads: first["latest.student.size"],
      admissionRatePct: toPercent(first["latest.admissions.admission_rate.overall"]),
      graduationRatePct: toPercent(first["latest.completion.rate_4yr_100nt"]),
      medianEarnings10yr: first["latest.earnings.10_yrs_after_entry.median"],
      tuitionInState: first["latest.cost.tuition.in_state"],
      tuitionOutState: first["latest.cost.tuition.out_of_state"],
    };
  }

  return null;
}

function toPercent(value) {
  if (value == null) return null;
  return Math.round(value * 100);
}

async function main() {
  const rows = [];

  for (const name of TARGETS) {
    try {
      const row = await fetchSchool(name);
      if (row) rows.push(row);
      // Keep API usage polite.
      await new Promise((resolve) => setTimeout(resolve, 150));
    } catch (error) {
      console.error(`Failed for ${name}:`, error.message);
    }
  }

  if (rows.length === 0) {
    const outPath = path.join(process.cwd(), "src", "data", "scorecard-snapshot.json");
    let existingCount = 0;

    try {
      const existing = JSON.parse(await fs.readFile(outPath, "utf8"));
      existingCount = Number(existing.count ?? 0);
    } catch {
      existingCount = 0;
    }

    if (existingCount > 0) {
      console.log(
        `No fresh rows retrieved (likely quota). Keeping existing snapshot with ${existingCount} rows.`,
      );
      return;
    }

    throw new Error(
      "No rows retrieved from Scorecard API. Set SCORECARD_API_KEY with your own key and retry.",
    );
  }

  const output = {
    fetchedAt: new Date().toISOString(),
    apiKeyMode: API_KEY === "DEMO_KEY" ? "DEMO_KEY" : "CUSTOM_KEY",
    count: rows.length,
    rows,
  };

  const outPath = path.join(process.cwd(), "src", "data", "scorecard-snapshot.json");
  await fs.writeFile(outPath, `${JSON.stringify(output, null, 2)}\n`);
  console.log(`Wrote ${rows.length} rows to ${outPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
