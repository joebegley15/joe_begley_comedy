import { FORM_URL, SOCIAL } from "@/data/site";
import { InstagramIcon, TikTokIcon, YouTubeIcon } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <div className="contact-grid">
          <div>
            <h3 className="contact-title">Booking</h3>
            <p className="muted mb">Clubs, colleges, private events and podcasts.</p>
            <a className="btn solid" href={FORM_URL}>Get in touch</a>
          </div>
          <div>
            <h3 className="contact-title">Follow</h3>
            <p className="muted mb">New clips every week.</p>
            <a className="follow" href={SOCIAL.instagram}><InstagramIcon /><span>Instagram</span>@bigjoebegs</a>
            <a className="follow" href={SOCIAL.tiktok}><TikTokIcon /><span>TikTok</span>@bigjoebegs</a>
            <a className="follow" href={SOCIAL.youtube}><YouTubeIcon /><span>YouTube</span>@bigjoebegs</a>
          </div>
        </div>
      </div>
    </section>
  );
}
