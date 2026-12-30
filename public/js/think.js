// The thinking part. It forms a hunch about the person, says it out loud as a guess, and lets them
// confirm or reject it. What they say, and every mark so far, decides the next subject and its question.
// Everything runs on the phone from these rules: nothing is sent to an AI. Every text is [Tanglish, English].
import { fits, questionFor, reasonsFor } from './engine.js';

const LOW = 4;
const HIGH = 8;

// ───────────── Hunches from the first taps ─────────────
// when: must all be true. plus: each one that is true makes the hunch stronger.
// ask: the question to use in a subject once they say the guess is right. hint: reasons to list first.
// Questions are always worded so that a high mark is good.
export const HUNCHES = [
  {
    id: 'carer', when: { day: ['rush'], bond: ['married', 'parent'] }, plus: { stage: ['home', 'job'], place: ['with'] },
    guess: ['Ellaaraiyum neenga paathukkureenga. Ungala "saaptiyaa?"-nu kekka aal kammi.', 'You look after everyone. Few people stop to ask if you have eaten.'],
    ask: {
      love: ['Ungalaiyum yaaraavadhu paathukkuraangala?', 'Does someone take care of you too?'],
      fun: ['Ungalukkunu oru mani neram kidaikkudhaa?', 'Do you get even one hour just for you?'],
    },
    hint: ['l-self', 'p-time', 'h-time', 'c-rest'],
  },
  {
    id: 'unseen', when: { stage: ['home'] }, plus: { bond: ['married', 'parent'], day: ['rush', 'steady'] },
    guess: ['Veetla ellaam olungaa nadakkudhu. Adhu ungalaala-nu yaarum solradhu illa.', 'Everything at home runs smoothly. Nobody says it is because of you.'],
    ask: {
      family: ['Veetla unga pechukku madhippu irukkaa?', 'Does your word count at home?'],
      love: ['Unga uzhaippa yaaraavadhu paaraattuvaangala?', 'Does anyone appreciate what you do?'],
    },
    hint: ['w-thanks', 'f-understand', 'l-self'],
  },
  {
    id: 'behind', when: { stage: ['search', 'student'], load: ['work', 'money', 'mind'] }, plus: { stage: ['search'], bond: ['single'], recharge: ['alone'] },
    guess: ['Friends munneradha paakkumbodhu, "naan mattum pinnaadiyaa?"-nu thonum.', 'When you see friends move ahead, you wonder, “am I the only one behind?”'],
    ask: {
      friends: ['Friends jeyichaa, manasaara sandhoshamaa?', 'When friends win, can you feel truly happy?'],
      mind: ['Unga speed-la poradhu ungalukku okay-aa?', 'Are you at peace with your own pace?'],
    },
    hint: ['c-compare', 'w-which', 'w-next'],
  },
  {
    id: 'owner', when: { stage: ['biz'] }, plus: { day: ['rush', 'night'], load: ['work', 'money'] },
    guess: ['Velai neram mudinjaalum, unga mandaila business oditte irukkum.', 'Even after hours, the business keeps running in your head.'],
    ask: {
      work: ['Neenga illaamalum business oru naal odumaa?', 'Would the business run one day without you?'],
      family: ['Veetla irukkumbodhu, manasum veetla irukkaa?', 'When you are home, is your mind home too?'],
    },
    hint: ['w-load', 'w-alone', 'c-rest'],
  },
  {
    id: 'far', when: { place: ['away'] }, plus: { stage: ['student', 'job'], load: ['family', 'mind'], bond: ['single', 'parent'] },
    guess: ['Veetla kettaa "naan nallaa irukken"-nu solluveenga. Ella naalum adhu unmai illa.', 'When home calls, you say “I’m fine”. It is not true every day.'],
    ask: {
      family: ['Unga unmaiyaana nilamai veetla theriyumaa?', 'Does home know how you really are?'],
      health: ['Veetu saapaadu illaama olungaa saapdureengalaa?', 'Without home food, do you still eat properly?'],
    },
    hint: ['f-far', 'n-new', 'h-food'],
  },
  {
    id: 'nightme', when: { day: ['night'] }, plus: { stage: ['job', 'student', 'home'], recharge: ['alone'], place: ['with'] },
    guess: ['Pagal mathavangalukku. Raathiri dhaan ungalukkunu kidaikkura neram.', 'The day belongs to others. Night is the only time that feels like yours.'],
    ask: {
      health: ['Late-aa thoonginaalum, fresh-aa ezhureengalaa?', 'After a late night, do you still wake up fresh?'],
      fun: ['Pagalla ungalukkunu konjam neram irukkaa?', 'Do you get some time for yourself by day?'],
    },
    hint: ['h-sleep', 'p-phone', 'c-think'],
  },
  {
    id: 'sunday', when: { stage: ['job'], load: ['work', 'money', 'mind', 'health'] }, plus: { day: ['rush', 'steady'], load: ['work'] },
    guess: ['Sunday saayandhiram aanaale, Monday nenappu vandhudum.', 'By Sunday evening, Monday is already on your mind.'],
    ask: {
      work: ['Unga uzhaippukku mariyaadhai kidaikkudhaa?', 'Does your effort get the respect it deserves?'],
      mind: ['Velai mudinja apram, adha marakka mudiyudhaa?', 'After work, can you really switch off?'],
    },
    hint: ['w-stuck', 'w-boss', 'w-load'],
  },
  {
    id: 'drift', when: { day: ['slow'] }, plus: { stage: ['student', 'search', 'home'], recharge: ['alone'] },
    guess: ['Neram irukku. Aanaa thoongumbodhu, "innaikku enna panninen?"-nu thonum.', 'You have time. But at bedtime you ask, “what did I even do today?”'],
    ask: {
      mind: ['Naal mudiyumbodhu thirupthiyaa irukkaa?', 'Do your days end with satisfaction?'],
      fun: ['Phone illaama ungala busy-aa vekka mudiyudhaa?', 'Can you keep yourself busy without your phone?'],
    },
    hint: ['p-phone', 'w-focus', 'p-what'],
  },
  {
    id: 'quiet', when: { recharge: ['alone'] }, plus: { bond: ['single', 'na'], load: ['friends', 'love', 'mind'] },
    guess: ['Koottathula sirippeenga. Aanaa unmaiyaana ungala therinjavanga romba kammi.', 'You laugh along in a crowd. But very few people know the real you.'],
    ask: {
      friends: ['Unmaiyaana ungala therinja friend irukkaa?', 'Is there a friend who knows the real you?'],
      love: ['Neenga neengalaave irukka oruthar irukkaa?', 'Is there someone you can be yourself with?'],
    },
    hint: ['n-trust', 'c-alone', 'f-understand'],
  },
  {
    id: 'giver', when: { recharge: ['people'] }, plus: { load: ['friends', 'family', 'love'], place: ['with'] },
    guess: ['Yaarukku prachanai-naalum mudhalla poveenga. Unga prachanaiya mattum solla maatteenga.', 'You are first to help anyone. Your own problems, you keep to yourself.'],
    ask: {
      friends: ['Unga kashtatha solla oru friend irukkaa?', 'Is there a friend you can lean on?'],
      mind: ['Manasula irukkuradha veliya solreengalaa?', 'Do you let out what is on your mind?'],
    },
    hint: ['c-alone', 'l-self', 'n-trust'],
  },
  {
    id: 'rider', when: { recharge: ['out'] }, plus: { likes: ['travel', 'sports', 'content'], day: ['rush', 'slow'] },
    guess: ['Tension aanaa pesa maatteenga. Konjam veliya poyittu vandhaa dhaan sari aagum.', 'When you are tense, you don’t talk. You need to step out first.'],
    ask: {
      mind: ['Veliya pogaamalum manasu amaidhiyaagumaa?', 'Can your mind settle without going out?'],
      love: ['Tension-la avangavanga kitta pesa mudiyudhaa?', 'When tense, can you talk to those close to you?'],
    },
    hint: ['l-talk', 'c-alone', 'p-time'],
  },
];

