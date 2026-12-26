import { SOCIAL } from "@/data/site";
import { InstagramIcon, YouTubeIcon } from "./Icons";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#shows" className="brand">Joe Begley</a>
        <nav aria-label="Main" className="nav">
          <a href="#shows">Shows</a>
          <a href="#about">About</a>
          <a href="#videos">Videos</a>
          <a href="#podcast">Podcast</a>
          <a href="#contact">Contact</a>
          <a href={SOCIAL.instagram} aria-label="Instagram" className="nav-icon"><InstagramIcon /></a>
          <a href={SOCIAL.youtube} aria-label="YouTube" className="nav-icon"><YouTubeIcon /></a>
        </nav>
      </div>
    </header>
  );
}
