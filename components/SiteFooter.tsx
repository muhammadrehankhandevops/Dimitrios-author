import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { reveal } from "./motion";
import { navItems } from "./nav";

export default function SiteFooter({ top }: { top: number }) {
  return (
    <footer
      className="relative px-6 pb-10 sm:px-10 md:px-16 xl:absolute xl:left-0 xl:top-(--top) xl:h-[589px] xl:w-[1920px] xl:p-0"
      style={{ "--top": `${top}px` } as CSSProperties}
    >
      <div
        {...reveal("line")}
        className="h-px bg-[rgba(179,217,236,0.19)] xl:absolute xl:left-[192px] xl:top-[68px] xl:w-[1536px]"
      />

      <div className="grid gap-12 py-14 md:grid-cols-[1.5fr_1fr_1fr] md:gap-8 xl:contents">
        <div {...reveal("up", 100)} className="xl:absolute xl:left-[192px] xl:top-[136px] xl:w-[444px]">
          <Link href="/" aria-label="Dimitrios Jim Laskaris — home" className="block w-fit xl:ml-[2px] xl:mt-[10px]">
            {/* Same logo as the header; 359×72 in the Figma footer. */}
            <Image
              src="/assets/logo-djl.png"
              alt="Dimitrios Jim Laskaris"
              width={358}
              height={72}
              className="h-[56px] w-auto xl:h-[72px]"
            />
          </Link>
          <p className="body-copy mt-[24px] max-w-[425px] xl:mt-[37px] xl:w-[425px] xl:text-[21px] xl:leading-[34px]">
            Thoughtful essays and reflections on life, people, kindness, and the
            human experience.
          </p>
        </div>

        <div {...reveal("up", 220)} className="xl:absolute xl:left-[898px] xl:top-[143px] xl:w-[250px]">
          <h3 className="font-sans text-[22px] font-bold leading-[32px] text-snow xl:text-[24px]">
            Quick Links
          </h3>
          <ul className="mt-[20px] flex flex-col gap-[12px] font-sans text-[18px] font-medium leading-[30px] text-mist xl:mt-[33px] xl:gap-[16px] xl:text-[20px]">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div {...reveal("up", 340)} className="xl:absolute xl:left-[1365px] xl:top-[143px] xl:w-[363px]">
          <h3 className="font-sans text-[22px] font-bold leading-[32px] text-snow xl:text-[24px]">
            Stay Connected
          </h3>
          <Link
            href="/contact"
            className="link mt-[20px] flex items-center gap-[15px] font-sans text-[18px] font-medium leading-[32px] text-mist xl:mt-[34px] xl:text-[20px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" src="/assets/icon-mail.svg" width={24} height={24} />
            Get in Touch
          </Link>
        </div>
      </div>

      <div
        {...reveal("line", 200)}
        className="h-px bg-[rgba(179,217,236,0.19)] xl:absolute xl:left-[192px] xl:top-[493px] xl:w-[1536px]"
      />
      <p
        {...reveal("fade", 400)}
        className="pt-8 text-center font-sans text-[15px] font-medium leading-[28px] text-[#adc1d4] xl:absolute xl:inset-x-0 xl:top-[523px] xl:pt-0 xl:text-[17px]"
      >
        © 2026 Dimitrios Laskaris. All Rights Reserved.
      </p>
    </footer>
  );
}
