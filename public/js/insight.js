// The personal reading on the result, and the seven-day plan. Built only from what the person tapped.
import { LIKE_BY_ID } from './questions.js';

const PACE = { rush: 'Fast-moving', steady: 'Steady', night: 'Late-night', slow: 'Easygoing' };
const KIND = { people: ['🗣️', 'People Person'], alone: ['🎧', 'Thinker'], out: ['🛵', 'Explorer'] };

// Their best subject, and how it can lift the weakest one.
const STRENGTH = {
  health: ['Udambula energy irukku. Adha idhukku use pannunga.', 'You have energy. Put some of it here.'],
  money: ['Kaasa plan panra maadhiri, idhayum plan pannunga.', 'Plan this the way you plan your money.'],
  work: ['Velaila kaatura discipline-a inga kaatunga.', 'Bring your discipline from work to this.'],
  family: ['Veetla oruthara dhinam ungala kekka sollunga.', 'Ask someone at home to check on you daily.'],
  friends: ['Oru friend-a idhukku partner aakkunga.', 'Make one friend your partner in this.'],
  love: ['Unga manasukku nerukkamaanavanga kitta idha sollunga.', 'Tell the person closest to you about this.'],
  fun: ['Unga hobby-oda idhayum serthu pannunga.', 'Join this with your hobby.'],
  mind: ['Manasu amaidhiyaa irukku. Porumaiyaa oru step podhum.', 'Your mind is calm. One patient step is enough.'],
};
const BEST_TIME = {
  rush: ['Saapta udane, 10 nimisham mattum', 'Right after a meal, just 10 minutes'],
  steady: ['Dhinam ore nerathula', 'The same time every day'],
  night: ['Raathiri, phone-a edukkaradhukku munnaadi', 'At night, before you pick up the phone'],
  slow: ['Kaalaila, mudhal velaiyaa', 'In the morning, before anything else'],
};
const CHECK_IN = {
  people: ['Oru friend kitta eppadi pogudhu-nu sollunga', 'Tell a friend how it is going'],
  alone: ['Eppadi pogudhu-nu oru vari ezhudhunga', 'Write one line about how it is going'],
  out: ['Veliya oru walk poi, eppadi pogudhu-nu yosinga', 'Take a walk and think about how it is going'],
};

/** Returns null for cards made before these taps existed. */
export function readingFor(about, marks, focus) {
  if (!PACE[about?.day] || !KIND[about.recharge]) return null;
  const top = Math.max(...Object.values(marks));
  const best = Object.keys(marks).filter((id) => marks[id] === top);
  // Their own worry first, if it is one of the best; otherwise the first in wheel order.
  const strong = top >= 6 && top > marks[focus] ? (best.includes(about.load) ? about.load : best[0]) : null;
  const [icon, kind] = KIND[about.recharge];
  return { icon, type: `${PACE[about.day]} ${kind}`, strong, strongLine: strong && STRENGTH[strong], time: BEST_TIME[about.day] };
}

/** What comes after today's first step. */
export function weekFor(about) {
  if (!CHECK_IN[about?.recharge]) return null;
  const like = LIKE_BY_ID[about.likes?.[0]];
  return {
    day3: CHECK_IN[about.recharge],
    day7: like
      ? [`Parisu: ${like.word[0]}-ku oru mani neram ${like.icon}`, `Your reward: one hour for ${like.word[1]} ${like.icon}`]
      : ['Parisu: ungalukku pudichadhukku oru mani neram 🎁', 'Your reward: one hour for anything you like 🎁'],
  };
}
