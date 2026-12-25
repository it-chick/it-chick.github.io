(function(){
/* World Englishes · Unit 5 (e6u5) · South and Southeast Asia */
/* Helpers that only save typing: Q builds a bank question (correct option at index k), M builds an mcq exercise. */
function Q(id, lesson, level, q, k, opts){ return {id:id, lesson:lesson, level:level, q:q, options:opts.map(function(o, i){ var r = {t:o[0], why:o[1].length < 12 ? o[1] + " This matches the lesson." : o[1]}; if (i === k) r.ok = true; return r; })}; }
function M(id, q, k, opts, extra){ var e = {id:id, type:"mcq", q:q, options:opts.map(function(o, i){ var r = {t:o[0], why:o[1]}; if (i === k) r.ok = true; return r; })}; if (extra) for (var p in extra) e[p] = extra[p]; return e; }
ICA.addUnit({
  id:"e6u5", track:"e6", n:5, title:"South and Southeast Asia", icon:"🌏",
  blurb:"English is used every day in India, Pakistan, Sri Lanka, Bangladesh, Singapore, the Philippines and Malaysia, and in each place it has grown into its own system. This unit covers Indian English, the English of the rest of South Asia, Singapore English and its particles, Philippine English and Taglish, and Malaysian English. You hear 11 real speakers from 11 places. The last lesson is a listening lab on intelligibility, and it does not rank anyone.",
  goals:[
    "Describe Indian English: its history in brief, its official role, and its sounds, grammar and words, as features of a variety",
    "Compare English in Pakistan, Sri Lanka, Bangladesh and Nepal, and say why no single description fits them all",
    "Explain Standard and Colloquial Singapore English, the particles, and two models of the continuum between them",
    "Describe Philippine English, Taglish, Malaysian English and school language policy, with correct dates",
    "Use intelligibility, comprehensibility and interpretability to listen across Englishes, and describe a speaker without ranking"
  ],
  read:[
    {book:"eling", where:"Chapter 10, Language Variation and Change, sections 10.2 “Language varies” and 10.6 “Sociolinguistic correlations: Place”; Chapter 3, Phonetics, sections 3.5 “Describing vowels” and 3.12 “Tone and intonation”", note:"Read the Chapter 10 sections after Lessons 1 and 2, and section 3.12 before the listening lab. The book is written for linguistics students and is not about Asia, so take it slowly."}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"e6u5-l1", title:"Indian English", minutes:55,
   hook:{q:"An email from a colleague in India says, “Please prepone the meeting.” What does *prepone* mean?", options:["To cancel the meeting","To move the meeting to an earlier time","To move the meeting to a later time","To make the meeting longer"], answer:1, reveal:"**To move it earlier.** *Prepone* is the opposite of *postpone*, and it is a regular word of Indian English. Many large dictionaries list it."},
   goals:[
     "Describe the official role of English in India, in careful words, and say who uses it",
     "Explain Kachru’s (1983) idea that Indian English is a nativized variety",
     "Describe retroflex sounds and other tendencies in pronunciation, with a hedge",
     "Give grammar features of Indian English that research documents, and say why they are features and not errors",
     "Use words such as *prepone*, *lakh*, *crore*, *do the needful* and *timepass*, and read numbers in lakh and crore"
   ],
   learn:[
    {h:"English in India today", body:[
      {lead:"In India, English is one language among many, and for millions of people it is part of daily life."},
      "India has a very large number of languages. The Constitution lists 22 of them in its Eighth Schedule, and people speak many more. Most Indians use more than one language every day. English is a language that they often learn at school and then use at work, in higher education and in national media.",
      "The official role of English is described in the Constitution of 1950. It named Hindi in the Devanagari script as the official language of the Union. It also allowed English to continue for official use for 15 years. Many people, especially in the south, did not want Hindi to replace English. The Official Languages Act of 1963 let English continue as an additional official language after 1965. An amendment in 1967 says that this can end only if every state that has not adopted Hindi, and both houses of Parliament, pass resolutions to end it. The legal details are complex, so check an official source before you quote them. States also have their own official languages.",
      "How many people use English? The Census of India of 2011 recorded English as the first language of a very small share of people, and as a second or third language of many more. In total, about one person in ten (about 10.6 percent) reported English as one of their languages. These numbers are self-reports, and estimates vary with the question that is asked. Most users of English in India are multilingual, so they are not “learners” who lack something. In Kachru’s model, India is in the [[we-outer-circle|outer circle]]. You can read about the model in {{we-kachru-circles}}."
    ]},
    {h:"A short history", body:[
      {lead:"English came to India through trade, then rule, and then schools."},
      "The East India Company began to trade on the coast in the early 1600s, and British rule grew over the next two centuries. Unit 2 tells this story in full, and {{we-second-diaspora}} gives the dates. Three dates matter here. In 1835, Thomas Macaulay wrote his *Minute on Indian Education*, and the government chose to spend its education money on teaching English. In 1857, the first universities opened in Calcutta, Bombay and Madras. In 1947, India became independent.",
      "After independence, India kept English for many tasks. The reasons were practical. English was already the language of the law, of higher education and of the civil service. It also gave people from different language areas a shared language, and it was not the first language of one large regional group. So English did not leave with the British. It became a language that Indians use, with Indian speakers as its main community."
    ]},
    {h:"Kachru and the Indianization of English", body:[
      {lead:"Braj Kachru was an Indian linguist who argued that Indian English is a variety in its own right."},
      "In his book *The Indianization of English: The English Language in India* (1983), Kachru described how English in India took on Indian forms, meanings and ways of speaking. Unit 2 calls this process [[we-nativization]]. Words, sounds and grammar from Indian languages entered English, and Indian writers used English for Indian life. Kachru also described a [[we-cline-of-bilingualism|cline of bilingualism]]: a scale from users with a little English to users who are very skilled in it. The scale is a reminder that users of English in India differ in skill, as users of any language do.",
      "The main idea is simple. If educated speakers in a community use a feature regularly, it is part of the variety. It is not a failed copy of another variety. This idea is the reason why this course says *feature* and not *mistake*. A feature is a pattern that is [[we-feature|systematic, shared and used by proficient speakers]]."
    ]},
    {h:"Sounds: tendencies, not rules", body:[
      {lead:"Indian English has many regional accents, and a few tendencies are often described."},
      "India has many first languages, and each one shapes the English of its speakers. A speaker whose first language is Tamil can sound different from one whose first language is Hindi or Bengali. So there is no single Indian accent. The following tendencies are described in the research (for example in Sailaja’s 2009 book *Indian English*), and each one applies to some speakers and not to others.",
      {list:[
        "**Retroflex /t/ and /d/.** Many speakers make /t/ and /d/ with the tip of the tongue curled back toward the roof of the mouth. A [[we-retroflex|retroflex]] sound is made this way. Many Indian languages have retroflex consonants, and English /t/ and /d/ are close to them.",
        "**/θ/ and /ð/.** Many speakers use a dental stop for the *th* of *thin* and *this*. The tongue touches the back of the upper teeth.",
        "**/v/ and /w/.** Many Indian languages do not separate these two sounds. For many speakers of Indian English, *vet* and *wet* have the same first sound, often a sound between /v/ and /w/. Other speakers keep the two apart.",
        "**The *r* sound.** Reports differ. Many speakers pronounce the *r* after a vowel, and some do not. The pattern depends on the speaker and the region.",
        "**Rhythm.** Many descriptions say that Indian English is more [[stress-timing|syllable-timed]] than General American. Unit 3 of How English Works explains that these labels describe tendencies and that researchers still debate them."
      ]},
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="18" text-anchor="middle">Two ways to make /t/ (side view)</text><rect class="d-sage" x="20" y="30" width="300" height="120" rx="8" stroke-width="2"/><text x="170" y="50" text-anchor="middle">Alveolar /t/ (typical in GA)</text><path class="d-ink" d="M50 70Q150 62 290 84" fill="none" stroke-width="2"/><path class="d-lup" d="M60 128Q130 120 190 100Q215 90 225 84Q215 104 200 118Q130 140 60 128Z" stroke-width="2"/><text class="s" x="228" y="100">tip at the ridge</text><text class="s" x="228" y="116">behind the teeth</text><rect class="d-gold" x="20" y="162" width="300" height="120" rx="8" stroke-width="2"/><text x="170" y="182" text-anchor="middle">Retroflex /t/ (often described)</text><path class="d-ink" d="M50 202Q150 194 290 216" fill="none" stroke-width="2"/><path class="d-lup" d="M60 260Q130 252 190 236Q235 224 262 212Q250 232 220 244Q130 272 60 260Z" stroke-width="2"/><text class="s" x="52" y="222">teeth</text><text class="s" x="232" y="252">tip curled back</text></svg>', alt:"Two side views of the mouth, one above the other. In the first, the tongue tip touches the ridge behind the upper teeth. In the second, the tongue tip is curled back toward the roof of the mouth.", cap:"A simplified picture of the tongue. Real mouths are not this neat, and the difference is a matter of degree."},
      {ex:"Listen to a speaker from Mumbai reading the “Please call Stella” paragraph. The archive says that this speaker’s first language is English, that the speaker also uses Hindi-Urdu, and that the speaker has lived in India and the US. Notice the /t/ in *Stella* and *Wednesday*, and the *th* in *thick* and *these*. Do you hear the tongue touching the ridge, or further back? There is no single right answer. One speaker is one person.", label:"Listen: Mumbai", listen:"e6u5-l1-a1"},
      {ex:"A speaker from Chennai. The archive says that Tamil is the first language, that English came at school from age five, and that the speaker has spent two months in the US. Notice the same words. Then compare the speaker with Mumbai, and describe what is alike and what differs.", label:"Listen: Chennai", listen:"e6u5-l1-a2"},
      {ex:"A speaker from Thiruvananthapuram, Kerala (the archive uses the older name, Trivandrum). The first language is Malayalam, English came at school from age five, and the speaker has lived in the US for four and a half years. The paragraph is a reading, so it shows pronunciation only. Notice the *r* in *store* and *her*. Describe it in plain words.", label:"Listen: Thiruvananthapuram", listen:"e6u5-l1-a3"},
      {tip:"A speaker who says that Tamil is their first language is still a user of Indian English. In India, English is often learned at school and then used every day, so a person can be a full user of English without having it as the first language."}
    ]},
    {h:"Grammar: features that research documents", body:[
      {lead:"eWAVE (the [[we-ewave|electronic World Atlas of Varieties of English]]) lists many grammar features of Indian English. Here are four that descriptions of Indian English often mention."},
      "These patterns are reported for Indian English, and they are most common in speech. Educated speakers also write standard English, and many choose a different pattern in a formal letter. A speaker has a [[we-repertoire|repertoire]], and the choice depends on the setting.",
      {table:[["Feature","Example","Note"],["[[we-stative-progressive|Progressive with stative verbs]]","*She is knowing the answer.*","Also found in other varieties. *I’m loving this song* is common in the US."],["[[we-invariant-tag|Invariant tag]] *isn’t it?*","*You are coming tomorrow, isn’t it?*","One tag for every sentence. London English has *innit*."],["Emphatic *only*","*I live here only.* (right here)","It puts focus on the word before it."],["Emphatic *itself*","*He came yesterday itself.* (as early as yesterday)","It also puts focus on a time or place."]]},
      "Look at the first row. Standard English uses the simple present with verbs such as *know*, *have* and *love*, as in *She knows the answer.* But the progressive also appears with these verbs in many varieties, and in Indian English it is common. The pattern is regular. It is not random, and it is not a sign of weak English.",
      "How can you tell a feature from an error? Ask three questions. Is it systematic? Is it shared by a community? Do proficient speakers use it? If the answers are yes, linguists call it a feature of the variety. A slip that one person makes once, and corrects, is an error in that person’s speech."
    ]},
    {h:"Words and numbers", body:[
      {lead:"Indian English has its own words, and many come from Indian languages."},
      {table:[["Word","Meaning","Note"],["*prepone*","move to an earlier time","Formed on the pattern of *postpone*."],["*lakh*","100,000","From Hindi. Used in much of South Asia."],["*crore*","10,000,000 (100 lakh)","From Hindi."],["*do the needful*","do what is necessary","Common in formal letters. Some find it old-fashioned."],["*timepass*","an activity to pass the time, or light entertainment","Informal."]]},
      "*Lakh* and *crore* come with their own way of writing big numbers. Indian numbering, counting from the right, puts the first comma after three digits and then a comma after every two. So 1,234,567 is written 12,34,567, and it is read as “twelve lakh thirty-four thousand five hundred sixty-seven”. Learn to read both systems, because you meet them in Indian newspapers, prices and reports.",
      "A writer who sends a message abroad can choose to explain a local word, or to use a plainer one. Readers who know *do the needful* understand it at once. Readers who do not may need a clearer request, such as “please send me the file”. This is a matter of accommodation. It is not a correction. We look at accommodation in Unit 8."
    ]},
    {h:"What to remember", body:[
      "Indian English is a family of Englishes, and its speakers include people who learned English first and people who learned Hindi, Tamil, Bengali or another language first. It has an official role beside Hindi, a long history in schools, and features of sound, grammar and vocabulary that research describes.",
      {key:"A feature is a regular pattern that educated speakers share. Retroflex sounds, the *isn’t it?* tag, *prepone* and *crore* are features of Indian English. They are not mistakes, and no single speaker shows all of them."}
    ]}
   ],
   try:[
    M("e6u5-l1-x1","Which statement about English in India is the most accurate?",1,[
      ["English is the first language of most Indians.","Census figures show that only a very small share of Indians report English as their first language."],
      ["English has an official role beside Hindi, and its users also speak other languages.","People use English in education and business, and most of them are multilingual. The 1963 Act let English continue as an additional official language."],
      ["English is used only by people who were born in the inner circle and moved to India.","Most people who use English in India were born there."],
      ["English is spoken in India only in the cities of the south.","People use English in many parts of India. The south is where the debate about Hindi was strongest."]
    ]),
    {id:"e6u5-l1-x2", type:"sort", q:"Is each item a feature of sound, a feature of grammar, or a word?", buckets:["Sound","Grammar","Word"], items:[
      {t:"Retroflex /t/ and /d/", b:0, why:"“Retroflex” tells you how a consonant is made, so this is a feature of sound."},
      {t:"The tag *isn’t it?* for every sentence", b:1, why:"A tag is part of how a sentence is built, so it belongs to grammar."},
      {t:"*prepone*", b:2, why:"*Prepone* is a single word with a clear meaning."},
      {t:"A progressive with a stative verb, as in *She is knowing*", b:1, why:"*She is knowing* is about choosing a verb form, so it’s a feature of grammar."},
      {t:"*crore*", b:2, why:"*Crore* is a word for a number."},
      {t:"/v/ and /w/ as one sound for some speakers", b:0, why:"/v/ and /w/ are consonants, so this is a feature of sound."},
      {t:"Emphatic *only*, as in *I live here only*", b:1, why:"*Only* shows where the focus of the sentence is. This pattern belongs to grammar."},
      {t:"*timepass*", b:2, why:"*Timepass* is a word with a local meaning."}
    ]},
    {id:"e6u5-l1-x3", type:"order", q:"Put these events in the order in which they happened, from earliest to latest.", items:[
      {t:"Macaulay writes his *Minute on Indian Education* (1835)", why:"Macaulay wrote his Minute in 1835, before everything else in the list."},
      {t:"The first universities open in Calcutta, Bombay and Madras (1857)", why:"The universities opened in 1857, 22 years after the Minute."},
      {t:"India becomes independent (1947)", why:"India’s independence in 1947 ended British rule."},
      {t:"The Constitution of India takes effect (1950)", why:"The Constitution began to work in 1950, three years after independence."},
      {t:"Parliament passes the Official Languages Act (1963)", why:"The Act of 1963 allowed English to continue after the first 15 years."},
      {t:"Kachru publishes *The Indianization of English* (1983)", why:"Kachru’s book came out in 1983, so it’s the last one in the list."}
    ]},
    {id:"e6u5-l1-x4", type:"match", q:"Match each term to its meaning.", pairs:[
      ["Retroflex","A sound made with the tongue tip curled back","Many Indian languages have retroflex consonants."],
      ["*prepone*","To move to an earlier time","*Prepone* follows the pattern of *postpone*."],
      ["*lakh*","100,000","People use *lakh* in much of South Asia."],
      ["*crore*","10,000,000","One *crore* equals 100 lakh."],
      ["*do the needful*","To do what is necessary","*Do the needful* is common in formal writing."]
    ]},
    {id:"e6u5-l1-x5", type:"spot", q:"A student wrote these notes after Lesson 1. Tap each statement that is **wrong or misleading**.", ask:"wrong or misleading", parts:[
      "“", {t:"Indian English has one accent, the same for the whole country.", flag:true, why:"India has many first languages and regions, and English there has many accents."}, " ", {t:"The tag *isn’t it?* is documented in eWAVE as a feature of Indian English.", flag:false, why:"This is one of the features that eWAVE lists for Indian English."}, " ", {t:"A person whose first language is Tamil is not a real user of Indian English.", flag:true, why:"In India, English is often learned at school and used every day, so a speaker with Tamil as the first language is a full user of Indian English."}, " ", {t:"A retroflex sound is made with the tongue tip curled back.", flag:false, why:"The term is defined this way."}, " ", {t:"Speakers of Indian English cannot say the sound /w/.", flag:true, why:"Some speakers use one sound for /v/ and /w/, and others keep them apart, so this overgeneralizes. A speaker who uses one sound for both may still be able to make each sound."}, "”"
    ]},
    {id:"e6u5-l1-x6", type:"number", q:"A news report says that a house costs 3.5 lakh rupees. How many rupees is that?", answer:350000, tol:0, unit:"rupees", why:"One lakh is 100,000, so 3.5 lakh is 3.5 × 100,000 = 350,000.", wrongs:[{v:35000, tol:0, why:"You may have used 10,000 for one lakh. One lakh is 100,000."},{v:3500000, tol:0, why:"You found 35 lakh. Check the decimal point: 3.5 lakh is 350,000."}], hint2:"Multiply 3.5 by 100,000."},
    M("e6u5-l1-x7","You will hear a speaker from Chennai. The archive says that Tamil is the first language and that English started at school at age five. As the lesson explains, there is no single Indian accent. Whatever you hear, which statement is the most careful?",2,[
      ["“This is how all Indian speakers sound.”","You can’t learn how a whole country speaks from one person."],
      ["“This speaker is not a real speaker of English, because Tamil is the first language.”","In India, many people learn English at school and use it every day, so this speaker is a user of Indian English."],
      ["“I can describe this one speaker, who may not match the typical patterns.”","One recording can only tell you about one speaker, and this statement doesn’t claim any more than that."],
      ["“The paragraph shows that this speaker uses the tag *isn’t it?*.”","The speaker is reading a paragraph aloud, so you can study the pronunciation but not the speaker’s own grammar."]
    ], {listen:"e6u5-l1-a4", hint:"Choose the claim that stays within the evidence. The right answer does not depend on what the speaker does."}),
    {id:"e6u5-l1-x8", type:"explain", q:"Lukas works in Germany. A colleague in India writes to him: “Please prepone the meeting to Tuesday, and kindly do the needful.” Lukas thinks the colleague made two mistakes. Explain, kindly, what is going on.", size:"3–5 sentences", prompt:"Lukas could reply that …", hint:"Think about *prepone*, *do the needful*, and the difference between a feature and a mistake.", points:["Says that prepone means to move the meeting earlier","Says that do the needful means to do what is necessary","Explains that both are regular words of Indian English, not mistakes","Suggests checking or using plainer words for a reader who does not know them"], model:"Lukas could explain that *prepone* means “move to an earlier time”, and *do the needful* means “do what is necessary”. Both are regular words in Indian English, and many educated speakers use them, so they are features of the variety and not mistakes. If Lukas is not sure, he can check, for example by asking, “Do you mean an earlier time on Tuesday?” When he writes back, he can also choose plain words that a wide range of readers know."}
   ],
   apply:{
    intro:"These tasks use free websites and your own notes. Nothing needs an account.",
    tasks:[
     {t:"Look up four words", how:[
       "Open a large online dictionary. Look up *prepone*, *lakh*, *crore* and *timepass*.",
       "For each word, write whether it is listed, and whether the dictionary labels it as Indian English or as South Asian English.",
       "Write one sentence of your own with each word that is listed."
     ], write:"prepone… lakh… crore… timepass… Listed? Labeled?"},
     {t:"Read numbers in two systems", how:[
       "Write these numbers in Indian style. Count from the right: put a comma after the first three digits and then after every two: 250000, 1500000, 20000000.",
       "Write each number in words using *lakh* or *crore*.",
       "Write one sentence that explains the difference between the two comma systems."
     ], write:"2,50,000 = 2.5 lakh… 15,00,000 = … 2,00,00,000 = …"}
    ],
    proof:"A table of four words with notes on how a dictionary lists them, and three numbers written in Indian style and in words."
   },
   read:[
    {book:"eling", where:"Chapter 10, Language Variation and Change, section 10.6 “Sociolinguistic correlations: Place”", note:"This section shows how place and speech are linked. Indian English has many regional accents, and the section helps you think about why."}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"e6u5-l2", title:"South Asia beyond India", minutes:55,
   hook:{q:"Nepal was never ruled by Britain. Yet English is widely taught and used there. Which statement is the most accurate?", options:["This is impossible, because English spreads only through colonial rule.","English can also spread through schools, trade, media and migration, without colonial rule.","English in Nepal is the first language of most people.","Nepal is in the inner circle."], answer:1, reveal:"**English can spread without colonial rule.** Nepal was not a British colony, but contact with British India, schools, media and work abroad made English widely used. Kachru’s model usually places Nepal in the expanding circle, and some scholars say that its use of English makes the line between the circles less clear."},
   goals:[
     "Compare the paths of English in Pakistan, Sri Lanka, Bangladesh and Nepal, with correct dates",
     "Explain what the South Asian countries share and where they differ, as tendencies",
     "Describe Sri Lankan English as its own scholars describe it, with a hedge",
     "Describe, in neutral words, how English and other languages are used in schools"
   ],
   learn:[
    {h:"One start, different paths", body:[
      {lead:"Pakistan, Sri Lanka and Bangladesh were all ruled by Britain, and each one now has its own language policy and its own English."},
      "Lesson 1 looked at India. In this lesson, we look at four more countries. Three of them were part of the British Empire, and the fourth was not. All four are multilingual, and in each one English has a different role. The table gives a first picture. The rows are simplified, so the text below adds detail.",
      {table:[["Country","Independence","Languages in law and policy"],["Pakistan","14 August 1947","Urdu is the national language. English may be used officially until replaced by Urdu."],["Sri Lanka","4 February 1948","Sinhala and Tamil are official languages. English is the link language."],["Bangladesh","Declared 26 March 1971","Bangla is the state language."],["Nepal","Never ruled by Britain","Nepali is the official language. Other mother tongues are national languages."]]},
      "Education is a part of all four stories, and so is the question of which language a family chooses for a child. Keep this in mind as you read: a country’s law and its daily use of English are not always the same."
    ]},
    {h:"Pakistan", body:[
      {lead:"In Pakistan, Urdu is the national language and English has a strong role in law, government, higher education and business."},
      "Pakistan became independent on 14 August 1947. The Constitution of 1973 names Urdu as the national language. Article 251 says that steps are to be taken to use Urdu for official purposes within 15 years, and that English may continue to be used for official purposes until arrangements are made to replace it with Urdu. In practice, English has stayed in many fields. Pakistan has many regional languages too, such as Punjabi, Sindhi, Pashto and Balochi, and Urdu is the first language of only a minority of people. Many more use it as a second language.",
      "Researchers have described Pakistani English as a variety with its own pronunciation, words and grammar. Its sounds and vocabulary share some tendencies with Indian English, because the two countries share a history and some languages. Mahboob and Ahmar (2004) wrote a well-known overview of its phonology. The two varieties are not the same, and the words that Pakistani English takes from Urdu and regional languages are one difference.",
      {ex:"Listen to a speaker from Islamabad. The archive says that Urdu is the first language, that English came at school from age four, and that the speaker has lived in the US for four years. Notice the *r* in *store* and *her*, and the vowel in *ask*. Describe what you hear. There is no single right answer, and one speaker is one person.", label:"Listen: Islamabad", listen:"e6u5-l2-a1"}
    ]},
    {h:"Sri Lanka", body:[
      {lead:"Sri Lanka is a small island with a long history of contact with outside powers, and its English has been described by its own scholars."},
      "Ceylon, as the island was then called, had long contact with outside powers. The Portuguese ruled coastal areas from the 1500s, and the Dutch took most of the coast in the 1600s. The kingdom of Kandy, in the center, stayed independent. Britain took the Dutch areas in 1796, and it took Kandy and ruled the whole island from 1815. Ceylon became independent on 4 February 1948, and it took the name Sri Lanka in 1972. English was the language of government and of the best-known schools.",
      "The language question was painful. In 1956, the Official Language Act, often called the Sinhala Only Act, made Sinhala the one official language. Many Tamil speakers saw this as unfair, and it was a cause of long disputes. The Thirteenth Amendment of 1987 made Sinhala and Tamil official languages, and it named English as the link language between the language communities. The word [[we-link-language|link language]] means a language that people with different first languages use to talk to each other. We saw the same idea in Unit 1, under *lingua franca*.",
      "Scholars in Sri Lanka have argued that Sri Lankan English is a variety with its own identity. Gunesekera (2005) and Meyler (2007, a dictionary of Sri Lankan English) are two well-known examples. Researchers report words from Sinhala and Tamil, and some from Portuguese and Dutch. They also report English words with a local meaning, such as *short eats* (small snacks). As in all varieties, speakers differ by first language, school and region.",
      {ex:"Listen to a speaker from Colombo. The archive says that Sinhala is the first language, that the speaker also uses Tamil, that English started at age 12, and that the speaker has lived in the US for five years. Notice the *r* and the vowels in *snack* and *ask*. Describe the sounds in plain words.", label:"Listen: Colombo", listen:"e6u5-l2-a2"}
    ]},
    {h:"Bangladesh", body:[
      {lead:"In Bangladesh, the story of the national language is also a story of English in school."},
      "Bangladesh was part of British India. From 1947 it was the eastern part of Pakistan, first called East Bengal and later East Pakistan. In 1952, students and others in Dhaka protested for Bangla to be a state language of Pakistan, and some of them were killed. This is the Language Movement, and 21 February is remembered each year as International Mother Language Day. Bangladesh declared independence on 26 March 1971, and the war ended on 16 December 1971. The Constitution says that the state language is Bangla.",
      "English is a required subject in school, and families can choose between several kinds of school, such as Bangla-medium and English-medium schools. English is used in higher education, business, law and some media. Fewer studies describe Bangladeshi English than Indian English. That is a limit of the research, so be careful with general claims.",
      {ex:"Listen to a speaker from Dhaka. The archive says that Bengali is the first language, that English started at school at age 16, and that the speaker has lived in the US for one year. Notice the same words. Describe what you hear. One speaker is one person, and one reading does not show how this person speaks in other settings.", label:"Listen: Dhaka", listen:"e6u5-l2-a3"}
    ]},
    {h:"Nepal", body:[
      {lead:"Nepal shows that English does not need a colonial past to become part of a country’s life."},
      "Britain never ruled Nepal, but the country had close contact with British India. English-medium schools, often private, became popular, and English is taught from the early years. English is also the language of much tourism, of work abroad and of the internet. Nepali is the official language, and since the 2015 Constitution all mother tongues are described as national languages. Nepal has more than a hundred languages.",
      "In Kachru’s model, Nepal is usually placed in the expanding circle, since English has no official role there. Some scholars say that its everyday use in schools and media is closer to the outer circle. The example shows that the circles are a simple model and that real countries do not always fit them (Unit 1, Lesson 4)."
    ]},
    {h:"What the countries share, and where they differ", body:[
      {lead:"A shared region gives shared tendencies, and each country adds its own."},
      "Researchers report some tendencies in several South Asian Englishes. One is the retroflex /t/ and /d/ from Lesson 1. Another is a dental stop for the *th* sounds. A third is the use of words from Urdu, Hindi, Bangla and other languages, such as *lakh*, which is used in much of the region. These tendencies are not the same in each place or for each speaker.",
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="18" text-anchor="middle">Dates in this lesson</text><line class="d-ink" x1="44" y1="34" x2="44" y2="316" stroke-width="2"/><circle class="d-sage" cx="44" cy="50" r="7" stroke-width="2"/><text x="64" y="55">1947 · Pakistan is independent</text><circle class="d-lup" cx="44" cy="88" r="7" stroke-width="2"/><text x="64" y="93">1948 · Ceylon is independent</text><circle class="d-gold" cx="44" cy="126" r="7" stroke-width="2"/><text x="64" y="131">1952 · Language Movement in Dhaka</text><circle class="d-rose" cx="44" cy="164" r="7" stroke-width="2"/><text x="64" y="169">1956 · Sinhala Only Act</text><circle class="d-sage" cx="44" cy="202" r="7" stroke-width="2"/><text x="64" y="207">1971 · Bangladesh is independent</text><circle class="d-lup" cx="44" cy="240" r="7" stroke-width="2"/><text x="64" y="245">1973 · Pakistan’s Constitution</text><circle class="d-gold" cx="44" cy="278" r="7" stroke-width="2"/><text x="64" y="283">1987 · Sri Lanka’s 13th Amendment</text><text class="s" x="64" y="306">Nepal: never ruled by Britain</text></svg>', alt:"A vertical timeline with seven dates: 1947 Pakistan is independent, 1948 Ceylon is independent, 1952 the Language Movement in Dhaka, 1956 the Sinhala Only Act, 1971 Bangladesh is independent, 1973 Pakistan’s Constitution, 1987 Sri Lanka’s 13th Amendment. A note says that Nepal was never ruled by Britain.", cap:"Key dates in this lesson. The dates of independence are the dates on which each state began to rule itself."},
      "The differences are real. The language mix is different in each country, so the contact languages are different. School systems are different, and so are the roles of English in law and government. For these reasons, do not describe a South Asian variety as “like Indian English” without saying what you mean. A careful claim names the feature and the place."
    ]},
    {h:"English and other languages in schools", body:[
      {lead:"Language in school is a topic on which people disagree, and each view has reasons."},
      "In India, the national education policy has long recommended a three-language formula, in which students study their regional language, Hindi or another language, and English. The National Education Policy of 2020 says that, wherever possible, the home language or a local language should be the medium of instruction at least until Grade 5. Education is shared between the central and state governments, so practice differs from state to state.",
      "In all the countries of this lesson, families often see English as a route to study and work. Others worry that English-medium schools usually cost more, so they may increase inequality, and that home languages can lose status. Researchers on language policy also point to evidence that children learn well in a language they know. Both concerns are real. A fair summary reports each view and the evidence for it, and it does not decide for the reader.",
      {key:"South Asian Englishes share a history and some tendencies, and they differ in law, schools and contact languages. A careful claim names the feature and the place."}
    ]}
   ],
   try:[
    M("e6u5-l2-x1","Which statement about Nepal and English is the most accurate?",1,[
      ["Nepal was a British colony until 1947, so English is an official language of the country.","Britain never ruled Nepal, and the official language there is Nepali."],
      ["Nepal was not a British colony, but English spread through schools, trade and media.","Work abroad also played a part, and Kachru’s model usually places Nepal in the expanding circle. The country shows that English can spread without colonial rule."],
      ["English is the first language of most people in Nepal.","Most people in Nepal grow up with Nepali or another local language."],
      ["English is not taught in Nepal.","Many schools in Nepal teach English, often from the early years."]
    ]),
    {id:"e6u5-l2-x2", type:"sort", q:"Which country does each fact belong to?", buckets:["Pakistan","Sri Lanka","Bangladesh"], items:[
      {t:"Article 251 says that English may be used officially until Urdu replaces it", b:0, why:"Article 251 is in Pakistan’s Constitution of 1973."},
      {t:"The Thirteenth Amendment of 1987 names English the link language", b:1, why:"Sri Lanka’s Thirteenth Amendment also made Sinhala and Tamil official languages."},
      {t:"The Language Movement of 1952 began in Dhaka", b:2, why:"Dhaka is now the capital of Bangladesh."},
      {t:"The Sinhala Only Act of 1956", b:1, why:"The Act made Sinhala the only official language of Sri Lanka, which was called Ceylon then."},
      {t:"Independence was declared on 26 March 1971", b:2, why:"Bangladesh declared independence on this date. The war ended on 16 December 1971."},
      {t:"Independence came on 14 August 1947", b:0, why:"Pakistan became independent on this date."},
      {t:"The country was called Ceylon until 1972", b:1, why:"Ceylon took the name Sri Lanka in 1972."}
    ]},
    {id:"e6u5-l2-x3", type:"order", q:"Put these events in the order in which they happened, from earliest to latest.", items:[
      {t:"Ceylon becomes independent (1948)", why:"Ceylon’s independence in 1948 is the earliest date in the list."},
      {t:"The Language Movement in Dhaka (1952)", why:"The Language Movement began in 1952, four years after Ceylon’s independence."},
      {t:"The Sinhala Only Act (1956)", why:"The Act was passed in 1956, four years after the Language Movement."},
      {t:"Bangladesh declares independence (1971)", why:"Bangladesh declared independence in 1971, 15 years after the Sinhala Only Act."},
      {t:"Sri Lanka’s Thirteenth Amendment (1987)", why:"The amendment of 1987 has the latest date in the list."}
    ]},
    {id:"e6u5-l2-x4", type:"match", q:"Match each term to its meaning.", pairs:[
      ["Link language","A language that people with different first languages use to talk to each other","Sri Lanka’s Thirteenth Amendment gives English this role."],
      ["Language Movement","The protests of 1952 for Bangla","People remember the Language Movement on 21 February."],
      ["*short eats*","Small snacks, in reports on Sri Lankan English","*Short eats* shows how people use English words in a local way."],
      ["Article 251","The part of Pakistan’s Constitution about Urdu and English","Article 251 is in the Constitution of 1973."],
      ["Expanding circle","Where English has no official role, such as Nepal in Kachru’s model","Kachru’s model puts Nepal here, but the model simplifies things."]
    ]},
    {id:"e6u5-l2-x5", type:"spot", q:"A student wrote these notes after Lesson 2. Tap each statement that is **wrong or misleading**.", ask:"wrong or misleading", parts:[
      "“", {t:"Nepal was a British colony.", flag:true, why:"Nepal was never ruled by Britain, although it had contact with British India."}, " ", {t:"Sri Lankan scholars have argued that Sri Lankan English is a variety with its own identity.", flag:false, why:"Gunesekera (2005) is one of the scholars who have argued this."}, " ", {t:"English is the first language of most people in Pakistan.", flag:true, why:"Most people in Pakistan have Urdu, Punjabi or another language as their first language."}, " ", {t:"All South Asian Englishes are the same as Indian English.", flag:true, why:"South Asian Englishes share some tendencies, but each one has its own contact languages, history and policies."}, " ", {t:"Bangladesh declared independence in 1971.", flag:false, why:"Bangladesh declared independence on 26 March 1971."}, "”"
    ]},
    {id:"e6u5-l2-x6", type:"number", q:"Ceylon became independent in 1948. Sri Lanka’s Thirteenth Amendment was passed in 1987. How many years were there between the two dates?", answer:39, tol:0, unit:"years", why:"Subtract the first year from the second: 1987 − 1948 = 39 years.", wrongs:[{v:49, tol:0, why:"Your answer is 10 years too many. Check it: 1948 + 39 = 1987."},{v:29, tol:0, why:"Your answer is 10 years too few. Check it: 1948 + 39 = 1987."}], hint2:"Subtract 1948 from 1987."},
    M("e6u5-l2-x7","You will hear a speaker from Colombo. The archive says that Sinhala is the first language, that the speaker also uses Tamil, that English started at age 12, and that the speaker has lived in the US for five years. Whatever you hear, which statement is the most careful?",3,[
      ["“This is the sound of Sri Lankan English.”","One speaker can’t stand for the English of a whole country."],
      ["“This speaker’s accent comes only from Sinhala.”","Several languages, school and later experience can all shape an accent. One recording can’t show you which of them matters."],
      ["“This speaker has spent five years in the US, so the speaker has lost the Sri Lankan accent.”","You can’t tell this from a recording, and *lost* is a judgment. A speaker can keep features from several places."],
      ["“I can describe what I hear. Many things can shape one person’s speech, so I will not claim to know the cause.”","This speaker has several languages and has lived in two countries, and a recording can’t tell you the cause of a feature. The statement only describes what you hear."]
    ], {listen:"e6u5-l2-a4", hint:"The answer does not depend on what the speaker does. Choose the claim that stays within the evidence."}),
    {id:"e6u5-l2-x8", type:"explain", q:"A classmate says, “Indian English, Pakistani English and Sri Lankan English are all the same thing, because they are all South Asian.” Give a short, fair answer.", size:"3–5 sentences", prompt:"These varieties share some things, but …", hint:"Think about shared history, shared tendencies, and what is different in each country.", points:["Says that the varieties share some history and tendencies, such as retroflex sounds or some words","Says that each country has its own language mix and contact languages","Says that law and school policy differ between the countries","Concludes that a careful claim names the feature and the place"], model:"These varieties share some history, because all three countries were part of British India or the British Empire, and they share some tendencies, such as retroflex sounds and some words. But each country has its own mix of languages, so the contact languages differ. Their policies on schools, law and official languages differ too. For this reason, a careful claim names the feature and the place, for example “Sri Lankan English has *short eats* in the reports I read”, and it does not say that all of South Asia is the same."}
   ],
   apply:{
    intro:"These tasks use free websites. Nothing needs an account.",
    tasks:[
     {t:"Make a country card", how:[
       "Choose one of the four countries in this lesson.",
       "Find its official languages on an official government page or a United Nations page. Write them down with the source.",
       "Write three sentences about the role of English there. Use *typical* or *often* where you are not sure."
     ], write:"Country… official languages… three sentences with typical or often…"},
     {t:"Compare two recordings", how:[
       "Listen again to two of the three recordings in this lesson. Choose the *r* in *store* and the vowel in *ask* as the two points to check.",
       "Write what you hear in plain words, for example “r pronounced” or “not sure”.",
       "Write one sentence that begins “I cannot conclude that … because …”."
     ], write:"Speaker A… Speaker B… I cannot conclude that…"}
    ],
    proof:"A country card with sources, and a short table of two recordings with one careful sentence about what the recordings cannot show."
   },
   read:[
    {book:"eling", where:"Chapter 10, Language Variation and Change, section 10.2 “Language varies”", note:"This section sets out why variation is regular. It helps when you compare the Englishes of neighboring countries."}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"e6u5-l3", title:"Singapore English", minutes:55,
   hook:{q:"A visitor in Singapore hears someone answer a question with just “Can!” What does this most likely mean?", options:["“I cannot do it.”","“Yes, that is possible.”","“Please say it again.”","“I do not know.”"], answer:1, reveal:"**“Yes, that is possible.”** *Can* is a full answer in colloquial Singapore English. It means yes, or it is allowed, or it is possible. *Cannot* is the matching answer for no. This is a regular feature of the variety."},
   goals:[
     "Describe the language situation in Singapore, and say what Standard and Colloquial Singapore English are",
     "Explain the continuum model (Platt 1975) and the diglossia model (Gupta 1994)",
     "Describe the particles *lah*, *leh* and *lor* with careful, hedged meanings",
     "Describe the Speak Good English Movement (2000) in neutral words, and place Singapore in Schneider’s model",
     "Say what a reading of the “Please call Stella” paragraph can and cannot show about Singapore English"
   ],
   learn:[
    {h:"A small country with many languages", body:[
      {lead:"Singapore is a small island with four official languages, and English is the one that people share."},
      "As Unit 2 explains, Stamford Raffles set up a trading post in 1819, and Singapore became independent on 9 August 1965. People came from southern China, Malaya, the Indian subcontinent and other places. Today the four official languages are English, Malay, Mandarin and Tamil, and Malay is the national language. Since the bilingual policy of 1966, children study English and a “mother tongue”, which is Mandarin, Malay or Tamil for most students.",
      "English is the main language of school, government and business. It is also the language that connects people of different backgrounds. Many families use English at home, and many use several languages. A single Singaporean can use English, a Chinese language such as Hokkien or Mandarin, and Malay or Tamil in one day. For this reason, researchers describe Singapore as a place where people have a rich [[we-repertoire|repertoire]]."
    ]},
    {h:"Two ends of a range", body:[
      {lead:"Most researchers describe two main kinds of English in Singapore: a standard one and a colloquial one."},
      "[[we-sse|Standard Singapore English]] (SSE) is the English of schools, news, formal writing and formal speech. Its grammar and most of its vocabulary are close to other standard Englishes, and it has a local pronunciation and some local words, such as *hawker centre* for an open-air food court.",
      "[[we-cse|Colloquial Singapore English]] (CSE) is the English of informal talk with friends and family. It has its own grammar patterns and particles. Many people call it *Singlish*. That name is popular, and some people like it as a sign of identity. Many scholars use CSE as a neutral technical term. This course uses both names and does not treat either as a judgment.",
      "Most Singaporeans move between the two ends. A person can use SSE in a job interview and CSE with friends after work. Moving between them is a skill, like [[code-switching]], and it shows that the speaker controls both."
    ]},
    {h:"Two models: a continuum and a diglossia", body:[
      {lead:"Scholars have used two models to describe how SSE and CSE relate."},
      "John Platt (1975) described a [[we-speech-continuum|speech continuum]]. At one end is the acrolect, the form closest to standard English. At the other end is the basilect, the most colloquial form. In between is the mesolect. Platt used the word *creoloid* for the basilect, which means something like “creole-like”. Some later scholars find that word controversial. The idea of the continuum is that the speech of most people falls somewhere along the line, and a person can move along it.",
      "Anthea Fraser Gupta (1994), in *The Step-Tongue*, argued for [[we-diglossia|diglossia]]. In this model, a community has two distinct varieties for different settings, a formal one and an informal one, and speakers learn which one fits which setting. She emphasized that speakers choose between them, and she described features that belong to one variety and not the other.",
      "The two models do not have to be rivals. A continuum emphasizes the many steps in between, and diglossia emphasizes the two clear ends. Both are tools. Many scholars use one or the other according to what they want to explain.",
      {fig:'<svg viewBox="0 0 340 320"><text x="170" y="18" text-anchor="middle">Two ways to picture Singapore English</text><rect class="d-sage" x="20" y="32" width="300" height="130" rx="8" stroke-width="2"/><text x="170" y="52" text-anchor="middle">Continuum (Platt 1975)</text><path class="d-ink" d="M50 92H290" stroke-width="2"/><path class="d-inkf" d="M290 92l-9 -5v10z"/><circle class="d-sage" cx="70" cy="92" r="8" stroke-width="2"/><circle class="d-gold" cx="170" cy="92" r="8" stroke-width="2"/><circle class="d-rose" cx="270" cy="92" r="8" stroke-width="2"/><text class="s" x="70" y="122" text-anchor="middle">acrolect</text><text class="s" x="170" y="122" text-anchor="middle">mesolect</text><text class="s" x="270" y="122" text-anchor="middle">basilect</text><text class="s" x="170" y="148" text-anchor="middle">Many steps. A speaker can move along.</text><rect class="d-lup" x="20" y="176" width="300" height="130" rx="8" stroke-width="2"/><text x="170" y="196" text-anchor="middle">Diglossia (Gupta 1994)</text><rect class="d-soft" x="40" y="212" width="120" height="44" rx="6" stroke-width="2"/><text class="s" x="100" y="238" text-anchor="middle">Standard (formal)</text><rect class="d-soft" x="180" y="212" width="120" height="44" rx="6" stroke-width="2"/><text class="s" x="240" y="238" text-anchor="middle">Colloquial (informal)</text><text class="s" x="170" y="280" text-anchor="middle">Two clear varieties. Speakers</text><text class="s" x="170" y="296" text-anchor="middle">choose between them by setting.</text></svg>', alt:"Two panels. The top panel shows a line with three points named acrolect, mesolect and basilect, and says that a speaker can move along it. The bottom panel shows two boxes, standard for formal settings and colloquial for informal ones, and says that speakers choose between them.", cap:"Two models of the relation between standard and colloquial Singapore English. Both are simplified."}
    ]},
    {h:"Features of colloquial Singapore English", body:[
      {lead:"CSE has grammar patterns that researchers have described, and they follow rules."},
      "The patterns below are described in studies such as Lim (2004, a collection on the grammar of Singapore English) and Deterding (2007). They belong to informal speech. In formal writing, Singaporeans use the standard forms.",
      {table:[["Pattern","Example","Meaning"],["No *be* before an adjective","*This one very nice.*","This one is very nice."],["*already* for a finished event","*I eat already.*","I have eaten."],["*can* as a full answer","*Can!*","Yes, that is possible."],["Topic first","*This one, I like.*","I like this one."]]},
      "Scholars debate where these patterns come from. Some point to Chinese languages such as Hokkien and Cantonese, some to Malay, and some to patterns that appear in many languages that meet English. A likely answer is a mix, and the debate continues. Whatever the source, the patterns are regular and shared, so they are features of the variety."
    ]},
    {h:"Particles: lah, leh and lor", body:[
      {lead:"A [[we-discourse-particle|discourse particle]] is a short word at the end of a phrase that adds a feeling or a stance."},
      "Unit 4 introduced *eh* in Canadian English as a [[we-discourse-marker|discourse marker]]. Singapore English has several particles, and *lah*, *leh* and *lor* are the best known. Gupta (1992) wrote an early study of them. The meaning of a particle depends on tone, context and speaker, and researchers do not agree on every detail. These are cautious summaries.",
      {table:[["Particle","A cautious summary","Example"],["*lah*","Adds a friendly, firm or insistent tone. It can soften a refusal or stress a point.","*Can lah.* (Yes, it is fine.)"],["*leh*","Often softens a statement, and can add a mild request or complaint.","*Wait a bit leh.* (Please wait a little.)"],["*lor*","Often shows that something is obvious, or that the speaker accepts it.","*Okay lor.* (All right, then.)"]]},
      {tip:"This lesson asks you to understand the particles. It does not ask you to use them. Using a particle well depends on tone and on your relationship with the listener, and a visitor who copies them can sound unnatural. Listening and asking are better."},
      "A reading of the “Please call Stella” paragraph does not contain particles. The paragraph is a written text read aloud, so it shows pronunciation only. It cannot show grammar, particles or code-switching, which belong to talk between people."
    ]},
    {h:"The Speak Good English Movement, and Schneider’s model", body:[
      {lead:"Language in Singapore is a public topic, and the government has run campaigns about it."},
      "The Speak Good English Movement began in 2000. It is a government campaign that encourages Singaporeans to speak standard English that is understood around the world. Its supporters say that SSE helps in school, at work and in international business, and that it makes Singapore easier to understand abroad. Critics say that CSE is a real part of Singaporean identity, that most speakers can use both varieties, and that a campaign can make speakers of CSE feel judged. Both views have reasons, and a fair account reports them without choosing.",
      "In Schneider’s Dynamic Model (2003, 2007), which you met in Unit 2, Singapore English is usually placed in Phase 4, endonormative stabilization. Other scholars debate this placement, and the picture is not simple. The model is a tool, and Singapore is a good case for seeing both how useful it is and where its limits are.",
      {ex:"Listen to a speaker from Singapore reading the “Please call Stella” paragraph. The archive says that English is the first language, that the speaker also uses Mandarin and Hainanese, and that this person has always lived in Singapore. Notice the end of words such as *thick* and *snack*, and the *th* in *these* and *thick*. There is no single right answer. One speaker is one person, and a reading is not casual talk.", label:"Listen: Singapore, speaker 1", listen:"e6u5-l3-a1"},
      {ex:"A second speaker from Singapore. The archive says that English is the first language, that the speaker also uses Mandarin, Hokkien, Cantonese and Hainanese, and that this person has always lived in Singapore. Notice the same words, and compare with the first speaker. Describe what is alike and what is different, in plain words.", label:"Listen: Singapore, speaker 2", listen:"e6u5-l3-a2"},
      {key:"Singapore English is a range from standard to colloquial, and speakers move along it. Colloquial Singapore English is a regular system with its own grammar and particles. It is not broken English."}
    ]}
   ],
   try:[
    M("e6u5-l3-x1","Which statement about colloquial Singapore English (CSE) is the most accurate?",2,[
      ["It is broken English that comes from a lack of education and from careless speech.","Many educated people use CSE, and it has regular rules."],
      ["It is the only English that Singaporeans use.","Most Singaporeans also use Standard Singapore English."],
      ["It is a regular variety, and many speakers also use Standard Singapore English.","CSE has its own grammar patterns and particles. Researchers describe it as a system, and speakers choose between the two varieties."],
      ["It is the same as British English.","CSE has features that you won’t find in British English, such as particles."]
    ]),
    {id:"e6u5-l3-x2", type:"sort", q:"Which scholar’s model does each statement belong to?", buckets:["Platt (1975)","Gupta (1994)"], items:[
      {t:"A line from acrolect to basilect, with a mesolect in the middle", b:0, why:"Platt described one continuum that runs from acrolect to basilect."},
      {t:"Two distinct varieties for different settings, formal and informal", b:1, why:"Gupta described diglossia, which means two varieties for different settings."},
      {t:"The word *creoloid* for the most colloquial end", b:0, why:"Platt used the word *creoloid* in the title of his article."},
      {t:"Speakers choose between two distinct varieties by setting", b:1, why:"Gupta emphasized that speakers make a choice."},
      {t:"The book *The Step-Tongue*", b:1, why:"Gupta’s book came out in 1994."},
      {t:"An article of 1975 in *Anthropological Linguistics*", b:0, why:"Platt’s article appeared in this journal in 1975."}
    ]},
    {id:"e6u5-l3-x3", type:"order", q:"Put these events in the order in which they happened, from earliest to latest.", items:[
      {t:"Raffles sets up a trading post (1819)", why:"Raffles set up the trading post in 1819, the earliest date in the list."},
      {t:"Singapore becomes independent (1965)", why:"Singapore became independent in 1965, 146 years after Raffles set up the trading post."},
      {t:"The bilingual education policy begins (1966)", why:"The bilingual policy began in 1966, one year after independence."},
      {t:"Platt describes the speech continuum (1975)", why:"Platt’s article came out in 1975, nine years after the bilingual policy began."},
      {t:"Gupta publishes *The Step-Tongue* (1994)", why:"Gupta’s book came out in 1994, 19 years after Platt’s article."},
      {t:"The Speak Good English Movement begins (2000)", why:"The movement began in 2000, the latest date in the list."}
    ]},
    {id:"e6u5-l3-x4", type:"match", q:"Match each term to its description.", pairs:[
      ["Standard Singapore English","The English of schools, news and formal speech","Standard Singapore English has a local pronunciation and some local words."],
      ["Colloquial Singapore English","The English of informal talk, with its own grammar patterns and particles","Many people call this variety Singlish."],
      ["Discourse particle","A short word at the end of a phrase that adds a stance or a feeling","*Lah*, *leh* and *lor* are discourse particles."],
      ["Acrolect","The end of the continuum closest to standard English","Platt used the term *acrolect* for this end of the continuum."],
      ["Basilect","The most colloquial end of the continuum","*Basilect* is another of Platt’s terms."]
    ]},
    {id:"e6u5-l3-x5", type:"spot", q:"A student wrote these notes after Lesson 3. Tap each statement that is **wrong or misleading**.", ask:"wrong or misleading", parts:[
      "“", {t:"Singlish is just broken English.", flag:true, why:"Researchers describe CSE as a regular system with its own rules, and many of its speakers also use standard English."}, " ", {t:"The particle *lah* has exactly one meaning.", flag:true, why:"The meaning of *lah* depends on the tone, the context and the speaker."}, " ", {t:"The Speak Good English Movement began in 2000.", flag:false, why:"The movement is a government campaign that did begin in 2000."}, " ", {t:"Many Singaporeans use both Standard and Colloquial Singapore English, depending on the setting.", flag:false, why:"Moving between the two varieties is a skill."}, " ", {t:"A recording of the “Please call Stella” paragraph shows how a speaker uses *lah*.", flag:true, why:"The speakers in these recordings read a written text aloud. You can hear their pronunciation, but the text has no particles in it."}, "”"
    ]},
    {id:"e6u5-l3-x6", type:"number", q:"Platt described the Singapore speech continuum in 1975. Gupta published *The Step-Tongue* in 1994. How many years later was that?", answer:19, tol:0, unit:"years", why:"Subtract the first year from the second: 1994 − 1975 = 19 years.", wrongs:[{v:29, tol:0, why:"Your answer is 10 years too many. Check it: 1975 + 19 = 1994."},{v:9, tol:0, why:"Your answer is 10 years too few. Check it: 1975 + 19 = 1994."}], hint2:"Subtract 1975 from 1994."},
    M("e6u5-l3-x7","You will hear a speaker from Singapore read the “Please call Stella” paragraph. Whatever the speaker does, which of these features can a reading of this paragraph show?",0,[
      ["How the speaker pronounces the words","Everybody reads the same text, so a recording like this can only show you the pronunciation."],
      ["Whether the speaker uses the particle *lah*","The paragraph has no particles in it, and reading aloud isn’t casual talk."],
      ["Whether the speaker leaves out *be* before an adjective","The words are already in the text, so the reader doesn’t choose the grammar."],
      ["Whether the speaker mixes languages in a sentence","The reader follows a fixed text, so you can’t find out whether they switch between languages."]
    ], {listen:"e6u5-l3-a3", hint:"Think about what a written text read aloud can and cannot show."}),
    {id:"e6u5-l3-x8", type:"explain", q:"A visitor to Singapore says, “Singlish is just broken English.” Give a short, fair answer that uses either the continuum model or the diglossia model.", size:"3–5 sentences", prompt:"Researchers describe Singlish as …", hint:"Think about rules, about the speakers who use both varieties, and about one of the two models.", points:["Says that researchers describe colloquial Singapore English as a regular system with rules","Says that many speakers also use Standard Singapore English and choose by setting","Uses the continuum or the diglossia model to describe the relation between the two","Avoids ranking the varieties"], model:"Researchers describe colloquial Singapore English as a regular system with its own grammar patterns and particles, so it is not broken. Many speakers, including many well-educated people, also use Standard Singapore English, and they choose between the two by setting. Gupta’s diglossia model describes this choice between a formal and an informal variety. Platt’s continuum model describes the many steps between the two ends. In both models, one variety is not worse than the other. They are used for different purposes."}
   ],
   apply:{
    intro:"These tasks use your own notes and one article of your choice. Nothing needs an account.",
    tasks:[
     {t:"Describe your own repertoire", how:[
       "Make a table with three columns: setting, language or variety, and reason.",
       "Fill in at least five settings from your own week, such as home, work or study, friends, a store and a message to a teacher.",
       "Write two sentences about how you choose. Use the word *repertoire*."
     ], write:"Setting… language or variety… reason… two sentences with repertoire…"},
     {t:"Check claims about Singlish", how:[
       "Find one short article or video about Singlish. Choose one that you can read in a few minutes.",
       "List three claims that it makes. Mark each one as a fact that can be checked, an opinion, or a claim that needs a source.",
       "Write one sentence about which claims you would trust more, and why."
     ], write:"Claim 1… fact, opinion or needs a source… Claim 2… Claim 3…"}
    ],
    proof:"A table of your own repertoire with two sentences, and a list of three claims about Singlish with a mark and a reason for each."
   },
   read:[
    {book:"eling", where:"Chapter 3, Phonetics, section 3.12 “Tone and intonation”", note:"Particles such as lah carry meaning through tone. This section explains how tone and intonation work in language."}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"e6u5-l4", title:"Philippine and Malaysian English", minutes:55,
   hook:{q:"A Filipino caller says on the phone, “For a while, please.” What does the caller most likely mean?", options:["“Please call again in a while.”","“Please wait a moment.”","“I will be away for a long time.”","“Please stay for a while.”"], answer:1, reveal:"**“Please wait a moment.”** *For a while* is a common phrase in Philippine English that means “hold on”. It is a regular use of the phrase in that variety, and it is not an error."},
   goals:[
     "Tell how English became a language of school in the Philippines, with correct dates",
     "Describe Philippine English, its words, and Taglish as a skill",
     "Describe Malaysian English and Manglish, and the changes in Malaysian school policy, with hedges",
     "Compare the two countries’ language policies in neutral words"
   ],
   learn:[
    {h:"English in the Philippines", body:[
      {lead:"The Philippines is the only country in this unit where English came mainly with an American government."},
      "Spain ruled the islands from the 1500s. After the war of 1898 and the Treaty of Paris, the United States took control. In 1901, the US government set up a public school system with English as the language of teaching. About 500 American teachers arrived in August 1901 on the ship *Thomas*, and they are called [[we-thomasites|Thomasites]]. The Philippines became independent on 4 July 1946, as you saw in Unit 2.",
      "Today the 1987 Constitution names Filipino as the national language, and Filipino and English as the official languages. Filipino is based mainly on Tagalog. The country has well over a hundred languages, and many people use two or three in a day.",
      "Cheska Ibabao, a master’s student from the Philippines, is a good example. She studies regional disaster and community studies in a program taught in English, on a scholarship. She grew up in a country where English has been a language of school for more than a century. She uses English in her studies. As for many Filipinos, English is one language in a repertoire, and it is an everyday language of school and work."
    ]},
    {h:"Philippine English", body:[
      {lead:"Philippine English is a variety with its own words, and it has been strongly influenced by American English."},
      "Researchers describe Philippine English as an outer-circle variety that is [[rhotic]], which means that speakers usually pronounce the *r* after a vowel, as General American does. This is a tendency, and individual speakers differ. Bautista (2000) argued that a standard Philippine English can be defined from the usage of educated speakers. Philippine English also has its own vocabulary. Many of its words are English words with a local meaning, or borrowings from Tagalog, other Philippine languages and Spanish.",
      {table:[["Word or phrase","Meaning","Note"],["*comfort room* (CR)","restroom","English words with a local meaning."],["*for a while*","please wait (on the phone)","A common way to ask a caller to hold."],["*open the light*, *close the light*","turn on the light, turn off the light","Follows the pattern of *buksan* and *isara* (open and close) in Tagalog."],["*merienda*","a snack in the afternoon","From Spanish."],["*pasalubong*","a gift that you bring home from a trip","From Tagalog."],["*batchmate*","a person who finished school in the same year as you","English words with a local meaning."]]},
      "A visitor can ask, “Which restroom do you mean?” and be understood, and a Filipino speaker can ask the same of a visitor’s word. You learn a word when you hear or read it. It is not a test of who is right.",
      {ex:"Listen to a speaker from Las Piñas, in Metro Manila. The archive says that English is the first language, that the speaker also uses Tagalog, and that this person has always lived in the Philippines. Notice the *r* in *store* and *her*, and the *th* in *thick* and *these*. There is no single right answer. One speaker is one person.", label:"Listen: Las Piñas", listen:"e6u5-l4-a1"},
      {ex:"A speaker from Quezon City. The archive says that English is the first language, that the speaker also uses Tagalog, and that this person has lived in the Philippines and in Canada. Notice the same words. Because the speaker has lived in two countries, you may hear features from both, and one clip cannot show which came from where.", label:"Listen: Quezon City", listen:"e6u5-l4-a2"}
    ]},
    {h:"Taglish: a skill, not a failure", body:[
      {lead:"Taglish is the mixing of Tagalog and English in one conversation or one sentence, and it is a skill of people who know both."},
      "Many Filipinos use Taglish with friends, in media and in advertising. Researchers describe regular patterns in this kind of [[code-switching]]. A speaker can put an English noun into a Tagalog sentence, or add a Tagalog verb form to an English word. Here is one teaching example.",
      {ex:"*Mag-submit ka ng report bukas.* The prefix *mag-* is Tagalog and *submit* is English. *Ka* means “you”, *ng* marks the thing, and *bukas* means “tomorrow”. In English: “Submit the report tomorrow.”", label:"Example sentence", mono:false},
      "To mix this way, a speaker must know the grammar of both languages. A person who has only a little of one language usually cannot do it well. So Taglish shows skill. It is not a sign that someone “cannot speak either language”, and it is not “broken” in either direction. People also choose to avoid it in some settings, such as a formal speech, and that is a skill too. Unit 1 called this whole ability a repertoire, and Unit 8 returns to it.",
      "Suppose Cheska uses English in her seminar and a Philippine language with a friend from home. She might mix the two in a message to a classmate who knows both. She would not be “mixing up” languages. She would be choosing the language that fits the person and the moment."
    ]},
    {h:"Language policy in Philippine schools", body:[
      {lead:"The medium of instruction in the Philippines has changed several times, and each change has had supporters and critics."},
      "A bilingual education policy from 1974 used English for subjects such as mathematics and science, and Filipino for others. From 2009, a mother tongue–based policy used a child’s first language in the first years of school, and the 2013 education law (K–12) put it into law. In October 2024, a new law, Republic Act 12027, ended the use of the mother tongue as the medium of instruction from kindergarten to Grade 3. It says that the medium reverts to Filipino and, until the law says otherwise, English. Regional languages are auxiliary languages, which means that teachers can use them to help.",
      "Supporters of the 2024 law say that it makes teaching simpler and helps students to learn English early, which families often want. Critics say that research shows that children learn well in a language they already know, and that dropping it can hurt children whose first language is not Filipino or English. Both views are about children’s learning. A fair summary reports both, and it does not decide for the reader. Some details of the policies are complex, so check the text of the law."
    ]},
    {h:"Malaysian English and Manglish", body:[
      {lead:"Malaysian English is similar to Singapore English in several ways, and it has its own history."},
      "The British ruled parts of the Malay Peninsula from the late 1700s. Malaya became independent on 31 August 1957, and Malaysia was formed on 16 September 1963. The Constitution makes Malay the national language, and English remained important in law, business and higher education. People of Malay, Chinese, Indian and other backgrounds live in the country, and many use several languages.",
      "Researchers describe a more formal Malaysian English and a colloquial form, which many call *Manglish*. As in Singapore, many speakers use both and move between them. Manglish has particles such as *lah*, *meh* and *kan*, and words from Malay, Chinese languages and Tamil, such as *makan* (to eat) and *kopitiam* (a traditional coffee shop). *Lah* appears in Singapore and in Malaysia, and the two places share some features. Speakers and scholars also point out differences, so do not assume that a particle means the same thing in both.",
      {ex:"Listen to a speaker from Kuala Lumpur. The archive says that English is the first language, that the speaker also uses Mandarin, and that this person has lived in Singapore and in the US. Notice the *r* in *store* and *her*. Because the speaker has lived in several places, one clip cannot show how English in Kuala Lumpur sounds in general.", label:"Listen: Kuala Lumpur", listen:"e6u5-l4-a3"}
    ]},
    {h:"English in Malaysian schools", body:[
      {lead:"Malaysia has changed its school policy on English several times, so the dates need care."},
      {fig:'<svg viewBox="0 0 340 350"><text x="170" y="18" text-anchor="middle">Dates in this lesson</text><line class="d-ink" x1="44" y1="34" x2="44" y2="338" stroke-width="2"/><circle class="d-sage" cx="44" cy="50" r="7" stroke-width="2"/><text x="64" y="55">1898 · The US takes the Philippines</text><circle class="d-lup" cx="44" cy="90" r="7" stroke-width="2"/><text x="64" y="95">1901 · Thomasites arrive</text><circle class="d-gold" cx="44" cy="130" r="7" stroke-width="2"/><text x="64" y="135">1946 · Philippine independence</text><circle class="d-rose" cx="44" cy="170" r="7" stroke-width="2"/><text x="64" y="175">1957 · Malaya is independent</text><circle class="d-sage" cx="44" cy="210" r="7" stroke-width="2"/><text x="64" y="215">1963 · Malaysia is formed</text><circle class="d-lup" cx="44" cy="250" r="7" stroke-width="2"/><text x="64" y="255">1970 · Malay-medium phase-in starts</text><circle class="d-gold" cx="44" cy="290" r="7" stroke-width="2"/><text x="64" y="295">2003 · PPSMI starts in Malaysia</text><circle class="d-rose" cx="44" cy="328" r="7" stroke-width="2"/><text x="64" y="333">2024 · Philippine law RA 12027</text></svg>', alt:"A vertical timeline with eight dates: 1898 the US takes the Philippines, 1901 the Thomasites arrive, 1946 Philippine independence, 1957 Malaya is independent, 1963 Malaysia is formed, 1970 the Malay-medium phase-in starts, 2003 PPSMI starts in Malaysia, 2024 the Philippine law RA 12027.", cap:"Key dates in this lesson. The dates of the school policies are simplified, and the policies were applied in stages."},
      "In Malaya before independence, there were English-medium schools. From 1970, the government began to replace English-medium schools with Malay-medium schools, one school year at a time, and the change took more than a decade. Schools that teach in Chinese or Tamil in primary school remained. English stayed a school subject.",
      "In 2003, a policy known by its Malay initials, PPSMI, began to teach mathematics and science in English. After years of debate, the government decided to end it, and by the early 2010s schools were returning to Malay and the other school languages for these subjects. Later, a Dual Language Programme let some schools choose English for these subjects. Dates differ between sources, so check a current official source before you quote them.",
      "The debate has many sides. Some people say that English in science helps students at university and at work. Others say that students learn science better in a language they know well, and that the policy was hard for teachers and for students in rural areas. Both sides want students to do well.",
      {key:"The Philippines and Malaysia reached English by different paths, and both keep changing their school policies. Taglish and Manglish are skills of people who control more than one language."}
    ]}
   ],
   try:[
    M("e6u5-l4-x1","Which statement about Taglish is the most accurate?",1,[
      ["It shows that a speaker cannot speak English properly.","People who mix two languages like this need good control of both."],
      ["It is a regular pattern of code-switching, and it shows skill in two languages.","Researchers have described regular patterns in Taglish, and speakers choose when to use it."],
      ["It is a language that has no rules.","Researchers have found regular patterns in the way people mix the two languages."],
      ["It is used only by children.","Many adults use Taglish in conversations, in the media and in advertising."]
    ]),
    {id:"e6u5-l4-x2", type:"sort", q:"Where does each word or phrase come from, or how is it formed?", buckets:["From Spanish","From Tagalog","English words with a local meaning"], items:[
      {t:"*merienda*", b:0, why:"*Merienda* comes from Spanish and means an afternoon snack."},
      {t:"*pasalubong*", b:1, why:"*Pasalubong* is a Tagalog word for a gift that you bring back from a trip."},
      {t:"*comfort room*", b:2, why:"*Comfort* and *room* are English words, but together they have a local meaning."},
      {t:"*despedida* (a farewell party)", b:0, why:"*Despedida* comes from Spanish."},
      {t:"*for a while* on the phone", b:2, why:"All the words are English, but people use the phrase in a local way."},
      {t:"*open the light*", b:2, why:"The words are English, and the pattern follows Tagalog."}
    ]},
    {id:"e6u5-l4-x3", type:"order", q:"Put these events in the order in which they happened, from earliest to latest.", items:[
      {t:"The Thomasites arrive in the Philippines (1901)", why:"The Thomasites arrived in 1901, the earliest date in the list."},
      {t:"The Philippines becomes independent (1946)", why:"The Philippines became independent in 1946, 45 years after the Thomasites arrived."},
      {t:"Malaya becomes independent (1957)", why:"Malaya became independent in 1957, 11 years after the Philippines."},
      {t:"Malaysia begins to replace English-medium schools with Malay-medium schools (1970)", why:"The change began in 1970, 13 years after Malaya’s independence."},
      {t:"Malaysia starts PPSMI (2003)", why:"PPSMI started in 2003, 33 years after the change of 1970."},
      {t:"The Philippines ends mother-tongue instruction from kindergarten to Grade 3 (2024)", why:"The Philippines made this change in 2024, the latest date in the list."}
    ]},
    {id:"e6u5-l4-x4", type:"match", q:"Match each term to its description.", pairs:[
      ["Thomasites","About 500 American teachers who arrived in 1901","The Thomasites are named after their ship, the *Thomas*."],
      ["Taglish","Mixing Tagalog and English in talk","Researchers have described regular patterns in Taglish."],
      ["Manglish","The colloquial English of Malaysia","Manglish has particles such as *lah*, *meh* and *kan*."],
      ["Republic Act 12027","The 2024 law on the medium of instruction in the early grades","The law says that schools go back to Filipino and English as the medium of instruction."],
      ["PPSMI","The Malaysian policy of teaching mathematics and science in English, from 2003","Malaysia ended PPSMI later."]
    ]},
    {id:"e6u5-l4-x5", type:"spot", q:"A student wrote these notes after Lesson 4. Tap each statement that is **wrong or misleading**.", ask:"wrong or misleading", parts:[
      "“", {t:"Taglish shows that Filipinos cannot speak English properly.", flag:true, why:"You need skill in both languages to mix them. Filipinos also use English fully, for example in school and at work."}, " ", {t:"The Thomasites arrived in 1901.", flag:false, why:"About 500 teachers arrived in August 1901."}, " ", {t:"Philippine English is the same as American English.", flag:true, why:"American English had a strong influence, but Philippine English has its own words, grammar and usage."}, " ", {t:"Malaysia’s school policy on English has changed several times.", flag:false, why:"The changes of 1970, 2003 and later show this."}, " ", {t:"Open the light means to switch the light off.", flag:true, why:"*Open the light* means to switch the light on. To switch it off, people say *close the light*."}, "”"
    ]},
    {id:"e6u5-l4-x6", type:"number", q:"The Thomasites arrived in the Philippines in 1901. The Philippines became independent in 1946. How many years were there between the two dates?", answer:45, tol:0, unit:"years", why:"Subtract the first year from the second: 1946 − 1901 = 45 years.", wrongs:[{v:55, tol:0, why:"Your answer is 10 years too many. Check it: 1901 + 45 = 1946."},{v:35, tol:0, why:"Your answer is 10 years too few. Check it: 1901 + 45 = 1946."}], hint2:"Subtract 1901 from 1946."},
    M("e6u5-l4-x7","You will hear a speaker from Quezon City. The archive says that this speaker has lived in the Philippines and in Canada. Whatever you hear, which claim is the most careful?",2,[
      ["“This is how all Filipinos speak English.”","You can’t learn how all Filipinos speak from one person."],
      ["“This speaker has a Canadian accent, so Philippine English has disappeared.”","You can’t find out from one clip whether a variety has disappeared. A speaker can also keep features from both places."],
      ["“I can describe what I hear, but one clip cannot describe a country.”","Someone who has lived in two countries may have features from both. This claim describes what you hear and also says what a clip can’t show."],
      ["“This speaker’s English is better than the English of a speaker who has lived in only one country.”","*Better* ranks the speakers, and a clip gives you no basis for that."]
    ], {listen:"e6u5-l4-a4", hint:"The answer does not depend on what the speaker does. Choose the claim that stays within the evidence."}),
    {id:"e6u5-l4-x8", type:"explain", q:"A classmate named Daniel says, “People who mix Tagalog and English in one sentence are not good at either language.” Write a short, kind answer.", size:"3–5 sentences", prompt:"Researchers describe Taglish as …", hint:"Think about what a speaker must know to mix well, and about choosing a language for a setting.", points:["Says that mixing follows regular patterns","Says that the speaker needs good control of both languages","Says that speakers also choose when not to mix","Treats Taglish as a skill and does not rank it"], model:"Researchers describe Taglish as code-switching with regular patterns. To mix well, a speaker must know the grammar of both languages, so mixing shows skill and not a lack of it. The same speakers often choose to use only one language in settings such as a formal speech, and that choice is a skill too. So Taglish is not a failure in either language. It is one way of using a repertoire."}
   ],
   apply:{
    intro:"These tasks use free websites and your own notes. Nothing needs an account.",
    tasks:[
     {t:"Make a word list", how:[
       "Choose three words from the table in this lesson, such as *comfort room*, *merienda* and *pasalubong*.",
       "Look each one up in a large online dictionary. Write whether it is listed, and whether it has a label for Philippine English.",
       "Write one sentence that explains each word to a visitor, in plain words."
     ], write:"Word… listed? labeled? … one sentence for a visitor…"},
     {t:"Compare two policy timelines", how:[
       "Make a timeline with two rows, one for the Philippines and one for Malaysia.",
       "Add at least four dates from this lesson to each row. Mark any date that you are not sure about with a question mark.",
       "Write two sentences about what the two timelines have in common and one difference."
     ], write:"Philippines… Malaysia… in common… one difference…"}
    ],
    proof:"A word list of three words with notes from a dictionary, and a timeline of two countries with at least eight dates and two comparison sentences."
   },
   read:[
    {book:"eling", where:"Chapter 10, Language Variation and Change, section 10.2 “Language varies”", note:"This section can help you think about why speakers have different ways of speaking for different people and settings."}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"e6u5-l5", title:"Listening across Englishes: a lab", minutes:60,
   hook:{q:"A listener hears every word of a sentence but does not know what it means. Which level of understanding is missing?", options:["Intelligibility","Comprehensibility","Accommodation","Rhoticity"], answer:1, reveal:"**Comprehensibility.** In the scheme of Smith and Nelson (1985), intelligibility is recognizing the words, and comprehensibility is knowing what the sentence means. A listener can have the first without the second."},
   goals:[
     "Explain intelligibility, comprehensibility and interpretability (Smith 1992), and give an example of each",
     "Say what affects understanding between speakers, with careful references to research",
     "Use a listening routine that describes sounds, compares them with typical patterns and adds a limit",
     "Compare the clips of this unit with Units 3 and 4 on rhoticity and rhythm, as tendencies",
     "Describe a speaker without ranking, and without treating one speaker as a whole country"
   ],
   learn:[
    {h:"Three levels of understanding", body:[
      {lead:"When people say “I could not understand her”, they can mean three different things."},
      "Larry Smith and Cecil Nelson (1985) proposed three levels, and Smith (1992) discussed them in a chapter on the spread of English. Unit 1 introduced them, and here you use them in practice.",
      {table:[["Level","What it means","Example"],["[[we-intelligibility|Intelligibility]]","Recognizing the words and sounds","You hear the word *prepone* and know that it is a word."],["[[we-comprehensibility|Comprehensibility]]","Knowing what the sentence means","You know that *prepone* means “move earlier”."],["[[we-interpretability|Interpretability]]","Seeing what the speaker wants or means by the words","You see that *Can lah* is a friendly reassurance."]]},
      "The levels are different, and a problem at one level needs a different fix. If the problem is at the first level, the listener may need to hear it again, or to hear the speaker for longer. If the problem is at the second, a word or a structure is new. If it is at the third, the listener may need to know more about the setting and the speaker’s purpose. In each case, the problem is a gap between speaker and listener. It is not a fault in the speaker."
    ]},
    {h:"What affects understanding?", body:[
      {lead:"Understanding depends on the listener as much as on the speaker."},
      "Research gives several findings, and each one comes with limits. Munro and Derwing (1995) studied speakers of English as a second language and listeners in Canada. They found that how strong an accent sounds is not the same as how well the speech is understood. A speaker with a noticeable accent can be fully understood. Clarke and Garrett (2004) found that, in laboratory tests, listeners adapted quickly to an unfamiliar accent after a short time of listening. These were studies with particular speakers and listeners, so they do not describe everyone. But they agree with a common experience: the first minute with a new accent is the hardest.",
      "Other things matter too. Noise, speed, topic knowledge and attitude affect understanding. A listener who expects difficulty often finds it. A listener who is curious often finds it easier. A speaker can also help, by speaking clearly, by avoiding local words with new listeners, and by checking. In Unit 8 this is called [[we-accommodation|accommodation]]. Understanding is a shared job."
    ]},
    {h:"A listening routine, with an example learner", body:[
      {lead:"A routine makes listening to new accents easier, and it keeps you from judging."},
      "Mariya Seto, from the island of Shiojima, studies English at a university in Japan because she wants to become an interpreter. An interpreter must follow many kinds of speakers, so she needs a routine that works for all of them. Here is a routine that anyone can use.",
      {ol:[
        "**Listen for the gist first.** What is the speaker doing: explaining, asking, telling a story?",
        "**Use the words you know.** Names, numbers and key nouns help you follow the rest.",
        "**Listen again for one feature.** Choose one, such as the *r* after a vowel or the rhythm.",
        "**Describe it in plain words.** Write what you hear, such as “I hear an *r* in *store*”.",
        "**Compare it with a typical pattern, and add a limit.** Say what is typical, and remind yourself that one speaker is one person.",
        "**If it is a real conversation, check.** Say what you understood and ask whether it is right."
      ]},
      "Mariya’s routine ends with a check, because a good interpreter does not guess. She says what she understood and asks, “Do you mean …?” This is a respectful move. It tells the speaker that the problem is shared."
    ]},
    {h:"Tendencies to compare: the r and rhythm", body:[
      {lead:"Two features are easy to compare across the units: the *r* after a vowel and the rhythm."},
      "The first is whether speakers pronounce the *r* in words such as *store* and *her*. You met the term [[rhotic]] in Units 3 and 4. The second is rhythm. Many researchers describe English as stress-timed, and they describe several Asian Englishes as more syllable-timed. Unit 3 of How English Works explains that these are labels for tendencies, and that researchers still debate them ({{stress-timing-and-rhythm}}).",
      {table:[["Place","The *r* after a vowel (typical description)","Rhythm (as described)"],["London (Unit 3)","Usually not pronounced","Stress-timed tendency"],["General American (Unit 4)","Pronounced","Stress-timed tendency"],["Sydney (Unit 4)","Usually not pronounced","Stress-timed tendency"],["India","Varies by speaker and region","Often described as more syllable-timed"],["Singapore","Varies, and many speakers do not pronounce it","Often described as more syllable-timed"],["Philippines","Often described as pronounced","Often described as more syllable-timed"],["Malaysia","Varies by speaker","Often described as more syllable-timed"]]},
      {warn:"This table shows tendencies from descriptions. It does not tell you what a particular speaker does. People vary, and a speaker who has lived in another country may show features from there."},
      "Use the table as a question and not as an answer: “Do I hear what the descriptions say?” Any result is a good observation."
    ]},
    {h:"The listening lab", body:[
      {lead:"In this lab you listen to eight speakers, and you describe each one in plain words."},
      "All eight read the same paragraph, so you can compare them fairly. Listen to each clip twice, once for the gist and once for one feature. Write what you hear, and do not rank. Remember what the archive says: it gives the first language, the age at which English started and the time spent abroad. It does not tell you the variety. Several speakers have spent years in the US, so you may hear features from there.",
      {ex:"A speaker from Mumbai. English is the first language, and the archive says that the speaker has lived in India and the US. Listen for the *r*, and the *t* in *Stella*.", label:"Speaker 1: Mumbai", listen:"e6u5-l5-a1"},
      {ex:"A speaker from Chennai. Tamil is the first language. Listen for the *r*, and the *th* in *thick*.", label:"Speaker 2: Chennai", listen:"e6u5-l5-a2"},
      {ex:"A speaker from Islamabad. Urdu is the first language, and the speaker has spent four years in the US. Listen for the *r*, and the vowel in *ask*.", label:"Speaker 3: Islamabad", listen:"e6u5-l5-a3"},
      {ex:"A speaker from Colombo. Sinhala is the first language, and the speaker has spent five years in the US. Listen for the *r*, and the vowel in *snack*.", label:"Speaker 4: Colombo", listen:"e6u5-l5-a4"},
      {ex:"A speaker from Singapore. Listen for the *r*, and the end of *thick*.", label:"Speaker 5: Singapore, speaker 1", listen:"e6u5-l5-a5"},
      {ex:"A second speaker from Singapore. Listen for the same features, and compare with speaker 5.", label:"Speaker 6: Singapore, speaker 2", listen:"e6u5-l5-a6"},
      {ex:"A speaker from Las Piñas in the Philippines. Listen for the *r*, and the vowel in *ask*.", label:"Speaker 7: Las Piñas", listen:"e6u5-l5-a7"},
      {ex:"A speaker from Kuala Lumpur, who has also lived in Singapore and the US. Listen for the *r*, and the vowel in *snack*.", label:"Speaker 8: Kuala Lumpur", listen:"e6u5-l5-a8"},
      "Now compare your notes with the clips from Unit 3 (London, Edinburgh and Dublin) and Unit 4 (Columbus, Sydney and Auckland). You may find that the *r* is easy to hear in some speakers and weak or absent in others. Any result is normal. Your task is to listen and describe, and not to prove a theory."
    ]},
    {h:"Respect, not ranking", body:[
      {lead:"A careful description has three parts, and none of them is a ranking."},
      "The three parts are: what this speaker does, what is typical in the place, and a reminder that one speaker is one person. Words such as *good*, *bad*, *lazy*, *funny* or *strong* are judgments, and they do not describe a sound. Compare two careful notes with two careless ones.",
      {table:[["Careful","Careless"],["I did not hear an *r* in *store*. This is a typical pattern in many descriptions of this place, and one speaker is one person.","These speakers all drop their *r*."],["I needed two listenings for this clip.","This accent is hard, and the speaker is unclear."]]},
      "The second note in the careless column puts the problem in the speaker. The second note in the careful column puts it in the listening. The second way is more accurate, because understanding is shared.",
      {key:"A careful claim has three parts: what this speaker does, what is typical in the place, and a reminder that one speaker is one person. Describe, and do not rank."}
    ]}
   ],
   try:[
    M("e6u5-l5-x1","Priya hears a colleague say, “Please prepone the meeting.” She recognizes every sound, but she does not know what *prepone* means. Which level of understanding is missing?",1,[
      ["Intelligibility","Priya recognized all the words and sounds, so she does have this level of understanding."],
      ["Comprehensibility","Priya heard the word clearly, but she doesn’t know its meaning."],
      ["Interpretability","Interpretability is about what the speaker wants. Priya’s problem comes earlier, because she doesn’t know what a word means."],
      ["Rhoticity","Rhoticity is about the *r* sound, so it has nothing to do with Priya’s problem."]
    ]),
    {id:"e6u5-l5-x2", type:"sort", q:"Which level of understanding does each situation show?", buckets:["Intelligibility","Comprehensibility","Interpretability"], items:[
      {t:"A listener recognizes every word in *I eat already*.", b:0, why:"The listener recognizes the words, which is the first level."},
      {t:"A listener knows that *I eat already* means *I have eaten*.", b:1, why:"The listener knows what the sentence means, which is the second level."},
      {t:"A listener sees that *Can lah* is a friendly reassurance and not just a plain yes.", b:2, why:"The listener sees what the speaker wants to do with the words, which is the third level."},
      {t:"A listener can repeat the sounds of a new word without knowing it.", b:0, why:"The listener only recognizes the sounds, so this is the first level."},
      {t:"A listener understands that *do the needful* means *do what is necessary*.", b:1, why:"The listener knows what the phrase means, so this is the second level."},
      {t:"A listener understands that a polite *maybe* in a message really means *no*.", b:2, why:"The listener understands the speaker’s purpose, so this is the third level."}
    ]},
    {id:"e6u5-l5-x3", type:"order", q:"Put these publications in the order in which they appeared, from earliest to latest.", items:[
      {t:"Smith and Nelson on international intelligibility (1985)", why:"Smith and Nelson published this in 1985, the earliest date in the list."},
      {t:"Smith on the spread of English and issues of intelligibility (1992)", why:"Smith published this in 1992, seven years after Smith and Nelson."},
      {t:"Munro and Derwing on accent, comprehensibility and intelligibility (1995)", why:"Munro and Derwing published this in 1995, three years after Smith (1992)."},
      {t:"Clarke and Garrett on rapid adaptation to foreign-accented English (2004)", why:"Clarke and Garrett published this in 2004, the latest date in the list."}
    ]},
    {id:"e6u5-l5-x4", type:"match", q:"Match each term to its description.", pairs:[
      ["Intelligibility","Recognizing the words and sounds","Intelligibility is the first of the three levels."],
      ["Comprehensibility","Knowing what the sentence means","Comprehensibility is the second of the three levels."],
      ["Interpretability","Seeing what the speaker means by the words","Interpretability is the third of the three levels."],
      ["Accommodation","A speaker or a listener adjusting to help understanding","Speakers and listeners change how they talk or listen so that they understand each other better."],
      ["Gist","The main point of what the speaker is doing","When you listen to a new speaker, try to catch the gist first."]
    ]},
    {id:"e6u5-l5-x5", type:"spot", q:"A classmate writes these notes after the listening lab. Tap each note that **ranks, overgeneralizes or judges**.", ask:"ranks or overgeneralizes", parts:[
      "“", {t:"The Singapore speaker has a funnier accent than the Mumbai speaker.", flag:true, why:"The note ranks two accents, and *funnier* is a judgment."}, " ", {t:"I did not hear a strong *r* in *store* in the Colombo recording.", flag:false, why:"This note is fine. The classmate reports what they heard from one speaker."}, " ", {t:"All Indians pronounce the *th* in *thick* as a *t*.", flag:true, why:"Some speakers do this and others don’t, so the note overgeneralizes."}, " ", {t:"The speaker from Islamabad lived in the US for four years, so some features may come from there.", flag:false, why:"This note is fine. It’s a careful reminder that the speaker has lived in more than one place."}, " ", {t:"The Kuala Lumpur speaker is hard to understand, so Malaysian English is hard to understand.", flag:true, why:"One listener found one speaker difficult. This doesn’t tell you how hard a whole variety is to understand."}, "”"
    ]},
    {id:"e6u5-l5-x6", type:"number", q:"A set of recordings has eight speakers. Four are from South Asia, two from Singapore, one from the Philippines and one from Malaysia. How many speakers are from Southeast Asia?", answer:4, tol:0, unit:"speakers", why:"Singapore, the Philippines and Malaysia are in Southeast Asia: 2 + 1 + 1 = 4.", wrongs:[{v:8, tol:0, why:"You counted all eight speakers, including the four from South Asia."},{v:3, tol:0, why:"You may have counted the countries. Count the speakers instead: Singapore has two."}], hint2:"Add the speakers from Singapore, the Philippines and Malaysia."},
    M("e6u5-l5-x7","You will hear a speaker from Dhaka. The archive says that Bengali is the first language, that English started at school at age 16, and that the speaker has lived in the US for one year. Whatever you hear, which note is the most careful?",2,[
      ["“Bangladeshis do not pronounce the *r* after a vowel.”","One speaker can’t show you a pattern for the whole of Bangladesh."],
      ["“This speaker started English late, so the speaker is a weak speaker of English.”","*Weak* is a judgment. The age when someone started English doesn’t show how well they use it now."],
      ["“I describe what I hear, compare it with a typical pattern, and add a limit.”","This note has the three parts of a careful claim. The limit reminds the reader that one speaker is only one person."],
      ["“This speaker sounds like an American, so the year in the US explains everything.”","A clip can’t show you why a speaker has a feature, and people can keep features from several places."]
    ], {listen:"e6u5-l5-a9", hint:"The answer does not depend on what the speaker does. Choose the note that has three parts: what I hear, what is typical, and a limit."}),
    {id:"e6u5-l5-x8", type:"explain", q:"Mariya Seto, a university student of English who wants to become an interpreter, gets a practice message in class. It comes from an office in India: “Please prepone the meeting to Tuesday and do the needful.” Describe how she can interpret the message well and respectfully.", size:"4–6 sentences", prompt:"Mariya could start by …", hint:"Think about *prepone*, *do the needful*, checking with the writer, and not treating a regular word as a mistake.", points:["Says that prepone means to move earlier and do the needful means do what is necessary","Treats both as regular words of Indian English and not as mistakes","Says that she can check with the writer","Chooses clear words for the reader of her interpretation"], model:"Mariya could start by remembering that *prepone* means “move to an earlier time”, and *do the needful* means “do what is necessary”. Both are regular words of Indian English, so she should not treat them as mistakes. In real work, if any part is unclear, she can check with the writer, for example by asking, “Do you mean an earlier time on Tuesday?” When she interprets, she can choose plain words that her listeners know, such as “please move the meeting earlier, to Tuesday, and do what is needed”. A clear check is more useful than a guess."}
   ],
   apply:{
    intro:"These tasks use the recordings in this lesson and your own notes. Nothing needs an account.",
    tasks:[
     {t:"Make a listening table for the unit", how:[
       "Make a table with eight rows, one for each speaker in the lab. Add three columns: the *r* after a vowel, the vowel in *ask* or *snack*, and one more feature of your choice.",
       "Listen to each recording twice. Write only what you hear, such as “r pronounced”, “short vowel” or “not sure”.",
       "Write two sentences about your table. Use the words *typical* and *one speaker*."
     ], write:"My table… two sentences with typical and one speaker…"},
     {t:"Compare with Units 3 and 4", how:[
       "Return to the lab of Unit 3 or Unit 4, and listen again to one speaker there.",
       "Choose one speaker from this lab. Compare the two speakers on the *r* and on one more feature.",
       "Write three sentences. Say where the two speakers are alike, where they differ and what is typical for each place."
     ], write:"Speaker A… Speaker B… alike in… different in… typical…"}
    ],
    proof:"A table of eight speakers with careful notes, two sentences that use *typical* and *one speaker*, and a comparison with one speaker from Unit 3 or Unit 4."
   },
   read:[
    {book:"eling", where:"Chapter 3, Phonetics, section 3.12 “Tone and intonation”", note:"Read it before the lab if you want to describe pitch and rhythm in more detail."}
   ]
  }
  ],
  checkpoint:["e6u5-q03","e6u5-q06","e6u5-q09","e6u5-q12","e6u5-q16","e6u5-q21","e6u5-q26","e6u5-q30","e6u5-q35","e6u5-q38","e6u5-q42","e6u5-q45"],
  cpBank:[
   Q("e6u5-cp01","e6u5-l1",1,"Which statement about *prepone* is the most accurate?",1,[
     ["It is a mistake for *postpone*.","*Prepone* is a regular word in Indian English. It was formed on the pattern of *postpone*."],
     ["It means to move an event earlier, as a regular Indian English word.","You’ll find *prepone* in many large dictionaries."],
     ["It means to cancel an event.","When you prepone an event, it still takes place, so the word doesn’t mean cancel."],
     ["It is used only in writing by one company in Mumbai, and not in speech.","Many speakers of Indian English use this word, not just one company."]]),
   Q("e6u5-cp02","e6u5-l1",2,"A reader sees the price “4 crore rupees”. How many rupees is that?",2,[
     ["400,000","400,000 is 4 lakh. One crore is 100 lakh, so it’s much more."],
     ["4,000,000","4,000,000 is 40 lakh. One crore is 10,000,000."],
     ["40,000,000","One crore is 10,000,000, so 4 crore is 40,000,000."],
     ["400,000,000","400,000,000 is 40 crore, so you have one zero too many."]]),
   Q("e6u5-cp03","e6u5-l1",3,"A student writes, “Indian English speakers say *isn’t it?* because they cannot learn English tags.” What is wrong with the claim?",3,[
     ["Nothing is wrong with it.","The student judges the speakers and names a cause without any evidence."],
     ["The tag *isn’t it?* does not exist in any variety.","The tag does exist. eWAVE documents it as a feature of Indian English."],
     ["Only speakers of Hindi use it.","Many speakers with other first languages use this tag too."],
     ["The tag is a regular feature of Indian English, and the claim treats a feature as a failure.","A feature is a systematic pattern that proficient speakers share, so this tag doesn’t show that anyone failed to learn something."]]),
   Q("e6u5-cp04","e6u5-l2",1,"Which country in Lesson 2 was never ruled by Britain?",1,[
     ["Pakistan","Pakistan was part of British India until 1947."],
     ["Nepal","Nepal had contact with British India, but it was never a colony."],
     ["Sri Lanka","Sri Lanka was a British colony called Ceylon until 1948."],
     ["Bangladesh","Bangladesh was part of British India, and later it was part of Pakistan."]]),
   Q("e6u5-cp05","e6u5-l2",2,"What does it mean to call English the *link language* of Sri Lanka?",0,[
     ["It is a language that people with different first languages share.","A link language connects people who grew up with different languages. The Thirteenth Amendment of 1987 uses this term for English."],
     ["It is the only official language.","The official languages of Sri Lanka are Sinhala and Tamil."],
     ["It is the first language of most people on the island of Sri Lanka.","The first language of most people in Sri Lanka is Sinhala or Tamil."],
     ["It is a language that the law has banned.","The law in Sri Lanka doesn’t ban English."]]),
   Q("e6u5-cp06","e6u5-l3",1,"Which statement about colloquial Singapore English is the most accurate?",2,[
     ["It is broken English.","Researchers describe this variety as a regular system, so *broken* is the wrong word for it."],
     ["It is the only English in Singapore, used in school, news and at home.","Most Singaporeans also use a standard form of English."],
     ["It has its own grammar, and many speakers also use the standard.","Speakers of both varieties choose which one to use."],
     ["It is the same as British English.","Colloquial Singapore English has features that you won’t find in British English."]]),
   Q("e6u5-cp07","e6u5-l3",3,"A visitor hears a Singaporean friend say *Okay lor* and decides that the friend is angry. What is the best response?",1,[
     ["The visitor is right, because the particle *lor* always shows anger in Singapore English.","*Lor* doesn’t always show anger, because particles don’t have one fixed meaning."],
     ["The visitor should not guess, because a particle’s meaning depends on context.","The meaning of a particle depends on tone and context, and *lor* often shows acceptance. If the visitor isn’t sure, it’s better to ask the friend than to guess."],
     ["The friend is making a mistake in English.","*Lor* is a regular particle of colloquial Singapore English, so the friend didn’t make a mistake."],
     ["The visitor should use *lor* in the reply to be polite.","A visitor who copies a particle can sound unnatural. It’s better to listen first."]]),
   Q("e6u5-cp08","e6u5-l4",1,"Who were the Thomasites?",3,[
     ["Filipino teachers who left in 1901","The Thomasites didn’t leave the Philippines. They were American teachers who arrived there."],
     ["British soldiers in Malaya","The Thomasites weren’t soldiers, and they didn’t go to Malaya."],
     ["The first speakers of Taglish","The Thomasites were teachers. Taglish has a different history."],
     ["About 500 American teachers who arrived in the Philippines in 1901","The Thomasites got their name from their ship, the *Thomas*."]]),
   Q("e6u5-cp09","e6u5-l4",3,"Daniel says, “Taglish speakers are not good at either language.” What is the best reply?",0,[
     ["Mixing follows regular patterns and needs good control of both languages, so it shows skill.","These speakers also choose when not to mix, and that takes skill too."],
     ["He is right, because mixing means that the speaker does not know the words.","Speakers mix because they choose to, and they need to know the grammar of both languages to do it."],
     ["Taglish is used only by children.","Many adults use Taglish too."],
     ["Taglish is not a real way of speaking.","Taglish is a common way of speaking, and it follows regular patterns."]]),
   Q("e6u5-cp10","e6u5-l5",1,"In the scheme of Smith and Nelson, what is *comprehensibility*?",2,[
     ["Recognizing the words and sounds","When you recognize the words and sounds, that’s called intelligibility."],
     ["Seeing what the speaker wants","When you see what the speaker wants, that’s called interpretability."],
     ["Knowing what the sentence means","Comprehensibility is the second level of understanding. It comes after recognizing the words."],
     ["Pronouncing the *r* after a vowel","Pronouncing the *r* after a vowel is called rhoticity, and that’s a different topic."]]),
   Q("e6u5-cp11","e6u5-l5",2,"Which note about a recording is the most careful?",1,[
     ["“This speaker is hard to understand, so this variety is hard for everyone.”","One listener had difficulty with one speaker. You can’t turn that into a fact about a whole variety."],
     ["“I did not hear an *r* in *store*, and one speaker is one person.”","This note says what the listener heard and adds a limit. A full claim can also say that a missing *r* is typical in many descriptions of this place."],
     ["“All speakers from this place drop their *r*.”","This note turns one speaker into a rule for everyone, and *drop* is a judgment."],
     ["“This accent is the funniest in the lab.”","*Funniest* is a judgment word, and this note uses it to rank an accent."]]),
   Q("e6u5-cp12","e6u5-l5",3,"Kenji hears a recording of a speaker from Colombo who has lived in the US for five years and says, “This is the sound of Sri Lankan English.” What is the best response?",3,[
     ["“Yes, all Sri Lankans sound like this.”","Kenji has only heard one speaker, so he can’t know how all Sri Lankans sound."],
     ["“No, the speaker has lost the Sri Lankan accent after five years in the US.”","You can’t tell this from a recording, and *lost* is a judgment."],
     ["“It is not English at all.”","The speaker is speaking English, and every variety in this unit is a full system."],
     ["“This is one speaker, who has also spent time in the US.”","This speaker has also lived in the US, so the clip can’t tell us what is typical of Sri Lanka. The reply doesn’t claim any more than we know."]])
  ],
  codex:[
   {id:"we-indian-english", title:"Indian English", aka:["Indianization of English","South Asian English"], tags:["world englishes","south asia"],
    summary:"Indian English is a nativized variety with an official role beside Hindi. Retroflex sounds, the invariant tag isn’t it?, emphatic only and itself, and words such as prepone, lakh and crore are features of the variety.",
    levels:{
     starter:[
      "**Indian English** is the English used by many people in India, mostly as an additional language that they learn at school and use every day. It has an official role beside Hindi. India has many languages, so English also works as a link between regions.",
      "Indian English has many regional accents, because each first language shapes the English of its speakers. A few tendencies are often described. Many speakers make /t/ and /d/ with the tongue tip curled back. These are **retroflex** sounds. Many use a dental stop for the *th* sounds.",
      "It also has its own words. *Prepone* means to move earlier. A *lakh* is 100,000 and a *crore* is 10,000,000.",
      "Grammar features that researchers describe include the tag *isn’t it?* for every sentence and the emphatic *only* and *itself*.",
      {key:"A feature is a regular pattern that educated speakers share. In Indian English, retroflex sounds, *prepone* and *crore* are features, and they are not mistakes."}
     ],
     builder:[
      "The Constitution of 1950 named Hindi in the Devanagari script as the official language of the Union and allowed English for 15 years. The Official Languages Act of 1963 let English continue as an additional official language. A 1967 amendment says that this can end only if every state that has not adopted Hindi, and both houses of Parliament, pass resolutions to end it. Check the text of the law before you quote it. The Eighth Schedule lists 22 languages.",
      "Kachru (1983, *The Indianization of English*) described how English took on Indian forms, meanings and ways of speaking. He also described a cline of bilingualism, a scale from users with a little English to highly skilled users.",
      {table:[["Level","Tendency (some speakers)","Example"],["Sound","Retroflex /t d/","*Stella*, *Wednesday*"],["Sound","Dental stops for /θ ð/","*thick*, *these*"],["Grammar","Progressive with stative verbs","*She is knowing the answer.*"],["Grammar","Invariant tag","*You are coming, isn’t it?*"],["Words","Local words","*prepone*, *lakh*, *crore*, *timepass*"]]},
      "Rhythm is often described as more syllable-timed than in General American, and the *r* after a vowel varies by speaker and region. Describe one speaker by what you hear, and add that one speaker is one person."
     ],
     pro:[
      "Kachru’s model places India in the outer circle, where English has an institutional role and a history in education. Scholars also use the Dynamic Model of Schneider (2003, 2007) to place Indian English, and the placement is debated. The size and the diversity of the country mean that no single description fits the whole, so the phrase *Indian English* names a family of accents and styles.",
      "Studies of pronunciation, such as Sailaja (2009), report the retroflex consonants, the dental stops for /θ ð/, monophthong vowels in FACE and GOAT for many speakers, and less vowel reduction than in General American. The last feature contributes to the impression of syllable timing, which is a perceptual label that researchers still debate. These are tendencies, and speakers who learned English in an English-medium school from an early age often differ from speakers who learned it later.",
      "eWAVE and other descriptions report several grammar features in Indian English, including the progressive with stative verbs, the invariant tag *isn’t it?* (and *no?*), and the use of *only* and *itself* to mark focus. Many of these also appear in other outer-circle varieties, such as Singapore and Nigerian English, so they are better seen as shared tendencies of contact varieties than as peculiarities of one country. Such features are used more in speech than in formal writing, and many speakers have a repertoire that includes standard forms.",
      "The census figures on English are self-reports. The Census of India of 2011 recorded a very small share of people with English as the first language, and about one in ten (about 10.6 percent) who reported English as one of their languages. Check the current census tables before you quote a figure. Cross-link: Unit 2 (the second diaspora), Unit 8 (accommodation), and How English Works Unit 3 (rhythm)."
     ]},
    related:["we-south-asian-englishes","we-kachru-circles","we-second-diaspora"],
    read:[{book:"eling", where:"Chapter 10, Language Variation and Change, section 10.6 “Sociolinguistic correlations: Place”"}],
    sources:[{t:"Constitution of India, Part XVII (Official Language)", url:"https://www.mea.gov.in/Images/pdf1/Part17.pdf"},{t:"Electronic World Atlas of Varieties of English (eWAVE)", url:"https://ewave-atlas.org/"}],
    checked:"2026-11"},
   {id:"we-south-asian-englishes", title:"South Asia beyond India", aka:["Pakistani English","Sri Lankan English","Bangladeshi English","Nepali English"], tags:["world englishes","south asia"],
    summary:"Pakistan, Sri Lanka, Bangladesh and Nepal share some tendencies with India and differ in history, law, schools and contact languages. Nepal was never ruled by Britain.",
    levels:{
     starter:[
      "Four countries near India have their own Englishes. **Pakistan** became independent in 1947, and its Constitution names Urdu as the national language. **Sri Lanka** (then Ceylon) became independent in 1948, and English is its link language. **Bangladesh** declared independence in 1971, and Bangla is its state language. **Nepal** was never ruled by Britain, but English is widely taught.",
      "These Englishes share some tendencies, such as retroflex sounds and some words, because the countries share a history and some languages. They also differ. Each country has its own contact languages, school policy and way of using English.",
      {key:"A careful claim names the feature and the place. It does not say that all of South Asia is the same."}
     ],
     builder:[
      "Article 251 of Pakistan’s Constitution of 1973 names Urdu as the national language and says that English may continue to be used for official purposes until arrangements are made to replace it with Urdu. In Sri Lanka, the Sinhala Only Act of 1956 made Sinhala the one official language. The Thirteenth Amendment of 1987 made Sinhala and Tamil official languages and English the link language. In Bangladesh, the Language Movement of 1952 is remembered each year on 21 February.",
      {table:[["Country","Independence","English in law or policy"],["Pakistan","14 August 1947","May be used officially until replaced by Urdu (Article 251)"],["Sri Lanka","4 February 1948","Link language (1987)"],["Bangladesh","Declared 26 March 1971","A required school subject, widely used in higher education"],["Nepal","Never ruled by Britain","Taught from early years, with no official role"]]},
      "Scholars in Sri Lanka, for example Gunesekera (2005) and Meyler (2007), have described Sri Lankan English as a variety with its own identity and vocabulary. There are fewer studies of Bangladeshi and Nepali English, which is a limit of the research."
     ],
     pro:[
      "Mahboob and Ahmar (2004) wrote an overview of the phonology of Pakistani English, and research on Pakistani language policy examines the roles of Urdu, English and regional languages. Because English in Pakistan is tied to class, school type and access, any claim about it should name the group of speakers.",
      "Sri Lankan English has been described with words from Sinhala and Tamil and a smaller number from Portuguese and Dutch, and with features that scholars link to the languages of the island. Researchers also debate whether to treat Sri Lankan English as one variety or as several by community, and these debates are led by Sri Lankan scholars. Use their work for claims about the variety.",
      "Nepal is placed in the expanding circle in Kachru’s model, and some scholars argue that the use of English in private schools, work abroad and media is closer to outer-circle use. The case is evidence that the circles are a simplification. Cross-link: Unit 1 (limits of the circles) and Unit 2."
     ]},
    related:["we-indian-english","we-kachru-circles","we-second-diaspora"],
    read:[{book:"eling", where:"Chapter 10, Language Variation and Change, section 10.2 “Language varies”"}],
    sources:[{t:"Constitution of Pakistan, Part XII, Chapter 4 (Article 251)", url:"https://pakistani.org/pakistan/constitution/part12.ch4.html"},{t:"Electronic World Atlas of Varieties of English (eWAVE)", url:"https://ewave-atlas.org/"}],
    checked:"2026-11"},
   {id:"we-singapore-english", title:"Singapore English", aka:["Singlish","Colloquial Singapore English","Standard Singapore English"], tags:["world englishes","southeast asia"],
    summary:"Singapore has a standard and a colloquial English. Platt (1975) described a continuum and Gupta (1994) described diglossia. Particles such as lah, leh and lor carry meaning through tone and context.",
    levels:{
     starter:[
      "**Singapore English** has two main ends. **Standard Singapore English** (SSE) is used in schools, news and formal speech. **Colloquial Singapore English** (CSE) is used in informal talk, and many people call it *Singlish*. Most Singaporeans use both and choose by setting.",
      "CSE has its own grammar patterns. For example, *Can!* is a full answer that means “yes, that is possible”. It also has particles such as *lah*, *leh* and *lor*, which add a stance through tone and context.",
      "Two models describe the range. Platt (1975) described a **continuum**. Gupta (1994) described **diglossia**.",
      {key:"CSE is a regular system. It is not broken English, and most of its speakers also use standard English."}
     ],
     builder:[
      "Singapore has four official languages, English, Malay, Mandarin and Tamil, and Malay is the national language. Since 1966, students study English and a mother tongue. English is the main language of school, government and business.",
      "Platt (1975) used the terms acrolect, mesolect and basilect for points along a line, and he called the basilect a *creoloid*, a word that later scholars find controversial. Gupta (1994, *The Step-Tongue*) argued that the community has two distinct varieties, and that speakers choose between them. The two models are two ways to describe the same range.",
      "The Speak Good English Movement began in 2000 as a government campaign to promote standard English. Supporters see it as help with international communication. Critics see CSE as part of Singaporean identity and fear that the campaign judges its speakers. A fair account reports both views.",
      "A reading of a written text shows pronunciation only. It cannot show particles, grammar or code-switching."
     ],
     pro:[
      "Gupta (1992) described the pragmatic particles of CSE and argued that each has a range of meanings that depends on tone and context. Many descriptions summarize *lah* as a particle that adds a friendly, firm or insistent tone, *leh* as one that often softens, and *lor* as one that often marks something obvious or accepted. These summaries are simplified, and researchers do not agree on every detail. The particles appear in Malaysian English too, but their uses may differ.",
      "Grammar features described for CSE include a zero copula before adjectives, *already* as a marker of a finished event, a topic-first structure, and *can* as a full answer. Lim (2004, ed.) and Deterding (2007) are standard references. The sources of these features are debated. Scholars point to Chinese languages such as Hokkien and Cantonese, to Malay, and to general patterns in contact languages, and the most likely answer is a mix.",
      "In Schneider’s Dynamic Model (2003, 2007), Singapore English is usually placed in Phase 4, endonormative stabilization, and the placement is debated. The English language policy and the bilingual education policy of 1966 are central to this placement. Cross-link: Unit 2 (Schneider), Unit 4 (discourse markers) and Unit 8."
     ]},
    related:["we-philippine-english","we-malaysian-english","we-schneider-dynamic-model"],
    read:[{book:"eling", where:"Chapter 3, Phonetics, section 3.12 “Tone and intonation”"}],
    sources:[{t:"Electronic World Atlas of Varieties of English (eWAVE)", url:"https://ewave-atlas.org/"},{t:"Singlish (overview and references), Wikipedia", url:"https://en.wikipedia.org/wiki/Singlish"}],
    checked:"2026-11"},
   {id:"we-philippine-english", title:"Philippine English and Taglish", aka:["Taglish","Thomasites"], tags:["world englishes","southeast asia"],
    summary:"English became the language of school under US rule from 1901. Philippine English has its own words, is described as rhotic and American-influenced, and Taglish is a regular pattern of code-switching.",
    levels:{
     starter:[
      "In 1901, about 500 American teachers, the **Thomasites**, arrived in the Philippines and began to teach in English. The Philippines became independent on 4 July 1946. Today the Constitution of 1987 names Filipino and English as the official languages.",
      "**Philippine English** has its own words, such as *comfort room* for a restroom, *for a while* for “please wait” on the phone, and *open the light* for “turn on the light”. It is described as rhotic and influenced by American English.",
      "**Taglish** is the mixing of Tagalog and English. It follows regular patterns, and it is a skill of speakers who know both languages.",
      {key:"Mixing languages is a skill. It does not mean that a speaker is weak in either language."}
     ],
     builder:[
      "Bautista (2000) argued that a standard Philippine English can be defined from the usage of educated speakers. Words come from English with a local meaning (*comfort room*, *batchmate*), from Spanish (*merienda*, *despedida*) and from Tagalog and other Philippine languages (*pasalubong*).",
      "In Taglish, a speaker can put an English word into a Tagalog sentence, as in *Mag-submit ka ng report bukas* (“Submit the report tomorrow”). The speaker must know the grammar of both languages. Speakers also choose to avoid mixing in some settings.",
      "Policy has changed. A bilingual policy from 1974 used English and Filipino. A mother tongue–based policy began in 2009 and was put into law in 2013. Republic Act 12027, which lapsed into law on 10 October 2024, ended the mother tongue as the medium of instruction from kindergarten to Grade 3 and says that the medium reverts to Filipino and, until the law says otherwise, English. Regional languages are auxiliary."
     ],
     pro:[
      "The labels *rhotic* and *American-influenced* describe tendencies, and research on educated Philippine speech also reports local features of stress, vowels and grammar. Treat any description as a tendency and check the speaker group. A recording of a speaker who has lived abroad, for example in Canada or the US, cannot show what is typical of the country.",
      "Research on Taglish reports patterns in where speakers switch, and it treats switching as a sign of control of both languages. Attitudes differ by setting and by generation. Some people see Taglish as a mark of identity, and some prefer a more formal register for school or work. A description should report both attitudes without ranking them.",
      "School policy is a field of debate. Supporters of English or Filipino in the first grades point to the wishes of families and to the cost of materials in many languages. Critics point to studies in many countries which show that children learn well in a language they know. Cross-link: Unit 2 (the Philippines under US rule), Unit 8 and Unit 9."
     ]},
    related:["we-malaysian-english","we-singapore-english","we-second-diaspora"],
    read:[{book:"eling", where:"Chapter 10, Language Variation and Change, section 10.2 “Language varies”"}],
    sources:[{t:"Republic Act No. 12027 (2024), Lawphil", url:"https://lawphil.net/statutes/repacts/ra2024/ra_12027_2024.html"},{t:"Electronic World Atlas of Varieties of English (eWAVE)", url:"https://ewave-atlas.org/"}],
    checked:"2026-11"},
   {id:"we-malaysian-english", title:"Malaysian English and Manglish", aka:["Manglish","PPSMI"], tags:["world englishes","southeast asia"],
    summary:"Malaysian English has a more formal and a colloquial form. Malay is the national language, and school policy on English has changed several times, so dates need care.",
    levels:{
     starter:[
      "**Malaysian English** is the English of a country with many languages. Malaya became independent on 31 August 1957, and Malaysia was formed on 16 September 1963. Malay is the national language, and English stayed important in law, business and higher education.",
      "Researchers describe a more formal Malaysian English and a colloquial form that many people call **Manglish**. Manglish uses particles such as *lah*, *meh* and *kan*, and words from Malay, Chinese languages and Tamil, such as *makan* and *kopitiam*.",
      {key:"Malaysian English and Singapore English share some features, but they are not the same. Check the place before you claim a meaning."}
     ],
     builder:[
      "English-medium schools were replaced by Malay-medium schools in stages from 1970. Schools that teach in Chinese or Tamil in the primary years remained. A policy known as PPSMI began in 2003 and taught mathematics and science in English. The government later decided to end it, and schools returned to Malay and the other school languages in the early 2010s. A Dual Language Programme later allowed some schools to teach these subjects in English.",
      "Dates differ between sources, and the policies were applied in stages, so check a current official source before you quote a year. Supporters of English in science point to university and work. Critics point to students’ learning in a language they know, and to teachers and rural schools. Both sides want students to do well."
     ],
     pro:[
      "As in Singapore, descriptions of Malaysian English use the ideas of a continuum and of two varieties, and the same warnings apply. A model is a tool. The particles that Malaysian English shares with Singapore English may differ in use, and researchers advise against assuming that a particle has the same meaning in both places.",
      "Malaysia is a multilingual country in which people of Malay, Chinese, Indian and other backgrounds use English with different first languages. For this reason, a single speaker in a recording is a weak basis for claims about the whole country, and this is also true when the speaker has lived in more than one place. Cross-link: Unit 2 and Unit 8."
     ]},
    related:["we-singapore-english","we-philippine-english","we-listening-accents"],
    read:[{book:"eling", where:"Chapter 10, Language Variation and Change, section 10.6 “Sociolinguistic correlations: Place”"}],
    sources:[{t:"Electronic World Atlas of Varieties of English (eWAVE)", url:"https://ewave-atlas.org/"},{t:"Pengajaran dan Pembelajaran Sains dan Matematik Dalam Bahasa Inggeris (PPSMI), Wikipedia", url:"https://en.wikipedia.org/wiki/Pengajaran_dan_Pembelajaran_Sains_dan_Matematik_Dalam_Bahasa_Inggeris"}],
    checked:"2026-11"}
  ],
  terms:[
   {id:"we-cline-of-bilingualism", term:"Cline of bilingualism", def:"Kachru’s scale of users of English in India, from users with a little English to users who are very skilled in it.", codex:"we-indian-english"},
   {id:"we-retroflex", term:"Retroflex", def:"A sound made with the tongue tip curled back toward the roof of the mouth. Many Indian languages have retroflex consonants, and many speakers of Indian English use them for /t/ and /d/.", codex:"we-indian-english"},
   {id:"we-stative-progressive", term:"Progressive with stative verbs", def:"The use of *be + -ing* with verbs such as *know*, *have* and *love*, as in *She is knowing the answer*. It is documented in Indian English and in many other varieties.", codex:"we-indian-english"},
   {id:"we-invariant-tag", term:"Invariant tag", def:"A question tag that does not change with the sentence, such as *isn’t it?* in Indian English or *innit* in London English.", codex:"we-indian-english"},
   {id:"we-lakh-crore", term:"Lakh and crore", def:"South Asian words for numbers. A lakh is 100,000, and a crore is 10,000,000 (100 lakh).", codex:"we-indian-english"},
   {id:"we-link-language", term:"Link language", def:"A language that people with different first languages use to talk to each other. English is the link language of Sri Lanka in the Thirteenth Amendment of 1987.", codex:"we-south-asian-englishes"},
   {id:"we-sse", term:"Standard Singapore English (SSE)", def:"The English of schools, news and formal speech in Singapore. Its grammar is close to other standard Englishes, and it has a local pronunciation and some local words.", codex:"we-singapore-english"},
   {id:"we-cse", term:"Colloquial Singapore English (CSE)", def:"The English of informal talk in Singapore, with its own grammar patterns and particles. Many people call it Singlish.", codex:"we-singapore-english"},
   {id:"we-speech-continuum", term:"Speech continuum", def:"A range of varieties with no clear break between them. Platt (1975) used the terms acrolect, mesolect and basilect for points along the Singapore range.", codex:"we-singapore-english"},
   {id:"we-diglossia", term:"Diglossia", def:"A situation in which a community uses two distinct varieties for different settings, such as a formal one and an informal one. Gupta (1994) used this idea for Singapore.", codex:"we-singapore-english"},
   {id:"we-discourse-particle", term:"Discourse particle", def:"A short word at the end of a phrase that adds a stance or a feeling, such as *lah*, *leh* and *lor* in Singapore English. Its meaning depends on tone and context.", codex:"we-singapore-english"},
   {id:"we-sgem", term:"Speak Good English Movement", def:"A government campaign in Singapore, begun in 2000, that promotes standard English. Supporters and critics give different reasons for their views.", codex:"we-singapore-english"},
   {id:"we-thomasites", term:"Thomasites", def:"About 500 American teachers who arrived in the Philippines in August 1901 on the ship *Thomas* to set up a school system taught in English.", codex:"we-philippine-english"},
   {id:"we-taglish", term:"Taglish", def:"The mixing of Tagalog and English in one conversation or sentence. It follows regular patterns and is a skill of people who know both languages.", codex:"we-philippine-english"},
   {id:"we-mtb-mle", term:"Mother tongue–based multilingual education", def:"A school policy that uses the child’s first language in the early grades. The Philippines used it from 2009 and ended it as the medium of instruction for kindergarten to Grade 3 in 2024.", codex:"we-philippine-english"},
   {id:"we-manglish", term:"Manglish", def:"A popular name for colloquial Malaysian English, which has particles such as *lah*, *meh* and *kan* and words from Malay, Chinese languages and Tamil.", codex:"we-malaysian-english"},
   {id:"we-ppsmi", term:"PPSMI", def:"The Malaysian policy, begun in 2003, of teaching mathematics and science in English. It was later ended, and the details differ between sources.", codex:"we-malaysian-english"},
   {id:"we-smith-nelson-levels", term:"Three levels of understanding", def:"Smith and Nelson’s (1985) scheme: intelligibility (recognizing words), comprehensibility (knowing what the sentence means) and interpretability (seeing what the speaker means).", codex:"we-intelligibility-respect"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   Q("e6u5-q01","e6u5-l1",1,"What did Kachru (1983) argue about Indian English?",2,[
     ["That it is a poor copy of British English and should be corrected","Kachru argued the opposite. He didn’t see Indian English as a poor copy."],
     ["That it exists only in writing","People speak Indian English as well as write it."],
     ["That it took on Indian forms and is a variety in its own right","In India, English took on Indian forms and meanings. Kachru called his book *The Indianization of English*."],
     ["That it has no regional accents","Indian English has many regional accents."]]),
   Q("e6u5-q02","e6u5-l1",1,"What does the word *prepone* mean?",1,[
     ["To cancel an event","*Prepone* doesn’t mean cancel, because the event still takes place."],
     ["To move an event to an earlier time","*Prepone* is the opposite of *postpone*."],
     ["To move an event to a later time","The word for moving an event to a later time is *postpone*."],
     ["To make an event longer","*Prepone* tells you about when an event takes place, not about how long it is."]]),
   Q("e6u5-q03","e6u5-l1",1,"How many rupees is 2 lakh rupees?",3,[
     ["2,000","One lakh is much more than a thousand, so 2 lakh can’t be 2,000."],
     ["20,000","One lakh is 100,000, not 10,000."],
     ["2,000,000","2,000,000 is 20 lakh, so you have one zero too many."],
     ["200,000","One lakh is 100,000, so 2 lakh is 200,000."]]),
   Q("e6u5-q04","e6u5-l1",2,"Which description of a retroflex /t/ is correct?",0,[
     ["The tongue tip is curled back toward the roof of the mouth.","A retroflex sound gets its name from this curled tongue position."],
     ["The sound is made with the lips.","You make a retroflex /t/ with your tongue, not with your lips."],
     ["The sound is made in the throat.","A sound that you make in the throat is a glottal stop."],
     ["The sound is a nasal sound.","For a nasal sound, the air goes out through the nose. A /t/ doesn’t work that way."]]),
   Q("e6u5-q05","e6u5-l1",2,"Which statement is the most accurate about *isn’t it?* in Indian English?",1,[
     ["It is used only by learners of English who have not learned other tags.","Many proficient speakers use this tag, not only learners."],
     ["It is an invariant tag documented as a feature of the variety.","eWAVE documents this tag. *Invariant* means that it stays the same after every kind of sentence."],
     ["It is a mistake in every setting.","When a whole community shares a regular pattern, it’s a feature and not a mistake."],
     ["It means that the speaker is angry.","*Isn’t it?* is a question tag, and it doesn’t show anger."]]),
   Q("e6u5-q06","e6u5-l1",2,"Meera’s first language is Malayalam. She learned English at school from age five and uses it every day in India. What is the most accurate statement?",2,[
     ["She is not a real user of Indian English.","Many users of Indian English learned it at school, just like Meera."],
     ["She is a user of English only when she is in an inner-circle country such as the UK.","The circles describe countries, not people. Meera uses English every day in India."],
     ["She is a user of Indian English with Malayalam as her first language.","*First language* only tells you which language Meera learned first. It doesn’t show how well she uses English."],
     ["She should use only British forms.","Meera doesn’t need to switch to British forms, because no variety is more correct than another."]]),
   Q("e6u5-q07","e6u5-l1",3,"A manager abroad reads, “Kindly do the needful.” What is the best way to respond?",3,[
     ["Decide that the writer made a mistake.","This is a regular phrase in Indian English, so the writer didn’t make a mistake."],
     ["Ignore the message.","The writer is asking for something, so the manager should answer the message."],
     ["Reply that the phrase is not English and ask the writer to rewrite it.","The phrase is English, and many dictionaries and style guides discuss it."],
     ["Read it as “please do what is necessary”, and check details.","The manager accepts the phrase as a feature of Indian English and checks the details, so nothing gets misunderstood."]]),
   Q("e6u5-q08","e6u5-l1",3,"A student hears one speaker from Chennai and writes, “Indian English speakers all have this accent.” What is wrong with the claim?",1,[
     ["Nothing is wrong with it.","The student has only heard one speaker, and that can’t show a pattern for the whole country."],
     ["One speaker is one person, and India has many accents.","People in India have many first languages and many accents of English. A careful claim would only say what this speaker does."],
     ["The speaker must be from Mumbai, because Chennai speakers sound different.","The claim doesn’t give you any reason to think of Mumbai."],
     ["Indian English has no accent.","Every variety of English has accents, and so does Indian English."]]),
   Q("e6u5-q09","e6u5-l1",2,"Which pair is correct?",0,[
     ["*lakh*, 100,000, and *crore*, 10,000,000","One crore is the same as 100 lakh."],
     ["*lakh*, 1,000, and *crore*, 100,000","Both numbers are too small. A lakh is 100,000, and a crore is 10,000,000."],
     ["*lakh*, 10,000,000, and *crore*, 100,000","The two numbers are the wrong way around."],
     ["*lakh*, 100, and *crore*, 10,000","Both numbers are far too small."]]),
   /* ---- Lesson 2 ---- */
   Q("e6u5-q10","e6u5-l2",1,"When did Pakistan become independent?",2,[
     ["15 August 1947","India became independent on 15 August 1947."],
     ["4 February 1948","Ceylon became independent on 4 February 1948."],
     ["14 August 1947","Pakistan became independent one day before India."],
     ["26 March 1971","Bangladesh declared its independence on 26 March 1971."]]),
   Q("e6u5-q11","e6u5-l2",1,"What does the Thirteenth Amendment (1987) of Sri Lanka say about English?",0,[
     ["English is the link language","The amendment names English as the link language. Sinhala and Tamil are the official languages."],
     ["English is the only official language","The official languages are Sinhala and Tamil."],
     ["English is banned in schools","The amendment doesn’t ban English."],
     ["English is the national language of Sri Lanka","The amendment uses a different term for English. It calls it the link language."]]),
   Q("e6u5-q12","e6u5-l2",1,"What is the Language Movement of 1952?",0,[
     ["Protests in Dhaka for Bangla to be a state language of Pakistan","People remember the Language Movement every year on 21 February."],
     ["A campaign for English in Pakistan","The protesters wanted a state language, but it was Bangla, not English."],
     ["A law that made English official in Nepal","Nepal didn’t have a law like this."],
     ["A school policy of Sri Lanka","The Language Movement took place in Dhaka, not in Sri Lanka."]]),
   Q("e6u5-q13","e6u5-l2",2,"Which statement about Nepal is the most accurate?",3,[
     ["It was a British colony until 1947.","Britain never ruled Nepal."],
     ["English is not taught there.","Many schools in Nepal teach English."],
     ["English is the first language of most people, because schools teach it early.","Most people in Nepal speak Nepali or another local language as their first language."],
     ["English spread there through schools, media and work abroad.","Nepal had contact with British India, but Britain never ruled it. English can spread without colonial rule."]]),
   Q("e6u5-q14","e6u5-l2",2,"The Sinhala Only Act was passed in",1,[
     ["1948","Ceylon became independent in 1948."],
     ["1956","The act made Sinhala the one official language."],
     ["1971","Bangladesh became independent in 1971."],
     ["1987","The Thirteenth Amendment is from 1987."]]),
   Q("e6u5-q15","e6u5-l2",2,"Article 251 of Pakistan’s Constitution of 1973 says that English",2,[
     ["is banned for official use","The article lets people go on using English, so it isn’t a ban."],
     ["is the national language of Pakistan, and Urdu is used only at home","The national language of Pakistan is Urdu."],
     ["may continue for official purposes until Urdu replaces it","Clause 2 says, in short, that English may be used until arrangements are made to replace it with Urdu."],
     ["must be used in all schools","The article is about official purposes, not about schools."]]),
   Q("e6u5-q16","e6u5-l2",3,"A classmate says, “Pakistani English is just Indian English.” What is the best reply?",3,[
     ["“You are right, because the two countries are close and share a history.”","Two countries can be close to each other and still have different varieties of English."],
     ["“No, they share nothing.”","The two varieties do share some tendencies."],
     ["“Pakistani English does not exist.”","Pakistani English does exist, and researchers have described it."],
     ["“They share some tendencies and differ in others.”","The two varieties share some history, but they differ in contact languages, policy and words. If you want to compare them carefully, name the feature that you mean."]]),
   Q("e6u5-q17","e6u5-l2",3,"Daniel hears a speaker from Dhaka who has lived in the US for one year, and says, “This is the sound of Bangladeshi English.” What is the best response?",0,[
     ["“This is one speaker, and the year abroad may matter.”","One clip can’t tell us what is typical of Bangladesh. The reply doesn’t go beyond what Daniel has heard."],
     ["“Yes, all Bangladeshis sound like this.”","Daniel has heard one speaker, so he can’t say anything about all Bangladeshis."],
     ["“No, the speaker has lost the Bangladeshi accent after a year in the US.”","*Lost* is a judgment, and you can’t tell this from a clip."],
     ["“Bangladeshi English is not real English.”","Bangladeshi English is English, and every variety is a full system."]]),
   Q("e6u5-q18","e6u5-l2",2,"Which is the most careful summary of what people think about English in schools in South and Southeast Asia?",2,[
     ["Everybody agrees that English-medium schools are best.","People disagree about this, and each view has its reasons."],
     ["Everybody agrees that home languages should replace English.","People disagree about this question too."],
     ["Families often see English as a route to study and work, and others worry about cost, inequality and the status of home languages.","Both views exist, so a fair summary reports both."],
     ["School policy has no effect on the variety of English.","School policy does have an effect. It shapes who learns English and how they learn it."]]),
   /* ---- Lesson 3 ---- */
   Q("e6u5-q19","e6u5-l3",1,"Which are the four official languages of Singapore?",1,[
     ["English, Mandarin, Hokkien and Malay","Hokkien isn’t an official language of Singapore."],
     ["English, Malay, Mandarin and Tamil","Singapore has four official languages, and Malay is also the national language."],
     ["English, Hindi, Malay and Tamil","Hindi isn’t an official language of Singapore."],
     ["English, Cantonese, Malay and Tamil","Cantonese isn’t an official language of Singapore, but Mandarin is."]]),
   Q("e6u5-q20","e6u5-l3",1,"What does *Can!* mean as a full answer in colloquial Singapore English?",0,[
     ["Yes, that is possible","For the opposite answer, speakers say *Cannot*."],
     ["No, that is not possible","To say that something isn’t possible, speakers use *Cannot*."],
     ["Please say it again","*Can!* answers a question. It doesn’t ask the speaker to repeat anything."],
     ["I do not know","*Can!* is a clear answer, so it doesn’t express doubt."]]),
   Q("e6u5-q21","e6u5-l3",1,"Who described the Singapore English speech continuum in 1975?",3,[
     ["Gupta","Gupta is known for writing about diglossia in 1994."],
     ["Kachru","Kachru’s work from 1983 is about India."],
     ["Schneider","Schneider’s model came later, in 2003 and 2007."],
     ["Platt","Platt used the terms acrolect, mesolect and basilect for the levels of the continuum."]]),
   Q("e6u5-q22","e6u5-l3",2,"What is the main idea of Gupta’s diglossia model?",2,[
     ["There is only one variety of English in Singapore.","Gupta’s model describes two varieties, not one."],
     ["Speakers cannot change variety.","In Gupta’s model, speakers do change variety, depending on the setting."],
     ["Speakers have two distinct varieties and choose between them by setting.","Gupta emphasized that speakers make a choice."],
     ["Colloquial Singapore English is a mistake.","Gupta described it as a variety with its own features, not as a mistake."]]),
   Q("e6u5-q23","e6u5-l3",2,"Which statement about the particle *lah* is the most accurate?",1,[
     ["It has one fixed meaning in every sentence.","The meaning of *lah* depends on the tone, the context and the speaker."],
     ["It adds a tone that depends on context.","*Lah* can sound friendly, firm or insistent, so researchers are careful when they describe it."],
     ["It is a mistake in grammar.","*Lah* is a regular particle, not a grammar mistake."],
     ["It is used only in Malaysia.","People use *lah* in both Singapore and Malaysia."]]),
   Q("e6u5-q24","e6u5-l3",2,"A speaker reads aloud a fixed English paragraph that begins “Please call Stella”. Which feature can this reading show?",0,[
     ["Pronunciation","The words are already on the page, so a reading only shows you how the speaker pronounces them."],
     ["The use of particles","The text has no particles in it, and reading aloud isn’t casual talk."],
     ["Code-switching","The reader follows a fixed text and doesn’t choose which language to use."],
     ["The use of *already* for a finished event","The grammar is already in the text, so the reader doesn’t choose it."]]),
   Q("e6u5-q25","e6u5-l3",2,"The Speak Good English Movement began in",3,[
     ["1819","In 1819, Raffles set up his trading post."],
     ["1965","Singapore became independent in 1965."],
     ["1966","The bilingual policy is from 1966."],
     ["2000","The movement is a government campaign that promotes standard English."]]),
   Q("e6u5-q26","e6u5-l3",3,"A visitor says, “Singlish is broken English.” What is the best reply?",1,[
     ["“You are right, because it has no rules of grammar.”","Singlish does have rules, and researchers have described them."],
     ["“Researchers describe it as a regular system.”","Many speakers also use standard English and choose by setting. This fits both the continuum and the diglossia model."],
     ["“It is the same as British English.”","Singlish has features that you won’t find in British English."],
     ["“It is a secret language.”","There’s no secret about Singlish. It’s an ordinary variety."]]),
   Q("e6u5-q27","e6u5-l3",3,"Which is the fairest summary of the debate about the Speak Good English Movement?",2,[
     ["Everyone supports it, because standard English helps in school and at work.","The movement also has critics, so not everyone supports it."],
     ["Everyone opposes it.","The movement also has supporters, and they have their reasons too."],
     ["Supporters stress school and work, and critics stress identity.","Supporters say that standard English helps with school, work and international communication. Critics see colloquial English as part of their identity and fear that the campaign judges speakers. A fair summary reports both."],
     ["It had no effect on anyone.","Nothing supports this claim, and it leaves out both views."]]),
   /* ---- Lesson 4 ---- */
   Q("e6u5-q28","e6u5-l4",1,"When did the Thomasites arrive in the Philippines?",2,[
     ["1898","The Treaty of Paris was signed in 1898."],
     ["1946","The Philippines became independent in 1946."],
     ["1901","About 500 teachers arrived in August 1901."],
     ["2024","Republic Act 12027 is from 2024."]]),
   Q("e6u5-q29","e6u5-l4",1,"What does *comfort room* mean in Philippine English?",0,[
     ["A restroom","People often shorten *comfort room* to CR."],
     ["A room for rest","You might guess this from the words, but the phrase has a different, local meaning."],
     ["A bedroom","A comfort room isn’t a room for sleeping."],
     ["A waiting room","A comfort room isn’t a place where people wait."]]),
   Q("e6u5-q30","e6u5-l4",1,"What do *open the light* and *close the light* mean?",3,[
     ["Open a window and close a window","Both phrases are about the light, not about a window."],
     ["Make the light brighter and dimmer","Both phrases are about switching the light, not about how bright it is."],
     ["Turn off the light and turn on the light","You have the two meanings the wrong way around."],
     ["Turn on the light and turn off the light","These phrases follow the pattern of the Tagalog verbs for *open* and *close*."]]),
   Q("e6u5-q31","e6u5-l4",2,"Which of these is a real Taglish sentence pattern?",1,[
     ["A sentence in only one language","Taglish always mixes two languages."],
     ["*Mag-submit ka ng report bukas.* (a Tagalog frame with an English verb)","The speaker needs to know the grammar of both languages to build this sentence."],
     ["A sentence with no verb","A missing verb isn’t what makes a sentence Taglish. Taglish mixes Tagalog and English."],
     ["A sentence in a third language","Taglish is a mix of Tagalog and English, so there’s no third language in it."]]),
   Q("e6u5-q32","e6u5-l4",2,"What does Republic Act 12027 (2024) say about the medium of instruction from kindergarten to Grade 3?",2,[
     ["It must be English only.","English isn’t the only medium. The act returns to Filipino and, until the law says otherwise, English."],
     ["It must be the mother tongue only, as in the policy of 2009.","The act did the opposite: it ended the use of the mother tongue as the medium."],
     ["Filipino and English, with regional languages as auxiliary","Section 1 says, in short, that the medium goes back to Filipino and, until the law says otherwise, English."],
     ["It bans regional languages.","The act doesn’t ban regional languages. It gives them the role of auxiliary languages."]]),
   Q("e6u5-q33","e6u5-l4",2,"Which statement about Malaysian school policy is the most careful?",0,[
     ["It has changed several times, so check the dates in a current official source.","The policies were introduced in stages, so it’s easy to mix up the dates."],
     ["It has never changed.","The policy has changed. English-medium schools were replaced from 1970, and PPSMI began in 2003."],
     ["English was always the medium of all schools.","Malay is the national language and the main medium in schools."],
     ["English has been banned.","Schools in Malaysia still teach English as a subject."]]),
   Q("e6u5-q34","e6u5-l4",2,"Which pair of dates is correct?",3,[
     ["Malaya became independent in 1946 and Malaysia was formed in 1957.","Both dates are wrong here."],
     ["Malaya became independent in 1963 and Malaysia was formed in 1957.","The two dates are the wrong way around."],
     ["Malaya became independent in 1965 and Malaysia was formed in 1970.","Both dates are wrong here."],
     ["Malaya became independent in 1957 and Malaysia was formed in 1963.","The exact dates are 31 August 1957 and 16 September 1963. Singapore joined Malaysia in 1963 and left in 1965."]]),
   Q("e6u5-q35","e6u5-l4",3,"Cheska Ibabao, a master’s student from the Philippines, hears a classmate say, “If you mix Tagalog and English, you cannot speak either language well.” What is the best reply?",1,[
     ["“You are right.”","People who mix two languages well need good control of both."],
     ["“Mixing follows regular patterns and shows skill in both.”","Speakers also choose when not to mix. This reply treats code-switching as a skill."],
     ["“Only children mix languages.”","Adults mix languages too."],
     ["“Taglish is not a real way of speaking, only a habit of the young.”","Taglish is a common way of speaking, and it’s as real as any other."]]),
   Q("e6u5-q36","e6u5-l4",3,"A learner hears a speaker from Quezon City who has also lived in Canada. Which claim is the most careful?",2,[
     ["“This is how all Filipinos speak.”","The learner has only heard one speaker, so there’s no way to know how all Filipinos speak."],
     ["“This speaker has lost Philippine English.”","*Lost* is a judgment, and a clip can’t support it."],
     ["“I can describe what I hear, but not what is typical.”","Someone who has lived in two countries may have features from both. This claim says clearly what the clip can’t show."],
     ["“This speaker’s English is better because of the years in Canada.”","*Better* ranks the speaker, and a careful claim doesn’t do that."]]),
   /* ---- Lesson 5 ---- */
   Q("e6u5-q37","e6u5-l5",1,"What is intelligibility in the scheme of Smith and Nelson (1985)?",0,[
     ["Recognizing the words and sounds","Intelligibility is the first of the three levels."],
     ["Knowing what the sentence means","When you know what a sentence means, that’s called comprehensibility."],
     ["Seeing what the speaker wants","When you see what the speaker wants, that’s called interpretability."],
     ["Speaking without an accent","Everybody has an accent, so nobody can speak without one."]]),
   Q("e6u5-q38","e6u5-l5",1,"What does interpretability mean?",2,[
     ["Recognizing the sounds of the words","When you recognize the sounds of the words, that’s called intelligibility."],
     ["Knowing what a sentence means","When you know what a sentence means, that’s called comprehensibility."],
     ["Seeing what the speaker means by the words","Interpretability is the third level. You understand what the speaker wants to do with the words."],
     ["Translating a sentence into another language","Translating is a separate skill, and it isn’t one of the three levels."]]),
   Q("e6u5-q39","e6u5-l5",2,"Munro and Derwing (1995) found that",1,[
     ["a strong accent always makes speech hard to understand for listeners","Munro and Derwing found that a strong accent and being hard to understand are two separate things."],
     ["accent strength and understanding are not the same thing","A listener can notice a strong accent and still understand every word. The strength of an accent and how well people understand it are two different things."],
     ["listeners cannot adapt to a new accent","Other studies show that listeners do adapt to a new accent."],
     ["accents have no effect on listeners","The study is about the difference between accent and understanding. It doesn’t say that accents have no effect."]]),
   Q("e6u5-q40","e6u5-l5",2,"Which is the first step of the listening routine in Lesson 5?",3,[
     ["Write down every sound","You don’t need to write down every sound. The routine starts with the gist."],
     ["Compare with a typical pattern","You compare with a typical pattern later in the routine."],
     ["Decide whether the accent is good","The routine never asks you to rank an accent."],
     ["Listen for the gist","First, ask yourself what the speaker is doing. You can listen for the details later."]]),
   Q("e6u5-q41","e6u5-l5",2,"You write a note after listening to a speaker. Which note is the most careful?",0,[
     ["“I needed two listenings for this clip.”","The listener describes their own listening and doesn’t blame the speaker."],
     ["“This speaker is unclear.”","This note makes it sound as if the speaker caused the problem."],
     ["“This accent is hard.”","This note treats the listener’s difficulty as a fact about the accent."],
     ["“These speakers all drop the r.”","This note says something about a whole group of speakers, and *drop* is a judgment word."]]),
   Q("e6u5-q42","e6u5-l5",2,"The table in Lesson 5 says that the *r* after a vowel is “often described as pronounced” in the Philippines. How should a learner use this?",1,[
     ["As proof that every Filipino speaker pronounces it","The table only shows tendencies that come from descriptions, so it can’t prove anything about every speaker."],
     ["As a question: “Do I hear what the descriptions say?”","The table gives you something to listen for. Whatever you hear, it’s a good observation."],
     ["As a rule that a speaker must follow","Speakers vary, so the table doesn’t tell anyone how they must speak."],
     ["As a way to rank the speakers","The routine isn’t about ranking, and neither is the table."]]),
   Q("e6u5-q43","e6u5-l5",3,"Mariya hears a speaker say, “Please prepone the meeting.” She does not know the word. What should she do?",2,[
     ["Decide that the speaker made a mistake","*Prepone* is a regular word of Indian English, so the speaker didn’t make a mistake."],
     ["Ignore the word and guess","A good interpreter doesn’t guess, because a guess can easily be wrong."],
     ["Ask, “Do you mean an earlier time?”","Mariya checks the meaning politely. Her question treats the problem as something they share, not as the speaker’s mistake."],
     ["Tell the speaker to say *postpone*","*Postpone* means something different, and this reply treats *prepone* as an error."]]),
   Q("e6u5-q44","e6u5-l5",3,"A listener says, “I could not understand the speaker from Singapore, so Singapore English is hard to understand.” What is the best response?",3,[
     ["“Yes, it is hard.”","One listener had difficulty, but that isn’t a fact about the whole variety."],
     ["“The speaker should speak more clearly, so that visitors can understand.”","The problem may be in the listening. Speakers and listeners share the work of understanding each other."],
     ["“Singapore English is not English.”","Singapore English is English, and every variety is a full system."],
     ["“It was hard for you this time, and one speaker is not a country.”","Listeners often adapt to a new accent after a short time, so the next clip may be easier. The reply also avoids judging the speaker."]]),
   Q("e6u5-q45","e6u5-l5",3,"A student compares the Columbus speaker (Unit 4) with the Colombo speaker (this unit) and writes, “The Colombo speaker did not pronounce the r, so Sri Lankans are non-rhotic.” What is the best correction?",1,[
     ["“Nothing needs to change.”","One speaker can’t show a pattern for the whole of Sri Lanka."],
     ["“Add what is typical and a limit, and note the five years in the US.”","The student should say what this speaker does, what descriptions report as typical, and that one speaker is one person. These are the three parts of a careful claim."],
     ["“Say that the Columbus speaker is better, because he pronounced the r.”","This comment ranks the two speakers, and pronouncing the *r* doesn’t make anyone better."],
     ["“Delete the comparison.”","The comparison can be useful, so the student can keep it and make the claim more careful."]])
  ]
});
})();
