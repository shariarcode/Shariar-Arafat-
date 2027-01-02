// Deutsch Learning course lessons — single source for the Course page.
// AUTO-UPDATE: the daily deutsch-page-lesson-video job appends each new
// scheduled lesson here (class no, title, topic, YouTube url, tag),
// builds, pushes to main, and verifies the live site. Keep one entry
// per class, in class order, no duplicates.
export interface CourseLesson {
  n: number;
  title: string;
  topic: string;
  url: string;
  tag: string;
}

export const COURSE_LESSONS: CourseLesson[] = [
  { n: 1, title: 'German Alphabet', topic: 'Alphabet A–Z, Ä Ö Ü ß ar special sound', url: 'https://youtu.be/JSHEsAGH7fU', tag: 'Start here' },
  { n: 2, title: 'Greetings', topic: 'Hallo, Guten Morgen, Danke, Tschüss', url: 'https://youtu.be/W0ERhdq6-MI', tag: 'Daily use' },
  { n: 3, title: 'Nijer Porichoy', topic: 'Ich heiße… nijer naam bola', url: 'https://youtu.be/ux5rE0DhKeo', tag: 'Intro' },
  { n: 4, title: 'Numbers 0–10', topic: 'null theke zehn porjonto counting', url: 'https://youtu.be/X8-wD4AT9S8', tag: 'Numbers' },
  { n: 5, title: 'Numbers 11–20', topic: 'elf theke zwanzig porjonto counting', url: 'https://youtu.be/kBYOBBjkWuE', tag: 'Numbers' },
  { n: 6, title: 'sein — ich bin / du bist', topic: 'ich bin, du bist, er/sie ist', url: 'https://youtu.be/hZ9V9h5xG20', tag: 'Grammar' },
  { n: 7, title: 'haben — ich habe / du hast', topic: 'ich habe, du hast, er/sie hat', url: 'https://youtu.be/HxA7EVCOJWU', tag: 'Grammar' },
  { n: 8, title: 'Family — mein Vater / meine Mutter', topic: 'die Familie, der Vater, die Mutter, mein/meine', url: 'https://youtu.be/VfOgzAsc0aw', tag: 'Family' },
  { n: 9, title: 'Weekdays — Montag bis Sonntag', topic: 'Montag, Dienstag, Mittwoch… am + din', url: 'https://youtu.be/_EdXJMivcfA', tag: 'Daily use' },
];
