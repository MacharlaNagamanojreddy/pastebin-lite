import PasteForm from "../components/PasteForm";

export default function Home() {
  return (
    <>
      <h1 className="text-center text-4xl font-extrabold tracking-tight sm:text-5xl">Share text with a link</h1>
      <p className="mt-3 mb-8 text-center text-lg text-slate-500">Paste it, set optional limits, and send the link.</p>
      <PasteForm />
    </>
  );
}
