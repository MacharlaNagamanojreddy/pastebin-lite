import Link from "next/link";
import "./globals.css";

export const metadata = { title: "Pastebin-Lite", description: "Share text with a link that can expire." };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <header className="border-b border-slate-200 dark:border-slate-800">
          <div className="mx-auto max-w-3xl px-4 py-4">
            <Link href="/" className="text-lg font-bold text-indigo-600 dark:text-indigo-400">Pastebin-Lite</Link>
          </div>
        </header>
        <main className="mx-auto max-w-3xl px-4 py-10">{children}</main>
      </body>
    </html>
  );
}
