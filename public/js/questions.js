// The personal part: who the person is, the question they get in each subject,
// what is holding them back, and the promise that fits that reason.
// Every text is a pair: [Tanglish, English].

// ───────────── Quick taps before the marks ─────────────
export const ABOUT = [
  {
    id: 'stage',
    q: ['Neenga ippo mukkiyamaa enna panreenga?', 'What do you mainly do these days?'],
    options: [
      { id: 'student', icon: '🎒', text: ['Padikkiren', 'I am studying'] },
      { id: 'job', icon: '💼', text: ['Velaikku poren', 'I have a job'] },
      { id: 'biz', icon: '🏪', text: ['Sondha business / freelance', 'My own business / freelance'] },
      { id: 'search', icon: '🔍', text: ['Velai thedren', 'I am looking for work'] },
      { id: 'home', icon: '🏡', text: ['Veeta paathukkuren', 'I take care of the home'] },
    ],
  },
  {
    id: 'bond',
    q: ['Unga relationship status enna?', 'What is your relationship status?'],
    options: [
      { id: 'single', icon: '🙋', text: ['Single', 'Single'] },
      { id: 'love', icon: '💞', text: ['Committed (love-la irukken)', 'In a relationship'] },
      { id: 'married', icon: '💍', text: ['Married', 'Married'] },
      { id: 'parent', icon: '👶', text: ['Parent (kuzhandhainga irukkaanga)', 'Parent (I have children)'] },
      { id: 'na', icon: '🤐', text: ['Solla virumbala', 'I would rather not say'] },
    ],
  },
  {
    id: 'place',
    q: ['Family-oda irukkeengalaa, thalli irukkeengalaa?', 'Do you live with your family or away from them?'],
    options: [
      { id: 'with', icon: '🏠', text: ['Family-oda irukken', 'With my family'] },
      { id: 'away', icon: '🧳', text: ['Family-a vittu thalli irukken', 'Away from my family'] },
    ],
  },
  {
    id: 'day',
    q: ['Unga oru naal eppadi irukkum?', 'What is a normal day like for you?'],
    options: [
      { id: 'rush', icon: '🏃', text: ['Romba busy, ore ottam', 'Very busy, always rushing'] },
      { id: 'steady', icon: '⚖️', text: ['Balanced-aa irukkum', 'Balanced'] },
      { id: 'night', icon: '🦉', text: ['Late night varaikkum muzhichiruppen', 'I stay up late at night'] },
      { id: 'slow', icon: '🛋️', text: ['Free-aa irukken, bore adikkudhu', 'Free, but bored'] },
    ],
  },
  {
    id: 'recharge',
    q: ['Stress-aa irundhaa, enna pannaa relax aaveenga?', 'When you are stressed, what relaxes you?'],
    options: [
      { id: 'people', icon: '🗣️', text: ['Pudichavanga kooda pesuradhu', 'Talking to people I like'] },
      { id: 'alone', icon: '🎧', text: ['Thaniyaa irukkuradhu', 'Being alone'] },
      { id: 'out', icon: '🛵', text: ['Veliya suththuradhu', 'Going out'] },
    ],
  },
  {
    id: 'likes', max: 3, // the options are LIKES
    q: ['Free time-la enna panna pudikkum?', 'What do you like to do in your free time?'],
  },
  {
    id: 'load', // the options are the eight subjects
    q: ['Ippo neenga edha pathi adhigamaa yosikkireenga?', 'Which of these do you think about the most now?'],
  },
];

