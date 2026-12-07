import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import ConnectSection from "@/components/ConnectSection";
import Landscape, {
  Backdrop,
  type Fade,
  type Scene,
} from "@/components/Landscape";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { BookOverlays, OverlayButton } from "@/components/book-overlays";
import { reveal } from "@/components/motion";
import RatingSummary from "@/components/RatingSummary";
import { book } from "@/lib/book";
import {
  BookCover,
  Br,
  Eyebrow,
  Heading,
  PrimaryButton,
  Shade,
  ThemeIcon,
} from "@/components/ui";

const scenes: Scene[] = [
  {
    top: 0,
    photo: "bg-mountain-road.png",
    mask: "mask-mountain-road.svg",
    ledge: {
      mask: "mask-ledge-right.svg",
      position: "742px 730.608px",
      size: "1178px 470.392px",
    },
  },
  { top: 954, photo: "bg-stone-houses.png", mask: "mask-stone-houses.svg" },
  { top: 1900, photo: "bg-forest-valley.png", mask: "mask-forest-valley.svg" },
  { top: 2830, photo: "bg-mist-hills.png", mask: "mask-mist-hills.svg" },
  { top: 3740, photo: "bg-reader.png", mask: "mask-reader.svg" },
  {
    top: 4730,
    photo: "bg-western-ledge.png",
    mask: "mask-western-ledge.svg",
    ledge: {
      mask: "mask-ledge-left.svg",
      position: "0px 734.612px",
      size: "1190px 466.388px",
    },
  },
  { top: 5658, photo: "bg-last-light.png", mask: "mask-last-light.svg" },
];

const fades: Fade[] = [
  // Valley shadow between road and village
  {
    top: 884,
    height: 317,
    left: -138,
    width: 2141,
    blur: 50,
    gradient:
      "linear-gradient(180deg, rgba(2,19,36,0.82) 0%, #021324 50%, rgba(0,38,80,0.81) 100%)",
  },
  // Twilight under the oak
  {
    top: 4676,
    height: 252,
    gradient:
      "linear-gradient(180deg, rgba(2,19,36,0) 0%, rgba(2,19,36,0.33) 50%, rgba(2,19,36,0) 100%)",
  },
  // Fade into the footer
  {
    top: 5840,
    height: 1147,
    left: -107,
    width: 2230,
    blur: 16.75,
    gradient: "linear-gradient(180deg, rgba(3,20,38,0) 0%, #031426 74.381%)",
  },
];

const themes = [
  {
    title: "Friendship",
    icon: "icon-users.svg",
    lines: ["The bonds that", "give life meaning."],
  },
  {
    title: "Kindness",
    icon: "icon-heart.svg",
    lines: ["A simple strength", "that changes lives."],
  },
  {
    title: "Perseverance",
    icon: "icon-mountain.svg",
    lines: ["Moving forward", "through life’s challenges."],
  },
  {
    title: "Humanity",
    icon: "icon-leaf.svg",
    lines: ["Reflections on what", "brings us closer together."],
  },
];

