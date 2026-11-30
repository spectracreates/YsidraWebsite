import Link from "@/components/L";
import Pic from "@/components/Pic";
import { PageHero, CtaBand, ClientMarquee } from "@/components/Blocks";
import { services, workflow } from "@/lib/content";

export const metadata = {
  title: "Strategy and Design",
  description: "Brand audits, positioning, visual identity and communication systems for organisations in Nigeria and worldwide, from YSIDRA, Lagos. Strategy finds the position, design gives it a face, our books carry it.",
  alternates: { canonical: "/services" },
};

const STRATEGY = [
  ["Brand and digital audits", "We read your brand the way a new partner, investor or client would: your website, search results, profiles and pitch materials, set against your record. You get what works, what to change and what to do first."],
  ["Positioning", "A clear place in your market, written so your leadership, sales team and partners say the same thing, including in regulated sectors where every word has to hold."],
  ["Visibility programmes", "Content that shows your expertise, consistent presentations and a plan for conferences, exhibitions and the people who search before they call."],
];

const DESIGN = [
  ["Identity and refreshes", "Logos, colour, type and guidelines, or a careful refresh for a milestone year that keeps the equity you have built."],
  ["Print and packaging", "Company profiles, proposals, calendars, newsletters, gift boxes and inserts, designed to be produced well, not just to look good on screen."],
  ["Digital and motion", "Websites, presentation templates, social assets and motion pieces that carry the same system everywhere your brand appears."],
];

export default function Services() {
  return (
    <>
      <PageHero title="Strategy and design for brands going further" crumbs={[[null, "Strategy & Design"]]} image="vp-desk-b"
        lede="Strategy finds the position. Design gives it a face. Our books carry it into boardrooms and homes. One studio in Lagos, working with organisations wherever they are.">
        <div className="btn-row" style={{ marginTop: 28 }}><Link href="/quote" className="btn btn-o">Request an audit</Link><Link href="/work" className="btn btn-ghost">See the work</Link></div>
      </PageHero>

      <section className="band" id="strategy" aria-labelledby="st-h">
        <div className="wrap split">
          <div data-reveal>
            <h2 id="st-h">Strategy</h2>
            <p className="big">Most strong companies are better than they look online. We close that gap.</p>
            <div className="grid" style={{ gap: 26, marginTop: 26 }}>
              {STRATEGY.map(([t, d]) => (<div key={t} style={{ borderTop: "3px solid var(--orange)", paddingTop: 16 }}><h3>{t}</h3><p style={{ color: "var(--soft)", marginTop: 8 }}>{d}</p></div>))}
            </div>
            <div className="btn-row" style={{ marginTop: 30 }}><Link href="/work/batok-offshore" className="btn btn-n">Case study: Batok Offshore</Link></div>
          </div>
          <figure className="bound" data-reveal style={{ margin: 0 }}><Pic name="batok-audit" alt="Brand presence audit cover for Batok Offshore" sizes="(max-width: 760px) 100vw, 50vw" style={{ borderRadius: 8, width: "100%" }} /></figure>
        </div>
      </section>

      <section className="band white" id="design" aria-labelledby="ds-h">
        <div className="wrap split rev">
          <div data-reveal>
            <h2 id="ds-h">Design</h2>
            <p className="big">A system with the finish of a gift.</p>
            <div className="grid" style={{ gap: 26, marginTop: 26 }}>
              {DESIGN.map(([t, d]) => (<div key={t} style={{ borderTop: "3px solid var(--navy)", paddingTop: 16 }}><h3>{t}</h3><p style={{ color: "var(--soft)", marginTop: 8 }}>{d}</p></div>))}
            </div>
            <div className="btn-row" style={{ marginTop: 30 }}><Link href="/work/vitafoam-vitapur" className="btn btn-n">Case study: Vitafoam / Vitapur</Link></div>
          </div>
          <figure className="bound" data-reveal style={{ margin: 0 }}><Pic name="vp-nb-green" alt="Vitapur notebook with an architectural insulation cutaway, designed by YSIDRA" sizes="(max-width: 760px) 100vw, 50vw" style={{ borderRadius: 8, width: "100%" }} /></figure>
        </div>
      </section>

      <section className="band" aria-labelledby="all-h">
        <div className="wrap">
          <div className="head" data-reveal><div><h2 id="all-h">Everything we do</h2><p className="lede">Start with one. Most clients stay for all three.</p></div><Link href="/collections" className="btn btn-line">Books and gifts</Link></div>
          <div className="grid g3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))" }}>
            {services.map(([t, d]) => (<div key={t} data-reveal style={{ background: "var(--paper)", borderRadius: 8, padding: 26 }}><h3>{t}</h3><p style={{ color: "var(--soft)", marginTop: 10 }}>{d}</p></div>))}
          </div>
        </div>
      </section>

      <section className="band white tight" aria-label="Clients"><ClientMarquee title="Trusted by banks, energy companies, manufacturers, insurers and institutions" /></section>

      <section className="band navy">
        <div className="wrap">
          <div className="head"><div><h2>From brief to delivery</h2></div></div>
          <div className="steps">{workflow.map(([t, d]) => (<div className="step" key={t}><h3>{t}</h3><p>{d}</p></div>))}</div>
        </div>
      </section>

      <CtaBand title="Let's make your brand as strong as your work." text="Tell us where you are and where you want to be. We reply within a working day, wherever you are." />
    </>
  );
}
