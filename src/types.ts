export type ThemeId = 'royal';

export interface ImageAsset {
  /** Full-size image (used for lightbox / large screens). */
  src: string;
  /** Optional ~640px wide variant for srcset. */
  srcSm?: string;
  alt: string;
  width: number;
  height: number;
}

export interface Person {
  /** Display name, e.g. "Kavita" */
  name: string;
  fullName: string;
  role: string; // "The Bride" | "The Groom"
  father?: string;
  mother?: string;
  grandfather?: string;
  grandmother?: string;
  city?: string;
  photo: ImageAsset;
  /** One-line personal note, shown under the name. */
  tagline?: string;
}

export interface WeddingEvent {
  id: string;
  name: string;
  /** Local date at the venue, YYYY-MM-DD */
  date: string;
  /** Local start time, HH:mm (24h). Used for ordering. */
  startTime: string;
  /** Local end time, HH:mm (24h). May be earlier than start => ends next day. */
  endTime?: string;
  /**
   * Shown instead of the clock when the family gave a phrase rather than an hour,
   * for example "रात्रिबेला".
   */
  timeNote?: string;
  /** What to wear, for example "Traditional morning wear". */
  dressCode: string;
  /** Named colours for the celebration, for example "Ivory, gold and sage". */
  colours: string;
  image: ImageAsset;
}

export interface Venue {
  name: string;
  address: string;
  city: string;
  mapsUrl: string;
  mapsQuery?: string;
}

export interface MusicConfig {
  /** Optional audio file. If omitted, a built-in generative ambient score is used. */
  src?: string;
  title: string;
  volume: number; // 0..1
}

export interface Invitation {
  couple: {
    /** Appears in titles, share text, etc. */
    displayName: string;
    monogram: string;
  };
  bride: Person;
  groom: Person;
  /** Primary wedding moment, ISO string with offset. Drives the date display. */
  weddingDate: string;
  /** What the countdown ticks towards, ISO string with offset. */
  countdownDate: string;
  /** IANA timezone of the wedding */
  timeZone: string;
  /** UTC offset of the wedding location e.g. +05:30 */
  utcOffset: string;
  hero: {
    blessing: string; // Devanagari
    blessingEn: string;
    imageWide: ImageAsset;
    imageTall: ImageAsset;
    city: string;
    ogImage: string;
  };
  events: WeddingEvent[];
  gallery: (ImageAsset & { id: string; caption?: string })[];
  venue: Venue;
  music: MusicConfig;
  theme: ThemeId;
}
