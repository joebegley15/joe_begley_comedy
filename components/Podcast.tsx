import Image from "next/image";
import { t1k } from "@/data/podcasts";

export default function Podcast() {
  return (
    <section id="podcast" className="band">
      <div className="container">
        <h2 className="section-title">Podcast</h2>
        <div className="feature">
          <Image
            className="feature-art"
            src="/img/t1k.jpg"
            alt="T1K Podcast logo: the two hosts in front of stacks of red poker chips"
            width={1024}
            height={1024}
            sizes="(max-width: 500px) 92vw, 460px"
          />
          <div className="feature-copy">
            <h3 className="feature-title">{t1k.name}</h3>
            <p className="lede">{t1k.blurb}</p>
            <a className="btn solid compact" href={t1k.url}>YouTube<small>Watch</small></a>
          </div>
        </div>
      </div>
    </section>
  );
}
