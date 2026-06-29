export type MockBook = {
  id: string;
  title: string;
  author: string;
  format: string;
  year: string;
  coverTone: "violet" | "rose" | "amber";
  summary: string;
  vibes: string[];
  stats: {
    pages: string;
    rating: string;
    saves: string;
  };
};

export type MockSong = {
  title: string;
  artist: string;
  reason: string;
  mood: string;
};

export type MockScreen = {
  title: string;
  format: string;
  reason: string;
};

export type MockReview = {
  name: string;
  rating: string;
  text: string;
};

export type MockQuote = {
  text: string;
  source: string;
};

export const books: MockBook[] = [
  {
    id: "starless-archive",
    title: "The Starless Archive",
    author: "Mira Vey",
    format: "Fantasy novel",
    year: "2024",
    coverTone: "violet",
    summary:
      "A moonlit library beneath a ruined city keeps every book that was never written.",
    vibes: ["haunted wonder", "found family", "ancient secrets"],
    stats: {
      pages: "462",
      rating: "4.8",
      saves: "18.2k",
    },
  },
  {
    id: "paper-moon-cafe",
    title: "Paper Moon Cafe",
    author: "Jae Min Han",
    format: "Manhwa",
    year: "2023",
    coverTone: "rose",
    summary:
      "A rain-soaked romance about memory, coffee, and a doorway that opens at midnight.",
    vibes: ["soft ache", "city rain", "slow burn"],
    stats: {
      pages: "91 ch.",
      rating: "4.6",
      saves: "11.4k",
    },
  },
  {
    id: "ember-index",
    title: "The Ember Index",
    author: "Sana Rook",
    format: "Light novel",
    year: "2022",
    coverTone: "amber",
    summary:
      "A tactical academy mystery where every spell is cataloged, traded, and stolen.",
    vibes: ["clever duels", "academic intrigue", "bright danger"],
    stats: {
      pages: "7 vols.",
      rating: "4.7",
      saves: "9.8k",
    },
  },
];

export const featuredBook = books[0];

export const vibeProfile = {
  title: "Candlelit wonder with teeth",
  score: "94%",
  description:
    "Best for readers who want an immersive mystery that feels intimate, eerie, and quietly grand.",
  tags: ["gothic library", "mythic grief", "secret maps", "warm danger"],
};

export const songs: MockSong[] = [
  {
    title: "Saturn",
    artist: "Sleeping at Last",
    reason: "Matches the cosmic ache and intimate scale of the archive.",
    mood: "celestial melancholy",
  },
  {
    title: "Youth",
    artist: "Daughter",
    reason: "Fits the book's fragile loyalty and haunted friendship thread.",
    mood: "soft devastation",
  },
  {
    title: "Run Boy Run",
    artist: "Woodkid",
    reason: "Works for the chase scenes through the buried city stacks.",
    mood: "urgent myth",
  },
];

export const screens: MockScreen[] = [
  {
    title: "The OA",
    format: "Series",
    reason: "Mystery-box spirituality and intimate emotional stakes.",
  },
  {
    title: "The Fall of the House of Usher",
    format: "Series",
    reason: "Gothic atmosphere, family secrets, and candle-dark rooms.",
  },
  {
    title: "Your Name",
    format: "Film",
    reason: "Fated connection, longing, and luminous supernatural logic.",
  },
];

export const reviews: MockReview[] = [
  {
    name: "Avery",
    rating: "5.0",
    text: "It reads like wandering through a museum after closing, except the exhibits remember you.",
  },
  {
    name: "Nikhil",
    rating: "4.5",
    text: "Slow in the best way. Every reveal feels like dust lifting off a secret.",
  },
];

export const quotes: MockQuote[] = [
  {
    text: "Some books are doors. Others are the rooms that wait behind them.",
    source: "Chapter 6",
  },
  {
    text: "The archive did not preserve history. It preserved hunger.",
    source: "Chapter 18",
  },
];

export const savedItems = [
  featuredBook,
  books[1],
  books[2],
];