// ───────────── Hunches from the first four marks ─────────────
// when: taps that must fit. low / high: these subjects must have such a mark. A subject not marked yet never matches.
export const MARK_HUNCHES = [
  { id: 'bodylater', when: { stage: ['job', 'biz'] }, low: 'health', high: 'work', guess: ['Velai-na mudhal aal. Udambu-na mattum "naalaikku paathukkalaam".', 'At work you are the first one in. For your body, it is always “tomorrow”.'], hint: ['h-time'] },
  { id: 'homelater', when: { stage: ['job', 'biz'] }, low: 'family', high: 'work', guess: ['Velaila ungala nambalaam. Veetla mattum "apram pesalaam"-nu poyidudhu.', 'Work can count on you. At home, it keeps becoming “let’s talk later”.'], hint: ['f-phone', 'f-kids'] },
  { id: 'monday', low: 'health', guess: ['"Monday-la irundhu start panren". Appadi niraya Monday poyirukkum.', '“I will start on Monday.” Many Mondays have gone by like that.'], hint: ['h-time'] },
  { id: 'balance', low: 'money', guess: ['Kaasu pathi sirichutte pesuveenga. Balance paakka mattum thayakkam.', 'You joke about money. But you put off checking your balance.'], hint: ['m-where'] },
  { id: 'whatnext', when: { stage: ['student'] }, low: 'work', guess: ['Padikkiradhu kooda paravaala. "Idhukku apram enna?"-ngura kelvi dhaan baaram.', 'Studying is not the heavy part. The question is, “what comes after this?”'], hint: ['w-next', 'w-wrong'] },
  { id: 'howlong', when: { stage: ['search'] }, low: 'work', guess: ['"No"-nu sonnaa kooda paravaala. Badhile varaadhadhu dhaan kashtam.', 'You could take a “no”. Not getting any reply is what hurts.'], hint: ['w-reply'] },
  { id: 'isthisit', low: 'work', guess: ['Kashtam velai illa. "Idhu dhaan en life-aa?"-ngura kelvi dhaan.', 'The hard part is not the work. It is the question, “is this it for me?”'], hint: ['w-stuck', 'w-own'] },
  { id: 'unsaid', low: 'family', guess: ['Veetla solla oru vishayam irukku. Eppadi aarambikkuradhu-nu dhaan theriyala.', 'There is something you want to say at home. You just don’t know how to begin.'], hint: ['f-understand'] },
  { id: 'contacts', low: 'friends', guess: ['Phone-la number niraya. Manasu vittu pesa mattum romba kammi.', 'Your phone is full of numbers. Very few are for a real talk.'], hint: ['n-trust', 'n-busy'] },
  { id: 'heard', low: 'love', guess: ['Periya aasai edhuvum illa. Ungala purinjukka oruthar podhum.', 'You are not asking for much. Just one person who understands you.'], hint: ['l-talk', 'l-self', 'l-lonely'] },
  { id: 'guilt', low: 'fun', guess: ['Free time kidaichaalum, "vera velai irukke"-nu oru guilt varum.', 'Even when you get free time, a voice says you should be doing something.'], hint: ['p-guilt'] },
  { id: 'imfine', low: 'mind', guess: ['"Naan okay"-nu solli pazhagiteenga. Ungalukku konjam rest venum.', 'You are used to saying “I’m okay”. You could use some rest.'], hint: ['c-rest'] },
  { id: 'proud', all: 7, guess: ['Unga life-a paathu "semma"-nu solluvaanga. Pinnaadi irukkura uzhaippu ungalukku dhaan theriyum.', 'People say your life looks great. Only you know the work behind it.'] },
  { id: 'comfy', guess: ['Edhuvum mosam illa. Adhanaala dhaan edhaiyum maatha thonala.', 'Nothing is really bad. That is exactly why nothing changes.'] },
];
const GUESS_BY_ID = Object.fromEntries([...HUNCHES, ...MARK_HUNCHES].map((h) => [h.id, h]));

