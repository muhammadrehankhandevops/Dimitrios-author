import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import ConnectSection from "@/components/ConnectSection";
import Landscape, {
  Backdrop,
  SharedHorizon,
  type Fade,
  type Scene,
} from "@/components/Landscape";
import { reveal } from "@/components/motion";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import {
  BookCover,
  Br,
  Eyebrow,
  Heading,
  PrimaryButton,
  Shade,
  ThemeIcon,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "About — Dimitrios Laskaris",
  description:
    "Meet Dimitrios Laskaris, a reflective writer whose words are shaped by a lifetime of observation, personal experience, and a deep belief in kindness and human connection.",
};

const cutout = { size: "1922px 1203px", position: "-1px -1px" };

const scenes: Scene[] = [
  {
    top: 0,
    height: 1005,
    photo: "about-bg-portico.png",
    mask: "about-mask-surround-1.svg",
    inner: {
      mask: "about-mask-portico.svg",
      size: "1922px 1007px",
      position: "-1px -1px",
    },
    crop: { left: 0, top: "-19.5%", width: "100.01%", height: "119.5%" },
    ledge: {
      mask: "about-mask-parapet.svg",
      position: "760.801px 651.906px",
      size: "1159.199px 353.094px",
    },
    preload: true,
  },
  { top: 910, photo: "about-bg-lantern.png", mask: "about-mask-lantern.svg" },
  {
    top: 1923,
    photo: "about-bg-notebook.png",
    mask: "about-mask-surround-2.svg",
    inner: { mask: "about-mask-notebook.svg", ...cutout },
    ledge: {
      mask: "about-mask-notebook-pen.svg",
      position: "832.801px 691.776px",
      size: "902.4px 360.3px",
    },
  },
  { top: 2950, photo: "about-bg-olive.png", mask: "about-mask-olive.svg" },
  {
    top: 3999,
    photo: "about-bg-terrace.png",
    mask: "about-mask-surround-3.svg",
    inner: { mask: "about-mask-terrace.svg", ...cutout },
    ledge: {
      mask: "about-mask-table-candle.svg",
      position: "0px 634.128px",
      size: "1444.801px 566.872px",
    },
  },
];

const night = (a: number) => `rgba(3,20,38,${a})`;

const fades: Fade[] = [
  // Darken sky behind navigation
  {
    top: 0,
    height: 260,
    gradient: `linear-gradient(180deg, ${night(0.87)} 0%, ${night(0.68)} 45%, ${night(0)} 100%)`,
  },
  // Night air • portico to passage
  {
    top: 811,
    height: 381,
    blur: 58.2,
    gradient:
      "linear-gradient(180deg, rgba(1,31,67,0.09) 0%, rgba(1,31,67,0.055) 9%, rgba(1,31,67,0.36) 22%, rgba(1,31,67,0.58) 34%, rgba(1,31,67,0.14) 45%, rgb(1,31,67) 47%, rgba(3,20,38,0.82) 55%, rgba(3,20,38,0.91) 63%, rgba(3,20,38,0.51) 76%, rgba(3,20,38,0.11) 90%, rgba(3,20,38,0) 100%)",
  },
  // Night air • passage to study
  {
    top: 1820,
    height: 440,
    gradient: `linear-gradient(180deg, ${night(0)} 0%, ${night(0.13)} 15%, ${night(0.5)} 31%, ${night(0.83)} 44%, ${night(0.88)} 51%, ${night(0.69)} 61%, ${night(0.28)} 75%, ${night(0.055)} 89%, ${night(0)} 100%)`,
  },
  // Night air • desk to distant headlands
  {
    top: 2977,
    height: 314,
    gradient: `linear-gradient(180deg, ${night(0)} 0%, ${night(0.4)} 23%, ${night(0.84)} 42%, ${night(0.87)} 57%, ${night(0.36)} 76%, ${night(0)} 100%)`,
  },
  // Deep blue over the bay
  {
    top: 3010,
    height: 1100,
    gradient: `linear-gradient(180deg, ${night(0)} 0%, ${night(0.61)} 21%, ${night(0.55)} 60%, ${night(0.36)} 86%, ${night(0)} 100%)`,
  },
  // Night air • headlands to terrace
  {
    top: 3900,
    height: 369,
    blur: 75,
    gradient:
      "linear-gradient(180deg, rgba(19,48,82,0) 0%, rgba(19,48,82,0.16) 16%, rgba(13,39,69,0.8) 34%, rgba(3,20,38,0.88) 48%, rgba(3,20,38,0.84) 57%, rgba(3,20,38,0.43) 71%, rgba(3,20,38,0.1) 87%, rgba(3,20,38,0) 100%)",
  },
  // Night air • terrace to mountain horizon
  {
    top: 4934,
    height: 293,
    gradient:
      "linear-gradient(180deg, rgba(3,20,38,0) 0%, rgba(3,20,38,0.18) 18%, rgba(3,24,47,0.81) 40%, rgba(2,24,57,0.55) 54%, rgba(2,24,57,0.7) 68%, rgba(2,24,57,0.12) 86%, rgba(2,24,57,0) 100%)",
  },
];

