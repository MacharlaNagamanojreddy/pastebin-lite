"use client";

export default function Error({ reset }) {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Something went wrong</h1>
      <button onClick={reset} className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white">Try again</button>
    </>
  );
}
