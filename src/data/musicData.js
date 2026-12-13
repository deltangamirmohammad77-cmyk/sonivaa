const demoAudio = [
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
];

export const artists = [
  {
    id: "a1",
    name: "Billie Eilish",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/BillieEilishO2140725-50.jpg",
    genre: "Alternative Pop",
    highlight: "Two-time Album of the Year Grammy winner",
    bio: "Whisper-close vocals over moody, minimalist production, written and produced with her brother FINNEAS.",
  },
  {
    id: "a2",
    name: "Taylor Swift",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Taylor_Swift_(8612218335).jpg",
    genre: "Pop",
    highlight: "Record-breaking Eras Tour",
    bio: "One of the biggest songwriters of her generation, moving from country roots to arena-scale pop.",
  },
  {
    id: "a3",
    name: "Cardi B",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Cardi_B_December_2018.jpg",
    genre: "Hip-Hop",
    highlight: "Grammy Award for Best Rap Album",
    bio: "Bronx rapper known for blunt, high-energy bars and some of the biggest hip-hop singles of the last decade.",
  },
  {
    id: "a4",
    name: "Adele",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Adele_in_Munich_Germany_3_August_2024.jpg",
    genre: "Soul / Pop",
    highlight: "Multiple Grammy & Academy Award winner",
    bio: "Powerhouse ballads built around heartbreak, piano, and one of pop\u2019s most distinctive voices.",
  },
  {
    id: "a5",
    name: "Dua Lipa",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Dua_Lipa-69827.jpg",
    genre: "Pop",
    highlight: "Grammy Award for Best New Artist",
    bio: "Disco-tinged dance-pop with a cool, confident delivery — built for both headphones and the club.",
  },
  {
    id: "a6",
    name: "The Weeknd",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/The_Weeknd_(253662129).jpeg",
    genre: "R&B",
    highlight: "One of the best-selling artists of all time",
    bio: "Dark, synth-heavy R&B that helped define the sound of pop radio through the 2020s.",
  },
  {
    id: "a7",
    name: "Ariana Grande",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Ariana_Grande.jpg",
    genre: "Pop",
    highlight: "Multi-platinum, Grammy-winning vocalist",
    bio: "Four-octave range and tight, R&B-influenced pop production, from Nickelodeon star to global headliner.",
  },
  {
    id: "a8",
    name: "Bad Bunny",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Bad_Bunny_2025.jpg",
    genre: "Reggaeton / Latin Trap",
    highlight: "Global reggaeton and Latin trap icon",
    bio: "Puerto Rican superstar who took reggaeton and Latin trap to the top of the world\u2019s charts.",
  },
];

export const tracks = [
  {
    id: "t1",
    title: "bad guy",
    artistId: "a1",
    artist: "Billie Eilish",
    duration: "3:14",
    audio: demoAudio[0],
  },
  {
    id: "t3",
    title: "Anti-Hero",
    artistId: "a2",
    artist: "Taylor Swift",
    duration: "3:20",
    audio: demoAudio[2],
  },
  {
    id: "t2",
    title: "Happier Than Ever",
    artistId: "a1",
    artist: "Billie Eilish",
    duration: "4:58",
    audio: demoAudio[1],
  },
  {
    id: "t4",
    title: "Cruel Summer",
    artistId: "a2",
    artist: "Taylor Swift",
    duration: "2:58",
    audio: demoAudio[3],
  },
  {
    id: "t5",
    title: "Bodak Yellow",
    artistId: "a3",
    artist: "Cardi B",
    duration: "3:44",
    audio: demoAudio[4],
  },
  {
    id: "t6",
    title: "Up",
    artistId: "a3",
    artist: "Cardi B",
    duration: "2:26",
    audio: demoAudio[5],
  },
  {
    id: "t7",
    title: "Someone Like You",
    artistId: "a4",
    artist: "Adele",
    duration: "4:45",
    audio: demoAudio[6],
  },
  {
    id: "t8",
    title: "Easy On Me",
    artistId: "a4",
    artist: "Adele",
    duration: "3:44",
    audio: demoAudio[7],
  },
  {
    id: "t9",
    title: "Levitating",
    artistId: "a5",
    artist: "Dua Lipa",
    duration: "3:23",
    audio: demoAudio[0],
  },
  {
    id: "t10",
    title: "Don't Start Now",
    artistId: "a5",
    artist: "Dua Lipa",
    duration: "3:03",
    audio: demoAudio[1],
  },
  {
    id: "t11",
    title: "Blinding Lights",
    artistId: "a6",
    artist: "The Weeknd",
    duration: "3:20",
    audio: demoAudio[2],
  },
  {
    id: "t12",
    title: "Starboy",
    artistId: "a6",
    artist: "The Weeknd",
    duration: "3:50",
    audio: demoAudio[3],
  },
  {
    id: "t13",
    title: "7 rings",
    artistId: "a7",
    artist: "Ariana Grande",
    duration: "2:58",
    audio: demoAudio[4],
  },
  {
    id: "t14",
    title: "thank u, next",
    artistId: "a7",
    artist: "Ariana Grande",
    duration: "3:27",
    audio: demoAudio[5],
  },
  {
    id: "t15",
    title: "Tití Me Preguntó",
    artistId: "a8",
    artist: "Bad Bunny",
    duration: "4:03",
    audio: demoAudio[6],
  },
  {
    id: "t16",
    title: "Me Porto Bonito",
    artistId: "a8",
    artist: "Bad Bunny",
    duration: "2:58",
    audio: demoAudio[7],
  },
];

