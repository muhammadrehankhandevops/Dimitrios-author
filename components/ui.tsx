import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { reveal } from "./motion";

export type ShadeProps = { src: string; className: string; inset: string };

/**
 * Blurred shade / glow layer exported from Figma (SVG bleeds outside its
 * frame). Positioned for the desktop canvas, so hidden on smaller screens
 * unless `always` is set.
 */
export function Shade({
  src,
  className,
  inset,
  always = false,
}: ShadeProps & { always?: boolean }) {
  return (
    <div
      className={`pointer-events-none absolute ${always ? "" : "hidden xl:block"} ${className}`}
      aria-hidden
    >
      <div className="absolute" style={{ inset }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={src} className="block size-full max-w-none" />
      </div>
    </div>
  );
}

/** Line break that only applies on the desktop canvas. */
export function Br() {
  return (
    <>
      {" "}
      <br className="hidden xl:inline" />
    </>
  );
}

/** Small-caps section label, optionally flanked by hairlines. Fades in on scroll. */
export function Eyebrow({
  children,
  lines = false,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  lines?: boolean;
  className?: string;
  /** Reveal delay in ms. */
  delay?: number;
}) {
  const attrs = reveal("up", delay);
  if (!lines) {
    return (
      <p {...attrs} className={`eyebrow ${className}`}>
        {children}
      </p>
    );
  }
  return (
    <div {...attrs} className={`flex items-center justify-center gap-4 xl:gap-[31px] ${className}`}>
      <span className="eyebrow-line h-px w-8 shrink-0 origin-right bg-[rgba(141,198,228,0.42)] xl:w-[78px]" />
      <p className="eyebrow text-center">{children}</p>
      <span className="eyebrow-line h-px w-8 shrink-0 origin-left bg-[rgba(141,198,228,0.42)] xl:w-[78px]" />
    </div>
  );
}

/**
 * Bebas Neue heading: white part + blue part, stacked (default) or inline.
 * Stacked headings reveal line by line on scroll; pass `reveal={false}` to
 * opt out (e.g. inside dialogs that animate as a whole).
 */
export function Heading({
  as: Tag = "h2",
  white,
  blue,
  size,
  leading,
  inline = false,
  className = "",
  reveal: animate = true,
  delay = 100,
}: {
  as?: "h1" | "h2";
  white: string;
  blue: string;
  /** Desktop font size in px (fluid below 1280px). */
  size: number;
  /** Desktop line height in px. */
  leading: number;
  inline?: boolean;
  className?: string;
  reveal?: boolean;
  /** Reveal delay in ms. */
  delay?: number;
}) {
  const attrs = reveal(animate && (inline ? "up" : "lines"), delay);
  const style = {
    ...attrs.style,
    "--size": `${size}px`,
    "--lead": `${leading}px`,
  } as CSSProperties;
  const part = inline ? "" : "block";
  return (
    <Tag {...attrs} className={`display-heading ${className}`} style={style}>
      <span className={`display display-white ${part}`}>{white}</span>
      {inline ? " " : null}
      <span className={`display display-blue ${part}`}>{blue}</span>
    </Tag>
  );
}

export function PrimaryButton({
  href,
  children,
  className = "",
  arrow = "arrow-dark.svg",
  delay = 450,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: string;
  /** Reveal delay in ms. */
  delay?: number;
}) {
  return (
    <Link {...reveal("up", delay)} href={href} className={`btn btn-primary ${className}`}>
      <span>{children}</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={`/assets/${arrow}`} width={22} height={22} />
    </Link>
  );
}

/** Glowing circular icon used by the theme / value cards. Lifts when its `group` card is hovered. */
export function ThemeIcon({ icon }: { icon: string }) {
  return (
    <div className="relative h-[122px] w-[116px] transition-transform duration-500 ease-out group-hover:-translate-y-[6px] xl:absolute xl:left-[134px] xl:top-0">
      <Shade
        always
        src="/assets/ambient-light.svg"
        className="anim-glow left-0 top-[3px] size-[116px]"
        inset="-18.97%"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        src="/assets/fine-halo.svg"
        className="absolute left-[1px] top-[4px] size-[114px] max-w-none"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        src={`/assets/${icon}`}
        className="absolute left-[30px] top-[33px] size-[56px] max-w-none"
      />
    </div>
  );
}

/**
 * Hardcover book render with its glow and shadows. Scales in on scroll, then
 * the book floats gently above its shadow and tilts towards the cursor.
 */
export function BookCover({
  cover,
  base,
  glow,
  cast,
  contact,
  desktop,
  className = "",
  preload = false,
  delay = 200,
}: {
  cover: { src: string; alt: string };
  /** Optional layer beneath the cover artwork (cloth spine, page edges). */
  base?: string;
  glow: ShadeProps;
  cast: ShadeProps;
  contact: ShadeProps;
  /** `xl:` position and size classes for the desktop canvas. */
  desktop: string;
  className?: string;
  preload?: boolean;
  /** Reveal delay in ms. */
  delay?: number;
}) {
  const bookClass =
    "anim-float object-cover transition-transform duration-700 ease-out group-hover:[transform:perspective(1400px)_rotateY(-7deg)_scale(1.02)]";
  return (
    <div
      {...reveal("scale", delay)}
      className={`group relative aspect-[554/758] w-[min(68vw,300px)] drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] xl:absolute xl:aspect-auto xl:filter-none ${className} ${desktop}`}
    >
      <Shade {...glow} className={`anim-glow ${glow.className}`} />
      <Shade {...cast} />
      <Shade {...contact} />
      {base && (
        <Image
          src={base}
          alt=""
          fill
          sizes="(min-width: 1280px) 30vw, 300px"
          preload={preload}
          className={bookClass}
        />
      )}
      <Image
        src={cover.src}
        alt={cover.alt}
        fill
        sizes="(min-width: 1280px) 30vw, 300px"
        preload={preload}
        className={bookClass}
      />
    </div>
  );
}
