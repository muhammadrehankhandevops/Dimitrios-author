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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${manrope.variable} ${lora.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: scaleScript }} />
        {children}
      </body>
    </html>
  );
}
