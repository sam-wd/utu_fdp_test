export interface BirthdayProfile {
  name: string;
  age: number;
  birthDate: string; // YYYY-MM-DD
  themeMood: 'rose-gold' | 'champagne-glam' | 'lavender-dream' | 'emerald-chic';
  quote: string;
  partyVenue: string;
  partyDate: string;
  partyTime: string;
  dressCode: string;
  spotifyPlaylistUrl?: string;
}

export interface WishListItem {
  id: string;
  title: string;
  category: 'Experience' | 'Beauty & Style' | 'Books & Tech' | 'Travel & Home';
  link?: string;
  reservedBy?: string;
}

export interface VisionGoal {
  id: string;
  title: string;
  category: 'Travel' | 'Career' | 'Self-Care' | 'Relationships' | 'Fun';
  completed: boolean;
}

export interface GuestWish {
  id: string;
  author: string;
  relationship: string;
  message: string;
  sticker: string;
  timestamp: string;
  aiReply?: string;
  likes: number;
}

export interface PolaroidPhoto {
  id: string;
  url: string;
  caption: string;
  date: string;
  rotation: number; // degrees for cute tilt
}

export interface FortuneBox {
  id: number;
  title: string;
  content: string;
  unlocked: boolean;
  icon: string;
}
