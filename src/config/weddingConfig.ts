export type WeddingFunctionId =
  | 'mehndi'
  | 'carnival'
  | 'bollywood-night'
  | 'mandap-muhrat'
  | 'wedding';

export interface VenueLocation {
  id: 'seasons-hotel' | 'rajking-party-lawns';
  numberLabel: string;
  name: string;
  area: string;
  fullAddress: string;
  functionsLabel: string;
  datesLabel: string;
  mapsUrl: string;
  embedUrl: string;
  theme: 'parchment' | 'burgundy';
}

export interface CelebrationItem {
  id: WeddingFunctionId;
  day: 1 | 2 | 3;
  numberLabel: string;
  title: string;
  subtitle: string;
  date: string;
  shortDate: string;
  time: string;
  subTimings?: { label: string; time: string }[];
  venue: string;
  venueSub: string;
  mapsUrl: string;
  attireSummary: string;
  theme: 'parchment' | 'burgundy';
  align: 'left' | 'right';
}

export interface DressCodeSlide {
  id: WeddingFunctionId;
  numberLabel: string;
  shortTabLabel: string;
  eventLabel: string;
  dayLabel: string;
  tagline: string;
  mensWardrobe: string;
  mensNote: string;
  ladiesWardrobe: string;
  ladiesNote: string;
  swatches: { hex: string; name: string }[];
}

export interface StoryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tiltDeg: number;
}

