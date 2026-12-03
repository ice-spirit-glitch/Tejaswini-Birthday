export type GalleryCategory =
  | 'All'
  | 'Our favourite moments'
  | 'Little adventures'
  | 'Beautiful memories'
  | 'My favourite pictures of you'
  | 'Nick and Judy moments';

export interface MemoryPhoto {
  id: string;
  /**
   * Place your image inside `public/photos/your-photo.jpg`
   * and set imageUrl to `/photos/your-photo.jpg`.
   * Leave empty (`""`) to show a scrapbook placeholder
   * that also lets you upload photos live in the browser.
   */
  imageUrl: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  /** Optional custom scene art for Nick & Judy cards */
  illustrationScene?:
    | 'skyline-duo'
    | 'police-salute'
    | 'hug-open'
    | 'starry-night'
    | 'skyline-walk'
    | 'final-embrace';
  aspectRatio?: 'portrait' | 'square' | 'landscape';
}

export interface ChapterNav {
  id: string;
  number: string;
  label: string;
}

export const CHAPTERS: ChapterNav[] = [
  { id: 'chapter-1', number: '01', label: 'The Birthday Surprise' },
  { id: 'chapter-2', number: '02', label: 'Why You Are My Judy' },
  { id: 'chapter-3', number: '03', label: 'Soft Little Heart' },
  { id: 'chapter-4', number: '04', label: 'Things You Taught Me' },
  { id: 'chapter-5', number: '05', label: 'Things I Notice' },
  { id: 'chapter-6', number: '06', label: 'Our Memory Lane' },
  { id: 'chapter-7', number: '07', label: 'A Letter From Nick' },
  { id: 'chapter-8', number: '08', label: 'Gorgeous Interruption' },
  { id: 'chapter-9', number: '09', label: 'Part Of My Day' },
  { id: 'chapter-10', number: '10', label: 'Our Little Zootopia' },
  { id: 'chapter-11', number: '11', label: 'The Final Gift' },
];

