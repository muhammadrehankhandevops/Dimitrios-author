import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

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

/** Small-caps section label, optionally flanked by hairlines. */
export function Eyebrow({
  children,
  lines = false,
  className = "",
}: {
  children: ReactNode;
  lines?: boolean;
  className?: string;
}) {
  if (!lines) return <p className={`eyebrow ${className}`}>{children}</p>;
  return (
    <div className={`flex items-center justify-center gap-4 xl:gap-[31px] ${className}`}>
      <span className="h-px w-8 shrink-0 bg-[rgba(141,198,228,0.42)] xl:w-[78px]" />
      <p className="eyebrow text-center">{children}</p>
      <span className="h-px w-8 shrink-0 bg-[rgba(141,198,228,0.42)] xl:w-[78px]" />
    </div>
  );
}

/** Bebas Neue heading: white part + blue part, stacked (default) or inline. */
export function Heading({
  as: Tag = "h2",
  white,
  blue,
  size,
  leading,
  inline = false,
  className = "",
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
}) {
  const style = { "--size": `${size}px`, "--lead": `${leading}px` } as CSSProperties;
  const part = inline ? "" : "block";
  return (
    <Tag className={`display-heading ${className}`} style={style}>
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
}: {
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: string;
}) {
  return (
    <Link href={href} className={`btn btn-primary ${className}`}>
      <span>{children}</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={`/assets/${arrow}`} width={22} height={22} />
    </Link>
  );
}

/** Glowing circular icon used by the theme / value cards. */
export function ThemeIcon({ icon }: { icon: string }) {
  return (
    <div className="relative h-[122px] w-[116px] xl:absolute xl:left-[134px] xl:top-0">
      <Shade
        always
        src="/assets/ambient-light.svg"
        className="left-0 top-[3px] size-[116px]"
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

/** Hardcover book render with its glow and shadows. */
export function BookCover({
  cover,
  base,
  glow,
  cast,
  contact,
  desktop,
  className = "",
  preload = false,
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
}) {
  return (
    <div
      className={`relative aspect-[554/758] w-[min(68vw,300px)] drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] xl:absolute xl:aspect-auto xl:filter-none ${className} ${desktop}`}
    >
      <Shade {...glow} />
      <Shade {...cast} />
      <Shade {...contact} />
      {base && (
        <Image
          src={base}
          alt=""
          fill
          sizes="(min-width: 1280px) 30vw, 300px"
          preload={preload}
          className="object-cover"
        />
      )}
      <Image
        src={cover.src}
        alt={cover.alt}
        fill
        sizes="(min-width: 1280px) 30vw, 300px"
        preload={preload}
        className="object-cover"
      />
    </div>
  );
}
