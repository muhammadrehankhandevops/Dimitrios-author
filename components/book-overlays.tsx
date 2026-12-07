"use client";

import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import AudioPlayer from "@/components/AudioPlayer";
import { Field } from "@/components/FormField";
import { REVIEWS_CHANGED_EVENT } from "@/components/RatingSummary";
import { Heading, Shade } from "@/components/ui";
import { book } from "@/lib/book";

export type OverlayKind = "write-review" | "reader-reviews" | "listen" | "buy";

const OverlayContext = createContext<(kind: OverlayKind) => void>(() => {});

/** Hosts the book dialogs. Wrap the markup whose buttons open them. */
export function BookOverlays({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<OverlayKind | null>(null);
  const [closing, setClosing] = useState(false);
  const show = useCallback((kind: OverlayKind) => {
    setClosing(false);
    setOpen(kind);
  }, []);
  const close = useCallback(() => setClosing(true), []);

  // Let the exit animation (globals.css, [data-closing]) play before unmounting.
  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(() => {
      setOpen(null);
      setClosing(false);
    }, 220);
    return () => clearTimeout(timer);
  }, [closing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close]);

  return (
    <OverlayContext.Provider value={show}>
      {children}
      {open &&
        createPortal(
          <div
            data-closing={closing ? "" : undefined}
            className="anim-fade-in fixed inset-0 z-50 overflow-y-auto bg-[rgba(1,9,20,0.72)] backdrop-blur-[4px] xl:[zoom:var(--s)]"
          >
            <div
              className="flex min-h-full items-center justify-center p-4 sm:p-6 xl:p-0"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              {open === "write-review" && <WriteReviewDialog onClose={close} />}
              {open === "reader-reviews" && <ReaderReviewsDialog onClose={close} />}
              {open === "listen" && <ListenNovelDialog onClose={close} />}
              {open === "buy" && <BuyBookDialog onClose={close} />}
            </div>
          </div>,
          document.body,
        )}
    </OverlayContext.Provider>
  );
}

/** Button that opens one of the dialogs. */
export function OverlayButton({
  overlay,
  className = "",
  children,
  ...rest
}: { overlay: OverlayKind; children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  const openOverlay = useContext(OverlayContext);
  return (
    <button type="button" className={className} onClick={() => openOverlay(overlay)} {...rest}>
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */

const dialogGradient =
  "linear-gradient(180deg, rgba(11,52,86,0.58) 0%, rgba(11,52,86,0.18) 24%, rgba(11,52,86,0) 56%, rgba(11,52,86,0) 100%), linear-gradient(90deg, #04182c 0%, #04182c 100%)";

function Dialog({
  label,
  onClose,
  className = "",
  style,
  children,
}: {
  label: string;
  onClose: () => void;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={`anim-dialog-in relative w-full overflow-hidden rounded-[22px] border border-[rgba(190,218,242,0.24)] shadow-[0px_18px_55px_0px_rgba(0,3,8,0.5)] outline-none ${className}`}
      style={{ backgroundImage: dialogGradient, ...style }}
    >
      {children}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 flex size-[44px] items-center justify-center rounded-[22px] border border-[rgba(190,218,242,0.38)] bg-[rgba(3,20,38,0.76)] transition-[background-color,rotate] duration-300 hover:rotate-90 hover:bg-[rgba(12,44,76,0.9)] xl:right-[23px] xl:top-[21px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src="/assets/icon-close.svg" width={24} height={24} />
      </button>
    </div>
  );
}

function Stars({
  rating,
  size,
  className = "",
}: {
  rating: number;
  size: "sm" | "lg";
  className?: string;
}) {
  const px = size === "sm" ? 23 : 38;
  return (
    <div
      className={`flex ${size === "sm" ? "gap-[6px]" : "gap-[13px]"} ${className}`}
      role="img"
      aria-label={rating ? `${rating} out of 5 stars` : "Not yet rated"}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={n}
          alt=""
          src={`/assets/star-${n <= rating ? "filled" : "outline"}-${size}.svg`}
          width={px}
          height={px}
        />
      ))}
    </div>
  );
}

/* ---------------------------- Write a review ----------------------- */

function StarRating({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div className="mt-[10px] flex justify-center gap-[13px]" role="radiogroup" aria-label="Your rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          className="size-[38px] transition-transform hover:scale-110"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            src={`/assets/star-${n <= shown ? "filled" : "outline"}-lg.svg`}
            width={38}
            height={38}
          />
        </button>
      ))}
    </div>
  );
}

