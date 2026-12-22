import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Container from "../components/Container";
import GlobalSearch from "../components/GlobalSearch";

export const metadata: Metadata = {
  title: "PlateShare",
  description: "Hyper-local marketplace for homemade meals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <GlobalSearch />
        <main className="py-6">
          <Container>
            <div className="rounded-2xl border border-black/10 bg-white/50 dark:bg-white/5 backdrop-blur-md shadow-sm p-6 transition-colors hover:border-[var(--accent)]/30">
              {children}
            </div>
          </Container>
        </main>
        <Footer />
      </body>
    </html>
  );
}