export const WEDDING_CONFIG = {
  couple: {
    bride: 'Palak',
    groom: 'Nimeet',
    groomShort: 'Nimeet',
    slug: 'palak-nimeet',
    monogram: 'PN',
    combined: 'Palak & Nimeet',
  },

  branding: {
    name: 'Mangal Pixel',
    url: 'https://mangalpixel.ai.studio/',
  },

  assets: {
    shreeGanesha: '/src/assets/images/shree_ganesha_golden_1797661439187.jpg',
    peonyEnvelope: '/src/assets/images/royal_burgundy_peony_envelope_1797660717985.jpg',
    mandapHero: '/src/assets/images/royal_mandap_hero_1797660720061.jpg',
    themeMusicMp3Src: '/assets/aistudio/theme_wedding.mp3',
    themeMusicSrc: '/assets/aistudio/theme_c6a87cc0.m4a',
    heroCouplePhoto: '/assets/aistudio/unnamed_d97594ef.jpg',
    ogCoupleImage: '/assets/aistudio/IMG_5218_5921051e.JPEG',
    butterflyMedallions: [
      {
        id: 'butterfly-1',
        src: '/assets/aistudio/butterfly_photo_1.jpg',
        alt: 'Palak and Nimeet walking hand in hand smiling in turquoise saree and ivory kurta',
        objectPosition: '50% 20%',
      },
      {
        id: 'butterfly-2',
        src: '/assets/aistudio/butterfly_photo_2.jpg',
        alt: 'Palak and Nimeet holding hands before a golden ornate mandap',
        objectPosition: '50% 18%',
      },
      {
        id: 'butterfly-3',
        src: '/assets/aistudio/butterfly_photo_3.jpg',
        alt: 'Nimeet gently kissing Palak on the forehead in navy and gold traditional attire',
        objectPosition: '52% 24%',
      },
      {
        id: 'butterfly-4',
        src: '/assets/aistudio/butterfly_photo_4.jpg',
        alt: 'Nimeet playfully holding Palak’s pastel mint dupatta in warm afternoon sunlight',
        objectPosition: '50% 60%',
      },
    ],
    groomPortrait: '/src/assets/images/portrait_groom_aarav_1797660722066.jpg',
    bridePortrait: '/src/assets/images/portrait_bride_falguni_1797660723430.jpg',
    storyMoment1: '/src/assets/images/story_moment_couple_1_1797660722815.jpg',
    storyMoment2: '/src/assets/images/story_moment_couple_2_1797660722293.jpg',
  },

  ganeshaStuti: {
    audioSrc:
      '/assets/aistudio/1849219553220259-1849219553347800-1849219556091045_4daa8c1f.mp3',
    headingDevanagari: '॥ श्री गणेशाय नमः ॥',
    openButtonLabel: 'OPEN INVITATION',
    lines: [
      {
        id: 'line-1',
        words: [
          { text: 'वक्रतुण्ड', startSec: 0.7, endSec: 2.3 },
          { text: 'महाकाय', startSec: 2.3, endSec: 4.1 },
        ],
      },
      {
        id: 'line-2',
        words: [
          { text: 'सूर्यकोटि', startSec: 4.1, endSec: 6.0 },
          { text: 'समप्रभ', startSec: 6.0, endSec: 8.1 },
        ],
      },
      {
        id: 'line-3',
        words: [
          { text: 'निर्विघ्नं', startSec: 8.2, endSec: 10.0 },
          { text: 'कुरु', startSec: 10.0, endSec: 10.8 },
          { text: 'मे', startSec: 10.8, endSec: 11.4 },
          { text: 'देव', startSec: 11.4, endSec: 12.7 },
        ],
      },
      {
        id: 'line-4',
        words: [
          { text: 'सर्वकार्येषु', startSec: 12.7, endSec: 14.8 },
          { text: 'सर्वदा', startSec: 14.8, endSec: 18.5 },
        ],
      },
    ],
  },

  invocations: {
    line1: '॥ श्री मेमाई माताजी नमः ॥',
    line2: '॥ श्री महावीराय नमः ॥',
  },

  dates: {
    displayLong: '27, 28 & 29 January 2027',
    displayShort: '27 – 29 JAN 2027',
    displayOrdinal: '27TH, 28TH & 29TH JANUARY 2027',
    daysOfWeek: 'WED · THU · FRI',
    weddingDateDisplay: '29 JAN 2027',
    weddingDayOfWeek: 'FRIDAY',
    weddingVenueShort: 'Rajking Party Lawns, Rajkot',
    weddingIsoStart: '2027-01-29T09:30:00+05:30',
    isoStart: '2027-01-27T17:00:00+05:30',
    isoEnd: '2027-01-29T23:30:00+05:30',
    // Fallback countdown if device clock is beyond January 2027
    fallbackCountdownSeconds: 41 * 86400 + 11 * 3600 + 18 * 60 + 10,
  },

  venue: {
    name: 'Seasons Hotel & Rajking Party Lawns',
    shortLocation: 'Seasons Hotel & Rajking Party Lawns, Rajkot',
    fullLocation: 'Rajkot, Gujarat',
    subLocation: 'Rajkot, Gujarat',
    mapsUrl: 'https://maps.app.goo.gl/yVLUojUNfwiULD7h7?g_st=iw',
    venues: [
      {
        id: 'seasons-hotel',
        numberLabel: '01',
        name: 'Seasons Hotel',
        area: 'Kalawad Road, Rajkot',
        fullAddress:
          'Avadh Road, Kalawad Road, opp. Drive-in-Cinema, Rajkot, Gujarat 360005',
        functionsLabel: 'MEHNDI · CARNIVAL · GALAXY NIGHT',
        datesLabel: '27 & 28 January 2027',
        mapsUrl: 'https://maps.app.goo.gl/yVLUojUNfwiULD7h7?g_st=iw',
        embedUrl:
          'https://maps.google.com/maps?q=Seasons+Hotel,+Avadh+Road,+Kalawad+Road,+opp.+Drive-in-Cinema,+Rajkot,+Gujarat+360005&t=&z=15&ie=UTF8&iwloc=&output=embed',
        theme: 'parchment',
      },
      {
        id: 'rajking-party-lawns',
        numberLabel: '02',
        name: 'Rajking Party Lawns',
        area: '150ft. Ring Road, Rajkot',
        fullAddress:
          'New 150ft. Ring Road, nr. Patidar Chowk, opp. Tilala Petrol Pump, Rajkot, Gujarat 360005',
        functionsLabel: 'MANDAP MUHRAT · WEDDING',
        datesLabel: '29 January 2027',
        mapsUrl: 'https://maps.app.goo.gl/krzP58xTEVAEJLRc9?g_st=iw',
        embedUrl:
          'https://maps.google.com/maps?q=Rajking+Party+Lawns,+New,+150ft.+Ring+Road,+nr.+Patidar+Chowk,+opp.+Tilala+Petrol+Pump,+Rajkot,+Gujarat+360005&t=&z=15&ie=UTF8&iwloc=&output=embed',
        theme: 'burgundy',
      },
    ] as VenueLocation[],
  },

  blessings: {
    eldersLine1: 'Prafulaben Vasantrai Kamdar',
    eldersLine2: '& Dimpleben Manishbhai Varia',
    inviteLine: 'cordially invite you to the wedding of',
    brideCard: {
      initial: 'P',
      label: 'THE BRIDE',
      name: 'Palak',
      relation: 'beloved daughter of',
      parentsLine1: 'Nishaben Nileshbhai Kamdar',
      parentsLine2: '',
    },
    groomCard: {
      initial: 'N',
      label: 'THE GROOM',
      name: 'Nimeet',
      grandparentsRelation: '',
      grandparentsLine1: '',
      grandparentsLine2: '',
      grandparentsLine3: '',
      parentsRelation: 'beloved son of',
      parentsLine1: 'Dimpleben Manishbhai Varia',
      parentsLine2: '',
    },
  },

  coupleIntro: {
    groom: {
      label: 'THE GROOM',
      name: 'Nimeet',
      bio: 'An architect by profession and a traveller at heart, finds joy in photography and long drives. With his easy laugh, curious mind and gentle nature, he has a way of making everyone around him feel at home.',
    },
    bride: {
      label: 'THE BRIDE',
      name: 'Palak',
      bio: 'A doctor by profession and a dancer at heart, finds joy in Kathak and painting with watercolours. Warm, thoughtful and always smiling, she brings calm and colour to every room she walks into.',
    },
  },

  celebrations: [
    {
      id: 'mehndi',
      day: 1,
      numberLabel: '01',
      title: 'MEHNDI',
      subtitle: 'Henna, Lush Greens & Folk Melodies',
      date: 'Wednesday, 27 January 2027',
      shortDate: 'Wed, 27 Jan',
      time: '5:00 PM',
      venue: 'Seasons Hotel',
      venueSub: 'Kalawad Road, Rajkot',
      mapsUrl: 'https://maps.app.goo.gl/yVLUojUNfwiULD7h7?g_st=iw',
      attireSummary: 'All Green Color',
      theme: 'parchment',
      align: 'left',
    },
    {
      id: 'carnival',
      day: 2,
      numberLabel: '02',
      title: 'CARNIVAL',
      subtitle: 'Haldi Hues & Colourful Royal Carnival',
      date: 'Thursday, 28 January 2027',
      shortDate: 'Thu, 28 Jan',
      time: '9:00 AM',
      venue: 'Seasons Hotel',
      venueSub: 'Kalawad Road, Rajkot',
      mapsUrl: 'https://maps.app.goo.gl/yVLUojUNfwiULD7h7?g_st=iw',
      attireSummary: 'Pastel Color Kurta · Pastel Indo Western',
      theme: 'parchment',
      align: 'right',
    },
    {
      id: 'bollywood-night',
      day: 2,
      numberLabel: '03',
      title: 'GALAXY NIGHT',
      subtitle: 'Starlit Glamour & Midnight Grooves',
      date: 'Thursday, 28 January 2027',
      shortDate: 'Thu, 28 Jan',
      time: '6:30 PM',
      venue: 'Seasons Hotel',
      venueSub: 'Kalawad Road, Rajkot',
      mapsUrl: 'https://maps.app.goo.gl/yVLUojUNfwiULD7h7?g_st=iw',
      attireSummary: 'Black Tuxedo · Black Indo Western',
      theme: 'burgundy',
      align: 'left',
    },
    {
      id: 'mandap-muhrat',
      day: 3,
      numberLabel: '04',
      title: 'MANDAP MUHRAT',
      subtitle: 'Sacred Morning Blessings',
      date: 'Friday, 29 January 2027',
      shortDate: 'Fri, 29 Jan',
      time: '8:30 AM',
      venue: 'Rajking Party Lawns',
      venueSub: '150ft. Ring Road, Rajkot',
      mapsUrl: 'https://maps.app.goo.gl/krzP58xTEVAEJLRc9?g_st=iw',
      attireSummary: 'Koti, Kurta · Kanjivaram Saree',
      theme: 'parchment',
      align: 'right',
    },
    {
      id: 'wedding',
      day: 3,
      numberLabel: '05',
      title: 'WEDDING',
      subtitle: 'Baraat, Sacred Vows',
      date: 'Friday, 29 January 2027',
      shortDate: 'Fri, 29 Jan',
      time: '6:00 PM',
      subTimings: [
        { label: 'Baraat Agman', time: '29 Jan · 6:00 PM' },
        { label: 'Hastmelap', time: '29 Jan · 9:45 PM' },
      ],
      venue: 'Rajking Party Lawns',
      venueSub: '150ft. Ring Road, Rajkot',
      mapsUrl: 'https://maps.app.goo.gl/krzP58xTEVAEJLRc9?g_st=iw',
      attireSummary: 'Jodhpuri · Heritage Saree',
      theme: 'burgundy',
      align: 'left',
    },
  ] as CelebrationItem[],

  dressCode: [
    {
      id: 'mehndi',
      numberLabel: '01',
      shortTabLabel: 'MEHNDI',
      eventLabel: 'MEHNDI',
      dayLabel: 'DAY 01 · WEDNESDAY, 27 JAN',
      tagline: 'Henna, music & afternoon joy',
      mensWardrobe: 'All Green Color',
      mensNote: 'Emerald, sage or olive silk kurta',
      ladiesWardrobe: 'All Green Color',
      ladiesNote: 'Lush green lehenga, saree or anarkali',
      swatches: [
        { hex: '#144D32', name: 'Emerald' },
        { hex: '#2D6F4B', name: 'Mehendi' },
        { hex: '#63946E', name: 'Sage' },
        { hex: '#A4C39D', name: 'Pistachio' },
      ],
    },
    {
      id: 'carnival',
      numberLabel: '02',
      shortTabLabel: 'CARNIVAL',
      eventLabel: 'CARNIVAL',
      dayLabel: 'DAY 02 · THURSDAY, 28 JAN',
      tagline: 'Playful vibes & festive flair',
      mensWardrobe: 'Pastel Color Kurta',
      mensNote: 'Mint, ivory or blush embroidered pastel kurta',
      ladiesWardrobe: 'Pastel Indo Western',
      ladiesNote: 'Airy pastel cape set or draped co-ord',
      swatches: [
        { hex: '#AED4C5', name: 'Mint' },
        { hex: '#F5E7D2', name: 'Ivory' },
        { hex: '#F2C1BE', name: 'Blush' },
        { hex: '#D6C8E2', name: 'Lilac' },
      ],
    },
    {
      id: 'bollywood-night',
      numberLabel: '03',
      shortTabLabel: 'GALAXY',
      eventLabel: 'GALAXY NIGHT',
      dayLabel: 'DAY 02 · THURSDAY, 28 JAN',
      tagline: 'Dance the night beneath the stars',
      mensWardrobe: 'Black Tuxedo',
      mensNote: 'Classic black tux with crisp shirt & bow tie',
      ladiesWardrobe: 'Indo Western',
      ladiesNote: 'Shimmering black draped gown or cape set',
      swatches: [
        { hex: '#121216', name: 'Jet Black' },
        { hex: '#292930', name: 'Obsidian' },
        { hex: '#D6AF64', name: 'Gold Glint' },
        { hex: '#EDE6DB', name: 'Ivory' },
      ],
    },
    {
      id: 'mandap-muhrat',
      numberLabel: '04',
      shortTabLabel: 'MUHRAT',
      eventLabel: 'MANDAP MUHRAT',
      dayLabel: 'DAY 03 · FRIDAY, 29 JAN',
      tagline: 'Sacred rituals & timeless tradition',
      mensWardrobe: 'Koti, Kurta',
      mensNote: 'Ivory or champagne silk kurta & woven koti',
      ladiesWardrobe: 'Kanjivaram Saree',
      ladiesNote: 'Pure silk Kanjivaram with rich gold zari',
      swatches: [
        { hex: '#F4E7CF', name: 'Ivory Silk' },
        { hex: '#CFA251', name: 'Gold Zari' },
        { hex: '#9D1845', name: 'Rani Pink' },
        { hex: '#6A102B', name: 'Sindoor' },
      ],
    },
    {
      id: 'wedding',
      numberLabel: '05',
      shortTabLabel: 'WEDDING',
      eventLabel: 'WEDDING',
      dayLabel: 'DAY 03 · FRIDAY, 29 JAN',
      tagline: 'Royal grace for the grand union',
      mensWardrobe: 'Jodhpuri',
      mensNote: 'Royal midnight navy Jodhpuri bandhgala',
      ladiesWardrobe: 'Saree',
      ladiesNote: 'Heritage wine or royal silk zari saree',
      swatches: [
        { hex: '#1A2A4F', name: 'Royal Navy' },
        { hex: '#5D0E23', name: 'Wine' },
        { hex: '#D6AF64', name: 'Antique Gold' },
        { hex: '#F5ECE0', name: 'Champagne' },
      ],
    },
  ] as DressCodeSlide[],

  storyMoments: [
    {
      id: 'moment-1',
      src: '/src/assets/images/story_moment_couple_1_1797660722815.jpg',
      alt: 'Nimeet gently fastening Palak’s antique gold earring by a heritage window',
      caption: 'A twirl, a smile, and forever ahead',
      tiltDeg: -1.5,
    },
    {
      id: 'moment-2',
      src: '/src/assets/images/portrait_groom_aarav_1797660722066.jpg',
      alt: 'Nimeet smiling behind his vintage film camera in sunlit garden',
      caption: 'Our favourite kind of ordinary',
      tiltDeg: 1.8,
    },
    {
      id: 'moment-3',
      src: '/src/assets/images/portrait_bride_falguni_1797660723430.jpg',
      alt: 'Palak adorned with jasmine gajra in the palace courtyard',
      caption: 'Home is wherever we stand together',
      tiltDeg: -1.2,
    },
    {
      id: 'moment-4',
      src: '/src/assets/images/story_moment_couple_2_1797660722293.jpg',
      alt: 'Palak and Nimeet walking hand in hand toward the sunlit courtyard',
      caption: 'Every journey is better side by side',
      tiltDeg: 1.4,
    },
  ] as StoryPhoto[],

  warmWishes: {
    complimentsFrom: 'Nishaben Nileshbhai Kamdar Namrataben Piyushbhai Kamdar',
    familyName: 'Kamdar & Varia Families',
    awaitingToWelcome: 'Kamdar Family',
    closingLine: "We can't wait to celebrate with you.",
  },
};
