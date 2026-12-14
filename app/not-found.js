import Link from "next/link";

export default function NotFound() {
  return (
    <div className="glass mx-auto mt-16 max-w-md p-8 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Paste unavailable</h1>
      <p className="mt-2 text-sm text-slate-500">It does not exist, has expired, or reached its view limit.</p>
      <Link href="/" className="btn btn-primary mt-6">Create a new paste</Link>
    </div>
  );
}
