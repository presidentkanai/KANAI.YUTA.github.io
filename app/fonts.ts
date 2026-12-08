import { Archivo, Noto_Sans_JP } from "next/font/google";

// 見出し用。幅（wdth）を広げて使うので axes に wdth を含める。
export const displayFont = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// 本文（日本語）用。
export const bodyFont = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});
