import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Idah Mokwena-Maloleke — CS Diploma Student · Girls in Tech Chairperson · AI Developer",
  description:
    "Personal portfolio website for Idah Mokwena-Maloleke — Computer Science Diploma Student, Girls in Tech Chairperson, Project Manager & AI Developer based in Pretoria North.",
  keywords: [
    "Idah Mokwena-Maloleke",
    "Idah Mokwena",
    "Computer Science",
    "Girls in Tech Chairperson",
    "Project Manager",
    "AI Developer",
    "Tshwane University of Technology",
    "TUT Faculty of ICT",
    "Pretoria",
    "CompTIA A+",
    "ITIL v3",
  ],
  authors: [{ name: "Idah Mokwena-Maloleke" }],
  openGraph: {
    title: "Idah Mokwena-Maloleke — CS Diploma Student · Girls in Tech Chairperson · AI Developer",
    description:
      "Project Management | AI Development | Community Leadership. Available immediately.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="bg-white text-gray-700 antialiased font-sans flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
