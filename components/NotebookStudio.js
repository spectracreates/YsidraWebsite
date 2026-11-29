"use client";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/L";
import { img, waLink } from "@/lib/util";

// Live notebook builder. Everything is drawn in CSS, so it works with any cover photo set.
// The brief goes to WhatsApp as plain text; no prices, every order routes to a quote.

const COVERS = [
  { id: "leather", label: "Leather", note: "Hand-stitched, ages well", photo: "ys-5561", tex: "radial-gradient(rgba(255,255,255,.05) 1px, transparent 1.3px) 0 0/4px 4px" },
  { id: "leatherette", label: "Leatherette", note: "Soft-touch, durable", photo: "ys-5594", tex: "radial-gradient(rgba(0,0,0,.08) 1px, transparent 1.3px) 0 0/3px 3px" },
  { id: "ankara", label: "Ankara", note: "Printed fabric cover", photo: "hc-fabric-lined", tex: "radial-gradient(circle at 25% 25%, rgba(255,255,255,.28) 0 9%, transparent 10%) 0 0/46px 46px, radial-gradient(circle at 75% 75%, rgba(0,0,0,.22) 0 14%, transparent 15%) 0 0/46px 46px, repeating-conic-gradient(from 45deg, rgba(255,220,120,.18) 0 25%, transparent 0 50%) 0 0/23px 23px" },
  { id: "print", label: "Full-colour print", note: "Edge to edge, your colours", photo: "ys-5531", tex: "linear-gradient(160deg, rgba(255,255,255,.16), transparent 55%)" },
];

const COLOURS = {
  leather: [["Cognac", "#8A4B22", "#5E3115"], ["Midnight", "#1D2233", "#12151F"], ["Forest", "#24443A", "#173027"], ["Oxblood", "#5E1E25", "#3E1218"], ["Tan", "#B07A45", "#8A5C30"]],
  leatherette: [["YSIDRA navy", "#2F3080", "#1F2066"], ["Black", "#1A1A22", "#0E0E14"], ["Stone grey", "#7D8291", "#5D6170"], ["Royal blue", "#2346A8", "#173382"], ["Burgundy", "#6B1F33", "#4A1424"]],
  ankara: [["Sunburst", "#D9771E", "#A9550E"], ["Royal", "#2D3C8F", "#1F2A66"], ["Emerald", "#147A5A", "#0C5740"], ["Indigo adire", "#1F3466", "#14234A"]],
  print: [["Your brand colour", "#EB7C05", "#B85F00"], ["Navy", "#2F3080", "#1F2066"], ["Teal", "#0F7C80", "#0A5A5D"], ["Red", "#C8102E", "#8F0B21"], ["White", "#F2F0EA", "#D9D5CB"]],
};

const FINISHES = [["foil", "Gold foil"], ["silver", "Silver foil"], ["deboss", "Deboss"], ["print", "Full colour"]];
const CLOSURES = ["Elastic band", "Magnetic clasp", "None"];
const EXTRAS = [["edges", "Gold page edges"], ["ribbon", "Ribbon marker"]];
const PACKS = [["standard", "Standard"], ["giftbox", "Gift box with pen"], ["pouch", "Fabric pouch"]];