// ───────────── Questions that come from an earlier mark ─────────────
// from: the subject whose mark leads here. when: taps that must also fit.
export const FOLLOW_UPS = {
  health: [
    { from: 'work', is: 'high', when: { stage: ['student'] }, q: ['Padippukku kudukkura akkarai udambukkum undaa?', 'Does your body get the care your studies get?'] },
    { from: 'work', is: 'high', when: { stage: ['job', 'biz', 'home'] }, q: ['Velaikku kudukkura akkarai udambukkum undaa?', 'Does your body get the care your work gets?'] },
    { from: 'mind', is: 'low', q: ['Raathiri nallaa thoonga mudiyudhaa?', 'Are you able to sleep well at night?'] },
  ],
  money: [
    { from: 'work', is: 'low', when: { stage: ['job'] }, q: ['Velaiya vittaa, konja naal samaalikka mudiyumaa?', 'If you left your job, could you manage a while?'] },
    { from: 'family', is: 'low', q: ['Kaasu vishayam veetla open-aa pesa mudiyudhaa?', 'Can you talk openly about money at home?'] },
  ],
  work: [
    { from: 'money', is: 'low', when: { stage: ['job'] }, q: ['Unga uzhaippukku yetha sambalam varudhaa?', 'Does your pay match your effort?'] },
    { from: 'money', is: 'low', when: { stage: ['biz'] }, q: ['Unga uzhaippukku yetha laabam varudhaa?', 'Does your profit match your effort?'] },
    { from: 'health', is: 'low', when: { stage: ['job', 'biz', 'home'] }, q: ['Udambu mudiyaadhappo rest edukka mudiyudhaa?', 'Can you take a break when you are unwell?'] },
  ],
  family: [
    { from: 'work', is: 'high', when: { stage: ['job', 'biz'] }, q: ['Velaikku kudukkura neram veetukkum undaa?', 'Does home get the time your work gets?'] },
    { from: 'money', is: 'low', q: ['Kaasu tension-layum veetla sirippu irukkaa?', 'Even with money stress, is there laughter at home?'] },
  ],
  friends: [
    { from: 'family', is: 'low', q: ['Veetla solla mudiyaadhadha solla friend irukkaa?', 'Is there a friend for what you can’t say at home?'] },
    { from: 'work', is: 'high', when: { stage: ['student'] }, q: ['Padippu thaandi friends-kum neram irukkaa?', 'Beyond studies, is there time for friends?'] },
    { from: 'work', is: 'high', when: { stage: ['job', 'biz', 'home'] }, q: ['Velai busy-layum friends-a paakkureengalaa?', 'Busy at work, do you still meet your friends?'] },
  ],
  love: [
    { from: 'friends', is: 'low', q: ['Unga pakkam nikka oruthar irukkaa?', 'Is there someone who stands by you?'] },
    { from: 'work', is: 'high', when: { bond: ['love', 'married'], stage: ['job', 'biz'] }, q: ['Velai mudinja apram avangalukku neram irukkaa?', 'After work, is there time left for them?'] },
  ],
  fun: [
    { from: 'money', is: 'low', q: ['Kaasu selavu illaama enjoy panna mudiyudhaa?', 'Can you enjoy yourself without spending?'] },
    { from: 'work', is: 'low', when: { likes: 'any' }, q: ['Kashtamaana naal-la {like} kai kudukkudhaa?', 'On a hard day, does {like} lift you up?'] },
  ],
  mind: [
    { from: 'money', is: 'low', q: ['Kaasu kavalai irundhaalum manasu amaidhiyaa?', 'Even with money worries, is your mind calm?'] },
    { from: 'work', is: 'low', when: { stage: ['student'] }, q: ['Padippu yosanai illaama thoonga mudiyudhaa?', 'Can you sleep without studies on your mind?'] },
    { from: 'work', is: 'low', q: ['Velai yosanai illaama thoonga mudiyudhaa?', 'Can you sleep without work on your mind?'] },
    { from: 'love', is: 'low', q: ['Ungala neengale anbaa paathukkureengalaa?', 'Are you kind to yourself?'] },
    { from: 'health', is: 'low', q: ['Udambu tired-aanaalum manasu thembaa irukkaa?', 'Your body is tired. Is your mind still strong?'] },
  ],
};

