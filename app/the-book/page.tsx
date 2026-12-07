import type { Metadata } from "next";
import type { CSSProperties } from "react";
import ConnectSection from "@/components/ConnectSection";
import Landscape, {
  Backdrop,
  SharedHorizon,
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
} from "@/components/ui";

export const metadata: Metadata = {
  title: "The Book — Have You Read Dimitrios Lately?",
  description:
    "A thoughtful collection of essays, reflections, and poetry exploring life, friendship, kindness, and the human experience.",
};

const night = (a: number) => `rgba(3,20,38,${a})`;

/** Gradient that dissolves a scene into midnight blue at its top and bottom. */
function Dissolve({ stops }: { stops: string }) {
  return (
    <div
      className="absolute inset-0"
      style={{ backgroundImage: `linear-gradient(180deg, ${stops})` }}
    />
  );
}

const scenes: Scene[] = [
  {
    top: 0,
    height: 1120,
    photo: "book-bg-granite.png",
    mask: "book-mask-granite.svg",
    crop: { left: 0, top: 0, width: "100%", height: "107.22%" },
    preload: true,
    extras: (
      <>
        {/* Shade across the navigation */}
        <div
          className="absolute left-0 top-0 h-[227px] w-[1920px]"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(2,16,33,0.64) 0%, rgba(2,16,33,0.31) 47%, rgba(2,16,33,0) 100%)",
          }}
        />
        <Shade
          src="/assets/book-shade-title.svg"
          className="left-0 top-[143px] h-[665px] w-[976px]"
          inset="-14.14% -9.63%"
        />
        <Dissolve
          stops={`${night(0)} 0%, ${night(0)} 80.357%, ${night(0.045)} 84.643%, ${night(0.22)} 89.107%, ${night(0.53)} 92.857%, ${night(0.89)} 96.429%, #031426 99.464%, #031426 100%`}
        />
      </>
    ),
  },
  {
    top: 1120,
    height: 990,
    photo: "book-bg-road.png",
    mask: "book-mask-road.svg",
    crop: { left: 0, top: "-11.11%", width: "100%", height: "121.3%" },
    extras: (
      <>
        <Shade
          src="/assets/book-shade-forest.svg"
          className="left-[850.37px] top-[-3.53px] h-[1027.416px] w-[1678.634px]"
          inset="-12.95% -7.92%"
        />
        <Dissolve
          stops={`#031426 0%, #031426 1.0101%, ${night(0.94)} 4.3434%, ${night(0.58)} 9.697%, ${night(0.14)} 15.455%, ${night(0)} 22.121%, ${night(0)} 77.576%, ${night(0.06)} 83.434%, ${night(0.26)} 88.081%, ${night(0.88)} 94.646%, #031426 98.99%, #031426 100%`}
        />
      </>
    ),
  },
  {
    top: 2110,
    height: 1090,
    photo: "book-bg-open-book.png",
    mask: "book-mask-open-book.svg",
    box: { left: 240, top: 19, width: 1680, height: 1050.794 },
    extras: (
      <>
        {/* Soft shadow at the window edge */}
        <div
          className="absolute left-[240px] top-0 h-[1090px] w-[850px]"
          style={{
            backgroundImage: `linear-gradient(90deg, #031426 0%, ${night(0.96)} 18%, ${night(0.8)} 55%, ${night(0.2)} 84%, ${night(0)} 100%)`,
          }}
        />
        <Dissolve
          stops={`#031426 0%, #031426 2.3853%, ${night(0.94)} 5.7798%, ${night(0.64)} 9.7248%, ${night(0.16)} 15.138%, ${night(0)} 21.284%, ${night(0)} 80.55%, ${night(0.1)} 85.505%, ${night(0.68)} 92.018%, ${night(0.97)} 95.78%, #031426 97.706%, #031426 100%`}
        />
      </>
    ),
  },
  {
    top: 3200,
    height: 1000,
    photo: "book-bg-door.png",
    mask: "book-mask-door.svg",
    box: { left: 0, top: 0, width: 1700, height: 1000 },
    crop: { left: 0, top: "-3.2%", width: "100%", height: "106.33%" },
    extras: (
      <>
        {/* Shade behind the themes */}
        <div
          className="absolute left-[715px] top-0 h-[1000px] w-[985px]"
          style={{
            backgroundImage: `linear-gradient(90deg, ${night(0)} 0%, ${night(0.46)} 19%, ${night(0.91)} 35%, ${night(0.98)} 86%, #031426 100%)`,
          }}
        />
        <Dissolve
          stops={`#031426 0%, #031426 1%, ${night(0.88)} 5.4%, ${night(0.34)} 11.5%, ${night(0.06)} 17.2%, ${night(0)} 21.7%, ${night(0)} 80.9%, ${night(0.1)} 86.4%, ${night(0.43)} 91.4%, ${night(0.94)} 96.8%, #031426 99.4%, #031426 100%`}
        />
      </>
    ),
  },
  {
    top: 4200,
    height: 896,
    photo: "book-bg-lake.png",
    mask: "book-mask-lake.svg",
    crop: { left: 0, top: "-23.55%", width: "100%", height: "134.03%" },
    extras: (
      <>
        <Shade
          src="/assets/book-shade-sky.svg"
          className="left-[248px] top-[32px] h-[478px] w-[1430px]"
          inset="-22.8% -7.62%"
        />
        <Dissolve
          stops={`#031426 0%, #031426 0.89286%, ${night(0.9)} 6.0268%, ${night(0.56)} 12.5%, ${night(0.13)} 20.759%, ${night(0)} 27.679%, ${night(0)} 82.813%, ${night(0.065)} 87.165%, ${night(0.24)} 90.179%, ${night(0.68)} 94.196%, ${night(0.95)} 97.545%, #031426 99.665%, #031426 100%`}
        />
      </>
    ),
  },
];

