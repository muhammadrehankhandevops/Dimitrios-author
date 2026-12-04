export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "The Book", href: "/#the-book" },
  { label: "Contact", href: "/#contact" },
] as const;

export type NavPage = (typeof navItems)[number]["label"];
