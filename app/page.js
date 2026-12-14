import PasteForm from "../components/PasteForm";

export default function Home() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Share text with a link</h1>
      <p className="mt-1 mb-6 text-slate-500">Paste it, set optional limits, and send the link.</p>
      <PasteForm />
    </>
  );
}
