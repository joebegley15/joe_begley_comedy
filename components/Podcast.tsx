import { t1k, shangrila, type Link } from "@/data/podcasts";

function Buttons({ links, solid }: { links: Link[]; solid?: boolean }) {
  const live = links.filter((l) => l.href);
  if (live.length === 0) return null;
  return (
    <div className="btn-row">
      {live.map((l) => (
        <a key={l.label} className={solid ? "btn solid compact" : "btn compact"} href={l.href}>
          {l.label}<small>{l.sub}</small>
        </a>
      ))}
    </div>
  );
}

export default function Podcast() {
  return (
    <section id="podcast" className="band">
      <div className="container">
        <h2 className="section-title">Podcast</h2>

        <div className="feature">
          <div className="art art-t1k" aria-hidden="true">
            <b>T1K</b>
            <span>Podcast · Poker and comedy</span>
          </div>
          <div className="feature-copy">
            <p className="eyebrow">Featured podcast</p>
            <h3 className="feature-title">{t1k.name}</h3>
            <p className="lede">{t1k.blurb}</p>
            <Buttons links={t1k.links} solid />
          </div>
        </div>

        <div className="also">
          <p className="label-small">Also from Joe</p>
          <div className="also-row">
            <div className="art art-shangrila" aria-hidden="true">
              <b>Shangri&shy;la</b>
              <span>with Joe Begley</span>
            </div>
            <div className="also-copy">
              <h3 className="card-title">{shangrila.name}</h3>
              <p>{shangrila.blurb}</p>
              <Buttons links={shangrila.links} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
