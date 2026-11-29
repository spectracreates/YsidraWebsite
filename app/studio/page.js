import NotebookStudio from "@/components/NotebookStudio";
import { PageHero, CtaBand } from "@/components/Blocks";

export const metadata = {
  title: "Notebook Studio: design your notebook",
  description: "Design a custom notebook in a minute. Choose leather, leatherette, ankara or printed covers, foil or deboss, closures, gold edges and gift packaging, then send the brief to YSIDRA.",
  alternates: { canonical: "/studio" },
};

export default function Studio() {
  return (
    <>
      <PageHero
        title="Design your notebook"
        lede="Choose the cover, finish and packaging, try your own logo on it, and send the brief. We reply with samples, a proof and a quote."
        crumbs={[[null, "Notebook Studio"]]}
      />
      <section className="band" style={{ paddingTop: "clamp(32px, 4vw, 56px)" }} aria-label="Notebook builder">
        <div className="wrap"><NotebookStudio /></div>
      </section>
      <CtaBand />
    </>
  );
}
