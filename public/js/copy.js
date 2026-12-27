// All interface text. Tanglish is the default; English is the switch.
import { CONFIG } from './config.js';

export const COPY = {
  'ta-Latn': {
    switchTo: 'English',
    label: '2027 PROGRESS CARD',
    landingTitle: 'Unga life-ku neenga evlo mark poduveenga?',
    landingText: 'Ettu subject. Oru nimisham. Unga 2027 resolution edhu-nu theriyum.',
    begin: 'Mark podalaam →',
    noWrong: 'Right answer, wrong answer edhuvum illa.',
    resume: 'Vitta edathula irundhu continue pannalaam',
    fresh: 'Pudhusaa start pannu',
    seeCard: 'En progress card-a paaru',
    again: 'Marubadiyum mark podu',
    madeBy: 'Made by',
    privacy: 'Privacy',

    nameTitle: 'Card-la enna peru podalaam?',
    nameField: 'Unga peru',
    consent: 'En peru-um naan podra marks-um save aagum-nu enakku theriyum, adhukku OK.',
    privacyLink: 'Enna save aagum?',
    start: 'Start →',
    back: '← Back',
    needName: 'Unga peru podunga.',
    needConsent: 'Indha box-a tick pannunga.',

    halfway: 'Paadhi mudinjuchu! Honest-aa podunga, yaarum paakka maattaanga.',
    pickMark: 'Mark 1 to 10',
    signing: ['Marks kootturen...', 'Class teacher kitta sign vaanguren...', 'Ready!'],

    tie2: 'Rendukkum ore mark. Mudhalla edha sari pannalaam?',
    tieMany: 'Idhellaam ore mark. Mudhalla edha sari pannalaam?',
    tieAll: 'Ellaam ore mark! Edhula mudhalla improve aaganum?',

    answerFor: (name) => `${name}, unga 2027 resolution:`,
    answerText: 'Mathadhellaam appuram paathukkalaam. Idha mattum paappom.',
    answerHigh: 'Ellaame super. Idha innum konjam yethalaam.',

    cardTitle: 'PROGRESS CARD',
    cardName: 'Peru',
    cardYear: 'Varusham',
    subject: 'Subject',
    mark: 'Mark',
    remark: 'Teacher remark',
    total: 'Total',
    focus: 'Focus',
    signature: 'Class teacher:',
    signedBy: 'Neengale!',

    mindNote: (tel) => `Manasu romba baarama irundha, thaniya samaalikka vendaam. Nambikkaiyaana oruthar kitta pesunga. Tele-MANAS: ${tel} (India, mental health support).`,
    healthNote: 'Udambula edhaavadhu thondharavu irundha, oru doctor-a paarunga.',

    compareTitle: 'Pona thadava → ippo',
    compareUp: 'Yerudhu! Vidaadheenga.',
    compareSame: 'Paravaala. Innaikku marubadiyum start pannalaam.',
    compareKey: 'Pulli kodu: pona thadava potta mark',

    promiseTitle: 'Oru chinna promise edunga',
    own: 'Naane ezhudhuren',
    ownHint: 'Unga promise (80 letters varaikkum)',
    ownStep: 'Idhukku oru chinna aarambatha innaikke pannunga.',
    ownOk: 'Idhu dhaan',
    needOwn: 'Unga promise-a ezhudhunga.',
    myResolution: 'Ennoda 2027 resolution:',
    firstStep: 'Mudhal step, innaikke:',
    checkDay: 'Check pannura naal:',
    stamp: 'PROMISE PANNIYAACHU',
    calendar: 'Calendar-la podu',
    calendarTitle: 'Life Wheel: marubadiyum mark podu',

    shareTitle: 'Story-la enna kaattalaam?',
    onlyResolution: 'Resolution mattum kaattu',
    allMarks: 'Ella marks-um kaattu',
    allHint: 'Manasu mark mattum eppavume private.',
    story: 'Story-la podu',
    save: 'Image save pannu',
    friend: 'Friend-ku anuppu',
    friendText: 'Naan en life-ku mark potten. Neengalum pottu paarunga!',
    myLink: 'Ennoda result link copy pannu',
    myLinkHint: 'Indha link-la unga marks irukkum.',
    pickFirst: 'Mudhalla oru promise edunga.',
    preparing: 'Image ready aagudhu...',
    imageFailed: 'Image varala. Marubadiyum try pannunga.',
    copied: 'Link copy aayiduchu!',
    copyFailed: 'Copy aagala. Indha link-a eduthukonga:',
    longPress: 'Image-a azhuthi pidichu save pannunga',
    longPressAlt: 'Varalana, oru screenshot edunga.',
    close: 'Close',
    imageAlt: 'Unga Story image',

    storyCheck: (d) => `Check: ${d}`,
    storyCta: `Unga mark enna? ${CONFIG.handle}-la ${CONFIG.keyword}-nu comment pannunga`,

    sharedBy: (name) => `${name}-oda progress card`,
    sharedCta: 'Naanum mark podren →',
    badLink: 'Indha link sariyaa illa. Neengale mark pottu paarunga!',
    wheelTitle: 'Life Wheel',
  },

  en: {
    switchTo: 'Tanglish',
    label: '2027 PROGRESS CARD',
    landingTitle: 'What marks would you give your life?',
    landingText: 'Eight subjects. One minute. Find your one resolution for 2027.',
    begin: 'Give my marks →',
    noWrong: 'There are no right or wrong answers.',
    resume: 'Continue where you left off',
    fresh: 'Start fresh',
    seeCard: 'See my progress card',
    again: 'Mark myself again',
    madeBy: 'Made by',
    privacy: 'Privacy',

    nameTitle: 'What name goes on the card?',
    nameField: 'Your name',
    consent: 'I know my name and the marks I give will be saved, and that is OK.',
    privacyLink: 'What is saved?',
    start: 'Start →',
    back: '← Back',
    needName: 'Please enter your name.',
    needConsent: 'Please tick this box.',

    halfway: 'Halfway there! Be honest, nobody is watching.',
    pickMark: 'Mark 1 to 10',
    signing: ['Adding up your marks...', 'Getting the class teacher to sign...', 'Ready!'],

    tie2: 'Both have the same mark. Which one shall we fix first?',
    tieMany: 'These all have the same mark. Which one shall we fix first?',
    tieAll: 'All the same mark! Which one should improve first?',

    answerFor: (name) => `${name}, your 2027 resolution:`,
    answerText: 'Everything else can wait. Let’s look at just this one.',
    answerHigh: 'Everything is going great. Let’s lift this one a little more.',

    cardTitle: 'PROGRESS CARD',
    cardName: 'Name',
    cardYear: 'Year',
    subject: 'Subject',
    mark: 'Mark',
    remark: 'Teacher remark',
    total: 'Total',
    focus: 'Focus',
    signature: 'Class teacher:',
    signedBy: 'You!',

    mindNote: (tel) => `If your mind feels very heavy, you do not have to handle it alone. Talk to someone you trust. Tele-MANAS: ${tel} (India, mental health support).`,
    healthNote: 'If something is troubling you physically, please see a doctor.',

    compareTitle: 'Last time → now',
    compareUp: 'It’s going up! Keep at it.',
    compareSame: 'That’s okay. You can start again today.',
    compareKey: 'Dashed line: your marks last time',

    promiseTitle: 'Pick one small promise',
    own: 'I’ll write my own',
    ownHint: 'Your promise (up to 80 letters)',
    ownStep: 'Make one small start on this today.',
    ownOk: 'This is it',
    needOwn: 'Please write your promise.',
    myResolution: 'My 2027 resolution:',
    firstStep: 'First step, today:',
    checkDay: 'Check-in day:',
    stamp: 'PROMISE MADE',
    calendar: 'Add to calendar',
    calendarTitle: 'Life Wheel: mark myself again',

    shareTitle: 'What should your Story show?',
    onlyResolution: 'Only my resolution',
    allMarks: 'Show all my marks',
    allHint: 'Your Peace of mind mark always stays private.',
    story: 'Post to Story',
    save: 'Save image',
    friend: 'Send to a friend',
    friendText: 'I gave my life marks out of 10. Try it too!',
    myLink: 'Copy my result link',
    myLinkHint: 'This link contains your marks.',
    pickFirst: 'Pick a promise first.',
    preparing: 'Getting your image ready...',
    imageFailed: 'The image did not load. Please try again.',
    copied: 'Link copied!',
    copyFailed: 'Could not copy. Here is the link:',
    longPress: 'Press and hold the image to save it',
    longPressAlt: 'If that does not work, take a screenshot.',
    close: 'Close',
    imageAlt: 'Your Story image',

    storyCheck: (d) => `Check: ${d}`,
    storyCta: `What are your marks? Comment ${CONFIG.keyword} on ${CONFIG.handle}`,

    sharedBy: (name) => `${name}’s progress card`,
    sharedCta: 'Give my own marks →',
    badLink: 'This link does not work. Try giving your own marks!',
    wheelTitle: 'Life Wheel',
  },
};

