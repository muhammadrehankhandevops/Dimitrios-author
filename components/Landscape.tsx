import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

export type Mask = { mask: string; size?: string; position?: string };

export type Scene = {
  top: number;
  /** Scene height in px (default 1201). */
  height?: number;
  photo: string;
  /** Opacity mask that fades the scene into the next one. Omit for an unmasked photograph. */
  mask?: string;
  /** Optional extra cut-out mask applied directly to the photograph. */
  inner?: Mask;
  /** Photograph frame inside the scene (defaults to the whole scene). */
  box?: { left: number; top: number; width: number; height: number };
  /** Custom photograph geometry inside its frame (Figma crop), e.g. { top: "-11%", height: "121%", width: "100%" }. */
  crop?: CSSProperties;
  /** Optional foreground cut-out (ledge, parapet, table…) drawn over the same photograph. */
  ledge?: Mask;
  /** Extra layers (gradients, shades) rendered inside the masked scene, above the photograph. */
  extras?: ReactNode;
  preload?: boolean;
};

export type Fade = {
  top: number;
  height: number;
  left?: number;
  width?: number;
  blur?: number;
  gradient: string;
};

export const maskStyle = ({
  mask,
  size = "1920px 1201px",
  position = "0px 0px",
}: Mask): CSSProperties => {
  const image = `url("/assets/${mask}")`;
  return {
    maskImage: image,
    WebkitMaskImage: image,
    maskSize: size,
    WebkitMaskSize: size,
    maskPosition: position,
    WebkitMaskPosition: position,
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
  };
};

function Photo({
  src,
  preload,
  crop,
  box,
}: {
  src: string;
  preload?: boolean;
  crop?: CSSProperties;
  box?: Scene["box"];
}) {
  const frame: CSSProperties = box
    ? { left: box.left, top: box.top, width: box.width, height: box.height }
    : { inset: 0 };
  return (
    <div className="absolute overflow-hidden" style={frame}>
      {crop ? (
        <Image
          src={`/assets/${src}`}
          alt=""
          width={1586}
          height={992}
          sizes="100vw"
          preload={preload}
          className="absolute max-w-none"
          style={crop}
        />
      ) : (
        <Image
          src={`/assets/${src}`}
          alt=""
          fill
          sizes="100vw"
          preload={preload}
          className="object-cover"
        />
      )}
    </div>
  );
}

/**
 * Overlapping photographs that fade into each other down the desktop canvas.
 * Hidden below 1280px, where each section uses a `Backdrop` instead.
 */
export default function Landscape({
  scenes,
  fades = [],
  before,
  children,
}: {
  scenes: Scene[];
  fades?: Fade[];
  /** Layers rendered beneath the scenes. */
  before?: ReactNode;
  /** Layers rendered above the scenes and fades. */
  children?: ReactNode;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 hidden xl:block" aria-hidden>
      {before}

      {scenes.map((scene, i) => {
        const height = scene.height ?? 1201;
        const sceneMask = scene.mask
          ? maskStyle({ mask: scene.mask, size: `1920px ${height}px` })
          : undefined;
        const photo = (withInner: boolean, preload?: boolean) => {
          const p = (
            <Photo
              src={scene.photo}
              preload={preload}
              crop={scene.crop}
              box={scene.box}
            />
          );
          return withInner && scene.inner ? (
            <div className="absolute inset-0" style={maskStyle(scene.inner)}>
              {p}
            </div>
          ) : (
            p
          );
        };
        return (
          <div
            key={`${scene.photo}-${i}`}
            className="absolute left-0 w-[1920px] overflow-hidden"
            style={{ top: scene.top, height }}
          >
            <div className="absolute inset-0" style={sceneMask}>
              {photo(true, scene.preload)}
              {scene.extras}
            </div>
            {scene.ledge && (
              <div className="absolute inset-0" style={sceneMask}>
                <div className="absolute inset-0" style={maskStyle(scene.ledge)}>
                  {photo(false)}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {fades.map((fade, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: fade.top,
            height: fade.height,
            left: fade.left ?? 0,
            width: fade.width ?? 1920,
            filter: fade.blur ? `blur(${fade.blur}px)` : undefined,
            backgroundImage: fade.gradient,
          }}
        />
      ))}

      {children}
    </div>
  );
}

/**
 * The homepage's horizon ("A last light on the horizon") and its fade into
 * the footer, reused at the bottom of the inner pages. `ledge` adds the thin
 * strip of the western stone ledge above the horizon.
 */
export function SharedHorizon({
  top,
  ledge = true,
  children,
}: {
  top: number;
  ledge?: boolean;
  children?: ReactNode;
}) {
  const ledgeMask = maskStyle({ mask: "mask-western-ledge.svg" });
  return (
    <div
      className="absolute left-0 h-[1329px] w-[1920px] overflow-hidden"
      style={{ top }}
    >
      {ledge && (
        <div className="absolute left-0 top-[110px] h-[163px] w-[1920px] overflow-hidden">
          <div
            className="absolute left-0 top-[-1038px] h-[1201px] w-[1920px]"
            style={maskStyle({
              mask: "mask-horizon-strip.svg",
              size: "1920px 163px",
              position: "0px 1038px",
            })}
          >
            <div className="absolute inset-0" style={ledgeMask}>
              <Photo src="bg-western-ledge.png" />
            </div>
            <div className="absolute inset-0" style={ledgeMask}>
              <div
                className="absolute inset-0"
                style={maskStyle({
                  mask: "mask-ledge-left.svg",
                  position: "0px 734.612px",
                  size: "1190px 466.388px",
                })}
              >
                <Photo src="bg-western-ledge.png" />
              </div>
            </div>
          </div>
        </div>
      )}
      <div
        className="absolute left-0 top-0 h-[1201px] w-[1920px]"
        style={maskStyle({ mask: "mask-last-light.svg" })}
      >
        <Photo src="bg-last-light.png" />
      </div>
      <div
        className="absolute left-[-107px] top-[182px] h-[1147px] w-[2230px] blur-[16.75px]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(3,20,38,0) 0%, #031426 74.381%)",
        }}
      />
      {children}
    </div>
  );
}

/**
 * Full-bleed section background for screens below 1280px: the same
 * photograph as the desktop scene, darkened for legibility.
 */
export function Backdrop({
  src,
  position = "50% 50%",
  eager = false,
}: {
  src: string;
  position?: string;
  eager?: boolean;
}) {
  return (
    <div className="absolute inset-0 xl:hidden" aria-hidden>
      <Image
        src={`/assets/${src}`}
        alt=""
        fill
        sizes="100vw"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(3,20,38,0.82) 0%, rgba(3,20,38,0.45) 40%, rgba(3,20,38,0.6) 70%, rgba(3,20,38,0.95) 100%)",
        }}
      />
    </div>
  );
}