const chapters = [
  {
    number: "01",
    title: "Thoughtful Essays",
    text: "Exploring human behavior, fairness, and the responsibilities we share.",
  },
  {
    number: "02",
    title: "Personal Reflections",
    text: "Perspectives shaped by observation, experience, and the everyday moments of life.",
  },
  {
    number: "03",
    title: "Poetry & Expression",
    text: "A different way to reflect on emotions, ideas, and the human experience.",
  },
];

const themes = [
  {
    title: "Friendship",
    icon: "icon-users-sm.svg",
    text: "Exploring the value of genuine relationships and meaningful companionship.",
    position: "xl:left-[955px] xl:top-[415px]",
  },
  {
    title: "Kindness",
    icon: "icon-heart-sm.svg",
    text: "Reflecting on the quiet strength of compassion and sincere care for others.",
    position: "xl:left-[1363px] xl:top-[415px]",
  },
  {
    title: "Truth & Fairness",
    icon: "icon-scales-sm.svg",
    text: "Encouraging thoughtful consideration of injustice, honesty, and human responsibility.",
    position: "xl:left-[955px] xl:top-[652px]",
  },
  {
    title: "Perseverance",
    icon: "icon-mountain-sm.svg",
    text: "Finding understanding and strength through life’s difficulties.",
    position: "xl:left-[1363px] xl:top-[652px]",
  },
];

/** Small glowing icon used by the theme cards on this page. */
function SmallIcon({ icon }: { icon: string }) {
  return (
    <div className="relative size-[66px] xl:absolute xl:left-0 xl:top-0">
      <Shade
        always
        src="/assets/ambient-light-sm.svg"
        className="anim-glow left-0 top-0 size-[66px]"
        inset="-18.97%"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        src="/assets/fine-halo-sm.svg"
        className="absolute left-0 top-0 size-[66px] max-w-none"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        src={`/assets/${icon}`}
        className="absolute left-[16px] top-[16px] size-[34px] max-w-none"
      />
    </div>
  );
}

