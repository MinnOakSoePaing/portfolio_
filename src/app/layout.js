
import {
  Montserrat,
  Cormorant_Garamond,
  Noto_Sans_Myanmar,
} from "next/font/google";

import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const myanmar = Noto_Sans_Myanmar({
  variable: "--font-myanmar",
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Minn Oak Soe Paing — Portfolio",
  description:
    "Creative developer exploring the intersection of design, technology and human experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`
          ${montserrat.variable}
          ${cormorant.variable}
          ${myanmar.variable}
          antialiased
        `}
      >
        {children}
      </body>
    </html>
  );
}
