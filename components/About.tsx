import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="band">
      <div className="container about-inner">
        <div className="about-copy">
          <h2 className="section-title">About</h2>
          <p>
            Joe Begley is a stand-up comedian based in Austin, Texas. He hosts <em>Live Bait</em>, a live comedy dating show, and <em>Shangrila</em>, his podcast recorded at Creek and Cave Studios in Austin.
          </p>
          <p>
            Off stage he runs the Texas and Oklahoma markets for <strong>Don&apos;t Tell Comedy</strong>, building secret pop-up shows in Austin, Houston, Dallas, San Antonio, El Paso, Tulsa and Oklahoma City.
          </p>
          <p>
            He also co-hosts the <em>T1K Podcast</em> about poker, and posts clips weekly as @bigjoebegs.
          </p>
        </div>
        <div className="about-photo">
          <Image
            src="/img/about.jpg"
            alt="Joe Begley smiling, chin on hand, in a teal t-shirt"
            fill
            sizes="(max-width: 900px) 90vw, 40vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    </section>
  );
}