// ───────────── Interests ─────────────
// word: the name inside a sentence. act: what they will do, first person.
// The Tanglish act ends in "-en" (I); it becomes "-om" (we) for promises with other people.
export const LIKES = [
  { id: 'music', icon: '🎵', text: ['Paattu', 'Music'], word: ['paattu', 'music'], act: ['paattu keppen', 'listen to music'], move: ['Dhinam 15 nimisham paattu kettutte nadappen', 'I will walk 15 minutes a day with my music on'] },
  { id: 'movies', icon: '🎬', text: ['Padam / series', 'Movies / series'], word: ['padam', 'movies'], act: ['oru nalla padam paappen', 'watch a good movie'] },
  { id: 'sports', icon: '🏏', text: ['Sports / gym', 'Sports / gym'], word: ['sports', 'sports'], act: ['vilaiyaaduven', 'play a game'], move: ['Vaaram rendu naal vilaiyaaduven', 'I will play a sport two days a week'] },
  { id: 'travel', icon: '🏍️', text: ['Travel', 'Travel'], word: ['travel', 'travel'], act: ['oru chinna trip poven', 'go on a small trip'], move: ['Vaaram oru pudhu edathula nadappen', 'I will walk somewhere new every week'] },
  { id: 'cooking', icon: '🍳', text: ['Samaiyal / food', 'Cooking / food'], word: ['samaiyal', 'cooking'], act: ['pudichadha samaippen', 'cook something nice'], move: ['Vaaram moonu naal healthy-aa samaippen', 'I will cook healthy food three days a week'] },
  { id: 'books', icon: '📖', text: ['Books', 'Books'], word: ['books', 'books'], act: ['oru book padippen', 'read a book'], move: ['Dhinam audiobook kettutte 15 nimisham nadappen', 'I will walk 15 minutes a day with an audiobook'] },
  { id: 'gaming', icon: '🎮', text: ['Gaming', 'Gaming'], word: ['gaming', 'gaming'], act: ['oru game aaduven', 'play a video game'] },
  { id: 'content', icon: '📸', text: ['Photo / video', 'Photos / videos'], word: ['photography', 'photography'], act: ['photos edukka poven', 'go out and take photos'], move: ['Vaaram moonu naal photo walk poven', 'I will go on a photo walk three days a week'] },
  { id: 'art', icon: '🎨', text: ['Drawing / craft', 'Drawing / craft'], word: ['drawing', 'drawing'], act: ['varaiven', 'draw something'] },
  { id: 'dance', icon: '💃', text: ['Dance', 'Dance'], word: ['dance', 'dance'], act: ['dance aaduven', 'dance'], move: ['Dhinam moonu paattukku dance aaduven', 'I will dance to three songs every day'] },
  { id: 'faith', icon: '🛕', text: ['Aanmeegam', 'Faith / prayer'], word: ['aanmeegam', 'prayer'], act: ['amaidhiyaa prayer pannuven', 'pray quietly'], earn: false },
  { id: 'tech', icon: '💻', text: ['Tech / AI', 'Tech / AI'], word: ['tech', 'tech'], act: ['pudhusaa oru tool try pannuven', 'try a new tool'] },
];
export const NO_LIKE = { id: 'none', icon: '🤷', text: ['Theriyala', 'Not sure'] };
export const LIKE_BY_ID = Object.fromEntries(LIKES.map((x) => [x.id, x]));

/** A promise for this subject built from something they enjoy, or null when it would not make sense. */
export function likePromise(subject, likeId, about = {}) {
  const like = LIKE_BY_ID[likeId];
  if (!like) return null;
  const [w, wEn] = like.word;
  const [act, actEn] = like.act;
  const we = act.replace(/en$/, 'om');
  const make = {
    health: () => like.move && { p: like.move, s: ['Innaikke 10 nimisham aarambinga.', 'Start with 10 minutes today.'] },
    money: () => like.earn !== false && { p: [`Vaaram oru mani neram ${w}-la sambadhikka vazhi theduven`, `I will spend an hour a week on ways to earn from ${wEn}`], s: ['Adhula sambadhikkura oruthara innaikku thedunga.', 'Find one person who earns from it today.'] },
    work: () => like.earn !== false && { p: [`Vaaram rendu mani neram ${w} skill-a valappen`, `I will build my ${wEn} skills two hours a week`], s: ['Oru free lesson innaikku paarunga.', 'Watch one free lesson today.'] },
    family: () => ({ p: [`Maasam oru naal family-oda ${we}`, `Once a month, my family and I will ${actEn}`], s: ['Endha naal-nu veetla innaikku kelunga.', 'Ask at home today which day works.'] }),
    friends: () => ({ p: [`Maasam oru naal friends-oda ${we}`, `Once a month, my friends and I will ${actEn}`], s: ['Oru friend-ku ippo message pannunga.', 'Message one friend now.'] }),
    love: () => (['love', 'married'].includes(about.bond)
      ? { p: [`Vaaram oru naal rendu perum serndhu ${we}`, `Once a week, we two will ${actEn} together`], s: ['Endha naal-nu avanga kitta innaikku kelunga.', 'Ask them today which day works.'] }
      : { p: [`Vaaram oru naal enakkaaga ${act}`, `Once a week, just for me, I will ${actEn}`], s: ['Andha naala calendar-la podunga.', 'Put that day in your calendar.'] }),
    fun: () => ({ p: [`Vaaram oru mani neram ${w}-ku mattum veppen`, `I will keep one hour a week just for ${wEn}`], s: ['Andha mani neratha calendar-la podunga.', 'Put that hour in your calendar.'] }),
    mind: () => ({ p: [`Manasu baarama irundhaa ${act}`, `When my mind feels heavy, I will ${actEn}`], s: ['Innaikku 15 nimisham try pannunga.', 'Try it for 15 minutes today.'] }),
  }[subject];
  return make?.() || null;
}

