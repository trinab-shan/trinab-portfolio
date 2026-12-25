import localFont from "next/font/local";

export const anton = localFont({
  src: "../../public/fonts/anton/Anton-Regular.ttf",
  variable: "--font-anton",
  display: "swap",
  weight: "400",
  style: "normal",
});

export const cormorant = localFont({
  src: [
    {
      path: "../../public/fonts/cormorant-garamond/CormorantGaramond-VariableFont_wght.ttf",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../../public/fonts/cormorant-garamond/CormorantGaramond-Italic-VariableFont_wght.ttf",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

export const manrope = localFont({
  src: "../../public/fonts/Manrope/Manrope-VariableFont_wght.ttf",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
  style: "normal",
});

export const beauRivage = localFont({
  src: "../../public/fonts/beau-rivage/BeauRivage-Regular.ttf",
  variable: "--font-beau",
  display: "swap",
  weight: "400",
  style: "normal",
});

export const jetBrainsMono = localFont({
  src: "../../public/fonts/jetbrains-mono/JetBrainsMono-VariableFont_wght.ttf",
  variable: "--font-mono",
  display: "swap",
  weight: "100 800",
  style: "normal",
});
