import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Work_Sans, Cutive_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { SectionIndicator } from "@/components/ui/section-indicator";
import { BackToTop } from "@/components/ui/back-to-top";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const cutiveMono = Cutive_Mono({
  weight: "400",
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://marcjoefrealguiang.vercel.app"),
  title: "Marc Joefreal Guiang | Full Stack Developer",
  description: "Portfolio of Marc Joefreal Guiang, a Full Stack Developer specializing in React, Next.js, and Node.js.",
  icons: {
    icon: "/profile.png",
  },
  openGraph: {
    title: "Marc Joefreal Guiang | Full Stack Developer",
    description: "Your go-to full-stack developer for building clean, fast, and real web products from scratch.",
    images: ["/profile.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bebasNeue.variable} ${workSans.variable} ${cutiveMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pt-24 sm:pt-28 bg-background text-foreground transition-colors duration-300 font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <SectionIndicator />
          <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-12 overflow-hidden">{children}</main>
          <BackToTop />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