// ───────────── Questions ─────────────
// One short line each, answered with a mark from 1 to 10. So never ask a yes/no question here:
// the Tanglish says "evlo" or "eppadi", the English says "how". scaleFor picks what 1 and 10 mean. The first entry whose `when` matches is used; the last has no `when`.
// {like} = the first thing they said they enjoy.
export const scaleFor = ([ta]) => (/evlo neram/.test(ta) ? 'time' : /eppadi/.test(ta) ? 'how' : 'much');
export const QUESTIONS = {
  health: [
    { when: { day: ['rush'] }, q: ['Ivlo busy-la, unga udambu eppadi irukku?', 'With such busy days, how is your health?'] },
    { when: { day: ['night'] }, q: ['Late-aa thoongureenga. Udambu eppadi irukku?', 'You sleep late. How is your health?'] },
    { when: { bond: ['parent'] }, q: ['Kuzhandhaingaloda odi, unga udambu eppadi irukku?', 'Running after the kids, how is your health?'] },
    { when: { day: ['slow'] }, q: ['Dhinam evlo active-aa irukkeenga?', 'How active are you on most days?'] },
    { q: ['Unga udambu ippo eppadi irukku?', 'How is your health right now?'] },
  ],
  money: [
    { when: { stage: ['student'] }, q: ['Pocket money selavukku evlo podhumaa irukku?', 'How well does your pocket money cover your needs?'] },
    { when: { stage: ['search'] }, q: ['Velai illaadhappo kaasa evlo samaalikka mudiyudhu?', 'How well can you manage money until you find work?'] },
    { when: { stage: ['biz'] }, q: ['Business kaasu evlo unga control-la irukku?', 'How well do you control your business money?'] },
    { when: { bond: ['parent'] }, q: ['Kuzhandhainga future-ku kaasu evlo ready-aa irukku?', 'How ready is the money for your children’s future?'] },
    { when: { stage: ['job'] }, q: ['Salary maasa selavukku evlo podhumaa irukku?', 'How well does your salary cover the month?'] },
    { q: ['Thideer selavu vandhaa evlo samaalippeenga?', 'How well could you handle a sudden expense?'] },
  ],
  work: [
    { when: { stage: ['student'] }, q: ['Ippo padikkiradhu evlo pudichirukku?', 'How much do you like what you are studying?'] },
    { when: { stage: ['job'] }, q: ['Ippo paakkura velai evlo pudichirukku?', 'How much do you like your job?'] },
    { when: { stage: ['biz'] }, q: ['Unga business evlo pudichirukku?', 'How much do you enjoy your business?'] },
    { when: { stage: ['search'] }, q: ['Nalla velai kidaikkum-nu evlo nambikkai irukku?', 'How sure are you that a good job will come?'] },
    { q: ['Unga veetu velaikku evlo mariyaadhai kidaikkudhu?', 'How much is your work at home respected?'] },
  ],
  family: [
    { when: { bond: ['parent'] }, q: ['Kuzhandhainga kooda pesa evlo neram kidaikkudhu?', 'How much time do you get with your children?'] },
    { when: { place: ['away'] }, q: ['Dhooramaa irundhaalum veetoda evlo close?', 'Living away, how close do you feel to home?'] },
    { when: { bond: ['married'] }, q: ['Rendu family koodavum evlo nallaa pazhagureenga?', 'How well do you get on with both families?'] },
    { when: { stage: ['student'] }, q: ['Appa Amma kitta evlo open-aa pesa mudiyudhu?', 'How openly can you talk with your parents?'] },
    { q: ['Veetla evlo manasu vittu pesureenga?', 'How openly do you talk with each other at home?'] },
  ],
  friends: [
    { when: { place: ['away'] }, q: ['Inga avasarathukku friends-a evlo nambalaam?', 'How much can you count on friends where you live?'] },
    { when: { bond: ['married', 'parent'] }, q: ['Pazhaya friends kooda evlo touch-la irukkeenga?', 'How much are you in touch with old friends?'] },
    { when: { recharge: ['alone'] }, q: ['Friends kitta evlo nambi pesa mudiyudhu?', 'How openly can you talk with a friend you trust?'] },
    { when: { stage: ['student'] }, q: ['Friends kooda evlo free-aa pazhagureenga?', 'How much can you be yourself with your friends?'] },
    { q: ['Oru avasaram-na friends-a evlo nambalaam?', 'How much can you count on friends in trouble?'] },
  ],
  love: [
    { when: { bond: ['single'] }, q: ['Single-aa evlo happy-aa irukkeenga?', 'How happy are you being single?'] },
    { when: { bond: ['love'] }, q: ['Unga relationship-la evlo happy-aa irukkeenga?', 'How happy are you in your relationship?'] },
    { when: { bond: ['married'] }, q: ['Rendu perum serndhu irukka evlo neram kidaikkudhu?', 'How much time do you two get together?'] },
    { when: { bond: ['parent'] }, q: ['Ungalukku evlo anbum akkaraiyum kidaikkudhu?', 'How much love and care do you get?'] },
    { q: ['Unga life-la evlo anbu irukku?', 'How much love is there in your life?'] },
  ],
  fun: [
    { when: { likes: ['none'] }, q: ['Ungalukku pudichadha panna evlo neram kidaikkudhu?', 'How much time do you get for things you enjoy?'] },
    { q: ['{like}-ku evlo neram kidaikkudhu?', 'How much time do you get for {like}?'] },
  ],
  mind: [
    { when: { stage: ['search'] }, q: ['Velai thedumbodhu manasu evlo amaidhiyaa irukku?', 'While you look for work, how calm is your mind?'] },
    { when: { day: ['rush'] }, q: ['Naal mudiyumbodhu manasu evlo amaidhiyaa irukku?', 'When a busy day ends, how calm is your mind?'] },
    { when: { recharge: ['alone'] }, q: ['Thaniyaa irukkumbodhu manasu evlo amaidhiyaa irukku?', 'When you are alone, how calm is your mind?'] },
    { when: { stage: ['student'] }, q: ['Exam, future nenaichaa evlo amaidhiyaa irukku?', 'With exams and the future ahead, how calm are you?'] },
    { q: ['Thoonga pogumbodhu manasu evlo amaidhiyaa irukku?', 'At bedtime, how calm is your mind?'] },
  ],
};