export default function NotebookStudio({ compact = false }) {
  const [cover, setCover] = useState("leatherette");
  const [colour, setColour] = useState("YSIDRA navy");
  const [finish, setFinish] = useState("foil");
  const [closure, setClosure] = useState("Elastic band");
  const [extras, setExtras] = useState({ edges: false, ribbon: true });
  const [pack, setPack] = useState("standard");
  const [qty, setQty] = useState(250);
  const [org, setOrg] = useState("");
  const [date, setDate] = useState("");
  const [logo, setLogo] = useState(null);
  const [tilt, setTilt] = useState(0);
  const stageRef = useRef(null);

  const palette = COLOURS[cover];
  const sw = palette.find((c) => c[0] === colour) || palette[0];
  const cv = COVERS.find((c) => c.id === cover);

  useEffect(() => {
    if (!palette.find((c) => c[0] === colour)) setColour(palette[0][0]);
  }, [cover]); // eslint-disable-line react-hooks/exhaustive-deps

  const onMove = (e) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    setTilt(((e.clientX - r.left) / r.width - 0.5) * 2);
  };

  const onLogo = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => setLogo(rd.result);
    rd.readAsDataURL(f);
  };

  const finishLabel = (FINISHES.find((f) => f[0] === finish) || [])[1];
  const packLabel = (PACKS.find((p) => p[0] === pack) || [])[1];
  const extrasLabel = EXTRAS.filter(([k]) => extras[k]).map(([, l]) => l).join(", ") || "None";
  const brief =
    `Hello YSIDRA, I'd like a quote for notebooks.\n\n` +
    `Organisation: ${org || "-"}\n` +
    `Cover: ${cv.label}, ${sw[0]}\n` +
    `Logo finish: ${finishLabel}\n` +
    `Closure: ${closure}\n` +
    `Extras: ${extrasLabel}\n` +
    `Packaging: ${packLabel}\n` +
    `Quantity: ${qty.toLocaleString("en-GB")}\n` +
    `Needed by: ${date || "-"}` +
    (logo ? `\n\nI'll send our logo file in this chat.` : "");

  const specs = [cv.label, sw[0], finishLabel, closure !== "None" ? closure : null, extras.edges ? "Gold edges" : null, pack !== "standard" ? packLabel : null, `${qty.toLocaleString("en-GB")} units`].filter(Boolean);

  const Opt = ({ on, onClick, children, small }) => (
    <button type="button" className="nbs-opt" aria-pressed={on} onClick={onClick}>
      {children}
      {small && <small>{small}</small>}
    </button>
  );

  return (
    <div className={`nbs${compact ? " compact" : ""}`}>
      <div className="nbs-preview" ref={stageRef} onPointerMove={onMove} onPointerLeave={() => setTilt(0)}>
        <div className={`nbs-stage pack-${pack}`}>
          <div className="nbs-box" aria-hidden="true" />
          <div className="nbs-pen" aria-hidden="true" />
          <div
            className={`nbs-book fin-${finish}${extras.edges ? " gilt" : ""}`}
            style={{ "--c": sw[1], "--c2": sw[2], "--tex": cv.tex, transform: `rotateY(${-26 + tilt * 22}deg) rotateX(8deg)` }}
            role="img"
            aria-label={`Preview: ${specs.join(", ")}`}
          >
            <div className="f back" />
            <div className="f spine" />
            <div className="f pages" />
            <div className="f pages bottom" />
            <div className="f front">
              <img className="mk" src={logo || (finish === "print" ? "/img/mark.svg" : "/img/mark-light.svg")} alt="" />
            </div>
            {closure === "Elastic band" && <div className="nbs-elastic" />}
            {closure === "Magnetic clasp" && <div className="nbs-clasp"><i /></div>}
            {extras.ribbon && <div className="nbs-ribbon" />}
          </div>
        </div>
        <div className="nbs-specs">{specs.map((s) => <span key={s}>{s}</span>)}</div>
      </div>

      <div className="nbs-controls">
        <fieldset>
          <legend>Cover</legend>
          <div className="nbs-covers">
            {COVERS.map((c) => (
              <button type="button" key={c.id} className="nbs-cover" aria-pressed={cover === c.id} onClick={() => setCover(c.id)}>
                <img src={img(c.photo, 480)} alt="" loading="lazy" decoding="async" />
                <b>{c.label}</b>
                <small>{c.note}</small>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Colour <span>{sw[0]}</span></legend>
          <div className="nbs-row">
            {palette.map(([n, c]) => (
              <button type="button" key={n} className="nbs-sw" style={{ background: c }} aria-label={n} title={n} aria-pressed={sw[0] === n} onClick={() => setColour(n)} />
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Logo finish</legend>
          <div className="nbs-row">
            {FINISHES.map(([k, l]) => <Opt key={k} on={finish === k} onClick={() => setFinish(k)}>{l}</Opt>)}
          </div>
          <label className="nbs-upload">
            <input type="file" accept="image/png,image/svg+xml,image/jpeg,image/webp" onChange={onLogo} />
            <span>{logo ? "Logo added. Tap to change" : "Try your own logo on the cover (PNG or SVG)"}</span>
          </label>
        </fieldset>

        <div className="nbs-two">
          <fieldset>
            <legend>Closure</legend>
            <div className="nbs-row">{CLOSURES.map((c) => <Opt key={c} on={closure === c} onClick={() => setClosure(c)}>{c}</Opt>)}</div>
          </fieldset>
          <fieldset>
            <legend>Extras</legend>
            <div className="nbs-row">{EXTRAS.map(([k, l]) => <Opt key={k} on={extras[k]} onClick={() => setExtras({ ...extras, [k]: !extras[k] })}>{l}</Opt>)}</div>
          </fieldset>
        </div>

        <fieldset>
          <legend>Packaging</legend>
          <div className="nbs-row">{PACKS.map(([k, l]) => <Opt key={k} on={pack === k} onClick={() => setPack(k)}>{l}</Opt>)}</div>
        </fieldset>

        <fieldset>
          <legend>Quantity</legend>
          <div className="nbs-qty">
            <input type="range" min="20" max="5000" step="10" value={qty} onChange={(e) => setQty(+e.target.value)} aria-label="Quantity" />
            <output>{qty.toLocaleString("en-GB")}</output>
          </div>
        </fieldset>

        <div className="nbs-two">
          <input className="nbs-in" value={org} onChange={(e) => setOrg(e.target.value)} placeholder="Organisation" autoComplete="organization" />
          <input className="nbs-in" value={date} onChange={(e) => setDate(e.target.value)} placeholder="Needed by, e.g. 15 January" />
        </div>

        <div className="btn-row">
          <a className="btn btn-o" href={waLink(brief)} target="_blank" rel="noopener">Send this brief on WhatsApp</a>
          <Link href="/quote" className="btn btn-line">Full quote form</Link>
        </div>
        <p className="nbs-note">Every order gets a proof to approve before anything is made.</p>
      </div>
    </div>
  );
}
