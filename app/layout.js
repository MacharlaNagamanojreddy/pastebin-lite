import Link from "next/link";
import ThemeSwitch from "../components/ThemeSwitch";
import "./globals.css";

export const metadata = { title: "Pastebin-Lite", description: "Share text with a link that can expire." };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span aria-hidden="true" className="size-7 rounded-lg" style={{ background: "var(--accent-fill)" }} />
            Pastebin-Lite
          </Link>
          <ThemeSwitch />
        </header>
        <main className="mx-auto max-w-6xl px-4 pb-8">{children}</main>
      </body>
    </html>
  );
}