export default function TheBook() {
  return (
    <main className="canvas" style={{ "--canvas-h": "6243px" } as CSSProperties}>
      <Landscape scenes={scenes}>
        <SharedHorizon top={4914} />
      </Landscape>

      {/* 01 — The book */}
      <section
        id="the-book"
        className="relative overflow-hidden xl:absolute xl:left-0 xl:top-0 xl:h-[1120px] xl:w-[1920px] xl:overflow-visible"
      >
        <Backdrop src="book-bg-granite.png" position="50% 60%" eager />
        <SiteHeader current="The Book" />

        <div className="relative px-6 pb-20 pt-8 sm:px-10 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-12 md:px-16 md:pt-12 xl:contents">
          <div className="flex flex-col items-start gap-5 xl:contents">
            <Eyebrow className="xl:absolute xl:left-[192px] xl:top-[197px]">
              THE BOOK
            </Eyebrow>
            <Heading
              as="h1"
              white="HAVE YOU READ"
              blue="DIMITRIOS LATELY?"
              size={121}
              leading={116}
              className="xl:absolute xl:left-[192px] xl:top-[246px] xl:w-[905px]"
            />
            <p
              {...reveal("up", 300)}
              className="max-w-[560px] font-serif text-[22px] italic leading-[32px] text-snow sm:text-[26px] sm:leading-[38px] xl:absolute xl:left-[192px] xl:top-[510px] xl:w-[776px] xl:max-w-none xl:text-[30px] xl:leading-[43px]"
            >
              Looking for the place where humans make
              <Br />
              humans’ best friend, not dogs.
            </p>
            <p
              {...reveal("up", 380)}
              className="body-copy max-w-[560px] xl:absolute xl:left-[192px] xl:top-[632px] xl:w-[790px] xl:max-w-none xl:text-[23px] xl:leading-[36px]"
            >
              A thoughtful collection of essays, reflections, and poetry
              <Br />
              exploring life, friendship, kindness, and the human experience.
            </p>
            <PrimaryButton
              href="#inside"
              delay={480}
              className="mt-2 xl:absolute xl:left-[192px] xl:top-[754px] xl:mt-0 xl:w-[306px] xl:px-[28px]"
            >
              DISCOVER WHAT’S INSIDE
            </PrimaryButton>
          </div>
          <BookCover
            className="mx-auto mt-12 md:mt-0"
            desktop="xl:left-[1098px] xl:top-[164px] xl:h-[758px] xl:w-[554px]"
            base="/assets/book-cover-spine-layer.png"
            cover={{
              src: "/assets/book-cover-front.png",
              alt: "Have You Read Dimitrios Lately? — hardcover with original jacket",
            }}
            glow={{
              src: "/assets/book-cover-glow.svg",
              className: "left-0 top-[12px] h-[645px] w-[532px]",
              inset: "-8.37% -10.15%",
            }}
            cast={{
              src: "/assets/book-cover-cast.svg",
              className: "left-[-29px] top-[704px] h-[54px] w-[618px]",
              inset: "-35.19% -3.07%",
            }}
            contact={{
              src: "/assets/book-cover-contact.svg",
              className: "left-[9px] top-[717px] h-[37px] w-[537px]",
              inset: "-10.81% -0.74%",
            }}
            preload
          />
        </div>
      </section>

      {/* 02 — The meaning behind the pages */}
      <section className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[1120px] xl:h-[990px] xl:w-[1920px] xl:overflow-visible">
        <Backdrop src="book-bg-road.png" position="20% 50%" />
        <div className="relative flex flex-col items-start gap-5 px-6 py-20 sm:px-10 md:ml-auto md:max-w-[760px] md:px-16 md:py-28 xl:contents">
          <Eyebrow className="xl:absolute xl:left-[1000px] xl:top-[145px]">
            THE MEANING BEHIND THE PAGES
          </Eyebrow>
          <Heading
            white="MORE THAN WORDS."
            blue="A REFLECTION OF LIFE."
            size={90}
            leading={91}
            className="xl:absolute xl:left-[1000px] xl:top-[201px] xl:w-[736px]"
          />
          <p
            {...reveal("up", 300)}
            className="body-copy xl:absolute xl:left-[1000px] xl:top-[418px] xl:w-[709px] xl:text-[22px] xl:leading-[35px]"
          >
            Have You Read Dimitrios Lately? brings together thoughtful essays,
            short reflections, and poetry shaped by a lifetime of observation
            and personal experience.
          </p>
          <p
            {...reveal("up", 380)}
            className="body-copy xl:absolute xl:left-[1000px] xl:top-[545px] xl:w-[709px] xl:text-[22px] xl:leading-[35px]"
          >
            Exploring friendship, injustice, perseverance, and the quiet
            strength of kindness, the book invites readers to pause and reflect
            on their relationships, values, and understanding of the world
            around them.
          </p>
          <p
            {...reveal("up", 460)}
            className="body-copy xl:absolute xl:left-[1000px] xl:top-[672px] xl:w-[709px] xl:text-[22px] xl:leading-[35px]"
          >
            Through a deeply human perspective, Dimitrios encourages thoughtful
            consideration of how we treat others and what it means to live with
            sincerity and compassion.
          </p>
        </div>
      </section>

      {/* 03 — Inside the pages */}
      <section
        id="inside"
        className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[2110px] xl:h-[1090px] xl:w-[1920px] xl:overflow-visible"
      >
        <Backdrop src="book-bg-open-book.png" position="70% 50%" />
        <div className="relative flex flex-col items-start gap-5 px-6 py-20 sm:px-10 md:max-w-[760px] md:px-16 md:py-28 xl:contents">
          <Eyebrow className="xl:absolute xl:left-[192px] xl:top-[111px]">
            INSIDE THE PAGES
          </Eyebrow>
          <Heading
            white="WORDS THAT INVITE"
            blue="YOU TO THINK DEEPER."
            size={89}
            leading={90}
            className="xl:absolute xl:left-[192px] xl:top-[167px] xl:w-[816px]"
          />
          <p
            {...reveal("up", 300)}
            className="body-copy xl:absolute xl:left-[192px] xl:top-[381px] xl:w-[690px] xl:text-[22px] xl:leading-[35px]"
          >
            Through essays, personal reflections, and poetry, Dimitrios explores
            the questions, experiences, and relationships that shape our
            understanding of life.
          </p>
          <ol className="mt-4 w-full xl:absolute xl:left-[192px] xl:top-[534px] xl:mt-0 xl:w-[690px]">
            {chapters.map((chapter, i) => (
              <li
                key={chapter.number}
                {...reveal("up", 380 + i * 110)}
                className="relative flex gap-4 border-b border-[rgba(169,212,243,0.23)] py-5 last:border-b-0 xl:block xl:h-[142px] xl:border-0 xl:py-0"
              >
                <span className="display display-blue w-[44px] shrink-0 text-[30px] leading-[36px] xl:absolute xl:left-0 xl:top-0 xl:w-[60px] xl:text-[38px] xl:leading-[44px]">
                  {chapter.number}
                </span>
                <div className="xl:contents">
                  <h3 className="font-sans text-[21px] font-bold leading-[30px] text-snow xl:absolute xl:left-[69px] xl:top-[2px] xl:w-[605px] xl:text-[25px] xl:leading-[34px]">
                    {chapter.title}
                  </h3>
                  <p className="body-copy mt-1 xl:absolute xl:left-[69px] xl:top-[45px] xl:mt-0 xl:w-[591px] xl:text-[20px] xl:leading-[30px]">
                    {chapter.text}
                  </p>
                </div>
                {i < chapters.length - 1 && (
                  <span className="hidden bg-[rgba(169,212,243,0.23)] xl:absolute xl:left-[69px] xl:top-[122px] xl:block xl:h-px xl:w-[582px]" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 — The heart of the book */}
      <section className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[3200px] xl:h-[1000px] xl:w-[1920px] xl:overflow-visible">
        <Backdrop src="book-bg-door.png" position="30% 50%" />
        <div className="relative flex flex-col items-start gap-5 px-6 py-20 sm:px-10 md:ml-auto md:max-w-[820px] md:px-16 md:py-28 xl:contents">
          <Eyebrow className="xl:absolute xl:left-[955px] xl:top-[112px]">
            THE HEART OF THE BOOK
          </Eyebrow>
          <Heading
            white="THE THINGS THAT"
            blue="MAKE US HUMAN."
            size={90}
            leading={91}
            className="xl:absolute xl:left-[955px] xl:top-[168px] xl:w-[780px]"
          />
          <ul className="mt-6 grid w-full gap-10 sm:grid-cols-2 xl:contents">
            {themes.map((theme, i) => (
              <li
                key={theme.title}
                {...reveal("up", 250 + i * 110)}
                className={`group relative xl:absolute xl:h-[230px] xl:w-[366px] ${theme.position}`}
              >
                <SmallIcon icon={theme.icon} />
                <h3 className="mt-4 font-sans text-[23px] font-bold leading-[32px] text-snow xl:absolute xl:left-[84px] xl:top-[15px] xl:mt-0 xl:w-[282px] xl:text-[27px] xl:leading-[36px]">
                  {theme.title}
                </h3>
                <p className="body-copy mt-2 xl:absolute xl:left-0 xl:top-[89px] xl:mt-0 xl:w-[350px] xl:text-[21px] xl:leading-[32px]">
                  {theme.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 — Beyond the final page */}
      <section className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[4200px] xl:h-[896px] xl:w-[1920px] xl:overflow-visible">
        <Backdrop src="book-bg-lake.png" position="50% 40%" />
        <div className="relative flex flex-col items-center gap-6 px-6 py-24 text-center sm:px-10 md:py-32 xl:contents">
          <Eyebrow lines className="xl:absolute xl:inset-x-0 xl:top-[125px]">
            BEYOND THE FINAL PAGE
          </Eyebrow>
          <blockquote
            {...reveal("blur", 150)}
            className="max-w-[640px] font-serif text-[28px] italic leading-[42px] text-snow sm:text-[34px] sm:leading-[50px] xl:absolute xl:inset-x-0 xl:top-[200px] xl:max-w-none xl:text-center xl:text-[50px] xl:leading-[73px]"
          >
            The way we think, the way we live, and the way
            <Br />
            we treat others all shape the world we share.
          </blockquote>
        </div>
      </section>

      {/* 06 — Let’s connect */}
      <ConnectSection top={5096} />

      <SiteFooter top={5654} />
    </main>
  );
}
