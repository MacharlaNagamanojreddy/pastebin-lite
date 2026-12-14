import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Paste unavailable</h1>
      <p className="mt-3 rounded-2xl border border-red-200 bg-red-50/80 px-4 py-3 text-red-700 backdrop-blur">It does not exist, has expired, or reached its view limit.</p>
      <Link href="/" className="mt-4 inline-block rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-6 py-3 font-semibold text-white shadow-lg">Create a new paste</Link>
    </>
  );
}
