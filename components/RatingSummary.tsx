"use client";

import { useEffect, useState } from "react";

/** Fired (on window) after a review is saved so the summary refreshes. */
export const REVIEWS_CHANGED_EVENT = "dimitrios:reviews-changed";

type Summary = { count: number; average: number };

/**
 * Average rating + count for the Home book block. Stars fill to the exact
 * average (e.g. 4.5 = four and a half). Shows "Not yet rated" until the
 * first review exists.
 */
export default function RatingSummary() {
  const [summary, setSummary] = useState<Summary | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = () =>
      fetch("/api/reviews?summary=1")
        .then((res) => (res.ok ? res.json() : { summary: { count: 0, average: 0 } }))
        .then((data: { summary?: Summary }) => {
          if (!cancelled) setSummary(data.summary ?? { count: 0, average: 0 });
        })
        .catch(() => {
          if (!cancelled) setSummary({ count: 0, average: 0 });
        });
    load();
    window.addEventListener(REVIEWS_CHANGED_EVENT, load);
    return () => {
      cancelled = true;
      window.removeEventListener(REVIEWS_CHANGED_EVENT, load);
    };
  }, []);

  const average = summary?.count ? summary.average : 0;
  const label = !summary
    ? " "
    : summary.count === 0
      ? "Not yet rated"
      : `${average.toFixed(1)} · ${summary.count} ${summary.count === 1 ? "review" : "reviews"}`;
  const aria = !summary
    ? "Loading rating"
    : summary.count === 0
      ? "Not yet rated"
      : `Rated ${average.toFixed(1)} out of 5 from ${summary.count} ${summary.count === 1 ? "review" : "reviews"}`;

  return (
    <>
      <div className="flex gap-[6px]" role="img" aria-label={aria}>
        {[1, 2, 3, 4, 5].map((n) => {
          const fill = Math.min(1, Math.max(0, average - (n - 1)));
          return (
            <span key={n} className="relative block size-[26px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" src="/assets/star-outline.svg" width={26} height={26} />
              {/* Always rendered so the fill animates from empty once the rating loads, one star after another. */}
              <span
                className="absolute inset-y-0 left-0 overflow-hidden transition-[width] duration-700 ease-out"
                style={{ width: `${fill * 100}%`, transitionDelay: `${(n - 1) * 90}ms` }}
                aria-hidden
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" src="/assets/star-filled.svg" width={26} height={26} className="max-w-none" />
              </span>
            </span>
          );
        })}
      </div>
      <p
        className={`font-sans text-[17px] font-medium leading-[30px] tracking-[0.03px] text-[#c3d9e9] transition-opacity duration-500 xl:ml-[16px] xl:text-[19px] ${
          summary ? "opacity-100" : "opacity-0"
        }`}
      >
        {label}
      </p>
    </>
  );
}