// English for the subject data. The Tanglish originals live in subjects.js.
export const SUBJECTS_EN = {
  health: {
    one: 'Very tired', ten: 'Super fit',
    remark: { low: 'Needs some care', mid: 'Not bad, room to grow', high: 'Super, keep it up' },
    promises: [
      { text: 'I will walk 15 minutes every day', step: 'Walk for 10 minutes after a meal today.' },
      { text: 'I will go to bed at the same time every day', step: 'Set a sleep alarm for tonight.' },
      { text: 'I will exercise three days a week', step: 'Mark which three days in your calendar now.' },
    ],
  },
  money: {
    one: 'Very tense', ten: 'Fully at ease',
    remark: { low: 'Time to check the sums', mid: 'Okay, plan a bit more', high: 'Solid with money' },
    promises: [
      { text: 'I will write down what I spend every day', step: 'Write today’s spending in your phone notes.' },
      { text: 'I will save a share as soon as money comes in', step: 'Decide on an amount to save now.' },
      { text: 'I will check my account one day a week', step: 'Look at your balance once today.' },
    ],
  },
  work: {
    one: 'Don’t like it at all', ten: 'Very happy',
    remark: { low: 'Something has to change', mid: 'Going well', high: 'Like a class first!' },
    promises: [
      { text: 'I will learn something new for two hours a week', step: 'Write one word for what you want to learn.' },
      { text: 'I will finish one important task first every day', step: 'Write down tomorrow’s first task now.' },
      { text: 'I will talk to one person about my career every month', step: 'Write down one name to talk to.' },
    ],
  },
  family: {
    one: 'Very distant', ten: 'Very close',
    remark: { low: 'Give it some time', mid: 'Good, talk a bit more', high: 'Happiness at home' },
    promises: [
      { text: 'I will eat together, without phones, every day', step: 'Leave your phone in another room at a meal today.' },
      { text: 'I will have one open-hearted talk every week', step: 'Ask someone “how was your day?” today.' },
      { text: 'I will keep one day a month just for family', step: 'Mark that day in your calendar now.' },
    ],
  },
  friends: {
    one: 'Nobody', ten: 'Plenty of them',
    remark: { low: 'How about one call?', mid: 'Good gang, stay in touch', high: 'Friends for life!' },
    promises: [
      { text: 'I will call one friend every week', step: 'Message an old friend today.' },
      { text: 'I will meet friends in person once a month', step: 'Ask the group for a date.' },
      { text: 'I will join a new group or class', step: 'Look for a group you would like now.' },
    ],
  },
  love: {
    one: 'Not happy', ten: 'Very happy',
    remark: { low: 'Take care of yourself first', mid: 'Going smoothly', high: 'Touch wood!' },
    promises: [
      { text: 'I will say openly what is on my mind', step: 'Try writing down one thing you want to say.' },
      { text: 'I will keep some time just for me every week', step: 'Decide what to do with that time.' },
      { text: 'I will say one kind word a day to those I love', step: 'Say “thanks” to someone today.' },
    ],
  },
  fun: {
    one: 'No time at all', ten: 'Every day',
    remark: { low: 'Needs a PT period', mid: 'Getting some time', high: 'Enjoying life' },
    promises: [
      { text: 'I will spend one hour a week on what I enjoy', step: 'Put that hour in your calendar.' },
      { text: 'I will restart a hobby I left', step: 'Take out what you need for it today.' },
      { text: 'I will visit one new place every month', step: 'Write down the first place now.' },
    ],
  },
  mind: {
    one: 'Very heavy', ten: 'Very calm',
    remark: { low: 'Let’s go gently', mid: 'Okay, take a breath', high: 'Zen mode' },
    promises: [
      { text: 'I will sit quietly for 5 minutes every day', step: 'Close your eyes and breathe for one minute now.' },
      { text: 'I will write what is on my mind every day', step: 'Write three lines today.' },
      { text: 'I will talk to someone I trust', step: 'Think of who to talk to, and message them.' },
    ],
  },
};

/** A subject with its text in the chosen language. */
export function localSubject(s, lang) {
  return lang === 'en' ? { ...s, ...SUBJECTS_EN[s.id], name: s.nameEn, q: s.qEn } : s;
}