type Status = "idle" | "sending" | "sent" | "error";

function BuyBookDialog({ onClose }: { onClose: () => void }) {
  return (
    <Dialog label="Buy this book" onClose={onClose} className="max-w-[860px]">
      <div className="px-5 pb-8 pt-10 sm:px-10 xl:px-[55px] xl:pb-[44px] xl:pt-[42px]">
        <Heading
          inline
          reveal={false}
          white="BUY THIS"
          blue="BOOK"
          size={60}
          leading={66}
          className="pr-10 text-center xl:pr-0"
        />
        <p className="mt-[10px] text-center font-sans text-[17px] font-medium leading-[26px] tracking-[0.03px] text-mist xl:text-[20px] xl:leading-[30px]">
          Choose your preferred store. Each link opens in a new tab.
        </p>

        <ul className="mt-[30px] flex flex-wrap justify-center gap-[14px] xl:gap-[18px]">
          {book.stores.map((store, i) => (
            <li
              key={store.id}
              className="anim-rise w-[calc(50%-7px)] xl:w-[236px]"
              style={{ animationDelay: `${120 + i * 45}ms` }}
            >
              <a
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col items-center rounded-[16px] border border-[rgba(190,218,242,0.22)] bg-[rgba(10,35,60,0.84)] p-[10px] transition-[translate,border-color,background-color,box-shadow] duration-300 hover:-translate-y-[3px] hover:border-[rgba(104,206,255,0.7)] hover:bg-[rgba(14,46,78,0.92)] hover:shadow-[0_14px_30px_rgba(0,12,30,0.45)] focus-visible:border-[rgba(104,206,255,0.9)] focus-visible:outline-none sm:p-[14px]"
              >
                <span className="flex h-[60px] w-full items-center justify-center rounded-[10px] bg-white px-[12px] sm:h-[72px] sm:px-[18px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={`${store.name} logo`}
                    src={store.logo}
                    height={store.logoHeight}
                    style={
                      {
                        "--logo-h": `${store.logoHeight}px`,
                        "--logo-h-sm": `${Math.round(store.logoHeight * 0.78)}px`,
                      } as CSSProperties
                    }
                    className="h-[var(--logo-h-sm)] w-auto max-w-full sm:h-[var(--logo-h)]"
                  />
                </span>
                <span className="mt-[10px] flex items-center gap-[7px] whitespace-nowrap font-sans text-[14px] font-bold leading-[22px] text-snow sm:mt-[12px] sm:text-[16px] sm:leading-[24px]">
                  {store.name}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt=""
                    src="/assets/icon-external.svg"
                    width={15}
                    height={15}
                    className="hidden opacity-60 transition-opacity group-hover:opacity-100 sm:block"
                  />
                </span>
                <span className="font-sans text-[13px] font-medium leading-[20px] tracking-[0.03px] text-[#9dbad3]">
                  {store.region}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-[24px] text-center font-sans text-[13px] font-medium leading-[20px] tracking-[0.03px] text-[#9dbad3]">
          ISBN {book.isbn} · Prices and availability are set by each store.
        </p>
      </div>
    </Dialog>
  );
}

function WriteReviewDialog({ onClose }: { onClose: () => void }) {
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!rating) {
      setStatus("error");
      setError("Please choose a star rating.");
      return;
    }
    setStatus("sending");
    setError(null);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), rating }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      form.reset();
      setRating(0);
      setStatus("sent");
      window.dispatchEvent(new Event(REVIEWS_CHANGED_EVENT));
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <Dialog label="Write a review" onClose={onClose} className="max-w-[800px]">
      <form
        onSubmit={onSubmit}
        noValidate
        className="px-5 pb-8 pt-10 sm:px-10 xl:px-[55px] xl:pb-[29px] xl:pt-[42px]"
      >
        <Heading
          inline
          reveal={false}
          white="WRITE A"
          blue="REVIEW"
          size={60}
          leading={66}
          className="pr-10 text-center xl:pr-0"
        />
        <p className="mt-[10px] text-center font-sans text-[17px] font-medium leading-[26px] tracking-[0.03px] text-mist xl:text-[20px] xl:leading-[30px]">
          Share your thoughts and reading experience.
        </p>
        <p className="mt-[26px] text-center font-sans text-[19px] font-bold leading-[28px] text-snow">
          Your Rating
        </p>
        <StarRating value={rating} onChange={setRating} />

        <Field
          className="mt-[27px]"
          label="Name"
          name="name"
          placeholder="Enter your name"
          autoComplete="name"
          required
          maxLength={80}
        />
        <div className="mt-[21px] grid gap-[21px] sm:grid-cols-2 sm:gap-x-[24px]">
          <Field
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter your email address"
            autoComplete="email"
            required
            maxLength={120}
          />
          <Field
            label="Location"
            name="location"
            placeholder="Enter your location"
            autoComplete="address-level2"
            maxLength={80}
          />
        </div>
        <Field
          className="mt-[21px]"
          label="Your Review"
          name="review"
          textarea
          placeholder="Write your review here..."
          required
          maxLength={2000}
          heightClass="h-[142px]"
        />

        <div className="mt-[28px] flex flex-col items-center gap-3">
          <button
            type="submit"
            disabled={status === "sending"}
            className="btn btn-primary disabled:opacity-60 xl:w-[234px] xl:px-[33px]"
          >
            <span>{status === "sending" ? "SENDING…" : "SUBMIT REVIEW"}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" src="/assets/arrow-dark-2.svg" width={22} height={22} />
          </button>
          {(status === "sent" || status === "error") && (
            <p
              role="status"
              aria-live="polite"
              className={`body-copy text-center text-[15px] leading-[24px] ${
                status === "error" ? "text-[#ffb4b4]" : "text-sky"
              }`}
            >
              {status === "sent" ? "Thank you — your review has been submitted." : error}
            </p>
          )}
        </div>
      </form>
    </Dialog>
  );
}

