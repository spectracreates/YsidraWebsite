import Link from "@/components/L";
import Pic from "@/components/Pic";
import { CtaBand } from "@/components/Blocks";

// Long-form case study. Driven entirely by the `story` object on a work item in lib/content.js.
export default function CaseStudy({ w, next }) {
  const s = w.story;
  return (
    <article className={`cs cs-${s.theme}`}>
      <header className="cs-hero">
        <div className="cs-hero-in">
          <div className="cs-hero-tx">
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/ <Link href="/work">Our work</Link></span><span>/ {w.client}</span></nav>
            <p className="cs-kicker">{s.kicker}</p>
            <h1>{s.headline}</h1>
            <p className="cs-lede">{s.lede}</p>
            <dl className="cs-meta">
              {s.meta.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
          </div>
          <div className="cs-hero-vis">
            {s.panel ? <Panel p={s.panel} /> : <Pic name={s.hero} alt={s.heroAlt} eager sizes="(max-width: 900px) 100vw, 55vw" />}
          </div>
        </div>
      </header>

      <section className="cs-stats" aria-label="Key figures">
        <div className="wrap cs-stats-in">
          {s.stats.map((x) => (<div key={x.label}><span className="cs-num">{x.value}</span><span className="cs-lab">{x.label}</span></div>))}
        </div>
      </section>

      <section className="band cs-brief">
        <div className="wrap cs-two">
          <div data-reveal><h2>{s.briefTitle || "The brief"}</h2><p className="cs-p">{s.brief}</p></div>
          <div data-reveal className="cs-insight"><h2>{s.insightTitle || "What we saw"}</h2><p className="cs-p">{s.insight}</p></div>
        </div>
      </section>

      {s.themes && (
        <section className="band white cs-themes" aria-labelledby="th-h">
          <div className="wrap">
            <h2 id="th-h" data-reveal>{s.themesTitle}</h2>
            {s.themesLede && <p className="lede" data-reveal>{s.themesLede}</p>}
            <div className="cs-theme-grid">
              {s.themes.map((t) => (
                <figure key={t.title} className="cs-theme" data-reveal>
                  <Pic name={t.img} alt={t.alt} sizes="(max-width: 900px) 100vw, 50vw" />
                  <figcaption><h3>{t.title}</h3><p>{t.text}</p></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {s.steps && (
        <section className="band cs-steps-band" aria-labelledby="st-h">
          <div className="wrap">
            <h2 id="st-h" data-reveal>{s.stepsTitle}</h2>
            <ol className="cs-steps">
              {s.steps.map(([t, d]) => (<li key={t} data-reveal><h3>{t}</h3><p>{d}</p></li>))}
            </ol>
          </div>
        </section>
      )}

      {(s.chapters || []).map((c, i) => (
        <section key={c.title} className={`band cs-ch ${i % 2 ? "white" : ""}`} aria-labelledby={`ch-${i}`}>
          <div className="wrap">
            <div className="cs-ch-head" data-reveal>
              <h2 id={`ch-${i}`}>{c.title}</h2>
              <p className="cs-p">{c.text}</p>
            </div>
            <div className={`cs-mosaic m${c.images.length}${c.layout ? ` ${c.layout}` : ""}`}>
              {c.images.map(([img, alt]) => (
                <figure key={img} data-reveal><Pic name={img} alt={alt} sizes="(max-width: 760px) 100vw, 50vw" /></figure>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="band navy cs-made">
        <div className="wrap cs-two">
          <div data-reveal>
            <h2>{s.madeTitle || "What we made"}</h2>
            <ul className="cs-list">{s.made.map((m) => (<li key={m}>{m}</li>))}</ul>
          </div>
          <div data-reveal>
            <h2>{s.nowTitle || "Where it stands"}</h2>
            <p className="cs-p">{s.now}</p>
            {s.disciplines && <p className="cs-tags">{s.disciplines.join("  ·  ")}</p>}
          </div>
        </div>
      </section>

      <section className="band white tight">
        <div className="wrap cs-next">
          <div><p style={{ color: "var(--soft)" }}>Next project</p><h3>{next.client}: {next.title}</h3></div>
          <Link href={`/work/${next.slug}`} className="btn btn-n">View next project</Link>
        </div>
      </section>
      <CtaBand title={s.cta || "Want work like this for your organisation?"} />
    </article>
  );
}

// A data panel in place of a photo, for strategy work where the evidence is the picture.
function Panel({ p }) {
  return (
    <div className="cs-panel" role="img" aria-label={p.aria}>
      <p className="cs-panel-k">{p.kicker}</p>
      <div className="cs-shift">
        <div><span className="cs-shift-n">{p.from}</span><span className="cs-shift-l">{p.fromLabel}</span></div>
        <div className="cs-shift-arrow" aria-hidden="true" />
        <div><span className="cs-shift-n hi">{p.to}</span><span className="cs-shift-l">{p.toLabel}</span></div>
      </div>
      <div className="cs-bar" aria-hidden="true"><i style={{ width: p.from }} /><b style={{ width: p.to }} /></div>
      <div className="cs-panel-row">
        {p.facts.map(([n, l]) => (<div key={l}><span className="cs-panel-n">{n}</span><span className="cs-panel-l">{l}</span></div>))}
      </div>
      <ul className="cs-chips">{p.chips.map((c) => (<li key={c}>{c}</li>))}</ul>
      <svg className="cs-sea" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((k) => (<path key={k} d={`M0 ${30 + k * 15} C 120 ${18 + k * 15}, 240 ${42 + k * 15}, 360 ${30 + k * 15} S 540 ${18 + k * 15}, 600 ${30 + k * 15}`} />))}
      </svg>
    </div>
  );
}
