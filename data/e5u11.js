(function(){
/* How English Works · Unit 11 (e5u11) · Spelling, punctuation and style */
/* Helpers that only save typing: Q builds a bank question (correct option at index k), M builds an mcq exercise. */
function Q(id, lesson, level, q, k, opts){ return {id:id, lesson:lesson, level:level, q:q, options:opts.map(function(o, i){ var r = {t:o[0], why:o[1]}; if (i === k) r.ok = true; return r; })}; }
function M(id, q, k, opts, extra){ var e = {id:id, type:"mcq", q:q, options:opts.map(function(o, i){ var r = {t:o[0], why:o[1]}; if (i === k) r.ok = true; return r; })}; if (extra) for (var p in extra) e[p] = extra[p]; return e; }
ICA.addUnit({
  id:"e5u11", track:"e5", n:11, title:"Spelling, punctuation and style", icon:"✍️",
  blurb:"Why English spelling looks so odd, and which patterns still help. You learn the short history behind silent letters and the Great Vowel Shift, the spelling rules that work and their real exceptions, and how US and UK spelling differ. Then you look at commas, quotation marks, apostrophes and capital letters as grammar and as style choices, and at how speech and writing follow different rules.",
  goals:[
    "Explain, with accurate history, why English spelling and pronunciation disagree: Old English, French and Latin influence, printing, the Great Vowel Shift and dictionaries",
    "Use spelling patterns (magic e, doubling, -tion and -sion, soft and hard c and g) together with their common exceptions, and compare US and UK spelling sets",
    "Place commas, semicolons, colons, hyphens and quotation marks in US style, treat the serial comma as a style choice, and compare UK practice",
    "Use apostrophes, capital letters, title case and sentence case correctly, and explain the greengrocer’s apostrophe kindly",
    "Describe how spoken grammar (fragments, markers, vague language, heads and tails) differs from written grammar, and choose a register for a reader"
  ],
  read:[
    {book:"eling", where:"The Historical Linguistics chapter, section “Phonological change”; the Language Variation and Change chapter, section “Language varies”", note:"Cited by topic. The book is written for linguistics students, so use this unit first and read the sections afterward."}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"e5u11-l1", title:"Why English spelling is irregular", minutes:55,
   hook:{q:"Why is the word *knight* spelled with a *k* and *gh* when we say it /naɪt/?", options:["English spelling was designed badly.","The spelling kept the sounds that people used to say, and the sounds changed later.","Teachers added the letters to make the word look more serious.","The letters are a mistake that dictionaries forgot to fix."], answer:1, reveal:"**The spelling kept the old sounds.** A long time ago people said the *k* and a rough sound for *gh*. The pronunciation changed, but the written word stayed. This lesson tells the story, and it shows that most of the oddness has a reason."},
   goals:[
     "Explain, in plain words, why English spelling and pronunciation often disagree",
     "Describe the main steps: Old English, French and Latin influence, the printing press, the Great Vowel Shift, and later dictionaries",
     "Tell silent letters that were once pronounced (*knight*, *write*) from letters added later (*debt*, *doubt*)",
     "Say that spelling also keeps meaning visible, and give Noah Webster’s role in US spelling"
   ],
   learn:[
    {h:"Spelling is a record of old sounds", body:[
      {lead:"Spelling is not a recording of how we speak today. It is closer to a photograph of how people spoke several hundred years ago."},
      "Many learners meet English in writing first. They then expect each letter to have one sound, as in Spanish or Japanese kana. Unit 2 showed that this does not work. This lesson explains why.",
      "Here is the basic story. When people first wrote English with the Latin alphabet, they tried to match letters to sounds. Over the centuries, the **sounds** of English changed a great deal. The **spelling** changed much more slowly, because printed books and dictionaries made it stable. So today the spelling often shows an older pronunciation. A language’s writing system is called its [[hew-orthography|orthography]], and the English one is far from modern speech.",
      {fig:'<svg viewBox="0 0 340 290"><defs><marker id="e5u11a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">One word, three stages</text><rect class="d-sage" x="20" y="32" width="300" height="62" rx="8" stroke-width="2"/><text x="34" y="56">Old English, about 900: cniht</text><text class="s" x="34" y="80">Said with k, n, i and a rough sound</text><path class="d-ink" d="M170 96V122" stroke-width="2" marker-end="url(#e5u11a)"/><rect class="d-gold" x="20" y="126" width="300" height="62" rx="8" stroke-width="2"/><text x="34" y="150">Middle English, about 1400: knyght</text><text class="s" x="34" y="174">Spelling changes, but k and gh still said</text><path class="d-ink" d="M170 190V216" stroke-width="2" marker-end="url(#e5u11a)"/><rect class="d-rose" x="20" y="220" width="300" height="62" rx="8" stroke-width="2"/><text x="34" y="244">Today: knight</text><text class="s" x="34" y="268">Said /naɪt/. The letters stayed, the sounds went.</text></svg>', alt:"Three boxes from top to bottom show the word knight: cniht in Old English with k, n and a rough sound; knyght in Middle English still with k and gh; and knight today, said with no k and no gh.", cap:"The letters in knight record an older pronunciation. The dates are approximate."},
      {key:"Spelling changes slowly and sound changes continue, so the two drift apart. The odd spellings are mostly old pronunciations that the letters kept."}
    ]},
    {h:"Four layers of history", body:[
      "English spelling is a stack of layers. Each layer left marks. Dates below are approximate, because the changes were slow and different in different places.",
      {table:[["Period","What happened","What it left in spelling"],["Old English (about 450–1100)","Germanic language. A few early texts used runes; from about 700, it was written with the Latin alphabet, plus a few extra letters.","Letters were mostly pronounced: *cniht* had a *k* and an *h*-like sound."],["Middle English (about 1100–1500)","After 1066, French became the language of the Norman rulers. Scribes (writers) used French habits.","*qu-* in *queen* (Old English *cwēn*), *ou* in *house*, *c* for /s/ in *city*."],["Early Modern English (about 1500–1700)","Printing, new Latin and Greek loanwords, and the Great Vowel Shift.","Fixed spellings. Latin-style letters such as the *b* in *debt*."],["Modern English (1700 on)","Dictionaries, schools and standard printing.","Spellings were mostly set. In the US, Webster changed some of them."]]},
      "French brought more than words. Scribes who knew French wrote *qu* for the sound /kw/ and *ou* for the long /uː/ sound, so Old English *hūs* became *house*. They also used *c* for /s/ before *e* and *i*: *ice*, *city*. A common explanation says that scribes wrote *o* instead of *u* next to letters made of short strokes (*m, n, v, w*), because a row of strokes was hard to read. That may be why we write *love*, *son* and *come*.",
      "Spelling also stayed varied for a long time. A writer in the 1400s could spell the same word two ways on one page. There was no national standard, no school system with spelling tests, and no single dictionary.",
      "**Printing** changed this. In Europe, movable-type printing began about 1450 with Johannes Gutenberg. William Caxton set up the first printing press in England in 1476, at Westminster. Printers wanted books that readers across the country could use, and they favored habits that repeated. Over the next two centuries, spelling became more fixed. But it was not fixed in one moment, and no printer or king ordered it.",
      "Two dictionaries matter for the later story. Samuel Johnson published *A Dictionary of the English Language* in 1755, and it was widely used as a reference for spelling in Britain. Noah Webster published *An American Dictionary of the English Language* in 1828. Webster wanted simpler and more “American” spellings. Many of his choices won, such as *color, center* and *defense*. Some of his bolder ideas did not last. Dictionaries and schools made a settled standard, and later writers copied it.",
      {tip:"You can say all this in one sentence to a student: “Our spelling mostly froze about 400 years ago, and our speech has changed since.”"}
    ]},
    {h:"The Great Vowel Shift", body:[
      "The biggest sound change is the [[hew-great-vowel-shift|Great Vowel Shift]]. It changed the long vowels of English, roughly between 1400 and 1700. It was gradual, it did not happen at the same speed in all dialects, and scholars still discuss why it began. Do not think of it as one event with a date.",
      "In general, long vowels moved up in the mouth. The vowels that could not move up any more became diphthongs, which are vowels that glide from one sound to another. The spelling stayed. Here are some examples, with sounds shown in simple, approximate form.",
      {table:[["Word","Before the shift (approximate)","After the shift (GA)"],["*bite*","like *beet*","/baɪt/"],["*meet*","like the vowel in *mate*, but with no glide","/mit/"],["*house*","like *hoose*","/haʊs/"],["*goose*","like *gohss*, a long *o* with no glide","/gus/"],["*name*","like *nahm*","/neɪm/"]]},
      "This is why the vowel letters of English often have different values from the same letters in Italian, Spanish or Japanese romaji. In *bite*, the letter *i* once stood for the sound we now spell *ee*. Words borrowed from other languages after the shift, or spelled by writers who knew those languages, kept the continental values: *machine*, *police* and *pizza* have *i* said /i/.",
      {ex:"**GA:** bite, meet, house, goose, name.", label:"Listen (GA)", listen:"e5u11-l1-a1"},
      {ex:"**SSBE:** bite, meet, house, goose, name.", label:"Listen (SSBE)", listen:"e5u11-l1-a2"},
      "Not every irregularity comes from the shift. The next section looks at letters that are silent."
    ]},
    {h:"Silent letters: two different stories", body:[
      "A [[hew-silent-letter|silent letter]] is a letter that you see but do not say. Silent letters have two very different origins.",
      {h:"Story 1: the letter was once pronounced"},
      "In Old and Middle English, people said the *k* in *knight* and *knee*, the *w* in *write* and *wrong*, the *g* in *gnat* and *gnaw*, and the *b* in *lamb*. Later these sounds disappeared in speech, but the spelling stayed. The silent letter is a fossil.",
      {h:"Story 2: the letter was added later"},
      "In the 1500s, some scholars changed spellings to show a Latin origin. Middle English had *dette* and *doute*, from French. The Latin words were *debitum* and *dubitare*, so writers added a *b*: *debt* and *doubt*. The *b* was never said in English. Another example is *island*. It comes from Old English, and the *s* was added by writers who wrongly linked the word to *isle*, which comes from Latin *insula*.",
      {table:[["Word","Silent letter","Story"],["*knee, knight*","*k*","Once pronounced. Pronunciation changed, spelling stayed."],["*write, wrong*","*w*","Once pronounced."],["*lamb, comb*","*b*","The *b* was once said after *m*. It was later lost."],["*debt, doubt*","*b*","Added later to look like Latin. Never said."],["*island*","*s*","Added later by mistake. Never said."]]},
      "You cannot tell the two stories from the spelling alone, so use a dictionary of word history, such as the etymology notes in the *Merriam-Webster* online dictionary or *Etymonline*. We call this an [[hew-etymology|etymology]]. It is a good way to make an odd spelling easier to remember.",
      {ex:"**GA and SSBE:** knight, knee, write, gnat, lamb, debt, doubt, island.", label:"Listen (GA and SSBE)", listen:"e5u11-l1-a3"},
      {h:"Loanwords keep their spelling"},
      "English also borrowed words from many languages and often kept the source spelling, or a version of it: *ballet* and *restaurant* (French), *pizza* (Italian), *karaoke* and *tsunami* (Japanese, written in romaji), *psychology* (Greek). That adds more patterns: *ph* for /f/ in Greek-origin words, *ch* for /k/ in *chemistry*, *-tion* from Latin.",
      {ex:"**GA and SSBE:** ballet, restaurant, pizza, tsunami, psychology.", label:"Listen (GA and SSBE)", listen:"e5u11-l1-a4"}
    ]},
    {h:"What the odd spelling still does well", body:[
      "It is easy to see only the problems. But the same system keeps meaning visible. The spelling *-ed* marks the past in *walked*, *played* and *wanted*, although it is said /t/, /d/ and /ɪd/. If English spelled each sound, the three endings would look different, and the link to the past would be harder to see. In the same way, *sign* and *signature*, *bomb* and *bombard*, and *nation* and *national* look alike because they are related, even if the sound changes.",
      "This means English spelling is a compromise between two jobs: showing sound, and showing the relation between words. Many spelling systems do the same, to different degrees.",
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "Japanese had a similar gap and closed it by a reform. In older kana spelling, the word for “today” was written *けふ* (*kefu*), but it was said *kyō*. In 1946, the government introduced a modern kana system, *現代かなづかい* (*gendai kanazukai*, “modern kana usage”), that follows pronunciation more closely, so it is now written *きょう* (*kyō*). English has never had such an official reform. There is no academy that decides English spelling, so the gap between writing and speech has stayed open. Kanji has its own difficulty: one character can have several readings (*生*, “life” or “raw,” is read *sei*, *ikiru*, *nama* and more), a little like *ough*.",
      {h:"Why not simply reform it?"},
      "People have proposed spelling reforms for centuries, and only small changes have lasted. A reform would have to choose one accent, because GA and SSBE say many words differently. It would make old books harder to read. It would hide the links between related words. And there is no body with the power to enforce it. So, for now, the practical answer is to learn the patterns that exist (Lesson 2), and to look up the rest.",
      {key:"English spelling is irregular because the language kept changing after printing and dictionaries held the spelling in place. Most irregular spellings have a reason."}
    ]}
   ],
   try:[
    M("e5u11-l1-x1","Which statement about the Great Vowel Shift is the most accurate?",1,[
      ["It happened in 1476 when Caxton opened his printing press.","The shift took about three centuries, and no single event caused it. 1476 is an important date for printing, not for the vowels."],
      ["It changed the long vowels from about 1400 to 1700, while spelling stayed.","The long vowels moved, but people kept writing the same letters. So *bite* still has an *i* that once stood for a different sound."],
      ["It changed all English words in the same way at the same speed in every dialect.","The shift was uneven. Some places changed faster than others, and some words kept their older sounds."],
      ["It only affected words that came from French.","The shift also changed native English words such as *bite*, *house* and *meet*."]
    ]),
    {id:"e5u11-l1-x2", type:"sort", q:"For each silent letter, say whether it was once pronounced or was added later to look like Latin or to suggest a word origin.", buckets:["Once pronounced","Added later"], items:[
      {t:"the k in *knight*", b:0, why:"People said /k/ in this word in Old and Middle English."},
      {t:"the b in *debt*", b:1, why:"Writers added the *b* in the 1500s to match Latin *debitum*. It was never said in English."},
      {t:"the w in *write*", b:0, why:"The *w* stood for a real /w/ in Old English *wrītan*."},
      {t:"the s in *island*", b:1, why:"Writers linked the word to *isle* by mistake. The *s* was never said."},
      {t:"the g in *gnat*", b:0, why:"In Old English *gnæt*, people pronounced the /g/."},
      {t:"the b in *doubt*", b:1, why:"Writers added the *b* to match Latin *dubitare*. It was never said in English."}
    ]},
    {id:"e5u11-l1-x3", type:"order", q:"Put these events in order, from earliest to latest.", items:[
      {t:"Old English is written with the Latin alphabet (about the year 700).", why:"Old English came before the other events. Its letters mostly matched the sounds."},
      {t:"The Norman Conquest (1066) brings French scribes and spelling habits.", why:"After the Conquest, French habits such as *qu-* and *ou* enter English spelling."},
      {t:"William Caxton sets up a printing press in England (1476).", why:"Printing helped to stabilize spelling over the next two centuries."},
      {t:"Samuel Johnson publishes his dictionary (1755).", why:"Johnson’s dictionary was widely used as a reference for British spelling."},
      {t:"Noah Webster publishes his American dictionary (1828).", why:"Webster’s dictionary made American spellings such as *color* and *center* standard in the US."}
    ]},
    {id:"e5u11-l1-x4", type:"match", q:"Match each spelling puzzle to the best explanation.", pairs:[
      ["the *k* in *knee*","It was pronounced in older English.","People stopped saying the /k/, but the spelling stayed."],
      ["the *b* in *debt*","It was added to look like Latin.","Writers in the 1500s added the *b*, but nobody ever said it."],
      ["*qu* in *queen*","French scribes’ spelling habit.","The French scribes’ *qu* replaced the Old English spelling *cw-*."],
      ["the *i* in *bite*","The Great Vowel Shift.","The vowel sound changed, but the spelling stayed the same."],
      ["*-ed* in *walked*","It keeps the past ending visible.","You say /t/ but write *-ed*, so you can still see that the word is in the past."]
    ]},
    {id:"e5u11-l1-x5", type:"ipa", q:"Transcribe *bite* (GA). The letter *i* now stands for a diphthong.", answer:["baɪt"], why:"In GA, the word is /baɪt/, and the vowel glides from /a/ to /ɪ/. Before the Great Vowel Shift, the word had a long /iː/ sound.", wrongs:[{v:"bit", why:"You wrote *bit*, which has a short vowel. The vowel in *bite* is a diphthong."},{v:"beɪt", why:"You wrote *bait*. The vowel of *bite* glides from /a/, not from /e/."}], stress:false},
    {id:"e5u11-l1-x6", type:"number", q:"William Caxton set up his press in England in 1476. Samuel Johnson’s dictionary appeared in 1755. How many years are between the two?", answer:279, tol:0, unit:"years", why:"1755 − 1476 = 279. English spelling became more fixed during these years, but this happened slowly, and there’s no single date when it was decided.", wrongs:[{v:289, tol:0, why:"You’re ten years off. Subtract again carefully: 1755 − 1476 = 279."}], hint2:"Subtract the earlier year from the later one."},
    {id:"e5u11-l1-x7", type:"explain", q:"Toby, who taught English in the Japanese countryside for two years and now studies Japanese linguistics, is asked by a student: “Why is *debt* spelled with a *b*? Nobody says it.” Write the explanation Toby could give.", size:"3–5 sentences", prompt:"Toby could say: …", hint:"Say where the b came from, and that it is not a pronunciation clue.", model:"The *b* is a sound that English never had in this word. In the Middle Ages the word was spelled *dette*, from French. In the 1500s, some writers changed it to *debt* so that it looked more like the Latin word *debitum*. The pronunciation did not change, but the spelling stayed. *Doubt* has the same history. So the silent *b* is not a mistake you made. It is a decision some writers made hundreds of years ago, and now it is part of the standard spelling.", points:["Says the b was added later and was never pronounced", "Mentions the Latin source (debitum or dubitare)", "Says that the pronunciation did not change", "Reassures the learner that it is not their error"]},
    {id:"e5u11-l1-x8", type:"explain", q:"A tutor says to a learner: “English should reform its spelling, so that every word matches its sound.” The learner asks: “Why hasn’t it happened?” Write a short explanation.", size:"3–5 sentences", prompt:"I would say: …", hint:"Give two or three reasons: accents, older books, related words, no authority.", model:"Many people have suggested reforms, but only small changes have lasted. One problem is accent: a spelling that matches General American does not match Southern British, or Australian, or Indian English. Another problem is that a reform would make all older books and documents harder to read. Spelling also shows links between related words, such as *sign* and *signature*. Finally, no organization has the authority to decide for all English speakers.", points:["Mentions accents and regional differences", "Mentions older writing or the cost of change", "Mentions that spelling shows word relations or meaning", "Mentions that no authority controls English spelling"]}
   ],
   apply:{
    intro:"These tasks use a free online dictionary. Nothing needs an account. Use Merriam-Webster (merriam-webster.com) or Etymonline (etymonline.com) for word history.",
    tasks:[
     {t:"Look up the history of four odd spellings", how:[
       "Look up *debt, island, knight* and *vegetable* in Merriam-Webster or Etymonline.",
       "For each, write one sentence: the source language and one reason for the spelling.",
       "Say which word you will now find easier to remember, and why."
     ], write:"debt… island… knight… vegetable… The word I will remember…"},
     {t:"Find your own Great Vowel Shift pairs", how:[
       "List five English words that have the letter *i* said /aɪ/ (for example *time*, *five*).",
       "Say each one. Then say the same letter *i* as in Italian or Spanish (/i/).",
       "Write a two-sentence note that explains the change in your own words."
     ], write:"My five words… My two-sentence note…"}
    ],
    proof:"Four short word histories in your own words, and a two-sentence explanation of why the letter i is said differently in English."
   },
   read:[
    {book:"eling", where:"The Historical Linguistics chapter, section “Phonological change”", note:"Look for how sound change works in general. The Great Vowel Shift is one famous example."}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"e5u11-l2", title:"Spelling patterns that help", minutes:55,
   hook:{q:"Which pair is spelled correctly?", options:["hoping and hopping, for hope and hop","hopeing and hoping, for hope and hop","hoping and hoping, for hope and hop","hopping and hopping, for hope and hop"], answer:0, reveal:"**Hoping (from hope) and hopping (from hop).** One tiny pattern tells the two words apart: a final *e* is dropped before *-ing*, but one vowel letter before one final consonant letter makes the consonant double. English spelling has many rules like this. They have exceptions, but they work more often than they fail."},
   goals:[
     "Use the magic *e* pattern, doubling rules and the *e*-drop rule to spell *-ing* and *-ed* forms",
     "Choose *-tion*, *-sion* and *-cian* by the usual tendencies, and read soft and hard *c* and *g*",
     "Know the real exceptions (*have, give, get, weird*) and why they are not “rules broken”",
     "Compare US and UK spelling sets (*-or* and *-our*, *-ize* and *-ise*, *-er* and *-re*, *-l-* and *-ll-*), and hear words spelled the same but said differently in GA and SSBE"
   ],
   learn:[
    {h:"Patterns, not laws", body:[
      {lead:"English spelling is irregular, but not random. Many patterns help you to spell and to read a new word."},
      "A spelling [[hew-spelling-pattern|pattern]] is a regular link between letters and sounds, or between a word and its suffix. These patterns work most of the time. They have exceptions, and that is normal. Many exceptions are old words that people use often, so they kept an older spelling (*have, give, said, was*). New and rare words usually follow the pattern.",
      "When you learn a pattern, also learn two or three exceptions. A good teacher says, “This is the pattern. These are the common words that do not follow it.” This is more honest and more useful than saying “English has no rules.”",
      {h:"Magic e"},
      "A final *e* that is not said can show that the vowel before it is long. This is often called “magic *e*” (or silent *e*). Compare these pairs:",
      {table:[["Short vowel (GA)","Long vowel with final e (GA)"],["*cap* /kæp/","*cape* /keɪp/"],["*kit* /kɪt/","*kite* /kaɪt/"],["*hop* /hɑp/","*hope* /hoʊp/"],["*cut* /kʌt/","*cute* /kjut/"],["*pet* /pɛt/","*Pete* /pit/"]]},
      "The pattern is **vowel + one consonant + e**. The long vowel is the “name” of the letter, with the changes from Lesson 1. There are exceptions: *have, give, live* (the verb), *come, some, done, gone, love, one, none*. All are common words that keep old vowels or old spellings. English words also do not usually end in *v*, so *have, give, love* get an *e* that does not make the vowel long.",
      {h:"Doubling and dropping letters"},
      "When you add *-ing* or *-ed* (or *-er, -est, -y*), two rules interact.",
      {list:[
        "**Drop the final *e* before a vowel ending:** *hope → hoping, hoped; make → making; write → writing.* Keep the *e* after soft *c* or *g* before *-able* or *-ous*: *noticeable, courageous*.",
        "**Double the final consonant** when the word ends in one vowel letter plus one consonant letter and the stress is on the last syllable: *hop → hopping, hopped; stop → stopping; plan → planning; begin → beginning; refer → referring.* The doubled letter keeps the vowel short.",
        "**Do not double** when the stress is not on the last syllable: *visit → visiting, open → opening, listen → listening.* **Do not double** *w, x* or *y*: *fixing, showing, playing.*",
        "**Change *y* to *i* after a consonant:** *try → tries, tried; happy → happiness.* But keep the *y* before *-ing* (*trying*) and after a vowel (*played, enjoys*)."
      ]},
      {ex:"**GA and SSBE:** hopping, hoping, hopped, hoped.", label:"Listen (GA and SSBE)", listen:"e5u11-l2-a1"},
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e5u11b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">Adding -ing to a verb</text><rect class="d-panel" x="40" y="32" width="260" height="38" rx="8" stroke-width="2"/><text x="170" y="56" text-anchor="middle">Does the verb end in -e?</text><path class="d-ink" d="M100 72V100" stroke-width="2" marker-end="url(#e5u11b)"/><text class="s" x="108" y="92">yes</text><path class="d-ink" d="M240 72V100" stroke-width="2" marker-end="url(#e5u11b)"/><text class="s" x="248" y="92">no</text><rect class="d-lup" x="14" y="104" width="172" height="46" rx="8" stroke-width="2"/><text x="100" y="124" text-anchor="middle">Drop the e</text><text class="s" x="100" y="142" text-anchor="middle">hope → hoping</text><rect class="d-panel" x="196" y="104" width="130" height="46" rx="8" stroke-width="2"/><text x="261" y="124" text-anchor="middle">One vowel +</text><text x="261" y="142" text-anchor="middle">one consonant?</text><path class="d-ink" d="M261 152V180" stroke-width="2" marker-end="url(#e5u11b)"/><text class="s" x="269" y="172">yes</text><rect class="d-panel" x="160" y="184" width="166" height="46" rx="8" stroke-width="2"/><text x="243" y="204" text-anchor="middle">Is the last syllable</text><text x="243" y="222" text-anchor="middle">stressed?</text><path class="d-ink" d="M200 232V260" stroke-width="2" marker-end="url(#e5u11b)"/><text class="s" x="208" y="252">yes</text><rect class="d-gold" x="104" y="264" width="118" height="46" rx="8" stroke-width="2"/><text x="163" y="284" text-anchor="middle">Double it</text><text class="s" x="163" y="302" text-anchor="middle">hop → hopping</text><path class="d-ink" d="M290 232V260" stroke-width="2" marker-end="url(#e5u11b)"/><text class="s" x="298" y="252">no</text><rect class="d-sage" x="232" y="264" width="98" height="46" rx="8" stroke-width="2"/><text x="281" y="284" text-anchor="middle">Just add it</text><text class="s" x="281" y="302" text-anchor="middle">visit → visiting</text></svg>', alt:"A flowchart for adding -ing. If the verb ends in e, drop it (hope, hoping). If not, ask whether the word ends in one vowel letter and one consonant letter. If yes, ask whether the last syllable is stressed. If it is, double the consonant (hop, hopping). If not, just add -ing (visit, visiting).", cap:"A simple decision path for -ing. Other words (play, fix) just add -ing."},
      {warn:"The doubling rule is for words that end in one vowel letter and one consonant letter, such as *hop, plan, begin*. Words such as *read* and *wait* have two vowel letters, so they do not double. Words that end in two consonants (*help, start*) just add *-ing*: *helping, starting*."}
    ]},
    {h:"-tion, -sion, and the soft and hard sounds", body:[
      {h:"-tion, -sion and -cian"},
      "Most English words that end in the sound /ʃən/ are spelled *-tion*: *nation, station, action, information*. This is by far the most common spelling, so when you do not know, choose *-tion*. There are tendencies for the other spellings.",
      {table:[["Ending","When it is likely","Examples"],["*-tion*","The default. After most vowels and many consonants.","*nation, action, option, solution*"],["*-sion* (said /ʃən/)","After a consonant.","*tension, expansion, mansion, pension*"],["*-sion* (said /ʒən/)","After a vowel. The sound is the one in *measure*.","*vision, television, confusion, decision* (from *decide*)"],["*-ssion*","Said /ʃən/. Often from verbs such as *permit* and *discuss*.","*mission, session, discussion, permission*"],["*-cian*","A person with a skill. Based on *-ic* words.","*musician, electrician* (from *music, electric*)"]]},
      "Exceptions exist: in GA, *question* is said /ˈkwɛstʃən/ and *suggestion* /səɡˈdʒɛstʃən/, even though they end in *-tion*. These are the ones to learn separately.",
      {ex:"**GA and SSBE:** nation, vision, mission, musician, question.", label:"Listen (GA and SSBE)", listen:"e5u11-l2-a2"},
      {h:"Soft and hard c and g"},
      "The letters *c* and *g* each have two sounds. **Before *e, i* or *y*, they are usually soft:** *c* is /s/ (*city, cent, cycle*) and *g* is often /dʒ/ (*gem, giant, gym*). **Before other letters, they are hard:** *c* is /k/ (*cat, cot, cup*) and *g* is /ɡ/ (*go, gum, gate*).",
      "The *c* rule is very reliable. The *g* rule has more exceptions. Many common words keep a hard *g* before *e* and *i*, often because they come from Old English or Old Norse: *get, give, gift, begin, together*. Others, such as *girl* and *tiger*, have a hard *g* too. So, for *g* before *e, i, y*, learn the hard-*g* words as a short list.",
      {ex:"**GA and SSBE:** cat, city, go, giant, get, gem.", label:"Listen (GA and SSBE)", listen:"e5u11-l2-a3"},
      {h:"The “i before e” rule"},
      "Many people learn: “*i* before *e*, except after *c*.” It works for the long *ee* sound (GA /i/, SSBE /iː/) after a consonant: *believe, field, achieve* (ie) and *receive, ceiling, deceive* (cei). It fails often: *weird, seize, protein, caffeine*, and words where the sound is different (*science, species, neighbor, weigh, foreign, their*). Use it only for this *ee* sound and keep a short list of exceptions. Good dictionaries and a spellchecker are still your friends.",
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "In kana, you can almost always spell a word from its sound. English asks you to remember patterns as well. A practical tip: when you learn a new word, say it, spell it aloud letter by letter, and write it. Notice the pattern and note any exception in the margin. For *-ing* words, say them aloud: *hopping* has a short vowel, *hoping* has a long vowel."
    ]},
    {h:"US and UK spelling sets", body:[
      "The two main standards differ in a small number of systematic ways. This site uses US spelling, and shows UK spelling as a comparison. Most differences fall into a few sets. Knowing the sets helps you to guess hundreds of words.",
      {table:[["Set","US","UK"],["*-or / -our*","*color, neighbor, favorite, honor*","*colour, neighbour, favourite, honour*"],["*-ize / -ise*","*organize, realize, recognize*","*organise, realise, recognise* (or *-ize*, see below)"],["*-er / -re*","*center, theater, meter* (unit)","*centre, theatre, metre*"],["*-l- / -ll-*","*traveling, canceled, modeling*","*travelling, cancelled, modelling*"],["*-ense / -ence*","*defense, license* (noun and verb)","*defence, licence* (noun), *license* (verb)"],["Other single words","*gray, program, check* (bank), *tire, aluminum, judgment*","*grey, programme* (but *program* for computer software), *cheque, tyre, aluminium, judgement*"]]},
      "Some notes make these sets more accurate.",
      {list:[
        "**-ize / -ise.** In the UK, *-ise* is very common, but the Oxford University Press house style uses *-ize* in many words, as the US does. Both are found in British writing. A few words end in *-ise* everywhere: *advertise, exercise, surprise, revise, supervise, compromise.* And *analyze* is *analyse* in UK English.",
        "**-l- / -ll-.** The US doubles *l* only in words stressed on the last syllable (*control → controlling*). The UK doubles it after a single vowel letter whatever the stress (*travelling*). The two sets also differ in *fulfill* and *fulfil*, *enroll* and *enrol*, and *skillful* and *skilful* (US first).",
        "**-er / -re.** US English keeps *-re* in words such as *acre* and *mediocre*, and uses *theater* and *theatre* both, especially in names.",
        "**Other places.** Canada writes *colour* and *centre* like the UK, but often uses *-ize* like the US. Australia follows UK spelling in most words. A learner who mixes sets will be understood. Mixing in one document looks careless, so choose one set and keep it."
      ]},
      {h:"Same spelling, different sound"},
      "Some words have one spelling in both countries, but GA and SSBE say them differently. These are good words to check in a dictionary that gives both.",
      {table:[["Word","GA","SSBE"],["*schedule*","/ˈskɛdʒul/","/ˈʃedjuːl/ (also /ˈskedʒuːl/)"],["*tomato*","/təˈmeɪtoʊ/","/təˈmɑːtəʊ/"],["*vase*","/veɪs/ or /veɪz/","/vɑːz/"],["*herb*","/ɝb/ (usually)","/hɜːb/"],["*leisure*","/ˈliʒɚ/","/ˈleʒə/"]]},
      {ex:"**GA and SSBE:** schedule, tomato, vase, herb, leisure.", label:"Listen (GA and SSBE)", listen:"e5u11-l2-a4"},
      "Neither accent is wrong. They are two normal sets of habits. Keep your own accent. You do not need to change it to match the spelling style of a document."
    ]},
    {h:"Habits that help you spell", body:[
      {list:[
        "**Group words by pattern, not by alphabet.** Learn *-tion* words together, or magic-*e* words together. Your memory likes families.",
        "**Learn word parts.** *Un-, dis-, mis-, -ful, -ness* keep their spelling: *unnecessary* has *nn*, because *un-* + *necessary*. *Disappear* has one *s*, because *dis-* + *appear*.",
        "**Make a personal list.** Write the five words that you misspell most. Check them once a week.",
        "**Look at the whole word, not letter by letter.** Most skilled spellers see a word as a shape. Reading widely helps more than drilling.",
        "**Use the dictionary and spellchecker as tools.** A spellchecker will not catch *their* used for *there*, so read your text once more, or have a friend read it."
      ]},
      "Many native speakers also find spelling hard. It is normal to check a word. The goal is a text where the spelling does not distract your reader, and a quick way to fix it when it does."
    ]}
   ],
   try:[
    M("e5u11-l2-x1","Which pair shows the right *-ing* forms of *tape* and *tap*?",1,[
      ["*tapeing* and *taping*","*Tape* drops its final *e* before *-ing*, so you write *taping*. *Tapeing* isn’t a word."],
      ["*taping* and *tapping*","*Tape* drops its *e*. *Tap* is stressed and ends in one vowel letter and one consonant letter, so its *p* doubles."],
      ["*tapping* and *tapping*","*Tape* and *tap* are different words, so their *-ing* forms need different spellings. *Taping* has a long vowel."],
      ["*taping* and *taping*","The two words have different vowels, so they need different spellings. *Tap* has a short vowel, so its consonant doubles."]
    ]),
    {id:"e5u11-l2-x2", type:"sort", q:"Which words double the final consonant before *-ing*?", buckets:["Doubles","Does not double"], items:[
      {t:"stop", b:0, why:"You write *stopping*. The word has one syllable (stressed), and it ends in one vowel letter and one consonant letter."},
      {t:"visit", b:1, why:"You write *visiting*, because the stress is on the first syllable, not the last."},
      {t:"begin", b:0, why:"You write *beginning*. The last syllable is stressed, and it has one vowel letter and one consonant letter."},
      {t:"open", b:1, why:"You write *opening*, because the last syllable isn’t stressed."},
      {t:"fix", b:1, why:"You write *fixing*, because *x* is never doubled."},
      {t:"plan", b:0, why:"You write *planning*. The word is stressed and ends in one vowel letter and one consonant letter."},
      {t:"help", b:1, why:"You write *helping*. The word ends in two consonants, so nothing doubles."}
    ]},
    {id:"e5u11-l2-x3", type:"sort", q:"Which spelling set does each word belong to? Sort by the US spelling used on this site.", buckets:["US spelling","UK spelling"], items:[
      {t:"color", b:0, why:"US spelling has *-or* where UK spelling has *-our*."},
      {t:"centre", b:1, why:"UK spelling has *-re* here. The US form is *center*."},
      {t:"traveling", b:0, why:"In US spelling, *traveling* has only one *l*."},
      {t:"defence", b:1, why:"UK spelling has *-ence* here. The US form is *defense*."},
      {t:"gray", b:0, why:"The US form has an *a*. In the UK, people write *grey*."},
      {t:"cheque (for money)", b:1, why:"This is the UK spelling. The US writes *check*."},
      {t:"analyze", b:0, why:"US spelling has *-yze*. The UK writes *analyse*, even in Oxford style."}
    ]},
    {id:"e5u11-l2-x4", type:"match", q:"Match each word to the spelling idea that explains it.", pairs:[
      ["*cute* (not *cut*)","Magic e: the final e makes the vowel long.","*Cut* has a short vowel. The final *e* in *cute* makes the vowel long."],
      ["*stopped*","Doubling: one vowel letter and one consonant letter, stressed.","The doubled *p* shows that the vowel stays short."],
      ["*hoping*","The e is dropped before a vowel ending.","You drop the *e* of *hope* before you add *-ing*."],
      ["*city* /s/ and *cat* /k/","Soft c before e, i, y; hard c elsewhere.","The *c* in *city* is soft because it comes before *i*, a front vowel. The *c* in *cat* comes before *a*, so it’s hard."],
      ["*have* (not *hav*)","A common word that does not follow the pattern.","*Have* is an exception that English has kept from older spelling."]
    ]},
    {id:"e5u11-l2-x5", type:"spot", q:"Tap each word that is **not** US spelling. The writer is using US spelling throughout the paragraph.", ask:"not US spelling", parts:[
      "“The ", {t:"colour", flag:true, why:"In US spelling, the word is *color*. *Colour* is the UK form."}, " of the new ", {t:"theater", flag:false, why:"*Theater* is US spelling. The UK writes *theatre*."}, " is gray. We ", {t:"organise", flag:true, why:"In US spelling, the word is *organize*. *Organise* is the UK form."}, " a ", {t:"program", flag:false, why:"*Program* is US spelling. The UK writes *programme* for events."}, " there every week. Last year, I ", {t:"traveled", flag:false, why:"*Traveled* with one *l* is US spelling."}, " a long way for a ", {t:"defence", flag:true, why:"In US spelling, the word is *defense*."}, " lecture.”"
    ]},
    {id:"e5u11-l2-x6", type:"ipa", q:"Transcribe *tomato* in SSBE. Mark the stress.", answer:["təˈmɑːtəʊ"], why:"In SSBE, the word is /təˈmɑːtəʊ/. The GA form is /təˈmeɪtoʊ/. The spelling is the same, but the vowels differ.", wrongs:[{v:"təˈmeɪtoʊ", why:"You wrote the GA pronunciation. The question asks for SSBE."}], stress:true},
    {id:"e5u11-l2-x7", type:"number", q:"How many of these words double the final consonant before *-ing*? *stop, visit, begin, open, plan, fix, refer, listen*", answer:4, tol:0, unit:"words", why:"*Stop, begin, plan* and *refer* double (*stopping, beginning, planning, referring*). *Visit, open* and *listen* are stressed on the first syllable, and *fix* ends in *x*.", wrongs:[{v:5, tol:0, why:"One of your five doesn’t double. Check the stress: *visit, open* and *listen* are stressed on the first syllable."},{v:3, tol:0, why:"You missed one. *Refer* is stressed on the last syllable (*reFER*), so it doubles: *referring*."}], hint2:"Say each word and listen for the stressed syllable. Is it the last one? Does the word end in one vowel and one consonant?"},
    {id:"e5u11-l2-x8", type:"explain", q:"Hana, who is learning English, writes: “My book says *magic e* makes the vowel say its name. Then why do *have* and *give* have an e but a short vowel?” Explain what you would tell her.", size:"3–5 sentences", prompt:"I would say: …", hint:"Say that patterns have exceptions, and give a reason.", model:"The magic *e* pattern is a tendency, not a law, and *have* and *give* are common exceptions. Words like these are very old and very frequent, so they kept older spellings. In English, a word does not usually end in *v*, so *have* and *give* get an *e* to avoid that. It does not show a long vowel here. I would teach the pattern and the exceptions together: *cake, bike, home*, but *have, give, love*. Learning them as a short list is easier than looking for a rule.", points:["Says the pattern is a tendency with exceptions", "Names the common exceptions (have, give, love)", "Gives a reason (old, frequent words; English words rarely end in v)", "Suggests learning the exceptions as a short list"]}
   ],
   apply:{
    intro:"These tasks use a free dictionary that shows both US and UK spelling. Nothing needs an account. Use Merriam-Webster or Cambridge Dictionary.",
    tasks:[
     {t:"Check US and UK spelling", how:[
       "Look up *color, organize, center, traveling, defense, judgment* in the Cambridge Dictionary. Note how it shows the US and UK spelling.",
       "Write each word in the other spelling set.",
       "Check in Merriam-Webster whether *judgement* is also given as a US spelling."
     ], write:"US and UK pairs… The note on judgment…"},
     {t:"Test the doubling rule on ten verbs", how:[
       "Choose ten verbs that you use. Include some with one syllable and some with two or three.",
       "Write the *-ing* form of each, using the rules in this lesson.",
       "Check each form in a dictionary. Mark any that you got wrong and note why."
     ], write:"My ten verbs and their -ing forms… The ones I got wrong and why…"}
    ],
    proof:"A table of six words in US and UK spelling, and ten -ing forms with the rule you used for each."
   },
   read:[
    {book:"eling", where:"The Morphology chapter, section “What is morphology?”", note:"Background reading. Many spelling rules work when a suffix is added to a word, which is a morphology topic."}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"e5u11-l3", title:"Commas and other marks", minutes:55,
   hook:{q:"Which sentence says that the writer has more than one sister?", options:["My sister, who lives in Nara, is a nurse.","My sister who lives in Nara is a nurse.","Both sentences say the same thing.","Neither sentence says anything about the number of sisters."], answer:1, reveal:"**My sister who lives in Nara is a nurse.** Without commas, the clause *who lives in Nara* identifies which sister, so there are others. With commas, the clause only adds extra information, and it suggests that there is one sister. Two commas can change the meaning."},
   goals:[
     "Use commas for lists, introductory phrases, joined clauses and extra information, and know when a comma changes meaning",
     "Treat the serial comma as a style choice (Chicago uses it, AP generally does not) and stay consistent",
     "Use semicolons, colons, hyphens and dashes for their main jobs",
     "Place quotation marks and other punctuation in US style, and compare UK style"
   ],
   learn:[
    {h:"What commas do", body:[
      {lead:"A comma is a small mark with five main jobs. They come down to three actions: it separates, it joins, and it sets apart."},
      "Many comma questions have one answer: grammar. A comma follows the structure of the sentence. Unlike a breath mark, it is not placed where you pause to take a breath. People often say “put a comma where you pause,” but pauses and commas do not always match. Use grammar first.",
      {table:[["Job","Example"],["Separate items in a list","*We bought tea, rice, and bread.*"],["After an introductory phrase or clause","*After the meeting, we went home.* or *If it rains, we will stay.*"],["Before a conjunction that joins two full clauses","*I called Mei, but she did not answer.*"],["Around extra information","*My brother, who lives in Sendai, is a pilot.*"],["Between adjectives that equally describe a noun","*a long, difficult climb* (but not *a small red car*)"]]},
      "To check two adjectives, put *and* between them or swap them. If it still sounds natural (*a long and difficult climb*, *a difficult, long climb*), use a comma. If not (*a red small car*), do not.",
      "Avoid a comma between a subject and its verb (*The students in my class, are tired*) and between a verb and its object. A comma alone cannot join two full sentences; that is a [[hew-comma-splice|comma splice]] (Unit 10, Lesson 1). Use a period, a semicolon, or a comma with *and*, *but* or *so*.",
      {h:"Commas that change meaning"},
      "Look at *non-defining* and *defining* clauses from Unit 10. A comma-marked clause adds extra information that is not needed to identify the noun. A clause without commas identifies which noun.",
      {table:[["Sentence","Meaning"],["*Students who study hard pass the exam.*","Only the students who study hard pass. Others may not."],["*Students, who study hard, pass the exam.*","All students study hard, and all pass."],["*My sister who lives in Nara is a nurse.*","I have more than one sister. The one in Nara is a nurse."],["*My sister, who lives in Nara, is a nurse.*","I have one sister, and she lives in Nara."]]},
      {ex:"**GA and SSBE:** My sister who lives in Nara is a nurse. My sister, who lives in Nara, is a nurse.", label:"Listen (GA and SSBE)", listen:"e5u11-l3-a1"},
      "In speech, the voice marks the difference with pauses and intonation. In writing, only the commas do it.",
      {tip:"Test a clause with commas: if you can remove it and the sentence still makes sense and still points to the same person or thing, the commas are right. If removing it changes who or what you mean, do not use commas."},
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "The Japanese comma 、 follows few strict rules, and writers use it for readability. In English, a comma follows the grammar. A common error is a comma after a topic, where Japanese writers would use 、 after *wa*: *Mei, likes tea.* English needs *Mei likes tea.* with no comma."
    ]},
    {h:"The serial comma: a style choice", body:[
      "A [[hew-serial-comma|serial comma]] (also called the Oxford comma) is the comma before *and* or *or* in a list of three or more items: *tea, rice, **and** bread*. Without it: *tea, rice and bread*. Both are correct, in different styles. This is a style choice. It is not a rule of English.",
      {table:[["Style","Serial comma?","Example"],["Chicago Manual of Style","Yes","*apples, oranges, and bananas*"],["APA (the psychology style guide)","Yes","*apples, oranges, and bananas*"],["AP Stylebook (news writing)","Usually not, except for clarity","*apples, oranges and bananas*"],["UK publishers","Varies: many omit it, and Oxford University Press uses it","Either form"]]},
      "The reasons are practical. A serial comma makes a list clearer when an item has *and* inside it: *I had bread, ham and cheese, and tea* (the serial comma shows that *ham and cheese* is one item). A style without it saves a character and looks lighter. In some lists, each style can give two possible meanings.",
      {ex:"We thank our parents, Sam and Dr. Rivera.   (Without the serial comma, this could mean that the parents are Sam and Dr. Rivera.)\nWe thank our parents, Sam, and Dr. Rivera.   (With it, there are three groups: the parents, Sam and Dr. Rivera.)\nWe thank my mother, a nurse, and Dr. Rivera.   (With the serial comma, *a nurse* could describe my mother, so this could mean two people.)", label:"Example"},
      "A real case shows the same problem. In *O’Connor v. Oakhurst Dairy* (2017), a US federal appeals court (the First Circuit) looked at a Maine law on overtime pay. The law listed jobs that get no overtime, and the list had no serial comma before its last item. The court said that the law was unclear, and the missing comma was part of the problem. It decided for the delivery drivers, and the dairy later agreed to pay them $5 million. For a writer, the lesson is simple: one comma can change what a list means.",
      {key:"Choose a style, such as the serial comma or no serial comma, and use it throughout a document. Change only when a particular sentence would be unclear."}
    ]},
    {h:"Semicolons, colons, hyphens and dashes", body:[
      {h:"The semicolon ;"},
      "A [[hew-semicolon|semicolon]] has two jobs. First, it joins two full sentences that are closely related: *I like tea; my brother prefers coffee.* This is stronger than a comma and softer than a period. Second, it separates list items that already contain commas: *We visited Nara, Japan; Busan, Korea; and Taipei, Taiwan.*",
      "Do not use a semicolon before a list or after a greeting. Do not join a full sentence to a fragment.",
      {h:"The colon :"},
      "A colon introduces something that the first part prepares: a list, an explanation, or a quotation. The part before the colon should be a full clause. *You need three things: a pen, paper, and time.* Style guides differ on whether to capitalize after a colon. AP, APA and Chicago (since its 2024 edition) capitalize the first word when a full sentence follows. Many UK publishers, and older Chicago editions, keep it lowercase.",
      {h:"Hyphens and dashes"},
      "A hyphen (-) joins words and parts of words. It is short and has no spaces. In a compound adjective before a noun, a hyphen shows which words belong together: *a well-known author* but *The author is well known*; *a small-business owner* (an owner of a small business) versus *a small business owner* (a small owner of a business). Compound numbers from 21 to 99 are hyphenated when written in words: *twenty-one, forty-five*.",
      "A dash (—) is longer. An **em dash** marks a sudden break, and a pair of em dashes sets apart an extra idea, like a pair of commas or parentheses. Chicago and APA write the em dash with no spaces. AP news style puts a space on each side ( — ) and uses a hyphen for ranges (*pages 10-20*). Many UK publishers use a spaced en dash ( – ) for the same job. Use dashes sparingly, because a text full of them sounds rushed and breathless. In Chicago and APA, an **en dash** (–) is for ranges: *pages 10–20*, *2020–2026*.",
      {h:"Quotation marks"},
      "In US style, **double quotation marks** are the default for speech and quoted words. A quotation inside a quotation takes single marks: *She said, “Read ‘Spring’ first.”*",
      {table:[["Rule","US style","UK style (common)"],["First marks","Double: *“Hello,” she said.*","Single: *‘Hello,’ she said.*"],["Period and comma","Always inside the marks: *“Come in.”*","Inside only if they belong to the quotation"],["Question mark, exclamation mark","Inside if they belong to the quotation, outside if they belong to the whole sentence","Same"],["Colon and semicolon","Outside the marks","Outside the marks"]]},
      "The US rule for periods and commas is a convention, not logic. It is often said to have begun as a printing habit, and it is the same in most American style guides. In UK style, many publishers place the period inside only when it is part of the quoted words. So when the quotation is a full sentence of its own (*She said, ‘I’m tired.’*), UK style also puts the period inside. Some British publishers use double marks, so UK practice varies by publisher.",
      {fig:'<svg viewBox="0 0 340 250"><text x="170" y="20" text-anchor="middle">Where does the period go?</text><rect class="d-lup" x="14" y="32" width="312" height="94" rx="8" stroke-width="2"/><text x="28" y="56">US style</text><text x="28" y="82">He called it “a small problem.”</text><text class="s" x="28" y="106">Period inside the double marks, always</text><rect class="d-rose" x="14" y="136" width="312" height="94" rx="8" stroke-width="2"/><text x="28" y="160">UK style (common)</text><text x="28" y="186">He called it ‘a small problem’.</text><text class="s" x="28" y="210">Period outside: it is not part of the quotation</text></svg>', alt:"Two panels compare quotation style. US style: He called it “a small problem.” with the period inside the double marks. UK style: He called it ‘a small problem’. with the period outside the single marks, because it is not part of the quoted words.", cap:"US punctuation inside, UK often outside. Practice varies; follow your reader’s style."},
      {tip:"Check your target. A US journal, a UK newspaper and a company website may each have a house style. Ask for it, or copy the examples in the instructions."},
      {warn:"Do not mix systems in one document. If you start with double marks and the period inside, keep them for the whole text."}
    ]}
   ],
   try:[
    M("e5u11-l3-x1","Which sentence says that all the students in the class passed?",1,[
      ["*Students who study hard pass the exam.*","Without commas, the sentence is only about some of the students: those who study hard."],
      ["*Students, who study hard, pass the exam.*","The commas show that *who study hard* is extra information. So the sentence says that all the students pass, and adds that they study hard."],
      ["*Students who study, hard pass the exam.*","The comma after *study* cuts the verb phrase *study hard* in two, so it’s wrong."],
      ["*Students who study hard, pass the exam.*","This comma stands between the subject and its verb, *pass*, so it’s wrong."]
    ]),
    {id:"e5u11-l3-x2", type:"sort", q:"Does the sentence need the comma, or is it wrong with one? Sort the sentences.", buckets:["Comma is correct","Comma is wrong"], items:[
      {t:"After the lesson, we had tea.", b:0, why:"*After the lesson* is an introductory phrase, so a comma follows it."},
      {t:"The teacher, is waiting for us.", b:1, why:"*The teacher* is the subject of *is waiting*. Don’t put a comma between a subject and its verb."},
      {t:"I like tea, but my brother likes coffee.", b:0, why:"The comma comes before *but*, which joins two full clauses here."},
      {t:"We bought two, red chairs.", b:1, why:"You can’t say *red, two chairs* or *two and red chairs*, so the words aren’t equal. A number takes no comma after it: *two red chairs*."},
      {t:"It was a cold, windy night.", b:0, why:"Both adjectives describe the night equally. You can say *a windy, cold night* or *cold and windy*."},
      {t:"He said that, he was late.", b:1, why:"Don’t put a comma after *that* in reported speech."}
    ]},
    {id:"e5u11-l3-x3", type:"spot", q:"Tap each comma that does **not** belong in this paragraph. Assume US style with the serial comma.", ask:"does not belong", parts:[
      "“In April", {t:",", flag:false, why:"The comma follows an introductory phrase, so it belongs here."}, " we visited Sendai", {t:",", flag:false, why:"The comma comes before *and*, which joins two full clauses here: *we visited Sendai, and we had…*"}, " and we had fish", {t:",", flag:false, why:"You need a comma between the items of a list."}, " rice", {t:",", flag:false, why:"This is the serial comma, and the paragraph’s style uses it."}, " and tea. The hotel", {t:",", flag:true, why:"Don’t put a comma between a subject and its verb."}, " was small", {t:",", flag:false, why:"The comma comes before *but* between two clauses, so it belongs here."}, " but it was clean. We took a bus", {t:",", flag:true, why:"You don’t need a comma here, because *to the station* is part of the verb phrase."}, " to the station.”"
    ]},
    {id:"e5u11-l3-x4", type:"match", q:"Match each mark to its main job.", pairs:[
      ["semicolon","Joins two closely related full sentences.","Here’s an example with two full sentences: *I like tea; my brother prefers coffee.*"],
      ["colon","Introduces a list or an explanation after a full clause.","In this example, a list follows a full clause: *You need three things: a pen, paper, and time.*"],
      ["hyphen","Joins words in a compound adjective before a noun.","In *a well-known author*, the hyphen joins *well* and *known* before the noun."],
      ["en dash","Shows a range.","In *pages 10–20*, the en dash shows where the range starts and ends."],
      ["em dash","Sets off an extra idea or a sudden break.","In *My answer—as you know—is no*, the em dashes set off the extra idea."]
    ]},
    {id:"e5u11-l3-x5", type:"number", q:"How many commas does this sentence need in Chicago style (with the serial comma)? “We bought tea coffee milk and sugar.”", answer:3, tol:0, unit:"commas", why:"Four items need three commas, because the serial comma goes before *and*: *tea, coffee, milk, and sugar*. In AP style the answer would be 2.", wrongs:[{v:2, tol:0, why:"Two commas would be right in a style without the serial comma, such as AP. The question asks for Chicago style."},{v:4, tol:0, why:"You counted the items. Four items have only three gaps between them, and each gap gets one comma."}], hint2:"Count the gaps between the four items."},
    M("e5u11-l3-x6","Which sentence is correct in US punctuation?",0,[
      ["*He called it “a small problem.”*","In US style, the period goes inside the double marks, even though it isn’t part of the quoted words."],
      ["*He called it ‘a small problem’.*","You’ll often see this pattern in the UK. It has single marks, and the period stays outside because it isn’t part of the quotation."],
      ["*He called it “a small problem”.*","The double marks are right for US style, but the period should go inside them."],
      ["*He called it ‘a small problem.’*","US style starts with double marks. Single marks are for a quotation inside another quotation."]
    ]),
    {id:"e5u11-l3-x7", type:"explain", q:"Mariya, who studies English interpreting and gets nervous speaking English, writes in a practice email: “My teacher says the period goes inside the quotation marks. But the period is not part of the quotation, so why?” Write the answer you would give.", size:"3–5 sentences", prompt:"I would say: …", hint:"Say that this is a convention, and give the UK comparison.", model:"Your logic is good, and some style guides follow it. But in US style, this is a convention: the period and the comma go inside the closing quotation marks, even when they are not part of the quotation. British style often uses logic: the period goes inside only if it belongs to the quoted sentence. For this reason, both *He called it “a small problem.”* (US) and *He called it ‘a small problem’.* (UK) are correct in their own systems. Choose the one that matches your reader, and be consistent.", points:["Agrees that the logic makes sense", "Says that the US rule is a convention", "Compares the UK practice", "Advises choosing the reader’s style and being consistent"]},
    {id:"e5u11-l3-x8", type:"explain", q:"A colleague writes in an email: “I will send the report tomorrow, please check it.” A new tutor asks you what is wrong, and how to explain it kindly. Write your explanation.", size:"3–5 sentences", prompt:"I would explain: …", hint:"Name the error, give two ways to fix it, and say why it matters.", model:"This is a comma splice: two full sentences are joined by only a comma. Many people do it in emails, so it is a very common habit and easy to fix. You can use a period (*…tomorrow. Please check it.*), a semicolon, or a comma with *and* (*…tomorrow, and please check it*). The first fix is the simplest. It matters a little more in formal writing, where readers may notice it.", points:["Names the error (comma splice)", "Says it is common and not serious", "Gives at least two fixes", "Notes that it matters more in formal writing"]}
   ],
   apply:{
    intro:"These tasks use short pieces of your own writing and a free style guide. Nothing needs an account.",
    tasks:[
     {t:"Check commas in your own writing", how:[
       "Choose one paragraph that you wrote in English, with about 100 words.",
       "Mark every comma. For each one, write the job from the table in this lesson.",
       "Circle any comma that has no job and remove it. Check for comma splices."
     ], write:"The paragraph with commas marked… The commas I removed or added…"},
     {t:"Compare two styles of quotation", how:[
       "Find a short news article from a US source and one from a UK source.",
       "Look at how each uses quotation marks and where the period goes.",
       "Write two sentences: one in US style and one in UK style, using the same quotation."
     ], write:"What I found in each article… My two sentences…"}
    ],
    proof:"A paragraph with every comma labeled, and the same quotation written in US and in UK style."
   },
   read:[
    {book:"eling", where:"Background reading: the Syntax chapter, section “Structure within the sentence: Phrases, heads, and selection”", note:"Commas follow sentence structure. This section shows how phrases and clauses are built."}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"e5u11-l4", title:"Apostrophes and capitals", minutes:55,
   hook:{q:"Which sentence is correct?", options:["The dog wagged it’s tail.","The dog wagged its tail.","The dog wagged its’ tail.","The dog wagged it tail."], answer:1, reveal:"**The dog wagged its tail.** *Its* with no apostrophe is the possessive, like *his* and *her*. *It’s* means *it is* or *it has*. The two look almost the same, and even experienced writers mix them up, so this lesson gives you a quick test."},
   goals:[
     "Place the apostrophe in singular and plural possessives (*the student’s, the students’, the children’s*)",
     "Tell apart *its* and *it’s*, *whose* and *who’s*, *your* and *you’re*, and *their*, *there* and *they’re*, and use contractions in the right register",
     "Explain the “greengrocer’s apostrophe” kindly, and know when plurals do take an apostrophe",
     "Use capital letters for names, days, languages and titles, and compare US title case, sentence case and date order"
   ],
   learn:[
    {h:"Two jobs for the apostrophe", body:[
      {lead:"The apostrophe has only two main jobs. It shows that letters are missing, and it shows possession."},
      "An [[hew-apostrophe|apostrophe]] (’) is not a plural mark. Almost every apostrophe error comes from forgetting this. Here are the two jobs, side by side.",
      {table:[["Job","Examples","What to check"],["Missing letters (contraction)","*it’s* (it is), *don’t* (do not), *I’ve* (I have), *they’re* (they are)","Can you replace it with the full words?"],["Possession","*the student’s book, Mei’s idea, the children’s toys*","Does the noun own or have something?"]]},
      "A contraction is a short form of two words. A [[hew-contraction|contraction]] is common in speech and in informal and neutral writing. Many formal academic styles prefer the full forms, but this is a style choice, so follow your reader’s guide. *Won’t* (will not) and *can’t* (cannot) look irregular, but they are standard.",
      {h:"Possessives: singular, plural, irregular"},
      "The [[hew-possessive|possessive]] form of a noun shows who owns or has something. The rule has two steps. First, write the noun in the form that you mean (singular or plural). Second, add *’s*. If the plural already ends in *-s*, add only the apostrophe.",
      {table:[["Noun","Singular possessive","Plural possessive"],["*student*","*the student’s book* (one student)","*the students’ books* (two or more)"],["*child*","*the child’s toy*","*the children’s toys* (the plural is irregular, so add *’s*)"],["*woman*","*the woman’s car*","*the women’s cars*"],["*boss*","*the boss’s office*","*the bosses’ offices*"]]},
      {ex:"**GA:** The student’s book. The students’ book.   (They sound the same.)", label:"Listen (GA)", listen:"e5u11-l4-a1"},
      "These two sound the same. So the apostrophe is a writing signal only. Ask yourself: how many owners are there? Then write the noun and add the apostrophe after it.",
      {fig:'<svg viewBox="0 0 340 250"><text x="170" y="20" text-anchor="middle">Where does the apostrophe go?</text><rect class="d-sage" x="14" y="32" width="312" height="58" rx="8" stroke-width="2"/><text x="28" y="56">one student → the student’s book</text><text class="s" x="28" y="78">Singular noun, then ’s</text><rect class="d-gold" x="14" y="100" width="312" height="58" rx="8" stroke-width="2"/><text x="28" y="124">two students → the students’ book</text><text class="s" x="28" y="146">Plural ending in -s, then ’ only</text><rect class="d-lup" x="14" y="168" width="312" height="58" rx="8" stroke-width="2"/><text x="28" y="192">children → the children’s toys</text><text class="s" x="28" y="214">Plural without -s, then ’s</text></svg>', alt:"Three boxes. One student: the student’s book. Two students: the students’ book. Children: the children’s toys.", cap:"First decide the noun and its number. Then add the apostrophe."},
      {h:"Some details that depend on style"},
      {list:[
        "**Names ending in -s.** Chicago style writes *James’s book*. AP style writes *James’ book*. Both are accepted. Choose one and keep it. For classical names, many writers use *Socrates’ ideas*.",
        "**Shared and separate possession.** One thing owned together: *Tom and Mei’s house*. Separate things: *Tom’s and Mei’s houses*.",
        "**Family names.** The plural has no apostrophe: *the Okafors*, *the Smiths*. Possessive: *the Okafors’ house*.",
        "**No apostrophe in possessive pronouns.** *Hers, ours, yours, theirs* and *its* never take one."
      ]}
    ]},
    {h:"Look-alike words", body:[
      "Some words sound the same (they are [[hew-homophone|homophones]]) but are spelled differently. The apostrophe versions are contractions. Use the “full words” test: replace the word with the full form. If the sentence still makes sense, use the apostrophe.",
      {table:[["Possessive (no apostrophe)","Contraction (apostrophe)","Test"],["*its* (the dog wagged its tail)","*it’s* (it is or it has)","*It is raining.* works, so *It’s raining.*"],["*whose* (Whose bag is this?)","*who’s* (who is or who has)","*Who is there?* works, so *Who’s there?*"],["*your* (your book)","*you’re* (you are)","*You are late.* works, so *You’re late.*"],["*their* (their house)","*they’re* (they are)","*They are late.* works, so *They’re late.* (*There* is a place: *over there*.)"]]},
      {ex:"**GA:** its. it’s. their. there. they’re. your. you’re.", label:"Listen (GA)", listen:"e5u11-l4-a2"},
      "The words *its, hers, ours* and *theirs* look like they should take an apostrophe, because nouns do (*the dog’s tail*). Pronouns do not. There is one more trap: *it’s* can also mean *it has* (*It’s been a long day*). The full-words test still works.",
      {h:"The greengrocer’s apostrophe"},
      "Signs such as *Apple’s 50p* or *Tomato’s* have given this error its name in British English: the *greengrocer’s apostrophe*. It is an apostrophe in a plain plural. It is also very common in signs, menus and social media, even from native speakers. It is no sign of weak language skills. It happens because the plural *-s* and the possessive *-’s* sound the same, and because some foreign words and abbreviations look odd with a bare *-s* (*CDs, PCs*).",
      "When you point it out, be kind and short: “A plural only needs *s*. The apostrophe is for owners and missing letters.”",
      {h:"When plurals do take an apostrophe"},
      "There are a few accepted cases, and style guides do not all agree. Lowercase single letters: *Mind your p’s and q’s.* Some guides also use *A’s and B’s* for grades. But numbers and abbreviations usually do not: *the 1990s, CDs, two PhDs* (Chicago style). If you are unsure, check your guide, or rephrase.",
      {ex:"Right: *We have two kinds of apples.*   Wrong: *We have two kind’s of apple’s.*", label:"Example"}
    ]},
    {h:"Capital letters", body:[
      "In English, a capital letter marks the start of a sentence, the pronoun *I*, and proper names. A [[hew-proper-noun|proper noun]] names a particular person, place or thing. Japanese has no capital letters, so this habit takes effort.",
      {table:[["Capitalize","Examples","Do not capitalize"],["Names of people, places, organizations","*Amara, Nara, Kobe University*","common nouns: *the city, the university*"],["Days, months, holidays","*Monday, March, New Year’s Day*","seasons: *spring, fall* (UK: *autumn*)"],["Languages, nationalities, adjectives made from proper names","*English, Japanese, Filipino, Victorian*","school subjects (except languages): *biology, math*"],["A title before a name","*Professor Lee, Dr. Silva*","a title after a name or alone: *Ana Silva, a doctor*; *the professor*"],["Compass directions as regions or names","*the South, Southeast Asia*","directions: *go north*"]]},
      "Days, months and languages are lowercase in Spanish and French but capitalized in English, and this is a frequent error for speakers of those languages. Also, job titles are lowercase in general use: *She is a professor*. But a title is capitalized before a name: *Professor Lee*.",
      {h:"Title case and sentence case"},
      "A [[hew-title-case|title case]] heading capitalizes the main words. [[hew-sentence-case|Sentence case]] capitalizes only the first word, proper nouns, and (in most styles) the first word after a colon. Both are styles.",
      {table:[["Style","Example","Where you see it"],["Title case (Chicago)","*Letters from the City: A Study of Urban Life*","Book titles; many US headlines"],["Title case (AP)","*Letters From the City: A Study of Urban Life*","Titles of books, films and songs in AP-style news stories"],["Sentence case","*Letters from the city: A study of urban life*","AP-style news headlines; APA article titles in reference lists; many websites; this site’s lesson titles"]]},
      "The title-case rules differ. In all of them, capitalize the first and last word and major words such as nouns, verbs and adjectives. Chicago (18th edition, 2024) lowercases prepositions of four letters or fewer and capitalizes longer ones. AP capitalizes prepositions and conjunctions of four or more letters. So *from* is lowercase in Chicago but capitalized in AP. *Through* is capitalized in both. If your reader gives you a style, use it, and in all other cases, choose one and be consistent.",
      "Do not write whole sentences in ALL CAPITALS. Readers often take them as shouting, and capitals are slower to read.",
      {h:"Dates, titles and abbreviations"},
      "US and UK writers also differ in date order and some abbreviations. In US style the date is month/day/year: *11/23/2026* means November 23, 2026. In UK style it is day/month/year: *23/11/2026*. The date *03/04/2026* is therefore March 4 in the US and 3 April in the UK. For international readers, write the month in words (*November 23, 2026* or *23 November 2026*).",
      "US style puts a period after most abbreviations of titles (*Mr., Mrs., Dr.*). UK style often leaves it out (*Mr, Dr*). Both are correct in their own systems."
    ]}
   ],
   try:[
    M("e5u11-l4-x1","Which sentence is correct?",2,[
      ["*The cat licked it’s paws.*","*It’s* means *it is*, and the cat didn’t lick “it is paws.” You need the possessive *its*."],
      ["*The cat licked its’ paws.*","English has no form *its’*, so this spelling is never correct."],
      ["*The cat licked its paws.*","*Its* is a possessive pronoun like *his* and *her*, and none of them has an apostrophe."],
      ["*The cat licked it paws.*","The paws belong to the cat, so you need the possessive form of *it*, which is *its*."]
    ]),
    {id:"e5u11-l4-x2", type:"sort", q:"Does the phrase need an apostrophe? The apostrophes have been removed.", buckets:["Needs an apostrophe","No apostrophe"], items:[
      {t:"its raining (= it is raining)", b:0, why:"This is a contraction of *it is*, so you write *it’s raining*."},
      {t:"the dog wagged its tail", b:1, why:"*Its* is a possessive pronoun here, so it has no apostrophe."},
      {t:"the childrens toys", b:0, why:"*Children* is a plural without *-s*, so it takes *’s* for possession: *the children’s toys*."},
      {t:"hers, ours, theirs", b:1, why:"Possessive pronouns never take an apostrophe."},
      {t:"the 1990s", b:1, why:"This is the plural of a number, and Chicago style uses no apostrophe for it."},
      {t:"the Okafors house (the house of the Okafor family)", b:0, why:"You write *the Okafors’ house*. The plural of the family name has no apostrophe by itself (*the Okafors*), but you add one for possession."}
    ]},
    {id:"e5u11-l4-x3", type:"spot", q:"Kaito, a first-year undergraduate in information engineering, writes a note for the shared fridge in his house. Tap each place that needs a **change** in standard English.", ask:"needs a change", parts:[
      "“Please ", {t:"dont", flag:true, why:"This is a contraction of *do not*, so it needs an apostrophe: *don’t*."}, " take other ", {t:"peoples", flag:true, why:"*People* is a plural without *-s*, so it takes *’s* for possession: *people’s*."}, " food. The blue box is ", {t:"mine", flag:false, why:"*Mine* is a possessive pronoun, and these have no apostrophe."}, ". ", {t:"Its", flag:true, why:"Kaito means *It is*, so the word needs an apostrophe: *It’s*."}, " my lunch for ", {t:"Monday", flag:false, why:"Days of the week have a capital letter, so *Monday* is fine."}, ". Thank you ", {t:"all", flag:false, why:"The word *all* is fine as it is."}, "!”"
    ]},
    {id:"e5u11-l4-x4", type:"match", q:"Match each phrase to what it tells you.", pairs:[
      ["the student’s book","One student owns the book.","With one student, the apostrophe comes before the *s*."],
      ["the students’ book","Two or more students own it.","With two or more students, the apostrophe comes after the plural *-s*."],
      ["the children’s toys","The plural has no *-s*, so add *’s*.","*Children* is an irregular plural without *-s*, so you add *’s*."],
      ["Tom and Mei’s house","Tom and Mei own one house together.","They share one house, so only the last name takes the *’s*."],
      ["Tom’s and Mei’s houses","Each owns a different house.","They own different houses, so each name takes its own *’s*."]
    ]},
    {id:"e5u11-l4-x5", type:"number", q:"How many words need a capital letter in this sentence? “on friday, amara and tomás spoke spanish with dr. lee in nara.”", answer:8, tol:0, unit:"capitals", why:"There are eight: *On* (sentence start), *Friday*, *Amara*, *Tomás*, *Spanish*, *Dr.*, *Lee* and *Nara*.", wrongs:[{v:7, tol:0, why:"You missed one. The first word of the sentence also needs a capital."},{v:6, tol:0, why:"You missed two. Check the language, the title *Dr.* and the first word."}], hint2:"Check the first word, the day, the people’s names, the language, the title, and the place."},
    M("e5u11-l4-x6","A US teacher and a UK teacher both write the date *03/04/2026*. What can a reader conclude?",1,[
      ["Both teachers mean 3 April 2026, the usual reading.","A UK reader would understand 3 April, but in the US the first number is the month."],
      ["It is unclear: March 4 (US) or 3 April (UK).","US and UK writers put the day and the month in a different order. If you write for international readers, write the month as a word."],
      ["It must be a mistake, since the two orders clash.","Neither teacher made a mistake. Each order is normal in its own country."],
      ["It means 2026 March 4, in year-first order.","Year-first order is the order of ISO dates, and there you’d write *2026-03-04*."]
    ]),
    M("e5u11-l4-x7","Which title is in sentence case?",3,[
      ["*CITY LIGHTS AFTER DARK*","This title is all in capitals. Sentence case uses far fewer of them."],
      ["*Notes From a Small Kitchen*","The major words all have a capital letter here, so this title is in title case."],
      ["*a short history of tea*","This title has no capital at all. In sentence case, the first word still gets one."],
      ["*Walking through the rain*","Only the first word and proper nouns get a capital letter, and this title has no proper nouns."]
    ]),
    {id:"e5u11-l4-x8", type:"explain", q:"A learner sees a market sign that says *Fresh tomato’s, 3 for $1* and asks: “Why do people write *tomato’s*? Is it correct?” Write a short, kind explanation.", size:"3–5 sentences", prompt:"I would say: …", hint:"Say what the apostrophe is for, and why the mistake is common.", model:"In standard English, a plural needs only *s*, so the sign should say *tomatoes*. The apostrophe is for missing letters (*it’s*) and for owners (*the farmer’s tomatoes*). This mistake is common in signs and menus, even among native speakers, because the plural *s* and the possessive *’s* sound the same. It is called the greengrocer’s apostrophe. It is not a serious problem, but a careful writer would write *Fresh tomatoes, 3 for $1*.", points:["Says a plain plural needs only s", "Names the two jobs of the apostrophe", "Says the error is common and gives a reason", "Stays kind and short"]}
   ],
   apply:{
    intro:"These tasks use your own writing and a free dictionary or style guide. Nothing needs an account.",
    tasks:[
     {t:"Find and fix the apostrophes in your own writing", how:[
       "Choose an email or a paragraph that you wrote in English.",
       "Underline every apostrophe and every *s* ending. For each apostrophe, decide: contraction or possession?",
       "Use the full-words test for *its, whose, your, their*, and fix any that are wrong."
     ], write:"My text with apostrophes marked… The corrections…"},
     {t:"Check a house style for titles", how:[
       "Choose a short title, such as *how to write a good email*.",
       "Write it in Chicago title case, in AP title case, and in sentence case.",
       "Look up the capitalization rules for prepositions in one guide (for example, the Chicago Manual of Style site or the APA Style site) and note the rule."
     ], write:"My three forms of the title… The rule I found…"}
    ],
    proof:"A short text with every apostrophe labeled, and one title written in three styles."
   },
   read:[
    {book:"eling", where:"Background reading: the Morphology chapter, section “What is morphology?”", note:"The possessive ’s and the plural -s are small word parts (morphemes), a good way to see why they sound the same."}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"e5u11-l5", title:"Spoken and written grammar", minutes:55,
   hook:{q:"A friend says: “That new café on the corner, have you been there?” What is the best description of this sentence?", options:["It is a grammar mistake that a careful speaker avoids.","It is a normal spoken pattern, with the topic named first and then talked about.","It is a rare pattern that only learners use.","It is correct only in writing."], answer:1, reveal:"**It is a normal spoken pattern.** The speaker names the topic first (*That new café on the corner*), then asks about it with a pronoun (*there*). Studies of recorded everyday conversation describe this as a regular feature of speech. It is not wrong. It belongs to speaking, and in writing you would usually say it in one clause."},
   goals:[
     "Describe how speech and writing differ and why (planning time, shared context, voice and gesture)",
     "Recognize spoken features: fragments, ellipsis, fillers, discourse markers, *like*, vague language, and heads and tails",
     "Say why both speech and writing are real English, and avoid calling spoken grammar “bad”",
     "Write for a particular reader by choosing the right register, and move a spoken message into written form"
   ],
   learn:[
    {h:"Two kinds of English, one language", body:[
      {lead:"People speak and write English in very different ways. Neither way is the “real” one. Each fits its job."},
      "Speech happens in real time. The speaker has no time to edit, the listener is usually present, and the two share a place and a topic. A speaker also has voice, face and hands to help. Writing is made slowly. The writer can plan and edit, but the reader is often far away and has only the page. These conditions shape the grammar.",
      {table:[["","Speech (conversation)","Writing (for example, an essay)"],["Planning","None. It happens in real time.","Time to plan, edit and rewrite."],["Shared context","Often high: *that, here, you know*.","Low: the writer must explain."],["Extra signals","Voice, pauses, face, gestures.","Punctuation and layout."],["Typical sentence","Short; often added piece by piece.","Longer; built with careful structure."]]},
      "Research on millions of words of real English, such as the work of Douglas Biber and colleagues, shows a pattern. Conversation tends to use more short clauses, pronouns and everyday verbs. Academic writing tends to pack information into longer noun phrases. These are averages across many texts, and one speaker or writer may differ.",
      {key:"Speech and writing follow different norms. A feature that is natural in conversation may look odd on the page, and the reverse is also true. Neither is “better.”"},
      "This also means that a learner who “speaks like a book” can sound stiff, and a learner who “writes like a conversation” can sound too casual. Good English users switch."
    ]},
    {h:"Features of spoken grammar", body:[
      "Many learners met English mostly in written form, such as textbooks, so spoken grammar can surprise them. Here are the main features. All are normal in native and fluent speech.",
      {table:[["Feature","Example","What it does"],["Fragment","*Coffee?* *Not yet.* *Great idea!*","Leaves out words that the listener can supply."],["Ellipsis","*Want some?* *Seen it.* *Sounds good.*","Drops the subject (and often an auxiliary) at the start."],["Fillers","*um, uh, er*","Gives the speaker thinking time."],["Discourse markers","*well, so, anyway, I mean, you know*","Organize the conversation and show attitude."],["Vague language","*and stuff, or something, kind of, sort of, a bit, and things like that*","Gives a general idea, softens, or shows shared knowledge."],["Repetition and restart","*It’s a, it’s a really good one.*","Shows planning in real time."],["*like*","*It was, like, ten people.* *I was like, no way.*","Marks approximation, a pause, or a quotation of thoughts."]]},
      "A [[hew-discourse-marker|discourse marker]] such as *well* or *anyway* does not add to the main meaning. It manages the talk: *well* can show a slight disagreement, and *anyway* can return to a topic. [[hew-vague-language|Vague language]] is very common and has real jobs. If you say *We bought milk and eggs and things like that*, you tell the listener that the list is not complete and that they will understand the general idea. In a careful essay, you would usually be exact.",
      "*Like* needs a note. Linguists describe several uses, and they are well recorded in conversation. Some people dislike them, but the dislike is a style opinion. It is not a grammar rule. In formal speech and in writing, many speakers use *like* less, which shows how a speaker chooses a register.",
      {h:"Heads and tails"},
      "Two spoken patterns have interesting names. The linguists Ronald Carter and Michael McCarthy described them, using recordings of real everyday conversation. Their *Cambridge Grammar of English* (2006) calls them **headers** and **tails**, and many teachers say *heads and tails*. A **head** (or header) is a noun phrase at the start that sets the topic before the main clause; the clause then uses a pronoun for it. A **tail** is a noun phrase at the end that adds or clarifies what a pronoun has already referred to.",
      {table:[["Pattern","Example","Written version"],["Head","*That new café on the corner, have you been there?*","*Have you been to the new café on the corner?*"],["Head","*My brother, he lives in Sendai.*","*My brother lives in Sendai.*"],["Tail","*It was really good, that film.*","*That film was really good.*"],["Tail","*He’s a nice guy, your brother.*","*Your brother is a nice guy.*"]]},
      {ex:"**GA and SSBE:** That new café on the corner, have you been there?", label:"Listen: a head (GA and SSBE)", listen:"e5u11-l5-a1"},
      {ex:"**GA and SSBE:** It was really good, that film.", label:"Listen: a tail (GA and SSBE)", listen:"e5u11-l5-a2"},
      "Heads help the listener to get ready for the topic. Tails check or clarify, often with a friendly tone. Both are common in informal conversation. Do not overstate the claim: they are frequent in the speech of many people, but they are not found in every conversation, and the exact numbers depend on which recordings are counted. They are tools for describing talk. They are not a list of errors, and they do not belong in a formal essay.",
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="20" text-anchor="middle">Head and tail in speech</text><rect class="d-lup" x="14" y="34" width="312" height="44" rx="8" stroke-width="2"/><text x="28" y="54">HEAD: My brother,</text><text x="28" y="72" class="s">names the topic first</text><rect class="d-panel" x="14" y="86" width="312" height="44" rx="8" stroke-width="2"/><text x="28" y="106">MAIN CLAUSE: he lives in Sendai.</text><text x="28" y="124" class="s">a pronoun takes the head’s place</text><rect class="d-panel" x="14" y="158" width="312" height="44" rx="8" stroke-width="2"/><text x="28" y="178">MAIN CLAUSE: It was really good,</text><text x="28" y="196" class="s">a pronoun comes first</text><rect class="d-gold" x="14" y="210" width="312" height="44" rx="8" stroke-width="2"/><text x="28" y="230">TAIL: that film.</text><text x="28" y="248" class="s">names the topic after the clause</text></svg>', alt:"Four boxes. First example: head My brother, then main clause he lives in Sendai. Second example: main clause It was really good, then tail that film.", cap:"A head comes before the main clause. A tail comes after it."},
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "Japanese speech does something close to a tail. In *Oishii yo, kore.* (“It’s tasty, this.”), the speaker says the comment first and the thing after. Japanese linguists call this *tōchi* (inversion). Spoken Japanese also drops subjects and particles, as spoken English drops words. So the idea that speech is “looser” is not a feature of English only."
    ]},
    {h:"Writing for different readers", body:[
      "Knowing both styles gives you a choice. The question is not “speech or writing?” It is “who is my reader, and what do they expect?”",
      {table:[["Situation","Typical choices"],["Text to a friend","Fragments, contractions, markers such as *so* and *anyway*, a casual tone."],["Email to a teacher","Full sentences, a clear request, contractions are fine, polite markers such as *Could you…*."],["Report or essay","Longer sentences, exact words, few contractions, little vague language, a careful structure."],["Speech to an audience","Written in advance but made to be heard: short sentences, repetition, direct address."]]},
      "Turning a spoken message into a written one is a useful skill. Here is an example.",
      {ex:"Spoken: “So, the meeting, it’s, like, next Tuesday, I think, and we need the slides and stuff.”\nWritten: “The meeting is on Tuesday. Please prepare the slides and send any supporting documents.”", label:"Example"},
      "In the second version, the head and the *like* are gone. The doubt (*I think*) is checked and replaced by a fact. The vague phrase *and stuff* is replaced by a clear request. The meaning is the same, and the second version is better for a reader who cannot ask a follow-up question.",
      {h:"Speaking like a book"},
      "The reverse also happens. Someone who reads a written text aloud, or who says *I shall be very pleased if you would care to join us* in conversation, can sound distant. You can build spoken fluency by listening to real talk and noticing fragments, markers and contractions. For academic writing, the Academic English units on this site show how written norms work.",
      {tip:"When you correct a learner’s speech, say what you hear in plain words: “This is natural in speech, but in an essay I would write it as one sentence.” This is more helpful than just saying “wrong.”"}
    ]}
   ],
   try:[
    M("e5u11-l5-x1","A tutor says: “Heads and tails are errors that learners should avoid.” What would you reply?",1,[
      ["The tutor is right. They are grammar mistakes in any setting.","Heads and tails are considered normal in conversation, and native speakers use them too."],
      ["They are normal in informal speech, but an essay would use one clause.","The same sentence can sound natural in a conversation and out of place in a report."],
      ["They are found in every conversation, so students must use them.","Heads and tails are common, but they don’t appear in every conversation, and no learner has to use them."],
      ["They only appear in writing, not in natural speech.","Heads and tails belong to spoken English, so you’ll hear them in natural speech."]
    ],{listen:"e5u11-l5-a1"}),
    {id:"e5u11-l5-x2", type:"sort", q:"Is each sentence more typical of conversation or of formal writing?", buckets:["Conversation","Formal writing"], items:[
      {t:"Coffee? Sounds good.", b:0, why:"In conversation, people often use short forms like these."},
      {t:"The committee will review all applications received before the deadline.", b:1, why:"The sentence has a long noun phrase and a careful structure, and both are typical of formal writing."},
      {t:"It was, like, ten people or something.", b:0, why:"*Like* and *or something* are vague language, which is typical of speech."},
      {t:"It was really good, that film.", b:0, why:"*That film* at the end is a tail, and tails are typical of speech."},
      {t:"The results indicate a significant increase in participation.", b:1, why:"Abstract nouns and exact language are typical of research writing."},
      {t:"Want some?", b:0, why:"The first words are missing (*Do you*). This is called ellipsis, and it’s common in conversation."}
    ]},
    {id:"e5u11-l5-x3", type:"match", q:"Match each feature to its example.", pairs:[
      ["head","*My brother, he lives in Sendai.*","The topic (*my brother*) comes first, and a pronoun (*he*) follows."],
      ["tail","*He’s a nice guy, your brother.*","The noun phrase *your brother* comes at the end and makes clear who *he* is."],
      ["vague language","*and things like that*","The phrase gives a general idea instead of an exact list."],
      ["discourse marker","*anyway*","Speakers use *anyway* to organize a conversation."],
      ["fragment","*Not yet.*","*Not yet* is a short reply without a full clause."]
    ]},
    {id:"e5u11-l5-x4", type:"spot", q:"Tap each part of this spoken message that you would **change** if you turned it into a formal email.", ask:"would change", parts:[
      "“", {t:"So, ", flag:true, why:"*So* is a discourse marker of speech. A formal email usually starts with a greeting or the main point."}, "the report", {t:", it’s ", flag:true, why:"This comma and pronoun follow a head (*the report, it…*). Write *The report is…* with no comma."}, " due ", {t:"like", flag:true, why:"In speech, *like* can mean “about”. In a formal email, write *due on* or *due by*."}, " on Friday, ", {t:"and stuff", flag:true, why:"*And stuff* is vague language. Name the items, or delete the phrase."}, ". Please send me ", {t:"your section", flag:false, why:"*Your section* is clear and exact, so it’s fine in a formal email."}, " by Thursday.”"
    ]},
    {id:"e5u11-l5-x5", type:"order", q:"Put these steps in a sensible order for turning a spoken message into a formal written one.", items:[
      {t:"Read the spoken version and find the main point.", why:"You need the main point before you can organize the rest."},
      {t:"Rewrite it in full written sentences: remove fillers and vague words, and turn heads and tails into one clause.", why:"You can only rewrite the message well once you know the main point. A reader can’t ask you what *stuff* means."},
      {t:"Read it as the recipient and check the tone.", why:"You can only check the tone of a finished text, so this step comes last."}
    ]},
    {id:"e5u11-l5-x6", type:"number", q:"How many of these sentences contain a **head** or a **tail**? “1. My sister, she works in Kobe. 2. The train leaves at nine. 3. It’s a great place, that restaurant. 4. Coffee? 5. That book on the table, did you read it?”", answer:3, tol:0, unit:"sentences", why:"Sentence 1 has a head (*My sister*). Sentence 3 has a tail (*that restaurant*). Sentence 5 has a head (*That book on the table*). Sentence 2 is a plain clause, and sentence 4 is a fragment.", wrongs:[{v:2, tol:0, why:"You missed one. Check sentence 5: *That book on the table* is a head."},{v:4, tol:0, why:"*Coffee?* is a fragment, not a head or a tail. *The train leaves at nine* has neither."}], hint2:"Look for a noun phrase that is repeated by a pronoun in the clause."},
    {id:"e5u11-l5-x7", type:"explain", q:"A student says: “My teacher says that *like* is bad grammar. I hear people use it a lot. Which is right?” Write a short answer you could give.", size:"3–5 sentences", prompt:"I would say: …", hint:"Separate grammar from style, and mention the reader.", model:"People use *like* in several ways, and linguists describe them as normal features of everyday speech. Calling it “bad grammar” mixes grammar with style. In a formal essay or an interview, many speakers use it less, because the setting calls for a more careful register. So your teacher may be right about a school essay, and what you hear in conversation is also real English. I would suggest that you notice it and decide when to use it.", points:["Separates grammar from style or register", "Says that like is a normal feature of speech", "Says that formal settings often avoid it", "Offers a practical suggestion"]},
    {id:"e5u11-l5-x8", type:"explain", q:"A teacher asks: “A student wrote *The film, it was very good.* in an essay. Is this wrong?” Write an explanation you could give to the teacher and the student.", size:"3–5 sentences", prompt:"I would say: …", hint:"Name the pattern, say where it fits, and give the formal version.", model:"This is a spoken pattern, sometimes called a head: the topic *The film* is named first, and the pronoun *it* repeats it. It is normal in conversation, but in an academic essay it is better to write one clause: *The film was very good.* So it is not a grammar error as such. It is a register mismatch, which is common when speakers write the way they talk. I would show the student both versions and explain when each one fits.", points:["Names the pattern (a head, or topic repetition)", "Says it is normal in speech", "Gives the formal version as one clause", "Calls it a register choice, not a plain error"]}
   ],
   apply:{
    intro:"These tasks use a short recording or a transcript and a free collection of real English. Nothing needs an account, except COCA, which is free with registration and has daily search limits.",
    tasks:[
     {t:"Spot spoken features in a short talk", how:[
       "Find a short video or podcast of a conversation in English, with a transcript if possible.",
       "Listen to a short part of it. Write down three fragments, two discourse markers and one example of vague language.",
       "Write each one as it would look in a formal email."
     ], write:"My examples and their formal versions…"},
     {t:"Check a usage in real English", how:[
       "Open COCA at english-corpora.org and search for *sort of* and *kind of*. Use the spoken and academic sections if the free version shows them.",
       "Note which genre has more of each.",
       "Write one sentence about what this tells you about register."
     ], write:"What I searched… the numbers I saw… my sentence…"}
    ],
    proof:"A list of spoken features with formal rewrites, and a one-sentence note on what a COCA search showed about register."
   },
   read:[
    {book:"eling", where:"The Language Variation and Change chapter, section “Language varies”", note:"Background reading on how language varies by situation, as speech and writing do."}
   ]
  }
  ],
  checkpoint:["e5u11-q01","e5u11-q03","e5u11-q07","e5u11-q11","e5u11-q14","e5u11-q19","e5u11-q22","e5u11-q25","e5u11-q29","e5u11-q33","e5u11-q38","e5u11-q43"],
  cpBank:[
   Q("e5u11-cp01","e5u11-l1",1,"A learner asks why *gnaw* has a *g* that nobody says. Which answer is accurate?",2,[
     ["Writers added the *g* in the 1500s to make the word look like Latin.","Writers did add a letter to *debt* and *doubt* to make them look like Latin. The *g* in *gnaw* is older than that."],
     ["The *g* shows that the vowel after it is long.","A letter before a vowel doesn’t show that the vowel is long. Magic *e* does that, and it stands at the end of a word."],
     ["People once said the *g*; the sound was lost, but the spelling stayed.","People used to say the *g* in *gnaw*, just like the *k* in *knight*. The sound disappeared, but the letter is still there."],
     ["Noah Webster added the *g* for American readers in 1828.","Webster made spellings simpler, and *gnaw* has its *g* in UK spelling too."]]),
   Q("e5u11-cp02","e5u11-l5",2,"In a meeting, a speaker says: “Well, the budget, it’s kind of tight.” What is *the budget, it’s…*?",0,[
     ["A head: the topic comes first, then a pronoun for it.","The speaker names the topic first, *the budget*, and then uses *it* for the budget in the clause."],
     ["A tail: the topic comes after the clause.","A tail comes at the end of the sentence, as in *It’s tight, the budget.*"],
     ["A fragment: a short reply without a full clause.","The speaker does say a full clause here: *it’s kind of tight*."],
     ["A filler: a sound that gives the speaker time.","*The budget* is a noun phrase with a meaning, so it isn’t a filler. *Well* is a discourse marker."]]),
   Q("e5u11-cp03","e5u11-l1",3,"Why is the *i* in *mine* said /aɪ/, while the *i* in *machine* is said /i/?",1,[
     ["The final *e* makes the *i* long in *mine* but short in *machine*, as usual.","Both words end in *e*, so magic *e* can’t explain why they sound different."],
     ["*Mine* changed in the Vowel Shift; *machine* came later from French.","*Machine* was borrowed after the shift, and words like that often kept the vowel sounds of continental Europe."],
     ["*Mine* is the American form, and *machine* is the British form.","People say these two words the same way in GA and SSBE."],
     ["Webster respelled *mine* in 1828 to show its American sound.","The spelling of *mine* is much older than Webster, and he didn’t change it."]]),
   Q("e5u11-cp04","e5u11-l2",1,"Which is the correct *-ing* form of *swim*?",1,[
     ["*swiming*","*Swim* is stressed and ends in one vowel letter and one consonant letter, so you need to double the *m*."],
     ["*swimming*","*Swim* is stressed and ends in one vowel letter and one consonant letter, so the *m* doubles."],
     ["*swimmming*","When you double a consonant, you add only one extra letter."],
     ["*swimeing*","*Swim* has no *e* at the end, so there’s no reason to write one before *-ing*."]]),
   Q("e5u11-cp05","e5u11-l2",2,"Lena writes *occured* in a report. Which correction and reason fit?",3,[
     ["Keep *occured*: two-syllable words do not double.","*Begin* and *refer* have two syllables, and they do double. Look at the stress, not at the number of syllables."],
     ["Keep *occured*: the stress is on the first syllable.","The stress in *occur* is on the last syllable. You say *ocCUR*."],
     ["*occurred* in British English only; US writes *occured*.","US and UK writers both use *occurred*. They differ in words with *l*, such as US *traveled*."],
     ["*occurred*: the stress is on the last syllable, so the *r* doubles.","*Occur* is stressed on its last syllable, which has one vowel letter and one consonant letter at the end. So you write *occurring* and *occurred*."]]),
   Q("e5u11-cp06","e5u11-l2",2,"Your company uses US spelling. A UK colleague writes: *The organisation cancelled the programme on monday.* Which version is right?",3,[
     ["*The organisation canceled the program on Monday.*","*Organisation* is still the UK spelling here. In the US, you’d write *organization*."],
     ["*The organization canceled the programme on Monday.*","*Programme* is still the UK spelling here. In the US, you’d write *program*."],
     ["*The organization cancelled the programme on monday.*","*Cancelled* and *programme* are still UK spellings here, and days of the week need a capital letter."],
     ["*The organization canceled the program on Monday.*","This version has the US spellings *organization*, *canceled* with one *l*, and *program*. *Monday* gets a capital because it’s a day of the week."]]),
   Q("e5u11-cp07","e5u11-l3",1,"Which sentence uses a colon correctly?",1,[
     ["*You need: a pen and some paper.*","*You need* isn’t a full clause, and there should be one before a colon."],
     ["*Bring two things: a pen and some paper.*","*Bring two things* is a full clause, so the colon after it can introduce the list."],
     ["*Because it rained: we stayed at home.*","*Because it rained* isn’t a full clause. After an opening like this, you’d normally use a comma."],
     ["*She asked for: tea, rice and bread.*","This colon separates the verb *asked for* from its object. You don’t need any mark there."]]),
   Q("e5u11-cp08","e5u11-l3",2,"A news writer follows AP style. How should she write this list?",0,[
     ["*We sold cakes, cookies and pies.*","AP style generally leaves out the comma before *and*, unless the list would be unclear without it."],
     ["*We sold cakes, cookies, and pies.*","This list has the serial comma before *and*, as in Chicago and APA style."],
     ["*We sold cakes cookies and pies.*","Every style needs commas between the items in a list."],
     ["*We sold cakes, cookies, and, pies.*","No style puts a comma after the *and* in a list."]]),
   Q("e5u11-cp09","e5u11-l4",3,"A US student writes: *My teacher called it “easy”, but its not.* What needs to change?",2,[
     ["Only *its*: write *it’s*. The comma is fine outside the marks.","The comma isn’t fine there. In US style, it goes inside the closing marks."],
     ["Only the comma: move it inside. *Its* is correct here.","*Its* is the possessive. The student means *it is not*, so you need *it’s*."],
     ["Move the comma inside the marks, and write *it’s*.","US style puts the comma inside the marks, and *it is* becomes *it’s*: *“easy,” but it’s not.*"],
     ["Use single marks, and write *its’*.","US style uses double marks, and *its’* is never a correct form."]]),
   Q("e5u11-cp10","e5u11-l4",2,"The Garcia family owns one car. Which sentence is correct?",0,[
     ["*The Garcias’ car is new.*","The whole family is *the Garcias*. That plural ends in *-s*, so you add only an apostrophe."],
     ["*The Garcia’s car is new.*","*The Garcia’s* sounds as if one person is called “the Garcia.” The car belongs to a family, so the name must be plural."],
     ["*The Garcias car is new.*","The car belongs to the family, and you need an apostrophe to show that."],
     ["*The Garcias’s car is new.*","*Garcias* is a plural that ends in *-s*, so you add the apostrophe without another *s*."]]),
   Q("e5u11-cp11","e5u11-l4",3,"A blog uses sentence case for headings. Which heading fits its style?",2,[
     ["*Five Easy Meals for Busy Weeknights*","The main words all have a capital letter here, so this heading is in title case."],
     ["*a weekend walk around nairobi in june*","Even in sentence case, the first word and proper nouns need a capital letter. Here the proper nouns are *Nairobi* and *June*."],
     ["*Ten tips for visiting Lagos in July*","The first word has a capital letter, and so do the proper nouns *Lagos* and *July*."],
     ["*WHAT TO PACK FOR A TRIP TO PERU*","Sentence case doesn’t put whole words in capitals, and some readers may feel that you’re shouting at them."]]),
   Q("e5u11-cp12","e5u11-l5",3,"Ana writes in a report: *The survey, it shows clear results and stuff.* Which revision fits formal writing best?",3,[
     ["*The survey, it shows clear results.*","This sentence still has the head *The survey, it…*, which belongs to speech."],
     ["*The survey shows clear results and stuff.*","*And stuff* is vague. In a report, name the other results or delete the phrase."],
     ["*The survey, shows clear results.*","*The survey* is the subject and *shows* is its verb, so there shouldn’t be a comma between them."],
     ["*The survey shows clear results.*","Ana’s sentence is now one clear clause. The spoken head and the vague phrase *and stuff* are gone."]])
  ],
  bank:[
   /* ---- Lesson 1: why spelling is irregular ---- */
   Q("e5u11-q01","e5u11-l1",1,"Which statement best explains why English spelling and pronunciation often disagree?",1,[
     ["English spelling was never planned, so it is completely random.","English spelling isn’t random. Most irregular spellings have a historical reason."],
     ["Spelling became fairly fixed while pronunciation kept changing.","The letters still show older pronunciations. For example, people used to say the *k* in *knight*."],
     ["Speakers pronounce words wrongly.","Pronunciation changes naturally over time, so these speakers aren’t making a mistake."],
     ["The English alphabet has too few letters.","The number of letters plays only a small part. The history of the spelling matters more."]]),
   Q("e5u11-q02","e5u11-l1",1,"Roughly when did the Great Vowel Shift take place?",2,[
     ["In a single year, 1066.","1066 is the year of the Norman Conquest. The vowels didn’t change in a single year."],
     ["In 1476, with the first English printing press.","1476 is the year of Caxton’s press. Printing and the vowel shift are separate events."],
     ["Gradually, roughly between 1400 and 1700.","The change was slow, and some dialects changed faster than others."],
     ["After 1900, with the arrival of radio.","The shift was over long before the 20th century, so radio can’t have caused it."]]),
   Q("e5u11-q03","e5u11-l1",1,"Which of these silent letters was **added later** to look like the Latin source word?",1,[
     ["The *k* in *knee*.","People used to say the *k* in *knee*, so nobody had to add it later."],
     ["The *b* in *debt*.","Writers added the *b* so that the word looked like Latin *debitum*. English speakers never said it."],
     ["The *w* in *write*.","People used to say the *w* in *write*, so it’s an old letter."],
     ["The *g* in *gnat*.","People used to say the *g* in *gnat*, so it wasn’t added to copy Latin."]]),
   Q("e5u11-q04","e5u11-l1",1,"Who set up the first printing press in England, and in which year?",0,[
     ["William Caxton, in 1476, at Westminster.","Caxton opened his press at Westminster in 1476. In the centuries after that, printing made English spelling more stable."],
     ["Samuel Johnson, in 1755, in London.","In 1755, Johnson published his dictionary. He didn’t set up a press."],
     ["Noah Webster, in 1828.","In 1828, Webster published his American dictionary. England already had printing long before that."],
     ["Johannes Gutenberg, in 1476, in central London.","Gutenberg worked in Mainz, Germany, from about 1450, and he never had a press in England."]]),
   Q("e5u11-q05","e5u11-l1",2,"A learner says, “English spelling makes no sense.” Which answer is the most accurate and helpful?",3,[
     ["“You are right. There is no system at all, so you must memorize every word.”","This answer isn’t accurate, and it would discourage the learner."],
     ["“It is easy once you learn the alphabet and say each letter.”","This answer hides what’s really difficult about English spelling."],
     ["“It is a mistake in the language, and nobody can explain it.”","History can explain many of the strange spellings, so it’s wrong to say that nobody can."],
     ["“It looks that way, but history explains a lot, and there are patterns.”","This answer takes the learner’s problem seriously and still gives them hope. Old sounds and Latin spellings explain a lot."]]),
   Q("e5u11-q06","e5u11-l1",2,"Mei notices that *sign* and *signature* look alike though the *g* is silent in one of them. What does this show?",2,[
     ["The spelling is wrong in one of the words.","*Sign* and *signature* are both standard spellings."],
     ["Spelling only records sounds.","If spelling only recorded sounds, these two words wouldn’t look so similar."],
     ["Spelling also keeps related words visible, even when the sounds change.","Spelling is a compromise. It shows some of the sound and some of the meaning, so you can see that the two words belong together."],
     ["The word *signature* is a recent invention, so it follows newer spelling rules.","*Signature* isn’t a recent word, and its age wouldn’t explain why *sign* has a silent *g*."]]),
   Q("e5u11-q07","e5u11-l1",3,"Toby, a master’s student in Japanese linguistics who used to teach English, is asked: “Did Noah Webster invent American spelling?” Which answer is the most accurate?",1,[
     ["Yes. He invented every American spelling in his 1828 dictionary.","Many of the differences already existed or came about in other ways, so Webster can’t have invented them all."],
     ["He made some spellings, such as *color*, standard in the US.","Webster was important, but his influence had limits. Some of his bolder ideas didn’t last."],
     ["No. His dictionary had no effect on how Americans spell.","Many people used Webster’s dictionary and his spelling book, so they did have an effect."],
     ["He changed English spelling in every country, not only the US.","Webster’s influence was mostly in the US."]]),
   Q("e5u11-q08","e5u11-l1",3,"Why has English never had an official spelling reform?",0,[
     ["No body controls English spelling, and many countries use it.","English has no academy, so nobody can order a reform. A reform would also have to choose one accent for the new spellings."],
     ["Nobody has ever proposed a reform of English spelling.","People have suggested reforms for centuries, but only small changes have lasted."],
     ["English spelling is already regular, so no reform is needed.","Many English spellings are irregular, and this lesson shows why."],
     ["Johnson’s dictionary of 1755 was the official reform.","Many people used Johnson’s dictionary as a reference, but no authority had ordered a reform."]]),
   Q("e5u11-q09","e5u11-l1",2,"Why do *bite*, *meet* and *house* have letters that stand for different sounds than in Italian or Spanish?",3,[
     ["Because the words were borrowed from French after 1066.","*Bite*, *meet* and *house* are native English words."],
     ["Because English teachers changed the rules in schools.","Teachers didn’t cause this. It was a natural change in the way people spoke."],
     ["Because English scribes chose the vowel letters at random.","The scribes didn’t choose at random. At first, each vowel letter had a regular sound."],
     ["Because the Great Vowel Shift moved the sounds, not the spellings.","The Great Vowel Shift changed the way people said these words, but the spelling stayed the same."]]),
   /* ---- Lesson 2: spelling patterns ---- */
   Q("e5u11-q10","e5u11-l2",1,"What does a final silent *e* usually show in a word such as *kite*?",0,[
     ["The vowel before the consonant is long.","The *e* tells you that the *i* is long. Compare *kite* with *kit*, which has a short vowel."],
     ["The word is a verb.","A final *e* doesn’t tell you what kind of word it is. *Kite* is a noun, for example."],
     ["The word is a loanword.","The silent *e* at the end is a native English pattern, so it doesn’t point to a loanword."],
     ["The consonant before the *e* is doubled.","A final *e* doesn’t double the consonant. *Kite* has only one *t*."]]),
   Q("e5u11-q11","e5u11-l2",1,"Which is the correct *-ing* form of *begin*?",2,[
     ["*begining*","*Begin* is stressed on its last syllable and ends in one vowel and one consonant, so the *n* needs to double."],
     ["*beginnning*","When the *n* doubles, you add only one more *n*. This spelling has one too many."],
     ["*beginning*","*Begin* is stressed on its last syllable, so its final consonant doubles."],
     ["*beginin*","*Beginin* isn’t a word. The ending should be *-ing*."]]),
   Q("e5u11-q12","e5u11-l2",1,"Which pair shows the difference between *hoping* and *hopping*?",1,[
     ["*Hoping* has a short vowel, and *hopping* a long one.","You’ve mixed up the two vowels. It’s the other way around."],
     ["*Hoping* has a long vowel from *hope*, and *hopping* a short vowel from *hop*.","The double *p* in *hopping* shows that the vowel is short."],
     ["They are two spellings of the same word.","*Hoping* and *hopping* come from two different verbs."],
     ["*Hopping* is the British spelling and *hoping* the American one.","In both countries, *hoping* and *hopping* are two different words."]]),
   Q("e5u11-q13","e5u11-l2",1,"Which spelling is the American one?",0,[
     ["*neighbor*","Americans write *neighbor*, and the UK spelling is *neighbour*."],
     ["*colour*","*Colour* is the UK spelling."],
     ["*centre*","People write *centre* in the UK."],
     ["*defence*","*Defence* with a *c* is the UK spelling."]]),
   Q("e5u11-q14","e5u11-l2",2,"Which word does **not** follow the “magic *e*” pattern?",1,[
     ["*cake*","*Cake* follows the pattern, because the final *e* goes with a long vowel."],
     ["*give*","*Give* ends in *e*, but its vowel is short. It’s one of the common exceptions."],
     ["*home*","*Home* has a long vowel and a final *e*, so it follows the pattern."],
     ["*bike*","*Bike* follows the pattern, because its *i* is long."]]),
   Q("e5u11-q15","e5u11-l2",2,"Amara spells *recieve* in an email. What is the best correction and tip?",2,[
     ["*recieve* is correct, because *i* always comes before *e*.","*I* doesn’t always come before *e*. After *c*, the rule puts the *e* first, so you write *receive*."],
     ["*recieve* is correct in American English, but not in British English.","*Recieve* is a mistake in both US and UK spelling."],
     ["*receive*: “i before e, except after c” works for the *ee* sound.","The rule works for the *ee* sound (GA /i/): *i* comes before *e* after most consonants, but not after *c*. It fails in many other words."],
     ["*receve*, because the second vowel is long and unstressed.","Nobody uses the spelling *receve*. The word needs two letters for its second vowel."]]),
   Q("e5u11-q16","e5u11-l2",2,"Which sentence about *tomato* in GA and SSBE is accurate?",3,[
     ["The spelling differs in the two countries.","Both countries write *tomato*, so the spelling doesn’t differ."],
     ["The pronunciation is the same in both.","GA and SSBE speakers say the second vowel in *tomato* differently."],
     ["The spelling is the same, but GA says /təˈmɑːtəʊ/ and SSBE says /təˈmeɪtoʊ/.","The two pronunciations are the wrong way around here."],
     ["The spelling is the same; GA says /təˈmeɪtoʊ/, SSBE /təˈmɑːtəʊ/.","Everyone writes *tomato*, but the second vowel is different in the two accents."]]),
   Q("e5u11-q17","e5u11-l2",3,"Tomás writes a US report. He uses *color* and *organize* on the first page, and *centre* and *behaviour* on the second page. What is the best advice?",1,[
     ["Leave it. Most readers do not notice mixed spellings.","Many readers think a text looks careless when it mixes two spelling systems."],
     ["Choose one set, here US: *center* and *behavior*.","Tomás is writing for the US, so he should use US spelling through the whole report."],
     ["Change everything to UK spelling for consistency.","UK spelling would be consistent too, but Tomás is writing a US report."],
     ["Use only words that are spelled the same in the US and the UK.","Tomás couldn’t write a whole report that way, and he doesn’t need to."]]),
   Q("e5u11-q18","e5u11-l2",3,"A teacher says, “There are no spelling rules in English.” How would you reply most accurately?",0,[
     ["There are useful patterns, such as doubling, with some real exceptions.","Patterns such as magic *e* and doubling help you a lot. You just need to learn the exceptions as well."],
     ["The teacher is correct: English has no spelling rules at all.","English spelling has many patterns that work most of the time."],
     ["Every word follows a rule, and there are no exceptions.","Some words really are exceptions. *Give*, for example, ends in *e* but has a short vowel."],
     ["Only American English has spelling rules; British does not.","US spelling and UK spelling both have patterns."]]),
   /* ---- Lesson 3: commas and other marks ---- */
   Q("e5u11-q19","e5u11-l3",1,"What is the serial comma?",2,[
     ["A comma before a quotation, as in *He said, “Yes.”*","This comma introduces a quotation. The serial comma has a different use."],
     ["A comma after an introductory phrase, such as *After lunch,*","This comma comes after an introduction. The serial comma has a different use."],
     ["A comma before *and* or *or* in a list of three or more.","The serial comma comes before the last item in a list. Many people call it the Oxford comma."],
     ["A comma that joins two full sentences without a conjunction.","A comma like that is a mistake called a comma splice."]]),
   Q("e5u11-q20","e5u11-l3",1,"Which style guide generally uses the serial comma?",0,[
     ["Chicago Manual of Style","Chicago recommends the serial comma. AP generally leaves it out unless a list needs it to be clear."],
     ["AP Stylebook","AP generally doesn’t use the serial comma."],
     ["No style guide uses it.","Some guides do use it, for example Chicago and APA."],
     ["Only British guides use it.","US guides use the serial comma too."]]),
   Q("e5u11-q21","e5u11-l3",1,"Which sentence is correct in US style?",1,[
     ["*He said, ‘I’m ready’.*","US style uses double marks, with the period inside them."],
     ["*He said, “I’m ready.”*","US style uses double marks, and the period goes inside them."],
     ["*He said, “I’m ready”.*","The double marks are fine, but in US style the period goes inside them."],
     ["*He said “I’m ready”.*","There should be a comma after *said*, and the period should be inside the marks."]]),
   Q("e5u11-q22","e5u11-l3",2,"What is the difference in meaning between these sentences? *My brother who lives in Sendai is a pilot.* and *My brother, who lives in Sendai, is a pilot.*",2,[
     ["There is no difference; the commas are optional here.","These commas aren’t optional. The meaning changes when you add them."],
     ["The first says that I have no brother at all.","The first sentence says that I have more than one brother."],
     ["The first suggests more than one brother; the second, just one.","Without commas, *who lives in Sendai* tells you which of my brothers I mean."],
     ["The second is incorrect, because it has extra commas.","Both sentences are correct, but they mean different things."]]),
   Q("e5u11-q23","e5u11-l3",2,"Which sentence has a comma splice?",3,[
     ["*I called Mei, but she did not answer.*","This sentence joins two clauses with a comma and *but*, and that’s correct."],
     ["*After lunch, we went home.*","*After lunch* is an introduction, so the comma after it is correct."],
     ["*We bought tea, rice, and bread.*","The commas here separate the items in a list, so they’re fine."],
     ["*I will send it tomorrow, please read it.*","*I will send it tomorrow* and *please read it* are both full sentences, and there’s only a comma between them."]]),
   Q("e5u11-q24","e5u11-l3",2,"Which use of a semicolon is correct?",1,[
     ["*You need three things; a pen, paper and time.*","You introduce a list with a colon, not with a semicolon."],
     ["*I like tea; my brother prefers coffee.*","Both parts are full sentences, and their ideas are related, so a semicolon can join them."],
     ["*Dear Sam; thank you.*","After a greeting, you write a comma or a colon."],
     ["*Because I was late; I missed the bus.*","*Because I was late* isn’t a full sentence, so a semicolon can’t follow it."]]),
   Q("e5u11-q25","e5u11-l3",3,"Mariya, who studies English interpreting, writes “*Mei, likes tea.*” in a practice email. What should you tell her?",0,[
     ["Remove the comma: no comma goes between a subject and its verb.","*Mei* is the subject and *likes* is its verb, so they stay together. English commas don’t work like the Japanese 、."],
     ["The comma is correct, because *Mei* is a name.","*Mei* is a name, but that’s no reason for a comma. A subject doesn’t need one after it."],
     ["Add another comma after *likes* to balance the first one in the sentence.","A second comma would also separate the verb *likes* from its object, *tea*."],
     ["Use a semicolon instead, to show a topic.","A semicolon joins two full sentences, and *Mei* alone isn’t a sentence."]]),
   Q("e5u11-q26","e5u11-l3",3,"A company’s house style says “Use double quotation marks.” A writer trained in the UK writes: *The manager called it ‘a small problem’.* What should the editor change for a US audience?",2,[
     ["Nothing. Single marks are correct in every style.","Single marks aren’t correct in every style. US style normally uses double marks."],
     ["Change only the period; single marks are fine in US style.","The period does need to change, but so do the marks."],
     ["Use double marks and put the period inside them.","For US readers, the sentence should be *The manager called it “a small problem.”*"],
     ["Delete the quotation marks, since the words are not a quote.","The marks show that these were the manager’s words. Without them, the meaning changes."]]),
   Q("e5u11-q27","e5u11-l3",1,"Which mark is used for a range such as *pages 10–20*?",1,[
     ["A hyphen","A hyphen joins words. For a range, you need an en dash."],
     ["An en dash","You use an en dash for a range of numbers or dates."],
     ["An em dash","An em dash separates an extra idea from the rest of a sentence."],
     ["A colon","A colon introduces something, such as a list."]]),
   /* ---- Lesson 4: apostrophes and capitals ---- */
   Q("e5u11-q28","e5u11-l4",1,"What are the two main jobs of an apostrophe?",3,[
     ["To make plurals and show stress.","Plurals usually don’t have an apostrophe, and English spelling doesn’t show stress."],
     ["To mark questions and quotations.","Questions and quotations have their own marks."],
     ["To show silent letters and word origin.","An apostrophe doesn’t tell you about silent letters or where a word comes from."],
     ["To mark contractions and possession.","An apostrophe shows a contraction, as in *don’t*, or an owner, as in *Mei’s book*."]]),
   Q("e5u11-q29","e5u11-l4",1,"Which is the correct possessive for more than one student?",0,[
     ["*the students’ books*","*Students* is a plural that ends in *-s*, so you add only an apostrophe."],
     ["*the student’s books*","With the apostrophe before the *s*, the books belong to only one student."],
     ["*the students books*","You need an apostrophe to show that the books belong to the students."],
     ["*the studentses books*","English has no form *studentses*."]]),
   Q("e5u11-q30","e5u11-l4",1,"Which sentence is correct?",3,[
     ["*The cat licked it’s paws.*","*It’s* means *it is*, and that doesn’t fit before *paws*."],
     ["*Whose there?*","This question means *Who is there?*, so you need *who’s*."],
     ["*Your late again.*","This sentence means *You are late*, so you need *you’re*."],
     ["*The dog wagged its tail.*","The tail belongs to the dog, so you need the possessive *its*, which has no apostrophe."]]),
   Q("e5u11-q31","e5u11-l4",2,"Which is the correct possessive of *children*?",1,[
     ["*childrens’*","*Childrens’* isn’t standard English."],
     ["*children’s*","*Children* is a plural that doesn’t end in *-s*, so you add *’s*."],
     ["*childrens*","A possessive noun needs an apostrophe, and this one doesn’t have any."],
     ["*childrens’s*","English has no form *childrens’s*."]]),
   Q("e5u11-q32","e5u11-l4",2,"Which sentence needs a capital letter that is missing?",3,[
     ["*She is a professor.*","*Professor* is a general job title here, so it’s lowercase."],
     ["*We go north in spring.*","Directions and seasons are lowercase, so *north* and *spring* are fine."],
     ["*I study biology.*","Most school subjects are lowercase, and *biology* is one of them."],
     ["*He speaks spanish.*","Names of languages always have a capital letter, so it should be *Spanish*."]]),
   Q("e5u11-q33","e5u11-l4",2,"What does *03/04/2026* mean in US style?",1,[
     ["3 April 2026","In the UK, people would read the date this way."],
     ["March 4, 2026","US dates go in the order month/day/year."],
     ["2026 March 4","The year comes last in this date, so it isn’t in year-first order."],
     ["It is not a valid date.","The date is valid in the US and in the UK, but it means a different day in each."]]),
   Q("e5u11-q34","e5u11-l4",3,"A friend’s store sign says *Fresh egg’s*. How should you respond kindly?",2,[
     ["Tell the friend that this is a serious, embarrassing error.","Many people make this mistake, and calling it embarrassing would be harsh."],
     ["Say nothing to the friend, but mention it to other people.","Talking about your friend’s mistake with other people isn’t kind."],
     ["Say that a plural needs only *s* (*eggs*), and the mistake is common.","You explain the rule in a few words and stay kind. An apostrophe shows an owner or missing letters, and *eggs* has neither."],
     ["Say that the apostrophe is correct, because *egg* is a noun.","A normal plural doesn’t have an apostrophe, even though *egg* is a noun."]]),
   Q("e5u11-q35","e5u11-l4",3,"Kaito, a first-year undergraduate, writes a note: “Dont take other peoples food.” Which two corrections are needed?",0,[
     ["*Don’t* and *people’s*","The contraction *don’t* needs an apostrophe. *People* is an irregular plural, so it takes *’s* to show possession."],
     ["*Dont’* and *peoples’*","Both words do need an apostrophe, but not in these places."],
     ["*Do not* and *peoples*","*Do not* is fine, but *peoples* still needs an apostrophe."],
     ["Only *Don’t*","*Don’t* is right, but *peoples* needs a correction too: *people’s*."]]),
   Q("e5u11-q36","e5u11-l4",2,"Which title is in sentence case?",1,[
     ["*TIPS FOR A CALMER MORNING*","This title is all in capitals, and sentence case isn’t written like that."],
     ["*How to write a good email*","The title has no proper nouns, so only the first word has a capital letter."],
     ["*why we sleep less in summer*","This title is almost right, but the first word needs a capital letter."],
     ["*How to Plan a Better Meeting*","The main words have capital letters here, so this title is in title case."]]),
   /* ---- Lesson 5: spoken and written grammar ---- */
   Q("e5u11-q37","e5u11-l5",1,"Which pair best describes the main difference between speech and writing?",2,[
     ["Speech has no grammar of its own, and writing does.","Speech has a grammar of its own too."],
     ["Writing is always better than speech, because it is planned.","Neither one is better. Speech and writing are useful for different things."],
     ["Speech happens in real time with shared context; writing can be edited.","You speak in real time and can edit what you write, and that affects the grammar you use."],
     ["Speech is only for informal topics, and writing is for all the formal ones.","People also speak about formal topics, for example when they give a formal speech."]]),
   Q("e5u11-q38","e5u11-l5",1,"What is a *head* in spoken grammar?",0,[
     ["A noun phrase at the start that sets the topic before a clause.","The speaker names the topic first and then uses a pronoun for it, as in *My brother, he lives in Sendai.*"],
     ["A noun phrase at the end of the clause that clarifies a pronoun in it.","A noun phrase at the end of the clause is called a tail."],
     ["A filler such as *um* that gives thinking time.","A filler such as *um* is a different feature of speech. It doesn’t name a topic."],
     ["The first word of any sentence, spoken or written.","Not every first word is a head. A head is one particular pattern in spoken English."]]),
   Q("e5u11-q39","e5u11-l5",1,"Which sentence has a tail?",1,[
     ["*My sister, she works in Kobe.*","*My sister* comes before the clause, so this sentence has a head."],
     ["*It was really good, that film.*","*That film* comes after the clause and tells you what *it* means."],
     ["*Coffee?*","*Coffee?* is only a fragment, without a clause."],
     ["*The train leaves at nine.*","This is an ordinary clause with nothing added after it."]]),
   Q("e5u11-q40","e5u11-l5",2,"Which statement about *like* in speech is the most accurate?",3,[
     ["It is always a grammar error, in speech and in writing.","Linguists describe *like* as a regular feature of speech, not as an error."],
     ["It is mostly a habit of young people, who use it only in informal talk.","People of many ages and groups use *like*, not only young people."],
     ["It is not used in formal settings at all.","Speakers use *like* less in formal talk, but that doesn’t mean they never use it there."],
     ["It has several normal uses in conversation, less so in formal settings.","*Like* is a normal part of speech, and how much people use it depends on the setting."]]),
   Q("e5u11-q41","e5u11-l5",2,"Why is vague language such as *and things like that* useful in conversation?",2,[
     ["It shows that the speaker does not know the topic well.","Speakers often use these phrases because the listener shares their knowledge."],
     ["It is a sign of poor English that learners should avoid.","Vague language isn’t poor English. It’s useful in conversation."],
     ["It gives a general idea and assumes the listener understands.","The speaker doesn’t need to list everything, because the listener can guess the rest."],
     ["It makes the sentence grammatical and complete.","A sentence can be grammatical and complete without a phrase like this."]]),
   Q("e5u11-q42","e5u11-l5",2,"Which version of this message is better for a formal email? Spoken: “So, the report, it’s due like Friday and stuff.”",1,[
     ["*So, the report, it’s due like Friday and stuff.*","You’ve chosen the spoken version, and it hasn’t changed at all."],
     ["*The report is due on Friday.*","This version leaves out *so*, the head, *like* and the vague *and stuff*, so it suits a formal email."],
     ["*The report, it is due Friday.*","The head is still there: *The report, it is…*"],
     ["*Report due Friday and stuff.*","The vague phrase *and stuff* is still there."]]),
   Q("e5u11-q43","e5u11-l5",3,"A student writes in an essay: “The film, it was very good.” What is the best way to explain this to the student?",0,[
     ["“This is a spoken pattern. In an essay, write *The film was very good.*”","The student learns what the pattern is, where it belongs, and what to write in an essay instead."],
     ["“This is a serious grammar error in English. Never write it again anywhere.”","This answer is harsh, and it isn’t accurate either."],
     ["“This is perfect for an essay, so you can keep it.”","*The film, it was* sounds like speech, and a formal essay usually avoids it."],
     ["“Never use a pronoun after a noun in English.”","English has no rule like this."]]),
   Q("e5u11-q44","e5u11-l5",3,"Carter and McCarthy’s “headers and tails” (often called heads and tails) are described mainly as…",3,[
     ["rules that every speaker must follow in every conversation, formal or informal.","Nobody has to use heads and tails."],
     ["errors that are found only in the speech of learners.","Native speakers and other fluent speakers use heads and tails too."],
     ["patterns of written academic English, such as essays.","Heads and tails belong to speech, not to academic writing."],
     ["patterns of informal conversation, which become one clause in formal writing.","These patterns belong to spoken English, and they aren’t errors."]]),
   Q("e5u11-q45","e5u11-l5",2,"In the sentence *It’s really good, that café*, what does *that café* do?",1,[
     ["It names the topic before the main clause, as a head does.","A head comes first, but *that café* comes after the clause."],
     ["It names, after the clause, the thing that *it* referred to.","*That café* is a tail. It makes clear what *it* means."],
     ["It is a filler that gives the speaker time to think.","A filler is a sound such as *um*, but *that café* has a meaning."],
     ["It is a fragment that answers an earlier question.","*That café* belongs to the same sentence and adds something to the clause before it."]])
  ],
  codex:[
   {id:"english-spelling-history", title:"Why English spelling is irregular", aka:["history of English spelling","Great Vowel Shift","silent letters"], tags:["spelling","history","writing"],
    summary:"English spelling kept older pronunciations and borrowed spellings while the sounds kept changing, so letters and sounds often disagree.",
    levels:{
     starter:[
      "Spelling is like an old photograph. It shows how English sounded several hundred years ago, but the language has kept changing since then. This is why *knight* has a *k* and *gh* that we do not say.",
      "Four events shaped the spelling. Old English was written mostly with the Latin alphabet (a few early texts used runes). After 1066, French scribes added their own habits (*queen, house*). Printing arrived in England in 1476 with William Caxton, and over the next two centuries spelling became more fixed. Then dictionaries, such as Samuel Johnson’s (1755) and Noah Webster’s (1828), made the standards stronger.",
      "Meanwhile, the long vowels moved in the Great Vowel Shift, roughly between 1400 and 1700. The letters stayed. So the *i* in *bite* once stood for a sound like *ee*.",
      "Most odd spellings have a reason. Some silent letters were once pronounced (*knee, write*). Others were added later to look like Latin (*debt, doubt*)."
     ],
     builder:[
      "A useful way to explain irregular spelling is to separate three causes: a sound change after the spelling was set (*knight, bite*), a borrowed spelling (*ballet, psychology*), and a deliberate change to show origin (*debt, island*).",
      "The Great Vowel Shift was gradual, and its causes are still debated. It raised the long vowels, and the highest ones became diphthongs. Words such as *bite* (from a long /iː/), *house* (from /uː/) and *meet* (from /eː/) show the result. Because the shift was uneven across dialects, do not describe it as a single event.",
      "Spelling also keeps meaning visible. The *-ed* ending is said /t/, /d/ or /ɪd/ but written one way, so the past stays clear. *Sign* and *signature* look alike even though the *g* is said in only one.",
      "In teaching, tell learners that many oddities are explained, and use a word-history dictionary for the memorable ones. Avoid saying that English spelling is random."
     ],
     pro:[
      "Precise points. Old English spelling was fairly phonemic. Middle English had large regional variation, and Norman scribes introduced French graphemes such as *qu* for /kw/, *ou* for /uː/, and *c* for /s/. A common explanation for *o* in *love, son, come* is that scribes avoided *u* beside letters made of minims (*m, n, v, w*). William Caxton set up a press at Westminster in 1476. Printing sped the standardization, but it was not a single act, and variation continued in print for a long time. Johnson’s dictionary (1755) and Webster’s *American Dictionary of the English Language* (1828) consolidated British and American practice. Webster’s influence explains many US forms (*color, center, defense*), though some of his proposals were not adopted.",
      "Etymological respellings of the 16th century added letters to match Latin or Greek: *debt* (Latin *debitum*), *doubt* (Latin *dubitare*), and *island*, where *s* came from a false link to *isle* (Latin *insula*) although the word is native English (Old English *īgland*). Some such letters later affected pronunciation in other words (a “spelling pronunciation”), but not in *debt* and *doubt*.",
      "Caution: popular accounts sometimes attribute all irregularity to printers or to the Great Vowel Shift. Both mattered, but most irregularities have several causes. Cite a historical dictionary or an etymology source for a specific word instead of generalizing."
     ]},
    related:["spelling-patterns-english","punctuation-us-uk","spoken-and-written-english"], read:[{book:"eling", where:"The Historical Linguistics chapter, section “Phonological change”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"},{t:"Merriam-Webster", url:"https://www.merriam-webster.com/"},{t:"Oxford English Dictionary", url:"https://www.oed.com/"}], checked:"2026-11"},
   {id:"spelling-patterns-english", title:"Spelling patterns and US and UK spelling sets", aka:["magic e","doubling rule","US and UK spelling"], tags:["spelling","patterns"],
    summary:"English has real spelling patterns, such as magic e, doubling and soft c and g, each with common exceptions. US and UK spelling differ in a few regular sets.",
    levels:{
     starter:[
      "English spelling has patterns that work most of the time. *Cap* becomes *cape* with a final *e*. *Hop* becomes *hopping*, but *hope* becomes *hoping*. A *c* before *e, i* or *y* usually sounds like /s/ (*city*), and a *g* often like /dʒ/ (*gem*).",
      "Every pattern has exceptions, mostly in common old words: *have, give, get, love*. Learn the pattern and its short list of exceptions together.",
      "US and UK spelling also differ in a few regular sets: *color* and *colour*, *center* and *centre*, *organize* and *organise*, *traveling* and *travelling*."
     ],
     builder:[
      "The **-ing rule**: drop a final *e* before a vowel ending (*hoping*). Double a final consonant after one vowel letter when the last syllable is stressed (*beginning*, *referring*). Do not double when the stress is earlier (*visiting*), or after *w, x, y*.",
      "The **-tion and -sion** tendencies: *-tion* is the default for /ʃən/; *-sion* is common after consonants (*tension*), and /ʒən/ is spelled *-sion* after vowels (*vision*). *-cian* names skilled people (*musician*).",
      "The main sets that differ between US and UK spelling are *-or* and *-our*, *-ize* and *-ise* (British publishers use both), *-er* and *-re*, *-l-* and *-ll-*, *-ense* and *-ence*, and single words such as *gray* and *grey*, *program* and *programme*, and *tire* and *tyre*. Canada mixes (*colour, centre, -ize*), and Australia follows the UK in most. Choose one set and keep it."
     ],
     pro:[
      "Scope and caution. The doubling rule is stress-dependent in US English (*controlling* but *traveling*), but UK English doubles *l* after a single vowel letter whatever the stress (*travelling*). Some words vary within a country (*judgment* and *judgement*, *acknowledgment* and *acknowledgement*). Dictionaries show variants, and style guides choose among them.",
      "On *-ize/-ise*: the *-ize* spelling comes from Greek via Latin and French. In British usage, *-ise* is now the more common choice, but Oxford University Press keeps *-ize* (“Oxford spelling”). Some verbs end in *-ise* in all varieties because they are not from the Greek *-izein* source (*advertise, revise, supervise, surprise*), and *analyse* is the UK form of *analyze*.",
      "The popular rule “*i* before *e* except after *c*” is reliable only for the /iː/ sound after a consonant. It misses *weird, seize, protein, species, science*. A teacher who gives a rule should give the sound condition and the short list of exceptions.",
      "Same spelling, different accents: *schedule, tomato, vase, herb, leisure* differ between GA and SSBE and should be shown with both transcriptions, not marked as errors."
     ]},
    related:["english-spelling-history","punctuation-us-uk","apostrophes-and-capitals"], read:[{book:"eling", where:"The Morphology chapter, section “What is morphology?”"}],
    sources:[{t:"Merriam-Webster", url:"https://www.merriam-webster.com/"},{t:"Cambridge Dictionary", url:"https://dictionary.cambridge.org/"},{t:"Oxford English Dictionary", url:"https://www.oed.com/"}], checked:"2026-11"},
   {id:"punctuation-us-uk", title:"Commas, quotation marks and other punctuation (US and UK)", aka:["serial comma","Oxford comma","quotation marks","semicolon"], tags:["punctuation","style"],
    summary:"Commas follow sentence structure and can change meaning; the serial comma and quotation style are style choices that differ in US and UK practice.",
    levels:{
     starter:[
      "A comma follows the grammar of a sentence. It separates list items, follows an introduction, comes before *and* or *but* when two full clauses are joined, and sets apart extra information. It does not mark a breath.",
      "Commas can change meaning: *My sister who lives in Nara is a nurse* (I have more than one sister) is different from *My sister, who lives in Nara, is a nurse* (I have one).",
      "In US style, quotation marks are double and periods and commas go inside: *She said, “I’m tired.”* In UK style, single marks are common, and the period goes outside when it is not part of the quotation: *He called it ‘a small problem’.*"
     ],
     builder:[
      "The serial comma (the comma before *and* in a list) is a style choice. Chicago and APA use it. AP news style generally does not, except for clarity. Pick one style and be consistent. Check a list for ambiguity, as in *We thank our parents, Sam and Dr. Rivera.*",
      "A semicolon joins two related full sentences or separates list items that contain commas. A colon follows a full clause and introduces a list, an explanation or a quotation. A hyphen joins words in a compound adjective (*a well-known author*). An en dash marks a range (*10–20*). An em dash sets off a break or an aside.",
      "Do not join two full sentences with only a comma (a comma splice). Do not put a comma between a subject and its verb."
     ],
     pro:[
      "Details to know when you explain or edit. US practice places periods and commas inside closing quotation marks regardless of logic. Question marks and exclamation marks go inside when they belong to the quoted matter, outside when they belong to the whole sentence. Colons and semicolons go outside. UK practice varies by publisher: single quotation marks with “logical” placement are common, but some British publishers use double marks.",
      "On the serial comma, a 2017 US appeals court decision in a Maine overtime dispute (*O’Connor v. Oakhurst Dairy*, First Circuit) turned on a list with no serial comma, which the court found ambiguous. This is a famous illustration, not evidence that one style is correct.",
      "On the capitalization after a colon, styles differ. AP, APA and current Chicago capitalize the first word when one full sentence follows a colon. Many UK styles do not. A learner or writer should follow the target publication’s guide."
     ]},
    related:["english-spelling-history","apostrophes-and-capitals","spoken-and-written-english"], read:[{book:"eling", where:"The Syntax chapter, section “Structure within the sentence: Phrases, heads, and selection”"}],
    sources:[{t:"The Chicago Manual of Style Online", url:"https://www.chicagomanualofstyle.org/"},{t:"APA Style", url:"https://apastyle.apa.org/"},{t:"Purdue Online Writing Lab", url:"https://owl.purdue.edu/owl/"}], checked:"2026-11"},
   {id:"apostrophes-and-capitals", title:"Apostrophes and capital letters", aka:["possessives","its and it’s","greengrocer’s apostrophe","title case","sentence case"], tags:["punctuation","capitalization"],
    summary:"The apostrophe marks missing letters and possession, never a plain plural; capital letters follow rules for names, titles and headings that depend on style.",
    levels:{
     starter:[
      "An apostrophe has two jobs. It shows missing letters (*it’s* for *it is*) and it shows possession (*the student’s book*). It does not make plurals. The sign *Apple’s 50p* is called a greengrocer’s apostrophe, and it is a very common error.",
      "For a possessive, first write the noun in the form that you mean, then add *’s*. If the plural already ends in *-s*, add only the apostrophe: *the students’ books*. For irregular plurals, add *’s*: *the children’s toys*.",
      "*Its, hers, ours, yours, theirs* and *whose* never take an apostrophe.",
      "Capitalize names, days, months, languages and nationalities, and the pronoun *I*."
     ],
     builder:[
      "Use the full-words test for *it’s, who’s, you’re, they’re*. Replace the word with the full form. If the sentence still works, use the apostrophe.",
      "Names ending in *s* vary: Chicago writes *James’s book*, and AP writes *James’ book*. Family names have no apostrophe in the plural (*the Smiths*) and one in the possessive (*the Smiths’ house*).",
      "Title case capitalizes the main words, and sentence case only the first word and proper nouns. Chicago (18th edition) lowercases prepositions of four letters or fewer and capitalizes longer ones, and AP capitalizes prepositions and conjunctions of four or more letters. US dates are month/day/year, and UK dates are day/month/year, so write the month in words for international readers."
     ],
     pro:[
      "Edge cases. Plurals of single lowercase letters often take an apostrophe (*p’s and q’s*) to avoid confusion, but plurals of years and abbreviations usually do not in Chicago style (*the 1990s, CDs*). Joint possession takes one *’s* (*Tom and Mei’s house*), separate possession takes two.",
      "The English possessive *’s* is a clitic that attaches to the end of a noun phrase (*the King of England’s hat*), not only to a noun. This is one reason that *its* has no apostrophe: it is a possessive determiner and not a noun with a clitic.",
      "Abbreviations: US style puts a period after *Mr., Mrs., Dr.*, and UK style often does not (*Mr, Dr*). Style guides disagree on details, so check the guide used by the reader or publication."
     ]},
    related:["punctuation-us-uk","spelling-patterns-english","spoken-and-written-english"], read:[{book:"eling", where:"The Morphology chapter, section “What is morphology?”"}],
    sources:[{t:"The Chicago Manual of Style Online", url:"https://www.chicagomanualofstyle.org/"},{t:"Merriam-Webster", url:"https://www.merriam-webster.com/"},{t:"Purdue Online Writing Lab", url:"https://owl.purdue.edu/owl/"}], checked:"2026-11"},
   {id:"spoken-and-written-english", title:"Spoken and written grammar", aka:["spoken grammar","heads and tails","vague language","discourse markers"], tags:["speech","writing","register"],
    summary:"Speech and writing follow different norms; spoken features such as fragments, markers, vague language, heads and tails are normal, and each fits its setting.",
    levels:{
     starter:[
      "People speak and write English in different ways, because the conditions are different. Speech happens in real time with a listener who shares the place. Writing can be planned and edited for a reader who is far away.",
      "Normal features of speech include fragments (*Coffee?*), fillers (*um*), markers (*well, anyway*), vague language (*and stuff*), and *like*. None of them is bad grammar. They are part of how speech works.",
      "When you write, choose a register to suit the reader. A message to a friend, an email to a teacher and an essay need different choices."
     ],
     builder:[
      "Carter and McCarthy, in their *Cambridge Grammar of English*, describe *headers* (often called *heads*) and *tails* in conversation. A head names a topic first (*That café on the corner, have you been there?*). A tail adds a noun phrase at the end (*It was good, that film.*). They are informal speech patterns, and in a formal text they usually become one clause.",
      "Discourse markers manage talk. Vague language is a resource that signals shared knowledge or softens a statement. Both are common and have real jobs.",
      "A Japanese comparison: spoken Japanese can put the comment first and the topic after (*Oishii yo, kore*), a pattern called *tōchi*. Speech everywhere is “looser” in its own way."
     ],
     pro:[
      "Evidence and caution. Studies based on large collections of real English, such as the grammar by Biber and colleagues and the spoken-grammar work of Carter and McCarthy, show tendencies: conversation uses more pronouns and short clauses, and academic prose more complex noun phrases. These are tendencies for text types, not rules, and individual speakers and writers vary.",
      "Do not overclaim about heads and tails. They are well described in informal spoken English, but their frequency depends on the texts studied and the speakers, and they are not obligatory for learners. Teaching them helps learners understand speech, but most learners don’t need to use them.",
      "For feedback, separate grammar from register. A spoken pattern in an essay is a register mismatch. Show the learner the formal version and when each one fits."
     ]},
    related:["punctuation-us-uk","english-spelling-history","apostrophes-and-capitals"], read:[{book:"eling", where:"The Language Variation and Change chapter, section “Language varies”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"},{t:"Cambridge University Press", url:"https://www.cambridge.org/"},{t:"Cambridge Dictionary", url:"https://dictionary.cambridge.org/"}], checked:"2026-11"}
  ],
  terms:[
   {id:"hew-orthography", term:"Orthography", def:"The writing system of a language: its letters, spelling rules and punctuation conventions.", codex:"english-spelling-history"},
   {id:"hew-great-vowel-shift", term:"Great Vowel Shift", def:"A gradual change in the long vowels of English, roughly between 1400 and 1700. Spelling stayed the same, so letters such as *i* in *bite* no longer match the old sound.", codex:"english-spelling-history"},
   {id:"hew-silent-letter", term:"Silent letter", def:"A letter that is written but not said, such as the *k* in *knee* or the *b* in *debt*. Some were once pronounced and some were added later.", codex:"english-spelling-history"},
   {id:"hew-etymology", term:"Etymology", def:"The history of a word: where it comes from and how its form and meaning changed.", codex:"english-spelling-history"},
   {id:"hew-spelling-pattern", term:"Spelling pattern", def:"A regular link between letters and sounds or between a word and its ending, such as the magic *e* pattern. Most patterns have a few common exceptions.", codex:"spelling-patterns-english"},
   {id:"hew-serial-comma", term:"Serial comma", def:"The comma before *and* or *or* in a list of three or more items. Also called the Oxford comma. Using it is a style choice.", codex:"punctuation-us-uk"},
   {id:"hew-semicolon", term:"Semicolon", def:"A mark (;) that joins two closely related full sentences, or separates list items that contain commas.", codex:"punctuation-us-uk"},
   {id:"hew-apostrophe", term:"Apostrophe", def:"The mark (’) that shows missing letters in a contraction and possession in a noun. It is not used for ordinary plurals.", codex:"apostrophes-and-capitals"},
   {id:"hew-contraction", term:"Contraction", def:"A short form of two words with an apostrophe for the missing letters, such as *it’s* for *it is* and *don’t* for *do not*.", codex:"apostrophes-and-capitals"},
   {id:"hew-possessive", term:"Possessive", def:"A form that shows who owns or has something, such as *the student’s book* or *hers*. Nouns add *’s* or an apostrophe. Pronouns have special forms without an apostrophe.", codex:"apostrophes-and-capitals"},
   {id:"hew-homophone", term:"Homophone", def:"A word that sounds the same as another word but is spelled differently, such as *its* and *it’s*, or *their* and *there*.", codex:"apostrophes-and-capitals"},
   {id:"hew-proper-noun", term:"Proper noun", def:"A noun that names a particular person, place or thing, such as *Nara* or *Monday*. In English it begins with a capital letter.", codex:"apostrophes-and-capitals"},
   {id:"hew-title-case", term:"Title case", def:"A style for titles that capitalizes the main words. The rules for small words differ between style guides.", codex:"apostrophes-and-capitals"},
   {id:"hew-sentence-case", term:"Sentence case", def:"A style for titles and headings that capitalizes only the first word and proper nouns (and, in many styles, the first word after a colon).", codex:"apostrophes-and-capitals"},
   {id:"hew-discourse-marker", term:"Discourse marker", def:"A word or phrase such as *well, so* or *anyway* that organizes a conversation or shows an attitude. It adds little to the main meaning.", codex:"spoken-and-written-english"},
   {id:"hew-heads-tails", term:"Heads and tails", def:"A noun phrase said before a clause (head: *My sister, she…*) or after it (tail: *…that restaurant*), common in conversation.", codex:"spoken-and-written-english"},
   {id:"hew-ellipsis", term:"Ellipsis", def:"Leaving out words the listener can supply, such as the subject in *Seen it*.", codex:"spoken-and-written-english"},
   {id:"hew-vague-language", term:"Vague language", def:"Words such as *and stuff, or something* and *kind of* that give a general idea and show shared knowledge. It is normal and useful in speech.", codex:"spoken-and-written-english"}
  ]
});
})();
