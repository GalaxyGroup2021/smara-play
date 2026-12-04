import { Geist, Geist_Mono, Fraunces, Poppins } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Font judul serif tebal (gaya "SMARA" di desain landing page)
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
});

// Font tagline & teks pendukung landing page
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "SMARA KOPI Binjai — Selalu ada kopi, dan cerita hangat di sini",
  description:
    "SMARA KOPI, tempat nongkrong & ngopi di Jl. Jendral Sudirman No.306, Pekan Binjai. Lihat menu, lokasi, sosial media, dan main SMARA PLAY.",
};

export const viewport = {
  themeColor: "#0b2550",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#061830] text-white selection:bg-sky-400/30 selection:text-sky-100">
        {children}
      </body>
    </html>
  );
}
