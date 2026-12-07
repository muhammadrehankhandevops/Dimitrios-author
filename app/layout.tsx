import type { Metadata } from "next";
import { Bebas_Neue, Lora, Manrope } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  style: ["italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dimitrios Laskaris — Have You Read Dimitrios Lately?",
  description:
    "A thoughtful exploration of human connection, kindness, and the experiences that shape a more compassionate life.",
};

// Scales the 1920px design canvas to the viewport width before first paint.
const scaleScript = `(function(){var d=document.documentElement;function s(){d.style.setProperty('--s',d.clientWidth/1920)}s();addEventListener('resize',s)})()`;

// Reveals [data-reveal] elements the first time they scroll into view by
// setting data-revealed (styles under "Motion" in globals.css, attributes from
// components/motion.ts). It runs before hydration and watches the DOM for
// client-side navigations, so it never waits for React. Skipped without
// IntersectionObserver or when the visitor prefers reduced motion, in which
// case nothing is ever hidden.
const motionScript = `(function(){var d=document.documentElement;if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion');var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){var e=es[i];if(e.isIntersecting){e.target.setAttribute('data-revealed','');io.unobserve(e.target)}}},{rootMargin:'0px 0px -40px 0px',threshold:0.05});var q='[data-reveal]:not([data-revealed])';function scan(n){if(n.nodeType!==1)return;if(n.matches(q))io.observe(n);var l=n.querySelectorAll(q);for(var i=0;i<l.length;i++)io.observe(l[i])}new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++)scan(a[j])}}).observe(d,{childList:true,subtree:true});scan(d)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${manrope.variable} ${lora.variable} antialiased`}
      // Lets Next jump to the top on route changes instead of smooth-scrolling there.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: `${scaleScript};${motionScript}` }} />
        {children}
      </body>
    </html>
  );
}
