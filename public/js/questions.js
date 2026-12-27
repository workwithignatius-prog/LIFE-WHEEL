// The personal part: who the person is, the question they get in each subject,
// what is holding them back, and the promise that fits that reason.
// Every text is a pair: [Tanglish, English].

// ───────────── Four quick taps before the marks ─────────────
export const ABOUT = [
  {
    id: 'stage',
    q: ['Ippo neenga enna panreenga?', 'What do you do right now?'],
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
    q: ['Unga life-la ippo yaaru?', 'Who is in your life right now?'],
    options: [
      { id: 'single', icon: '🙋', text: ['Single', 'Single'] },
      { id: 'love', icon: '💞', text: ['Love-la irukken', 'In a relationship'] },
      { id: 'married', icon: '💍', text: ['Kalyanam aayiduchu', 'Married'] },
      { id: 'parent', icon: '👶', text: ['Kuzhandhainga irukkaanga', 'I have children'] },
      { id: 'na', icon: '🤐', text: ['Solla virumbala', 'I would rather not say'] },
    ],
  },
  {
    id: 'place',
    q: ['Neenga enga irukkeenga?', 'Where do you live?'],
    options: [
      { id: 'with', icon: '🏠', text: ['Family-oda', 'With my family'] },
      { id: 'away', icon: '🧳', text: ['Family-a vittu dhooram', 'Away from my family'] },
    ],
  },
  {
    id: 'load', // the options are the eight subjects
    q: ['Ippo unga manasula adhigamaa odura vishayam edhu?', 'What is on your mind the most right now?'],
  },
];

