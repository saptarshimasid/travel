import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AeroGlide | Next-Gen Flights, Hotels, Buses & Trains Bookings",
  description: "Experience the future of travel. Seamless booking for flights, hotels, luxury buses, and high-speed trains, backed by interactive 3D globes and cinematic animations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full flex flex-col bg-[#03040c] text-slate-100 font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

