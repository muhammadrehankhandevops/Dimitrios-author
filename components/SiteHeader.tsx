import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import { reveal } from "./motion";
import { navItems, type NavPage } from "./nav";

export default function SiteHeader({ current }: { current: NavPage }) {
  return (
    <header className="relative z-20 flex items-center justify-between px-6 py-5 sm:px-10 md:px-16 xl:absolute xl:left-[192px] xl:top-[45px] xl:h-[66px] xl:w-[1536px] xl:items-start xl:p-0">
      <Link
        {...reveal("down")}
        href="/"
        aria-label="Dimitrios Jim Laskaris — home"
        className="block shrink-0 xl:mt-[10px]"
      >
        {/* DJL monogram + name (Figma "image 4", trimmed): 275×56 on the 1920 canvas. */}
        <Image
          src="/assets/logo-djl.png"
          alt="Dimitrios Jim Laskaris"
          width={278}
          height={56}
          priority
          className="h-[40px] w-auto xl:h-[56px]"
        />
      </Link>
      <nav className="hidden font-sans text-[19px] font-bold leading-[30px] xl:mt-[15px] xl:flex xl:gap-[66px]">
        {navItems.map((item, i) => {
          const active = item.label === current;
          return (
            <Link
              key={item.label}
              {...reveal("down", 120 + i * 70)}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`nav-link link relative whitespace-nowrap ${
                active ? "text-sky-bright" : "text-snow"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <MobileMenu current={current} />
    </header>
  );
}