export default function Home() {
  return (
    <main className="canvas" style={{ "--canvas-h": "6987px" } as CSSProperties}>
      <Landscape scenes={scenes} fades={fades} />

      {/* 01 — Header and hero */}
      <section
        id="home"
        className="relative overflow-hidden xl:absolute xl:left-0 xl:top-0 xl:h-[1140px] xl:w-[1920px] xl:overflow-visible"
      >
        <Backdrop src="bg-mountain-road.png" position="50% 65%" eager />
        <Shade
          src="/assets/shade-title.svg"
          className="left-[-200px] top-[80px] h-[663px] w-[1210px]"
          inset="-22.62% -12.4%"
        />
        <SiteHeader current="Home" />

        <div className="relative px-6 pb-20 pt-8 sm:px-10 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-12 md:px-16 md:pt-12 xl:contents">
          <div className="flex flex-col items-start gap-5 xl:contents">
            <Eyebrow className="xl:absolute xl:left-[192px] xl:top-[235px]">
              THE BOOK
            </Eyebrow>
            <Heading
              as="h1"
              white="HAVE YOU READ"
              blue="DIMITRIOS LATELY?"
              size={121}
              leading={116}
              className="xl:absolute xl:left-[192px] xl:top-[285px] xl:w-[905px]"
            />
            <p
              {...reveal("up", 350)}
              className="body-copy max-w-[560px] xl:absolute xl:left-[192px] xl:top-[546px] xl:w-[678px] xl:max-w-none xl:text-[25px] xl:leading-[39px]"
            >
              A thoughtful exploration of human connection,
              <Br />
              kindness, and the experiences that shape
              <Br />a more compassionate life.
            </p>
            <div className="mt-2 flex flex-wrap gap-3 xl:contents">
              <PrimaryButton
                href="/the-book"
                delay={480}
                className="xl:absolute xl:left-[192px] xl:top-[698px] xl:w-[253px] xl:px-[27px]"
              >
                EXPLORE THE BOOK
              </PrimaryButton>
              <Link
                {...reveal("up", 560)}
                href="/about"
                className="btn btn-outline bg-[rgba(3,26,50,0.78)] xl:absolute xl:left-[467px] xl:top-[698px] xl:w-[238px] xl:justify-center xl:px-0"
              >
                ABOUT THE AUTHOR
              </Link>
            </div>
          </div>
          <BookCover
            className="mx-auto mt-12 md:mt-0"
            desktop="xl:left-[1100px] xl:top-[148px] xl:h-[758.105px] xl:w-[554px]"
            cover={{
              src: "/assets/book-cover-hero.png",
              alt: "Have You Read Dimitrios Lately? — hardcover",
            }}
            glow={{
              src: "/assets/hero-book-glow.svg",
              className: "left-[-12px] top-[-5px] h-[697.457px] w-[578px]",
              inset: "-7.31% -8.82%",
            }}
            cast={{
              src: "/assets/hero-book-cast.svg",
              className: "left-[-58px] top-[711.11px] h-[57px] w-[650px]",
              inset: "-36.84% -3.23%",
            }}
            contact={{
              src: "/assets/hero-book-contact.svg",
              className:
                "left-[4.86px] top-[712.42px] h-[43.737px] w-[545.253px]",
              inset: "-9.15% -0.73%",
            }}
            preload
          />
        </div>
      </section>

      {/* 02 — A message behind the book */}
      <section className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[1140px] xl:h-[930px] xl:w-[1920px] xl:overflow-visible">
        <Backdrop src="bg-stone-houses.png" position="15% 50%" />
        <Shade
          src="/assets/shade-hills.svg"
          className="left-[840px] top-[164px] h-[522px] w-[1130px]"
          inset="-26.82% -12.39%"
        />
        <div className="relative flex flex-col items-start gap-5 px-6 py-20 sm:px-10 md:ml-auto md:max-w-[760px] md:px-16 md:py-28 xl:contents">
          <Eyebrow className="xl:absolute xl:left-[999px] xl:top-[233px]">
            A MESSAGE BEHIND THE BOOK
          </Eyebrow>
          <Heading
            white="MORE THAN A BOOK —"
            blue="A HUMAN EXPERIENCE."
            size={90}
            leading={91}
            className="xl:absolute xl:left-[999px] xl:top-[292px] xl:w-[790px]"
          />
          <p
            {...reveal("up", 300)}
            className="body-copy max-w-[560px] xl:absolute xl:left-[999px] xl:top-[510px] xl:w-[685px] xl:max-w-none xl:text-[24px] xl:leading-[39px]"
          >
            A collection of thoughtful essays and reflections that look closely
            at friendship, kindness, perseverance, and the everyday moments that
            reveal what it means to be human.
          </p>
        </div>
      </section>

      {/* 03 — Themes at the heart of the book */}
      <section className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[2070px] xl:h-[810px] xl:w-[1920px] xl:overflow-visible">
        <Backdrop src="bg-forest-valley.png" />
        <Shade
          src="/assets/mist-themes.svg"
          className="left-[160px] top-[46px] h-[700px] w-[1600px]"
          inset="-17.86% -7.81%"
        />
        <div className="relative flex flex-col items-center gap-5 px-6 py-20 text-center sm:px-10 md:px-16 xl:contents">
          <Eyebrow lines className="xl:absolute xl:inset-x-0 xl:top-[91px]">
            THEMES AT THE HEART OF THE BOOK
          </Eyebrow>
          <Heading
            white="LIFE, PEOPLE, AND"
            blue="THE CONNECTIONS BETWEEN."
            size={89}
            leading={89}
            className="xl:absolute xl:inset-x-0 xl:top-[149px] xl:text-center"
          />
          <ul className="mt-8 grid w-full max-w-[760px] grid-cols-1 gap-10 sm:grid-cols-2 xl:absolute xl:left-[192px] xl:top-[412px] xl:mt-0 xl:flex xl:w-auto xl:max-w-none xl:gap-0">
            {themes.map((theme, i) => (
              <li
                key={theme.title}
                {...reveal("up", 250 + i * 120)}
                className="group relative flex flex-col items-center xl:block xl:h-[268px] xl:w-[384px]"
              >
                <ThemeIcon icon={theme.icon} />
                <h3 className="mt-3 font-sans text-[24px] font-bold leading-[32px] text-snow xl:absolute xl:inset-x-0 xl:top-[151px] xl:mt-0 xl:text-[29px] xl:leading-[40px]">
                  {theme.title}
                </h3>
                <p className="body-copy mt-2 xl:absolute xl:inset-x-0 xl:top-[204px] xl:mt-0 xl:whitespace-nowrap xl:text-[22px] xl:leading-[33px]">
                  {theme.lines[0]}
                  <Br />
                  {theme.lines[1]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 — Meet the author */}
      <section className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[2880px] xl:h-[1030px] xl:w-[1920px] xl:overflow-visible">
        <Backdrop src="bg-mist-hills.png" />
        <Shade
          src="/assets/shade-biography.svg"
          className="left-[870px] top-[100px] h-[825px] w-[1160px]"
          inset="-15.52% -11.03%"
        />
        <div className="relative grid gap-10 px-6 py-20 sm:px-10 md:grid-cols-2 md:items-center md:gap-14 md:px-16 xl:contents">
          <div
            {...reveal("left", 100)}
            className="relative aspect-[713/478] w-full overflow-hidden rounded-[18px] border border-[rgba(213,236,253,0.21)] shadow-[0px_15px_46px_0px_rgba(0,8,19,0.38)] xl:absolute xl:left-[192px] xl:top-[257px] xl:aspect-auto xl:h-[478px] xl:w-[713px]"
          >
            <Image
              src="/assets/author.png"
              alt="Dimitrios Laskaris in Greece"
              width={1266}
              height={518}
              quality={90}
              sizes="(min-width: 1280px) 62vw, 100vw"
              className="kenburns absolute left-[-21.46%] top-0 h-full w-[163.85%] max-w-none [transform-origin:43.6%_50%]"
            />
          </div>
          <div className="flex flex-col items-start gap-5 xl:contents">
            <Eyebrow className="xl:absolute xl:left-[1000px] xl:top-[163px]">
              MEET THE AUTHOR
            </Eyebrow>
            <Heading
              white="DIMITRIOS"
              blue="LASKARIS"
              size={97}
              leading={92}
              className="xl:absolute xl:left-[1000px] xl:top-[216px] xl:w-[700px]"
            />
            <p
              {...reveal("up", 300)}
              className="body-copy xl:absolute xl:left-[1000px] xl:top-[435px] xl:w-[705px] xl:text-[22px] xl:leading-[35px]"
            >
              Dimitrios Laskaris is a reflective writer whose work is shaped by a
              lifetime of observation, hard work, and personal experience.
            </p>
            <p
              {...reveal("up", 380)}
              className="body-copy xl:absolute xl:left-[1000px] xl:top-[525px] xl:w-[705px] xl:text-[22px] xl:leading-[35px]"
            >
              Born in Greece, his journey through life has influenced his
              understanding of people and the world around him. Guided by
              empathy, clear thinking, and a deep concern for truth, fairness,
              and kindness, his writing invites readers to pause, reflect, and
              rediscover what truly matters.
            </p>
            <Link
              {...reveal("up", 480)}
              href="/about"
              className="btn btn-outline mt-2 bg-[rgba(2,22,42,0.29)] xl:absolute xl:left-[1000px] xl:top-[737px] xl:mt-0 xl:w-[192px] xl:justify-between xl:px-[28px]"
            >
              <span>READ MORE</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" src="/assets/arrow-light.svg" width={22} height={22} />
            </Link>
          </div>
        </div>
      </section>

      {/* 05 — A moment of reflection */}
      <section className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[3910px] xl:h-[900px] xl:w-[1920px] xl:overflow-visible">
        <Backdrop src="bg-reader.png" position="30% 50%" />
        <Shade
          src="/assets/dusk-reflection.svg"
          className="left-[966px] top-[101px] h-[493px] w-[1030px]"
          inset="-25.35% -12.14%"
        />
        <div className="relative flex flex-col items-center gap-6 px-6 py-24 text-center sm:px-10 md:py-32 xl:contents">
          <Eyebrow
            lines
            className="xl:absolute xl:left-[917px] xl:top-[222px] xl:w-[846px]"
          >
            A MOMENT OF REFLECTION
          </Eyebrow>
          <blockquote
            {...reveal("blur", 150)}
            className="max-w-[640px] font-serif text-[28px] italic leading-[42px] text-snow sm:text-[34px] sm:leading-[50px] xl:absolute xl:left-[917px] xl:top-[302px] xl:w-[846px] xl:max-w-none xl:text-[50px] xl:leading-[73px]"
          >
            Kindness, when practiced with
            <Br />
            sincerity, is one of life’s
            <Br />
            greatest strengths.
          </blockquote>
        </div>
      </section>

      {/* 06 — Discover the book */}
      <section
        id="the-book"
        className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[4810px] xl:h-[1030px] xl:w-[1920px] xl:overflow-visible"
      >
        <Backdrop src="bg-western-ledge.png" position="50% 60%" />
        <Shade
          src="/assets/shade-book-intro.svg"
          className="left-[867px] top-[109px] h-[550px] w-[1150px]"
          inset="-25.45% -12.17%"
        />
        <div className="relative grid gap-12 px-6 py-20 sm:px-10 md:grid-cols-[auto_1fr] md:items-center md:gap-16 md:px-16 xl:contents">
          <BookCover
            className="mx-auto"
            desktop="xl:left-[267px] xl:top-[145px] xl:h-[697.895px] xl:w-[510px]"
            cover={{
              src: "/assets/book-cover-spine.png",
              alt: "Have You Read Dimitrios Lately? — spine view",
            }}
            glow={{
              src: "/assets/spine-book-glow.svg",
              className: "left-[-12px] top-[-5px] h-[642.063px] w-[534px]",
              inset: "-7.94% -9.55%",
            }}
            cast={{
              src: "/assets/spine-book-cast.svg",
              className: "left-[-58px] top-[650.89px] h-[57px] w-[606px]",
              inset: "-36.84% -3.47%",
            }}
            contact={{
              src: "/assets/spine-book-contact.svg",
              className:
                "left-[5.37px] top-[648.68px] h-[48.316px] w-[497.474px]",
              inset: "-8.28% -0.8%",
            }}
          />
          <BookOverlays>
            <div className="flex flex-col items-start gap-5 xl:contents">
              <Heading
                white="HAVE YOU READ"
                blue="DIMITRIOS LATELY?"
                size={90}
                leading={91}
                className="xl:absolute xl:left-[969px] xl:top-[209px] xl:w-[649px]"
              />
              <p
                {...reveal("up", 250)}
                className="font-sans text-[18px] font-medium leading-[28px] tracking-[0.03px] text-mist xl:absolute xl:left-[969px] xl:top-[388px] xl:text-[25px] xl:leading-[36px]"
              >
                By Dimitrios Laskaris
              </p>
              <div
                {...reveal("up", 330)}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 xl:absolute xl:left-[969px] xl:top-[452px] xl:h-[36px] xl:flex-nowrap xl:gap-0"
              >
                <RatingSummary />
                <span
                  className="hidden h-[20px] w-px bg-[rgba(190,218,242,0.35)] xl:ml-[17px] xl:block"
                  aria-hidden
                />
                <OverlayButton
                  overlay="reader-reviews"
                  className="link font-sans text-[17px] font-bold leading-[32px] text-[#68ceff] underline [text-underline-position:from-font] xl:ml-[23px] xl:text-[19px]"
                >
                  View All Reviews
                </OverlayButton>
              </div>
              <p
                {...reveal("up", 400)}
                className="body-copy xl:absolute xl:left-[971px] xl:top-[501px] xl:w-[859px] xl:text-[23px] xl:leading-[36px]"
              >
                A thoughtful collection of essays, reflections, and poetry
                exploring life, friendship, kindness, perseverance, and the
                connections that make us human.
              </p>
              <div
                {...reveal("up", 480)}
                className="mt-2 grid w-full gap-3 sm:grid-cols-2 xl:absolute xl:left-[972px] xl:top-[605px] xl:mt-0 xl:block xl:h-[152px] xl:w-[526px]"
              >
                <a
                  href={book.readUrl}
                  download
                  className="btn btn-primary justify-center gap-[17px] px-0 xl:absolute xl:left-0 xl:top-0 xl:w-[250px]"
                >
                  <span>READ BOOK</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" src="/assets/icon-download.svg" width={22} height={22} />
                </a>
                <OverlayButton
                  overlay="listen"
                  className="btn btn-outline justify-center gap-[17px] bg-[rgba(3,26,50,0.78)] px-0 xl:absolute xl:left-[262px] xl:top-0 xl:w-[250px]"
                >
                  <span>LISTEN NOVEL</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" src="/assets/icon-headphones.svg" width={22} height={22} />
                </OverlayButton>
                <OverlayButton
                  overlay="buy"
                  className="btn btn-outline justify-center gap-[17px] bg-[rgba(3,26,50,0.78)] px-0 xl:absolute xl:left-0 xl:top-[77px] xl:w-[250px]"
                >
                  <span>BUY THIS BOOK</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" src="/assets/icon-external.svg" width={22} height={22} />
                </OverlayButton>
                <OverlayButton
                  overlay="write-review"
                  className="btn btn-outline justify-center gap-[17px] bg-[rgba(3,26,50,0.78)] px-0 xl:absolute xl:left-[262px] xl:top-[77px] xl:w-[250px]"
                >
                  <span>WRITE A REVIEW</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" src="/assets/icon-review.svg" width={22} height={22} />
                </OverlayButton>
              </div>
            </div>
          </BookOverlays>
        </div>
      </section>

      {/* 07 — Let’s connect */}
      <ConnectSection id="contact" top={5840} />

      <SiteFooter top={6398} />
    </main>
  );
}
