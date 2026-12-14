// The /wall/ page. Originals and the print log live in a local folder
// (~/Pictures/Room Personalization, see its collection.md). Its
// sync-to-website.sh writes web-size copies to src/assets/wall/<file>.jpg.
// `files` are those paths without extension. More than one file means the
// pick is still open; the page labels them as options.

export interface WallItem {
  title: string;
  files: string[];
}

export const wall: WallItem[] = [
  { title: "Muhammad Ali — What's my name?", files: ['sports/muhammad-ali-whats-my-name-over-liston-1965'] },
  { title: 'Dustin Poirier vs. Michael Chandler, UFC 281', files: ['sports/poirier-vs-chandler-ufc281-punch-exchange'] },
  { title: 'The horrors persist, but so do I', files: ['memes/the-horrors-persist-but-so-do-i-guinea-pig'] },
  { title: 'The trolley problem', files: ['philosophy/trolley-problem-diagram'] },
  { title: 'Travis Scott — UTOPIA', files: ['music/travis-scott-utopia-album-cover-2023'] },
  { title: 'Hunter × Hunter', files: ['screen/hunter-x-hunter-gon-and-killua-dodgeball-art'] },
  {
    title: 'Karm karo, fal ki chinta mat karo',
    files: [
      'philosophy/karm-karo-krishna-karma-sermon-to-arjun-kangra-c1800--option-1',
      'philosophy/karm-karo-krishna-arjuna-chariot-album-painting--option-2',
      'philosophy/karm-karo-gita-upadesh-kashmir-school--option-3',
    ],
  },
  { title: 'J. Cole — Love Yourz', files: ['music/j-cole-love-yourz-2014-forest-hills-drive-cover'] },
  { title: 'How I Met Your Mother — Whatever you do in this life, it’s not legendary unless your friends are there to see it', files: ['screen/himym-barney-nothing-is-legendary-unless-your-friends-see-it'] },
  { title: 'René Magritte — The Son of Man', files: ['art/magritte-the-son-of-man-1964'] },
  { title: 'Mujhe woh ishara hi nahi mila', files: ['memes/shinchan-mujhe-woh-ishara-hi-nahi-mila'] },
  { title: "It's the season of giving, so I'm giving up", files: ['memes/sonic-season-of-giving-so-im-giving-up'] },
  { title: 'How long does it take for a Happy Meal to kick in?', files: ['memes/how-long-does-it-take-for-a-happy-meal-to-kick-in'] },
  { title: 'Wake up superstar, capitalism demands your sacrifice', files: ['memes/cat-wake-up-superstar-capitalism-demands-your-sacrifice'] },
  { title: 'Was what we had real or cake', files: ['memes/was-what-we-had-real-or-cake'] },
  { title: 'Mark Leidner — Having “Having a Coke with You” with You', files: ['poems/mark-leidner-having-having-a-coke-with-you-with-you'] },
  { title: 'excuses', files: ['poems/excuses-poem'] },
  { title: 'Memento mori', files: ['philosophy/memento-mori-skeleton-and-human-hand'] },
];
