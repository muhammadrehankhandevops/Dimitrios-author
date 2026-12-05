import { promises as fs } from "node:fs";
import path from "node:path";
import type { Collection } from "mongodb";
import { getDb, mongoConfigured } from "@/lib/mongodb";

/**
 * Reader reviews store.
 *
 * - `MONGODB_URI` set: reviews live in the `reviews` collection (any env).
 * - Not set, development: reviews live in `data/reviews.json` (git-ignored)
 *   so `next dev` works without a database.
 * - Not set, production: the store is unavailable and the API answers 503.
 */

export type Review = {
  id: string;
  name: string;
  email: string;
  location: string;
  rating: number;
  review: string;
  createdAt: string;
};

/** What the site shows: everything except the reviewer's email. */
export type PublicReview = Omit<Review, "email">;

const LIST_LIMIT = 200;

export function toPublic({ id, name, location, rating, review, createdAt }: Review): PublicReview {
  return { id, name, location, rating, review, createdAt };
}

export type ReviewsBackend = "mongodb" | "file" | "none";

export function reviewsBackend(): ReviewsBackend {
  if (mongoConfigured()) return "mongodb";
  return process.env.NODE_ENV === "production" ? "none" : "file";
}

export async function listReviews(): Promise<PublicReview[]> {
  switch (reviewsBackend()) {
    case "mongodb":
      return mongoList();
    case "file":
      return fileList();
    default:
      throw new Error("MONGODB_URI is not set; reviews store unavailable in production");
  }
}

export type ReviewSummary = { count: number; average: number };

/** Number of reviews and their mean rating (0 when there are none). */
export async function reviewSummary(): Promise<ReviewSummary> {
  switch (reviewsBackend()) {
    case "mongodb":
      return mongoSummary();
    case "file":
      return fileSummary();
    default:
      throw new Error("MONGODB_URI is not set; reviews store unavailable in production");
  }
}

export async function addReview(entry: Review): Promise<void> {
  switch (reviewsBackend()) {
    case "mongodb":
      return mongoAdd(entry);
    case "file":
      return fileAdd(entry);
    default:
      throw new Error("MONGODB_URI is not set; reviews store unavailable in production");
  }
}

/* ---------- MongoDB ---------- */

let indexesReady: Promise<unknown> | undefined;

async function collection(): Promise<Collection<Review>> {
  const col = (await getDb()).collection<Review>("reviews");
  // Idempotent; created once per process on first use, no migration step.
  indexesReady ??= Promise.all([
    col.createIndex({ id: 1 }, { unique: true }),
    col.createIndex({ createdAt: -1 }),
  ]).catch((error) => {
    indexesReady = undefined;
    throw error;
  });
  await indexesReady;
  return col;
}

async function mongoList(): Promise<PublicReview[]> {
  const col = await collection();
  const docs = await col
    .find({}, { projection: { _id: 0, email: 0 }, sort: { createdAt: -1 }, limit: LIST_LIMIT })
    .toArray();
  return docs.map(toPublic);
}

async function mongoAdd(entry: Review): Promise<void> {
  const col = await collection();
  await col.insertOne({ ...entry });
}

async function mongoSummary(): Promise<ReviewSummary> {
  const col = await collection();
  const [row] = await col
    .aggregate<{ count: number; average: number }>([
      { $group: { _id: null, count: { $sum: 1 }, average: { $avg: "$rating" } } },
    ])
    .toArray();
  return row ? { count: row.count, average: row.average } : { count: 0, average: 0 };
}

/* ---------- JSON file (development only) ---------- */

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "reviews.json");
let warnedAboutFile = false;

async function fileRead(): Promise<Review[]> {
  if (!warnedAboutFile) {
    warnedAboutFile = true;
    console.warn("[reviews] MONGODB_URI is not set; using data/reviews.json (development only)");
  }
  try {
    const parsed = JSON.parse(await fs.readFile(dataFile, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function fileList(): Promise<PublicReview[]> {
  const reviews = await fileRead();
  reviews.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return reviews.slice(0, LIST_LIMIT).map(toPublic);
}

async function fileSummary(): Promise<ReviewSummary> {
  const reviews = await fileRead();
  if (reviews.length === 0) return { count: 0, average: 0 };
  const total = reviews.reduce((sum, r) => sum + r.rating, 0);
  return { count: reviews.length, average: total / reviews.length };
}

async function fileAdd(entry: Review): Promise<void> {
  const reviews = await fileRead();
  reviews.push(entry);
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(reviews, null, 2), "utf8");
}