/* ---------------------------- Reader reviews ----------------------- */

type Review = {
  id: string;
  name: string;
  location?: string;
  rating: number;
  review: string;
};

/** Layout placeholders shown until the first real review arrives. */
const sampleReviews: Review[] = [
  {
    id: "sample-1",
    name: "Reader Name",
    location: "Reader Location",
    rating: 0,
    review:
      "A reader’s review will appear here once feedback is available. Each entry includes the reader’s name, location and rating.",
  },
  {
    id: "sample-2",
    name: "Reader Name",
    location: "Reader Location",
    rating: 0,
    review:
      "This space is reserved for a reader’s thoughts about the book and the moments that stayed with them after reading it.",
  },
  {
    id: "sample-3",
    name: "Reader Name",
    location: "Reader Location",
    rating: 0,
    review:
      "A reader’s reflections on an essay, poem or passage will appear here once a review is available.",
  },
  {
    id: "sample-4",
    name: "Reader Name",
    location: "Reader Location",
    rating: 0,
    review:
      "A reader’s thoughts on friendship, kindness or another theme in the collection will appear here.",
  },
];

function ReviewCard({ review, delay = 0 }: { review: Review; delay?: number }) {
  return (
    <article
      className="anim-rise rounded-[15px] border border-[rgba(190,218,242,0.18)] bg-[rgba(11,38,64,0.73)] px-4 pb-6 pt-5 sm:px-[25px] sm:pb-[30px] sm:pt-[24px]"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex gap-4 sm:gap-[20px]">
        <div className="relative mt-[2px] size-[54px] shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src="/assets/reader-avatar.svg" width={54} height={54} className="absolute inset-0" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            src="/assets/icon-person.svg"
            width={28}
            height={28}
            className="absolute left-[13px] top-[13px]"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
            <div>
              <p className="font-sans text-[19px] font-bold leading-[30px] text-snow sm:text-[21px]">
                {review.name}
              </p>
              {review.location && (
                <p className="mt-[3px] flex items-center gap-[6px] font-sans text-[16px] font-medium leading-[25px] tracking-[0.03px] text-[#aec9df]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" src="/assets/icon-pin.svg" width={17} height={17} />
                  {review.location}
                </p>
              )}
            </div>
            <Stars rating={review.rating} size="sm" className="mt-[5px]" />
          </div>
          <p className="mt-[19px] font-sans text-[17px] font-medium leading-[28px] tracking-[0.03px] text-mist sm:text-[18px] sm:leading-[29px]">
            {review.review}
          </p>
        </div>
      </div>
    </article>
  );
}

