import Image from "next/image";
import { shows } from "@/data/shows";
import { FORM_URL } from "@/data/site";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function todayInChicago() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
}

export default function Shows() {
  const today = todayInChicago();
  const upcoming = shows
    .filter((s) => s.date >= today)
    .sort((a, b) => (a.date < b.date ? -1 : 1));

  return (
    <section id="shows" className="shows">
      <div className="glow" />
      <div className="shows-inner">
        <div className="stage">
          <Image
            src="/img/stage.jpg"
            alt="Joe Begley on stage with a microphone, lit in purple and teal over the crowd"
            fill
            priority
            sizes="(max-width: 900px) 90vw, 40vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="shows-copy">
          <h1 className="name">Joe Begley</h1>
          <p className="tag">Stand-up comedian · Austin, Texas</p>
          <h2 className="label">Upcoming shows</h2>
          {upcoming.length === 0 ? (
            <p className="empty">No shows on the calendar right now. Join the email list below to hear first.</p>
          ) : (
            upcoming.map((s) => {
              const [, m, d] = s.date.split("-");
              return (
                <div className="show-row" key={s.date + s.url}>
                  <div className="show-info">
                    <div className="show-date">{MONTHS[+m - 1]} {+d}</div>
                    <div className="show-city">{s.city}</div>
                    <div className="show-venue">{s.venue} <span>({s.time})</span></div>
                  </div>
                  <a className="btn show-btn" href={s.url}>Tickets</a>
                </div>
              );
            })
          )}
          <div className="cta">
            <p className="cta-text">
              Don&apos;t see your city? <em>I need emails</em> to make a show there happen.
            </p>
            <a className="btn solid" href={FORM_URL}>Join the email list</a>
          </div>
        </div>
      </div>
    </section>
  );
}
