import type { ImageAsset, Invitation } from '../types';

/**
 * Helper for local image assets. Every asset has a full-size file and a 640px
 * variant (`-sm`) so the browser can pick an appropriate size via srcset.
 */
const img = (
  name: string,
  width: number,
  height: number,
  alt: string,
  opts: { sm?: boolean } = {},
): ImageAsset => ({
  src: `/images/${name}.jpg`,
  srcSm: opts.sm === false ? undefined : `/images/${name}-sm.jpg`,
  alt,
  width,
  height,
});

const mapsSearch = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const hotel = 'Swarnam Hotel';
const hotelAddress = 'Near Milroc Woods, opposite the Indian Oil petrol pump, Corlim, Goa 403110';
const hotelQuery = 'Swarnam Hotel, Corlim, Goa';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THE INVITATION
 *  Everything a guest sees comes from this object. To create a new invitation,
 *  duplicate this file (or fetch the same shape from an API / CMS) and the
 *  engine renders it in the Royal Heritage theme.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const invitation: Invitation = {
  couple: {
    displayName: 'Yash & Kavita',
    monogram: 'Y & K',
  },

  bride: {
    name: 'Kavita',
    fullName: 'Kavita Gupta',
    role: 'The Bride',
    father: 'Mr. Kamlesh Gupta',
    mother: 'Mrs. Shail Gupta',
    grandfather: 'Late Mr. Paltu Gupta',
    grandmother: 'Late Mrs. Sitali Gupta',
    photo: img('bride', 864, 1152, 'Portrait of Kavita Gupta in a red and gold bridal lehenga'),
  },
  groom: {
    name: 'Yash',
    fullName: 'Yash Agrawal',
    role: 'The Groom',
    father: 'Mr. Deepak Agrawal',
    mother: 'Mrs. Renu Agrawal',
    grandfather: 'Late Mr. Govind Sharan Agrawal',
    grandmother: 'Late Mrs. Shankuntla Devi Agrawal',
    photo: img('groom', 864, 1152, 'Portrait of Yash Agrawal in an ivory and gold sherwani'),
  },

  weddingDate: '2027-02-03T19:00:00+05:30',
  countdownDate: '2027-02-03T19:00:00+05:30',
  timeZone: 'Asia/Kolkata',
  utcOffset: '+05:30',

  hero: {
    // Keep this, and the muhurat phrase रात्रिबेला, in the Devanagari `text=` subset in index.html.
    blessing: 'श्री गणेशाय नमः',
    blessingEn: 'With the blessings of Lord Ganesha',
    imageWide: img('hero-wide', 1280, 720, 'Yash and Kavita walking hand in hand at golden hour'),
    imageTall: img('hero-tall', 720, 1280, 'Yash and Kavita standing together at sunset', { sm: false }),
    city: 'Goa',
    ogImage: '/images/og-image.jpg',
  },

  events: [
    {
      id: 'lagun',
      name: 'Lagun',
      date: '2027-02-02',
      startTime: '11:00',
      dressCode: 'Traditional morning wear',
      dressPalette: ['#F6E7CF', '#E4C27A', '#9DB88A', '#F4EAD3'],
      image: img('gallery-7', 1152, 864, 'A wedding procession under a canopy of flowers'),
    },
    {
      id: 'haldi',
      name: 'Haldi',
      date: '2027-02-02',
      startTime: '17:00',
      dressCode: 'Yellow, ivory or white — something you don’t mind staining',
      dressPalette: ['#F2C230', '#F7E08A', '#FFFFFF', '#F6EBD0'],
      image: img('event-haldi', 1152, 864, 'Family members applying turmeric during the haldi ceremony as petals fall'),
    },
    {
      id: 'sangeet',
      name: 'Sangeet',
      date: '2027-02-02',
      startTime: '19:00',
      dressCode: 'Festive evening wear, comfortable enough to dance',
      dressPalette: ['#8E1F4A', '#C79A2B', '#1F5F5B', '#2B2342'],
      image: img('event-sangeet', 1152, 864, 'Guests dancing under magenta stage lights as golden confetti falls'),
    },
    {
      id: 'barat',
      name: 'Barat',
      date: '2027-02-03',
      startTime: '17:00',
      dressCode: 'Traditional wedding attire',
      dressPalette: ['#6E1A2B', '#B8893B', '#F4EAD3', '#7E5920'],
      image: img('gallery-6', 864, 1152, 'The groom on a decorated white horse as fireworks light the dusk sky'),
    },
    {
      id: 'welcome',
      name: 'Welcome',
      date: '2027-02-03',
      startTime: '19:00',
      dressCode: 'Festive evening wear',
      dressPalette: ['#E8D5A8', '#F8F3E7', '#B79A63', '#4A0F1C'],
      image: img('event-reception', 1152, 864, 'An evening celebration with candlelight and white floral arrangements'),
    },
    {
      id: 'jaymala',
      name: 'Jaymala',
      date: '2027-02-03',
      startTime: '20:30',
      dressCode: 'Traditional wedding attire',
      dressPalette: ['#9E2B3A', '#E4C27A', '#F6E7CF', '#1F5F5B'],
      image: img('gallery-8', 1024, 1024, 'Joined hands with bangles, a ring and henna against golden light'),
    },
    {
      id: 'muhurat',
      name: 'Muhurat',
      date: '2027-02-03',
      startTime: '23:30',
      dressCode: 'Traditional wedding attire — silks and jewel tones',
      dressPalette: ['#6E1A2B', '#B8893B', '#0F5C4A', '#F4EAD3'],
      image: img('event-wedding', 1152, 864, 'The sacred wedding fire with marigold garlands and brass kalash'),
    },
  ],

  gallery: [
    { id: 'g-palace', ...img('gallery-3', 1280, 720, 'A palace glowing at dusk, reflected in a pool dotted with diyas and petals'), caption: 'Where it all begins' },
    { id: 'g-forehead', ...img('gallery-2', 864, 1152, 'The couple, foreheads touching, in a garden of white flowers at golden hour'), caption: 'Quiet, golden moments' },
    { id: 'g-jewels', ...img('gallery-1', 864, 1152, 'Bridal jewellery and a red dupatta laid on ivory silk with rose petals'), caption: 'Heirlooms & new beginnings' },
    { id: 'g-chadar', ...img('gallery-7', 1152, 864, 'The bride walking beneath a canopy of flowers held by her sisters'), caption: 'Phoolon ki chadar' },
    { id: 'g-hands', ...img('gallery-8', 1024, 1024, 'Joined hands with bangles, a ring and henna against golden bokeh'), caption: 'Hand in hand' },
    { id: 'g-baraat', ...img('gallery-6', 864, 1152, 'The groom on a decorated white horse as fireworks light the dusk sky'), caption: 'The baraat' },
    { id: 'g-father', ...img('gallery-5', 1152, 864, 'A father kissing his daughter’s forehead before the wedding'), caption: 'A father’s blessing' },
    { id: 'g-card', ...img('gallery-4', 1024, 1024, 'An embossed ivory invitation card with a gold wax seal and a ring on silk ribbon'), caption: 'Save the date' },
    { id: 'g-mandap', ...img('story-4', 1152, 864, 'The couple before a flower mandap lit by chandeliers'), caption: 'Under the mandap' },
  ],

  venue: {
    name: hotel,
    address: hotelAddress,
    city: 'Corlim, Goa',
    mapsUrl: mapsSearch(hotelQuery),
    mapsQuery: hotelQuery,
  },

  music: {
    // Original evening raga written for this invitation: tanpura and a slow bansuri.
    // Replace the file to use another recording. Leave `src` empty for the built-in score.
    src: '/audio/evening-raga.m4a',
    title: 'Evening raga',
    volume: 0.42,
  },

  theme: 'royal',
};
