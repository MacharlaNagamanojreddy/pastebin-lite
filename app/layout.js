import Link from "next/link";
import "./globals.css";

export const metadata = { title: "Pastebin-Lite", description: "Share text with a link that can expire." };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen overflow-x-hidden bg-gradient-to-br from-sky-100 via-white to-rose-100 text-slate-800 antialiased">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute -top-24 -left-24 size-[28rem] rounded-full bg-sky-300/60 blur-3xl" />
          <div className="absolute top-1/4 -right-32 size-[30rem] rounded-full bg-violet-300/60 blur-3xl" />
          <div className="absolute -bottom-32 left-1/4 size-[28rem] rounded-full bg-pink-300/50 blur-3xl" />
          <div className="absolute bottom-10 right-1/4 size-64 rounded-full bg-amber-200/60 blur-3xl" />
        </div>
        <header className="mx-auto max-w-3xl px-4 pt-5">
          <nav className="flex items-center justify-between rounded-full border border-white/70 bg-white/45 px-5 py-3 shadow-sm backdrop-blur-xl">
            <Link href="/" className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-lg font-extrabold text-transparent">Pastebin-Lite</Link>
            <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-slate-900">New paste</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-3xl px-4 py-10">{children}</main>
      </body>
    </html>
  );
}
