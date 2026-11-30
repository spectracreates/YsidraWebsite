import Link from "@/components/L";
import { PageHero, CtaBand } from "@/components/Blocks";
import { Clocks } from "@/components/HomeExperience";
import { site } from "@/lib/content";

export const metadata = {
  title: "Working with us worldwide",
  description: "YSIDRA works with organisations in Nigeria and abroad: remote briefs and proofs, tracked international delivery, quotes in your currency, and a trade programme for agencies. Made in Lagos, made for the world.",
  alternates: { canonical: "/worldwide" },
};

const POINTS = [
  ["Remote from day one", "Briefs, strategy sessions and design reviews happen on a call. Proofs come to your inbox, and physical prototypes ship to you before production."],
  ["Your time zone, your deadline", "Tell us both. We plan backwards from the date your pieces need to be in hand, shipping included."],
  ["Delivered to your door", "Finished work is counted, quality-checked, packed and sent by tracked international express courier to your office, event venue or teams in several cities."],
  ["Quotes in your currency", "We quote in USD, GBP, EUR or naira, and take bank transfer or card."],
  ["For agencies and gifting companies", "Premium notebooks, journals and gift sets made in Nigeria at trade prices, unbranded or under your client's brand, so you add your margin."],
  ["Made in Nigeria, finished for anywhere", "Nigerian goatskin, upcycled leather, African fabrics and hand binding: pieces with a story your recipients will not find anywhere else."],
];

const FAQS = [
  ["Can you work with us if we are not in Nigeria?", "Yes. Strategy and design are delivered remotely, and products ship to you. Most of the process happens on calls, email and WhatsApp."],
  ["How do we see the product before we order?", "We send digital proofs first, then a physical prototype by courier for sign-off before full production."],
  ["Who handles customs?", "We prepare the commercial invoice and export documents. Import duties and taxes in your country are paid by the receiver unless we agree otherwise in the quote."],
  ["Can you split one order across several countries?", "Yes. Give us the addresses and quantities and we pack and ship each consignment separately."],
  ["Do you work with agencies?", "Yes. We produce for gifting, promotional and creative agencies under their client's brand, with trade pricing and no YSIDRA branding on the pieces."],
];

export default function Worldwide() {
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <>
      <PageHero title="Made in Lagos. Made for the world." crumbs={[[null, "Worldwide"]]} image="vp-wall-cal-2"
        lede="Wherever your teams, clients and guests are, we work like we are next door: strategy and design on a call, prototypes by courier, finished work at your door.">
        <div className="btn-row" style={{ marginTop: 28 }}><Link href="/quote" className="btn btn-o">Brief us</Link><a href={`https://wa.me/${site.whatsapp}`} className="btn btn-ghost">WhatsApp us</a></div>
      </PageHero>

      <section className="band" aria-labelledby="ww-h">
        <div className="wrap">
          <div className="head" data-reveal><div><h2 id="ww-h">How it works from abroad</h2></div></div>
          <div className="grid g3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))" }}>
            {POINTS.map(([t, d]) => (<div key={t} data-reveal style={{ borderTop: "3px solid var(--orange)", paddingTop: 20 }}><h3>{t}</h3><p style={{ color: "var(--soft)", marginTop: 10 }}>{d}</p></div>))}
          </div>
        </div>
      </section>

      <Clocks />

      <section className="band white" aria-labelledby="faq-h">
        <div className="wrap">
          <h2 id="faq-h">Questions from international clients</h2>
          <div className="faq" style={{ marginTop: 26 }}>{FAQS.map(([q, a]) => (<details key={q}><summary>{q}</summary><p>{a}</p></details>))}</div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <CtaBand title="Tell us your city and your date." text="We reply with ideas, samples and a quote in your currency, usually within a working day." />
    </>
  );
}
