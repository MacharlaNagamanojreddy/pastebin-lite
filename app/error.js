"use client";

export default function Error({ reset }) {
  return (
    <div className="glass mx-auto mt-16 max-w-md p-8 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Something went wrong</h1>
      <button onClick={reset} className="btn btn-primary mt-6">Try again</button>
    </div>
  );
}
