import type { Metadata } from "next";
import "@fontsource/familjen-grotesk/400.css";
import "@fontsource-variable/fraunces/full.css";
import "./globals.css";
import { Reveals } from "@/components/reveals";

export const metadata: Metadata = {
  title: {
    default: "Ilé, Gida, Ụlọ: the architecture of Nigeria",
    template: "%s | Ilé, Gida, Ụlọ",
  },
  description:
    "An exhibition of Nigerian architecture in five rooms, from earthen palaces to the flats, estates and towers of today, and what is being built next.",
};

const MOTION_SCRIPT = `(() => {
  const root = document.documentElement;
  root.dataset.motion = matchMedia("(prefers-reduced-motion: reduce)").matches ? "reduce" : "full";
  setTimeout(() => {
    if (!("revealsReady" in root.dataset)) delete root.dataset.motion;
  }, 4000);
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
      </head>
      <body>
        {children}
        <Reveals />
      </body>
    </html>
  );
}
