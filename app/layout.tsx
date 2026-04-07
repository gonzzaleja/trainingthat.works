import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "trainingthat.works",
  description: "Instructional design with judgment, not just frameworks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable} h-full`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)] bg-[#FAF9F7] text-[#2A2825] antialiased">
        <header className="border-b border-[#E5E0D8] bg-[#FAF9F7]">
          <nav className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
            <Link
              href="/"
              className="font-[family-name:var(--font-inter)] font-semibold text-[#2A2825] text-sm tracking-wide hover:text-[#6B6762] transition-colors"
            >
              trainingthat.works
            </Link>
            <ul className="flex gap-8 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[#2A2825] hover:text-[#6B6762] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="text-[#6B6762] hover:text-[#2A2825] transition-colors"
                >
                  Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  className="text-[#6B6762] hover:text-[#2A2825] transition-colors"
                >
                  Tools
                </Link>
              </li>
            </ul>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-[#E5E0D8] mt-24">
          <div className="max-w-3xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#6B6762]">
            <span>trainingthat.works</span>
            <span>Established March 2026</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
