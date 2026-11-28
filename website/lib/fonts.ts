import { IBM_Plex_Mono, IBM_Plex_Sans, Poppins, Space_Mono } from "next/font/google";

const displayLatin = Space_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  variable: "--font-display-latin",
});

const sansLatin = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-latin",
});

const displayCyrillic = IBM_Plex_Mono({
  subsets: ["cyrillic"],
  weight: ["400", "700"],
  variable: "--font-display-cyrillic",
  preload: false,
});

const sansCyrillic = IBM_Plex_Sans({
  subsets: ["cyrillic"],
  weight: ["400", "700"],
  variable: "--font-sans-cyrillic",
  preload: false,
  adjustFontFallback: false,
});

export const FONT_CLASS_NAMES = `${displayLatin.variable} ${sansLatin.variable} ${displayCyrillic.variable} ${sansCyrillic.variable}`;