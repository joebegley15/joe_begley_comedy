// SHORT FORM: YouTube Shorts IDs (the part after /shorts/ in the link).
// Covers and titles come from YouTube; `title` here is the fallback. The section hides while this is empty.
export type Short = { id: string; title?: string };

export const shorts: Short[] = [
  { id: "EGkhhtZ1HP4", title: "No One Believes I Can Speak Chinese (20 million views)" },
  { id: "dic5aRCJzeI", title: "I didn't realize until I was 26" },
  { id: "MLB5oVHygBI", title: "The pros and cons of Adderall" },
];

// LONG FORM: YouTube video IDs (the part after v= in the link).
// Thumbnails come from YouTube. The title is fetched from YouTube too; `title` here is the fallback.
export type LongForm = { id: string; title?: string };

export const longForm: LongForm[] = [
  { id: "TvBPWmdZ1pQ" },
  { id: "r1cNTwL2r1o" },
  { id: "UhJB4G9AKUg" },
];
