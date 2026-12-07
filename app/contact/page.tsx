import type { Metadata } from "next";
import type { CSSProperties } from "react";
import ContactForm from "@/components/ContactForm";
import Landscape, {
  Backdrop,
  SharedHorizon,
  type Scene,
} from "@/components/Landscape";
import { reveal } from "@/components/motion";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { Eyebrow, Heading, Shade } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact — Dimitrios Laskaris",
  description:
    "Have a question about the book, a thought to share, or simply something you’d like to say? Get in touch with Dimitrios Laskaris.",
};

const night = (a: number) => `rgba(3,20,38,${a})`;

const scenes: Scene[] = [
  // Mist among the pines (beneath the desk)
  {
    top: 860,
    height: 1080,
    photo: "contact-bg-pines.png",
    mask: "contact-mask-pines.svg",
  },
  // A letter from the valley
  {
    top: 0,
    height: 960,
    photo: "contact-bg-letter.png",
    preload: true,
    extras: (
      <>
        {/* Night sky behind the navigation */}
        <div
          className="absolute left-0 top-0 h-[310px] w-[1920px]"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(2,19,38,0.76) 0%, rgba(2,19,38,0.56) 32%, rgba(2,19,38,0.08) 74%, rgba(2,19,38,0) 100%)",
          }}
        />
        {/* Shade behind the introduction */}
        <div
          className="absolute left-0 top-0 h-[960px] w-[1120px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(2,19,38,0.68) 0%, rgba(2,19,38,0.56) 40%, rgba(2,19,38,0.4) 62%, rgba(2,19,38,0.1) 84%, rgba(2,19,38,0) 100%)",
          }}
        />
        {/* Desk dissolving into the valley */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(180deg, ${night(0)} 0%, ${night(0)} 75%, ${night(0.06)} 81.5%, ${night(0.19)} 86%, ${night(0.45)} 90%, ${night(0.82)} 94.6%, ${night(0.977)} 97.8%, #031426 100%)`,
          }}
        />
      </>
    ),
  },
];

export default function Contact() {
  return (
    <main className="canvas" style={{ "--canvas-h": "2589px" } as CSSProperties}>
      <Landscape
        scenes={scenes}
        before={
          <SharedHorizon top={1260} ledge={false}>
            <Shade
              src="/assets/twilight-invitation.svg"
              className="left-[273px] top-[158px] h-[517px] w-[1374px]"
              inset="-21.66% -8.15%"
            />
            {/* Fade in the shared horizon below the form */}
            <div
              className="absolute left-0 top-0 h-[734px] w-[1920px]"
              style={{
                backgroundImage: `linear-gradient(180deg, #031426 0%, #031426 56%, ${night(0.92)} 68%, ${night(0.54)} 81%, ${night(0.06)} 94%, ${night(0)} 100%)`,
              }}
            />
          </SharedHorizon>
        }
      >
        {/* Cool mist beneath the letter */}
        <Shade
          src="/assets/contact-mist.svg"
          className="left-[100px] top-[911px] h-[65px] w-[1720px]"
          inset="-147.69% -5.58%"
        />
      </Landscape>

      {/* 01 — Header and banner */}
      <section className="relative overflow-hidden xl:absolute xl:left-0 xl:top-0 xl:h-[936px] xl:w-[1920px] xl:overflow-visible">
        <Backdrop src="contact-bg-letter.png" position="65% 50%" eager />
        <SiteHeader current="Contact" />

        <div className="relative flex flex-col items-start gap-5 px-6 pb-20 pt-8 sm:px-10 md:px-16 md:pt-12 xl:contents">
          <Eyebrow className="xl:absolute xl:left-[192px] xl:top-[243px]">
            LET’S CONNECT
          </Eyebrow>
          <Heading
            as="h1"
            white="LET’S START"
            blue="A CONVERSATION."
            size={121}
            leading={116}
            className="xl:absolute xl:left-[192px] xl:top-[289px] xl:whitespace-nowrap"
          />
          <p
            {...reveal("up", 350)}
            className="body-copy max-w-[560px] xl:absolute xl:left-[192px] xl:top-[560px] xl:w-[670px] xl:max-w-none xl:text-[25px] xl:leading-[39px]"
          >
            Have a question about the book, a thought to share, or simply
            something you’d like to say? Get in touch and continue the
            conversation.
          </p>
        </div>
      </section>

      {/* 02 — Send a message */}
      <section
        id="message"
        className="relative overflow-hidden xl:absolute xl:left-0 xl:top-[936px] xl:h-[1064px] xl:w-[1920px] xl:overflow-visible"
      >
        <Backdrop src="contact-bg-pines.png" />
        <div className="relative mx-auto flex max-w-[1140px] flex-col items-center gap-5 px-6 py-20 text-center sm:px-10 xl:contents">
          <Eyebrow lines className="xl:absolute xl:inset-x-0 xl:top-[8px]">
            GET IN TOUCH
          </Eyebrow>
          <Heading
            inline
            white="SEND A"
            blue="MESSAGE."
            size={90}
            leading={91}
            className="xl:absolute xl:inset-x-0 xl:top-[53px] xl:text-center"
          />
          <p
            {...reveal("up", 250)}
            className="body-copy xl:absolute xl:inset-x-0 xl:top-[158px] xl:text-[23px] xl:leading-[36px]"
          >
            Share your questions, thoughts, or reflections using the form below.
          </p>
          <ContactForm />
        </div>
      </section>

      <SiteFooter top={2000} />
    </main>
  );
}