export const podcasts = [
  {
    id: "p1",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=900&q=85",
    title: "Signal Path",
    host: "Talia Fox",
    episodes: 128,
    description:
      "Weekly conversations with producers about how their favorite tracks were made.",
    audio: demoAudio[0],
  },
  {
    id: "p2",
    image:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=900&q=85",
    title: "Late Mix Radio",
    host: "Owen Park",
    episodes: 76,
    description:
      "A rotating late-night mix show covering house, techno, and everything between.",
    audio: demoAudio[2],
  },
  {
    id: "p3",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=900&q=85",
    title: "The Deep Crate",
    host: "Nadia Reyes",
    episodes: 210,
    description:
      "Digging through overlooked records and reissues, one crate at a time.",
    audio: demoAudio[4],
  },
  {
    id: "p4",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=900&q=85",
    title: "Studio Notes",
    host: "Ben Ashford",
    episodes: 54,
    description:
      "Short episodes on mixing, mastering, and the gear decisions behind them.",
    audio: demoAudio[6],
  },
  {
    id: "p5",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=900&q=85",
    title: "Frequency Report",
    host: "Maya Lindqvist",
    episodes: 98,
    description:
      "A monthly roundup of the tracks and artists worth paying attention to.",
    audio: demoAudio[1],
  },
  {
    id: "p6",
    image:
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=900&q=85",
    title: "Analog Hours",
    host: "Theo Marsh",
    episodes: 33,
    description:
      "Long-form interviews recorded live from a tape-only home studio.",
    audio: demoAudio[3],
  },
];

export const genres = [
  {
    id: "g1",
    name: "Pop",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=85",
    color: "linear-gradient(135deg,#ff2ea6,#3d1a63)",
  },
  {
    id: "g2",
    name: "Hip-Hop",
    image:
      "https://images.unsplash.com/photo-1571609860899-c05d3a3d5f7d?w=900&q=85",
    color: "linear-gradient(135deg,#2be8ff,#1a2d63)",
  },
  {
    id: "g3",
    name: "R&B",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900&q=85",
    color: "linear-gradient(135deg,#9b5cff,#1a1163)",
  },
  {
    id: "g4",
    name: "Alternative Pop",
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=900&q=85",
    color: "linear-gradient(135deg,#ff6fb5,#4a1a63)",
  },
  {
    id: "g5",
    name: "Soul / Pop",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=900&q=85",
    color: "linear-gradient(135deg,#ffb020,#63341a)",
  },
  {
    id: "g6",
    name: "Reggaeton",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=85",
    color: "linear-gradient(135deg,#2be8ff,#5c1aff)",
  },
  {
    id: "g7",
    name: "Latin Trap",
    image:
      "https://images.unsplash.com/photo-1521337581100-8ca9a73a5f79?w=900&q=85",
    color: "linear-gradient(135deg,#ff2ea6,#631a2f)",
  },
  {
    id: "g8",
    name: "Dance Pop",
    image:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=900&q=85",
    color: "linear-gradient(135deg,#9b5cff,#631a55)",
  },
];

export function spotifySearchUrl(artist, title) {
  return `https://open.spotify.com/search/${encodeURIComponent(artist + " " + title)}`;
}
