"use client";

import { useEffect, useRef, useState } from "react";

function formatTime(seconds: number | null) {
  if (seconds == null || !Number.isFinite(seconds) || seconds < 0) return "--:--";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const stroke = {
  stroke: "#DCEEFF",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

/** Narration card: progress, transport controls, volume and download. */
export default function AudioPlayer({
  title,
  src,
  downloadName,
}: {
  title: string;
  src: string;
  downloadName: string;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState<number | null>(null);
  const [volume, setVolume] = useState(0.67);
  const [muted, setMuted] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    el.volume = volume;
    el.muted = muted;
  }, [volume, muted]);

  async function toggle() {
    const el = audio.current;
    if (!el) return;
    if (playing) {
      el.pause();
      return;
    }
    try {
      await el.play();
      setNotice(null);
    } catch {
      setNotice("This narration is not available yet.");
    }
  }

  function seek(to: number) {
    const el = audio.current;
    if (!el || duration == null) return;
    el.currentTime = Math.min(Math.max(0, to), duration);
    setTime(el.currentTime);
  }

  const progress = duration ? Math.min(100, (time / duration) * 100) : 0;
  const level = muted ? 0 : volume * 100;

  return (
    <div className="relative rounded-[16px] border border-[rgba(190,218,242,0.22)] bg-[rgba(10,35,60,0.84)] px-5 pb-[30px] pt-[20px] sm:px-[31px]">
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onError={() => setDuration(null)}
      />

      <p className="text-center font-sans text-[20px] font-bold leading-[32px] text-snow sm:text-[22px]">
        {title}
      </p>

      {/* Playback progress */}
      <div className="relative mt-[22px] h-[12px]">
        <div className="absolute left-[6px] right-[6px] top-[4px] h-[4px] rounded-[2px] bg-[rgba(112,149,179,0.47)]">
          <div className="h-full rounded-[2px] bg-[#60ceff]" style={{ width: `${progress}%` }} />
        </div>
        <div
          className="pointer-events-none absolute top-0 size-[12px] rounded-full bg-[#60ceff]"
          style={{ left: `calc((100% - 12px) * ${progress / 100})` }}
        />
        <input
          type="range"
          min={0}
          max={duration ?? 0}
          step={0.1}
          value={Math.min(time, duration ?? 0)}
          onChange={(e) => seek(Number(e.target.value))}
          disabled={!duration}
          aria-label={`${title} position`}
          className="absolute inset-0 m-0 w-full cursor-pointer opacity-0 disabled:cursor-default"
        />
      </div>
      <div className="mt-[7px] flex justify-between font-sans text-[16px] font-medium leading-[22px] tracking-[0.03px] text-[#dcebf6]">
        <span>{formatTime(time)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      {/* Transport and volume */}
      <div className="mt-[3px] flex h-[52px] items-center xl:pl-[10px]">
        <button
          type="button"
          onClick={() => seek(time - 15)}
          aria-label="Back 15 seconds"
          className="flex h-[52px] w-[16px] shrink-0 items-center justify-center transition-opacity hover:opacity-80"
        >
          <svg width="16" height="18" viewBox="40 17 16 18" aria-hidden>
            <path d="M41 18V34M55 19L45 26L55 33V19Z" {...stroke} />
          </svg>
        </button>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pause ${title}` : `Play ${title}`}
          className="ml-4 flex size-[52px] shrink-0 items-center justify-center rounded-full transition-[filter,transform] hover:brightness-110 active:scale-95 xl:ml-[40px]"
          style={{
            backgroundImage:
              "linear-gradient(180deg, #70d6ff 0%, #3abaff 56%, #159ff0 100%)",
          }}
        >
          {playing ? (
            <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden>
              <rect x="18" y="17" width="5.5" height="18" rx="1" fill="#03182A" />
              <rect x="28.5" y="17" width="5.5" height="18" rx="1" fill="#03182A" />
            </svg>
          ) : (
            <svg width="52" height="52" viewBox="96 0 52 52" aria-hidden>
              <path
                d="M117.234 18.4832V33.5165L129.334 25.9998L117.234 18.4832Z"
                fill="#03182A"
                stroke="#03182A"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
        <button
          type="button"
          onClick={() => seek(time + 15)}
          aria-label="Forward 15 seconds"
          className="ml-4 flex h-[52px] w-[16px] shrink-0 items-center justify-center transition-opacity hover:opacity-80 xl:ml-[41px]"
        >
          <svg width="16" height="18" viewBox="188 17 16 18" aria-hidden>
            <path d="M203 18V34M189 19L199 26L189 33V19Z" {...stroke} />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? "Unmute" : "Mute"}
          aria-pressed={muted}
          className="ml-auto flex h-[52px] w-[20px] shrink-0 items-center justify-center transition-opacity hover:opacity-80 xl:ml-[68px]"
        >
          <svg width="20" height="16" viewBox="270 18 20 16" aria-hidden>
            <path
              d="M283.6 22.5C284.516 23.4346 285.029 24.6912 285.029 26C285.029 27.3088 284.516 28.5654 283.6 29.5M286.5 19.5C287.377 20.3401 288.075 21.3491 288.552 22.4662C289.029 23.5833 289.275 24.7854 289.275 26C289.275 27.2146 289.029 28.4167 288.552 29.5338C288.075 30.6509 287.377 31.6599 286.5 32.5M271 23H275L280 19V33L275 29H271V23Z"
              {...stroke}
              opacity={muted ? 0.45 : 1}
            />
          </svg>
        </button>
        <div className="relative ml-3 h-[12px] w-[84px] shrink-0 sm:w-[114px] xl:ml-[16px]">
          <div className="absolute left-0 right-0 top-[4px] h-[4px] rounded-[2px] bg-[rgba(114,141,166,0.55)]">
            <div className="h-full rounded-[2px] bg-[#60ceff]" style={{ width: `${level}%` }} />
          </div>
          <div
            className="pointer-events-none absolute top-0 size-[12px] rounded-full bg-[#bdeaff]"
            style={{ left: `calc((100% - 12px) * ${level / 100})` }}
          />
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={muted ? 0 : volume}
            onChange={(e) => {
              setMuted(false);
              setVolume(Number(e.target.value));
            }}
            aria-label={`${title} volume`}
            className="absolute inset-0 m-0 w-full cursor-pointer opacity-0"
          />
        </div>
      </div>

      <div className="mt-[16px] text-center">
        <a
          href={src}
          download={downloadName}
          className="btn btn-outline w-full max-w-[246px] justify-center gap-[17px] bg-[rgba(3,26,50,0.78)] px-0"
        >
          <span>DOWNLOAD AUDIO</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src="/assets/icon-download-light.svg" width={22} height={22} />
        </a>
      </div>
      {notice && (
        <p role="status" className="mt-3 text-center font-sans text-[13px] leading-[20px] text-[#ffb4b4]">
          {notice}
        </p>
      )}
    </div>
  );
}
