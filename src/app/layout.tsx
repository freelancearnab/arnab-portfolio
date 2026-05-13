import ThemeProvider from "@/components/Providers/ThemeProvider";
import { geistMono, geistSans, spaceGrotesk, jetbrainsMono } from "@/lib/fonts";
import { ReactNode } from "react";
import "./globals.css";
import QueryProvider from "@/components/Providers/query-provider";
import BottomNav from "@/components/BottomNav/BottomNav";
import PortfolioHeader from "@/components/PortfolioHeader/PortfolioHeader";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arnab Mondal — Data & Design Hub",
  description:
    "Professional Full Stack Developer bridging sophisticated data architectures and cinematic user experiences. Portfolio showcasing precision tooling and craftsmanship.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "UI Designer",
    "Portfolio",
    "Arnab Mondal",
  ],
};

type RootLayoutProps = {
  children: ReactNode;
};

const RootLayout = ({ children }: Readonly<RootLayoutProps>) => {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark antialiased`}
      suppressHydrationWarning>
      <body className="min-h-screen overflow-x-hidden">
        <ThemeProvider
          attribute={"class"}
          defaultTheme="dark"
          enableSystem={false}>
          <PortfolioHeader />

          <main className="pb-20 md:pb-0">
            <QueryProvider>{children}</QueryProvider>
          </main>

          <BottomNav />
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
