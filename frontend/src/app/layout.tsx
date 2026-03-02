import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DOTA2 Counter",
  description: "DOTA2のヒーローカウンター情報を確認できるサイト",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-dota-bg text-dota-text">
        <header className="border-b border-dota-border bg-dota-surface">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <a href="/" className="text-2xl font-bold text-dota-accent hover:opacity-80">
              DOTA2 Counter
            </a>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
        <footer className="mt-16 border-t border-dota-border py-6 text-center text-sm text-dota-muted">
          Powered by{" "}
          <a
            href="https://www.opendota.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-dota-text"
          >
            OpenDota API
          </a>
        </footer>
      </body>
    </html>
  );
}
