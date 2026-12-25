(function(){
/* How English Works · Unit 3 (e5u3) · Stress, rhythm and connected speech */
/* Helpers that only save typing: Q builds a bank question (correct option at index k), M builds an mcq exercise. */
function Q(id, lesson, level, q, k, opts){ return {id:id, lesson:lesson, level:level, q:q, options:opts.map(function(o, i){ var r = {t:o[0], why:o[1]}; if (i === k) r.ok = true; return r; })}; }
function M(id, q, k, opts, extra){ var e = {id:id, type:"mcq", q:q, options:opts.map(function(o, i){ var r = {t:o[0], why:o[1]}; if (i === k) r.ok = true; return r; })}; if (extra) for (var p in extra) e[p] = extra[p]; return e; }
ICA.addUnit({
  id:"e5u3", track:"e5", n:3, title:"Stress, rhythm and connected speech", icon:"🗣️",
  blurb:"How English sounds beyond single sounds. The topics are: word stress, which can change meaning; sentence stress and the rhythm it creates; weak forms of small words; how words join together in real speech; and the basic tunes of intonation. The aim is to hear what fluent speakers really say, and to explain it to others.",
  goals:[
    "Mark and predict word stress, including noun and verb pairs, compounds and suffixes that move stress, and write it in IPA with ˈ and ˌ",
    "Explain the difference between content words and function words, and show how sentence stress creates English rhythm. Describe stress timing and mora timing as tendencies",
    "Recognize and say the weak forms of common small words (to, of, can, and, for, from), and explain why learners often cannot hear them",
    "Describe linking, elision, assimilation and General American flapping, and understand informal forms such as gonna, wanna and whaddaya",
    "Use falling and rising tunes, and the new versus given information rule, and explain why habits from a syllable-timed or mora-timed first language can make English sound flat"
  ],
  read:[
    {book:"eling", where:"The phonetics chapter (sections “Syllables,” “Stress” and “Tone and intonation”) and the phonology chapter (section “Types of phonological rules”)", note:"Read each section after the matching lesson. The book is written for linguistics students, so use this unit’s explanations first."}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"e5u3-l1", title:"Word stress", minutes:55,
   hook:{q:"Say the word *present* two ways: a birthday present (a gift) and to present a prize (to give it). Does your mouth do the same thing both times?", options:["Yes, the two words sound exactly the same","No, the stress moves to a different part of the word","No, the spelling changes","No, only the last sound changes"], answer:1, reveal:"**The stress moves.** The gift is said PREZ-ent, with the force on the first part. The verb is said pre-ZENT, with the force on the second part. The vowels change too. English has many pairs like this, and listeners use stress to tell the words apart. This lesson shows how stress works, how it can change meaning, and how endings such as *-ic* and *-ity* move it."},
   goals:[
     "Say what word stress is and find the stressed syllable in a word",
     "Write stress in IPA with ˈ (main stress) and ˌ (secondary stress)",
     "Explain how stress separates noun and verb pairs such as *record* and compound words such as *greenhouse*",
     "Predict how endings such as *-ic*, *-ion*, *-ity* and *-ee* move stress, and say when to check a dictionary"
   ],
   learn:[
    {h:"What stress is", body:[
      {lead:"In English, one part of every long word is said with more force than the rest. That part is the stressed syllable."},
      "A **syllable** is one beat of a word. Each syllable has one vowel sound. The word *table* has two syllables (*ta-ble*). The word *banana* has three (*ba-na-na*). Try saying *banana*. You probably said *ba-NA-na*, with the middle beat stronger.",
      "That stronger beat is called [[hew-word-stress|word stress]]. A stressed syllable is not only louder. It is also **longer**, usually **higher in pitch**, and its vowel is **clear and full**. The other syllables are shorter, quieter and often use a weak vowel. The most common weak vowel is the short, neutral sound /ə/, called **schwa**. It is the first and last sound of *banana*.",
      "In a dictionary, stress is shown with a small mark ˈ in front of the stressed syllable. The word *banana* is written /bəˈnænə/ in General American (GA). In Southern British (SSBE) it is /bəˈnɑːnə/. The vowels differ, but the stress is in the same place. Learners often forget it, but a dictionary mark is the fastest way to learn it.",
      {ex:"banana\nGA /bəˈnænə/ · SSBE /bəˈnɑːnə/\nThree syllables: bə · ˈnæ · nə\nOnly the middle one is stressed. The first and last use schwa.", label:"Example", mono:true, listen:"e5u3-l1-a1"},
      "Every English word with two or more syllables has exactly one **primary stress**. Long words can also have a **secondary stress**, which is lighter. IPA marks it with ˌ. The word *photographic* has both: /ˌfoʊtəˈgræfɪk/ in GA. The main stress is on *graph*. The lighter stress is on *pho*.",
      {key:"Every English word with two or more syllables has one primary stress. Learn the word with its stress, like a spelling."},
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "Japanese words also have an “accent,” but it works differently. In standard Tokyo speech, the word *hashi* means “chopsticks” (箸) when the pitch falls after *ha*, and “bridge” (橋) when the pitch rises on *shi*. The difference is **pitch** alone. English stress uses pitch, length, loudness and vowel quality together. So a Japanese learner can hear that English words have a “strong place,” but the strong place also changes the vowels, and that is new."
    ]},
    {h:"Where does the stress go?", body:[
      "English stress is not marked in spelling, and it is not fixed to one position as in some languages. So you cannot work it out from the letters. There are patterns, but each pattern has exceptions. Here are the most useful tendencies.",
      {table:[["Pattern","Examples","Exceptions"],["Two-syllable nouns and adjectives: first syllable","ˈtable, ˈwindow, ˈhappy","hotel, police, guitar"],["Two-syllable verbs: second syllable","beˈgin, deˈcide, reˈlax","ˈanswer, ˈvisit, ˈlisten"],["Compound nouns: first part","ˈgreenhouse, ˈbookstore","some place names"]]},
      "Use these as a first guess, then check. Many learners guess from the way the word looks or sounds in their own language. That can be wrong. For example, Japanese *hoteru* (“hotel”) has three beats of about the same size, but English says *hoˈtel*, with the force on the second syllable.",
      {tip:"When you learn a new word, learn its stress at the same time. Say it out loud with the stress, three times. Learning only the spelling is where most stress errors begin."},
      {fig:'<svg viewBox="0 0 340 292"><text x="170" y="22" text-anchor="middle">Stress moves when the word changes</text><circle class="d-lup" cx="40" cy="62" r="17" stroke-width="2"/><circle class="d-softf" cx="88" cy="62" r="8" stroke-width="2"/><circle class="d-softf" cx="136" cy="62" r="8" stroke-width="2"/><text class="s" x="206" y="66">photograph</text><text class="s" x="40" y="96" text-anchor="middle">pho</text><text class="s" x="88" y="96" text-anchor="middle">to</text><text class="s" x="136" y="96" text-anchor="middle">graph</text><circle class="d-softf" cx="40" cy="130" r="8" stroke-width="2"/><circle class="d-lup" cx="88" cy="130" r="17" stroke-width="2"/><circle class="d-softf" cx="136" cy="130" r="8" stroke-width="2"/><circle class="d-softf" cx="184" cy="130" r="8" stroke-width="2"/><text class="s" x="206" y="134">photography</text><circle class="d-softf" cx="40" cy="198" r="8" stroke-width="2"/><circle class="d-softf" cx="88" cy="198" r="8" stroke-width="2"/><circle class="d-sage" cx="136" cy="198" r="17" stroke-width="2"/><circle class="d-softf" cx="184" cy="198" r="8" stroke-width="2"/><text class="s" x="206" y="202">photographic</text><text class="s" x="170" y="246" text-anchor="middle">Big circle = main stress. Small circle = weaker syllable.</text><text class="s" x="170" y="268" text-anchor="middle">The big circle moves one step each time.</text></svg>', alt:"Three rows of circles, one circle per syllable. In photograph the first syllable circle is big. In photography the second circle is big. In photographic the third circle is big. A caption says the big circle marks the main stress and moves as the word changes.", cap:"One word family, three stress positions. The ending changes where the force falls."}
    ]},
    {h:"Stress can change meaning", body:[
      "Some pairs of words are spelled the same but differ in stress and in part of speech. The noun is usually stressed on the **first** syllable. The verb is usually stressed on the **second**. Listen to how the vowels change too.",
      {table:[["Word","Noun (stress first)","Verb (stress second)"],["record","GA /ˈrɛkɚd/ · SSBE /ˈrekɔːd/","GA /rɪˈkɔrd/ · SSBE /rɪˈkɔːd/"],["present","GA /ˈprɛzənt/ · SSBE /ˈprezənt/","GA /prɪˈzɛnt/ · SSBE /prɪˈzent/"],["permit","GA /ˈpɝmɪt/ · SSBE /ˈpɜːmɪt/","GA /pɚˈmɪt/ · SSBE /pəˈmɪt/"]]},
      {ex:"That is a new world record.   (noun: REcord)\nWe will record the song today.   (verb: reCORD)", label:"Hear the pair: record", mono:true, listen:"e5u3-l1-a2"},
      {ex:"She gave me a present.   (noun: PREsent)\nThey will present the prize.   (verb: preSENT)", label:"Hear the pair: present", mono:true, listen:"e5u3-l1-a6"},
      {ex:"You need a permit to park here.   (noun: PERmit)\nThey will not permit it.   (verb: perMIT)", label:"Hear the pair: permit", mono:true, listen:"e5u3-l1-a7"},
      "Not every word with two uses follows this rule. *Answer*, *visit* and *promise* have the same stress as noun and verb. But when a pair exists, a listener hears the stress first, so a wrong stress can make people pause and re-think what you said.",
      {h:"Compounds and phrases"},
      "A **compound** is two words that join to make one meaning. In most compounds, the first part is stressed. A *greenhouse* is a glass building for plants. A *green house* is any house painted green. A *HOT dog* is a food, but a *hot DOG* is a dog that feels hot.",
      {ex:"We grow tomatoes in the greenhouse.   (compound: GREENhouse)\nMy friends live in the green house on the corner.   (adjective + noun: green HOUSE)\n\nGA: greenhouse /ˈgrinˌhaʊs/ · SSBE /ˈgriːnhaʊs/\nA green house is two stressed words: /ˈgrin ˈhaʊs/ in GA.", label:"Hear the pair", mono:true, listen:"e5u3-l1-a3"},
      "In a phrase of adjective + noun, the noun usually keeps the main stress. In a compound, the first word does. This is one reason that *a BLACKbird* (a kind of bird) is different from *a black BIRD* (any bird that is black)."
    ]},
    {h:"Suffixes that move the stress", body:[
      "When you add some endings (suffixes) to a word, the stress moves. When you add others, it stays. Knowing this saves you from looking up every word.",
      {lead:"Some suffixes pull the stress to the syllable just before them."},
      {table:[["Ending","Stress falls on…","Examples (GA)"],["-ic, -ical","the syllable before the ending","ˌphotoˈgraphic, poˈlitical"],["-ion, -ian","the syllable before the ending","ˌinforˈmation, ˌpoliˈtician"],["-ity","the syllable before the ending","ˌpersoˈnality, eˌlecˈtricity"],["-graphy, -logy","the syllable before the ending","phoˈtography, biˈology"],["-ee, -eer, -ese","the ending itself","ˌtrainˈee, ˌengiˈneer, ˌJapaˈnese"]]},
      "Here is the word family from this lesson’s diagram.",
      {ex:"photograph   GA /ˈfoʊtəˌgræf/ · SSBE /ˈfəʊtəgrɑːf/\nphotography   GA /fəˈtɑgrəfi/ · SSBE /fəˈtɒgrəfi/\nphotographic   GA /ˌfoʊtəˈgræfɪk/ · SSBE /ˌfəʊtəˈgræfɪk/", label:"Example: one word family", mono:true, listen:"e5u3-l1-a4"},
      "Notice that in *photography* the first vowel changes from /oʊ/ to schwa. When the stress leaves a syllable, its vowel becomes weak. This is why a word like *photograph* and a word like *photography* sound so different, even though they share most of their letters.",
      {ex:"electric   GA /ɪˈlɛktrɪk/ · SSBE /ɪˈlektrɪk/\nelectricity   GA /ɪˌlɛkˈtrɪsəti/ · SSBE /ɪˌlekˈtrɪsəti/", label:"Another family", mono:true, listen:"e5u3-l1-a5"},
      {lead:"Other suffixes do not move the stress at all."},
      "Endings such as *-ing, -ed, -er, -ly, -ness* and *-ful* usually leave the stress where it was. So *ˈhappy* becomes *ˈhappiness*, and *ˈwonder* becomes *ˈwonderful*. The endings that move stress, such as *-ity* and *-ic*, mostly come from Latin and Greek. The everyday English endings usually do not.",
      {warn:"These patterns are strong tendencies, not laws. Words such as *television* (/ˈtɛləˌvɪʒən/ in GA) end in *-ion* but keep the stress early. When a stress matters, check the dictionary."},
      {h:"Why this matters"},
      "Stress is a major clue when people listen. If you move the stress in a long word, the listener may not recognize the word, even if every sound is correct. Teachers who explain English to others find this one of the most useful ideas to share: a wrong stress can hurt understanding as much as a different vowel."
    ]},
    {h:"Habits and misconceptions", body:[
      {list:[
        "**“Stress means louder.”** Loudness is only one clue. Length and pitch are often stronger clues, and the vowel in the stressed syllable is always clear.",
        "**“Each syllable gets the same time.”** That is closer to syllable-timed or mora-timed languages, such as Spanish or Japanese. In English, stressed syllables are much longer than weak ones.",
        "**“The stress is in the spelling.”** It is not. The noun *record* and the verb *record* have the same letters but different stress.",
        "**“A wrong stress is a small error.”** It can change which word the listener hears (*record* the verb or *record* the noun), or make the word hard to find.",
        "**“There are no rules, so I have to memorize everything.”** There are tendencies for nouns and verbs, compounds and suffixes. Learn these, then memorize the exceptions."
      ]},
      "Use a dictionary with audio, such as the Cambridge Dictionary or the Merriam-Webster website. You can hear each word and see the stress mark. Unit 2, Lesson 5 showed you how to read the entries. Now you can predict, hear and check."
    ]}
   ],
   try:[
    {id:"e5u3-l1-x1", type:"sort", q:"Where does the main stress fall in each word? Sort them. (GA and SSBE are the same here.)", buckets:["First syllable","Second syllable"], items:[
      {t:"table", b:0, why:"*Table* is a noun with two syllables, and the first one is stronger: /ˈteɪbəl/."},
      {t:"begin", b:1, why:"*Begin* is a verb with two syllables, and the second one is stronger: /bɪˈgɪn/."},
      {t:"garden", b:0, why:"*Garden* is another two-syllable noun. It’s /ˈgɑrdən/ in GA and /ˈgɑːdən/ in SSBE."},
      {t:"hotel", b:1, why:"*Hotel* is a noun, but it doesn’t follow the noun pattern. It’s /hoʊˈtɛl/ in GA and /həʊˈtel/ in SSBE."},
      {t:"decide", b:1, why:"*Decide* is a verb, and its second syllable is stronger: /dɪˈsaɪd/."},
      {t:"answer", b:0, why:"*Answer* can be a verb, but it still has its stress on the first syllable: /ˈænsɚ/ in GA. It’s one of the exceptions."}
    ]},
    {id:"e5u3-l1-x2", type:"ipa", q:"Transcribe the **verb** *record* (“We will record the song”) in GA. Mark the stress.", hearAfter:"e5u3-l1-a2", answer:["rɪˈkɔrd","rəˈkɔrd"], stress:true, why:"The verb has its stress on the second syllable, so the mark ˈ goes before *kɔrd*. The first syllable is weak and uses /ɪ/ or /ə/.", wrongs:[{v:"ˈrɛkɚd", why:"You wrote the **noun**, which has its stress on the first syllable."},{v:"ˈrɛkərd", why:"You wrote the **noun**, which has its stress on the first syllable."},{v:"rɪkɔrd", why:"Your sounds are right, but there’s no stress mark. This exercise tests stress, so add ˈ before the stressed syllable."}]},
    {id:"e5u3-l1-x3", type:"ipa", q:"Transcribe the **noun** *permit* (“You need a permit”) in GA. Mark the stress.", answer:["ˈpɝmɪt","ˈpɜrmɪt","ˈpərmɪt"], stress:true, why:"The noun is stressed on the first syllable. GA has the “r-colored” vowel /ɝ/ in *per*. The second syllable is weak: /mɪt/.", wrongs:[{v:"pɚˈmɪt", why:"You wrote the **verb** *permit*. It’s stressed on the second syllable and has a weak first vowel."}]},
    {id:"e5u3-l1-x4", type:"match", q:"Match each word to the pattern of its stress. Capital letters show the stressed syllable.", pairs:[
      ["photograph","PHO-to-graph","The noun *photograph* is stressed on the first syllable, with a lighter stress on the last."],
      ["photography","pho-TO-gra-phy","The ending *-graphy* puts the stress on the syllable just before it, the second syllable. The first vowel becomes weak."],
      ["photographic","pho-to-GRAPH-ic","The ending *-ic* pulls the stress to the syllable just before it."],
      ["trainee","trai-NEE","The ending *-ee* is stressed itself."]
    ]},
    M("e5u3-l1-x5","Which one is a **compound** (a single thing), with the main stress on the first part?",2,[
      ["a green house (a house painted green)","*Green* is an adjective that describes the noun *house*, so this is a phrase and the main stress is on *house*."],
      ["a black bird (any bird that is black)","This phrase is an adjective plus a noun, so the main stress is on *bird*."],
      ["a hot dog (the food: a sausage in a bun)","As the name of a food, *hot dog* works as one thing, so the stress is on *hot*. The food isn’t a dog at all."],
      ["a hot dog (a dog that feels too warm)","Here *hot* is an ordinary adjective that describes the dog, so the main stress is on *dog*."]
    ]),
    {id:"e5u3-l1-x6", type:"spot", q:"Hana reads some sentences aloud, and a friend marks the stress. Tap each word whose stress is **in the wrong place** for the way it is used.", ask:"has the wrong stress", parts:[
      "“Prices will ", {t:"ˈincrease", flag:true, why:"In this sentence, the word is a verb (“prices will grow”). It should be inˈcrease, with the stress on the second syllable."}, " in May. The ", {t:"ˈincrease", flag:false, why:"In this sentence, the word is a noun (“a rise”), so ˈincrease with the stress on the first syllable is correct."}, " will be small. Please ", {t:"reˈcord", flag:false, why:"In this sentence, the word is a verb, so it’s correct to stress the second syllable."}, " the number, and keep a ", {t:"reˈcord", flag:true, why:"In this sentence, the word is a noun (“a record,” after *a*). It should be ˈrecord, with the stress on the first syllable."}, " in the notebook.”"
    ]},
    {id:"e5u3-l1-x7", type:"explain", q:"Mariya, who studies English interpreting, says: “I say *record* the same way for the noun and the verb. In my head, it is just one word with one stress. Does it matter?” Explain what you would tell her.", size:"3–4 sentences", prompt:"I would say: …", hint:"Think about what a listener hears, and about the vowels.", model:"It does matter, because English uses stress to show the difference between the noun and the verb. The noun is stressed on the first syllable (REcord) and the verb on the second (reCORD), and the vowels change too: the unstressed part becomes weak. If Mariya uses one stress for both, a listener may need extra time to decide which word she means. I would suggest that she learn the pair as two words, and check each with the stress mark in a dictionary, for example GA /ˈrɛkɚd/ and /rɪˈkɔrd/.", points:["Says that the noun and verb have different stress (first vs second syllable)", "Mentions that the vowels also change, with a weak vowel in the unstressed syllable", "Explains the effect on the listener", "Suggests a practical step, such as checking the dictionary stress mark"]},
    {id:"e5u3-l1-x8", type:"number", q:"How many **syllables** does the word *electricity* have? (Count the beats you say, not the letters.)", answer:5, tol:0, unit:"syllables", why:"e-lec-tric-i-ty is five syllables: /ɪ·lɛk·ˈtrɪ·sə·ti/. The main stress falls on *tris*, the syllable just before *-ity*.", wrongs:[
      {v:7, tol:0, why:"You get seven if you add a vowel after each consonant, as Japanese does (*e-re-ku-to-ri-shi-ti*). English doesn’t add these vowels, so the word has fewer syllables."},
      {v:4, tol:0, why:"You missed one beat. Say it slowly: e-lec-TRI-ci-ty. There are five."}
    ], hint2:"Tap your finger once for each beat: e-lec-TRIS-i-ty."}
   ],
   apply:{
    intro:"These tasks use free online dictionaries and your own voice. Nothing needs an account. Keep your recordings private unless you choose to share them.",
    tasks:[
     {t:"Find the stress families", how:[
       "Open the Cambridge Dictionary (dictionary.cambridge.org) or Merriam-Webster (merriam-webster.com) in your browser.",
       "Look up *economy, economic, economics, economical* in the Cambridge Dictionary. Play both the UK and US audio for each one.",
       "For each word, write the IPA with the stress mark, and circle the stressed syllable.",
       "Say what happens to the stress and the first vowel. Which ending moves the stress? Write one sentence."
     ], write:"Words and stress marks… The ending that moves the stress… What happens to the vowels…"},
     {t:"Collect five noun and verb pairs", how:[
       "Look up *import, export, contrast, object, desert* in a dictionary with audio.",
       "For each, write the noun form and the verb form in IPA with stress marks, in GA or SSBE (say which).",
       "Choose two pairs. Write a short sentence for each form, and read the sentences aloud."
     ], write:"Pair 1: noun /…/ verb /…/. Pair 2… My four sentences…"},
     {t:"Record yourself", how:[
       "Use any voice recorder.",
       "Say the pairs *record, present, permit*, as noun and verb, in the sentences from this lesson.",
       "Listen back. Can you hear the stress move? Compare it with the model audio in the lesson, and with the dictionary audio.",
       "Write one thing that sounded right and one thing you want to improve."
     ], write:"What sounded right… What I will practice…"}
    ],
    proof:"A table of one stress family with IPA and stress marks. Five noun and verb pairs with sentences. A short recording of the pairs, with two notes on how it went."
   },
   read:[
    {book:"eling", where:"The phonetics chapter, sections “Syllables” and “Stress”", note:"Look for the parts on primary and secondary stress, and on stress that must be learned with each word."}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"e5u3-l2", title:"Sentence stress and rhythm", minutes:55,
   hook:{q:"Say this sentence at a natural speed: “The cats have chased the mice.” Then say “Cats chase mice.” Which one takes longer?", options:["The longer one, about twice as long","The longer one, but less than twice as long","Both take exactly the same time","The short one, because it is harder"], answer:1, reveal:"**Longer, but usually less than twice as long.** Both sentences have the same three stressed beats (*cats*, *chased*, *mice*), and the extra small words are squeezed in between. So the time grows less than the number of syllables. This tendency is a big part of English rhythm. It is also why English can sound fast to learners: not because people talk quickly, but because small words are short."},
   goals:[
     "Sort words into content words and function words, and say which are usually stressed",
     "Mark sentence stress in a sentence and explain how it creates English rhythm",
     "Describe stress timing and mora timing fairly, as tendencies that researchers still discuss",
     "Use contrastive stress to change what a sentence emphasizes"
   ],
   learn:[
    {h:"Not every word gets stress", body:[
      {lead:"In a normal English sentence, only some words are stressed. The rest are said quickly and quietly."},
      "Word stress is the stress inside one word (*banana*). **Sentence stress** is the stress of whole words inside a sentence. Speakers choose which words to stress, and the choice follows a simple idea: stress the words that carry the most meaning.",
      "English words fall into two groups. [[content-word|Content words]] carry the main meaning: nouns, main verbs, adjectives, adverbs, question words and negatives. [[function-word|Function words]] do the grammar work: articles, prepositions, pronouns, auxiliary verbs, conjunctions. They are small, common and usually short.",
      {table:[["Usually stressed (content)","Usually not stressed (function)"],["nouns: train, island, ticket","articles: a, an, the"],["main verbs: leave, want, finish","auxiliaries: can, is, have, will"],["adjectives, adverbs: late, quickly","prepositions: to, of, at, for"],["negatives, question words: no, never, where","pronouns, conjunctions: she, them, and, but"]]},
      {ex:"The TRAIN LEAVES at SEVEN.\nHANA WANTS to BUY a TICKET.\nWhat TIME does the SHOP OPEN?", label:"Example: stressed words in capitals", listen:"e5u3-l2-a1"},
      "In the last line, *What time* works as one question phrase, and its stress falls on *time*. A question word on its own is stressed: *WHERE does she LIVE?*",
      "The stressed words are also the ones you would keep in a short text message: *TRAIN LEAVES SEVEN*. The function words are the ones you could drop and still be understood. That is a good test for where stress falls.",
      {key:"In normal speech, stress the content words and say the function words quickly and quietly. Every stressed word is a place where the listener should pay attention."},
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "In Japanese, particles such as *wa*, *ga*, *o* and *ni* are said clearly and with the same length as other morae. In English, the small grammar words are very weak. So an English sentence often has far fewer clear beats than it has words. This is the first big difference to hear."
    ]},
    {h:"Rhythm: beats and squeezing", body:[
      "When only some syllables are stressed, the sentence has a series of strong **beats**. Many phoneticians describe English as **stress-timed**: the stressed beats tend to come at regular intervals, and the weak syllables between them are squeezed to fit.",
      {ex:"CATS CHASE MICE.\nThe CATS CHASE the MICE.\nThe CATS have CHASED the MICE.\nThe CATS will have been CHASING the MICE.", label:"Four sentences, three beats each", listen:"e5u3-l2-a2"},
      "These four sentences have very different numbers of syllables: three, five, six and nine. Yet each has three strong beats, so the time grows much less than the number of syllables. Try tapping a steady beat on the table and saying them. The small words fall in the gaps between your taps.",
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="20" text-anchor="middle">Beats stay steady; the gaps are squeezed</text><path class="d-soft" d="M80 36 V250 M170 36 V250 M260 36 V250" stroke-width="1"/><circle class="d-lup" cx="80" cy="62" r="12" stroke-width="2"/><circle class="d-lup" cx="170" cy="62" r="12" stroke-width="2"/><circle class="d-lup" cx="260" cy="62" r="12" stroke-width="2"/><text class="s" x="170" y="96" text-anchor="middle">CATS CHASE MICE</text><circle class="d-softf" cx="48" cy="132" r="5" stroke-width="2"/><circle class="d-lup" cx="80" cy="132" r="12" stroke-width="2"/><circle class="d-lup" cx="170" cy="132" r="12" stroke-width="2"/><circle class="d-softf" cx="215" cy="132" r="5" stroke-width="2"/><circle class="d-lup" cx="260" cy="132" r="12" stroke-width="2"/><text class="s" x="170" y="166" text-anchor="middle">the CATS CHASE the MICE</text><circle class="d-softf" cx="48" cy="202" r="5" stroke-width="2"/><circle class="d-lup" cx="80" cy="202" r="12" stroke-width="2"/><circle class="d-softf" cx="125" cy="202" r="5" stroke-width="2"/><circle class="d-lup" cx="170" cy="202" r="12" stroke-width="2"/><circle class="d-softf" cx="215" cy="202" r="5" stroke-width="2"/><circle class="d-lup" cx="260" cy="202" r="12" stroke-width="2"/><text class="s" x="170" y="236" text-anchor="middle">the CATS have CHASED the MICE</text><text class="s" x="170" y="276" text-anchor="middle">Each line is a tap on the table</text></svg>', alt:"Three rows of circles on three vertical tap lines. Large circles on the lines are the stressed words cats, chase or chased, and mice. In the second and third rows, small circles between or before the lines are the weak words the and have, which fit into the gaps.", cap:"Large circles are stressed beats. Small circles are weak syllables that fit in the gaps. More small words do not make the beats slower."},
      {h:"Two warnings, and a comparison"},
      "First, stress timing is a **tendency**, not a law, and researchers still debate it. When researchers measure the time between stressed syllables in real speech, the gaps are not equal. Many phoneticians doubt that any language is strictly stress-timed or syllable-timed. But many listeners do *hear* English as having a beat, and many teachers find rhythm practice useful.",
      "Second, other languages are described with other labels. Spanish and French are often called **syllable-timed**: each syllable tends to take about the same time. Japanese is often called **mora-timed**: each [[hew-mora]], a small unit of sound length, tends to take about the same time. These are also tendencies, and researchers still debate how best to describe them. What matters for English is the contrast: in English, the weak syllables between the beats are squeezed.",
      {h:"Mora timing in Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "In Japanese, a short vowel like *bi* is one mora, and a long vowel *bii* is two. So *biru* (“building”) has two morae, and *bīru* (“beer”) has three. The number of morae, not syllables, is a good guide to how long a Japanese word is.",
      {table:[["","English (tendency)","Japanese (tendency)"],["Basic unit of timing","The stressed beat","The mora"],["Weak syllables","Short, squeezed, often schwa","Not squeezed: each mora keeps its length"],["Words in a sentence","Many have no stress","Each word keeps its own pitch pattern"]]},
      "So when a speaker of a syllable-timed or mora-timed language gives every English syllable an equal beat, the sentence takes longer, and the important words do not stand out. A listener may find it hard to tell which words matter. This is not a fault in the learner. It is the natural result of timing English with the habits of another language."
    ]},
    {h:"Hearing the beat in everyday sentences", body:[
      {lead:"Once you know about beats, you start to hear them everywhere."},
      "Songs and children’s rhymes use English rhythm on purpose. Think of two lines of a well-known lullaby. Each line has four strong beats, although the words are very different.",
      {ex:"I’m GOing to the SHOP to GET some MILK.\nTWINkle, TWINkle, LITtle STAR.\nUP aBOVE the WORLD so HIGH.", label:"Four beats in each line", listen:"e5u3-l2-a4"},
      "Look at the first sentence. It has ten syllables, but only four are strong: *go, shop, get, milk*. The other six are weak, and they fit into the gaps between the beats. The words *to, the, to* and *some* are short, so they do not slow the sentence down. If a learner gives each of the ten syllables the same weight, the sentence takes much longer, and the four important words are no longer easy to find.",
      "Listeners depend on the beats. When speech is fast, they do not try to catch every sound. They catch the stressed syllables first, and then they guess the small words from the grammar. This is why a speaker with good rhythm can be easy to understand even with some wrong vowels, and why a speaker with perfect vowels but flat rhythm can be hard to follow.",
      {tip:"When you listen, try to catch only the stressed words first. Write them down. Then fill in the small words. This is how fluent listeners work, and it is much less tiring than trying to hear everything."},
      "Rhythm also explains why English speakers shorten some words in a sentence. In *a cup of tea*, the word *of* is very short because there is no room for it between two beats. The next lesson looks at these short forms of small words."
    ]},
    {h:"Choosing the stress: neutral and contrastive", body:[
      "In a neutral sentence, the **last content word** usually receives the strongest stress. *I want to go to the STORE.* You can say this with no earlier conversation, and it sounds normal.",
      "But a speaker can move the strongest stress to a different word to show the contrast. This is called **contrastive stress**. The word that carries it is the one that differs from what the listener expected.",
      {ex:"SHE bought a red car — not her brother.\nShe BOUGHT a red car — she didn’t borrow it.\nShe bought a RED car — not a blue one.\nShe bought a red CAR — not a red bike.", label:"The same words, four meanings", listen:"e5u3-l2-a3"},
      "A good teacher can show that the words stay the same and the stress changes the meaning. This is also why simple written English sometimes needs extra words: in writing we cannot hear which word is stressed, so we use italics, capitals or a rephrased sentence.",
      {tip:"To find the right stress, ask: “What is the question this sentence answers?” The new part is the answer, and it takes the strongest stress."},
      {h:"Practice ideas"},
      {list:[
        "**Tap the beats.** Tap on the stressed words only. Say a sentence at a steady beat, and let the small words fall in between.",
        "**Mark a short text.** Underline the content words in a paragraph. Read it aloud, giving force only to the underlined words.",
        "**Shadow a speaker.** Play two seconds of a recording, pause, and copy the rhythm, not only the sounds.",
        "**Don’t race.** Rhythm needs short weak syllables, not fast speech. Keep the beats steady and squeeze the small words."
      ]}
    ]}
   ],
   try:[
    {id:"e5u3-l2-x1", type:"sort", q:"Is each word usually a **content word** (stressed) or a **function word** (weak) in a normal sentence?", buckets:["Content word (stressed)","Function word (weak)"], items:[
      {t:"ticket", b:0, why:"*Ticket* is a noun. Nouns carry meaning, so they’re stressed."},
      {t:"the", b:1, why:"*The* is an article. It’s there for the grammar, and it’s normally very weak."},
      {t:"finish", b:0, why:"*Finish* is a main verb. It carries meaning, so it’s stressed."},
      {t:"of", b:1, why:"*Of* is a preposition, and it’s weak in normal speech (see Lesson 3)."},
      {t:"never", b:0, why:"*Never* is a negative adverb. It changes the meaning of the sentence, so speakers stress it."},
      {t:"can", b:1, why:"*Can* is an auxiliary verb that comes before a main verb. It’s weak, as in “I can swim.”"},
      {t:"where", b:0, why:"*Where* is a question word. It tells the listener what you want to know, so it’s stressed."},
      {t:"them", b:1, why:"*Them* is a pronoun. It’s normally weak, unless the speaker wants to contrast these people with someone else."}
    ]},
    {id:"e5u3-l2-x2", type:"spot", q:"Tap the words that carry stress when you say this sentence in a **normal, neutral** way: “Hana wants to buy a ticket to the island.”", ask:"carries stress", parts:[
      {t:"Hana", flag:true, why:"*Hana* is a name, so it’s a noun. It carries meaning and is stressed."}, " ", {t:"wants", flag:true, why:"*Wants* is a main verb, so it’s stressed."}, " ", {t:"to", flag:false, why:"This *to* is a function word, so it’s weak."}, " ", {t:"buy", flag:true, why:"*Buy* is a main verb, so it’s stressed."}, " ", {t:"a", flag:false, why:"*A* is an article, and articles are weak in normal speech."}, " ", {t:"ticket", flag:true, why:"*Ticket* is a noun, so it’s stressed."}, " ", {t:"to", flag:false, why:"This *to* is a preposition, so it’s weak."}, " ", {t:"the", flag:false, why:"*The* is an article, so it’s weak."}, " ", {t:"island", flag:true, why:"*Island* is the last content word, so it gets the strongest stress."}
    ]},
    {id:"e5u3-l2-x3", type:"number", q:"How many **stressed beats** are there in this sentence, said in a neutral way? “The teacher wants the students to finish the report.”", answer:5, tol:0, unit:"beats", why:"The content words are *teacher, wants, students, finish, report*. Each has one main stress, so there are five beats: The TEAcher WANTS the STUdents to FINish the rePORT.", wrongs:[
      {v:13, tol:0, why:"You counted the syllables, and there are thirteen. For the rhythm, count only the stressed beats."},
      {v:9, tol:0, why:"You counted all nine words. Function words (the, the, to, the) are weak, so they don’t make beats."}
    ], hint2:"Underline the nouns, main verbs, adjectives and adverbs first."},
    {id:"e5u3-l2-x4", type:"match", q:"The question sets up the answer. Match each question to the answer with the stress in the right place.", pairs:[
      ["Who bought the car?","SHE bought the car.","The question asks *who*, so the person is the new information and gets the stress."],
      ["Did she borrow the car?","She BOUGHT the car.","The question is about the action, so the verb is the new information and gets the stress."],
      ["What did she buy?","She bought a CAR.","The question asks *what*, so the noun is the new information and gets the stress."]
    ]},
    M("e5u3-l2-x5","English is often called stress-timed, and some languages, such as Japanese or Spanish, are called mora- or syllable-timed. Which statement about these labels is **fair and accurate**?",1,[
      ["English is stress-timed and Japanese is mora-timed, and measurements prove this exactly.","This claim is too strong. The terms describe tendencies, and measurements show that the gaps aren’t perfectly equal in any language."],
      ["They are useful tendencies, but researchers debate how well the labels fit real speech.","The labels describe what listeners hear, and they’re good for teaching. They aren’t exact laws, though."],
      ["Japanese has no rhythm of its own, while English has a strong beat.","Every language has rhythm. The rhythm of Japanese is built on the mora."],
      ["Stress timing only appears in written English, not in speech.","Timing describes how people speak, so it doesn’t apply to writing."]
    ]),
    M("e5u3-l2-x6","Which word is stressed most strongly in the answer? Q: “Did you say you bought three tickets?” A: “No, I bought two tickets.”",0,[
      ["two","*Two* corrects what the other speaker said, so it gets the strongest stress. We call this contrastive stress."],
      ["bought","Both speakers agree that the tickets were bought, so the verb doesn’t need the strongest stress."],
      ["I","Both speakers already know who bought the tickets, so *I* doesn’t need the strongest stress."],
      ["tickets","The question already mentioned *tickets*, so the word is given information and isn’t stressed in the answer."]
    ]),
    {id:"e5u3-l2-x7", type:"explain", q:"Toby, a master’s student in Japanese linguistics, taught English in the Japanese countryside for two years. He says: “My students read every word clearly, one by one, and then said they couldn’t follow natural English speech. Why does it sound so fast and ‘swallowed’?” (His students’ first language, Japanese, tends to give each beat about the same time.) Explain what is happening, and give one tip you would pass on.", size:"3–5 sentences", prompt:"I would say: …", hint:"Think about stressed and unstressed syllables, and about timing in English and Japanese.", model:"In English, only the content words get strong stress. The small function words are squeezed between the beats, and their vowels become weak. Japanese tends to give each mora about the same time, so the students expect every word to be clear and equal. When they hear English, the weak words seem to disappear, and the speech seems fast even when the speed is normal. A tip: tap a steady beat and say sentences so that only the content words land on the beat. The small words must fit between the taps.", points:["Says that only content words are stressed and function words are squeezed", "Mentions weak vowels or reduced small words", "Links the problem to the different timing habits of the two languages, as tendencies", "Gives a practical tip such as tapping the beat or shadowing"]},
    {id:"e5u3-l2-x8", type:"order", q:"A teacher explains how to find the sentence stress. Put the steps in a sensible order.", items:[
      {t:"Say what question the sentence answers.", why:"First, find out what the listener wants to know. The answer to that question is the new information."},
      {t:"Find the new information in the answer.", why:"Next, look for the part of the sentence that is new. The listener needs to hear this part clearly."},
      {t:"Give the strongest stress to that word.", why:"Then put the most force on the content word that carries the new information."},
      {t:"Say the other content words with lighter stress, and squeeze the function words.", why:"At the end, take care of the rest of the rhythm. Other content words are clear, and function words are weak."}
    ]}
   ],
   apply:{
    intro:"These tasks need a short text and your own voice. Use any recording app. Keep your recordings private unless you choose to share them.",
    tasks:[
     {t:"Mark and read a paragraph", how:[
       "Choose a paragraph of about five sentences from a news site or a book you enjoy.",
       "Copy it. Underline the content words. Circle the last content word in each sentence.",
       "Read it aloud twice. First, say every word with equal weight. Then, say only the underlined words clearly, and squeeze the others.",
       "Record both readings. Which one sounds more like the audio from a speaker of English?"
     ], write:"My paragraph… What changed when I squeezed the small words…"},
     {t:"Tap the rhythm", how:[
       "Use the four sentences about cats and mice. Tap a steady beat on a table, about one tap per second.",
       "Say each sentence so the stressed words land on the taps.",
       "Make up two more sentences with three beats, one short and one long. Check that you can do both at the same tempo."
     ], write:"My two sentences… What was easy… What was hard…"},
     {t:"Change the meaning", how:[
       "Write a sentence of five or six words, such as “My brother lives in Nagoya.”",
       "Say it four times, with the strongest stress on a different content word each time.",
       "For each version, write the question it answers, such as “Who lives in Nagoya?”"
     ], write:"My sentence… The four stress places… The question each answers…"}
    ],
    proof:"A marked paragraph and two recordings. Two sentences tapped at the same tempo. Four versions of one sentence with the question each answers."
   },
   read:[
    {book:"eling", where:"The phonetics chapter, section “Stress”", note:"The section explains why many phoneticians doubt the simple split into “stress-timed” and “syllable-timed” languages."}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"e5u3-l3", title:"Weak forms", minutes:55,
   hook:{q:"Which sentence is a fluent speaker saying? You hear: /aɪ kən kʌm/. (Choose the best match.)", options:["I can come.","I can’t come.","I count come.","I could come."], answer:0, reveal:"**I can come.** In normal speech, *can* before a verb is weak: /kən/. The negative *can’t* keeps a full vowel: /kænt/ in GA, /kɑːnt/ in SSBE. A learner who listens for a clear “can” will miss the word, and may think the speaker said “can’t.” This lesson explains the weak forms of common words, and why you can learn to hear them."},
   goals:[
     "Explain what weak forms and strong forms are, and why English has both",
     "Say and recognize the weak forms of *to, of, can, and, for, from* and other common words",
     "Say when a strong form must be used, such as at the end of a sentence or for emphasis",
     "Explain why learners do not hear weak forms, and what to do about it"
   ],
   learn:[
    {h:"One word, two pronunciations", body:[
      {lead:"Most small grammar words have two ways to be said: a careful one and a relaxed one."},
      "In Lesson 2 you learned that function words are not stressed. Because they have no stress, their vowels shrink. Most become the short neutral vowel /ə/, called **schwa**. Some lose a consonant too. The relaxed pronunciation is the [[hew-weak-form|weak form]]. The careful, full pronunciation is the [[strong-form|strong form]].",
      "Listeners rarely notice a weak form in their own language. They hear the word. But a learner who has learned the *spelling* and the dictionary’s strong form may not recognize the weak form at all. For example, the word *to* is written *to*. It is said /tu/ when you say it alone. In a sentence, before a consonant, it is usually /tə/.",
      {table:[["Word","Strong form","Weak form (GA)","Example"],["to","/tu/","/tə/","going to the store"],["of","/ʌv/ or /ɑv/","/əv/","a cup of tea"],["can","/kæn/","/kən/","I can swim"],["and","/ænd/","/ənd/, /ən/ or /n/","bread and butter"],["for","/fɔr/","/fɚ/","a gift for her"],["from","/frʌm/ or /frɑm/","/frəm/","a letter from home"]]},
      "In SSBE the strong forms are /tuː/, /ɒv/, /kæn/, /ænd/, /fɔː/ and /frɒm/, and the weak forms are /tə/, /əv/, /kən/, /ənd/ or /ən/, /fə/ and /frəm/. The main difference from GA is *for*, which has no /r/ in SSBE (but see Lesson 4 on linking r).",
      {ex:"I can swim.     /aɪ kən ˈswɪm/\nI can’t swim.   GA /aɪ ˈkænt ˈswɪm/ · SSBE /aɪ ˈkɑːnt ˈswɪm/\n\na cup of tea     GA /ə ˈkʌp əv ˈti/ · SSBE /ə ˈkʌp əv ˈtiː/\nbread and butter     GA /ˈbrɛd n ˈbʌtɚ/ · SSBE /ˈbred n ˈbʌtə/", label:"Hear the weak forms", mono:true, listen:"e5u3-l3-a1"},
      "Notice that *can’t* is **not** weak. It always keeps its full vowel and it is usually stressed. So in everyday speech, the difference between *can* and *can’t* is not a small sound at the end of the word, but the whole shape of the word.",
      {key:"Weak forms are not “lazy” or “wrong.” They are the normal pronunciation of function words in speech, in both of our reference accents, and they are used even in careful news reading."}
    ]},
    {h:"When to use the strong form", body:[
      "Not every function word is weak every time. A strong form is used in a few clear situations:",
      {list:[
        "**At the end of a clause or sentence.** *What are you looking for?* has /fɔr/ at the end, because there is no word after it. Compare *I’m looking for a pen*, with weak /fɚ/.",
        "**For emphasis or contrast.** *Yes, I CAN.* *Is it from him or to him?*",
        "**When the word is said alone, quoted or spelled.** *The word “of” has two letters.*",
        "**In negative contractions**, such as *can’t, don’t, isn’t* and *won’t*. These have no weak form with schwa: they keep full vowels and are usually stressed."
      ]},
      {ex:"What are you looking for?     (strong: GA /fɔr/, SSBE /fɔː/)\nI’m looking for a pen.     (weak: GA /fɚ/, SSBE /fə/)\n\nI walked from the station to the school.     (weak /frəm/ and /tə/)", label:"Strong and weak in one sentence", mono:true, listen:"e5u3-l3-a2"},
      "A good test is: *is there a word right after it?* If a function word is followed by the word it belongs with, it is probably weak. If it ends the sentence, it is probably strong."
    ]},
    {h:"Why learners don’t hear them", body:[
      {lead:"Many learners can read English well but miss small words when they listen."},
      "Here are the usual reasons. First, **spelling gets in the way**. If you know the word as *of*, you listen for “of,” and /əv/ does not match. Second, **school pronunciation** often shows only the strong form. Third, each weak form is **very short**, and it is between two stressed beats, so the ear skips it.",
      "A fourth reason can come from the first language. In syllable-timed or mora-timed languages, such as Spanish or Japanese, each syllable or mora tends to keep about the same length, and a small word (Japanese *wa* or *o*, for example) is said clearly. English speakers do the opposite, so the learner’s “time slot” for a small word is too long. The weak form seems to be missing rather than shortened.",
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "Katakana words add vowels that English does not have, such as *kappu* for “cup,” with a final *u*. Weak forms work the other way. English *removes* or *reduces* vowels in small words: *a cup of tea* has four syllables but only two strong beats. Hearing this takes practice because your ear first tries to find all the syllables you expect.",
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="22" text-anchor="middle">What you read, and what you hear</text><rect class="d-panel" x="10" y="36" width="320" height="64" rx="8" stroke-width="2"/><text class="s" x="22" y="58">Spelling (strong forms)</text><text x="22" y="84">a   cup   of   tea   for   him</text><rect class="d-lup" x="10" y="116" width="320" height="64" rx="8" stroke-width="2"/><text class="s" x="22" y="138">Speech (GA)</text><text x="22" y="164">ə ˈkʌp əv ˈti fɚ ɪm</text><rect class="d-sage" x="10" y="196" width="320" height="64" rx="8" stroke-width="2"/><text class="s" x="22" y="218">What the ear catches</text><text x="22" y="244">· CUP · TEA ·  (two clear beats)</text><text class="s" x="170" y="284" text-anchor="middle">Small words fall between the beats as light, weak sounds.</text></svg>', alt:"Three boxes one under the other. The first shows the written words a cup of tea for him. The second shows the same phrase in IPA with weak forms. The third says that the ear catches two clear beats, cup and tea, with the small words weak in between.", cap:"The written phrase has six words. The ear catches two strong beats; the other words are weak forms."},
      "The fix is not to say every word faster. The fix is to **learn to hear** the weak forms: listen to short clips, read the transcript, and listen again. After a few weeks of practice, you start to hear *cup of tea* as one smooth group."
    ]},
    {h:"More weak forms", body:[
      "The six words in the table are only the start. Many other function words have weak forms, and the pattern is the same: a clear vowel becomes schwa, or a consonant is lost.",
      {table:[["Word","Strong form (GA)","Weak form (GA)","Example"],["a, an","/eɪ/, /æn/","/ə/, /ən/","a cup of tea"],["the","/ði/","/ðə/ before a consonant","the station"],["at","/æt/","/ət/","at home"],["was","/wʌz/ or /wɑz/","/wəz/","I was late"],["them","/ðɛm/","/ðəm/ or /əm/","give them a call"],["would","/wʊd/","/wəd/ or /əd/","she would help"]]},
      {ex:"I was at home.     /aɪ wəz ət ˈhoʊm/\nGive them a call.     /ˈgɪv ðəm ə ˈkɔl/\nShe said he would help.     /ʃi ˈsɛd hi wəd ˈhɛlp/", label:"Weak forms in short sentences (GA)", mono:true, listen:"e5u3-l3-a3"},
      "Function words that start with *h*, such as the pronouns *he, her, him* and the auxiliary *have*, often lose the /h/ in the middle of a sentence: *give him a call* is often said /ˈgɪv ɪm ə ˈkɔl/. The /h/ comes back at the start of a sentence or when the word is stressed.",
      "Many of these small words are also joined to the word before them in writing, as contractions: *I’d* (I would or I had), *she’ll*, *they’ve*. A contraction is a weak form that shows in the spelling. In speech, the same shortening happens even where the spelling does not show it."
    ]},
    {h:"Should I use weak forms when I speak?", body:[
      "Yes, if you want your speech to sound smooth and be easy for other people to follow. Weak forms help your rhythm (Lesson 2). A speaker who says every word in its strong form sounds careful but a little stiff. It may also be harder to understand, because the stress pattern is broken.",
      "But do not overdo it. You do not need to say all weak forms at once. A good plan is to start with the most common ones: *to, of, and, can, for, a, the*. Say them in short phrases such as *a cup of tea* and *going to the store*, and check them in a dictionary.",
      "Also remember that **writing** keeps the full forms. Do not write *cuppa* or *wanna* in an essay. Weak forms are about speech.",
      {warn:"Don’t confuse weak forms with a mistake in grammar. Saying /kən/ for *can* is the standard pronunciation. Saying /kæn/ every time is not a fault, but listeners may find it hard to tell *can* from *can’t* when you do."},
      "In a good learner dictionary you can often see both forms. The Cambridge Dictionary, for example, shows more than one pronunciation for words such as *for* and *can*, and has UK and US audio."
    ]}
   ],
   try:[
    {id:"e5u3-l3-x1", type:"ipa", q:"Transcribe the word *can* as it sounds in “I can swim” (GA). Use the weak form.", answer:["kən","kɪn"], why:"Before a verb, *can* is a function word and not stressed, so its vowel becomes schwa: /kən/.", wrongs:[{v:"kæn", why:"You wrote the strong form. Speakers use it for emphasis (“Yes, I CAN”) or at the end of a sentence."},{v:"kænt", why:"You wrote *can’t*. That’s a different word, with the full vowel and a /t/."}]},
    {id:"e5u3-l3-x2", type:"ipa", q:"Transcribe the word *for* as it sounds in “a gift for her” (GA). Use the weak form.", answer:["fɚ","fər"], why:"The weak form of *for* in GA is /fɚ/, with the r-colored schwa. The strong form /fɔr/ is used mainly at the end of a clause, for emphasis, or when the word is said alone.", wrongs:[{v:"fɔr", why:"You wrote the strong form. In this phrase, *for* is followed by *her*, so it’s weak."},{v:"fə", why:"You wrote the SSBE weak form. In GA the r-color stays: /fɚ/."}]},
    {id:"e5u3-l3-x3", type:"ipa", q:"Transcribe “a cup of tea” in GA, with the stress marks. Use the weak forms of *a* and *of*.", answer:["ə ˈkʌp əv ˈti","ə ˈkʌp əv ˈtiː"], stress:true, why:"Two content words get stress: *cup* and *tea*. The small words *a* and *of* are weak: /ə/ and /əv/. That gives /ə ˈkʌp əv ˈti/.", wrongs:[{v:"eɪ ˈkʌp ɑv ˈti", why:"You used the strong forms. In normal speech *a* is /ə/ and *of* is /əv/."},{v:"ə kʌp əv ti", why:"Your sounds are right, but the stress marks are missing. This exercise tests where the stress goes, so add ˈ before *kʌp* and *ti*."}]},
    {id:"e5u3-l3-x4", type:"sort", q:"In each sentence, is the word in bold normally said in its **weak form** or its **strong form**?", buckets:["Weak form (with /ə/ or /ɚ/)","Strong form (full vowel)"], items:[
      {t:"I **can** swim.", b:0, why:"*Can* comes before a verb here, so it’s a normal function word. It’s weak: /kən/."},
      {t:"Yes, I **can**.", b:1, why:"*Can* is the last word and carries the answer, so it takes the full vowel /kæn/."},
      {t:"What are you looking **for**?", b:1, why:"At the end of the sentence, *for* is strong: /fɔr/."},
      {t:"A present **for** her.", b:0, why:"*For* has another word after it here, so it’s weak: /fɚ/ in GA."},
      {t:"Where are you **from**?", b:1, why:"*From* ends the question, so it keeps its full vowel."},
      {t:"A letter **from** home.", b:0, why:"A word follows *from*, so it is weak: /frəm/."}
    ]},
    M("e5u3-l3-x5","You hear a speaker say /aɪ kən ˈkʌm/ and a second speaker say /aɪ ˈkænt ˈkʌm/. Which statement is correct?",3,[
      ["Both mean “I can come,” with two different accents.","The two speakers say different words. The second one has a /t/ and a full vowel, so it’s *can’t*."],
      ["The first means “I can’t come.”","/kən/ is the weak form of *can*. The negative has a full vowel and a /t/."],
      ["The second is a faster way to say “I can come.”","The second speaker uses a full, stressed vowel and a /t/, so the word is *can’t*."],
      ["The first is *can*, and the second is *can’t*.","Positive *can* has the weak form /kən/ here. The negative keeps its full vowel (/kænt/ in GA) and is stressed."]
    ]),
    {id:"e5u3-l3-x6", type:"spot", q:"Kaito, a first-year undergraduate in information engineering, is reading a sentence aloud as slowly as he can. He says every word in its strong form. Tap the words that a fluent speaker would **normally say in a weak form**.", ask:"are normally weak", parts:[
      "“I want ", {t:"to", flag:true, why:"*To* is a function word. Fluent speakers normally say /tə/."}, " go ", {t:"for", flag:true, why:"*For* is a function word, and a noun follows it. In GA, speakers normally say /fɚ/."}, " a ", {t:"walk", flag:false, why:"*Walk* is a noun in this sentence, so it’s stressed."}, " ", {t:"from", flag:true, why:"*From* is a function word, and a noun follows it. Speakers normally say /frəm/."}, " the ", {t:"station", flag:false, why:"*Station* is a noun, so it’s stressed."}, ".”"
    ]},
    {id:"e5u3-l3-x7", type:"match", q:"Match each word to its common weak form in GA.", pairs:[
      ["to","/tə/","Before a consonant, the vowel /u/ in *to* becomes schwa."],
      ["of","/əv/","The vowel in *of* is reduced to schwa, but the /v/ stays."],
      ["and","/ən/","The vowel in *and* becomes schwa, and the /d/ often drops."],
      ["from","/frəm/","The vowel in *from* becomes schwa, and the consonants stay the same."],
      ["for","/fɚ/","The vowel in *for* is weak, but GA keeps its r-color."]
    ]},
    M("e5u3-l3-x8","Which is the **best** advice for a learner who cannot hear the small words in fast speech?",0,[
      ["Find the weak forms in a short clip’s transcript, then listen again.","When you see where the weak forms are and then hear them again, your ear learns to expect them."],
      ["Ask people to speak slowly and clearly every time.","People use strong forms when they speak slowly, so slow speech doesn’t train you to hear the weak forms of real speech."],
      ["Ignore the small words. They are not important.","The small words carry grammar, such as tense, plural and negation. If you miss the /t/ in *can’t*, you get the wrong meaning."],
      ["Say every word in its strong form, so that you are sure to be correct.","Strong forms aren’t wrong, but using them everywhere makes your rhythm stiff. It also doesn’t help you to hear the small words."]
    ])
   ],
   apply:{
    intro:"These tasks use free dictionaries and short recordings. You do not need an account. Keep your own recordings private unless you choose to share them.",
    tasks:[
     {t:"Look up weak forms", how:[
       "Open the Cambridge Dictionary (dictionary.cambridge.org). Look up *can*, *for* and *from*.",
       "Find the pronunciations in each entry. Many entries show a strong form and a weak form. Play the UK and US audio.",
       "Write the IPA for each, in GA or SSBE (say which)."
     ], write:"Word, strong form, weak form…"},
     {t:"Transcript listening", how:[
       "Find a short video or podcast clip with a transcript. A news report or a TED-style talk is fine.",
       "Read a sentence in the transcript. Circle the function words. Play the sentence two or three times.",
       "Write down five function words that sounded weaker than you expected, and what you thought you heard the first time."
     ], write:"Five words and what I heard…"},
     {t:"Say it smoothly", how:[
       "Pick five short phrases such as *a cup of tea, bread and butter, a letter from home, going to the store, a gift for her*.",
       "Say each one twice: first with strong forms, then with weak forms and only two or three beats.",
       "Record yourself. Compare the second version with the model audio in this lesson."
     ], write:"What changed when I used weak forms…"}
    ],
    proof:"A short table of three words with strong and weak forms. Five function words you heard as weak in a real recording. A recording of five phrases said with weak forms."
   },
   read:[
    {book:"eling", where:"Background reading: the phonetics chapter, sections “Syllables” and “Stress”", note:"The book has no section on weak forms. Read about stressed and unstressed syllables, and use this lesson for the weak forms themselves."}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"e5u3-l4", title:"Connected speech", minutes:55,
   hook:{q:"A friend from the US says something like [ˈwʌɾəjə ˈwɑnt] in a fast, relaxed way. What did she ask?", options:["What do you want?","Water you want?","What are you won’t?","Why did you want?"], answer:0, reveal:"**What do you want?** In fast speech, *what do you* shrinks to one rushed beat, written informally as “whaddaya.” Real speech does not sound like a list of separate words. This lesson shows the main ways that words join, lose sounds or change sounds when they meet, and how to hear and use them."},
   goals:[
     "Describe linking, elision and assimilation, with an example of each",
     "Explain General American flapping and say when it happens",
     "Explain informal forms such as gonna, wanna and whaddaya, and when each can be used",
     "Hear and say common connected-speech patterns, and explain them to other learners"
   ],
   learn:[
    {h:"Words don’t stay separate", body:[
      {lead:"In a dictionary, each word stands alone. In speech, words are joined into long streams."},
      "When you say a sentence, you do not pause between words. Your mouth moves from one sound to the next, and the sounds at the edge of each word change. This is called [[connected-speech|connected speech]]. It happens in many languages, including Japanese, and it follows patterns. This lesson covers four of them: linking, elision, assimilation and flapping.",
      "Connected speech is not careless speech. A news reader, a teacher and a friend in a café all use it. What changes is how much they use it. In slow, careful speech, they use less. In fast, relaxed speech, they use more.",
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "Japanese has connected speech too. A famous example is the moraic nasal *n* (ん), which changes with the next sound. In *shinbun* (“newspaper”) it is said like an *m*, because the lips are about to close for *b*. This is the same idea as English *ten pounds* (below). So these changes are not strange. They are your mouth making the next sound easier.",
      "What is different is **where** the sounds join. Katakana writes every consonant with a vowel (*pikku*, *appu*), so each word looks like a separate block. English joins a consonant at the end of one word to the vowel at the start of the next."
    ]},
    {h:"Linking", body:[
      {lead:"[[linking|Linking]] means that a final consonant joins the vowel at the start of the next word."},
      "When a word ends in a consonant and the next word starts with a vowel, the consonant moves across. We hear it as if it began the next syllable. So *pick it up* is said *pi-ki-tup*, and *turn it off* is *tur-ni-toff*.",
      {ex:"Pick it up.     /pɪk ɪt ʌp/   sounds like  pi-ki-tup\nTurn it off.     GA /tɝn ɪt ɔf/ · SSBE /tɜːn ɪt ɒf/   sounds like  tur-ni-toff", label:"Consonant + vowel linking", mono:true, listen:"e5u3-l4-a1"},
      {lead:"Some accents also add a sound to link two vowels."},
      "In SSBE the letter *r* at the end of a word is not pronounced, unless a vowel follows. Then a linking /r/ appears: *far away* is /fɑːr əˈweɪ/, but *far* alone is /fɑː/. In GA the /r/ is always pronounced, so GA has no special linking /r/. Many SSBE speakers also add an /r/ where there is no *r* in the spelling, as in *the idea of it* /ði aɪˈdɪər əv ɪt/. This is called intrusive /r/. Some people dislike it, but it is very common.",
      "Between two vowels, English may also add a small glide: /j/ after a high front vowel, and /w/ after a rounded vowel. So *see it* can be /si jɪt/, and *go on* can be /goʊ wɑn/ in GA or /gəʊ wɒn/ in SSBE. You do not need to think about this. It is the natural way your tongue moves.",
      {ex:"far away     GA /fɑr əˈweɪ/ · SSBE /fɑːr əˈweɪ/ (linking r)\nthe idea of it     SSBE /ði aɪˈdɪər əv ɪt/ (intrusive r)\nsee it     /si jɪt/  ·  go on     GA /goʊ wɑn/ · SSBE /gəʊ wɒn/", label:"Linking r and glides", mono:true, listen:"e5u3-l4-a2"}
    ]},
    {h:"Elision: sounds that disappear", body:[
      {lead:"[[elision|Elision]] means that a sound is left out."},
      "The most common case is a /t/ or /d/ between two other consonants. In *next day*, the /t/ of *next* disappears: GA /nɛks deɪ/. In *last night*, many speakers say GA /læs naɪt/ or SSBE /lɑːs naɪt/. The sounds are hard to say all in a row, so the tongue skips one.",
      "A second kind of elision happens inside words. The word *different* has three written syllables, but we often say two: /ˈdɪfrənt/. The word *comfortable* often has three: /ˈkʌmftɚbəl/ in GA, not four. This is called syllable loss, and dictionaries often show the lost sound in parentheses or with a second transcription.",
      {ex:"next day     GA /nɛks deɪ/ · SSBE /neks deɪ/     (the /t/ drops)\nlast night     GA /læs naɪt/ · SSBE /lɑːs naɪt/     (the /t/ drops)\ndifferent     /ˈdɪfrənt/     (two syllables, not three)", label:"Elision", mono:true, listen:"e5u3-l4-a3"},
      {warn:"Elision does not mean the speaker is careless. It means the speaker is following a normal pattern. But learners who add every missing sound can sound stiff and may break the rhythm."}
    ]},
    {h:"Assimilation: sounds that change", body:[
      {lead:"[[hew-assimilation|Assimilation]] means that a sound changes to be more like the sound next to it."},
      "The sounds /t/, /d/ and /n/ are made with the tongue tip. Before a lip sound (/p/, /b/, /m/) or a back sound (/k/, /g/), the tongue anticipates the next place, and the sound changes. So *ten pounds* is often /tɛm paʊndz/, and *good boy* is /gʊb bɔɪ/.",
      {table:[["Phrase","Careful (GA)","Fast speech (GA)","What changed"],["ten pounds","/tɛn paʊndz/","/tɛm paʊndz/","/n/ becomes /m/ before /p/"],["good boy","/gʊd bɔɪ/","/gʊb bɔɪ/","/d/ becomes /b/ before /b/"],["in case","/ɪn keɪs/","/ɪŋ keɪs/","/n/ becomes /ŋ/ before /k/"]]},
      {ex:"ten pounds     /tɛm paʊndz/\ngood boy     /gʊb bɔɪ/\nin case     /ɪŋ keɪs/", label:"Assimilation (GA transcription; listen for the changed sound)", mono:true, listen:"e5u3-l4-a4"},
      "There is a special kind of assimilation when a /t/ or /d/ meets the /j/ of *you*. The two sounds fuse into one: /tʃ/ or /dʒ/. This is called yod coalescence, or [[yod-coalescence|joining with /j/]].",
      {ex:"Did you?     /ˈdɪdʒu/\nWould you?     /ˈwʊdʒu/\nDon’t you?     GA /ˈdoʊntʃu/ · SSBE /ˈdəʊntʃu/\nMeet you.     GA /ˈmitʃu/ · SSBE /ˈmiːtʃu/", label:"Did you, would you, don’t you", mono:true, listen:"e5u3-l4-a5"},
      "This is why *Did you eat?* often sounds like “Didja eat?” You will hear it in films, in lectures and in the news."
    ]},
    {h:"General American flapping", body:[
      {lead:"In General American, a /t/ between vowels is often said as a quick tap."},
      "Say *water* the way an American does. The middle sound is not the sharp /t/ of *tea*. It is a very quick tap of the tongue tip, a **flap**, written [ɾ]. It sounds a bit like a quick /d/ (or, if you know Japanese, like the *r* in *sora*, “sky”). This is called [[flapping|flapping]].",
      "Flapping happens when /t/ (or /d/) comes **after a vowel (or /r/) and before a vowel that is not stressed**. So *water, better, city, party* and *got it* are flapped. But *attack* is not, because /t/ starts a stressed syllable: /əˈtæk/. In a dictionary the word is still shown with /t/: /ˈwɔtɚ/. The flap is how it is said.",
      {ex:"water     GA /ˈwɔtɚ/ said [ˈwɔɾɚ] (some Americans say /ˈwɑtɚ/)\nbetter     GA /ˈbɛtɚ/ said [ˈbɛɾɚ]\ncity     GA /ˈsɪti/ said [ˈsɪɾi]\ngot it     GA /ˈgɑt ɪt/ said [ˈgɑɾɪt]", label:"GA flapping", mono:true, listen:"e5u3-l4-a6"},
      "Because /d/ is flapped in the same place, *latter* and *ladder* often sound the same in GA. *Writer* and *rider* come close too, but for many speakers the vowel before the flap is shorter, or a little different, in *writer*. SSBE keeps a clear /t/ in *water*: /ˈwɔːtə/. Flapping is one more reason that people hear GA and SSBE as different.",
      {fig:'<svg viewBox="0 0 340 296"><text x="170" y="22" text-anchor="middle">When does GA flap /t/?</text><rect class="d-lup" x="12" y="38" width="316" height="62" rx="8" stroke-width="2"/><text x="26" y="62">Vowel + /t/ + weak vowel</text><text class="s" x="26" y="84">wa-ter · bet-ter · ci-ty · got it</text><rect class="d-sage" x="12" y="114" width="316" height="62" rx="8" stroke-width="2"/><text x="26" y="138">Flap [ɾ]: a very quick tongue tap</text><text class="s" x="26" y="160">Like a short, quick /d/</text><rect class="d-rose" x="12" y="190" width="316" height="62" rx="8" stroke-width="2"/><text x="26" y="214">No flap: /t/ starts a stressed syllable</text><text class="s" x="26" y="236">a-ttack · to-day · tea</text></svg>', alt:"Three boxes. The first says that flapping happens after a vowel (or /r/) and before a weak vowel, with examples. The second says a flap is a very quick tongue tap. The third says there is no flap when the t begins a stressed syllable, with examples attack, today and tea.", cap:"Flapping depends on stress, so it connects this lesson with Lesson 1."}
    ]},
    {h:"Gonna, wanna and whaddaya", body:[
      "Informal spellings such as *gonna* try to show how fast speech sounds. They are not new: you can find them in songs, scripts and chat. Each one joins two or three words into one. The spellings are informal, and the IPA below is only approximate, because these forms vary a lot between speakers.",
      {table:[["Written (informal)","Full form","Sounds roughly like","Note"],["gonna","going to","/ˈgʌnə/ (the vowel varies)","Only for future *going to* before a verb"],["wanna","want to","GA /ˈwɑnə/ · SSBE /ˈwɒnə/","*Want to* before a verb, or at the end: *Do you wanna?*"],["gotta","got to","GA [ˈgɑɾə]","Means “must”"],["whaddaya","what do you","GA [ˈwʌɾəjə]","A question word, an auxiliary and a pronoun"],["dunno","don’t know","GA /dəˈnoʊ/ · SSBE /dəˈnəʊ/","Very informal"]]},
      {ex:"I’m going to go.     /aɪm ˈgoʊɪŋ tə ˈgoʊ/  →  I’m gonna go.     /aɪm ˈgʌnə ˈgoʊ/\nDo you want to?     /də jə ˈwɑnt tu/  →  Do you wanna?     /də jə ˈwɑnə/\nWhat do you want?     /ˈwʌt də jə ˈwɑnt/  →  Whaddaya want?     [ˈwʌɾəjə ˈwɑnt]", label:"From careful to relaxed (IPA for GA, approximate)", mono:true, listen:"e5u3-l4-a7"},
      "There is one grammar rule to know. *Gonna* can replace *going to* only when *going to* is a future marker followed by a verb: *I’m gonna call you*. You cannot use it for the verb of movement: *I’m going to the market* has no *gonna* form, because there *to* is a preposition and *going* is the main verb.",
      "As for writing: use these spellings in dialogue, song lyrics or a message to a friend. In an essay, a report or an email to a stranger, use the full form. That is a choice of register (Unit 1), not a rule of correctness. When you speak, saying *gonna* is natural English. Saying *going to* is also natural, especially when you want to be careful.",
      {key:"Connected speech is regular. Sounds link, drop, change and flap in patterns that you can learn, hear and explain."}
    ]}
   ],
   try:[
    {id:"e5u3-l4-x1", type:"ipa", q:"Transcribe *water* in General American, the way it is said in everyday speech with a flap. You may write the flap [ɾ] or the dictionary /t/.", hearAfter:"e5u3-l4-a6", answer:["ˈwɔtɚ","ˈwɑtɚ","ˈwɔɾɚ","ˈwɑɾɚ","ˈwɔtər","ˈwɑtər","ˈwɔɾər","ˈwɑɾər"], why:"The /t/ comes after a vowel and before a weak vowel, so it is flapped: [ˈwɔɾɚ]. Many Americans say /ɑ/ instead of /ɔ/ in the first syllable, because of the cot–caught merger. Both are accepted.", wrongs:[{v:"ˈwɔːtə", why:"You wrote the SSBE pronunciation, with a long vowel, a clear /t/ and no r-color. GA has /ɚ/ at the end."}]},
    {id:"e5u3-l4-x2", type:"ipa", q:"Transcribe *Did you?* as it sounds in fast, relaxed speech. The /d/ and /j/ join into one sound.", hearAfter:"e5u3-l4-a5", answer:["ˈdɪdʒu","ˈdɪdʒuː","ˈdɪdʒʊ","ˈdɪdʒə"], why:"The /d/ of *did* and the /j/ of *you* fuse into /dʒ/. The result is /ˈdɪdʒu/, with a weaker /ə/ in very fast speech.", wrongs:[{v:"dɪd ju", why:"You wrote the careful pronunciation, with two separate sounds. In fast speech they join into /dʒ/."}]},
    {id:"e5u3-l4-x3", type:"sort", q:"Which connected-speech process explains each example?", buckets:["Linking","Elision (a sound drops)","Assimilation (a sound changes)","Flapping (GA)"], items:[
      {t:"pick it up → pi-ki-tup", b:0, why:"The /k/ of *pick* and the /t/ of *it* join the vowels that follow them."},
      {t:"next day → /nɛks deɪ/", b:1, why:"The /t/ of *next* is in the middle of a group of consonants, so speakers leave it out."},
      {t:"ten pounds → /tɛm paʊndz/", b:2, why:"The lips are getting ready for the /p/ of *pounds*, so the /n/ of *ten* becomes /m/."},
      {t:"city → [ˈsɪɾi]", b:3, why:"In GA, a /t/ after a vowel and before a weak vowel becomes a quick tap."},
      {t:"turn it off → tur-ni-toff", b:0, why:"The consonants at the end of *turn* and *it* join the vowels that follow them."},
      {t:"last night → /læs naɪt/", b:1, why:"The /t/ of *last* comes before /n/, and speakers drop it."},
      {t:"in case → /ɪŋ keɪs/", b:2, why:"The /n/ of *in* comes before /k/, so it becomes /ŋ/."},
      {t:"better → [ˈbɛɾɚ]", b:3, why:"The /t/ in *better* follows the same flap rule as in *water* and *city*."}
    ]},
    {id:"e5u3-l4-x4", type:"match", q:"Match each informal spelling to its full form.", pairs:[
      ["gonna","going to (plus a verb)","A verb comes after *to*, so *going* and *to* can join."],
      ["wanna","want to","*Want* and *to* join, and the /t/ sounds are often lost."],
      ["gotta","got to (must)","The two /t/ sounds join into one (a flap in GA), and *to* becomes /ə/."],
      ["whaddaya","what do you","In *whaddaya*, three words are squeezed into one quick group with one stress."],
      ["dunno","don’t know","The /t/ of *don’t* drops, and its vowel becomes schwa."]
    ]},
    M("e5u3-l4-x5","Which sentence **cannot** be changed to use *gonna*?",2,[
      ["I’m going to call you tonight.","Here *going to* shows the future and a verb follows it, so you can say *I’m gonna call you*."],
      ["It’s going to rain.","A verb (*rain*) follows *going to*, so you can say *It’s gonna rain*."],
      ["I’m going to the market.","*Going* is the main verb here and shows movement, and *to* is a preposition. You can’t say *I’m gonna the market*."],
      ["We’re going to be late.","The verb *be* follows *going to*, so you can say *We’re gonna be late*."]
    ]),
    {id:"e5u3-l4-x6", type:"number", q:"In everyday GA speech, how many **syllables** does the word *comfortable* have when it is said /ˈkʌmftɚbəl/?", answer:3, tol:0, unit:"syllables", why:"/ˈkʌmf·tɚ·bəl/ has three syllables. The spelling suggests four (com-for-ta-ble), but one weak vowel is lost. (The *r* sound also moves after the /t/.) Losing a sound like this is a type of elision.", wrongs:[
      {v:4, tol:0, why:"The spelling has four syllables, and so does careful speech. In everyday speech, one weak syllable disappears."},
      {v:5, tol:0, why:"You counted too many. Check each vowel that you actually say."}
    ], hint2:"Say the word as an American does and count the beats."},
    {id:"e5u3-l4-x7", type:"spot", q:"A teacher gives a short talk on flapping. Tap each claim that is **inaccurate or misleading**.", ask:"inaccurate or misleading", parts:[
      {t:"Flapping is common in everyday General American speech.", flag:false, why:"The sentence is accurate. Flapping is one of the best-known features of GA."}, " ", {t:"A flap is a sign of lazy or poor speech.", flag:true, why:"The claim is misleading. Most American speakers flap their /t/, including careful and educated ones. It’s as normal as linking, which every accent has."}, " ", {t:"In *attack*, the /t/ is flapped as well.", flag:true, why:"The claim is wrong. The /t/ in *attack* starts a stressed syllable (/əˈtæk/), so it stays a clear /t/."}, " ", {t:"In GA, *latter* and *ladder* often sound the same.", flag:false, why:"The sentence is accurate. Both /t/ and /d/ become a flap after a vowel and before a weak vowel."}, " ", {t:"In dictionaries the word *water* is still written with /t/.", flag:false, why:"The sentence is accurate. Dictionaries use a broad transcription, so they write /t/ and expect learners to know the flap rule."}
    ]},
    {id:"e5u3-l4-x8", type:"explain", q:"Tomás, who studies English, writes: “My teacher said never to say *gonna*. My friends say it all the time, and so do people in films. Who is right?” Explain what you would tell him.", size:"3–5 sentences", prompt:"I would say: …", hint:"Think about speech and writing, and about register.", model:"Both are right, because they are talking about different situations. *Gonna* is a normal, common way to say *going to* before a verb in relaxed speech, and it is used by educated speakers too. In careful writing, such as an essay or a formal email, the full form *going to* is the usual choice. So the teacher’s rule is really about register, not about correctness. Tomás can use *gonna* with friends, and *going to* when he wants to sound careful. He also needs to remember that *gonna* only replaces *going to* before a verb, not in *I’m going to the market*.", points:["Says that *gonna* is normal in relaxed speech", "Explains that formal writing prefers the full form (register)", "Avoids saying that either speaker is simply wrong", "Mentions the limit: only *going to* + verb, not the movement verb"]}
   ],
   apply:{
    intro:"These tasks use short recordings and the search tools for real English from Unit 1. Everything is free. Keep your own recordings private unless you choose to share them.",
    tasks:[
     {t:"Catch connected speech", how:[
       "Choose a short clip, one or two minutes, with a transcript. A news report, a talk or an interview is fine.",
       "Read one sentence in the transcript, then play it three times. Note one place where words are linked, one where a sound drops and one where a sound changes. If you can’t find all three, one is enough.",
       "For each place, write the careful form and the fast form."
     ], write:"The sentence… Linking… Elision… Assimilation or flapping…"},
     {t:"Check gonna in real English", how:[
       "Open the Corpus of Contemporary American English (COCA), a free online collection of real American English at english-corpora.org (free with registration).",
       "Search for *gonna*, then for *going to*. Look at the sections (spoken, fiction, academic) for each.",
       "Write which sections have the most *gonna* and the most *going to*. What does this suggest about register?"
     ], write:"Where gonna is common… Where going to is common… What this suggests…"},
     {t:"Say it both ways", how:[
       "Choose five short sentences with *want to, going to, did you, would you* or a *t* between vowels.",
       "Record each one in careful speech, then in relaxed speech.",
       "Listen to both and note which patterns you could hear in your own voice."
     ], write:"The five sentences… The patterns I could hear…"}
    ],
    proof:"Three examples of connected speech from a real clip, with careful and fast forms. Notes on where *gonna* and *going to* are common in COCA. A recording of five sentences said both ways."
   },
   read:[
    {book:"eling", where:"The phonology chapter, sections “Phonological rules” and “Types of phonological rules”", note:"Look for assimilation, deletion (including /r/ in non-rhotic English) and epenthesis, the added vowels you met in katakana words."}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"e5u3-l5", title:"Intonation basics", minutes:55,
   hook:{q:"Say “You’re coming” in two ways: once with your voice going down at the end, and once with it going up. What is the difference?", options:["Down is a statement, up is a question","There is no difference","Down is polite, up is rude","Only the spelling shows the difference"], answer:0, reveal:"**Down is usually a statement, and up is usually a question.** Your voice goes down on *coming* when you tell someone something. It goes up when you ask for confirmation: “You’re coming?” In writing we use a question mark. In speech, the tune shows the difference. This lesson shows the basic tunes of English and how they connect with the stress you have already learned."},
   goals:[
     "Describe the falling and rising tunes of English and say what each usually means",
     "Find the nucleus, the syllable where the main pitch change happens",
     "Use tunes for yes/no questions, wh-questions, lists and tag questions",
     "Use the new versus given information rule, and explain why habits from a syllable-timed or mora-timed first language can make English sound flat"
   ],
   learn:[
    {h:"What intonation is", body:[
      {lead:"Intonation is the way your voice goes up and down across a phrase."},
      "Every time you speak, the pitch of your voice changes. [[hew-intonation|Intonation]] is the pattern of these changes over a phrase or a sentence. It is different from word stress (which syllable is strong) and from stress in the sentence (which word is strong). But the three work together.",
      "Speakers break speech into short chunks of a few words. Each chunk has one most important syllable, called the [[nucleus|nucleus]]. This is where the pitch moves. In a neutral sentence, it is the stressed syllable of the **last content word** in the chunk (Lesson 2). So in *I’m going to the STORE*, the voice moves on *store*.",
      "Here, arrows show the pitch movement: ↘ for a fall and ↗ for a rise. The nucleus is in capital letters.",
      {ex:"I’m LEAving ↘.     (a statement, a fall)\nAre you COMing ↗?     (a yes/no question, a rise)\nWhere are you GOing ↘?     (a wh-question, a fall)", label:"The basic tunes", listen:"e5u3-l5-a1"},
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="22" text-anchor="middle">Two basic tunes</text><text class="s" x="14" y="52">Falling: statements, wh-questions</text><path class="d-ink" d="M20 112 L56 92 L92 100 L128 70 L172 124 L200 144" fill="none" stroke-width="2"/><circle class="d-lup" cx="128" cy="70" r="7" stroke-width="2"/><text class="s" x="14" y="172">I’m LEAV-ing ↘ (the nucleus is LEAV)</text><text class="s" x="14" y="196">Falling ends low: finished, certain</text><path class="d-ink" d="M20 270 L64 264 L108 268 L152 252 L196 232 L240 204" fill="none" stroke-width="2"/><circle class="d-sage" cx="152" cy="252" r="7" stroke-width="2"/><text class="s" x="14" y="224">Rising: yes/no questions, more to come</text><text class="s" x="14" y="244">Are you COM-ing ↗</text><text class="s" x="14" y="288">The big circle is the nucleus. The line shows the pitch.</text></svg>', alt:"Two pitch lines. The first line rises to a peak on the nucleus and then falls to the bottom, marked as a falling tune for statements and wh-questions. The second line starts low and rises at the end, marked as a rising tune for yes/no questions and for when more is coming. A circle marks the nucleus on each line.", cap:"A fall ends low and sounds finished. A rise ends high and sounds open. The nucleus is where the pitch starts to move."},
      {key:"A falling tune sounds finished or certain. A rising tune sounds open: a question, or “there is more.”"},
      "A third tune, the **fall-rise** ↘↗, goes down and then up on the nucleus. It often means “yes, but…” or “I’m not sure.” For example, *It’s OK ↘↗* may suggest a doubt. We will not go further with this tune here.",
      {warn:"These are the default tunes in both GA and SSBE. Real speech varies: many speakers use rising tunes at the end of statements (“uptalk”), and some accents use more rises than others. It is a feature of those accents and not a mistake."}
    ]},
    {h:"Questions, lists and tags", body:[
      {lead:"Different sentence types usually use different tunes."},
      "A **yes/no question** usually rises: *Are you COMing ↗?* A **wh-question** (*who, what, where, when, why, how*) usually falls: *Where are you GOing ↘?* These are tendencies, not rules. Many yes/no questions fall, and a wh-question can rise when it sounds friendly or asks someone to repeat. Still, the tendency is useful: it means that the same words *you’re coming* can be a statement (↘) or a question (↗).",
      "In a **list**, each item except the last usually rises, which tells the listener that more is coming. The last item falls, which shows that the list is finished.",
      {ex:"We need EGGS ↗, MILK ↗, BREAD ↗ and RICE ↘.", label:"A list", listen:"e5u3-l5-a2"},
      "A **tag question** is a short question at the end of a statement, such as *isn’t it?* Its tune changes the meaning. With a **rise** the speaker really asks: *It’s cold, isn’t it ↗?* (“Is it? I’m not sure.”) With a **fall** the speaker expects agreement: *It’s cold, isn’t it ↘?* (“It is, isn’t it?”)",
      {table:[["Sentence type","Usual tune","Example"],["Statement","Fall ↘","I live in oSAka ↘."],["Yes/no question","Rise ↗","Do you LIVE here ↗?"],["Wh-question","Fall ↘","Where do you LIVE ↘?"],["List","Rise on each item, fall on the last","TEA ↗, COFfee ↗ or JUICE ↘"],["Command","Usually falls ↘","Sit DOWN ↘."]]},
      "Tunes also carry attitude, but be careful: the same tune can mean different things in different situations. A fall can sound confident, but also cold. A rise can sound friendly, or unsure. Listeners combine the tune with the words and the situation.",
      {h:"New and given information"},
      "The nucleus normally goes on **new** information. Information that was just mentioned is **given**, and the speaker does not stress it again.",
      {ex:"Mei bought a CAMera.\nThe camera was exPENsive.", label:"New and given", listen:"e5u3-l5-a3"},
      "In the first sentence, *camera* is new, so it gets the nucleus. In the second, *camera* is given (it was just mentioned). The new information is *expensive*, so the nucleus moves there. A learner who stresses *camera* again may sound as if she is contrasting it with something else."
    ]},
    {h:"An example: marking a short conversation", body:[
      "Here is a short exchange. The nucleus is in capitals, and the arrows show the tune. Read it aloud, and check each choice against the rules above.",
      {ex:"A: Do you want some TEA ↗?\nB: Yes, PLEASE ↘.\nA: Would you like MILK ↗ or LEMon ↘?\nB: LEMon ↘, thanks.", label:"A short conversation", listen:"e5u3-l5-a5"},
      {list:[
        "*Do you want some TEA ↗?* is a yes/no question, so it rises. The nucleus is on *tea*, the last content word.",
        "*Yes, PLEASE ↘* is an answer. It falls, and *please* is the nucleus.",
        "*Would you like MILK ↗ or LEMon ↘?* offers a choice. The first option rises, because more is coming. The last option falls, because the list is finished. This works like the shopping list.",
        "*LEMon ↘, thanks.* answers the question. *Lemon* is new information, so it takes the nucleus. *Thanks* is a short extra word and is weak."
      ]},
      "Now try changing the situation. If A already thought that B wanted tea, A could say *You want TEA ↗?* These are the words of a statement, but the rise makes them a question. The meaning changes from “do you?” to “I think you do, am I right?” This is why tunes are part of the meaning of speech and not only decoration.",
      "Marking a short text in this way is a useful way to start hearing tunes, for learners and for teachers who explain English to others. Do it with a text that you can also listen to, and check your marks against a native or expert speaker."
    ]},
    {h:"Why first-language timing can make English sound flat", body:[
      {lead:"A flat sound often comes from using the rhythm of a first language in English. It is a habit, not a fault."},
      "Many languages are described as **syllable-timed** (Spanish and French are common examples) or **mora-timed** (Japanese is the usual example). In these languages, each syllable or mora tends to take about the same time, and many syllables end in a vowel. English works differently. A speaker who keeps those habits can say every sound correctly and still sound “flat.” Three differences cause most of it.",
      {h:"Added vowels"},
      "In some languages, syllables rarely end in a consonant, and groups of consonants are rare. A speaker from such a language may add a short vowel to break up an English consonant group. English *strike* /straɪk/ has **one** syllable, but it can come out as *e-strike* (two syllables) or *su-to-ra-i-ku* (five beats). With more beats, the sentence gets longer, and the rhythm of Lesson 2 gets lost.",
      {h:"Even timing"},
      "In syllable-timed and mora-timed speech, each syllable or mora tends to take about the same time (Lesson 2). English does not: stressed syllables are long, and weak syllables are short and squeezed. With even timing, there is no strong difference between important and unimportant words, and no weak forms (Lesson 3).",
      {h:"Pitch in other places"},
      "In English, the main pitch movement falls on a **stressed syllable**, the nucleus, and it marks **new information**. Many languages use pitch in other ways: to tell words apart, or always near the end of a phrase. If a speaker keeps those habits, the pitch may move in places that do not match the English stress. Then the listener may hear a rhythm with no clear center.",
      "None of this means that these speakers cannot learn the English pattern. It means that the pattern is a new skill, and it can be learned like any other. The three changes to practice are: **fewer added vowels** (say *strike* as one beat), **uneven timing** (long stressed syllables, short weak ones), and **a pitch move on the nucleus**.",
      {key:"Flat-sounding English usually has three causes: added vowels, even timing, and pitch that does not move on the nucleus. Each one can be practiced."},
      {h:"One example: Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "Japanese shows all three habits. Japanese writes foreign words in katakana, one of its scripts, and these words follow Japanese sound rules. Japanese syllables usually end in a vowel (or *n*), so *strike* becomes ストライク (*sutoraiku*), with five morae.",
      {ex:"strike     /straɪk/     one syllable\nsutoraiku     su · to · ra · i · ku     five morae", label:"One syllable or five beats", mono:true, listen:"e5u3-l5-a4"},
      "Japanese also uses pitch to tell words apart: *hashi* “chopsticks” and *hashi* “bridge” differ only in pitch (the optional note in Lesson 1). A speaker who keeps this habit may move the pitch on each word’s accent instead of on the English nucleus.",
      {h:"Practice"},
      {list:[
        "**Shadow.** Play a short clip and say it at the same time, copying the rise and fall.",
        "**Mark and read.** Write a short text. Put the nucleus in capitals and arrows at the end of each chunk. Read it aloud.",
        "**Record and compare.** Record yourself, then record a model, and compare where the pitch moves.",
        "**Look at the pitch (optional).** A free program called Praat (praat.org) can show the pitch of your voice as a line."
      ]}
    ]}
   ],
   try:[
    {id:"e5u3-l5-x1", type:"sort", q:"Does each sentence usually end with a **fall** ↘ or a **rise** ↗ in a neutral reading?", buckets:["Fall ↘","Rise ↗"], items:[
      {t:"Is it ready?", b:1, why:"“Is it ready?” is a yes/no question, and these usually rise."},
      {t:"Where do you live?", b:0, why:"“Where do you live?” is a wh-question, and these usually fall."},
      {t:"I’m finished.", b:0, why:"“I’m finished” is a statement, and statements usually fall."},
      {t:"Would you like some tea?", b:1, why:"You can answer this question with yes or no, so it usually rises."},
      {t:"Sit down.", b:0, why:"“Sit down” is a command, and commands usually fall."},
      {t:"Is that your bag?", b:1, why:"“Is that your bag?” is a yes/no question, so it rises."}
    ]},
    M("e5u3-l5-x2","A speaker says “It’s cold, isn’t it?” with a **falling** tune on *isn’t it*. What does this mean?",1,[
      ["She does not know whether it is cold, and wants to find out.","She’d use a rising tag if she wanted to find out. A falling tag doesn’t ask for information."],
      ["She believes it is cold and expects the listener to agree.","The falling tune on the tag shows that she’s sure. She’s just inviting the listener to agree."],
      ["She is angry.","The tune alone doesn’t show anger. You’d need other clues, such as her words and her voice quality."],
      ["She is asking a wh-question.","*Isn’t it* is a tag question, not a wh-question, and the fall doesn’t turn it into one."]
    ]),
    {id:"e5u3-l5-x3", type:"spot", q:"Priya records her shopping list for a listening exercise. Tap the tune that is **not** what a neutral speaker would use.", ask:"is the wrong tune", parts:[
      "“I need ", {t:"eggs ↗", flag:false, why:"Eggs aren’t the last item, so the rise shows that the list continues."}, ", ", {t:"milk ↗", flag:false, why:"The rise on *milk* is fine, because the list isn’t finished yet."}, ", ", {t:"bread ↗", flag:false, why:"The rise on *bread* is fine too, because one more item is coming."}, " and ", {t:"rice ↗", flag:true, why:"Rice is the last item, so it should fall (rice ↘) to show that the list is finished. With a rise, it sounds as if more items are coming."}, ".”"
    ]},
    M("e5u3-l5-x4","Mei bought a camera. The camera was expensive. In the **second** sentence, which word carries the nucleus (the main pitch movement)?",2,[
      ["camera","*Camera* was just mentioned, so it’s given information. A word like that usually isn’t stressed again."],
      ["the","*The* is an article, and articles are function words, so it’s weak here."],
      ["expensive","*Expensive* is the new information in the second sentence, so it takes the nucleus."],
      ["was","*Was* is a form of *be*. It’s the main verb here, but it’s still a function word, so it’s weak."]
    ]),
    {id:"e5u3-l5-x5", type:"match", q:"Match each tune to what it usually shows.", pairs:[
      ["Fall ↘","Finished and certain: statements, wh-questions, commands","The pitch ends low, and this tells the listener that the speaker is done."],
      ["Rise ↗","Open: yes/no questions, or “more is coming”","The pitch ends high, so the listener expects to answer or to hear more."],
      ["Fall-rise ↘↗","“Yes, but…” or not sure","The pitch goes down and then up on the nucleus. The speaker sounds unsure or has a “but” in mind."]
    ]},
    {id:"e5u3-l5-x6", type:"number", q:"A learner says *strike* with five beats: *su-to-ra-i-ku*. The English word /straɪk/ has one syllable. How many **extra** beats has the learner added?", answer:4, tol:0, unit:"beats", why:"The learner says five beats where English has one, so four are extra (5 − 1 = 4). Each added vowel makes a new beat. Keep /str/ together and say one strong beat: /straɪk/. This is one reason why such English can sound slow and flat.", wrongs:[
      {v:5, tol:0, why:"The learner says five beats in total. The question asks how many are extra: 5 − 1 = 4."},
      {v:1, tol:0, why:"The English word has one beat. The question asks how many extra beats the learner added."}
    ], hint2:"Count the learner’s beats, then take away the one beat of the English word."},
    {id:"e5u3-l5-x7", type:"ipa", q:"Transcribe the English word *strike* in GA. Remember that it has only one syllable.", hearAfter:"e5u3-l5-a4", answer:["straɪk"], why:"*Strike* has one syllable: /s/ + /t/ + /r/, then the vowel /aɪ/, then /k/. There are no vowels between the consonants.", wrongs:[{v:"stəraɪk", why:"You put an extra vowel, /ə/, between /t/ and /r/. The katakana pronunciation has a vowel there too, but English says /str/ together."},{v:"sətraɪk", why:"You put an extra vowel, /ə/, after /s/. In English, /s/ and /t/ are said together."}]},
    {id:"e5u3-l5-x8", type:"explain", q:"Yuki, a learner in Japan, records herself reading a paragraph. She says: “Every sound is correct, but my English sounds flat and robotic.” Explain two reasons from this unit, and one thing she can practice.", size:"3–5 sentences", prompt:"I would say: …", hint:"Think about rhythm, weak forms and where the pitch moves.", model:"Correct sounds are only part of what makes speech sound natural. English tends toward stress timing, so Yuki should make stressed syllables longer and squeeze the weak ones, and she should use weak forms such as /tə/ and /əv/ instead of saying every word clearly. English also moves pitch on the stressed syllable of the most important word (the nucleus), but if every syllable has equal length and pitch, there is no clear center. She could practice by marking the nucleus in a short text, putting an arrow at the end of each chunk, and shadowing a model recording.", points:["Names rhythm or timing (stressed vs weak syllables) as a reason", "Names weak forms or squeezed function words, or added vowels", "Mentions pitch movement on the nucleus or the lack of it", "Suggests a practice step such as shadowing or marking the nucleus"]}
   ],
   apply:{
    intro:"These tasks use a short clip and your own voice. A free pitch tool is optional. Keep your recordings private unless you choose to share them.",
    tasks:[
     {t:"Mark the tunes in a clip", how:[
       "Choose a very short clip with a transcript, such as a news report or an interview.",
       "Take five sentences from the transcript. Put the nucleus in capitals, and add ↘ or ↗ at the end of each chunk.",
       "Play the clip again and check. Did you guess correctly? Fix your marks."
     ], write:"My five sentences with marks… What surprised me…"},
     {t:"New and given in your own writing", how:[
       "Write a two-sentence description of something you did this week. The second sentence should mention the same thing as the first.",
       "Mark the nucleus in each sentence. Check that the repeated word does not get the nucleus.",
       "Read both sentences aloud and record them."
     ], write:"My two sentences with nucleus marks…"},
     {t:"Look at your pitch (optional)", how:[
       "Download Praat from praat.org, or use another free pitch viewer.",
       "Record a yes/no question and a wh-question, such as *Are you coming?* and *Where are you going?*",
       "Look at the pitch line for each. Does the first end higher than the second?"
     ], write:"What the pitch lines looked like…"}
    ],
    proof:"Five sentences marked with nucleus and tune, checked against a real clip. A two-sentence example of new and given information, recorded. Optionally, a screenshot or a description of two pitch lines."
   },
   read:[
    {book:"eling", where:"The phonetics chapter, section “Tone and intonation”", note:"Look for how the book describes pitch, tone and intonation, and how it separates them."}
   ]
  }
  ],
  checkpoint:["e5u3-q02","e5u3-q07","e5u3-q11","e5u3-q16","e5u3-q20","e5u3-q24","e5u3-q29","e5u3-q33","e5u3-q37","e5u3-q40","e5u3-q43","e5u3-q45"],
  cpBank:[
   Q("e5u3-cp01","e5u3-l1",1,"Which statement about English word stress is correct?",1,[
     ["Stress is shown by the spelling of the word, as in *photograph*.","English spelling doesn’t show stress. *Photograph* and *photography* have almost the same letters, but the stress is different."],
     ["Every word with two or more syllables has one main stress.","Learn the main stress with each new word, and look for the mark ˈ in the dictionary."],
     ["Stress is only about loudness.","Loudness is only one clue to stress. Length, pitch and a clear vowel also matter."],
     ["Short words like *table* have no stress.","Two-syllable words have a main stress too. *Table* is /ˈteɪbəl/, with the stress on the first syllable."]]),
   Q("e5u3-cp02","e5u3-l1",2,"Hana says: “They will ˈrecord the song” with the stress on the first syllable of the verb. What would a listener probably think?",2,[
     ["The listener hears a clear verb with no problem.","The verb usually has the stress on its second syllable, so Hana’s version sounds like the noun."],
     ["The listener will think the speaker said *recorded*.","Hana didn’t add an ending to the word. She only changed the stress."],
     ["It sounds like the noun *record*, so the listener needs a moment.","With this stress, the listener hears the noun first. The context usually helps, but the listener has to do some extra work."],
     ["The listener thinks the speaker has switched language.","A stress mistake still sounds like English. It just makes the word harder to recognize."]]),
   Q("e5u3-cp03","e5u3-l1",2,"The word *politics* is /ˈpɑlətɪks/ in GA. Where does the main stress fall in *politician* (/ˌpɑləˈtɪʃən/)?",3,[
     ["On the first syllable, the same as in *politics*.","The ending *-ian* moves the stress to a later syllable, so it doesn’t stay on the first one."],
     ["On the last syllable, *-ian*.","The ending *-ian* isn’t stressed itself. It pulls the stress to the syllable before it."],
     ["On the second syllable, *li*.","*Li* is one syllable too early. The syllable just before *-ian* is *ti*, the third one."],
     ["On the third syllable, *ti*, just before *-ian*.","Endings such as *-ion, -ian, -ic* and *-ity* put the stress on the syllable before them."]]),
   Q("e5u3-cp04","e5u3-l2",1,"Which group is made up only of content words?",0,[
     ["ticket, finish, never","*Ticket* is a noun, *finish* is a main verb and *never* is a negative adverb. They all carry meaning, so they’re stressed."],
     ["although, the, through","*Although*, *the* and *through* are function words, and they’re normally weak."],
     ["to, for, can","*To* and *for* are prepositions, and *can* is an auxiliary verb. They’re all function words."],
     ["she, them, a","*She* and *them* are pronouns, and *a* is an article. They’re all function words."]]),
   Q("e5u3-cp05","e5u3-l2",2,"Which sentence has the same number of stressed beats as “Cats chase mice”?",2,[
     ["The dog was in the garden.","Only *dog* and *garden* are content words, so this sentence has two beats, not three."],
     ["She said that she would be late.","Only *said* and *late* are stressed, so this sentence has two beats. The other words are weak."],
     ["The dogs have eaten the bread.","*Dogs*, *eaten* and *bread* are stressed, so there are three beats, even though the sentence has six words."],
     ["My brother bought a new car.","*Brother*, *bought*, *new* and *car* are all content words, so this sentence has four beats."]]),
   Q("e5u3-cp06","e5u3-l2",3,"A listener says: “Everyone says Japanese is mora-timed, and that is a fact proved by measurement.” What is the best reply?",1,[
     ["That is right, and English is proven to be stress-timed in the same way.","Measurement hasn’t proved either claim that strongly. The labels describe tendencies."],
     ["The labels describe tendencies, and researchers still debate them.","This reply is fair and careful, and it’s good for teaching."],
     ["Japanese has no timing at all, so the label is empty.","Every language has timing patterns. Japanese timing counts the mora."],
     ["The labels apply only to writing, not to speech.","These labels describe the rhythm of speech, not writing."]]),
   Q("e5u3-cp07","e5u3-l3",1,"What is the usual GA weak form of *to* in “going to the store”?",0,[
     ["/tə/","*To* has no stress in this phrase, so its vowel becomes a schwa."],
     ["/tu/","/tu/ is the strong form. We use it when the word stands alone or comes at the end of a sentence."],
     ["/toʊ/","/toʊ/ has the vowel of *toe*, so you’d be saying a different word."],
     ["/ɑv/","/ɑv/ isn’t a form of *to*. It’s a GA strong form of *of*."]]),
   Q("e5u3-cp08","e5u3-l3",2,"A student says: “I can’t hear the word *of* in *a cup of tea*. Is something wrong with my hearing?” What is the best explanation?",3,[
     ["Yes, your hearing is probably weak for high sounds.","The student’s hearing isn’t the cause. The word is hard to hear because it’s in its weak form."],
     ["The speaker did not say the word at all.","The speaker does say the word, but in a short weak form, /əv/."],
     ["The word is not important, so speakers skip it.","*Of* is important in the sentence, and speakers do say it. It just isn’t stressed."],
     ["*Of* is in its weak form, /əv/, so it is very short.","If the student practices with transcripts, their ear will learn to expect this short form."]]),
   Q("e5u3-cp09","e5u3-l3",3,"Which sentence needs the **strong** form of *for*?",2,[
     ["I bought a present for her.","*Her* comes after *for*, so *for* is weak: /fɚ/ in GA."],
     ["It’s time for lunch.","The noun *lunch* comes after *for*, so *for* is weak."],
     ["What are you waiting for?","*For* is the last word of the question, so it keeps its full vowel."],
     ["She works for a bank.","*A bank* comes after *for*, so *for* is weak."]]),
   Q("e5u3-cp10","e5u3-l4",1,"Which is an example of **assimilation**?",1,[
     ["*Pick it up* said as pi-ki-tup","The words are linked here, but none of the sounds change."],
     ["*Ten pounds* said as /tɛm paʊndz/","The /n/ becomes /m/ before /p/, so it’s more like the sound that follows it."],
     ["*Next day* said as /nɛks deɪ/","The /t/ of *next* is dropped here. Dropping a sound is called elision."],
     ["*Water* said as [ˈwɔɾɚ]","The /t/ in *water* becomes a quick tap here. This GA process is called flapping."]]),
   Q("e5u3-cp11","e5u3-l4",2,"Sione writes in a message to a friend: “I’m gonna go to the market.” Is the use of *gonna* grammatical?",2,[
     ["No. *Gonna* can never be used.","People do use *gonna* before a verb in informal speech and writing."],
     ["No. It is only possible in speech, never in writing.","You’ll often see *gonna* in informal writing, such as messages and dialogue."],
     ["Yes. *Gonna* replaces *going to* before the verb *go*.","The verb *go* comes after *gonna*, so Sione’s sentence works. You couldn’t use it in *I’m going to the market*, where *to* is a preposition."],
     ["No. It must be written *gunna*.","People use both spellings, and *gonna* is more common. The choice of spelling has nothing to do with grammar."]]),
   Q("e5u3-cp12","e5u3-l5",2,"Which tune is usually used on the **last item** of a list?",0,[
     ["A fall, to show that the list is finished","The earlier items rise to show that there’s more to come, and the last one falls."],
     ["A rise, like the other items","If the last item rises, listeners will think that more items are coming."],
     ["A fall-rise","A fall-rise has another meaning, such as “yes, but.”"],
     ["A flat pitch with no rise or fall at the end","In English, the pitch usually moves on the nucleus, so a flat ending isn’t typical."]])
  ],
  codex:[
   {id:"word-stress-english", title:"Word stress in English", aka:["lexical stress","primary stress","syllable stress"], tags:["phonetics","stress"],
    summary:"One syllable of each long word is stronger than the others. It is longer, higher and clearer, and learners should learn it with each word.",
    levels:{
     starter:[
      "In English, every word with two or more syllables has one **main stress**. That syllable is longer, usually higher in pitch, and its vowel is clear. The other syllables are shorter and often use a weak vowel.",
      "Think of a word as a row of beats. In *banana* the middle beat is the strong one: ba-**NA**-na. In *table* the first beat is strong: **TA**-ble. Say these words aloud and you will feel the strong beat.",
      "Stress is not written in the spelling. A dictionary shows it with a small mark ˈ before the stressed syllable, as in /bəˈnænə/. The stress can also change meaning: the noun *record* has the stress on the first syllable, and the verb *record* has it on the second.",
      "Japanese words have a pitch accent, where pitch alone separates words such as *hashi* “chopsticks” and *hashi* “bridge.” English stress also uses length, loudness and vowel quality, which is one reason it takes practice.",
      {key:"Learn the stress with the word. The dictionary mark ˈ tells you where it goes."}
     ],
     builder:[
      "Stress helps listeners to find word boundaries and to recognize words. A wrong stress can make a word hard to recognize even when each sound is right.",
      {table:[["Pattern","Examples"],["Two-syllable nouns and adjectives: first syllable","ˈtable, ˈhappy"],["Two-syllable verbs: second syllable","beˈgin, deˈcide"],["Noun and verb pairs","ˈrecord (n) and reˈcord (v)"],["Compounds: first part","ˈgreenhouse, ˈbookstore"]]},
      "Suffixes matter. Some pull the stress to the syllable just before them: *-ic, -ical, -ion, -ian, -ity* and *-graphy*. So *photograph* /ˈfoʊtəˌgræf/ becomes *photography* /fəˈtɑgrəfi/ and *photographic* /ˌfoʊtəˈgræfɪk/. A few suffixes, such as *-ee, -eer* and *-ese*, take the stress themselves: *trainee, engineer, Japanese*. Everyday endings such as *-ing, -ness* and *-ful* usually leave the stress alone.",
      "When the stress leaves a syllable, its vowel usually becomes weak (schwa). This is why *photograph* and *photography* sound so different.",
      "These are tendencies with many exceptions. When in doubt, check a dictionary. Both the Cambridge Dictionary and Merriam-Webster have audio."
     ],
     pro:[
      "Phonologists describe English as having a metrical system. Syllables are grouped into feet, and stress marks the head of a foot. Primary stress (ˈ) and secondary stress (ˌ) show two levels. In *photographic*, /ˌfoʊtəˈgræfɪk/, the secondary stress falls on the first syllable and the primary on the third.",
      "In the classic account of English stress, the weight of a syllable matters. Syllables with a long vowel or a diphthong, or with a consonant group after the vowel, tend to attract stress. The part of speech matters too: in nouns, stress usually skips the final syllable, while verbs often stress a final heavy syllable (*deˈcide*, *reˈlax*). Many exceptions come from the history of borrowing, so rules differ for words from Germanic, Romance and Greek sources.",
      "Noun–verb stress pairs, such as *ˈconduct* and *conˈduct*, show a pattern that is partly productive, but not for every word. Some pairs (*ˈanswer*) do not follow it. The pair *ˈrecord* and *reˈcord* also differ in vowel quality, because the unstressed syllable reduces.",
      "Stress shift happens in phrases too. A word with late stress may move its stress earlier before a stressed syllable: *ˌthirˈteen* but *ˌthirteen ˈmen* for many speakers. This is called the rhythm rule, and it shows that stress is organized above the word level.",
      "GA and SSBE differ in some words: *advertisement* SSBE /ədˈvɜːtɪsmənt/ and GA /ˌædvɚˈtaɪzmənt/, *ballet* SSBE /ˈbæleɪ/ and GA /bæˈleɪ/. Dictionaries show these as separate UK and US transcriptions."
     ]},
    related:["stress-timing-and-rhythm","weak-forms-english"], read:[{book:"eling", where:"The phonetics chapter, sections “Syllables” and “Stress”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"},{t:"Cambridge University Press & Assessment (publisher of the Cambridge Dictionary)", url:"https://www.cambridge.org/"}], checked:"2026-11"},

   {id:"stress-timing-and-rhythm", title:"Sentence stress and rhythm", aka:["stress-timed rhythm","mora timing","sentence stress"], tags:["phonetics","rhythm"],
    summary:"English stresses content words and squeezes function words, which gives a beat-like rhythm. Japanese tends to be timed by the mora. Both are tendencies.",
    levels:{
     starter:[
      "In a normal sentence, English speakers stress the **content words** (nouns, main verbs, adjectives, adverbs) and say the **function words** (articles, prepositions, auxiliaries, pronouns) quickly and quietly. So *The TRAIN LEAVES at SEVen* has three strong beats and three weak syllables (*the*, *at* and *-ven*).",
      "Because the strong beats tend to come at roughly regular times, a sentence with more weak syllables takes less extra time than you might expect, if it has the same number of stressed words. *CATS CHASE MICE* and *The cats have chased the mice* have three beats each.",
      "Japanese is often described as having a different timing: each **mora** takes about the same time. The word *biru* “building” has two morae and *bīru* “beer” has three.",
      "These are tendencies and not exact laws. But they help to explain why English can sound “fast” to learners and why every word sounds clear and equal when learners speak English with Japanese timing.",
      {key:"Stress the content words, squeeze the function words, and let the beats come at a steady pace."}
     ],
     builder:[
      "Researchers who measure speech find that the times between stressed syllables are not perfectly equal, in English or in any other language. So the labels *stress-timed*, *syllable-timed* and *mora-timed* are better seen as descriptions of what listeners hear and of how the language squeezes or keeps its syllables.",
      {table:[["","English (tendency)","Japanese (tendency)"],["Unit of timing","Stressed beat","Mora"],["Weak syllables","Short and reduced","Keep their length"],["Result","Uneven syllables, regular beats","Even morae"]]},
      "Contrastive stress moves the strongest stress to show a contrast: *SHE bought a red car* (not her brother) and *She bought a RED car* (not a blue one). To find the stress, ask which question the sentence answers. The new information takes the nucleus.",
      "To practice, tap a steady beat and say sentences so that stressed words land on the taps. Mark a text for content words and read it with force on those words only."
     ],
     pro:[
      "The terms *stress-timed* and *syllable-timed* come from Kenneth Pike (1945). Later, researchers described Japanese as *mora-timed*. Studies of measured speech (for example by Dauer in 1983 and by Ramus and colleagues in 1999) did not find exact isochrony (equal timing), and proposed other measures, such as the share of time taken by vowels and the variability of consonant intervals.",
      "Several scientists now describe rhythm as an effect of syllable structure and vowel reduction. English has many consonant groups and reduces unstressed vowels. Japanese has simple syllables and no vowel reduction of the same kind. The rhythm that listeners hear follows from these properties.",
      "Sentence prominence also involves accent placement. English has a default rule that puts the nucleus on the last content word of a phrase, and a rule of deaccenting given information. Narrow focus moves the accent to a contrasted word.",
      "In teaching, many teachers treat rhythm as being as important as single sounds, and practice with beats and weak forms is a common part of pronunciation work."
     ]},
    related:["word-stress-english","weak-forms-english"], read:[{book:"eling", where:"The phonetics chapter, section “Stress”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"}], checked:"2026-11"},

   {id:"weak-forms-english", title:"Weak forms of English function words", aka:["weak forms","strong forms","reduced vowels","schwa in function words"], tags:["phonetics","connected speech"],
    summary:"Small grammar words such as to, of, can, and, for and from have a short weak form with schwa in normal speech and a full strong form in a few cases.",
    levels:{
     starter:[
      "Many small English words have two pronunciations. The **strong form** is the full one, and the **weak form** is a short one with a neutral vowel /ə/ (schwa). In normal speech, most function words are weak.",
      "The word *to* is /tu/ when said alone, but /tə/ in *going to the store*. The word *of* is /əv/ in *a cup of tea*. The word *can* is /kən/ in *I can swim*.",
      "Many learners cannot hear weak forms, because they know the spelling and listen for the full word. The weak form is short, between two stressed beats.",
      "Use the strong form at the end of a sentence (*What are you looking for?*), for emphasis (*Yes, I CAN*) and when you say the word alone. The word *can’t* always keeps a full vowel, so the difference between *can* and *can’t* is clear.",
      {key:"Weak forms are standard English, not careless speech."}
     ],
     builder:[
      {table:[["Word","Strong form (GA)","Weak form (GA)","SSBE weak form"],["to","/tu/","/tə/","/tə/"],["of","/ʌv/","/əv/","/əv/"],["can","/kæn/","/kən/","/kən/"],["and","/ænd/","/ənd/, /ən/ or /n/","/ənd/, /ən/ or /n/"],["for","/fɔr/","/fɚ/","/fə/"],["from","/frʌm/","/frəm/","/frəm/"]]},
      "The rule of thumb: if a function word is followed by the word it belongs with, it is weak. If it ends the clause, it is strong. Both strong and weak forms are in good learner dictionaries.",
      "For your own speech, start with the most frequent weak forms (*to, of, and, a, the, can, for*) in set phrases. Use recordings with a transcript to train your ear. Do not write weak forms in formal writing.",
      "In Japanese, particles keep their mora length, so a Japanese listener expects a clear slot for each small word. The weak form seems to be missing when it is only short."
     ],
     pro:[
      "Weak forms are a type of vowel reduction that goes with lack of accent. They are lexically listed: the grammar words in English have a set of weak and strong allomorphs, and the choice depends on position in the phrase and on focus. In an unstressed position before a vowel, *to* may be [tʊ] or [tə], and *the* is [ðə] before a consonant but [ði] before a vowel for many speakers.",
      "Some weak forms lose consonants too: *and* [ən], [n̩], *have* [əv], *he* [i], *her* [ɚ] or [ər]. Pronouns that begin with /h/ often drop it except at the start of a phrase: *I told her* [aɪ ˈtoʊld ɚ].",
      "Function words in the strong form are also found at phrase end because of the stranded position, and in contrast. Auxiliary verbs with negative contraction (*can’t, don’t*) are not reduced to schwa because they carry the negative information.",
      "Many teachers see missed weak forms as a common cause of listening problems. Listening with a transcript and dictation are common ways to practice."
     ]},
    related:["word-stress-english","connected-speech-processes"], read:[{book:"eling", where:"Background reading: the phonetics chapter, sections “Syllables” and “Stress”"}],
    sources:[{t:"Cambridge University Press & Assessment (publisher of the Cambridge Dictionary)", url:"https://www.cambridge.org/"},{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"}], checked:"2026-11"},

   {id:"connected-speech-processes", title:"Connected speech processes", aka:["linking","elision","assimilation","flapping","yod coalescence"], tags:["phonetics","connected speech"],
    summary:"In real speech, sounds join, drop or change where words meet. The main processes are linking, elision, assimilation and, in General American, flapping.",
    levels:{
     starter:[
      "Words in a dictionary stand alone. In speech, they flow together. **Linking** joins a final consonant to the next vowel: *pick it up* sounds like *pi-ki-tup*. **Elision** drops a sound: *next day* is /nɛks deɪ/. **Assimilation** changes a sound to be like its neighbor: *ten pounds* is /tɛm paʊndz/.",
      "In General American, **flapping** turns a /t/ after a vowel (or /r/) and before a weak vowel into a quick tap: *water* sounds like *wadder*. SSBE keeps a clear /t/ in this position.",
      "Informal spellings such as *gonna* (going to), *wanna* (want to) and *whaddaya* (what do you) show how fast speech sounds.",
      "All of these are regular patterns. They are not mistakes, and similar patterns happen in many languages. Japanese does it too: the *n* in *shinbun* (“newspaper”) sounds like *m*.",
      {key:"Learn to hear these patterns. Use them in relaxed speech if you want to, and use full forms in careful writing."}
     ],
     builder:[
      {table:[["Process","Example","What happens"],["Linking","pick it up","Consonant joins the next vowel"],["Linking /r/ (SSBE)","far away","/r/ appears before a vowel"],["Elision","last night","/t/ drops between consonants"],["Assimilation","good boy → /gʊb bɔɪ/","/d/ becomes /b/ before /b/"],["Yod coalescence","did you → /ˈdɪdʒu/","/d/ and /j/ join as /dʒ/"],["Flapping (GA)","water → [ˈwɔɾɚ]","/t/ after a vowel and before a weak vowel becomes a tap"]]},
      "Flapping explains why *latter* and *ladder* can sound the same in GA. It does not happen at the start of a stressed syllable (*attack*).",
      "*Gonna* replaces *going to* only when it marks the future before a verb. *I’m going to the market* cannot become *I’m gonna the market*, because *to* is a preposition there.",
      "In listening, these patterns hide the word boundaries. The best training is a transcript and repeated listening."
     ],
     pro:[
      "Linking and elision belong to what phonologists call postlexical processes, which apply across word boundaries and depend on speech rate and style. The degree of assimilation can be partial: in *ten pounds*, the tongue tip gesture may be reduced and the lips close, so that the result is not categorically /m/. Studies of gestures (articulatory phonology) describe this as overlap and reduction of gestures.",
      "Intrusive /r/ in non-rhotic accents, as in *the idea of it*, is usually explained as an analogy with linking /r/. It occurs in many British accents and has been strongly commented on by prescriptive writers. A descriptive account treats it as a regular phonological process.",
      "Flapping in North American English applies to /t/ and /d/ in the environment V́ _ V (after a stressed vowel, or a stressed vowel followed by /r/ as in *party*, and before an unstressed vowel). Compare *atom* [ˈæɾəm] with *atomic* [əˈtɑmɪk]: the /t/ is flapped only when the next vowel is unstressed. In some Canadian and American accents, the vowel before the /t/ in *writer* is different from the vowel before /d/ in *rider*, which keeps the pair distinct.",
      "Reduced forms such as *gonna*, *wanna* and *hafta* are lexicalized in many speakers. The *wanna* contraction is blocked in some syntactic environments, for example in *Which team do you want to win?* (here *wanna* is not possible, because *which team* is the subject of *win*). This is a well-known case in syntactic theory."
     ]},
    related:["weak-forms-english","intonation-english"], read:[{book:"eling", where:"The phonology chapter, sections “Phonological rules” and “Types of phonological rules”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"},{t:"Cambridge University Press & Assessment (publisher of the Cambridge Dictionary)", url:"https://www.cambridge.org/"}], checked:"2026-11"},

   {id:"intonation-english", title:"English intonation basics", aka:["intonation","tunes","nucleus","pitch movement"], tags:["phonetics","intonation"],
    summary:"The voice moves up and down over a phrase. A fall usually sounds finished; a rise sounds open. The main movement happens on the nucleus, usually on new information.",
    levels:{
     starter:[
      "**Intonation** is the pitch pattern of a phrase. Speakers split speech into short chunks, and in each chunk the pitch moves most on one syllable, the **nucleus**. It is usually the stressed syllable of the last content word.",
      "The two basic tunes are the **fall** ↘ and the **rise** ↗. A fall sounds finished or certain, and a rise sounds open. So statements and wh-questions usually fall (*Where do you LIVE ↘?*), and yes/no questions usually rise (*Do you LIVE here ↗?*).",
      "In a list, each item except the last rises, and the last falls: *eggs ↗, milk ↗, bread ↗ and rice ↘*.",
      "New information takes the nucleus. Given information, which was just mentioned, does not: *Mei bought a CAMera. The camera was exPENsive.*",
      {key:"Put the nucleus on the new information. Fall when you are finished and rise when you are asking or continuing."}
     ],
     builder:[
      {table:[["Sentence type","Usual tune","Example"],["Statement","Fall","I’m LEAVing ↘."],["Yes/no question","Rise","Are you COMing ↗?"],["Wh-question","Fall","Where are you GOing ↘?"],["List","Rise, rise, fall","TEA ↗, COFfee ↗ or JUICE ↘"],["Tag question","A rise asks; a fall expects agreement","It’s cold, isn’t it ↘?"]]},
      "A third tune, the fall-rise, can show doubt or reservation (*It’s OK ↘↗*). Tunes depend on context, and the same tune can have different effects.",
      "Some speakers use rising tunes on statements (“uptalk”). This is a feature of some varieties of English and not a mistake.",
      "For speakers of syllable-timed or mora-timed languages, two habits matter. Added vowels make words longer (Japanese *sutoraiku* has five morae, but English *strike* has one syllable), and even timing gives each beat equal time. English needs shorter weak syllables so the pitch movement can fall on the stressed one."
     ],
     pro:[
      "The British tradition (Halliday, Crystal, O’Connor and Arnold) describes intonation with tone units, a nucleus and tones such as fall, rise and fall-rise. The American tradition, which includes Pierrehumbert’s autosegmental-metrical model and the ToBI labeling system, describes tunes as sequences of high (H) and low (L) tones attached to accented syllables and phrase edges. The two systems cover similar facts in different ways.",
      "Pitch accents link to prominence, and a nuclear accent is the last one in a phrase. Deaccenting of given information is regular, but not absolute. Contrast and focus can place an accent on any word.",
      "The meaning of tunes is under debate. Some researchers describe a small set of meanings, such as “finality” and “continuation.” Others argue that tunes are made of small parts with their own meanings. All agree that tune and context work together.",
      "Both GA and SSBE use similar default tunes, but varieties differ. Northern Irish English and some other varieties often have rising tunes on statements, and Singapore English and Indian English have their own tune systems. These belong to the World Englishes elective."
     ]},
    related:["stress-timing-and-rhythm","connected-speech-processes"], read:[{book:"eling", where:"The phonetics chapter, section “Tone and intonation”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"}], checked:"2026-11"}
  ],
  terms:[
   {id:"hew-word-stress", term:"Word stress", def:"The syllable of a word that is said with more force: it is longer, usually higher in pitch, and has a clear vowel. Every English word with two or more syllables has one primary stress.", codex:"word-stress-english"},
   {id:"primary-stress", term:"Primary stress", def:"The strongest stress in a word. IPA marks it with ˈ before the syllable, as in /bəˈnænə/.", codex:"word-stress-english"},
   {id:"secondary-stress", term:"Secondary stress", def:"A lighter stress in a long word, marked with ˌ. In /ˌfoʊtəˈgræfɪk/, the first syllable has secondary stress and the third has primary stress.", codex:"word-stress-english"},
   {id:"content-word", term:"Content word", def:"A word that carries the main meaning: a noun, main verb, adjective, adverb, question word or negative. Content words are usually stressed in a sentence.", codex:"stress-timing-and-rhythm"},
   {id:"function-word", term:"Function word", def:"A small word that does grammar work, such as an article, preposition, pronoun, auxiliary verb or conjunction. Function words are usually weak in speech.", codex:"weak-forms-english"},
   {id:"hew-sentence-stress", term:"Sentence stress", def:"The pattern of stressed and unstressed words in a sentence. Speakers stress content words, and the pattern gives English its rhythm.", codex:"stress-timing-and-rhythm"},
   {id:"stress-timing", term:"Stress timing", def:"The tendency of English to have stressed syllables at fairly regular intervals, with weak syllables squeezed between them. Researchers debate how exact this is.", codex:"stress-timing-and-rhythm"},
   {id:"hew-mora", term:"Mora", def:"A small unit of sound length in Japanese. A short syllable such as *bi* is one mora, a long vowel is two, and a syllable-final *n* is one mora of its own. *Biru* has two morae and *bīru* has three.", codex:"stress-timing-and-rhythm"},
   {id:"mora-timing", term:"Mora timing", def:"The tendency of Japanese to give each mora about the same time. It is a description of what listeners hear, and researchers still debate how well it fits measured speech.", codex:"stress-timing-and-rhythm"},
   {id:"contrastive-stress", term:"Contrastive stress", def:"Extra stress on a word to show a contrast, as in *She bought a RED car* (not a blue one).", codex:"stress-timing-and-rhythm"},
   {id:"hew-weak-form", term:"Weak form", def:"The short pronunciation of a function word in normal speech, usually with schwa. The weak form of *can* is /kən/.", codex:"weak-forms-english"},
   {id:"strong-form", term:"Strong form", def:"The full pronunciation of a function word, used at the end of a clause, for emphasis, or when the word is said alone. The strong form of *can* is /kæn/.", codex:"weak-forms-english"},
   {id:"connected-speech", term:"Connected speech", def:"The way sounds join, drop or change when words are said together in a stream. Linking, elision, assimilation and flapping are examples.", codex:"connected-speech-processes"},
   {id:"linking", term:"Linking", def:"A final consonant moving across to join the vowel at the start of the next word, so *pick it up* sounds like pi-ki-tup. SSBE also has a linking /r/ in *far away*.", codex:"connected-speech-processes"},
   {id:"elision", term:"Elision", def:"The loss of a sound in speech, such as the /t/ in *next day* /nɛks deɪ/ or the vowel in *different* /ˈdɪfrənt/.", codex:"connected-speech-processes"},
   {id:"hew-assimilation", term:"Assimilation", def:"A change in a sound so that it is more like a neighboring sound, as when *ten pounds* is said /tɛm paʊndz/.", codex:"connected-speech-processes"},
   {id:"yod-coalescence", term:"Yod coalescence", def:"The joining of /t/ or /d/ with the following /j/ into /tʃ/ or /dʒ/, as in *did you* /ˈdɪdʒu/ and *meet you* /ˈmitʃu/.", codex:"connected-speech-processes"},
   {id:"flapping", term:"Flapping", def:"In General American, the pronunciation of /t/ or /d/ after a vowel (or /r/) and before a weak vowel as a quick tongue tap [ɾ], as in *water*, *city* and *party*.", codex:"connected-speech-processes"},
   {id:"hew-intonation", term:"Intonation", def:"The pattern of rises and falls in pitch over a phrase or a sentence. A fall usually sounds finished, and a rise usually sounds open.", codex:"intonation-english"},
   {id:"nucleus", term:"Nucleus (of a phrase)", def:"The syllable in a phrase where the main pitch movement starts. It is usually the stressed syllable of the last content word, or of the word with new information.", codex:"intonation-english"}
  ],
  bank:[
   /* ---- Lesson 1: word stress ---- */
   Q("e5u3-q01","e5u3-l1",1,"What is word stress?",2,[
     ["A short pause between two words in a phrase","Stress belongs to a syllable inside a word. A pause comes between words."],
     ["An accent mark written in the spelling of a word","English spelling doesn’t show stress. You can find it as a mark in the dictionary."],
     ["The syllable said with more force, length and a clear vowel","A stressed syllable is longer than the others and usually higher, and it has a clear vowel."],
     ["A sound that is added to the end of a word","Stress doesn’t add a sound. It changes how you say a syllable."]]),
   Q("e5u3-q02","e5u3-l1",1,"In IPA, which mark shows the **main stress**?",0,[
     ["ˈ placed before the stressed syllable","In /bəˈnænə/, for example, the mark comes before the stressed syllable *næ*."],
     ["ː placed after a vowel","The mark ː shows a long vowel, such as /iː/."],
     ["ˌ placed before the first syllable of every word","The low mark ˌ shows secondary stress, and only some words have it."],
     ["Capital letters","IPA doesn’t use capital letters for stress. You only see them in this course’s teaching examples."]]),
   Q("e5u3-q03","e5u3-l1",1,"Which word pair is spelled the same but has **noun stress first, verb stress second**?",3,[
     ["table and chair","*Table* and *chair* are two different words, not one word used as a noun and a verb."],
     ["happy and happily","The stress stays on *hap-* in both words, and they aren’t spelled the same."],
     ["answer and visit","*Answer* and *visit* are exceptions. The stress is on the first syllable in both the noun and the verb."],
     ["record and record","In GA, the noun is /ˈrɛkɚd/ and the verb is /rɪˈkɔrd/."]]),
   Q("e5u3-q04","e5u3-l1",2,"Which pronunciation of *photography* has the correct stress?",1,[
     ["/ˈfoʊtəˌgræfi/","Here the stress is on the first syllable, as in *photograph*. The ending *-graphy* moves it."],
     ["/fəˈtɑgrəfi/","The stress is on the second syllable, *-tog-*, and the first vowel becomes weak."],
     ["/ˌfoʊtəˈgræfi/","English speakers don’t normally say the word like this. The stress comes before *-graphy*, on *tog*."],
     ["/foʊtəgrəˈfi/","The last syllable of *photography* can’t have the main stress."]]),
   Q("e5u3-q05","e5u3-l1",2,"Which of these is a **compound** noun, with the main stress on the first part?",0,[
     ["a bus stop near the school","*Bus stop* is made of two nouns that name one thing together, so the stress is on *bus*."],
     ["a green house on the corner","*Green house* is an adjective plus a noun here, so the main stress is on *house*."],
     ["a very big house","*Big* is an adjective that describes the noun *house*, so the main stress is on *house*."],
     ["a big green house","*Big* and *green* are adjectives that describe the noun *house*, so the main stress is on *house*."]]),
   Q("e5u3-q06","e5u3-l1",2,"Where does the main stress fall in *information* (/ˌɪnfɚˈmeɪʃən/ in GA)?",2,[
     ["On *in-*, the first syllable","The first syllable only has secondary stress, which is lighter."],
     ["On *-tion*, the last syllable of the word","The ending *-tion* is never stressed."],
     ["On *ma*, the syllable before *-tion*","The ending *-ion* pulls the stress to the syllable before it."],
     ["On *for*, the second syllable","The second syllable is weak here. Its vowel sounds like a schwa."]]),
   Q("e5u3-q07","e5u3-l1",3,"Hana hears a classmate say *photographer* as /ˈfoʊtəˌgræfɚ/, with the stress on *pho*. The classmate is surprised that people look puzzled. What is the likely reason?",1,[
     ["The classmate said the wrong consonants.","The classmate’s consonants are fine, so they aren’t what puzzles people."],
     ["The stress is on the wrong syllable; it should be /fəˈtɑgrəfɚ/.","*Photographer* has its stress on *tog*, just like *photography*. When the stress is wrong, even a familiar word can be hard to recognize."],
     ["English speakers rarely use the word *photographer*.","*Photographer* is a common word, so people do know it."],
     ["The classmate spoke too slowly for a natural rhythm.","Speaking slowly doesn’t cause this problem. People are puzzled because of where the stress is."]]),
   Q("e5u3-q08","e5u3-l1",2,"Which ending usually puts the stress on **the ending itself**?",3,[
     ["-ing, as in *reading*","*-ing* is an everyday ending, and it doesn’t move the stress."],
     ["-ness, as in *happiness*","*-ness* leaves the stress where it was, as in *ˈhappiness*."],
     ["-ity, as in *ability*","*-ity* pulls the stress to the syllable before it."],
     ["-ee, as in *trainee*","The stress goes on *-ee* itself. The endings *-eer* and *-ese* work the same way."]]),
   Q("e5u3-q09","e5u3-l1",3,"A learner says: “I learn the spelling of each word, and then I put the stress where it feels right.” What is the best advice?",0,[
     ["Learn the stress of each new word from the dictionary or audio.","You can’t see the stress in the spelling, so learn it together with the word."],
     ["Stress the first syllable, as in most two-syllable nouns.","First-syllable stress works for many nouns, but not for verbs or for words with endings such as *-ic*."],
     ["Stress the last syllable, where the ending is.","Most English words don’t have their main stress on the last syllable."],
     ["Do not worry: listeners will understand any stress.","Listeners use stress to recognize words, and a different stress can change the meaning."]]),

   /* ---- Lesson 2: sentence stress and rhythm ---- */
   Q("e5u3-q10","e5u3-l2",1,"Which kind of word is usually **stressed** in a normal English sentence?",1,[
     ["Articles such as *a* and *the*","Articles are function words, so they’re usually weak."],
     ["Nouns and main verbs","Nouns and main verbs are content words, and they carry the main meaning of a sentence."],
     ["Prepositions such as *to* and *of*","Prepositions are function words and are normally weak."],
     ["Pronouns such as *she* and *them*","Pronouns are function words. They’re weak unless you want to contrast them with something."]]),
   Q("e5u3-q11","e5u3-l2",2,"Which words are stressed in “The train leaves at seven” in a neutral reading?",2,[
     ["The, at","*The* and *at* are function words, so they’re weak."],
     ["Every word equally","English speakers don’t give every word the same stress."],
     ["train, leaves, seven","*Train* is a noun, *leaves* is a main verb and *seven* is a number. These words carry the meaning."],
     ["only train and seven","*Leaves* is a main verb, so it’s stressed too."]]),
   Q("e5u3-q12","e5u3-l2",1,"What does “stress-timed” mean when people describe English?",0,[
     ["The stressed syllables tend to come at fairly regular intervals","The weak syllables are squeezed in between the beats, so the beats stay fairly regular."],
     ["Every syllable has exactly the same length","Equal syllables are closer to the idea of syllable timing or mora timing."],
     ["English has no weak syllables","English has many weak syllables, and they’re the reason for its stress timing."],
     ["English is spoken faster than most other languages, with fewer pauses","Stress timing describes rhythm. It says nothing about how fast people speak."]]),
   Q("e5u3-q13","e5u3-l2",2,"The sentences “CATS CHASE MICE” and “The CATS have CHASED the MICE” are said at a natural speed. Which statement is most likely true?",3,[
     ["The second takes about twice as long, because it has twice as many words and syllables.","The time depends mostly on the stressed beats, and both sentences have three."],
     ["The second takes about three times as long.","Three times as long is far too much, because the extra small words are squeezed in."],
     ["They take exactly the same time.","Stress timing is only a tendency, so the longer sentence usually does take a little longer."],
     ["The second is longer, but less than twice as long: both have three stressed beats.","The extra small words are squeezed into the gaps between the beats. This is a tendency, not an exact law."]]),
   Q("e5u3-q14","e5u3-l2",3,"Ren gives every English syllable the same length, as he would in Japanese. A listener finds it hard to follow. What is the best explanation?",1,[
     ["He is speaking too quietly for the listener to hear.","Ren’s volume isn’t the main problem."],
     ["Listeners expect stressed syllables to stand out and weak ones to be short.","Rhythm helps listeners to find the important words. When every syllable has the same length, nothing stands out."],
     ["His vowels are too short, so he should make every syllable longer.","If Ren made every syllable longer, he’d be even harder to follow. His weak syllables need to be shorter."],
     ["Ren pronounces every single sound in the words wrongly.","Ren may be making all the sounds correctly. The problem is his timing."]]),
   Q("e5u3-q15","e5u3-l2",2,"“She bought a RED car.” What does the stress on *red* suggest?",2,[
     ["That she did not buy it herself","To suggest that, the speaker would stress *she* or *bought*."],
     ["That she rented it instead","To suggest that, the speaker would stress *bought*, as a contrast with *rented*."],
     ["That it is red and not another color","The speaker stresses the word that contrasts with what the listener may expect. Here that word is the color."],
     ["That the car was new and expensive","The sentence doesn’t say anything about the price or age of the car. The stress points to its color."]]),
   Q("e5u3-q16","e5u3-l2",2,"In English, what tends to happen when more weak syllables come between two stressed ones?",0,[
     ["The weak syllables are squeezed, so the beats stay fairly regular.","English is called stress-timed because of this idea: the beats stay fairly regular and the weak syllables fit in between."],
     ["The sentence gets much longer, because each syllable keeps its own time.","If each syllable kept its own time, that would be closer to syllable timing. English squeezes its weak syllables."],
     ["The speaker adds a pause before each stressed word.","English speakers don’t add pauses for this. They shorten the weak syllables instead."],
     ["The stressed words lose their stress to save time.","The stressed words keep their stress, and the weak syllables get shorter."]]),
   Q("e5u3-q17","e5u3-l2",3,"Lucía says: “I can read English fast, but my own speech sounds slow and heavy.” According to this lesson, what could help?",3,[
     ["Speaking louder, so each word is clear","Lucía would be louder, but her rhythm would stay the same."],
     ["Pausing briefly between every word","Pauses between all the words would make Lucía’s rhythm even less natural."],
     ["Speaking at double speed to sound fluent and natural","Speaking faster won’t fix Lucía’s rhythm. She needs short weak syllables."],
     ["Putting only the content words on a steady beat","If Lucía squeezes the function words in between the beats, her speech will sound lighter. She doesn’t even have to speak faster."]]),
   Q("e5u3-q18","e5u3-l2",2,"Which test helps you decide where the main stress of a sentence goes?",1,[
     ["Find the longest word in the sentence.","A long word doesn’t get the main stress just because it’s long."],
     ["Ask what question the sentence answers.","The answer to the question is the new information, and the listener needs to hear it most clearly."],
     ["Stress the first word, which starts the idea.","The first word doesn’t get the main stress automatically. It depends on the content and the context."],
     ["Stress every noun with equal force.","Nouns are content words, so they’re stressed, but the strongest stress goes to the new information."]]),

   /* ---- Lesson 3: weak forms ---- */
   Q("e5u3-q19","e5u3-l3",1,"What is a weak form?",2,[
     ["A small mistake in grammar or spelling","Weak forms are part of standard pronunciation, so they aren’t mistakes."],
     ["A word said very quietly, almost silently","A weak form is short and has a weak vowel. How loudly you say it isn’t the main point."],
     ["The short way a function word is said, often with schwa","For example, *can* becomes /kən/ and *of* becomes /əv/."],
     ["A spelling that only appears in text messages, like *u* for *you*","*U* for *you* is an informal spelling. A weak form is a way of pronouncing a word."]]),
   Q("e5u3-q20","e5u3-l3",1,"What is the most common weak vowel in English?",0,[
     ["/ə/ (as in *about*)","This vowel is called schwa, and most weak forms have it."],
     ["/i/ (as in *see*)","You’ll find /i/ in some weak syllables, such as the end of *happy*, but schwa is more common."],
     ["/æ/ (as in *cat*)","/æ/ is a full vowel. You hear it in the strong forms of words such as *can* and *and*."],
     ["/u/ (as in *too*)","/u/ is a full vowel. You hear it in the strong form of *to*."]]),
   Q("e5u3-q21","e5u3-l3",2,"How is *and* usually said in *bread and butter* in GA?",1,[
     ["/ænd/, with a full vowel","/ænd/ is the strong form. We use it for emphasis or when the word is alone."],
     ["/ən/ or /n/","The vowel of *and* is weak here, and speakers often drop the /d/."],
     ["/ɑnd/","GA speakers don’t say *and* with this vowel."],
     ["/ænt/","/ænt/ ends in /t/ and has a full vowel. *And* isn’t said that way."]]),
   Q("e5u3-q22","e5u3-l3",2,"Which sentence uses the **strong** form of *from*?",3,[
     ["I got a letter from home.","*Home* comes after *from*, so *from* is weak: /frəm/."],
     ["She walked from the station.","The noun phrase *the station* comes after *from*, so *from* is weak."],
     ["Tea comes from Asia.","*Asia* comes after *from*, so *from* is weak."],
     ["Where are you from?","*From* is the last word of the question, so it keeps its full vowel."]]),
   Q("e5u3-q23","e5u3-l3",3,"Amara hears /aɪ kən ˈkʌm/ in a recording and writes: “I can’t come.” What went wrong?",2,[
     ["The speaker said *can’t*, but the final /t/ was too quiet for her to hear.","*Can’t* keeps a full, stressed vowel even when the /t/ is quiet. Amara heard the weak vowel /ə/, so the word is *can*."],
     ["The speaker said it incorrectly, so anyone would mishear it.","The speaker didn’t make a mistake. This is a normal weak form."],
     ["She missed the weak vowel: /kən/ is *can*; *can’t* has a full vowel.","In everyday speech, *can’t* has a clear full vowel, and positive *can* is weak. Amara can listen for that difference."],
     ["The two words always sound the same in fast speech.","The two words sound different even in fast speech: *can* is /kən/ and *can’t* is /ˈkænt/."]]),
   Q("e5u3-q24","e5u3-l3",2,"Why is *can’t* **not** weak?",1,[
     ["Because *can’t* is a noun, not a verb","*Can’t* is a negative auxiliary verb, not a noun."],
     ["Because it carries the negative, so it is stressed","*Can’t* does more than a normal grammar word. It makes the whole sentence negative, so listeners need to hear it."],
     ["Because it is spelled with an apostrophe","The apostrophe is only part of the spelling. It doesn’t cause the stress."],
     ["Because it is always at the end of a sentence","*Can’t* can appear anywhere in a sentence, not just at the end."]]),
   Q("e5u3-q25","e5u3-l3",2,"Which is the SSBE weak form of *for*?",0,[
     ["/fə/","SSBE speakers don’t say the /r/ unless a vowel follows. In GA, the weak form is /fɚ/."],
     ["/fɚ/","/fɚ/ is the GA weak form. It has an r-colored vowel."],
     ["/fɔː/","/fɔː/ is the SSBE strong form."],
     ["/fɔr/","/fɔr/ is the GA strong form."]]),
   Q("e5u3-q26","e5u3-l3",3,"A tutor says: “Always say every word in its strong form, so your English is clear.” Which reply is best?",3,[
     ["The tutor is right, because weak forms are slang and sound careless.","Weak forms are part of standard speech. They aren’t slang."],
     ["The tutor is wrong. Strong forms are always incorrect in normal, everyday speech.","Strong forms are correct when you need them. The problem starts when every word has one."],
     ["Weak forms should only be shown in writing, as in *gonna*.","Weak forms are something you say and hear, so this reply mixes up speech and writing."],
     ["Strong forms suit careful speech, but using only them makes rhythm stiff.","You need both kinds of forms. A good balance helps you with speaking and with listening."]]),
   Q("e5u3-q27","e5u3-l3",3,"A learner wants to improve listening to weak forms. Which plan fits the lesson best?",2,[
     ["Listen to slow, careful speech only, so every word is clear.","Slow, careful speech uses strong forms, so it doesn’t train your ear for real speech."],
     ["Read the spelling of the small words many times.","The spelling of a word doesn’t show you its weak form."],
     ["Find the weak forms in a short clip’s transcript, then listen again.","When you see where the weak forms are and then hear them again, you train your ear to notice them."],
     ["Try to speak faster, so your ear gets used to speed.","Speaking faster doesn’t train you to listen."]]),

   /* ---- Lesson 4: connected speech ---- */
   Q("e5u3-q28","e5u3-l4",1,"What is **linking**?",0,[
     ["A final consonant joins the next word’s first vowel","*Pick it up*, for example, is said pi-ki-tup."],
     ["A sound is dropped between other consonants","Dropping a sound is called elision."],
     ["A sound changes to be like its neighbor","When a sound becomes more like its neighbor, we call it assimilation."],
     ["A /t/ is said as a quick tap before a weak vowel","This quick tap is called flapping."]]),
   Q("e5u3-q29","e5u3-l4",1,"Which is an example of **elision**?",1,[
     ["*Ten pounds* said as /tɛm paʊndz/","The /n/ changes to /m/ here, so this is assimilation."],
     ["*Next day* said as /nɛks deɪ/","The /t/ at the end of *next* is dropped."],
     ["*Turn it off* said as tur-ni-toff","The final consonants join the vowels that follow them, so this is linking."],
     ["*Water* said as [ˈwɔɾɚ]","The /t/ becomes a quick tap here, so this is flapping."]]),
   Q("e5u3-q30","e5u3-l4",2,"When does General American flap a /t/?",2,[
     ["At the start of a word, as in *time*","At the start of a word, Americans say a clear /t/, as in *tea*."],
     ["Only at the end of a sentence, before a pause","Flapping depends on the sounds around the /t/. The end of the sentence doesn’t matter."],
     ["After a vowel and before a weak vowel, as in *water*","Between these vowels, the /t/ becomes a quick tap. It also happens after /r/, as in *party*."],
     ["Before any stressed vowel, as in *attack*","Before a stressed vowel, the /t/ stays clear."]]),
   Q("e5u3-q31","e5u3-l4",2,"*Did you* is often said /ˈdɪdʒu/. What is this process called?",3,[
     ["Linking, which joins words","Linking joins a consonant to a vowel, but the sounds themselves don’t change."],
     ["Flapping, which makes a tap","Flapping turns a /t/ or /d/ between vowels into a quick tap, and there’s no tap in /ˈdɪdʒu/."],
     ["Elision, which drops a sound from a word","The speaker doesn’t just drop a sound here. Two sounds join and become a new one."],
     ["Yod coalescence, a kind of assimilation","The /d/ of *did* and the /j/ of *you* join and become /dʒ/."]]),
   Q("e5u3-q32","e5u3-l4",2,"Which statement about *gonna* is correct?",1,[
     ["It can replace *going to* in every sentence.","*Gonna* can’t replace *going to* when *to* is a preposition, as in *I’m going to the market*."],
     ["It can replace *going to* when a verb follows.","For example, you can say *I’m gonna call you*, because the verb *call* follows."],
     ["It is an error that educated speakers never use.","Educated speakers use *gonna* too when their speech is relaxed."],
     ["It is the correct spelling for formal essays.","Formal essays need the full form, *going to*."]]),
   Q("e5u3-q33","e5u3-l4",3,"Tomás writes in an essay: “Many people are gonna move to the city.” His tutor asks him to change it. What is the best explanation for the tutor?",0,[
     ["It is fine in speech, but an essay needs *going to* or *will*.","*Gonna* isn’t wrong in general, but it doesn’t fit the register of an essay."],
     ["*Gonna* is not a real word, so it is always wrong.","*Gonna* is a recorded informal form, and many people use it."],
     ["*Gonna* is slower to say than *going to*.","*Gonna* is faster to say. The tutor’s point is about register."],
     ["*Gonna* is only used by children and teenagers.","Adults say *gonna* all the time."]]),
   Q("e5u3-q34","e5u3-l4",2,"In fast speech, how does *ten boys* often sound?",3,[
     ["/tɛn pɔɪz/","The /b/ is still voiced in fast speech. The sound that changes is the /n/."],
     ["/tɛŋ bɔɪz/","/n/ becomes /ŋ/ before /k/ or /ɡ/, as in *in case*. Before a lip sound, it becomes /m/."],
     ["/tɛ bɔɪz/","Speakers don’t drop the /n/. They say it in a different place in the mouth."],
     ["/tɛm bɔɪz/","You make /b/ with your lips, and the /n/ moves to the same place, so it becomes /m/. We call this assimilation."]]),
   Q("e5u3-q35","e5u3-l4",3,"A listener hears “Whaddaya want?” and does not understand. Which advice is best?",2,[
     ["Ask the speaker to say it again in a more correct and careful way.","“Whaddaya want?” is a normal fast form, so the speaker isn’t saying anything incorrect."],
     ["Skip the sentence and move on to the next one.","If the listener skips the sentence, they’ll have the same trouble next time. It’s better to learn how to decode it."],
     ["Learn the full form, *What do you want?*, and practice hearing it.","Once you know this pattern, your ear can learn to expect it."],
     ["Decide that the speaker has a bad accent.","“Whaddaya” is a common form, and it has nothing to do with a bad accent."]]),
   Q("e5u3-q36","e5u3-l4",3,"Two Americans say *latter* and *ladder*, and they sound the same. What explains this?",1,[
     ["Linking","Linking joins one word to the next. It doesn’t change the sounds inside a word."],
     ["Flapping","Before a weak vowel, GA turns both /t/ and /d/ into the same quick tap, so the two words can sound the same."],
     ["Elision","Elision means that a sound is dropped, and both words keep all their sounds here."],
     ["Stress timing","Stress timing is about rhythm, and rhythm doesn’t make these two words sound the same."]]),

   /* ---- Lesson 5: intonation ---- */
   Q("e5u3-q37","e5u3-l5",1,"What is intonation?",0,[
     ["The pattern of rises and falls in pitch over a phrase","Intonation works together with stress, but they’re two different things."],
     ["The strength of one syllable compared with the others in a word","When one syllable is stronger than the others in a word, we call it word stress."],
     ["The length of Japanese vowels","The length of Japanese vowels is a matter of vowel length, or morae."],
     ["The spelling of a question","Intonation is something you hear in speech. Spelling doesn’t show it."]]),
   Q("e5u3-q38","e5u3-l5",1,"What tune does a **yes/no question** usually have?",1,[
     ["A fall","A fall is more common in statements and wh-questions."],
     ["A rise","For example, your voice goes up at the end of *Are you coming ↗?*"],
     ["A flat tune","In English, the pitch moves on the nucleus, so a question isn’t usually flat."],
     ["A rise on every word","The voice doesn’t rise on every word. The main rise is on the nucleus and at the end."]]),
   Q("e5u3-q39","e5u3-l5",2,"What is the nucleus?",2,[
     ["The first stressed word of a sentence","The nucleus can be anywhere in the sentence. Its place depends on the new information."],
     ["The longest word in the phrase","The length of a word doesn’t decide where the nucleus is."],
     ["The syllable where the main pitch movement starts","In *I’m going to the STORE*, for example, the nucleus is *STORE*."],
     ["A weak syllable at the end of a phrase or sentence","The nucleus is always a stressed syllable, so it can’t be a weak one."]]),
   Q("e5u3-q40","e5u3-l5",2,"Which tune fits the list “eggs, milk, bread and rice” best?",3,[
     ["Every item falls, including the last.","If every item falls, each one sounds like a separate, finished statement."],
     ["Every item rises, including the last.","If the last item rises too, it sounds as if the list isn’t finished."],
     ["All items are flat, with no movement.","English speakers move their pitch when they say a list."],
     ["Each item rises, except the last, which falls.","The rises tell the listener that there’s more to come, and the fall on *rice* says that the list is finished."]]),
   Q("e5u3-q41","e5u3-l5",2,"“Tomás found a jacket. The jacket was too small.” Why is *jacket* not stressed strongly in the second sentence?",1,[
     ["Because it is a function word","*Jacket* is a noun, so it’s a content word."],
     ["Because it is given information that was just mentioned","*Jacket* isn’t new anymore, so the nucleus moves to the new information, *small*."],
     ["Because the speaker forgot it","The speaker didn’t forget the word. This is a regular pattern in speech."],
     ["Because it is the subject of the sentence, and subjects are weak","Subjects can be stressed. *Jacket* is weak here because it was just mentioned."]]),
   Q("e5u3-q42","e5u3-l5",3,"Mei says to Tomás: “You live in Lima, don’t you?” with a falling tune on *don’t you*. What does it most likely mean?",2,[
     ["Mei has no idea where Tomás lives.","The falling tag shows that Mei is fairly sure."],
     ["Mei is asking a wh-question about his city.","*Don’t you* is a tag question, not a wh-question."],
     ["Mei thinks he lives in Lima and expects agreement.","With a falling tag, Mei expects Tomás to agree. A rising tag would ask a real question."],
     ["Mei is angry that Tomás lives in Lima.","A falling tune doesn’t show anger by itself."]]),
   Q("e5u3-q43","e5u3-l5",2,"Why may a learner add vowels to *strike*, as in *su-to-ra-i-ku*?",3,[
     ["Because *strike* has more letters than sounds.","The number of letters isn’t the problem. The learner has trouble with the way the sounds combine."],
     ["Because the learner cannot say /s/, /t/ or /r/ alone.","Most learners can say each of these consonants alone. It’s hard to say all three together."],
     ["Because *strike* is a loanword that keeps its foreign vowels in speech.","*Strike* is an English word, so it has no foreign vowels to keep."],
     ["Their first language may not allow three consonants together.","A vowel between the consonants makes each one easier to say, but it also adds syllables to the word."]]),
   Q("e5u3-q44","e5u3-l5",3,"A learner’s English sounds flat even though all the sounds are right. Which three changes are most likely to help, according to this lesson?",0,[
     ["Fewer added vowels, shorter weak syllables, a pitch move on the nucleus","In this lesson, English sounds flat for three reasons: added vowels, even timing, and pitch in the wrong place. Each of these changes helps with one of them."],
     ["Speaking more loudly, speaking faster, and using more rising tunes","If the learner speaks louder and faster, the timing and the tune will still be wrong."],
     ["Equal length for every syllable, and clear full vowels in all small words","Equal length for every syllable is the even timing that makes English sound flat. Weak syllables should be short, often with a schwa."],
     ["Stress on every word, and a pitch move at the end of each word","If every word is stressed, no word stands out. In English, the pitch moves on one nucleus per chunk."]]),
   Q("e5u3-q45","e5u3-l5",3,"A friend says that statements with a rising tune, “uptalk,” are always a mistake. What is the best reply?",2,[
     ["She is right. English statements only fall.","In many varieties of English, people use rising tunes on statements."],
     ["She is right, but only in formal writing and speeches.","Tunes belong to speech, so they don’t apply to formal writing."],
     ["It is common in some varieties, so it is a difference, not a mistake.","The default tunes are a useful guide, but real speech varies."],
     ["It happens only in learner English, not among native speakers.","Many native speakers use uptalk too."]])
  ]
});
})();
