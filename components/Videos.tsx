import { shorts, longForm } from "@/data/videos";
import { SOCIAL } from "@/data/site";
import { PlayButton } from "./Icons";

async function youtubeTitle(id: string, fallback?: string) {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}&format=json`,
      { next: { revalidate: 86400 } }
    );
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as { title?: string };
    return data.title ?? fallback ?? "Watch on YouTube";
  } catch {
    return fallback ?? "Watch on YouTube";
  }
}

export default async function Videos() {
  const withTitles = (list: { id: string; title?: string }[]) =>
    Promise.all(list.map(async (v) => ({ ...v, title: await youtubeTitle(v.id, v.title) })));
  const [clips, items] = await Promise.all([withTitles(shorts), withTitles(longForm)]);

  return (
    <section id="videos" className="section">
      <div className="container">
        <h2 className="section-title">Videos</h2>

        {clips.length > 0 && (
          <>
            <p className="eyebrow">Short form · YouTube</p>
            <h3 className="sub-title">Most viewed clips</h3>
            <div className="card-row reels">
              {clips.map((v) => (
                <a key={v.id} href={`https://www.youtube.com/shorts/${v.id}`} className="card reel">
                  <div className="thumb thumb-reel">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://i.ytimg.com/vi/${v.id}/oar2.jpg`} alt="" loading="lazy" />
                    <PlayButton />
                  </div>
                  <h3 className="card-title sm">{v.title}</h3>
                </a>
              ))}
            </div>
            <div className="more"><a className="btn" href={`${SOCIAL.youtube}/shorts`}>More clips<small>on YouTube</small></a></div>
          </>
        )}

        <div className={clips.length > 0 ? "long-form divided" : "long-form"}>
          <p className="eyebrow">Long form · YouTube</p>
          <h3 className="sub-title">Longer sets</h3>
          <div className="card-row">
            {items.map((v) => (
              <a key={v.id} href={`https://www.youtube.com/watch?v=${v.id}`} className="card">
                <div className="thumb thumb-wide duotone">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" />
                  <PlayButton />
                </div>
                <h3 className="card-title">{v.title}</h3>
              </a>
            ))}
          </div>
          <div className="more"><a className="btn" href={`${SOCIAL.youtube}/videos`}>All videos<small>on YouTube</small></a></div>
        </div>
      </div>
    </section>
  );
}