const values = [
  {
    title: "Kindness",
    icon: "icon-heart.svg",
    lines: [
      "Recognizing the quiet strength",
      "of sincere compassion in",
      "everyday life.",
    ],
  },
  {
    title: "Truth & Fairness",
    icon: "icon-scales.svg",
    lines: [
      "Encouraging honest thinking",
      "and a deeper consideration of",
      "how we treat others.",
    ],
  },
  {
    title: "Friendship",
    icon: "icon-users.svg",
    lines: [
      "Reflecting on the connections",
      "that bring meaning and warmth",
      "to human experience.",
    ],
  },
  {
    title: "Perseverance",
    icon: "icon-mountain.svg",
    lines: [
      "Finding strength and",
      "understanding through life’s",
      "difficulties and experiences.",
    ],
  },
];

/** Walnut-framed author photograph resting on the limestone parapet. */
function FramedPhotograph() {
  return (
    <div
      {...reveal("right", 150)}
      className="relative mx-auto aspect-[608/458] w-full max-w-[608px] drop-shadow-[0_24px_40px_rgba(0,0,0,0.5)] xl:absolute xl:left-[1100px] xl:top-[356px] xl:mx-0 xl:aspect-auto xl:h-[458px] xl:w-[608px] xl:max-w-none xl:filter-none"
    >
      <Shade
        src="/assets/about-frame-cast.svg"
        className="left-[-78px] top-[429px] h-[50px] w-[695px]"
        inset="-40% -2.88%"
      />
      <Shade
        src="/assets/about-frame-contact.svg"
        className="left-[-8px] top-[451px] h-[14px] w-[626px]"
        inset="-28.57% -0.64%"
      />
      {/* Frame depth • shadowed edge */}
      <div
        className="absolute bottom-[-2px] left-[-7px] right-[5px] top-[3px] rounded-[4px]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgb(118,91,65) 0%, rgb(48,43,39) 3.2%, rgb(31,32,34) 67%, rgb(12,16,25) 100%)",
        }}
      />
      {/* Walnut frame • outside edge */}
      <div
        className="absolute inset-0 rounded-[4px] border-[1.4px] border-solid border-[#eed3a1]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgb(174,144,113) 0%, rgb(85,67,51) 1.8%, rgb(51,42,35) 52%, rgb(23,22,26) 98%, rgb(13,18,29) 100%)",
        }}
      />
      {/* Recessed moulding */}
      <div
        className="absolute inset-[6px] rounded-[2px]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #171c22 0%, #392c1d 40%, #ae895e 100%)",
        }}
      />
      {/* Warm paper mount */}
      <div
        className="absolute inset-[10px]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #f1e4c9 0%, #e4dac6 65%, #cbc0a8 100%)",
        }}
      />
      {/* Photograph */}
      <div className="absolute bottom-[31px] left-[27px] right-[27px] top-[27px] overflow-hidden border border-solid border-[rgba(68,57,46,0.66)]">
        <Image
          src="/assets/author.png"
          alt="Dimitrios Laskaris in Greece"
          width={1266}
          height={518}
          quality={90}
          sizes="(min-width: 1280px) 52vw, 100vw"
          className="kenburns absolute left-[-24.18%] top-0 h-full w-[176.46%] max-w-none [transform-origin:42%_50%]"
        />
        <div className="absolute inset-0 shadow-[inset_1px_2px_5px_0px_rgba(37,28,14,0.42)]" />
      </div>
      {/* Reflected light on the glass */}
      <div
        className="pointer-events-none absolute inset-[11px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(12,35,66,0.14) 0%, rgba(19,40,65,0.035) 32%, rgba(251,219,172,0.015) 74%, rgba(255,234,192,0.11) 100%)",
        }}
      />
      {/* Highlight along the right edge */}
      <div
        className="absolute bottom-[5px] right-[1.6px] top-[3px] w-[1.4px]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(255,218,147,0.93) 0%, rgba(214,163,101,0.62) 70%, rgba(104,79,52,0.24) 100%)",
        }}
      />
    </div>
  );
}

