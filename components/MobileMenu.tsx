"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { navItems, type NavPage } from "./nav";

export default function MobileMenu({ current }: { current: NavPage }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex size-11 items-center justify-center rounded-full border border-[rgba(190,218,242,0.4)] bg-[rgba(3,26,50,0.6)] text-snow"
      >
        <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden>
          <path d="M1 1h18M1 7h18M1 13h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[rgba(3,20,38,0.96)] px-6 py-5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <Image
              src="/assets/logo-djl.png"
              alt="Dimitrios Jim Laskaris"
              width={199}
              height={40}
              className="h-[40px] w-auto"
            />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="flex size-11 items-center justify-center rounded-full border border-[rgba(190,218,242,0.4)] text-snow"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <nav className="mt-16 flex flex-col gap-8">
            {navItems.map((item) => {
              const active = item.label === current;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`font-display text-[44px] leading-none tracking-[1px] ${
                    active ? "text-sky-bright" : "text-snow"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
}
