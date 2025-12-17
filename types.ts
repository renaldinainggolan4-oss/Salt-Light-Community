
export enum NavPage {
  HOME = 'HOME',
  BIBLE = 'BIBLE',
  COMMUNITY = 'COMMUNITY'
}

export interface BibleVerse {
  book: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface BibleBook {
  name: string;
  chapters: number;
}

export interface Activity {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  image: string;
}