// The line above a question that came from the thinking, so they can see why it is asked.
export const WHY_ASKED = {
  mark: [
    ['{s}-ku {m} potteenga. Adhaan idha kekkuren.', 'You gave {s} {m}. That is why I am asking this.'],
    ['{s}-ku {m}-nu paathadhum, idhu dhaan thonuchu.', 'When I saw {m} for {s}, I thought of this.'],
    ['{s}-ku {m}. Adhukkum idhukkum oru link irukku.', '{s} got {m}. That is linked to this one.'],
  ],
  hunch: [
    ['En guess correct-nu sonneenga. Appo idhayum sollunga.', 'You said my guess was right. So tell me this too.'],
    ['Neenga appadi-na, idhuvum mukkiyam.', 'If that is you, this matters too.'],
  ],
};
export const whyLine = (why, step) => WHY_ASKED[why][step % WHY_ASKED[why].length];

// ───────────── How two subjects pull each other ─────────────
// PULLS[focus][other]: shown on the result when both are weak.
export const PULLS = {
  health: { mind: ['Udambu tired-aanaa manasum baaramaagum. Udamba paathukitta, manasum lesaagum.', 'A tired body makes a heavy mind. Care for one and the other gets lighter.'], work: ['Udambula thembu illana, naal fulla izhukkum. Mudhalla thembu, apram mathadhu.', 'Low energy makes the whole day drag. Energy first, then the rest.'], fun: ['Udambu tired-aanaa pudichadhukkum mood varaadhu. Rendum onnaa yerum.', 'When you are tired, even fun feels like effort. The two rise together.'] },
  money: { mind: ['Kaasu kavalai dhaan manasula odudhu pola. Kanakku thelivaanaa, manasum thelivaagum.', 'Money seems to be what your mind keeps running on. Clear sums, clearer mind.'], work: ['Idhu rendum onnaa keezha irukku. Oru pudhu skill rendaiyum thookkum.', 'These two are low together. One new skill can lift them both.'], family: ['Kaasu tension veetu pechulayum varum. Onnu kuranjaa, innonnum kuraiyum.', 'Money stress slips into talk at home. Ease one and you ease the other.'] },
  work: { mind: ['Indha yosanai manasa vida maattengudhu pola. Idha sari pannaa, thookamum varum.', 'This seems to stay on your mind all day. Fix it and rest gets easier.'], money: ['Idhu rendum onnukkonnu kattirukku. Inga oru step, kaasula rendu step.', 'These two are tied together. One step here can move your money too.'], health: ['Indha baaram udambulayum theriyudhu. Oru ellai potta, udambu nandri sollum.', 'This load shows in your body too. A limit on one helps the other.'] },
  family: { love: ['Veetlayum love-layum onnu dhaan kuraiyudhu: manasu vittu pesuradhu.', 'At home and in love, the same thing is missing: an open talk.'], mind: ['Veetla sollaadhadhu manasula baaramaa irukku. Oru pechu podhum, lesaagum.', 'What is unsaid at home weighs on your mind. One talk can lighten it.'], friends: ['Veedum friends-um dhooramaa irukku. Oru call-la irundhu rendum aarambikkum.', 'Home and friends both feel far. Both can start with one call.'] },
  friends: { mind: ['Manasu baarama irukka oru kaaranam: solla aal illa. Oru friend podhum.', 'Your mind may feel heavy because there is no one to tell. One friend is enough.'], love: ['Ungala purinjavanga pakkathula venum. Friendship-la irundhu aarambikkalaam.', 'You need people who get you. It can begin with a friendship.'], fun: ['Friends vandhaa fun-um varum. Rendum ore plan-la mudiyum.', 'When friends come back, so does the fun. One plan covers both.'] },
  love: { mind: ['Anbu kuraiyumbodhu manasu adhigamaa yosikkum. Mudhalla ungala neenga paathukonga.', 'When love runs low, the mind overthinks. Start by being kind to yourself.'], family: ['Rendu edathulayum neenga kekkuradhu onnu dhaan: ennai purinjukonga.', 'In both places you want the same thing: to be understood.'], friends: ['Thaniyaa thonudhu pola. Oru nalla friend irundhaa love-um lesaagum.', 'It may feel lonely. One good friend makes this lighter too.'] },
  fun: { mind: ['Ungalukkunu neram illaadhadhu dhaan manasula theriyudhu. Oru mani neram podhum.', 'Having no time of your own shows in your mind. One hour is enough to begin.'], health: ['Pudichadha pannaa udambukkum thembu varum. Rendaiyum onnaa pannunga.', 'Doing what you love gives the body energy too. Do both in one go.'], work: ['Naal kashtamaa ponaa, adhukku veliya oru sandhosham venum. Adhu dhaan idhu.', 'When the day is hard, you need a joy outside it. This is that.'] },
  mind: { health: ['Manasum udambum onnaa tired. Thookam sariyaanaa, rendum yerum.', 'Mind and body are tired together. Better sleep lifts both.'], money: ['Manasula odura neraya yosanai kaasu pathi dhaan pola. Ezhudhi paatha, baaram kuraiyum.', 'Much of what runs in your mind seems to be money. Writing it down eases it.'], work: ['Velai, padippu yosanai manasa vida maattengudhu. Naalukku oru mudivu neram venum.', 'Thoughts of work or studies won’t let go. Your day needs a closing time.'], friends: ['Ellaathaiyum thaniyaa thookkureenga. Oruthar kitta sonnaale paadhi kuraiyum.', 'You carry it all alone. Telling one person can halve it.'] },
};

