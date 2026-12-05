import { connection } from "next/server";
import { addReview, listReviews, reviewSummary, toPublic, type Review } from "@/lib/reviews";

/**
 * Reader reviews API. Storage lives in `lib/reviews.ts` (MongoDB via
 * `MONGODB_URI`; a local JSON file in development when it is unset).
 */

const UNAVAILABLE = "Reviews are temporarily unavailable. Please try again later.";

/**
 * GET /api/reviews            → { reviews, summary }
 * GET /api/reviews?summary=1  → { summary }   (count + average only)
 */
export async function GET(request: Request) {
  await connection();
  const summaryOnly = new URL(request.url).searchParams.has("summary");
  try {
    if (summaryOnly) return Response.json({ summary: await reviewSummary() });
    const [reviews, summary] = await Promise.all([listReviews(), reviewSummary()]);
    return Response.json({ reviews, summary });
  } catch (error) {
    console.error("[reviews] list failed:", error);
    return Response.json({ ok: false, error: UNAVAILABLE }, { status: 503 });
  }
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

  const entry: Review = {
    id: crypto.randomUUID(),
    name,
    email,
    location,
    rating,
    review,
    createdAt: new Date().toISOString(),
  };

  try {
    await addReview(entry);
  } catch (error) {
    console.error("[reviews] save failed:", error);
    return Response.json({ ok: false, error: UNAVAILABLE }, { status: 503 });
  }

  return Response.json({ ok: true, review: toPublic(entry) });
}
