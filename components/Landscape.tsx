import Image from "next/image";
import type { CSSProperties } from "react";

export type Mask = { mask: string; size?: string; position?: string };

export type Scene = {
  top: number;
  photo: string;
  /** Opacity mask that fades the scene into the next one. */
  mask: string;
  /** Optional extra cut-out mask applied directly to the photograph. */
  inner?: Mask;
  /** Optional foreground cut-out (ledge, parapet, table…) drawn over the same photograph. */
  ledge?: Mask;
};

export type Fade = {
  top: number;
  height: number;
  left?: number;
  width?: number;
  blur?: number;
  gradient: string;
};

const maskStyle = ({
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

function Photo({ src, preload }: { src: string; preload?: boolean }) {
  return (
    <Image
      src={`/assets/${src}`}
      alt=""
      fill
      sizes="100vw"
      preload={preload}
      className="object-cover"
    />
  );
}

/**
 * Overlapping photographs that fade into each other down the desktop canvas.
 * Hidden below 1280px, where each section uses a `Backdrop` instead.
 */
export default function Landscape({
  scenes,
  fades,
}: {
  scenes: Scene[];
  fades: Fade[];
}) {
  return (
    <div className="pointer-events-none absolute inset-0 hidden xl:block" aria-hidden>
      {scenes.map((scene, i) => (
        <div
          key={scene.photo}
          className="absolute left-0 h-[1201px] w-[1920px]"
          style={{ top: scene.top }}
        >
          <div className="absolute inset-0" style={maskStyle({ mask: scene.mask })}>
            {scene.inner ? (
              <div className="absolute inset-0" style={maskStyle(scene.inner)}>
                <Photo src={scene.photo} preload={i === 0} />
              </div>
            ) : (
              <Photo src={scene.photo} preload={i === 0} />
            )}
          </div>
          {scene.ledge && (
            <div className="absolute inset-0" style={maskStyle({ mask: scene.mask })}>
              <div className="absolute inset-0" style={maskStyle(scene.ledge)}>
                <Photo src={scene.photo} />
              </div>
            </div>
          )}
        </div>
      ))}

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