// ───────────── Choosing ─────────────
const score = (h, about) => Object.keys(h.when).length * 2
  + Object.entries(h.plus).filter(([key, allowed]) => fits({ when: { [key]: allowed } }, about)).length;

/** The strongest hunch from the taps. Everyone gets one. */
export function firstGuess(about) {
  return HUNCHES.filter((h) => fits(h, about)).reduce((best, h) => (!best || score(h, about) > score(best, about) ? h : best), null);
}

/** The hunch from the marks so far: the lowest subject decides, and a clear contrast wins over a single low mark. */
export function secondGuess(marks, about) {
  const ids = Object.keys(marks);
  const least = Math.min(...Object.values(marks));
  const match = (h, id) => h.low === id && fits(h, about) && (!h.high || marks[h.high] >= HIGH);
  if (least <= LOW) {
    for (const id of ids.filter((x) => marks[x] === least)) {
      const hit = MARK_HUNCHES.find((h) => match(h, id));
      if (hit) return hit;
    }
  }
  return MARK_HUNCHES.find((h) => (h.all ? least >= h.all : !h.low));
}

export const guessText = (id) => GUESS_BY_ID[id]?.guess;

const agreed = (guesses) => Object.values(guesses || {}).filter((g) => g?.a === 'yes' && GUESS_BY_ID[g.id]).map((g) => GUESS_BY_ID[g.id]);