// ───────────── What the engine says before the next question ─────────────
// {s} = the subject just marked, {m} = the mark.
export const BRIDGES = {
  first: [['Neenga adhigamaa yosikkiradhula irundhe start pannalaam.', 'Let’s start with what you think about the most.']],
  low: [
    ['{s}-ku {m}. Honest-aa sonnadhukku nandri.', '{s}: {m}. Thank you for being honest.'],
    ['{s}-ku {m}-aa? Purinjudhu. Idha marakka maattom.', '{s}: {m}? Got it. We will come back to this.'],
    ['{s}-la konjam kashtam dhaan pola. Seri, aduthadhu.', '{s} sounds a bit hard. Okay, next one.'],
  ],
  mid: [
    ['{s}-ku {m}. Paravaala, nadula irukku.', '{s}: {m}. Not bad, somewhere in the middle.'],
    ['{s} okay. Ippo idha paappom.', '{s} is okay. Now let’s look at this.'],
    ['{m}-aa? Innum yera idam irukku.', '{m}? There is room to climb.'],
  ],
  high: [
    ['{s}-ku {m}! Semma.', '{s}: {m}! Great.'],
    ['{s} unga strength pola.', '{s} looks like your strength.'],
    ['{m}-aa! Super. Ippo aduthadhu.', '{m}! Super. Now the next one.'],
  ],
};

