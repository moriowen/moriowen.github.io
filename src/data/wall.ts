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
  { title: 'The trolley problem: are ya winning, son?', files: ['memes/trolley-problem-are-ya-winning-son'] },
  { title: 'Travis Scott — UTOPIA', files: ['music/travis-scott-utopia-album-cover-2023'] },
  { title: 'Hunter × Hunter', files: ['screen/hunter-x-hunter-gon-and-killua-dodgeball-art'] },
  { title: 'Attack on Titan — Erwin: “Advance!”', files: ['screen/attack-on-titan-erwin-advance'] },
  { title: 'Attack on Titan — Erwin on a pile of fallen soldiers', files: ['screen/attack-on-titan-erwin-on-pile-of-soldiers'] },
  { title: 'Rick and Morty — falling through a portal', files: ['screen/rick-and-morty-falling-through-portal'] },
  { title: 'J. Cole — Love Yourz', files: ['music/j-cole-love-yourz-rooftop'] },
  { title: 'How I Met Your Mother — Whatever you do in this life, it’s not legendary unless your friends are there to see it', files: ['screen/himym-gang-nothing-is-legendary-unless-your-friends-see-it'] },
  { title: 'Fight Club — It’s only after we’ve lost everything that we’re free to do anything', files: ['screen/fight-club-only-after-weve-lost-everything'] },
  { title: 'Fight Club — We work jobs that we hate, to buy things we don’t need, to impress people we don’t like', files: ['screen/fight-club-we-work-jobs-we-hate'] },
  { title: 'Doraemon — Nobita and his grandmother', files: ['screen/doraemon-nobita-and-grandmother'] },
  { title: 'Kung Fu Panda — There is no secret ingredient. To make something special, you just have to believe it’s special', files: ['screen/kung-fu-panda-there-is-no-secret-ingredient'] },
  { title: 'The most we want is what the most we can’t have', files: ['screen/the-most-we-want-is-what-we-cant-have'] },
  { title: 'The Office — I wish there was a way to know you’re in the good old days before you’ve actually left them', files: ['screen/the-office-andy-good-old-days'] },
  { title: 'I wonder if the sad I’d be without you would be less than the sad I get from being with you', files: ['screen/i-wonder-if-the-sad-id-be-without-you'] },
  { title: 'Dinner by the newspaper wall', files: ['screen/dinner-by-the-newspaper-wall-still'] },
  { title: 'Jeffrey Pang — My Life Long Dream To Own A Porsche 911', files: ['screen/jeffrey-pang-porsche-911-youtube-card-with-title'] },
  { title: '200 million eggs. No effort is wasted.', files: ['screen/200-million-eggs-no-effort-is-wasted'] },
  { title: 'René Magritte — The Son of Man', files: ['art/magritte-the-son-of-man-1964'] },
  { title: 'Hand reaching a hand of fire', files: ['art/human-hand-reaching-hand-of-fire-painting'] },
  { title: 'Mujhe woh ishara hi nahi mila', files: ['memes/shinchan-mujhe-woh-ishara-hi-nahi-mila'] },
  { title: "It's the season of giving, so I'm giving up", files: ['memes/sonic-season-of-giving-so-im-giving-up'] },
  { title: 'How long does it take for a Happy Meal to kick in?', files: ['memes/how-long-does-it-take-for-a-happy-meal-to-kick-in'] },
  { title: 'Wake up superstar, capitalism demands your sacrifice', files: ['memes/cat-wake-up-superstar-capitalism-demands-your-sacrifice'] },
  { title: 'Was what we had real or cake', files: ['memes/was-what-we-had-real-or-cake'] },
  { title: 'Let it ride', files: ['memes/roy-let-it-ride'] },
  { title: 'Let it rip', files: ['art/let-it-rip-art'] },
  { title: 'Mark Leidner — Having “Having a Coke with You” with You', files: ['poems/mark-leidner-having-having-a-coke-with-you-with-you'] },
  { title: 'excuses', files: ['poems/excuses-poem'] },
  { title: 'Memento mori', files: ['philosophy/memento-mori-skeleton-and-human-hand'] },
  { title: 'Macro patience, micro speed', files: ['philosophy/gary-vaynerchuk-macro-patience-micro-speed'] },
  { title: 'Jordan Peterson', files: ['philosophy/jordan-peterson-lecture-arms-wide'] },
];