/** The guesses they said were right. */
export const confirmed = (guesses) => agreed(guesses).map((h) => h.guess);

const fitsFollowUp = (f, about, marks) => {
  const mark = marks[f.from];
  if (mark === undefined || (f.is === 'low' ? mark > LOW : mark < HIGH)) return false;
  const { likes, ...rest } = f.when || {};
  return fits({ when: rest }, about) && (!likes || (about.likes?.length > 0 && about.likes[0] !== 'none'));
};

/**
 * What to ask in a subject, knowing only the marks given before it.
 * Returns { q, why, from }: why is 'hunch', 'mark' or null for a question that comes from the taps alone.
 */
export function ask(id, { about, marks, guesses }, questions) {
  const hunch = agreed(guesses).find((h) => h.ask?.[id]);
  if (hunch) return { q: hunch.ask[id], why: 'hunch' };
  const follow = FOLLOW_UPS[id].find((f) => fitsFollowUp(f, about, marks));
  if (follow) return { q: follow.q, why: 'mark', from: follow.from };
  return { q: questionFor(id, about, questions), why: null };
}

/**
 * The order from this step on. Subjects already asked stay; next comes the one we have the most to ask about.
 * Manasu waits until the end, so its question can use everything else.
 */
export function reorder(order, step, state) {
  const done = order.slice(0, step);
  const left = order.slice(step);
  const weight = (id) => {
    if (id === 'mind') return -1;
    return { hunch: 2, mark: 1 }[ask(id, state, NO_QUESTIONS).why] || 0;
  };
  return [...done, ...left.map((id, i) => ({ id, i, w: weight(id) })).sort((a, b) => b.w - a.w || a.i - b.i).map((x) => x.id)];
}
const NO_QUESTIONS = Object.fromEntries(Object.keys(FOLLOW_UPS).map((id) => [id, [{ q: null }]]));

/** The marks given before a step. Later ones may exist when the person went back. */
export const marksBefore = (order, step, marks) => Object.fromEntries(order.slice(0, step).filter((id) => marks[id]).map((id) => [id, marks[id]]));

/** Reasons for the weakest subject, with the ones our confirmed guesses point to first. */
export function likelyReasons(id, about, guesses, reasons) {
  const hints = agreed(guesses).flatMap((h) => h.hint || []);
  const rank = (r) => (hints.includes(r.id) ? 0 : 1);
  const sorted = { [id]: [...reasons[id]].sort((a, b) => rank(a) - rank(b)) };
  return reasonsFor(id, about, sorted);
}

/** The other weak subject tied to the focus, and how. Null when nothing else is weak. */
export function pullFor(marks, focus) {
  if (marks[focus] > 6) return null;
  const others = Object.keys(PULLS[focus]).filter((id) => marks[id] <= 5).sort((a, b) => marks[a] - marks[b]);
  return others.length ? { id: others[0], line: PULLS[focus][others[0]] } : null;
}