// ───────────── What is holding them back, and the promise that fits ─────────────
// `when` limits a reason to some people. Everyone sees at least three.
export const REASONS = {
  health: [
    { id: 'h-sleep', r: ['Thookam sariyaa illa', 'I don’t sleep well'], p: ['Raathiri 11 manikku phone-a vera room-la veppen', 'I will leave my phone in another room at 11 pm'], s: ['Innaikku night charger-a padukkaiyila irundhu dhooram vainga.', 'Move your charger away from the bed tonight.'] },
    { id: 'h-time', r: ['Exercise panna nerame illa', 'I have no time to exercise'], p: ['Saapta apram dhinam 10 nimisham nadappen', 'I will walk 10 minutes after a meal every day'], s: ['Innaikku saapta udane veliya oru round ponga.', 'Take one round outside right after you eat today.'] },
    { id: 'h-food', r: ['Saapaadu olunga illa', 'I don’t eat well'], p: ['Dhinam oru velai veetu saapaadu saapduven', 'I will eat one home-cooked meal every day'], s: ['Naalaikku endha velai-nu ippo mudivu pannunga.', 'Decide now which meal it will be tomorrow.'] },
    { id: 'h-pain', r: ['Udambula oru thondharavu irukku', 'Something in my body is troubling me'], p: ['Indha maasam doctor-a paathu check-up pannuven', 'I will see a doctor for a check-up this month'], s: ['Innaikke oru appointment podunga.', 'Book an appointment today.'] },
  ],
  money: [
    { id: 'm-where', r: ['Kaasu enga pogudhu-ne theriyala', 'I don’t know where my money goes'], p: ['Dhinam night selava ezhudhi veppen', 'I will write down what I spent every night'], s: ['Innaikku panna moonu selava notes-la ezhudhunga.', 'Write three things you spent on today in your notes.'] },
    { id: 'm-debt', when: { stage: ['job', 'biz', 'home', 'search'] }, r: ['Kadan / EMI baaram', 'Loans and EMIs weigh on me'], p: ['Oru chinna kadana mudhalla adachu mudippen', 'I will clear my smallest loan first'], s: ['Ella kadanaiyum oru paper-la ezhudhunga.', 'Write all your loans on one sheet of paper.'] },
    { id: 'm-less', when: { stage: ['job', 'biz', 'home', 'search'] }, r: ['Varumaanam pathala', 'I don’t earn enough'], p: ['Vaaram rendu mani neram pudhu varumaanathukku selavu pannuven', 'I will spend two hours a week on a new way to earn'], s: ['Ungalukku therinja oru skill-a ezhudhunga, adhukku yaar kaasu kuduppaanga?', 'Write down one skill you have. Who would pay for it?'] },
    { id: 'm-ask', when: { stage: ['student'] }, r: ['Ellaathukkum veetla kekka vendiyadhaa irukku', 'I have to ask at home for everything'], p: ['Padichuttae oru chinna varumaanam start pannuven', 'I will start a small income while I study'], s: ['Neenga panna mudiyura oru part-time velaiya thedunga.', 'Look for one part-time job you could do.'] },
    { id: 'm-friends', when: { stage: ['student'] }, r: ['Friends kooda veliya ponaa selavu aagudhu', 'Going out with friends costs too much'], p: ['Vaarathukku oru selavu limit veppen', 'I will set a spending limit for each week'], s: ['Indha vaara limit-a ippo oru number-aa ezhudhunga.', 'Write this week’s limit as one number now.'] },
    { id: 'm-save', r: ['Save panna mudiyala', 'I can’t manage to save'], p: ['Kaasu vandha annaikke oru pangu eduthu veppen', 'I will set a share aside the day money comes in'], s: ['Rs 100 aanaalum, innaikke thaniyaa eduthu vainga.', 'Even if it is Rs 100, set it aside today.'] },
  ],
  work: [
    { id: 'w-wrong', when: { stage: ['student'] }, r: ['Idhu naan aasaippatta padippu illa', 'This is not the course I wanted'], p: ['Vaaram rendu mani neram enakku pudicha field-a kathuppen', 'I will spend two hours a week on the field I like'], s: ['Andha field-la oru free video innaikku paarunga.', 'Watch one free video about that field today.'] },
    { id: 'w-focus', when: { stage: ['student'] }, r: ['Padikka ukkaandhaa focus varala', 'I can’t focus when I study'], p: ['Dhinam 25 nimisham phone illaama padippen', 'I will study 25 minutes without my phone every day'], s: ['Ippo oru 25 nimisha timer podunga.', 'Set a 25-minute timer now.'] },
    { id: 'w-next', when: { stage: ['student'] }, r: ['Padichu mudichu enna panradhu-nu theriyala', 'I don’t know what to do after this'], p: ['Maasam oruthar kitta avanga velai pathi keppen', 'I will ask one person a month about their job'], s: ['Oru senior-ku innaikku message pannunga.', 'Message one senior today.'] },
    { id: 'w-stuck', when: { stage: ['job'] }, r: ['Growth-e illa, ore idathula nikkiren', 'I am stuck in the same place'], p: ['Vaaram rendu mani neram pudhu skill kathuppen', 'I will learn a new skill for two hours a week'], s: ['Unga next job-ku thevaiyaana oru skill-a ezhudhunga.', 'Write down one skill your next job needs.'] },
    { id: 'w-boss', when: { stage: ['job'] }, r: ['Boss / office soozhal sariyilla', 'My boss or office is the problem'], p: ['Indha maasam resume-a update pannuven', 'I will update my resume this month'], s: ['Pazhaya resume file-a innaikku thedi edunga.', 'Find your old resume file today.'] },
    { id: 'w-load', when: { stage: ['job', 'biz'] }, r: ['Velai mudiyave maattengudhu', 'The work never ends'], p: ['Dhinam oru nerathula velaiya niruthuven', 'I will stop work at a fixed time every day'], s: ['Andha nerathukku oru alarm vainga.', 'Set an alarm for that time.'] },
    { id: 'w-customers', when: { stage: ['biz'] }, r: ['Customers podhumaana alavukku varala', 'I don’t get enough customers'], p: ['Dhinam oru pudhu customer kitta pesuven', 'I will talk to one new customer every day'], s: ['Pazhaya oru customer-ku innaikku call pannunga.', 'Call one old customer today.'] },
    { id: 'w-alone', when: { stage: ['biz'] }, r: ['Ellaathaiyum naan mattum dhaan paakkuren', 'I do everything alone'], p: ['Vaaram oru velaiya innoruthar kitta kuduppen', 'I will hand over one task every week'], s: ['Neenga panna vendaadha oru velaiya ezhudhunga.', 'Write down one task you don’t need to do yourself.'] },
    { id: 'w-reply', when: { stage: ['search'] }, r: ['Apply panren, badhil varala', 'I apply, but nobody replies'], p: ['Vaaram moonu per kitta neradiyaa velai keppen', 'I will ask three people directly for work every week'], s: ['Therinja oruthar-ku innaikku message pannunga.', 'Message one person you know today.'] },
    { id: 'w-interview', when: { stage: ['search'] }, r: ['Interview-na bayam', 'Interviews scare me'], p: ['Vaaram oru practice interview pannuven', 'I will do one practice interview a week'], s: ['"Ungala pathi sollunga"-ku badhila phone-la record pannunga.', 'Record your answer to “tell me about yourself”.'] },
    { id: 'w-which', when: { stage: ['search'] }, r: ['Enna velai venum-ne theriyala', 'I don’t know what job I want'], p: ['Vaaram oru velaiya pathi therinjuppen', 'I will find out about one kind of job every week'], s: ['Ungalukku pudicha moonu velaiya ezhudhunga.', 'Write down three jobs you like.'] },
    { id: 'w-thanks', when: { stage: ['home'] }, r: ['Yaarum en velaiya gavanikkala', 'Nobody notices my work'], p: ['Vaaram oru naal veetu velaiya pangu poduven', 'I will share the housework one day a week'], s: ['Innaikku oru velaiya veetla oruthar kitta kelunga.', 'Ask someone at home to do one task today.'] },
    { id: 'w-own', when: { stage: ['home'] }, r: ['Enakkunu edhuvum panna mudiyala', 'I don’t get to do anything of my own'], p: ['Dhinam arai mani neram enakkunu onnu kathuppen', 'I will learn something for myself, half an hour a day'], s: ['Kathukka aasaippadura onna ezhudhunga.', 'Write down one thing you want to learn.'] },
    { id: 'w-rest', when: { stage: ['home'] }, r: ['Leave-e illaadha velai', 'It is a job with no days off'], p: ['Vaaram oru velai samaikka maatten', 'I will take one meal off from cooking every week'], s: ['Endha naal-nu veetla ippo sollunga.', 'Tell them at home which day it is.'] },
  ],
  family: [
    { id: 'f-far', when: { place: ['away'] }, r: ['Dhooramaa irukken', 'I live far away'], p: ['Vaaram oru naal video call pannuven', 'I will make a video call home once a week'], s: ['Innaikku night veetukku call pannunga.', 'Call home tonight.'] },
    { id: 'f-kids', when: { bond: ['parent'] }, r: ['Kuzhandhaingalukku neram kudukka mudiyala', 'I can’t give the children time'], p: ['Dhinam 20 nimisham kuzhandhainga kooda vilaiyaaduven', 'I will play with my children 20 minutes every day'], s: ['Innaikku phone-a vechuttu avanga kooda ukkaarunga.', 'Put your phone away and sit with them today.'] },
    { id: 'f-fight', r: ['Pesinaale sandai varudhu', 'Every talk turns into a fight'], p: ['Badhil solradhukku munnaadi muzhusaa keppen', 'I will listen fully before I reply'], s: ['Innaikku oruthar pesumbodhu naduvula pesaama kelunga.', 'Let one person finish without cutting in today.'] },
    { id: 'f-phone', r: ['Ellaarum phone-la dhaan irukkom', 'We are all on our phones'], p: ['Dhinam oru velai phone illaama onnaa saapduven', 'I will share one meal a day without phones'], s: ['Innaikku dinner-ku phone-a vera room-la vainga.', 'Leave the phones in another room at dinner today.'] },
    { id: 'f-understand', r: ['Avanga enna purinjukka maattengiraanga', 'They don’t understand me'], p: ['Vaaram oru vishayatha amaidhiyaa solli puriya veppen', 'I will calmly explain one thing to them every week'], s: ['Solla nenaikkiradha moonu variyila ezhudhunga.', 'Write what you want to say in three lines.'] },
  ],
  friends: [
    { id: 'n-new', when: { place: ['away'] }, r: ['Inga yaaraiyum theriyaadhu', 'I don’t know anyone here'], p: ['Indha maasam oru group illa class-la seruven', 'I will join a group or class this month'], s: ['Pakkathula irukkura oru group-a ippo thedunga.', 'Look for one group nearby now.'] },
    { id: 'n-busy', r: ['Ellaarum busy aayittaanga', 'Everyone got busy'], p: ['Vaaram oru friend-ku naane call pannuven', 'I will be the one to call a friend every week'], s: ['Romba naal pesaadha oruthar-ku innaikku message pannunga.', 'Message someone you haven’t spoken to in a long time.'] },
    { id: 'n-trust', r: ['Nambi pesa mudiyala', 'I find it hard to trust'], p: ['Oru nalla friend kitta konjam konjamaa manasu vittu pesuven', 'I will open up to one good friend, little by little'], s: ['Ungala judge pannaadha oruthar yaaru-nu yosinga.', 'Think of one person who doesn’t judge you.'] },
    { id: 'n-shy', r: ['Naane mudhalla pesa thayanguren', 'I am shy to talk first'], p: ['Vaaram oru pudhu aal kitta "hi" solluven', 'I will say hi to one new person every week'], s: ['Innaikku oruthar-oda story-ku reply pannunga.', 'Reply to someone’s story today.'] },
  ],
  love: [
    { id: 'l-lonely', when: { bond: ['single', 'na'] }, r: ['Thaniyaa feel aagudhu', 'I feel lonely'], p: ['Vaaram oru naal pudichavanga kooda veliya poven', 'I will go out with people I like once a week'], s: ['Indha vaaram yaar kooda-nu ippo mudivu pannunga.', 'Decide now who it will be this week.'] },
    { id: 'l-past', when: { bond: ['single', 'na'] }, r: ['Pazhasa marakka mudiyala', 'I can’t get over the past'], p: ['Avanga profile-a paakkaradha niruthuven', 'I will stop looking at their profile'], s: ['Ippo mute illa unfollow pannunga.', 'Mute or unfollow them now.'] },
    { id: 'l-pressure', when: { bond: ['single'] }, r: ['"Eppo kalyanam?"-nu pressure', 'Everyone asks when I will marry'], p: ['En mudiva veetla thelivaa solluven', 'I will tell my family clearly what I want'], s: ['Neenga solla pora oru variya ezhudhunga.', 'Write the one line you will say.'] },
    { id: 'l-time', when: { bond: ['love', 'married', 'parent'] }, r: ['Serndhu irukka neram illa', 'We get no time together'], p: ['Vaaram oru mani neram engalukku mattum veppen', 'I will keep one hour a week just for us'], s: ['Andha oru mani neratha ippo rendu perum mudivu pannunga.', 'Pick that hour together now.'] },
    { id: 'l-talk', when: { bond: ['love', 'married', 'parent'] }, r: ['Manasu vittu pesuradhu illa', 'We don’t really talk'], p: ['Dhinam 10 nimisham phone illaama pesuven', 'I will talk 10 minutes a day without my phone'], s: ['Innaikku "naal eppadi pochu?"-nu kelunga.', 'Ask “how was your day?” today.'] },
    { id: 'l-fight', when: { bond: ['love', 'married', 'parent'] }, r: ['Adikkadi sandai', 'We fight often'], p: ['Kovam vandhaa 10 nimisham kazhichu pesuven', 'When I am angry, I will wait 10 minutes to talk'], s: ['Innaikku oru nalla vishayatha avanga kitta sollunga.', 'Tell them one good thing today.'] },
    { id: 'l-self', r: ['Ennai naane gavanikkala', 'I have not been caring for myself'], p: ['Vaaram oru naal enakkaaga mattum veppen', 'I will keep one day a week for myself'], s: ['Andha naal enna pannalaam-nu ezhudhunga.', 'Write down what you will do that day.'] },
  ],
  fun: [
    { id: 'p-phone', r: ['Free time ellaam phone-la pogudhu', 'My phone eats my free time'], p: ['Dhinam arai mani neram phone-ku badhil hobby pannuven', 'I will swap 30 phone minutes a day for a hobby'], s: ['Oru app-ku innaikku time limit vainga.', 'Set a time limit on one app today.'] },
    { id: 'p-time', r: ['Nerame illa', 'I have no time'], p: ['Vaaram oru mani neram enakku pudichadhukku veppen', 'I will keep one hour a week for what I enjoy'], s: ['Andha mani neratha calendar-la podunga.', 'Put that hour in your calendar.'] },
    { id: 'p-guilt', r: ['Enjoy pannaa guilty-aa irukku', 'I feel guilty when I enjoy myself'], p: ['Vaaram oru thadava guilt illaama enjoy pannuven', 'I will enjoy myself once a week without guilt'], s: ['Innaikku 15 nimisham pudicha paattu kelunga.', 'Listen to songs you like for 15 minutes today.'] },
    { id: 'p-what', r: ['Enakku enna pudikkum-ne marandhuttu', 'I forgot what I enjoy'], p: ['Maasam oru pudhu vishayatha try pannuven', 'I will try one new thing every month'], s: ['Chinna vayasula pudicha moonu vishayatha ezhudhunga.', 'Write three things you loved as a child.'] },
  ],
  mind: [
    { id: 'c-think', r: ['Romba yosikkiren', 'I think too much'], p: ['Dhinam night manasula irukkuradha ezhudhi veppen', 'I will write down my thoughts every night'], s: ['Innaikku moonu vari ezhudhunga.', 'Write three lines today.'] },
    { id: 'c-compare', r: ['Mathavanga kooda compare panren', 'I compare myself with others'], p: ['Dhinam en life-la nalladhu onna ezhudhuven', 'I will write one good thing in my life every day'], s: ['Innaikku nadandha oru nalladha ippo ezhudhunga.', 'Write one good thing from today now.'] },
    { id: 'c-alone', r: ['Yaar kittayum solla mudiyala', 'I can’t tell anyone'], p: ['Nambikkaiyaana oruthar kitta vaaram oru naal pesuven', 'I will talk to someone I trust once a week'], s: ['"Konjam pesalaamaa?"-nu oruthar-ku message pannunga.', 'Message someone: “can we talk for a bit?”'] },
    { id: 'c-rest', r: ['Rest-e edukkala', 'I never rest'], p: ['Dhinam 10 nimisham edhuvum pannaama ukkaaruven', 'I will sit and do nothing for 10 minutes a day'], s: ['Ippo oru nimisham kanna moodi moochu vidunga.', 'Close your eyes and breathe for one minute now.'] },
  ],
};

export const REASON_BY_ID = Object.fromEntries(Object.values(REASONS).flat().map((x) => [x.id, x]));