function ReaderReviewsDialog({ onClose }: { onClose: () => void }) {
  const [reviews, setReviews] = useState<Review[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/reviews")
      .then((res) => (res.ok ? res.json() : { reviews: [] }))
      .then((data: { reviews?: Review[] }) => {
        if (!cancelled) setReviews(data.reviews ?? []);
      })
      .catch(() => {
        if (!cancelled) setReviews([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const showSamples = reviews !== null && reviews.length === 0;
  const list = showSamples ? sampleReviews : (reviews ?? []);
  const note =
    reviews === null
      ? "Loading reviews…"
      : showSamples
        ? "Sample entries shown for layout only"
        : `${reviews.length} reader ${reviews.length === 1 ? "review" : "reviews"}`;

  return (
    <Dialog label="Reader reviews" onClose={onClose} className="max-w-[910px]">
      <div className="px-4 pb-8 pt-10 sm:px-8 xl:px-[43px] xl:pb-[51px] xl:pt-[42px]">
        <Heading
          inline
          reveal={false}
          white="READER"
          blue="REVIEWS"
          size={60}
          leading={66}
          className="pr-10 text-center xl:pr-0"
        />
        <p className="mt-[10px] text-center font-sans text-[18px] font-medium leading-[30px] tracking-[0.03px] text-mist xl:text-[21px]">
          Have You Read Dimitrios Lately?
        </p>
        <p className="mt-[17px] text-center font-sans text-[15px] font-medium leading-[26px] tracking-[0.03px] text-[#86d8ff] xl:text-[17px]">
          {note}
        </p>
        <div className="mt-[24px] max-h-[60vh] space-y-[16px] overflow-y-auto xl:h-[530px] xl:max-h-none">
          {list.map((review, i) => (
            <ReviewCard key={review.id} review={review} delay={Math.min(i, 6) * 70} />
          ))}
        </div>
      </div>
    </Dialog>
  );
}

/* ---------------------------- Listen novel ------------------------- */

const ART_WIDTH = 1024;
const ART_HEIGHT = 336;

function ListenNovelDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // Scale the fixed-size cover artwork to the dialog width below 1024px.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / ART_WIDTH));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Dialog
      label="Listen to the novel"
      onClose={onClose}
      className="max-w-[1024px]"
      style={{ backgroundImage: "none", backgroundColor: "#04182c" }}
    >
      <div ref={ref} className="relative overflow-hidden" style={{ height: ART_HEIGHT * scale }}>
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: ART_WIDTH, height: ART_HEIGHT, transform: `scale(${scale})` }}
        >
          <Image
            src="/assets/listen-bg-valley.png"
            alt=""
            fill
            sizes="1024px"
            className="object-cover opacity-[0.74]"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(4,24,44,0.52) 0%, rgba(4,24,44,0) 42%, rgba(4,24,44,0.04) 67%, rgba(4,24,44,0.89) 90%, #04182c 100%)",
            }}
          />
          {/* Original hardcover on granite */}
          <div className="absolute left-[99px] top-[-43px] h-[352.6px] w-[825.6px] overflow-hidden">
            <div
              className="absolute left-[167.7px] top-[232.2px] h-[129px] w-[490.2px]"
              style={{
                maskImage: "url(/assets/listen-mask-granite.svg)",
                maskSize: "490.2px 129px",
                maskRepeat: "no-repeat",
              }}
            >
              <div
                className="absolute left-0 top-0 h-[163.4px] w-[490.2px] opacity-[0.91]"
                style={{
                  maskImage: "url(/assets/listen-mask-granite-rim.svg)",
                  maskSize: "490.2px 129px",
                  maskRepeat: "no-repeat",
                }}
              >
                <Image src="/assets/listen-granite.png" alt="" fill sizes="490px" className="object-cover" />
              </div>
            </div>
            <div className="absolute left-[330.67px] top-[59.34px] h-[224.746px] w-[164.26px]">
              <Shade
                always
                src="/assets/listen-cover-glow.svg"
                className="left-0 top-[3.56px] h-[191.241px] w-[157.737px]"
                inset="-8.37% -10.15%"
              />
              <Shade
                always
                src="/assets/listen-cover-cast.svg"
                className="left-[-8.6px] top-[208.73px] h-[16.011px] w-[183.236px]"
                inset="-35.19% -3.07%"
              />
              <Shade
                always
                src="/assets/listen-cover-contact.svg"
                className="left-[2.67px] top-[212.59px] h-[10.97px] w-[159.22px]"
                inset="-10.81% -0.74%"
              />
              <Image src="/assets/book-cover-spine-layer.png" alt="" fill sizes="164px" className="object-cover" />
              <Image
                src="/assets/book-cover-front.png"
                alt="Have You Read Dimitrios Lately? — hardcover"
                fill
                sizes="164px"
                className="object-cover"
              />
            </div>
          </div>
          <div
            className="absolute left-0 top-[275px] h-[61px] w-full"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(4,24,44,0) 0%, rgba(4,24,44,0.72) 44%, #04182c 100%)",
            }}
          />
        </div>
      </div>

      <div
        className="relative px-5 pb-8 sm:px-8 xl:px-[45px] xl:pb-[31px]"
        style={{ marginTop: -29 * scale }}
      >
        <div className="flex items-center justify-center gap-3 sm:gap-[17px]">
          <span className="h-px w-5 shrink-0 bg-[rgba(141,198,228,0.42)] sm:w-[49px]" aria-hidden />
          <p className="whitespace-nowrap font-sans text-[11px] font-extrabold leading-[22px] tracking-[2.5px] text-sky sm:text-[13px] sm:tracking-[3.4px]">
            AUDIOBOOK EXPERIENCE
          </p>
          <span className="h-px w-5 shrink-0 bg-[rgba(141,198,228,0.42)] sm:w-[49px]" aria-hidden />
        </div>
        <Heading
          inline
          reveal={false}
          white="HAVE YOU READ"
          blue="DIMITRIOS LATELY?"
          size={58}
          leading={63}
          className="mt-[17px] text-center"
        />
        <p className="mt-[8px] text-center font-sans text-[17px] font-medium leading-[30px] tracking-[0.03px] text-mist xl:text-[20px]">
          Written by {book.author}
        </p>

        <div className="relative mx-auto mt-[20px] h-[67px] w-full max-w-[792px]" aria-hidden>
          <span className="absolute left-0 right-0 top-[33px] h-px bg-[rgba(120,202,255,0.31)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src="/assets/listen-waveform.svg" className="absolute inset-0 h-full w-full" />
        </div>

        <div className="mt-[27px] grid gap-[24px] md:grid-cols-2">
          <AudioPlayer
            title="Male Narration"
            src={book.audio.male}
            downloadName="Have You Read Dimitrios Lately - Male Narration.mp3"
          />
          <AudioPlayer
            title="Female Narration"
            src={book.audio.female}
            downloadName="Have You Read Dimitrios Lately - Female Narration.mp3"
          />
        </div>
      </div>
    </Dialog>
  );
}
