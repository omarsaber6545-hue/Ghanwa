export interface LyricLine {
  text: string;
  isChorus?: boolean;
}

export interface Song {
  id: string;
  title: string;
  englishTitle?: string;
  artist: string;
  coverImage?: string;
  youtubeUrl?: string;
  spotifyUrl?: string;
  chorusLine?: string | string[];
  lyrics: Array<string | LyricLine>;
}

import { songsPart1 } from './chunks/part1';
import { songsPart2 } from './chunks/part2';
import { songsPart3 } from './chunks/part3';
import { songsPart4 } from './chunks/part4';
import { songsPart5 } from './chunks/part5';
import { songsPart6 } from './chunks/part6';
import { songsPart7 } from './chunks/part7';
import { songsPart8 } from './chunks/part8';
import { songsPart9 } from './chunks/part9';

export const songs: Song[] = [
  ...songsPart1,
  ...songsPart2,
  ...songsPart3,
  ...songsPart4,
  ...songsPart5,
  ...songsPart6,
  ...songsPart7,
  ...songsPart8,
  ...songsPart9,
];
