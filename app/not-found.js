import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Paste unavailable</h1>
      <p className="mt-3 rounded-lg bg-red-500/10 px-4 py-3 text-red-600 dark:text-red-400">It does not exist, has expired, or reached its view limit.</p>
      <Link href="/" className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white">Create a new paste</Link>
    </>
  );
}
