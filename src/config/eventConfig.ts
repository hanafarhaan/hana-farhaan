/**
 * Central configuration for the invitation.
 * Every name, date, place and piece of copy on the site comes from here.
 * Values marked TBC are placeholders: the site shows a graceful fallback until they're filled.
 */

export const TBC = "[TBC]";

export type ScheduleIcon = "coupe" | "palms" | "rings" | "camera" | "dinner" | "moon";

export type ArtworkSlot =
  | "envelopeFlower"
  | "sealGold"
  | "sealIvory"
  | "velvetTexture"
  | "paperTexture"
  | "letterPaper"
  | "goldFoil"
  | "venuePhoto"
  | "couplePhoto"
  | "shareImage";

export interface EventConfig {
  siteUrl: string;
  bride: string;
  groom: string;
  monogram: string;
  families: { bride: string; groom: string };

  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm, 24h, local to `timezone`
  endTime: string; // HH:mm
  timezone: string;
  utcOffset: string; // e.g. +05:30
  /** Line under the date on the scratch card; empty = "at <start time in words>". */
  saveTheDateNote: string;

  stage: {
    arabic: string;
    transliteration: string;
    meaning: string;
    invitation: string[];
  };

  venue: {
    name: string;
    address: string; // full street address (shown in the venue section and calendar invite)
    city: string;
    mapsUrl: string; // Google Maps share link
    mapsEmbedUrl: string; // Google Maps embed src
  };

  schedule: { time: string; title: string; subtitle?: string; icon: ScheduleIcon }[];


  letter: { greeting: string; body: string; signOff: string };

  rsvp: {
    endpoint: string; // Google Apps Script Web App URL
    replyBy: string; // empty = "at your earliest convenience"
  };

  closing: { thanks: string; dua: string };

  media: {
    openingVideo: string;
    openingStage: string;
    music: string; // empty = no music button
  };

  /** "" = use the coded fallback. Fill with the optimised path once `npm run art` has produced it. */
  artwork: Record<ArtworkSlot, string>;

  theme: Record<string, string>;
}

export const eventConfig: EventConfig = {
  siteUrl: "https://hanafarhaan.github.io/hana-farhaan/",

  bride: "Hana",
  groom: "Farhaan",
  monogram: "H&F",
  families: { bride: TBC, groom: TBC },

  date: "2027-01-17",
  startTime: "18:30",
  endTime: "23:00", // TBC: confirm the end time
  timezone: "Asia/Kolkata",
  utcOffset: "+05:30",
  saveTheDateNote: "6:30 PM onwards",

  stage: {
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    transliteration: "Bismillah ir-Rahman ir-Rahim",
    meaning: "In the name of Allah, the Most Gracious, the Most Merciful",
    invitation: [
      "together with our families,",
      "request your presence",
      "at our engagement",
    ],
  },

  venue: {
    name: "Mukta, Chamara Vajra",
    address: "Gate F, Mukta, Chamara Vajra, Jayamahal Main Rd, Bengaluru, Karnataka 560006",
    city: "Bengaluru",
    mapsUrl:
      "https://www.google.com/maps/place/Mukta/@13.0027204,77.5925954,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae170fb6b434ef:0xb104e38d14592e06!8m2!3d13.0027204!4d77.5925954!16s%2Fg%2F11h1rbkfnv",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Mukta%2C%20Chamara%20Vajra%2C%20Jayamahal%20Main%20Rd%2C%20Bengaluru&ll=13.0027204%2C77.5925954&z=16&output=embed",
  },

  schedule: [
    { time: "18:30", title: "Guests arrive", icon: "coupe" },
    { time: "19:00", title: "Dua", icon: "palms" },
    { time: "19:30", title: "Ring ceremony", icon: "rings" },
    { time: "20:00", title: "Family photographs", icon: "camera" },
    { time: "20:30", title: "Dinner", icon: "dinner" },
  ],


  letter: {
    greeting: "Dear family & friends,",
    body:
      "With hearts full of gratitude to Allah, we are delighted to share that Hana and Farhaan are getting engaged. " +
      "We would be honoured to celebrate this blessed beginning with the people dearest to us. " +
      "Your presence and duas would mean a lot to us.",
    signOff: "With love,",
  },

  rsvp: {
    endpoint: "https://script.google.com/macros/s/AKfycbxqAgCDk2_Pj4T6sPnz4IAMCj98Hd1QnpFImVcCWfjN3w76avG9MZf1O5NsJ0y68Z8L/exec",
    replyBy: "",
  },

  closing: {
    thanks: "Thank you for being part of our story",
    dua: "الْحَمْدُ لِلَّهِ",
  },

  media: {
    openingVideo: "videos/opening.mp4",
    openingStage: "videos/opening-stage.jpg",
    music: "music/theme.mp3",
  },

  artwork: {
    envelopeFlower: "images/envelope-flower.webp",
    sealGold: "images/seal-ivory.webp", // the ivory seal is used everywhere a seal appears
    sealIvory: "images/seal-ivory.webp",
    velvetTexture: "images/velvet-wine.webp",
    paperTexture: "images/paper-cream.webp",
    letterPaper: "", // images/letter-paper.webp
    goldFoil: "", // images/gold-foil.webp
    venuePhoto: "images/venue.webp",
    couplePhoto: "",
    shareImage: "og-image.jpg",
  },

  theme: {
    "--wine": "#3c161c",
    "--wine-deep": "#2f1016",
    "--leather": "#6d1023",
    "--ink": "#3a0a14",
    "--cream": "#ebe5db",
    "--satin": "#f3ece1",
    "--blush": "#ecdcd4",
    "--gold": "#b8955b",
    "--gold-light": "#d9bf8a",
    "--onyx": "#120407",
  },
};

/** True when a config value is still a placeholder. */
export const isTbc = (value: string | undefined | null) => !value || value.trim() === "" || value.includes(TBC);