const atmosphericBlue = {
  src: "/assets/about-atmospheric-blue.svg",
  inset: "-98.68% -4.51%",
};

export default function About() {
  return (
    <main className="canvas" style={{ "--canvas-h": "6331px" } as CSSProperties}>
      <Landscape scenes={scenes} fades={fades}>
        {/* Soft atmospheric blue between the scenes */}
        <Shade {...atmosphericBlue} className="left-[129px] top-[963px] h-[76px] w-[1662px]" />
        <Shade {...atmosphericBlue} className="left-[129px] top-[1988px] h-[76px] w-[1662px]" />
        <Shade {...atmosphericBlue} className="left-[129px] top-[3080px] h-[76px] w-[1662px]" />
        <Shade {...atmosphericBlue} className="left-[129px] top-[4036px] h-[76px] w-[1662px]" />
        <SharedHorizon top={5002} />
      </Landscape>

      {/* 01 — About the author */}
      <section className="relative overflow-hidden xl:absolute xl:left-0 xl:top-0 xl:h-[1098px] xl:w-[1920px] xl:overflow-visible">
        <Backdrop src="about-bg-portico.png" position="80% 50%" eager />
        <Shade
          src="/assets/about-hero-light.svg"
          className="left-0 top-0 h-[1030px] w-[1920px]"
          inset="0"
        />
        <SiteHeader current="About" />

        <div className="relative px-6 pb-20 pt-8 sm:px-10 md:grid md:grid-cols-[1fr_minmax(0,460px)] md:items-center md:gap-12 md:px-16 md:pt-12 xl:contents">
          <div className="flex flex-col items-start gap-5 xl:contents">
            <Eyebrow className="xl:absolute xl:left-[192px] xl:top-[226px]">
              ABOUT THE AUTHOR
            </Eyebrow>
            <Heading
              as="h1"
              white="A LIFETIME OF EXPERIENCES."
              blue="A VOICE OF HUMANITY."
              size={99}
              leading={100}
              className="xl:absolute xl:left-[192px] xl:top-[280px] xl:w-[916px]"
            />
            <p
              {...reveal("up", 350)}
              className="body-copy max-w-[560px] xl:absolute xl:left-[192px] xl:top-[518px] xl:w-[795px] xl:max-w-none xl:text-[25px] xl:leading-[39px]"
            >
              Meet Dimitrios Laskaris, a reflective writer whose words
              <Br />
              are shaped by a lifetime of observation, personal
              <Br />
              experience, and a deep belief in the importance of
              <Br />
              kindness and human connection.
            </p>
            <PrimaryButton
              href="/the-book"
              delay={480}
              className="mt-2 xl:absolute xl:left-[192px] xl:top-[719px] xl:mt-0 xl:w-[253px] xl:px-[24px]"
            >
              DISCOVER HIS BOOK
            </PrimaryButton>
          </div>
          <div className="mt-12 md:mt-0 xl:contents">
            <FramedPhotograph />
          </div>
        </div>
      </section>

      {/* 02 — A life shaped by experience */}
      <section className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[1098px] xl:h-[1009px] xl:w-[1920px] xl:overflow-visible">
        <Backdrop src="about-bg-lantern.png" position="20% 50%" />
        <Shade
          src="/assets/about-blue-reflected.svg"
          className="left-[815px] top-[-76px] h-[1034px] w-[1542px]"
          inset="-14.31% -9.6%"
        />
        <div className="relative flex flex-col items-start gap-5 px-6 py-20 sm:px-10 md:ml-auto md:max-w-[760px] md:px-16 md:py-28 xl:contents">
          <Eyebrow className="xl:absolute xl:left-[1000px] xl:top-[122px]">
            THE JOURNEY BEHIND THE WORDS
          </Eyebrow>
          <Heading
            white="A LIFE SHAPED"
            blue="BY EXPERIENCE."
            size={92}
            leading={91}
            className="xl:absolute xl:left-[1000px] xl:top-[178px] xl:w-[733px]"
          />
          <p
            {...reveal("up", 300)}
            className="body-copy xl:absolute xl:left-[1000px] xl:top-[395px] xl:w-[707px] xl:text-[22px] xl:leading-[35px]"
          >
            Born in Greece, Dimitrios Laskaris has lived through years of exile,
            labor, and solitude, experiences that have shaped his understanding
            of people and the world around him.
          </p>
          <p
            {...reveal("up", 380)}
            className="body-copy xl:absolute xl:left-[1000px] xl:top-[519px] xl:w-[707px] xl:text-[22px] xl:leading-[35px]"
          >
            A lifetime of observation and hard work has influenced his
            reflections on human behavior, fairness, friendship, and the quiet
            strength found in kindness.
          </p>
          <p
            {...reveal("up", 460)}
            className="body-copy xl:absolute xl:left-[1000px] xl:top-[643px] xl:w-[707px] xl:text-[22px] xl:leading-[35px]"
          >
            His writing draws upon these experiences, encouraging readers
            <Br />
            to look more thoughtfully at their own lives and their
            <Br />
            relationships with others.
          </p>
        </div>
      </section>

      {/* 03 — Writing with purpose */}
      <section className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[2107px] xl:h-[1053px] xl:w-[1920px] xl:overflow-visible">
        <Backdrop src="about-bg-notebook.png" position="60% 60%" />
        <Shade
          src="/assets/about-shade-writing.svg"
          className="left-[-260px] top-[-16px] h-[920px] w-[1140px]"
          inset="-14.46% -11.67%"
        />
        <div className="relative flex flex-col items-start gap-5 px-6 py-20 sm:px-10 md:max-w-[760px] md:px-16 md:py-28 xl:contents">
          <Eyebrow className="xl:absolute xl:left-[192px] xl:top-[132px]">
            BEHIND THE WORDS
          </Eyebrow>
          <Heading
            white="WRITING WITH PURPOSE."
            blue="THINKING WITH EMPATHY."
            size={84}
            leading={86}
            className="xl:absolute xl:left-[192px] xl:top-[186px] xl:w-[820px]"
          />
          <p
            {...reveal("up", 300)}
            className="body-copy xl:absolute xl:left-[192px] xl:top-[395px] xl:w-[684px] xl:text-[22px] xl:leading-[35px]"
          >
            Dimitrios’s writing is guided by empathy, clear thinking, and a deep
            concern for truth and fairness.
          </p>
          <p
            {...reveal("up", 380)}
            className="body-copy xl:absolute xl:left-[192px] xl:top-[484px] xl:w-[684px] xl:text-[22px] xl:leading-[35px]"
          >
            Drawing on lessons from history, faith, and everyday life, he shares
            reflections that encourage readers to pause, question familiar
            perspectives, and consider how their actions affect others.
          </p>
          <p
            {...reveal("up", 460)}
            className="body-copy xl:absolute xl:left-[192px] xl:top-[608px] xl:w-[684px] xl:text-[22px] xl:leading-[35px]"
          >
            Through essays, short reflections, and poetry, his work explores the
            importance of thoughtful understanding and the enduring value of
            kindness.
          </p>
        </div>
      </section>

      {/* 04 — Values behind the writing */}
      <section className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[3160px] xl:h-[1014px] xl:w-[1920px] xl:overflow-visible">
        <Backdrop src="about-bg-olive.png" />
        <div className="relative flex flex-col items-center gap-5 px-6 py-20 text-center sm:px-10 md:px-16 xl:contents">
          <Eyebrow lines className="xl:absolute xl:inset-x-0 xl:top-[86px]">
            THE VALUES BEHIND THE WRITING
          </Eyebrow>
          <Heading
            white="WHAT TRULY"
            blue="BRINGS US TOGETHER."
            size={89}
            leading={89}
            className="xl:absolute xl:inset-x-0 xl:top-[144px] xl:text-center"
          />
          <ul className="mt-8 grid w-full max-w-[760px] grid-cols-1 gap-10 sm:grid-cols-2 xl:absolute xl:left-[192px] xl:top-[398px] xl:mt-0 xl:flex xl:w-auto xl:max-w-none xl:gap-0">
            {values.map((value, i) => (
              <li
                key={value.title}
                {...reveal("up", 250 + i * 120)}
                className="group relative flex flex-col items-center xl:block xl:h-[340px] xl:w-[384px]"
              >
                <ThemeIcon icon={value.icon} />
                <h3 className="mt-4 font-sans text-[24px] font-bold leading-[32px] text-snow xl:absolute xl:inset-x-0 xl:top-[175px] xl:mt-0 xl:text-[29px] xl:leading-[40px]">
                  {value.title}
                </h3>
                <p className="body-copy mt-2 max-w-[338px] xl:absolute xl:left-[23px] xl:top-[225px] xl:mt-0 xl:w-[338px] xl:max-w-none xl:whitespace-nowrap xl:text-[21px] xl:leading-[32px]">
                  {value.lines[0]}
                  <Br />
                  {value.lines[1]}
                  <Br />
                  {value.lines[2]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 — Discover his book */}
      <section className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[4174px] xl:h-[1010px] xl:w-[1920px] xl:overflow-visible">
        <Backdrop src="about-bg-terrace.png" position="40% 60%" />
        <Shade
          src="/assets/about-shade-arch.svg"
          className="left-[876px] top-[4px] h-[700px] w-[284px]"
          inset="-13.14% -32.39%"
        />
        <Shade
          src="/assets/about-soft-blue-terrace.svg"
          className="left-[893px] top-[20px] h-[957px] w-[1223px]"
          inset="-14.21% -11.12%"
        />
        <div className="relative grid gap-12 px-6 py-20 sm:px-10 md:grid-cols-[auto_1fr] md:items-center md:gap-16 md:px-16 xl:contents">
          <BookCover
            className="mx-auto"
            desktop="xl:left-[297px] xl:top-[77px] xl:h-[658.115px] xl:w-[480.93px]"
            cover={{
              src: "/assets/book-cover-spine.png",
              alt: "Have You Read Dimitrios Lately? — hardcover",
            }}
            glow={{
              src: "/assets/about-book-glow.svg",
              className:
                "left-[-11.32px] top-[-4.72px] h-[605.466px] w-[503.562px]",
              inset: "-7.94% -9.55%",
            }}
            cast={{
              src: "/assets/about-book-cast.svg",
              className:
                "left-[-54.69px] top-[613.79px] h-[53.751px] w-[571.458px]",
              inset: "-36.84% -3.47%",
            }}
            contact={{
              src: "/assets/about-book-contact.svg",
              className:
                "left-[5.06px] top-[611.71px] h-[45.562px] w-[469.118px]",
              inset: "-8.28% -0.8%",
            }}
          />
          <div className="flex flex-col items-start gap-5 xl:contents">
            <Eyebrow className="xl:absolute xl:left-[1000px] xl:top-[107px]">
              FROM EXPERIENCE TO THE PAGE
            </Eyebrow>
            <Heading
              white="HAVE YOU READ"
              blue="DIMITRIOS LATELY?"
              size={100}
              leading={98}
              className="xl:absolute xl:left-[1000px] xl:top-[167px] xl:w-[738px]"
            />
            <p
              {...reveal("up", 300)}
              className="body-copy xl:absolute xl:left-[1000px] xl:top-[401px] xl:w-[695px] xl:text-[22px] xl:leading-[35px]"
            >
              A thoughtful collection of essays, reflections, and poetry
              exploring human connection, friendship, injustice, perseverance,
              and the importance of kindness in modern life.
            </p>
            <p
              {...reveal("up", 380)}
              className="body-copy xl:absolute xl:left-[1000px] xl:top-[525px] xl:w-[695px] xl:text-[22px] xl:leading-[35px]"
            >
              Discover a perspective shaped by lived experience and a genuine
              concern for others.
            </p>
            <PrimaryButton
              href="/the-book"
              arrow="arrow-dark-2.svg"
              delay={480}
              className="mt-2 xl:absolute xl:left-[1000px] xl:top-[637px] xl:mt-0 xl:w-[253px] xl:px-[27px]"
            >
              EXPLORE THE BOOK
            </PrimaryButton>
          </div>
        </div>
      </section>

      {/* 06 — Let’s connect */}
      <ConnectSection top={5184} />

      <SiteFooter top={5742} />
    </main>
  );
}
