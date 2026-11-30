import Link from "@/components/L";
import { CtaBand, ClientMarquee, CoverMarquee } from "@/components/Blocks";
import NotebookStudio from "@/components/NotebookStudio";
import { HeroCover, Manifesto, Disciplines, WorkReel, Scale, Clocks } from "@/components/HomeExperience";
import { bimg } from "@/lib/util";
import { work, about, blogger, founderNote, site } from "@/lib/content";

const MANIFESTO =
  "We help organisations think clearly, look like they mean it, and put something in people's hands they will keep. Strategy finds the position. Design gives it a face. Our books carry it into boardrooms, summits and homes, long after the meeting ends.";

const DISCIPLINES = [
  { name: "Strategy", href: "/services#strategy", image: "co-nlng-folio", text: "Brand audits, positioning and communication systems that make an organisation easy to understand and easy to choose.", tags: ["Brand audits", "Positioning", "Messaging"] },
  { name: "Design", href: "/services#design", image: "ys-5637", text: "Identity, print and packaging with the discipline of a system and the finish of a gift.", tags: ["Identity", "Print", "Packaging"] },
  { name: "Books", href: "/collections", image: "hc-stack", text: "Corporate notebooks, diaries, keepsake journals and gift sets, made and bound in Lagos.", tags: ["Notebooks", "Diaries", "Gift sets"] },
];

export default function Home() {
  return (
    <>
      <HeroCover image="hc-stack" alt="Stack of hand-stitched YSIDRA leather journals" />

      <Manifesto text={MANIFESTO} />

      <Disciplines items={DISCIPLINES} />

      <WorkReel items={work} />

      <Clocks />

      <section className="band white tight" aria-label="Clients"><ClientMarquee title="Trusted by banks, energy companies, manufacturers, insurers and institutions" /></section>

      <Scale />

      <section className="band tight" aria-label="Recent covers" style={{ paddingInline: 0, background: "var(--cream)", paddingTop: 0 }}>
        <CoverMarquee items={["ys-5595", "ys-5645", "ys-5637", "ys-5662", "ys-5676", "ys-5688", "co-nlng-green", "ys-5600", "ys-5616", "ys-5531", "ys-5594", "ys-5625"]} />
        <div style={{ height: 18 }} />
        <CoverMarquee rev items={["ys-5651", "ys-5540", "ys-5523", "hc-orange", "ys-5724", "ys-5545", "hc-green-gift", "ys-5629", "ys-5554", "hc-blue-ankara", "ys-5585", "ys-5561"]} />
      </section>

      <section className="band white" aria-labelledby="nbs">
        <div className="wrap">
          <div className="head" data-reveal>
            <div><h2 id="nbs">Design yours in a minute</h2><p className="lede">Pick a cover, a finish and the packaging, try your own logo on it, and send the brief straight to our team.</p></div>
            <Link href="/studio" className="btn btn-line">Open the studio</Link>
          </div>
          <NotebookStudio />
        </div>
      </section>

      <section className="band" aria-labelledby="fnd">
        <div className="wrap founder">
          <figure data-reveal><img src={bimg(blogger.founderPortrait, 700)} alt="Yeye Durojaiye-Arogundade, founder of YSIDRA" loading="lazy" /></figure>
          <div data-reveal>
            <h2 id="fnd" style={{ position: "absolute", left: -9999 }}>{founderNote.title}</h2>
            <blockquote>{founderNote.text}</blockquote>
            <cite>{founderNote.sign}</cite>
            <div className="btn-row" style={{ marginTop: 30 }}><Link href="/about" className="btn btn-n">Our story</Link></div>
          </div>
        </div>
      </section>

      <section className="impact" aria-labelledby="imp">
        <div className="tx" data-reveal>
          <h2 id="imp">A notebook that does more.</h2>
          <p>{about.impact}</p>
          <div className="btn-row"><a href={site.shop} className="btn btn-o">Shop and give</a><Link href="/about" className="btn btn-ghost">Learn more</Link></div>
        </div>
        <img src={bimg(blogger.impactPhoto, 1000)} alt="Children learning in class" loading="lazy" />
      </section>

      <CtaBand />
    </>
  );
}
