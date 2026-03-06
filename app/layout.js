import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionWrapper from "@/components/SessionWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "GetMeAChai-A platform to connect content creators with public to get crowd-funding",
  description: "A platform to connect chai lovers with chai makers. GetMeAChai is a community-driven platform where people can find and connect with content creaters to support them.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SessionWrapper>
          <Navbar />
          <div className="relative min-h-screen">
            <div className="fixed inset-0 -z-10 h-full w-full text-white
  [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>

            {children}
          </div>
          <Footer />
        </SessionWrapper>
      </body>
    </html>
  );
}