// ───────────── Questions ─────────────
// The first entry whose `when` matches the person is used. The last one has no `when`.
export const QUESTIONS = {
  health: [
    { when: { bond: ['parent'] }, q: ['Kuzhandhainga pinnaadi odura naduvula, unga udambu eppadi irukku?', 'While you run after the children, how is your own body doing?'] },
    { when: { stage: ['student'] }, q: ['Late night padippu, phone, canteen saapaadu. Unga udambu eppadi irukku?', 'Late nights, your phone, canteen food. How is your body doing?'] },
    { when: { stage: ['job'] }, q: ['Velai mudinju veetukku varumbodhu, udambula evlo energy meedhi irukku?', 'When you get home from work, how much energy is left in you?'] },
    { when: { stage: ['biz'] }, q: ['Business-a paathukkara alavukku, unga udamba paathukkureengalaa?', 'Do you look after your body as well as you look after your business?'] },
    { when: { stage: ['search'] }, q: ['Velai thedura indha time-la, thookam saapaadu ellaam sariyaa irukkaa?', 'While you look for work, are you sleeping and eating well?'] },
    { q: ['Veetla ellaaraiyum paathukkureenga. Unga udamba yaaru paathukkuraanga? Adhu eppadi irukku?', 'You take care of everyone at home. How is your own body doing?'] },
  ],
  money: [
    { when: { stage: ['student'] }, q: ['Maasa kadaisi varaikkum kaiyila irukkura kaasu podhudhaa?', 'Does your money last until the end of the month?'] },
    { when: { stage: ['search'] }, q: ['Velai kidaikkura varaikkum samaalikka kaasu irukku-nu nimmadhiya irukkeengalaa?', 'Do you feel you have enough money to manage until you find work?'] },
    { when: { stage: ['biz'] }, q: ['Business kaasu, veetu kaasu. Rendum unga control-la irukkaa?', 'Business money and home money: are both under your control?'] },
    { when: { bond: ['parent'] }, q: ['Kuzhandhainga future-a nenaikkumbodhu, kaasu vishayathula nimmadhiya irukkaa?', 'When you think of your children’s future, do you feel at ease about money?'] },
    { when: { stage: ['job'] }, q: ['Salary vandhu pathu naal aana apram, account-a paakka thairiyam irukkaa?', 'Ten days after payday, do you dare to look at your account?'] },
    { q: ['Oru avasara selavu vandhaa, tension illaama samaalikka mudiyumaa?', 'If a sudden expense came up, could you handle it without stress?'] },
  ],
  work: [
    { when: { stage: ['student'] }, q: ['Neenga padikkiradhu ungalukku pudichadhu dhaanaa?', 'Are you studying something you really like?'] },
    { when: { stage: ['job'] }, q: ['Sunday night, naalaikku velai-nu nenaikkumbodhu eppadi irukku?', 'On Sunday night, how do you feel about work the next day?'] },
    { when: { stage: ['biz'] }, q: ['Neenga aasaiyaa aarambicha business, innum andha aasaiya kudukkudhaa?', 'Does your business still give you the joy you started it with?'] },
    { when: { stage: ['search'] }, q: ['Sariyaana velai kidaikkum-nu evlo nambikkai irukku?', 'How sure are you that the right job will come?'] },
    { q: ['Dhinam neenga panra velaikku mariyaadhai kidaikkudhu-nu thonudhaa?', 'Do you feel the work you do every day is respected?'] },
  ],
  family: [
    { when: { bond: ['parent'] }, q: ['Kuzhandhainga kooda phone illaama ukkaandhu pesa neram kidaikkudhaa?', 'Do you get time to sit and talk with your children, without phones?'] },
    { when: { place: ['away'] }, q: ['Veetukku kadaisiyaa eppo manasu vittu pesineenga? Evlo close-aa feel panreenga?', 'When did you last really talk with home? How close do you feel?'] },
    { when: { bond: ['married'] }, q: ['Rendu family-um, neengalum. Veetla evlo sandhoshamaa irukku?', 'You and both families: how happy are things at home?'] },
    { when: { stage: ['student'] }, q: ['Unga manasula irukkuradha Appa Amma kitta open-aa solla mudiyudhaa?', 'Can you tell your parents openly what is on your mind?'] },
    { q: ['Ore veetla irundhaalum, family-oda manasu vittu pesureengalaa?', 'You live in one house, but do you really talk with each other?'] },
  ],
  friends: [
    { when: { stage: ['student'] }, q: ['Unga gang-la, mask podaama neengalaa irukka mudiyudhaa?', 'With your gang, can you be yourself without pretending?'] },
    { when: { place: ['away'] }, q: ['Pudhu oorla, oru kashtam-na udane koopida yaaraavadhu irukkaangala?', 'In a new place, is there someone you can call when things get hard?'] },
    { when: { bond: ['married', 'parent'] }, q: ['Kalyanam, kudumbam-nu aana apram, pazhaya friends innum touch-la irukkaangala?', 'With a family of your own now, are you still in touch with old friends?'] },
    { when: { stage: ['search'] }, q: ['Indha time-la "naan irukken da"-nu solla friends irukkaangala?', 'Do you have friends who say “I am here for you” right now?'] },
    { q: ['Raathiri rendu manikku koopittaalum edukkura friend irukkaangala?', 'Do you have a friend who would pick up at two in the morning?'] },
  ],
  love: [
    { when: { bond: ['single'] }, q: ['Single-aa irukkuradhula neenga evlo happy?', 'How happy are you being single?'] },
    { when: { bond: ['love'] }, q: ['Avanga kitta neenga neengalaave irukka mudiyudhaa?', 'Can you be fully yourself with them?'] },
    { when: { bond: ['married'] }, q: ['Velai, veedu-nu odumbodhu, ungalukkunu rendu perukkum neram kidaikkudhaa?', 'Between work and home, do you two get time for each other?'] },
    { when: { bond: ['parent'] }, q: ['Kuzhandhaingala paathukkura naduvula, ungalukkunu anbum akkaraiyum kidaikkudhaa?', 'While you care for the children, do you get love and care too?'] },
    { q: ['Unga life-la kidaikkura anbu ungalukku podhumaanadhaa irukkaa?', 'Is there enough love in your life?'] },
  ],
  fun: [
    { when: { bond: ['parent'] }, q: ['Kuzhandhainga thoongina apram, ungalukku pudichadha panna neram irukkaa?', 'After the children sleep, is there time for something you enjoy?'] },
    { when: { stage: ['student'] }, q: ['Reels paakkaradha thavira, ungalukku pudichadha panna neram kidaikkudhaa?', 'Apart from watching reels, do you get time for what you enjoy?'] },
    { when: { stage: ['biz'] }, q: ['Kadaisiyaa business-a marandhu enjoy panna naal nyaabagam irukkaa?', 'Do you remember the last day you forgot business and had fun?'] },
    { when: { stage: ['search'] }, q: ['Guilty-aa feel pannaama, pudichadha panna mudiyudhaa?', 'Can you do things you enjoy without feeling guilty?'] },
    { when: { stage: ['home'] }, q: ['Oru naalaikku oru mani neram-aavadhu ungalukkaaga mattum kidaikkudhaa?', 'Do you get even one hour a day just for yourself?'] },
    { q: ['Weekend vandhaa ungalukku pudichadha panreengala, illa thoongiye pogudhaa?', 'On weekends, do you do what you enjoy, or just sleep it off?'] },
  ],
  mind: [
    { when: { stage: ['student'] }, q: ['Exam, future, compare panradhu. Idhukkellaam naduvula manasu evlo amaidhiya irukku?', 'Exams, the future, being compared. How calm is your mind through it all?'] },
    { when: { stage: ['search'] }, q: ['"Velai kidaichudhaa?"-nu kelvi varumbodhu, manasu evlo amaidhiya irukku?', 'When people ask “found a job yet?”, how calm is your mind?'] },
    { when: { stage: ['home'] }, q: ['Naal poora ellaarukkum odi mudicha apram, manasu evlo amaidhiya irukku?', 'After running around for everyone all day, how calm is your mind?'] },
    { when: { stage: ['biz'] }, q: ['Raathiri padukkumbodhu, business yosanai illaama thoonga mudiyudhaa?', 'At night, can you sleep without thinking about business?'] },
    { q: ['Raathiri phone-a keezha vechadhum, manasu evlo amaidhiya irukku?', 'When you put your phone down at night, how calm is your mind?'] },
  ],
};

// ───────────── What the engine says before the next question ─────────────
// {s} = the subject just marked, {m} = the mark.
export const BRIDGES = {
  first: [['Manasula odura vishayathula irundhe start pannalaam.', 'Let’s start with what is on your mind.']],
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
    ['{m}-aa! Idhe maadhiri idhuvum irukkaa?', '{m}! Is this one just as good?'],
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
    { id: 'w-own', when: { stage: ['home'] }, r: ['Enakkunu edhaavadhu pannanum', 'I want something of my own'], p: ['Dhinam arai mani neram enakkunu onnu kathuppen', 'I will learn something for myself, half an hour a day'], s: ['Kathukka aasaippadura onna ezhudhunga.', 'Write down one thing you want to learn.'] },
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
