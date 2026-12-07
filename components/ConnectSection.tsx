import type { CSSProperties } from "react";
import { Backdrop } from "./Landscape";
import { reveal } from "./motion";
import { Br, Eyebrow, Heading, PrimaryButton, Shade } from "./ui";

/** "Let’s connect" call-to-action used at the bottom of every page. */
export default function ConnectSection({
  id,
  top,
  height = 587,
}: {
  id?: string;
  top: number;
  height?: number;
}) {
  return (
    <section
      id={id}
      className="relative overflow-hidden xl:absolute xl:left-0 xl:top-(--top) xl:h-(--h) xl:w-[1920px] xl:overflow-visible"
      style={{ "--top": `${top}px`, "--h": `${height}px` } as CSSProperties}
    >
      <Backdrop src="bg-last-light.png" />
      <Shade
        src="/assets/twilight-invitation.svg"
        className="left-[273px] top-[-24px] h-[517px] w-[1374px]"
        inset="-21.66% -8.15%"
      />
      <div className="relative mx-auto flex max-w-[680px] flex-col items-center gap-5 px-6 py-20 text-center sm:px-10 xl:contents">
        <Eyebrow lines className="xl:absolute xl:inset-x-0 xl:top-[54px]">
          LET’S CONNECT
        </Eyebrow>
        <Heading
          white="EVERY GREAT CONVERSATION"
          blue="BEGINS WITH A QUESTION."
          size={90}
          leading={91}
          className="xl:absolute xl:inset-x-0 xl:top-[111px] xl:text-center"
        />
        <p
          {...reveal("up", 300)}
          className="body-copy xl:absolute xl:inset-x-0 xl:top-[326px] xl:text-[23px] xl:leading-[36px]"
        >
          Have a thought about the book, a question for the author,
          <Br />
          or something you’d like to share?
        </p>
        <PrimaryButton
          href="/contact"
          arrow="arrow-dark-2.svg"
          className="mt-3 xl:absolute xl:left-[850px] xl:top-[443px] xl:mt-0 xl:w-[220px] xl:px-[33px]"
        >
          GET IN TOUCH
        </PrimaryButton>
      </div>
    </section>
  );
}
