"use client";

export default function Error({ reset }) {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Something went wrong</h1>
      <button onClick={reset} className="mt-4 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-6 py-3 font-semibold text-white shadow-lg">Try again</button>
    </>
  );
}
