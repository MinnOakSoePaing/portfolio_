import { Montserrat, Noto_Sans_Myanmar } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const notoSansMyanmar = Noto_Sans_Myanmar({
  variable: "--font-myanmar",
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Minn Oak Soe Paing | Portfolio",
  description: "Personal portfolio of Minn Oak Soe Paing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${notoSansMyanmar.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}