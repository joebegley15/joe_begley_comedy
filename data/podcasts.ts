export type Link = { label: string; sub: string; href: string };

// T1K is the featured podcast. Add each link once you have it; buttons only render for filled-in links.
export const t1k = {
  name: "T1K Podcast",
  blurb:
    "Hosted by professional poker player John-Christian Templeton (T1000) and comedian Joe Begley. In-depth breakdowns of the poker and comedy worlds.",
  links: [
    { label: "Apple", sub: "Podcasts", href: "" },
    { label: "Spotify", sub: "Listen", href: "" },
    { label: "YouTube", sub: "Watch", href: "" },
  ] as Link[],
};

export const shangrila = {
  name: "Shangrila",
  blurb:
    "The official podcast of comedian Joe Begley, produced by Brandon Legendre out of Creek and Cave Studios in Austin, Texas. Long conversations with comics, poker players, ultramarathoners and people who have lived strange lives.",
  links: [
    // Check this Apple link: the ID has more digits than a normal Apple Podcasts ID.
    { label: "Apple", sub: "Podcasts", href: "https://podcasts.apple.com/us/podcast/shangrila-with-joe-begley/id17287324474" },
    { label: "Spotify", sub: "Listen", href: "https://open.spotify.com/show/5OrOGxCJKJgOnhPoWF0MD7" },
    { label: "YouTube", sub: "Watch", href: "https://www.youtube.com/@bigjoebegs/podcasts" },
    { label: "Pocket Casts", sub: "Listen", href: "https://pca.st/dzgfdib3" },
  ] as Link[],
};
