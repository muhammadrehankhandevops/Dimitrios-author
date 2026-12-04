import { promises as fs } from "node:fs";
import path from "node:path";
import { connection } from "next/server";

/**
 * Reader reviews, stored as JSON on disk (`data/reviews.json`, git-ignored).
 *
 * TODO: move to a database (or a moderated store) before scaling — the
 * container filesystem is not persistent across deploys.
 */

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "reviews.json");

type StoredReview = {
  id: string;
  name: string;
  email: string;
  location: string;
  rating: number;
  review: string;
  createdAt: string;
};

async function readReviews(): Promise<StoredReview[]> {
  try {
    const parsed = JSON.parse(await fs.readFile(dataFile, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function toPublic({ id, name, location, rating, review, createdAt }: StoredReview) {
  return { id, name, location, rating, review, createdAt };
}

export async function GET() {
  await connection();
  const reviews = await readReviews();
  reviews.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return Response.json({ reviews: reviews.map(toPublic) });
}

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const name = text(body.name, 80);
  const email = text(body.email, 120);
  const location = text(body.location, 80);
  const review = text(body.review, 2000);
  const rating = Number(body.rating);

  if (name.length < 2) {
    return Response.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return Response.json({ ok: false, error: "Please choose a star rating." }, { status: 400 });
  }
  if (review.length < 10) {
    return Response.json({ ok: false, error: "Please write a few words about the book." }, { status: 400 });
  }

  const entry: StoredReview = {
    id: crypto.randomUUID(),
    name,
    email,
    location,
    rating,
    review,
    createdAt: new Date().toISOString(),
  };

  const reviews = await readReviews();
  reviews.push(entry);
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(reviews, null, 2), "utf8");

  return Response.json({ ok: true, review: toPublic(entry) });
}
