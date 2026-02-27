import type { Metadata } from "next";
import { VT323 } from "next/font/google";
import { HyperspaceLink } from "@/components/HyperspaceLink";
import { HyperspaceWrapper } from "@/components/HyperspaceWrapper";
import "./globals.css";

const vt323 = VT323({
  weight: "400",
  variable: "--font-terminal",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TheForceNavigator",
  description: "Explora naves y planetas. Imperial Terminal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={vt323.variable}>
      <body className="min-h-screen bg-terminal-bg text-terminal-text font-mono">
        <HyperspaceWrapper>
        <div className="flex min-h-screen flex-col">
          <header className="panel-terminal border-terminal shrink-0 px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <HyperspaceLink href="/" className="text-xl tracking-wider hover:text-terminal-text-dim">
                [ THE FORCE NAVIGATOR ]
              </HyperspaceLink>
              <nav className="flex gap-6 text-sm">
                <HyperspaceLink href="/" className="hover:text-terminal-text-dim">[ INICIO ]</HyperspaceLink>
                <HyperspaceLink href="/ships" className="hover:text-terminal-text-dim">[ NAVES ]</HyperspaceLink>
                <HyperspaceLink href="/planets" className="hover:text-terminal-text-dim">[ PLANETAS ]</HyperspaceLink>
                <HyperspaceLink href="/fleet" className="hover:text-terminal-text-dim">[ MI FLOTA ]</HyperspaceLink>
              </nav>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-6">
            {children}
          </main>
          <footer className="panel-terminal border-terminal shrink-0 px-4 py-2 text-sm text-terminal-text-dim">
            &gt; Imperial Terminal · TheForceNavigator
          </footer>
        </div>
        </HyperspaceWrapper>
      </body>
    </html>
  );
}