export const BIRTHDAY_CONFIG = {
  siteTitle: 'A Little World Called Us',
  siteSubtitle: 'For My Judy, From Her Nick ❤️',
  birthdayGirlName: 'Tejaswini',
  herCharacter: 'Judy Hopps',
  myCharacter: 'Nick Wilde',

  /**
   * Optional: Set Tejaswini's next birthday in "YYYY-MM-DD" format, e.g. "2027-05-14".
   * Leave as `null` to show a pure birthday celebration greeting without any countdown.
   */
  birthdayDateISO: null as string | null,

  /**
   * Optional: Place a gentle instrumental MP3 in `public/audio/theme.mp3`
   * and set `musicFileUrl: '/audio/theme.mp3'`.
   * If the file is missing or null, the music toggle plays a gentle built-in Web Audio music-box lullaby.
   */
  musicFileUrl: './audio/theme.mp3',

  /**
   * Optional: If you supply your own licensed Judy & Nick artwork files in `public/art/`,
   * map them here to override the built-in illustrated character scenes.
   */
  characterArtworkOverrides: {
    skylineDuo: '',
    policeSalute: '',
    hugOpen: '',
    gujaratiLesson: '',
    skincareLesson: '',
    alarmLesson: '',
    clipboardLesson: '',
    starryNight: '',
    nickCharming: '',
    skylineWalk: '',
    finalEmbrace: '',
  },

  /**
   * 16 Personalised Compliments for Chapter 8
   */
  compliments: [
    'Outfit: 10/10. Girl wearing it: Beyond ratings.',
    'My favourite view in Zootopia.',
    'Nick has officially forgotten how to behave.',
    'That smile deserves its own police protection.',
    'How are you this effortlessly glamorous?',
    'My Judy is looking dangerously adorable today.',
    'Breaking news: Zootopia traffic stopped because Tejaswini smiled.',
    'Stethoscope or festive outfit — you own every single look.',
    'Honestly, how am I supposed to concentrate when you send pictures like that?',
    'Confidence level: Officer Judy. Charm level: Unfair.',
    'Even Nick Wilde runs out of witty lines looking at you.',
    'Note to self: Save every picture she sends. Forever.',
    'Effortlessly graceful, softly radiant, and completely unforgettable.',
    'You make dressing up look like an art form, baby.',
    'Officially petitioning to make your smile a national monument.',
    'Verdict from the Zootopia Aesthetic Department: 1000/10.',
  ],

  /**
   * 12 Replaceable Photo Slots for Chapter 6: Our Little Memory Lane
   */
  galleryPhotos: [
    {
      id: 'mem-1',
      imageUrl: 'public/photos/photo-01.jpeg',
      title: 'Favourite Moment #1',
      caption: 'Just me and my Gajreliii <3',
      category: 'Our favourite moments',
      aspectRatio: 'portrait',
    },
    {
      id: 'mem-2',
      imageUrl: 'public/photos/photo-04.jpeg',
      title: 'Bhavnagar Warmth',
      caption: 'One of those moments where you took care of me without even making a big deal out of it.',
      category: 'Beautiful memories',
      aspectRatio: 'square',
    },
    {
      id: 'mem-3',
      imageUrl: 'public/photos/photo-07.jpeg',
      title: 'My Favourite Picture of You',
      caption: 'That smile that makes my ordinary day feel instantly lighter.',
      category: 'My favourite pictures of you',
      aspectRatio: 'portrait',
    },
    {
      id: 'mem-4',
      imageUrl: 'public/photos/photo-11.png',
      title: 'Partners in Crime',
      caption: 'Even two different personalities can build a world that fits just right.',
      category: 'Nick and Judy moments',
      illustrationScene: 'skyline-duo',
      aspectRatio: 'landscape',
    },
    {
      id: 'mem-5',
      imageUrl: 'public/photos/photo-06.jpeg',
      title: 'A Little Adventure',
      caption: 'Another little chapter from our adventures.',
      category: 'Little adventures',
      aspectRatio: 'square',
    },
    {
      id: 'mem-6',
      imageUrl: 'public/photos/photo-05.jpeg',
      title: 'Outfit Picture Hall of Fame',
      caption: 'The kind of picture that turns your Nick into your loudest fan.',
      category: 'My favourite pictures of you',
      aspectRatio: 'portrait',
    },
    {
      id: 'mem-7',
      imageUrl: 'public/photos/photo-08.jpeg',
      title: 'Favourite Moment #2',
      caption: 'A quiet smile, a warm conversation, and a memory worth keeping.',
      category: 'Our favourite moments',
      aspectRatio: 'landscape',
    },
    {
      id: 'mem-8',
      imageUrl: 'public/photos/photo-03.jpeg',
      title: 'Under the City Lights',
      caption: 'Judy and Nick taking a breather after a long day in Zootopia.',
      category: 'Nick and Judy moments',
      illustrationScene: 'starry-night',
      aspectRatio: 'square',
    },
    {
      id: 'mem-9',
      imageUrl: 'public/photos/photo-02.jpeg',
      title: 'Somewhere Together',
      caption: 'moments!! and yeah I will call it an adventure because it was a first time we have spend this long time together',
      category: 'Little adventures',
      aspectRatio: 'portrait',
    },
    {
      id: 'mem-10',
      imageUrl: 'public/photos/photo-09.jpeg',
      title: 'Pure Grace',
      caption: 'Effortlessly yourself... my favourite version of you.',
      category: 'My favourite pictures of you',
      aspectRatio: 'square',
    },
    {
      id: 'mem-11',
      imageUrl: 'public/photos/photo-10.jpeg',
      title: 'A Memory I Cherish',
      caption: 'Some moments stay with you long after the day is over... Thank you for the clutch btw!!',
      category: 'Beautiful memories',
      aspectRatio: 'landscape',
    },
    {
      id: 'mem-12',
      imageUrl: 'public/photos/photo-14.jpeg',
      title: 'Had never thought a photo can sing as well',
      caption: 'Naina tere kajrare hai, naino pe hum dil haare hai... anjaane hi tere naino ne, waade kiye kai sare hai...',
      category: 'Nick and Judy moments',
      illustrationScene: 'skyline-walk',
      aspectRatio: 'portrait',
    },
  ] as MemoryPhoto[],
};
