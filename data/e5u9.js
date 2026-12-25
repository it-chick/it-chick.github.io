(function(){
/* How English Works · Unit 9 (e5u9) · Nouns, articles and determiners */
/* Helpers that only save typing: Q builds a bank question (correct option at index k), M builds an mcq exercise. */
function Q(id, lesson, level, q, k, opts){ return {id:id, lesson:lesson, level:level, q:q, options:opts.map(function(o, i){ var r = {t:o[0], why:o[1]}; if (i === k) r.ok = true; return r; })}; }
function M(id, q, k, opts, extra){ var e = {id:id, type:"mcq", q:q, options:opts.map(function(o, i){ var r = {t:o[0], why:o[1]}; if (i === k) r.ok = true; return r; })}; if (extra) for (var p in extra) e[p] = extra[p]; return e; }
ICA.addUnit({
  id:"e5u9", track:"e5", n:9, title:"Nouns, articles and determiners", icon:"🔤",
  blurb:"The small words in front of nouns are the biggest headache for many learners, and Japanese has nothing like them. This unit explains why. You learn which nouns can be counted, how a, an and the work, when English uses no article, how quantifiers such as few, a few, some and any behave, and how to explain all of this kindly and clearly.",
  goals:[
    "Use grammar tests, not meaning, to decide whether a noun is count or noncount, and handle nouns that are both (a coffee / coffee, an experience / experience)",
    "Choose a, an or the by asking whether the listener can identify the noun, and choose a or an by sound",
    "Use zero article for general statements, and compare Cats are…, The cat is… and A cat is…, and institutions such as in the hospital and in hospital",
    "Use quantifiers and determiners accurately: few and a few, little and a little, some and any, each and every, all and both",
    "Explain articles to learners whose first language has none (such as Japanese) with short, kind explanations that work, and fix common errors such as I like dog"
  ],
  read:[
    {book:"eling", where:"The Semantics chapter, sections “Countability” and “Negative polarity items”; the Syntax chapter, sections “Structure within the sentence: Phrases, heads, and selection” and “Functional categories”", note:"Cited by topic. The book is written for linguistics students, so use this unit’s explanations first and read the sections afterward."}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"e5u9-l1", title:"Count and noncount nouns", minutes:55,
   hook:{q:"Which sentence is correct in standard English?", options:["She gave me a good advice.","She gave me good advice.","She gave me good advices.","She gave me a good advices."], answer:1, reveal:"**She gave me good advice.** *Advice* is a noncount noun: no *a*, no plural. Many learners expect it to be countable, because *a suggestion* and *two suggestions* are fine. This lesson shows how English decides, and why the decision is about grammar, not about the world."},
   goals:[
     "Test a noun with *a/an*, plural *-s* and *many* or *much* to find out if it is count or noncount",
     "Explain why countability is a grammar fact and not a fact about things (*furniture, luggage, information*)",
     "Use nouns that are both, and say how the meaning changes (*coffee / a coffee*, *experience / an experience*)",
     "Use unit nouns (*a piece of advice*) and know some US and UK differences"
   ],
   learn:[
    {h:"The counting test", body:[
      {lead:"English makes you decide, for every noun, whether it is one of a kind that can be counted. The decision changes the words around it."},
      "A [[hew-count-noun|count noun]] can be one or many. It has a singular and a plural: *a chair, two chairs*. A [[hew-mass-noun|mass noun]] has no plural and is not counted one by one: *furniture, rice, advice*. Teachers usually say **countable** and **uncountable**. Linguists say **count** and **noncount** (or mass). The words are different, but the idea is the same. This course uses *count* and *noncount*.",
      "You do not need to guess from meaning. Use three tests.",
      {table:[["Test","Count noun (chair)","Noncount noun (furniture)"],["Can it follow *a/an*?","*a chair*","✗ *a furniture*"],["Can it take plural *-s*?","*chairs*","✗ *furnitures*"],["Which quantifier?","*many chairs, a few chairs*","*much furniture, a little furniture*"],["Number words","*three chairs*","✗ *three furnitures*"]]},
      "A singular count noun also needs a determiner. You cannot say ✗ *I bought chair*. You say *I bought a chair*, *the chair* or *my chair*. A plural count noun and a noncount noun can stand alone when the meaning is general: *I bought chairs. I bought furniture.* Lesson 3 explains this.",
      {key:"Countability is a property of the word in English grammar. Test the word; do not ask whether the thing can be counted."}
    ]},
    {h:"Why meaning does not decide", body:[
      "People often explain it like this: “Uncountable nouns are things you cannot count.” That fails quickly. You can count *furniture*: one chair, one table, one bed. You can count grains of *rice*. You can count *pieces of advice*. Yet English treats these words as noncount.",
      "Look at pairs where the world is the same and the grammar is different.",
      {table:[["Noncount","Count (same area of meaning)"],["*furniture*","*chairs, tables, desks*"],["*luggage* (also *baggage*)","*suitcases, bags*"],["*information*","*facts, details*"],["*advice*","*suggestions, tips*"],["*homework*","*assignments, exercises*"],["*equipment*","*tools, machines*"]]},
      "The left-hand words are collective or abstract. English looks at a whole group, or at an idea, as one mass. The right-hand words name the single items. Other languages make other choices. French *information* has a plural (*les informations*), and a French speaker may carry that habit into English. This is not a logic error. It is a different grammar.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e5u9a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">Same things, two grammars</text><rect class="d-sage" x="14" y="34" width="312" height="58" rx="8" stroke-width="2"/><text x="170" y="56" text-anchor="middle">a chair · two chairs · many chairs</text><text class="s" x="170" y="78" text-anchor="middle">count: single items you can number</text><path class="d-ink" d="M170 96V122" stroke-width="2" marker-end="url(#e5u9a)"/><text class="s" x="190" y="114">group them as one idea</text><rect class="d-lup" x="14" y="128" width="312" height="58" rx="8" stroke-width="2"/><text x="170" y="150" text-anchor="middle">furniture · much furniture</text><text class="s" x="170" y="172" text-anchor="middle">noncount: no a, no plural</text><path class="d-ink" d="M170 190V214" stroke-width="2" marker-end="url(#e5u9a)"/><text class="s" x="190" y="208">count it with a unit noun</text><rect class="d-gold" x="14" y="220" width="312" height="58" rx="8" stroke-width="2"/><text x="170" y="242" text-anchor="middle">a piece of furniture</text><text class="s" x="170" y="264" text-anchor="middle">two pieces of furniture</text></svg>', alt:"Three boxes joined by arrows. The first shows count nouns: a chair, two chairs, many chairs. An arrow labeled group them as one idea leads to the second box: furniture, much furniture, which is noncount with no a and no plural. A second arrow labeled count it with a unit noun leads to the third box: a piece of furniture, two pieces of furniture.", cap:"English can group single items into a noncount idea, and then count the idea again with a unit noun."},
      "When you need a number, use a **unit noun**: *a piece of advice, two pieces of furniture, an item of clothing, a loaf of bread, a glass of water, a bit of news*. The unit noun is count, and the noncount noun follows *of*.",
      {tip:"*Piece* is the safest unit noun for abstract and collective nouns: *a piece of information, a piece of advice, a piece of luggage*. Learn the whole chunk."},
      "Some nouns look plural but are noncount: *news* (*The news is good*), *physics, mathematics*. Others have only a plural form: *clothes, scissors, jeans, thanks*. *Clothes* is plural (*These clothes are new*), but *clothing* is noncount (*warm clothing*)."
    ]},
    {h:"Nouns that are both", body:[
      "Many nouns are noncount in one sense and count in another. This is normal, and it explains why a dictionary label such as [C] (count) or [U] (uncount) belongs to a **sense**, not to a whole word.",
      {table:[["Noun","Noncount sense","Count sense"],["*coffee*","*I like coffee.* (the drink)","*Two coffees, please.* (cups of coffee)"],["*experience*","*She has ten years of experience.* (skill)","*It was an amazing experience.* (an event)"],["*time*","*I have no time.*","*We had a good time. Three times.*"],["*work*","*I have a lot of work.*","*a work of art; the works of Shakespeare*"],["*paper*","*a sheet of paper* (material)","*a paper* (an essay, a newspaper)"],["*chicken*","*We ate chicken.* (meat)","*Two chickens ran away.* (animals)"],["*glass*","*The window is made of glass.*","*a glass of water; two glasses*"],["*hair*","*She has long hair.*","*There is a hair in my soup.* (one strand)"]]},
      "There are patterns. A drink or food noun can become count when it means **a serving** (*a coffee, two teas*) or **a kind** (*three cheeses from France*). A material noun can become count when it means **an object made of it** (*a glass, an iron, a paper*). An abstract noun can become count when it means **one event or example** (*an experience, a difficulty, a success*).",
      {ex:"I have a lot of experience in teaching.   (noncount: skill gained over time)\nTeaching in a village was an experience I will never forget.   (count: one event)\n\nMay I have a coffee?   (one cup: count)\nMay I have some coffee?   (an amount of the drink: noncount)\nCoffee is grown in many countries.   (the substance)", label:"Example"},
      "When you meet a new noun, look in a learner dictionary. It shows [C] or [U] for each sense, with examples. The Cambridge Dictionary uses these labels. The Oxford Learner’s Dictionaries write *countable* and *uncountable*."
    ]},
    {h:"US and UK differences, and small traps", body:[
      "Most countability is the same in American and British English. A few words differ.",
      {list:[
        "**accommodation.** In British English it is noncount: *Accommodation is expensive in London.* In American English the plural *accommodations* is common (*hotel accommodations*), and people often say *housing* or *a place to stay*.",
        "**luggage and baggage.** Both are noncount in both varieties. American English uses *luggage* and *baggage* for travel; British English mostly says *luggage* for what you carry and keeps *baggage* for the airline or for a figurative meaning (*emotional baggage*).",
        "**mail and post.** American English uses *mail* (noncount). British English uses *post* and *mail* for the same idea.",
        "**jewelry (US) and jewellery (UK); trash (US) and rubbish (UK).** Both pairs are noncount."
      ]},
      "Two more traps. First, *less* and *fewer*. Traditional guidance says *fewer* goes with count nouns (*fewer mistakes*) and *less* with noncount nouns (*less time*). Many people say *less mistakes* in speech, and a supermarket sign may say *10 items or less*. Careful writing usually keeps the traditional pattern. Second, a noncount noun takes a singular verb: *The information is useful.* *Advice* is a noun and *advise* is a verb: *She advised me. Her advice helped.*",
      {warn:"Do not trust the idea “if I can count it, it is countable.” *Evidence, equipment, research, progress, knowledge, homework* and *software* are all noncount. Check a dictionary and learn the unit noun: *a piece of evidence, a piece of software*."},
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "Japanese nouns do not have a singular and a plural. 犬 (*inu*) can mean one dog or many dogs. To count, Japanese uses **counters** that depend on the shape or type of the thing. *Ippon* (一本) is “one” long thin thing, such as a pen. *Ichimai* (一枚) is “one” flat thing, such as a sheet of paper. *Sansatsu* (三冊) is “three” bound things, such as books. A counter is a little like an English unit noun. So you already know the idea of “counting through a helper word.” English has fewer helpers, and it also marks singular and plural on the noun itself.",
      "Be kind to yourself about the difference. Japanese 情報 (*jōhō*, “information”) and 家具 (*kagu*, “furniture”) have no plural form. A learner who says *an information* is not careless. The learner has seen *a chair* and *a piece of information*, and the rule takes a little time to learn."
    ]}
   ],
   try:[
    {id:"e5u9-l1-x1", type:"sort", q:"Is the noun normally count, noncount, or both (with different senses)?", buckets:["Count","Noncount","Both"], items:[
      {t:"suitcase", b:0, why:"You can count suitcases: *a suitcase, two suitcases*."},
      {t:"luggage", b:1, why:"*Luggage* has no *a* and no plural. Say *a lot of luggage* or *a piece of luggage*."},
      {t:"advice", b:1, why:"Say *some advice* or *a piece of advice*, because this noun is noncount. Don’t confuse it with the verb *advise*."},
      {t:"idea", b:0, why:"You can count ideas: *an idea, two ideas*."},
      {t:"coffee", b:2, why:"*Coffee* is noncount when you mean the drink (*coffee is hot*) and count when you mean a serving (*two coffees*)."},
      {t:"experience", b:2, why:"*Experience* is noncount when it means skill (*work experience*) and count when it means an event (*an experience*)."},
      {t:"furniture", b:1, why:"English treats furniture as one mass: *much furniture*, *a piece of furniture*."}
    ]},
    M("e5u9-l1-x2","Which statement about countability is the most accurate?",2,[
      ["A noun is uncountable when the things it names cannot be counted.","You can count pieces of furniture or advice, but both nouns are still noncount. The meaning of a noun doesn’t decide this."],
      ["Countability is the same in every language, so a translation will always show it for any noun.","In French, *information* has a plural, and Japanese nouns have no plural at all. Every language makes its own choice."],
      ["Countability is a grammar property of each noun sense, shown by *a/an*, *-s* and *much/many*.","You can test a noun with *a/an*, *-s* and *much/many*. If you aren’t sure, check a dictionary for the sense you need."],
      ["Only abstract nouns are uncountable.","You can touch *furniture, rice* and *water*, so they’re concrete, but these nouns are noncount too."]
    ]),
    {id:"e5u9-l1-x3", type:"spot", q:"Kaito, a first-year undergraduate in information engineering, writes to a host family. Tap each phrase that needs a **change** in standard English.", ask:"needs a change", parts:[
      "“Thank you for the ", {t:"informations", flag:true, why:"*Information* is noncount, so it has no plural: *the information*. If you need to count it, use *pieces of information*."}, " about the town. I have only one ", {t:"luggage", flag:true, why:"*Luggage* is noncount. Say *one suitcase* or *one piece of luggage*."}, ", and I will bring ", {t:"some rice", flag:false, why:"The writer’s phrase is fine. *Rice* is noncount, and *some* works with noncount nouns."}, " for you. Please give me ", {t:"an advice", flag:true, why:"*Advice* is noncount: *some advice* or *a piece of advice*."}, " about trains. I ", {t:"had a very good time", flag:false, why:"*Time* is a count noun in the phrase *a good time*, so *a* is fine here."}, " last year.”"
    ]},
    {id:"e5u9-l1-x4", type:"match", q:"Match each noncount noun with a unit noun that makes it countable.", pairs:[
      ["advice","a piece of advice","You can use *piece* with most abstract nouns."],
      ["furniture","an item of furniture","*Item* and *piece* both work here. You can also say *two pieces of furniture*."],
      ["bread","a loaf of bread","The word *loaf* tells you the shape of the bread. You can also say *a slice of bread*."],
      ["water","a glass of water","With drinks, you count the containers: *a glass of, a bottle of*."],
      ["news","a bit of news","*A piece of news* and *a bit of news* are both common."]
    ]},
    M("e5u9-l1-x5","A waiter asks: “Anything to drink?” Which answer is natural?",1,[
      ["“I would like coffee, a big.”","The words are in the wrong order. Adjectives come before the noun, so say *a big coffee*."],
      ["“I would like a coffee, please.”","Here *coffee* means a cup of coffee, so it’s a count noun and takes *a*."],
      ["“I would like a coffees, please.”","*A* goes with a singular noun. The plural *coffees* needs a word like *two* or *some*."],
      ["“I would like a cup coffee, please.”","You need *of* after *cup*: *a cup of coffee*."]
    ]),
    {id:"e5u9-l1-x6", type:"number", q:"How many of these nouns are normally **noncount**? *advice, idea, luggage, suitcase, information, news, answer, equipment*", answer:5, tol:0, unit:"nouns", why:"*Advice, luggage, information, news* and *equipment* are noncount, so they have no *a* and no plural. *Idea, suitcase* and *answer* are count nouns.", wrongs:[{v:4, tol:0, why:"You left out one noun. Many people miss *news*, because it ends in *-s*. But it’s singular and noncount: *The news is good*, never *a news*."},{v:3, tol:0, why:"You probably missed *news* and *equipment*. Both are noncount."}], hint2:"Test each word with *a* and with a plural. *News* ends in *-s*, but there is no *a news* and no *newses*."},
    {id:"e5u9-l1-x7", type:"order", q:"Put these steps in a sensible order for deciding how to use a new noun.", items:[
      {t:"Read the sentence and decide which sense you mean.", why:"A noun can be count in one sense and noncount in another."},
      {t:"Try *a/an* and a plural form. Do both sound possible?", why:"This test is the fastest one to start with, but it isn’t enough alone."},
      {t:"Check the [C] or [U] label in a learner dictionary.", why:"The dictionary labels each sense separately and gives examples."},
      {t:"If it is noncount, choose a unit noun for counting (*a piece of …*).", why:"With a unit noun, you can count something that has no plural."},
      {t:"Write a short example and keep the whole chunk in your notebook.", why:"A chunk such as *a piece of advice* is easier to remember than a rule."}
    ]},
    {id:"e5u9-l1-x8", type:"explain", q:"Mei writes: “In my first language, *information* has a plural. Why is *informations* wrong in English? It looks logical to me.” Explain what you would tell her.", size:"3–4 sentences", prompt:"I would say: …", hint:"Say that it is a grammar choice, not logic. Give the test and a way to count.", model:"It is not a logic problem, because languages choose differently. In English, *information* is a noncount noun, so it has no plural and no *a*. We say *some information* or *much information*. If you need a number, use a unit noun: *a piece of information, two pieces of information*. A dictionary shows this with the label [U], and you can learn the whole chunk.", points:["Says that countability is a grammar choice of each language, not logic", "States that information is noncount (no plural, no a/an)", "Gives a way to count: a piece of information", "Mentions a dictionary label or a chunk as a way to learn it"]}
   ],
   apply:{
    intro:"These tasks use a free learner’s dictionary. Nothing needs an account.",
    tasks:[
     {t:"Check nouns in a learner dictionary", how:[
       "Open the Cambridge Dictionary or the Oxford Learner’s Dictionaries.",
       "Look up *experience, coffee, paper, work, time* and *glass*. For each, write the labels [C] and [U] (or *countable* and *uncountable*) and one example sentence for each sense.",
       "Choose the sense that surprised you most. Write one sentence about why."
     ], write:"experience… coffee… paper… work… time… glass… The surprise…"},
     {t:"Collect noncount nouns from your own reading", how:[
       "Read a page of news or a manual in English. Underline five nouns with *some, much, a lot of* or no article.",
       "For each, write a sentence with a unit noun (*a piece of …*, *a cup of …*).",
       "Check each noun in the dictionary. Mark any that you thought were countable."
     ], write:"My five nouns… My unit-noun sentences… The nouns I got wrong…"}
    ],
    proof:"A table of six nouns with their [C] and [U] senses and an example for each, and five sentences with unit nouns."
   },
   read:[
    {book:"eling", where:"The Semantics chapter, section “Countability”", note:"Look at how the book describes count and mass nouns. It uses linguists’ tests, which are close to the three tests in this lesson."}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"e5u9-l2", title:"A, an and the", minutes:55,
   hook:{q:"Amara says: “I bought a jacket and a hat. ___ jacket was expensive.” Which word goes in the gap?", options:["A","The","An","No word"], answer:1, reveal:"**The.** The jacket was mentioned in the first sentence, so the listener now knows which one. *A jacket* introduces it. *The jacket* points back to it. This lesson builds on one question: can the listener identify the noun?"},
   goals:[
     "Say what *a/an* and *the* tell the listener",
     "Give four reasons for using *the*: mentioned before, shared situation, unique, made specific",
     "Choose *a* or *an* by the first sound of the next word, not by the letter",
     "Say *the* as /ðə/ or /ði/ by sound, and avoid the most common beliefs about articles"
   ],
   learn:[
    {h:"One question behind the articles", body:[
      {lead:"An article answers a question for the listener: do you know which one I mean?"},
      "An [[hew-article|article]] is a small word, a kind of determiner, that comes at the start of a noun phrase. English has two: **the** (the definite article) and **a/an** (the indefinite article). When a noun phrase has no article at all, grammarians say it has the [[hew-zero-article|zero article]] (Lesson 3).",
      {table:[["","Meaning for the listener","Example"],["*the*","You can identify it. We both know which one.","*Please close the door.*"],["*a/an*","One of a group. The listener cannot tell which one yet, or I do not say.","*I saw a dog in the park.*"],["no article","General: plural or noncount nouns, no single item picked out","*Dogs need exercise.*"]]},
      "The word for this is **definiteness**. A noun phrase is [[hew-definite|definite]] when the speaker thinks the listener can pick out the thing. It is [[hew-indefinite|indefinite]] when the speaker does not think so. The important point is the **listener’s** knowledge, as the speaker imagines it. Whether the speaker knows the thing is a different question.",
      {ex:"Yesterday I met a woman at the station.   (You do not know her yet. I introduce her.)\nThe woman works at the university.   (Now you know which woman: the one I just mentioned.)\n\nI met a friend of mine.   (I know her well, but you cannot identify her, so *a*.)", label:"Example"},
      {key:"Use *the* when the listener can identify the noun. Use *a/an* when the listener cannot, and the noun is singular and count."},
      "Also remember Lesson 1: *a/an* only go with singular count nouns. For plural and noncount nouns, the choice is between *the* and no article."
    ]},
    {h:"Four reasons to use the", body:[
      "Speakers use *the* for four main reasons. Often more than one applies at the same time.",
      {table:[["Reason","Example","Why the listener can identify it"],["1. Mentioned before","*I bought a hat. The hat was cheap.*","The text told you."],["2. Shared situation","*Can you pass the salt?*","There is one salt shaker on the table, and you can see it."],["3. Unique in the context","*the sun, the moon, the president, the internet*","There is only one in the world, or in our group."],["4. Made specific by more words","*the girl who called, the end of the film*","The extra words point to one thing."]]},
      "Reason 2 covers the world of the people talking. *Let’s go to the station* is fine if both speakers know which station is near. *Is the manager in?* means the manager of this place. A newcomer to a group may not yet share the situation, and that is why they may need to ask *Which one?*",
      "Reason 3 depends on the context. *The president* is the president of the company, the club or the country that we are talking about. *The sun* is unique for everyone on Earth. Superlatives and words such as *same, only, first, next* and *last* also make a noun unique: *the best answer, the only reason, the next train*.",
      "There is also a link between things. *We stayed at a hotel. The receptionist was kind. The room was small.* Nobody mentioned the *receptionist* or the *room*, but a hotel has them, so the listener can identify them. Grammarians call this an **associated** or **bridging** use.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e5u9b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">Choosing the article</text><rect class="d-panel" x="40" y="32" width="260" height="40" rx="8" stroke-width="2"/><text x="170" y="57" text-anchor="middle">Singular count noun?</text><path class="d-ink" d="M110 74V104" stroke-width="2" marker-end="url(#e5u9b)"/><text class="s" x="118" y="95">yes</text><path class="d-ink" d="M240 74V104" stroke-width="2" marker-end="url(#e5u9b)"/><text class="s" x="248" y="95">no</text><rect class="d-lup" x="14" y="108" width="190" height="40" rx="8" stroke-width="2"/><text x="109" y="125" text-anchor="middle">Can the listener</text><text x="109" y="141" text-anchor="middle">identify it?</text><rect class="d-gold" x="214" y="108" width="112" height="56" rx="8" stroke-width="2"/><text x="270" y="127" text-anchor="middle">plural or</text><text x="270" y="143" text-anchor="middle">noncount</text><path class="d-ink" d="M60 150V190" stroke-width="2" marker-end="url(#e5u9b)"/><text class="s" x="68" y="176">yes</text><path class="d-ink" d="M160 150V190" stroke-width="2" marker-end="url(#e5u9b)"/><text class="s" x="168" y="176">no</text><rect class="d-sage" x="14" y="194" width="92" height="40" rx="8" stroke-width="2"/><text x="60" y="219" text-anchor="middle">the</text><rect class="d-rose" x="114" y="194" width="92" height="40" rx="8" stroke-width="2"/><text x="160" y="219" text-anchor="middle">a / an</text><path class="d-ink" d="M270 168V194" stroke-width="2" marker-end="url(#e5u9b)"/><rect class="d-soft" x="214" y="198" width="112" height="56" rx="8" stroke-width="2"/><text x="270" y="219" text-anchor="middle">the, or no</text><text x="270" y="236" text-anchor="middle">article</text><text class="s" x="170" y="286" text-anchor="middle">General meaning: no article (Lesson 3)</text><text class="s" x="170" y="306" text-anchor="middle">Identified: the</text></svg>', alt:"A decision chart. First question: is it a singular count noun? If yes, ask whether the listener can identify it: yes leads to the, no leads to a or an. If it is plural or noncount, use the or no article: no article for a general meaning, the when it is identified.", cap:"A simple choice chart. It is a guide, not a law: always think about what the listener knows."},
      {warn:"The reason is not “important” or “I know it.” *Yesterday I met the woman* confuses a listener who has never heard of this woman, even if the speaker knows her well."}
    ]},
    {h:"When a or an is the right choice", body:[
      "*A/an* has three main jobs.",
      {list:[
        "**It introduces something new.** *There is a message for you. A man called.*",
        "**It classifies.** *She is a nurse. It was a good idea. Mt. Fuji is a volcano.* The noun says what kind of thing, and the listener does not need to find one particular item.",
        "**It means “per.”** *Twice a week, ten dollars a kilo.*"
      ]},
      "Note that *a* does not mean “any” in every case. *I need a pen* can mean any pen. *I met a man who knows you* means one particular man, but the listener cannot identify him yet. In both, the speaker is not asking the listener to find a known item.",
      {h:"A or an? Listen to the next sound"},
      "The choice between *a* and *an* depends on the **sound** of the next word, not its spelling. Use *an* before a vowel sound and *a* before a consonant sound. This keeps the speech easy to say.",
      {table:[["Word","First sound","Article","Why"],["*university*","/j/ as in *you*","*a university*","Starts with a consonant sound."],["*hour*","vowel (the *h* is silent)","*an hour*","No /h/ sound."],["*honest*","vowel","*an honest man*","The *h* is silent."],["*MRI*","/ɛm/ (the letter *M*)","*an MRI*","Say the letters: *em-ar-eye*."],["*FBI agent*","/ɛf/","*an FBI agent*","The letter *F* is said *eff*."],["*one-year plan*","/w/","*a one-year plan*","*One* starts with /w/."],["*umbrella*","/ʌ/","*an umbrella*","Vowel sound."],["*European*","/j/","*a European city*","Consonant sound /j/."]]},
      "A few words vary. Most Americans say *herb* without the /h/ (GA /ɝb/), so they say *an herb*. British speakers say the /h/, so they say *a herb*. Words such as *historic* and *hotel* are said with /h/ by most speakers today, so *a historic day* and *a hotel* are usual. *An historic* is still found in American and British English, mostly in formal writing and speeches, but *a historic* is far more common. The rule is simple: say the word, and use the sound that you really say.",
      {h:"The has two sounds too"},
      "*The* is usually /ðə/ before a consonant sound and /ði/ before a vowel sound: *the book* /ðə bʊk/, *the hour* /ði aʊɚ/, *the university* /ðə junəˈvɝsɪti/ (GA). Before a pause, or for emphasis, *the* has its strong form, GA /ði/, SSBE /ðiː/: *That is THE restaurant in town* means the best one. Compare Unit 3, Lesson 3 on weak forms.",
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "Japanese has no articles, but it does mark what the listener knows. Think of the start of a story: 昔々、あるところにおじいさんがいました。(*Mukashi mukashi, aru tokoro ni ojiisan ga imashita.*) “Long ago, in a certain place, there was an old man.” Then: おじいさんは山へ行きました。(*Ojiisan wa yama e ikimashita.*) “The old man went to the mountains.” The first mention often takes *ga*, and the second takes *wa*. Words such as *sono* (“that”) also point to something known. The match is rough, and *wa* also marks contrast and topic. But the idea is similar, and you already have it."
    ]},
    {h:"Habits and misconceptions", body:[
      {list:[
        "**“The means specific, a means general.”** Not quite. *A* can be specific (*a man I know*). *The* can be about a whole class (*the tiger* in Lesson 3).",
        "**“Use the for important things.”** Importance does not matter. Identifiability does.",
        "**“Use the when I know it.”** The listener must know it too, or be able to work it out.",
        "**“A means one.”** Often, but *a* does not stress the number. If you stress it, say *one*: *I have one brother, not two.*",
        "**“A or an depends on the letter.”** It depends on the sound: *a university, an hour*.",
        "**“Native speakers always agree.”** Fixed phrases and personal style vary. A dictionary and a check of real examples settle most doubts."
      ]},
      "Most article mistakes do not stop a listener from understanding. They do show in careful writing, so learn the main patterns. Do not try to memorize every exception. Build the habit of asking: *Does my listener know which one?*"
    ]}
   ],
   try:[
    M("e5u9-l2-x1","“I bought a laptop and a bag. ___ laptop is very fast.” Why is *the* correct?",0,[
      ["The laptop was mentioned before, so the listener can identify it.","This is the most common reason for *the*: you’ve already mentioned the noun."],
      ["Laptops are important things, so they take *the*.","It doesn’t matter how important a thing is. We use *the* when the listener can identify it."],
      ["The speaker owns the laptop, so she knows exactly which one it is.","It isn’t enough that the speaker knows which laptop it is. The listener must be able to identify it too."],
      ["*The* always goes before the second noun in a text.","*The* doesn’t depend on the position in a text. A new noun in a later sentence still takes *a*."]
    ]),
    {id:"e5u9-l2-x2", type:"sort", q:"Which article comes before each phrase? Go by sound.", buckets:["a","an"], items:[
      {t:"university", b:0, why:"*University* starts with /j/, which is a consonant sound: *a university*."},
      {t:"hour", b:1, why:"The *h* in *hour* is silent, so the word starts with a vowel sound: *an hour*."},
      {t:"MRI scan", b:1, why:"You say the letter *M* as *em*, which starts with a vowel sound: *an MRI scan*."},
      {t:"one-day trip", b:0, why:"*One* starts with /w/, which is a consonant sound: *a one-day trip*."},
      {t:"umbrella", b:1, why:"*Umbrella* starts with the vowel /ʌ/: *an umbrella*."},
      {t:"honest answer", b:1, why:"The *h* in *honest* is silent, so you hear a vowel first: *an honest answer*."},
      {t:"European country", b:0, why:"*European* starts with /j/, just like *university*: *a European country*."},
      {t:"8-year-old", b:1, why:"*Eight* starts with a vowel sound: *an 8-year-old*."}
    ]},
    {id:"e5u9-l2-x3", type:"match", q:"Match each sentence to the reason for using *the*.", pairs:[
      ["I read a book and a magazine. The book was boring.","Mentioned before","The first sentence already mentioned a book, so the listener knows which one you mean."],
      ["Could you open the window?","Shared situation","Both people can see the window, and there’s only one."],
      ["The sun was bright this morning.","Unique","For the speakers, there’s only one sun."],
      ["The woman who called you is outside.","Made specific","The words *who called you* tell the listener which woman you mean."],
      ["We rented a car. The engine was loud.","Associated with something mentioned","Every car has an engine, so the listener knows which engine you mean."]
    ]},
    {id:"e5u9-l2-x4", type:"spot", q:"Tap each article that needs a **change** in standard English. The listener has not heard about the neighbor before, but knows the restaurant near the station.", ask:"needs a change", parts:[
      "“Yesterday I met ", {t:"the", flag:true, why:"The listener hasn’t heard of this person yet. Use *a*: *a new neighbor*."}, " new neighbor. ", {t:"A", flag:true, why:"The writer has just mentioned the neighbor. Use *The*: *The neighbor works at a bank*."}, " neighbor works at ", {t:"a", flag:false, why:"The listener doesn’t know about this bank yet, so *a* is right."}, " bank. She wants to start ", {t:"an", flag:true, why:"*University* starts with the consonant sound /j/, so say *a university course*."}, " university course. We ate at ", {t:"the", flag:false, why:"Both speakers know which restaurant this is, so *the* is right."}, " restaurant near the station.”"
    ]},
    {id:"e5u9-l2-x5", type:"ipa", q:"Transcribe *hour* in GA. (It begins with a vowel sound.)", answer:["aʊɚ","aʊr","aʊər"], why:"The *h* is silent, so the word starts with the vowel /aʊ/: GA /aʊɚ/. This is why we say *an hour*.", wrongs:[{v:"haʊɚ", why:"You wrote an /h/ at the start, so it would sound like *how-er*. The word *hour* has no /h/ sound."}], stress:false},
    {id:"e5u9-l2-x6", type:"number", q:"How many articles must change to make this text correct? “A sun rose over the mountains. I ate an egg and drank the coffee. Then I took the umbrella.” Assume the listener knows the mountains, but has not heard about the egg, the coffee or the umbrella.", answer:3, tol:0, unit:"changes", why:"*A sun* becomes *The sun*, because there’s only one. The coffee and the umbrella are new to the listener, so say *a coffee* (or *coffee*) and *an umbrella*. *An egg* is correct, and so is *the mountains*, because the listener knows them.", wrongs:[{v:2, tol:0, why:"You found two of them. Check *sun*, *coffee* and *umbrella* again."},{v:4, tol:0, why:"You changed one phrase that’s already correct. The egg is new information, so *an* is right. The listener knows the mountains, so *the* is right."}], hint2:"Ask for each noun: can the listener identify it?"},
    M("e5u9-l2-x7","Which statement about *the* and *a* is correct?",1,[
      ["*The* means the speaker is sure about the noun, and *a* means the speaker is not sure about it.","The article depends on what the listener can identify. It doesn’t show how sure the speaker is."],
      ["*The* means the listener can identify it, and *a/an* means one count noun the listener cannot identify yet.","Think about what your listener can identify. *A/an* has another use too: it can classify, as in *She is a nurse*."],
      ["*A* is used for small or unimportant things, and *the* for large or important ones.","The size and importance of a thing don’t affect the article."],
      ["*A* is only for the first mention in a story, and *the* is for every later mention.","*A* has other uses too. It can classify (*She is a nurse*) or mean “per” (*twice a week*)."]
    ]),
    {id:"e5u9-l2-x8", type:"explain", q:"Hana says: “My teacher told me to use *the* when something is important. Is that right?” Explain what you would tell her.", size:"3–4 sentences", prompt:"I would say: …", hint:"Say what the real test is, and give one example.", model:"Not quite. Importance does not decide the article. The test is whether the listener can identify the noun. If I say *I bought a jacket*, the jacket is new for you, so I use *a*, even if it is very important to me. In the next sentence, *The jacket was expensive* works, because you now know which jacket. It also works for things that are obvious in the situation, such as *Please close the door*.", points:["Says that importance is not the test", "Names listener identification (known to both) as the test", "Gives a correct example with a first and a second mention", "Mentions another reason such as shared situation or uniqueness"]}
   ],
   apply:{
    intro:"These tasks use short texts that you choose. Nothing needs an account.",
    tasks:[
     {t:"Track the articles in a short text", how:[
       "Choose a short story or news paragraph in English (about 100 words).",
       "Underline every *a, an* and *the*. For each *the*, write which of the four reasons applies: mentioned before, shared situation, unique, or made specific.",
       "Find one noun that appears first with *a* and later with *the*. Copy both sentences."
     ], write:"My text… My reasons for each the… The noun with a, then the…"},
     {t:"Record the sound rule", how:[
       "Write ten noun phrases that begin with an unusual sound (*hour, university, MRI, one-year, FBI, honest, European, X-ray, 8%, umbrella*).",
       "Say each aloud and add *a* or *an*. Check them in a dictionary such as Merriam-Webster or the Cambridge Dictionary, which have audio.",
       "Write two sentences about the words that surprised you."
     ], write:"My ten phrases with a/an… The words that surprised me…"}
    ],
    proof:"A marked-up text showing the reason for each *the*, and a list of ten phrases with *a* or *an* checked in a dictionary."
   },
   read:[
    {book:"eling", where:"Background reading: the Syntax chapter, section “Functional categories”", note:"The book does not teach articles in detail. It explains why determiners are a small, closed set of grammar words."}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"e5u9-l3", title:"No article, generic meaning and institutions", minutes:55,
   hook:{q:"Which sentence says something about cats in general?", options:["The cats are on the sofa.","Cats are good climbers.","My cat is sleeping.","A cat is on the roof."], answer:1, reveal:"**Cats are good climbers.** No article and a plural noun give a general meaning: all cats, or cats as a kind. The other three sentences talk about particular cats. This lesson covers general statements, the other ways to make them, and the places where English drops the article."},
   goals:[
     "Use no article (zero article) with plural and noncount nouns for general statements",
     "Compare *Cats are…*, *The cat is…* and *A cat is…*, and say when each is used",
     "Recognize common zero-article patterns: meals, transport, times, most names",
     "Explain *go to school* and *go to the school*, and US and UK differences such as *in the hospital* and *in hospital*, or *go to college* and *go to university*"
   ],
   learn:[
    {h:"No article is a real choice", body:[
      {lead:"When English uses no article, it is not leaving something out. The zero article carries a meaning of its own."},
      "A plural count noun or a noncount noun with no article usually has a **general** meaning, about a whole kind: *Cats are independent. Water is essential. Honesty matters.* A [[hew-generic|generic]] statement is about a class of things, not about particular ones. It allows exceptions: *Dogs bark* is true even though some dogs do not.",
      "Compare the same noun with *the*, and the meaning changes completely.",
      {table:[["No article (general)","With the (particular)"],["*Dogs are loyal.*","*The dogs next door are loud.*"],["*Life is hard.*","*The life of a sailor is hard.*"],["*I love music.*","*I love the music in this film.*"],["*Education is important.*","*The education she received was excellent.*"],["*Coffee keeps me awake.*","*The coffee here is awful.*"]]},
      "Here is the most common mistake in this area. Learners put *the* before every noun that feels important or known. They write *The life is hard* or *The nature is beautiful*, when they mean life or nature in general. The test: **am I talking about all of them, or about particular ones?** For all, use no article. For particular ones that the listener can identify, use *the*.",
      {tip:"If a sentence starts with a plural or noncount noun and states a general fact or opinion, try it without any article first."}
    ]},
    {h:"Three ways to make a general statement", body:[
      "With a count noun such as *cat*, there are three patterns, and they are not the same.",
      {table:[["Pattern","Example","Use"],["Plural, no article","*Cats are independent.*","The most common. Natural in speech and writing."],["*The* + singular","*The cat is a small mammal. The tiger is endangered.*","Formal and scientific. Names a species or a type of thing."],["*A* + singular","*A cat is a small mammal. A triangle has three sides.*","Defining or explaining any one member of the class."]]},
      {fig:'<svg viewBox="0 0 340 292"><text x="170" y="20" text-anchor="middle">Talking about cats in general</text><rect class="d-sage" x="14" y="34" width="312" height="70" rx="8" stroke-width="2"/><text x="170" y="58" text-anchor="middle">Cats are independent.</text><text class="s" x="170" y="80" text-anchor="middle">plural, no article</text><text class="s" x="170" y="96" text-anchor="middle">everyday, the usual choice</text><rect class="d-lup" x="14" y="114" width="312" height="70" rx="8" stroke-width="2"/><text x="170" y="138" text-anchor="middle">The cat is a mammal.</text><text class="s" x="170" y="160" text-anchor="middle">the + singular</text><text class="s" x="170" y="176" text-anchor="middle">formal, science, the species</text><rect class="d-gold" x="14" y="194" width="312" height="70" rx="8" stroke-width="2"/><text x="170" y="218" text-anchor="middle">A cat is a mammal.</text><text class="s" x="170" y="240" text-anchor="middle">a + singular</text><text class="s" x="170" y="256" text-anchor="middle">definition, any one member</text></svg>', alt:"Three boxes. Cats are independent: plural with no article, everyday and the usual choice. The cat is a mammal: the plus singular, formal and scientific, naming the species. A cat is a mammal: a plus singular, used in definitions, about any one member.", cap:"All three can be generic. They differ in register and in how they look at the class."},
      "Be careful with the singular patterns. They are less flexible than the plural. *The tiger is endangered* talks about the species. *A tiger is endangered* is odd, because one tiger is not “endangered.” And *The cat is on the sofa* is not generic at all: it is one cat that both people can see. Context decides which meaning you get.",
      "The pattern *the* + singular is common with **inventions and instruments** (*The telephone changed daily life. She plays the piano.*). American English also often says *plays piano*, with no article. A related pattern, *the* + adjective, names **groups of people** (*the elderly, the rich, the Japanese*). It has a plural meaning and a plural verb: *The elderly need support.*",
      {warn:"*The cats are independent* is not generic. It means some particular cats. For all cats, use *Cats are independent*."}
    ]},
    {h:"Where English uses no article", body:[
      "Beyond general statements, there are regular places where English uses no article. Most are patterns that you can learn once.",
      {table:[["Area","No article","With the"],["Most personal and place names","*Maria, Japan, Nara, Lake Biwa, Mount Fuji*","*the United States, the Netherlands, the Philippines* (plural or *of*-names)"],["Seas, rivers, ranges","(none: these take the)","*the Pacific, the Nile, the Alps, the Himalayas*"],["Meals","*We have breakfast at eight.*","*The breakfast was excellent.* (a particular meal)"],["Transport with *by*","*by bus, by train, by air*","*I took the bus.*"],["Parts of the day and year","*at night, at noon, in summer, on Monday*","*in the morning, in the evening, in the summer* (also fine)"],["Languages and subjects","*She speaks Spanish. I study physics.*","*the Spanish language*"]]},
      "Names have small traps too. A title or a description can change the pattern: *Dr. Okafor* has no article, but *the doctor* does. A name used for a person you do not know can take *a*: *A Mr. Tanaka called for you* means a person you do not know. Names of buildings and institutions vary (*Tokyo Station, the Tokyo National Museum*), so check a real example when you are unsure.",
      "Parts of the day are an old puzzle. *In the morning, in the afternoon, in the evening*, but *at night*. There is no logic, so learn them as chunks. Seasons can go either way: *in summer* and *in the summer* are both usual. Weekends differ: American English *on the weekend*, British English *at the weekend*."
    ]},
    {h:"Institutions: go to school or go to the school?", body:[
      "A group of nouns names a **place and the activity that goes with it**: *school, church, bed, work, prison, hospital, college*. With the article, the noun names the building. With no article, it names the **purpose**: what people do there.",
      {table:[["No article (the purpose)","With the (the building)"],["*The children go to school.* (to study)","*I went to the school to meet the principal.* (the place)"],["*They go to church on Sunday.* (to worship)","*We met outside the church.* (the building)"],["*He is in bed.* (resting)","*The bed is too small.* (furniture)"],["*She goes to work at seven.* (to do her job)","*She went to the office.* (*work* has no building sense, so another noun names the place)"],["*He is in prison.* (serving a sentence)","*They visited the prison.* (a visitor)"]]},
      "The same logic helps with **hospital** and **university**, but American and British English make different choices.",
      {table:[["Idea","American English","British English"],["a patient in a hospital","*in the hospital, go to the hospital*","*in hospital, go to hospital, go into hospital*"],["a visitor","*the hospital*","*the hospital*"],["a student","*go to college, in college*","*go to university, at university*"],["a person in jail","*in jail, go to jail, in prison*","*in prison, go to prison*"]]},
      "In American English the noun with *the* is the normal choice for *hospital*. Both *in the hospital* and *in hospital* are understood everywhere. In British English *in hospital* means “as a patient,” and *the hospital* still names the building. *College* in American English means a university-level school for undergraduates, so *She goes to college* is the usual phrase. In British English *college* often means a different kind of school, so *university* is used for the same idea. Dictionaries such as the Cambridge Dictionary record these differences.",
      {tip:"Learn institution phrases as chunks: *go to school, at school, in class, go to bed, at work, go home, at home*. Notice that *home* needs no *to* with *go*: *go home*, not *go to home*."}
    ]},
    {h:"Habits and misconceptions", body:[
      {list:[
        "**“Every noun needs an article.”** Plural and noncount nouns with general meaning take none.",
        "**“No article means the speaker forgot.”** In *Cats are independent*, the zero article is the correct choice.",
        "**“The + noun always means a particular one.”** Not always: *The tiger is endangered* is generic.",
        "**“Place words always need the.”** *School, church, bed, work, home* with a purpose meaning do not.",
        "**“British and American English are the same here.”** *In hospital* and *go to university* are British patterns. Americans say *in the hospital* and *go to college*."
      ]},
      "Remember that variety is normal. If a speaker uses the other variety’s pattern, listeners understand it. For your own writing, choose one variety and stay with it."
    ]}
   ],
   try:[
    {id:"e5u9-l3-x1", type:"sort", q:"Is the noun phrase **general** (about a whole kind) or **particular** (about identifiable ones)?", buckets:["General","Particular"], items:[
      {t:"“Dogs are loyal.”", b:0, why:"The noun is plural and has no article. The sentence gives a general fact about dogs."},
      {t:"“The dogs next door are loud.”", b:1, why:"*The* and *next door* tell you which dogs the speaker means."},
      {t:"“Life is short.”", b:0, why:"*Life* is noncount and has no article here, so the sentence is about life in general."},
      {t:"“The life of a sailor is hard.”", b:1, why:"The words *of a sailor* say which life is meant, so you need *the*."},
      {t:"“I prefer tea to coffee.”", b:0, why:"*Tea* and *coffee* are both noncount and have no article, so the speaker means them in general."},
      {t:"“The coffee here is awful.”", b:1, why:"The speaker means the coffee at this place, not coffee in general."}
    ]},
    {id:"e5u9-l3-x2", type:"spot", q:"Tap each noun phrase that needs a **change** in standard English. The writer means life and nature in general, and means one particular teacher.", ask:"needs a change", parts:[
      "“", {t:"The life", flag:true, why:"The writer means life in general, so there’s no article: *Life is hard*."}, " is hard, but ", {t:"the nature", flag:true, why:"The writer means nature in general, so leave out the article: *nature*."}, " is beautiful. ", {t:"The teacher", flag:false, why:"The writer means one particular teacher. If the listener knows which one, *the* is right."}, " said that ", {t:"children", flag:false, why:"A plural with no article is general. Here it means children as a group."}, " need ", {t:"the sleep", flag:true, why:"*Sleep* is noncount, and the meaning is general, so there’s no article: *need sleep*."}, ".”"
    ]},
    M("e5u9-l3-x3","Which sentence is a natural **definition** of a word?",0,[
      ["“A triangle is a shape with three sides.”","To define a word, we usually use *a* with a singular noun. The definition is then true for any one member."],
      ["“The triangles are shapes with three sides.”","*The triangles* means particular triangles, so this sentence doesn’t define the word in general."],
      ["“Triangle is shape with three sides.”","*Triangle* and *shape* are singular count nouns, so each one needs an article: *A triangle is a shape…*."],
      ["“Triangles is shapes with three sides.”","*Triangles* is plural, but *is* is singular. The verb has to agree: *Triangles are shapes*."]
    ]),
    {id:"e5u9-l3-x4", type:"match", q:"Match each phrase to what it means.", pairs:[
      ["She is in the hospital.","She is a patient, in American English","Americans normally say *in the hospital* for a patient."],
      ["She is in hospital.","She is a patient, in British English","British speakers say *in hospital* for a patient, without *the*."],
      ["She goes to church.","She goes to worship","There’s no article because the sentence is about what people do at church, not about the building."],
      ["She walked past the church.","She passed the building","With *the*, the noun means the building."],
      ["She goes to university.","She studies at a university, in British English","Americans usually say *go to college* instead."]
    ]},
    {id:"e5u9-l3-x5", type:"sort", q:"Does the name take no article, or *the*?", buckets:["No article","The"], items:[
      {t:"Japan", b:0, why:"Most country names have no article."},
      {t:"Philippines", b:1, why:"Plural names take *the*, so it’s *the Philippines*."},
      {t:"Mount Fuji", b:0, why:"Most names of single mountains have no article. One exception is *the Matterhorn*."},
      {t:"Alps", b:1, why:"Names of mountain ranges take *the*: *the Alps*."},
      {t:"Lake Biwa", b:0, why:"Names of single lakes have no article."},
      {t:"Pacific Ocean", b:1, why:"Names of oceans, seas and rivers take *the*."},
      {t:"Netherlands", b:1, why:"This name is plural, so it takes *the*: *the Netherlands*."}
    ]},
    M("e5u9-l3-x6","A British teacher says: “My uncle is in hospital.” An American friend would most naturally say:",1,[
      ["“My uncle is in hospitals.”","The plural changes the meaning, because the uncle would be in several hospitals."],
      ["“My uncle is in the hospital.”","Americans say *in the hospital* when somebody is a patient there. The British say *in hospital*."],
      ["“My uncle is at hospital.”","Neither British nor American speakers normally say this about a patient."],
      ["“My uncle is in a hospital building.”","You could say this, but it’s unusual. It draws more attention to the building than the normal phrase does."]
    ]),
    {id:"e5u9-l3-x7", type:"number", q:"How many of these sentences use a **general** meaning? “1. Cats are curious. 2. The cats are on my bed. 3. Rice is cheap here. 4. I like the rice. 5. Children need friends.”", answer:3, tol:0, unit:"sentences", why:"Sentences 1, 3 and 5 are general, because *cats, rice, children* and *friends* have no article. Sentence 2 is about particular cats. Sentence 4 is about particular rice, such as the rice on the plate.", wrongs:[{v:2, tol:0, why:"You may have missed sentence 5. *Children need friends* is general."},{v:4, tol:0, why:"You probably counted sentence 4 too. *The rice* means particular rice, not rice in general."}], hint2:"Look for no article with a plural or noncount noun."},
    {id:"e5u9-l3-x8", type:"explain", q:"Mariya, who studies English interpreting and gets nervous speaking English, asks: “Why do we say *go to school* but *go to the store*? And my British teacher says *in hospital*. Which is right?” Explain what you would tell her.", size:"3–5 sentences", prompt:"I would say: …", hint:"Say what the missing article means, and give the US and UK facts.", model:"Both are right, and there is a reason. With *school*, *church* and *bed*, no article means the purpose of the place: you go there to study, worship or sleep. *Store* is just a building, so it takes *the*. For hospitals, American English says *in the hospital* and British English says *in hospital* for a patient. Both are understood everywhere, so choose the one that matches the English you are learning, and don’t worry.", points:["Explains no article as the purpose of an institution", "Explains that store is only a building so it takes the", "Gives the US and UK pattern for hospital", "Is kind and reassures her that both are understood"]}
   ],
   apply:{
    intro:"These tasks use free tools for searching real English, and a dictionary. COCA, a free online collection of real American English at english-corpora.org, is free with a registered account, and daily search limits apply. The Google Books Ngram Viewer needs no account.",
    tasks:[
     {t:"Check real usage: in the hospital or in hospital", how:[
       "Open the Google Books Ngram Viewer. Enter *in the hospital,in hospital*. Choose *American English* and then *British English* in the menu of book collections, and compare the two lines.",
       "Optionally search COCA for *in hospital* and read ten lines. Do they have a UK writer, or a different meaning?",
       "Write two sentences about what you found and how sure you can be."
     ], write:"The American chart… The British chart… What I found…"},
     {t:"Find ten zero-article patterns", how:[
       "In a news article, find ten noun phrases with no article. Sort them: general plural or noncount, names, times, transport, institutions.",
       "For three of them, write a version with *the*. How does the meaning change?",
       "Check *go to school* and *go to university* in a dictionary."
     ], write:"My ten phrases… The version with the… The dictionary says…"}
    ],
    proof:"A short report with two charts or two lists (US and UK), and a list of ten zero-article phrases with their meanings."
   },
   read:[
    {book:"eling", where:"Background reading: the Syntax chapter, section “Structure within the sentence: Phrases, heads, and selection”", note:"It does not teach articles by name. It shows how a noun phrase is built around a head with a determiner, which helps to see where the zero article fits."}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"e5u9-l4", title:"Quantifiers and other determiners", minutes:55,
   hook:{q:"What is the difference between *I have few friends here* and *I have a few friends here*?", options:["None. The meaning is the same.","*Few* means almost none (a negative feeling). *A few* means some (a positive feeling).","*Few* is British and *a few* is American.","*A few* means exactly three."], answer:1, reveal:"**Few** is “not many,” and the speaker sounds disappointed. **A few** is “some,” and the speaker sounds pleased. One small word *a* changes the attitude. The same pair exists for *little* and *a little*. This lesson sorts out the quantifiers and the other words that stand before nouns."},
   goals:[
     "Match quantifiers to count, noncount and both kinds of noun (*many, much, a lot of, some*)",
     "Explain the difference between *few* and *a few*, and between *little* and *a little*",
     "Use *some* and *any* by meaning, not by the rule “positive and negative”",
     "Use *each, every, all, both, whole* and the order of words before a noun"
   ],
   learn:[
    {h:"Determiners and quantifiers", body:[
      {lead:"A noun phrase often starts with a small word that says which one or how many. These words are determiners, and the ones about amount are quantifiers."},
      "A [[hew-determiner|determiner]] comes at the start of a noun phrase: *the, a, this, my, some, every, three*. A [[hew-quantifier|quantifier]] is a determiner (or a phrase) that gives an amount: *many, much, few, several, all, a lot of*. English sentences use them constantly, and they must agree with the type of noun from Lesson 1.",
      {table:[["Goes with","Quantifiers","Example"],["Plural count nouns only","*many, few, a few, several, both, fewer, a number of*","*many ideas, a few friends*"],["Noncount nouns only","*much, little, a little, less, a great deal of*","*much time, a little water*"],["Both","*some, any, a lot of, lots of, plenty of, enough, all, most, more, no*","*a lot of ideas, a lot of time*"],["Singular count only","*each, every, either, neither, another*","*each student, every day*"]]},
      "*Some, any* and *no* can also go with a singular count noun: *Any day is fine. No student was late. Some guy called* (informal). The card “Some and any” explains these.",
      "**Many** and **much** have a special pattern. In plain affirmative statements, *a lot of* is the normal choice: *We have a lot of time.* *Much* in a statement sounds formal or stiff. *Much* is common in questions, negatives, and after *so, too, as* and *how*: *How much time do we have? There isn’t much time. We have too much work.* *Many* is more flexible: *Many people agree* is normal in writing, and *How many?* is common in questions.",
      {ex:"Tomás has a lot of experience.   (not *much experience* in a plain statement)\nTomás doesn’t have much experience.   (normal after not)\nHow many students came?   (question)\nSo much homework!   (after so)", label:"Example"}
    ]},
    {h:"Few, a few, little and a little", body:[
      "These four words are about small amounts. The article *a* changes the attitude as well as the number.",
      {table:[["","Count nouns","Noncount nouns"],["Not many / not much (a problem)","*few*, as in *Few people came.*","*little*, as in *There is little hope.*"],["Some (enough, a positive view)","*a few*, as in *A few people came.*","*a little*, as in *Add a little salt.*"],["Very small","*very few*, as in *Very few people came.*","*very little*, as in *There is very little time.*"],["Larger than expected","*quite a few, a good few* (UK)","*quite a lot of, a good deal of*"]]},
      "Compare: *I have a few friends here, so I am not lonely.* and *I have few friends here, so I am lonely.* The number may be the same. The speaker’s feeling is different. *Few* and *little* are formal in many places. In ordinary speech, people often say *not many* and *not much*, or *hardly any*.",
      "*Quite a few* means a fairly large number, not a small one: *Quite a few people came* means that many people came. And *only a few* is small: *Only a few came.*",
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "Japanese 少し (*sukoshi*, “a little, a few”) is close to *a little* and *a few*: it is neutral or positive. The English words for the negative view, *few* and *little*, are closer to 少ない (*sukunai*, “few, not much”). So 友達が少しいます (*tomodachi ga sukoshi imasu*) is *I have a few friends*, and 友達が少ない (*tomodachi ga sukunai*) is *I have few friends*. ほとんどいません (*hotondo imasen*, “there are hardly any”) is stronger: *I have hardly any friends*. This pair helps many learners.",
      {h:"Less and fewer"},
      "Traditional advice says to use *fewer* with count nouns (*fewer mistakes*) and *less* with noncount nouns (*less time*). Careful writing keeps this. In speech people often use *less* for count nouns, and supermarket signs may say *10 items or less*. Use *fewer* in formal writing."
    ]},
    {h:"Some and any", body:[
      "Many books say: “*Some* is for positive sentences, *any* is for negative sentences and questions.” It is a useful first rule, but it is not accurate. What matters is meaning.",
      {table:[["Word","Typical use","Examples that break the “positive and negative” rule"],["*some*","Positive statements; offers and requests that expect “yes”","*Would you like some tea? Can I have some water?* (questions)"],["*any*","Negatives, ordinary questions, *if* clauses, words such as *hardly* and *without*","*I don’t have any. Do you have any questions? If you have any problems, call me. She left without any money.*"],["*any* (free choice)","Any one you like","*You can take any book. Any day is fine.* (positive)"]]},
      "Look at the questions. *Do you have any questions?* is a neutral question: the speaker does not know the answer. *Would you like some coffee?* is an offer. The speaker expects or hopes for “yes.” That is why we say *some*. The same happens in a request (*Could I have some more rice?*).",
      "*Any* has a second meaning, **free choice**. *Any student can apply* means every student can. *You can ask any question* means it does not matter which. This meaning works in positive sentences. In speech, *any* is often stressed in this meaning: *ANY day is fine.*",
      "*Some* refers to an amount or number that the speaker does not state: *I need some help. Some students were late.* With singular count nouns, *some* can show that the speaker does not know or care about the identity: *Some guy called* (informal). *Some of the* + noun is a part of a known set: *some of the students*.",
      {warn:"The pattern with *no* and *not any* is the same. *I have no time* and *I don’t have any time* mean the same. The versions with *any* are more usual in speech."}
    ]},
    {h:"Each, every, all, both and word order", body:[
      "*Each* and *every* both go with singular count nouns and take a singular verb. They differ in what they look at.",
      {table:[["Word","Looks at","Examples"],["*each*","one by one, as individuals","*Each student gets a certificate. Each of the students has a number. They cost $2 each.*"],["*every*","the whole group together","*Every student passed. Every day, I walk. Every one of them passed.*"],["*all*","the whole, plural or noncount","*All students must register. All the water was gone.*"],["*both*","two, taken together","*Both parents came. Both of them left.*"],["*whole*","one entire thing","*the whole cake, my whole life*"]]},
      "Word order differs: *all the cake*, but *the whole cake*.",
      "*Each* can be used for two or more; *every* is usually for three or more. After *each of* and *every one of*, the noun is plural: *each of the students*. Japanese has similar ideas: *sorezore* (それぞれ, “each”) and the prefix *mai-* in *mainichi* (毎日, “every day”).",
      {h:"Word order before a noun"},
      "Determiners come in a fixed order. A **predeterminer** such as *all, both* or *half* comes first. Then the central determiner (*the, my, these*). Then numbers and adjectives, then the noun.",
      {fig:'<svg viewBox="0 0 340 214"><text x="170" y="20" text-anchor="middle">Order inside a noun phrase</text><rect class="d-rose" x="8" y="34" width="62" height="44" rx="6" stroke-width="2"/><text x="39" y="61" text-anchor="middle">all</text><rect class="d-lup" x="76" y="34" width="62" height="44" rx="6" stroke-width="2"/><text x="107" y="61" text-anchor="middle">the</text><rect class="d-sage" x="144" y="34" width="62" height="44" rx="6" stroke-width="2"/><text x="175" y="61" text-anchor="middle">three</text><rect class="d-gold" x="212" y="34" width="62" height="44" rx="6" stroke-width="2"/><text x="243" y="61" text-anchor="middle">new</text><rect class="d-soft" x="280" y="34" width="52" height="44" rx="6" stroke-width="2"/><text x="306" y="61" text-anchor="middle">cars</text><text class="s" x="39" y="98" text-anchor="middle">pre-</text><text class="s" x="39" y="112" text-anchor="middle">determiner</text><text class="s" x="107" y="98" text-anchor="middle">determiner</text><text class="s" x="175" y="98" text-anchor="middle">number</text><text class="s" x="243" y="98" text-anchor="middle">adjective</text><text class="s" x="306" y="98" text-anchor="middle">noun</text><text x="170" y="150" text-anchor="middle">both my parents · half an hour</text><text x="170" y="172" text-anchor="middle">all the water · such a mess</text><text class="s" x="170" y="198" text-anchor="middle">Not allowed: the my book, a this idea</text></svg>', alt:"A row of five boxes: all (predeterminer), the (determiner), three (number), new (adjective), cars (noun). Below are examples: both my parents, half an hour, all the water, such a mess. A note says the my book and a this idea are not allowed.", cap:"Two central determiners cannot go together. Say my book, not the my book."},
      "You cannot put two central determiners together: ✗ *the my book*, ✗ *a this idea* and ✗ *some the people* are wrong. Use one, or switch to an *of* pattern: *some of the people, one of my books, a friend of mine*. These *of* patterns are the way to combine them."
    ]},
    {h:"Habits and misconceptions", body:[
      {list:[
        "**“Many and much are the same.”** *Many* goes with count nouns and *much* with noncount nouns: *many people, much money*. Say *a lot of* in a plain positive sentence.",
        "**“A few and few are the same.”** *Few* is negative in feeling; *a few* is positive.",
        "**“Any is only for questions and negatives.”** *Any* also means free choice, and *some* is normal in offers and requests.",
        "**“Each and every are interchangeable.”** Often they are close, but *each* looks at individuals and *every* at the whole group.",
        "**“*All of the* and *all the* are different.”** They are nearly the same. *All of them* needs *of* before a pronoun."
      ]},
      "A learner who writes *much people* or *a lot of homeworks* is mixing up the noun type from Lesson 1. When a quantifier sounds wrong, go back to the noun and ask: count or noncount?"
    ]}
   ],
   try:[
    {id:"e5u9-l4-x1", type:"sort", q:"With which kind of noun does the quantifier go (in careful writing)?", buckets:["Count (plural)","Noncount","Both"], items:[
      {t:"many", b:0, why:"*Many* goes with plural count nouns. Say *many ideas*, but not *many information*."},
      {t:"much", b:1, why:"*Much* goes with noncount nouns: *much time*, *much money*."},
      {t:"a few", b:0, why:"Use *a few* with plural count nouns: *a few friends*, *a few ideas*."},
      {t:"a little", b:1, why:"Use *a little* with noncount nouns: *a little water*, *a little help*."},
      {t:"a lot of", b:2, why:"You can say both *a lot of ideas* and *a lot of time*."},
      {t:"fewer", b:0, why:"You can count mistakes, so say *fewer mistakes*."},
      {t:"less", b:1, why:"Time is noncount here, so careful writers use *less*: *less time*."},
      {t:"enough", b:2, why:"*Enough* works with both kinds of noun: *enough chairs, enough time*."}
    ]},
    M("e5u9-l4-x2","Dmitri says: “I have few friends in this city, so I feel lonely.” What does *few* tell us?",2,[
      ["He has exactly three friends, which is a small number.","*Few* doesn’t tell you an exact number."],
      ["He has quite a lot of friends, but they are busy.","If Dmitri had quite a lot of friends, he’d say *quite a few*."],
      ["He has only a small number, and he sees this as a problem.","*Few* has a negative feeling, so it fits Dmitri’s loneliness. *A few* would sound positive."],
      ["He has no friends at all in the city.","If Dmitri had no friends there at all, he’d say *no friends*. *Few* means not many."]
    ]),
    {id:"e5u9-l4-x3", type:"match", q:"Match each sentence to the reason for the choice of *some* or *any*.", pairs:[
      ["Would you like some tea?","An offer that expects “yes”","We normally use *some* when we offer something or ask for it."],
      ["I don’t have any tea.","A negative sentence","*Any* is the usual word in a negative sentence."],
      ["Do you have any questions?","A neutral question","The speaker doesn’t know whether you have questions."],
      ["Any day is fine.","Free choice","Here *any* means that it doesn’t matter which day you choose."],
      ["She left without any money.","After *without*","*Without* has a negative meaning, and *any* follows words like this."]
    ]},
    {id:"e5u9-l4-x4", type:"spot", q:"Tap each word or phrase that needs a **change** in standard English.", ask:"needs a change", parts:[
      "“I have ", {t:"many", flag:true, why:"*Homework* is noncount. Use *a lot of homework*, or *much homework* in a question or a negative."}, " homework today, and I need ", {t:"an", flag:true, why:"*Advice* is noncount. Use *some advice* or *a piece of advice*."}, " advice. There are ", {t:"few", flag:false, why:"*Few* is fine here. It means that there aren’t many and that this is a problem."}, " clean chairs, so ", {t:"each", flag:false, why:"*Each* goes with a singular noun, so *each person* is right."}, " person must bring a chair. I will bring ", {t:"the my", flag:true, why:"You can’t use two central determiners together. Use *my* alone: *my old chair*."}, " old chair.”"
    ]},
    {id:"e5u9-l4-x5", type:"order", q:"Put the words in a natural order to make a noun phrase about my two new teachers: *new / my / both / teachers*.", items:[
      {t:"both", why:"*Both* is a predeterminer, so it comes first."},
      {t:"my", why:"*My* is the central determiner, and it follows the predeterminer."},
      {t:"new", why:"*New* is an adjective, and adjectives come before the noun."},
      {t:"teachers", why:"The noun comes last."}
    ]},
    M("e5u9-l4-x6","Which sentence sounds the most natural in everyday speech?",1,[
      ["“We have much time before the train.”","In a plain positive statement, *much* is unusual and sounds stiff."],
      ["“We have a lot of time before the train.”","*A lot of* is the normal choice in a positive statement like this one."],
      ["“We have many time before the train.”","*Time* is noncount here, so it doesn’t go with *many*."],
      ["“We have a few time before the train.”","*A few* goes with count nouns, and *time* is noncount here. Say *a little time*."]
    ]),
    {id:"e5u9-l4-x7", type:"number", q:"How many of these quantifiers can go with a **noncount** noun such as *water*? *much, many, a little, a few, a lot of, several, less, fewer*", answer:4, tol:0, unit:"words", why:"*Much, a little, a lot of* and *less* go with noncount nouns. *Many, a few, several* and *fewer* need plural count nouns.", wrongs:[{v:3, tol:0, why:"You left one out. Remember that *a lot of* goes with both kinds of noun."},{v:5, tol:0, why:"One of your words goes only with count nouns. *Several* and *fewer*, for example, need plural count nouns."}], hint2:"Say each one with *water*: *much water*, *several water*."},
    {id:"e5u9-l4-x8", type:"explain", q:"A student says: “My book says *some* is for positive sentences and *any* is for negatives. But a waiter asked me *Would you like some coffee?* That is a question!” Explain what you would tell the student.", size:"3–5 sentences", prompt:"I would say: …", hint:"Say what the real contexts are for *some* and *any*, and give an example of each.", model:"The book gives a first rule that is not complete. *Any* is common in negatives, neutral questions and *if* sentences, such as *Do you have any questions?* But *some* is normal in offers and requests when the speaker expects or hopes for “yes”: *Would you like some coffee?* *Any* can also be positive when it means free choice: *Any day is fine.* So the rule depends on the meaning of the sentence, and positive or negative form is only a rough guide.", points:["Says that the positive and negative rule is only a rough guide", "Explains that offers and requests take some", "Explains that neutral questions, negatives and if-clauses take any", "Mentions free-choice any, or gives a correct example"]}
   ],
   apply:{
    intro:"These tasks use real texts and COCA, a free collection of real American English. COCA at english-corpora.org is free with a registered account, and daily search limits apply.",
    tasks:[
     {t:"Check real usage: few or a few", how:[
       "Open COCA and sign in. Search *few friends* and then *a few friends*. Look at ten lines for each. The results for *few friends* also include *a few friends* and *quite a few friends*, so look at the word before *few* and skip those lines.",
       "Write down how the writer feels in each line: pleased, disappointed or neutral.",
       "Do the same with *little time* and *a little time*, again skipping the *a little time* lines in the first search."
     ], write:"few friends… a few friends… little time… a little time… What I noticed…"},
     {t:"Find the some and any contexts", how:[
       "Read a short interview or dialogue in English. Underline every *some* and *any*.",
       "For each, write the context: positive, negative, offer, request, neutral question, *if*, free choice.",
       "Find one that does not fit the “positive and negative” rule, and copy it."
     ], write:"My underlined words… their contexts… The one that breaks the rule…"}
    ],
    proof:"A list of COCA lines for *few* and *a few* with notes on attitude, and a table of *some* and *any* contexts from your text."
   },
   read:[
    {book:"eling", where:"Background reading: the Syntax chapter, section “Functional categories”", note:"Look for how the book describes determiners as a closed category of small words that stand before nouns."},
    {book:"eling", where:"The Semantics chapter, section “Negative polarity items”", note:"It explains why words such as *any* appear after *not* and in *if* clauses. Compare it with this lesson’s *some* and *any* section."}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"e5u9-l5", title:"Explaining articles to learners", minutes:55,
   hook:{q:"A Japanese learner writes: “I like dog.” What is the best first thing to tell the learner?", options:["“That is wrong. Never leave out the article.”","“You are talking about dogs in general, so use the plural: *I like dogs*.”","“Say *the dog*.”","“It is a small mistake, so ignore it.”"], answer:1, reveal:"**Use the plural: *I like dogs*.** The learner’s Japanese sentence 犬が好きです (*Inu ga suki desu*) has no number, and the idea is right: dogs in general. English asks for a plural to say “in general.” A short, kind explanation like this works better than a list of rules."},
   goals:[
     "Say what a language without articles (such as Japanese) does and does not mark, and why articles feel hard",
     "Use three questions that help a learner choose a determiner",
     "Give kind, short explanations for the most common errors",
     "Plan feedback that fits your listener and your time"
   ],
   learn:[
    {h:"Why articles are hard, and why that is normal", body:[
      {lead:"Many languages, such as Japanese, Mandarin, Korean and Russian, have no articles, and some have no required plural. English asks the speaker to make three small decisions for almost every noun."},
      "Look at what an English noun phrase needs. For *dog*, the speaker must decide: is it countable (yes), is it one or many (singular or plural), and does the listener know which one (*the* or *a*)? A language without articles, such as Japanese with 犬 (*inu*, “dog”), answers none of these. The context shows these things. This is why learners at B1 and above, and even advanced speakers, still miss articles. It is a normal result of a different grammar and not a sign of carelessness.",
      "Speakers of all these languages often report the same difficulty. Speakers of languages with articles, such as French or German, find it easier at the start, but they meet other problems. For example, the article systems do not match exactly.",
      {key:"Languages without articles still track what the listener knows, through context, word order or words like *this* and *that*. English puts the same idea in a small word before the noun."},
      "Be direct and positive with learners. Article errors almost never stop a listener from understanding. They show most in formal writing and in presentations. So treat them as a detail to improve, not as a barrier. A learner who knows *why* a pattern works will improve faster than one who memorizes a long list of rules."
    ]},
    {h:"Three questions that help", body:[
      "A rule list is long and has exceptions. Three questions give a learner a method that works for most noun phrases. Ask them in this order.",
      {fig:'<svg viewBox="0 0 340 318"><defs><marker id="e5u9c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">Three questions for every noun</text><rect class="d-rose" x="14" y="34" width="312" height="62" rx="8" stroke-width="2"/><text x="170" y="56" text-anchor="middle">1. Count or noncount?</text><text class="s" x="170" y="78" text-anchor="middle">Singular count nouns need a word before them.</text><path class="d-ink" d="M170 98V118" stroke-width="2" marker-end="url(#e5u9c)"/><rect class="d-lup" x="14" y="122" width="312" height="62" rx="8" stroke-width="2"/><text x="170" y="144" text-anchor="middle">2. Particular, or in general?</text><text class="s" x="170" y="166" text-anchor="middle">General: no article. Particular: go to 3.</text><path class="d-ink" d="M170 186V206" stroke-width="2" marker-end="url(#e5u9c)"/><rect class="d-sage" x="14" y="210" width="312" height="62" rx="8" stroke-width="2"/><text x="170" y="232" text-anchor="middle">3. Can the listener identify it?</text><text class="s" x="170" y="254" text-anchor="middle">Yes: the. No: a or an.</text><text class="s" x="170" y="298" text-anchor="middle">Then check the sound: a university, an hour.</text></svg>', alt:"Three boxes joined by arrows. 1: Count or noncount? Singular count nouns need a word before them. 2: Particular, or in general? General means plural or noncount with no article. Particular things go to question 3. 3: Can the listener identify it? Yes means the, no means a or an. A note at the bottom says to check the sound: a university, an hour.", cap:"A short method that a learner can use when writing or checking a sentence."},
      "Here is how the questions work on a real sentence. A learner writes: *I bought book at bookstore yesterday.*",
      {ex:"book: count, singular, one particular book that the listener has not heard of. → a book\nbookstore: count, one place. Does the listener know which one? Not yet. → a bookstore\n\nSo: I bought a book at a bookstore yesterday.\n(If both people know the store near the station: ...at the bookstore.)", label:"Example"}
    ]},
    {h:"Common errors and kind explanations", body:[
      "These patterns are common for learners whose first language has no articles, such as Japanese. Each one has a reason, and the reason is the best thing to share. Give the explanation as well as the correction.",
      {table:[["Learner sentence","What is going on","A short explanation"],["*I like dog.*","In many languages, such as Japanese, the noun has no number.","“For dogs in general, English uses the plural: *I like dogs*.”"],["*I have cat.*","The count noun has no word before it.","“One cat: *a cat*. Two or more: *cats*.”"],["*He is teacher.*","Job names take no article in many languages.","“A job is a kind of person, so use *a*: *a teacher*.”"],["*I need an advice.* or *many informations*","The noun is noncount in English.","“Use *some advice* or *a piece of advice*.”"],["*The Japanese people like the rice.*","Too much *the* for a general idea.","“You mean people and rice in general: *Japanese people like rice*.”"],["*I went to the school to study.*","The place and the purpose are mixed up.","“For the purpose, no article: *go to school*.”"],["*Please open window.*","The listener can see which window.","“You both know which one: *the window*.”"]]},
      "Notice the last two rows. Some errors are *missing* articles, and some are *extra* ones. Many learners know that *the* is important and then use it too much. This is a normal stage. It shows that the learner is working on the system.",
      {tip:"Praise the correct part first: “Your idea is right. English wants a plural here.” Learners who feel safe notice patterns faster, and they take risks."},
      "Do not tell a learner that speakers of a language without articles “cannot” learn them. That is false and discouraging. They can, with time, noticing and feedback.",
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "A Japanese sentence such as 本を買いました (*Hon o kaimashita*) can mean “I bought a book,” “I bought the book” or “I bought books.” English has to choose. You can say this to a learner directly: “Japanese lets context decide. English asks you to decide.” That is not a criticism of Japanese. It just shows where the difference is.",
      "Another helpful link is *sono* (その). 「その本」 (*sono hon*) is “that book,” about a book that was mentioned or is known. It often matches English *the book*. The match is not perfect, because English *the* is also used for things like *the sun*, which Japanese does not mark."
    ]},
    {h:"Short explanations that work", body:[
      "A good explanation for articles is short enough to remember. Here are five that work, with the reasons they work.",
      {list:[
        "**A/an:** “One, and you do not know which one yet.”",
        "**The:** “We both know which one.”",
        "**No article:** “In general: plural or noncount, with no single one in mind.”",
        "**Count test:** “Can you say *two* ___? If yes, it needs *a/an* (one) or *-s* (more than one).”",
        "**Sound rule:** “Say it aloud. A vowel sound takes *an*: *an hour*, *a university*.”"
      ]},
      "Give one or two explanations at a time, with a model sentence. Then give the learner a chance to produce a sentence of their own. Corrections work best when the learner writes first and you comment, or when you repeat it back correctly in conversation, a **recast**. The learner says *I like dog*, and you answer *Oh, you like dogs? Me too.*",
      {h:"Plan what to teach"},
      {list:[
        "**First:** count and noncount, and the plural for general statements. These errors change the meaning most often.",
        "**Next:** *a* and *the* for first and second mention, and the sound rule.",
        "**Later:** zero article with institutions, names and generic *the*. These are mostly chunks.",
        "**Always:** use real texts. Show how articles behave in a news story the learner has already read."
      ]},
      "When you give feedback in writing, mark the noun and write the question that fits, such as *Count or noncount?* or *Does the reader know which one?*. The learner then does the thinking and corrects it. This builds the habit that the learner needs when nobody is there to ask. In speaking, keep corrections short and warm, and let a mistake pass when the talk is going well.",
      "For self-study, make a checklist and apply it when you proofread: for each noun, ask the three questions. Keep a notebook of chunks (*a lot of, go to school, a piece of advice, in the morning*). Use a collection of real English, such as COCA, to check a doubtful phrase and read ten lines."
    ]},
    {h:"Habits and misconceptions", body:[
      {list:[
        "**“Articles are small, so they are unimportant.”** They are among the most frequent words in English, and they carry the idea of what the listener knows. They are worth teaching, but errors rarely block understanding.",
        "**“Give the learner all the rules at once.”** A long list overwhelms. Teach the three questions first.",
        "**“Correct every missing article.”** Choose. Over-correction can silence a learner. Pick the pattern that matters for the goal.",
        "**“There is a rule for everything.”** Fixed phrases such as *in the morning* and *at night* are chunks.",
        "**“Japanese learners just need to stop translating.”** Translation helps in some places (*sono*, *wa*) and misleads in others. Explain the difference."
      ]}
    ]}
   ],
   try:[
    M("e5u9-l5-x1","A learner writes: “I have cat.” Which feedback is the best?",1,[
      ["“Wrong. You forgot the article here. Please check your grammar again.”","The article really is missing, but this feedback doesn’t help. The learner still doesn’t know which form to choose or why."],
      ["“One cat is *a cat*; more than one is *cats*. Which do you mean?”","This feedback gives the learner the reason and both options in plain words."],
      ["“English has an article rule for all nouns, so learn it.”","This feedback is too general, so the learner can’t do anything with it."],
      ["“Say *I have the cat*. That is the correct form.”","*The cat* would mean a cat that the listener already knows about."]
    ]),
    {id:"e5u9-l5-x2", type:"sort", q:"What kind of error is each learner sentence?", buckets:["Missing article or plural","Extra the","Noncount noun treated as count"], items:[
      {t:"“I like dog.”", b:0, why:"The learner means dogs in general, so the noun needs the plural: *dogs*."},
      {t:"“The life is difficult.”", b:1, why:"The learner means life in general, so there should be no article."},
      {t:"“I need an advice.”", b:2, why:"*Advice* is noncount, so it can’t have *an*: *some advice*."},
      {t:"“He is teacher.”", b:0, why:"Before a job, you need *a*: *a teacher*."},
      {t:"“She gave me many informations.”", b:2, why:"*Information* is noncount, so it has no plural."},
      {t:"“The Japanese people like the rice.”", b:1, why:"The learner means Japanese people and rice in general, so neither needs *the*: *Japanese people like rice*."}
    ]},
    {id:"e5u9-l5-x3", type:"match", q:"Match each learner error to a short explanation that a teacher could give.", pairs:[
      ["I like dog.","In general, use the plural.","With the plural *dogs*, the listener knows that you mean dogs as a kind."],
      ["He is teacher.","A job is a kind of person: use *a*.","When you say what one person’s job is, use *a* or *an* after *be*."],
      ["I need an advice.","*Advice* has no *a* and no plural.","*Advice* is noncount: use *some advice* or *a piece of advice*."],
      ["Please open window.","You both know which window: use *the*.","Both people are in the same situation, so the listener knows which window it is."],
      ["The nature is beautiful.","For nature in general, use no article.","*Nature* is noncount. With a general meaning, it takes the zero article."]
    ]},
    {id:"e5u9-l5-x4", type:"spot", q:"Tap each word or phrase that needs a **change** in this short learner paragraph (about a visit).", ask:"needs a change", parts:[
      "“Last week I visited ", {t:"the", flag:true, why:"The listener can’t know which town this is yet, so use *a*: *a small town*."}, " small town. ", {t:"A", flag:true, why:"The writer has just mentioned the town, so use *The*."}, " town has ", {t:"beautiful", flag:false, why:"Adjectives don’t change in English, so *beautiful* is fine."}, " beaches. I bought ", {t:"a souvenir", flag:false, why:"The souvenir is new to the listener, and it’s a singular count noun, so *a* is right."}, " for my mother and I heard ", {t:"a good news", flag:true, why:"*News* is noncount, so it can’t have *a*. Say *good news* or *a piece of good news*."}, " from my friend.”"
    ]},
    {id:"e5u9-l5-x5", type:"order", q:"Put these steps in a good order for checking the nouns in a piece of your own writing.", items:[
      {t:"Underline every noun in a sentence.", why:"You need to see them all before you can check them."},
      {t:"Ask: count or noncount?", why:"The answer tells you whether a singular noun needs a word before it."},
      {t:"Ask: particular, or in general?", why:"If you mean something in general, use a plural or a noncount noun with no article. If you mean something particular, go on to the next question."},
      {t:"Ask: can the listener identify it? Choose *the* or *a/an*.", why:"This question decides the article for a particular noun."},
      {t:"Check the sound for *a* or *an*, and look up any doubt in a dictionary.", why:"In this last check, you’ll catch mistakes with phrases like *a university* and *an hour*."}
    ]},
    M("e5u9-l5-x6","Which statement about learners whose first language has no articles is the most accurate?",2,[
      ["Their language has no way at all to show what the listener knows.","Languages without articles have other ways to show this, such as word order, particles or words like *that*."],
      ["They cannot learn English articles, even with practice.","These learners can learn articles if they get practice, notice them in use and receive feedback."],
      ["Their language shows what the listener knows in other ways, which can help.","These learners already know the idea. In English, a small word before the noun expresses it."],
      ["They make article errors only because they are careless.","These learners aren’t careless. The errors are a normal result of having a first language with a different grammar."]
    ]),
    {id:"e5u9-l5-x7", type:"explain", q:"Toby, who taught English in the Japanese countryside for two years and now studies Japanese linguistics, is asked by a former student: “In my first language, the word for *dog* can mean one dog or many. I wrote *I like dog* and my friend corrected it to *dogs*. But I only mean dogs in general. Why do I need an -s?” Write the explanation Toby could give.", size:"3–5 sentences", prompt:"Toby could say: …", hint:"Connect to the student’s first language and say what the plural means in English.", model:"Your idea is exactly right: you mean dogs in general. In Japanese, 犬 (*inu*) does not show number, so it works for one dog or many. English must choose, and for a general idea about a kind, it uses the plural with no article: *I like dogs*. *I like a dog* sounds odd: it suggests one dog, not dogs in general. *I like the dog* would mean one that we both know. So the -s here does not mean “many.” It says “dogs as a kind.”", points:["Agrees that the learner’s idea is right and does not blame the learner", "Links to the first language, where the noun does not show number", "Explains that English uses the plural with no article for general statements", "Says what a dog or the dog would mean"]},
    {id:"e5u9-l5-x8", type:"explain", q:"A new teacher asks: “Should I give my students a list of all the article rules?” Explain what you would suggest.", size:"3–5 sentences", prompt:"I would suggest: …", hint:"Think about memory, exceptions, and what to teach first.", model:"I would not give the whole list at first, because the rules have many exceptions and students forget them. I would start with three questions: is the noun count or noncount, is it general, and can the listener identify it? Then I would add short models, such as *a/an means one and not known yet* and *the means we both know which*. I would teach fixed phrases such as *go to school* as chunks, and give students real texts to notice articles in. I would correct the errors that change meaning first.", points:["Advises against a long list of rules at the start", "Offers a short method or three questions", "Mentions chunks and noticing in real texts", "Suggests priorities in correction"]}
   ],
   apply:{
    intro:"These tasks use short writing and a free dictionary or a search of real English. Nothing needs an account, except COCA, which is free with registration and has daily search limits.",
    tasks:[
     {t:"Write three explanations", how:[
       "Choose three of the errors in the table: for example *I like dog*, *He is teacher* and *The life is hard*.",
       "For each, write an explanation of two sentences or fewer in plain English. Include one correct example.",
       "Read your explanations aloud. Remove any word that a B1 learner might not know."
     ], write:"Error 1 and my explanation… Error 2… Error 3…"},
     {t:"Edit a short paragraph", how:[
       "Write a paragraph of five sentences about your day, as carefully as usual. Leave out the articles on purpose, or ask a friend to write one this way.",
       "Apply the three questions to every noun and add the right word.",
       "Check two doubtful phrases in COCA (english-corpora.org) or in a learner’s dictionary, and copy one example line each."
     ], write:"My paragraph before and after… the two checks…"}
    ],
    proof:"Three short explanations in plain English, and a paragraph before and after editing with the three questions."
   },
   read:[
    {book:"eling", where:"Background reading: the Syntax chapter, section “Functional categories”", note:"Use it to see articles as one part of a small closed set of grammar words."}
   ]
  }
  ],
  checkpoint:["e5u9-q03","e5u9-q07","e5u9-q11","e5u9-q14","e5u9-q18","e5u9-q22","e5u9-q26","e5u9-q29","e5u9-q33","e5u9-q36","e5u9-q40","e5u9-q43"],
  cpBank:[
   Q("e5u9-cp01","e5u9-l1",1,"Choose the correct sentence about advice.",2,[
     ["“I need an advice.”","*Advice* is noncount, so you can’t put *an* in front of it."],
     ["“I need advices.”","*Advice* is noncount, so it has no plural form."],
     ["“I need some advice.”","*Advice* is noncount, and *some* works well with noncount nouns."],
     ["“I need a advice.”","*A* is the wrong article before a vowel sound, and *advice* is noncount, so it doesn’t take *a* or *an* anyway."]]),
   Q("e5u9-cp02","e5u9-l1",2,"What is the best explanation of why *luggage* is noncount?",1,[
     ["Because you cannot count the things inside a suitcase.","You can count the things inside a suitcase. The meaning of the word doesn’t decide this."],
     ["Because English grammar treats it as one mass: no plural, no *a*.","Countability is part of the grammar of a word. If you want to count, say *a piece of luggage* or *a suitcase*."],
     ["Because it is an abstract idea, like *advice* or *news*.","You can touch *luggage*, so it’s concrete. Meaning doesn’t decide whether a noun is noncount."],
     ["Because it is noncount only in British English, and Americans say *two luggages*.","*Luggage* is noncount in both British and American English. Americans also say *two pieces of luggage* or *two bags*."]]),
   Q("e5u9-cp03","e5u9-l1",3,"A customer says “Two teas, please.” What is the best analysis?",0,[
     ["It is correct: *tea* is count here, meaning cups of tea.","The customer is ordering two servings, and a noun like *tea* is count when it means a serving."],
     ["It is an error, because *tea* is always noncount.","Many nouns for drinks become count nouns when they mean a serving."],
     ["It is wrong, because a plural noun cannot follow *two*.","A plural noun is just what you need after *two*: *two teas*, *two chairs*."],
     ["It is correct only in British English.","People order like this in both British and American English."]]),
   Q("e5u9-cp04","e5u9-l2",1,"The listener has never heard of this man. Which sentence fits?",3,[
     ["“The man called.”","You can only use *the* if the listener can identify the man."],
     ["“That man called.”","*That man* means a man the listener can see or already knows."],
     ["“Man called.”","*Man* is a singular count noun, so it needs a word such as *a* before it."],
     ["“A man called.”","*Man* is a singular count noun and he’s new to the listener, so we introduce him with *a*."]]),
   Q("e5u9-cp05","e5u9-l2",2,"Choose the phrase with the correct article.",2,[
     ["an European city","*European* begins with /j/, which is a consonant sound, so it’s *a European city*."],
     ["a honor","You don’t say the *h* in *honor*, so the word starts with a vowel sound."],
     ["an honor","The sound decides which article you use, and *honor* starts with a vowel sound."],
     ["an useful tip","*Useful* begins with /j/, which is a consonant sound, so it’s *a useful tip*."]]),
   Q("e5u9-cp06","e5u9-l2",3,"Priya says: “I told her about the problem.” The listener has never heard of this problem. What is the most helpful comment?",2,[
     ["It is correct, because Priya knows which problem she means.","Priya knows which problem she means, but that isn’t enough. The listener must be able to identify it."],
     ["Use *a problem*, because *problem* is a negative word.","It doesn’t matter whether a word is negative. The article depends on what the listener knows."],
     ["Use *a problem*, because the listener cannot identify which problem.","You choose the article for your listener. *The problem* only works when the listener knows which one you mean."],
     ["Use no article, because the problem is new information.","*Problem* is a singular count noun, so it needs a word before it."]]),
   Q("e5u9-cp07","e5u9-l3",1,"Which sentence makes a general statement about students?",2,[
     ["“The students are late.”","*The students* means particular students, not students in general."],
     ["“My students are late.”","*My students* means the speaker’s own students, so they’re particular people."],
     ["“Students need sleep.”","A plural noun with no article has a general meaning. A noncount noun with no article works the same way."],
     ["“A student is outside.”","This sentence is about one particular student who is outside."]]),
   Q("e5u9-cp08","e5u9-l3",2,"What is the difference between *go to school* and *go to the school*?",0,[
     ["*Go to school* means studying; *go to the school* means the building.","The article changes the meaning here. Without *the*, *school* means the activity, and with *the*, it means the building."],
     ["There is no difference; both mean going there to study.","The two phrases mean different things. With *the*, the noun names the building."],
     ["*Go to school* is British, and *go to the school* is the American form.","People use both phrases in British and in American English."],
     ["*Go to the school* is used only by teachers and parents.","Anyone can say *go to the school*, for example a visitor."]]),
   Q("e5u9-cp09","e5u9-l3",3,"A British friend says “My grandfather is in hospital.” What does this tell you?",3,[
     ["He works at a hospital as a nurse or a doctor.","*In hospital* means that somebody is a patient. It doesn’t mean that they work there."],
     ["He is visiting a friend who is a patient there.","If he were visiting someone, your friend would say *at the hospital* or *visiting the hospital*."],
     ["The grammar is wrong, so he must mean *in a hospital*.","*In hospital* is normal British English, so there’s no mistake."],
     ["He is a patient; an American would say *in the hospital*.","The phrase means the same thing in both countries, but the British leave out *the*."]]),
   Q("e5u9-cp10","e5u9-l4",1,"Which word goes with a noncount noun such as *money*?",1,[
     ["many","*Many* goes with plural count nouns, and *money* is noncount."],
     ["much","*Much* goes with noncount nouns, so you can say *much money*."],
     ["several","*Several* only goes with plural count nouns."],
     ["a few","*A few* only goes with plural count nouns."]]),
   Q("e5u9-cp11","e5u9-l4",2,"Which sentence expresses a **positive** view of a small number?",0,[
     ["“We have a few seats left.”","*A few* sounds positive, because it tells you that there are some seats."],
     ["“We have few seats left.”","*Few* has a negative feeling. It suggests that there aren’t enough seats."],
     ["“We have little seats left.”","*Little* goes with noncount nouns, but *seats* is a plural count noun."],
     ["“We have much seats left.”","*Much* doesn’t go with a plural count noun like *seats*."]]),
   Q("e5u9-cp12","e5u9-l5",2,"A learner writes: “I want to buy a new furnitures for my room.” Which feedback is the most helpful?",2,[
     ["“Wrong. Look at your grammar again and rewrite the sentence.”","The learner doesn’t find out what’s wrong, so they can’t fix it or avoid it next time."],
     ["“Change *a* to *the*, and keep the rest: *the new furnitures* for my room.”","*The* doesn’t solve the problem. *Furniture* still has no plural, and the listener doesn’t know which furniture is meant."],
     ["“Good idea. *Furniture* has no *a* or plural: say *some new furniture*.”","This feedback praises the idea, explains what type of noun *furniture* is and shows a correct example."],
     ["“You can’t count furniture, so it has no plural form.”","The reason is wrong, because you can count chairs and tables. *Furniture* is only noncount because of English grammar."]])
  ],
  bank:[
   /* ---- Lesson 1: count and noncount ---- */
   Q("e5u9-q01","e5u9-l1",1,"What does it mean to say that a noun is **noncount**?",1,[
     ["It names something that nobody can count, such as sand or rain.","You can count pieces of furniture, but *furniture* is still a noncount noun. It’s a fact about grammar."],
     ["It has no plural in that sense and does not take *a/an*.","These are the grammar tests for a noncount noun. Its meaning doesn’t tell you."],
     ["It usually names a liquid or a substance, such as water or milk.","*Furniture* and *advice* aren’t liquids or substances, but they’re noncount too."],
     ["It names an abstract idea, such as love, rather than an object.","*Rice* and *luggage* are concrete things, but they’re noncount too."]]),
   Q("e5u9-q02","e5u9-l1",1,"Which of these is a **noncount** noun?",3,[
     ["suitcase","You can say *a suitcase* and *two suitcases*, so this is a count noun."],
     ["suggestion","You can say *a suggestion* and *two suggestions*, so this is a count noun."],
     ["answer","You can say *an answer* and *two answers*, so this is a count noun."],
     ["furniture","*Furniture* has no plural, and you can’t put *a* in front of it."]]),
   Q("e5u9-q03","e5u9-l1",1,"Which sentence is correct?",2,[
     ["“She gave me many advices.”","*Advice* has no plural, so *advices* isn’t possible."],
     ["“She gave me an advice.”","*Advice* is noncount, so it doesn’t take *a* or *an*."],
     ["“She gave me some advice.”","*Some* goes well with noncount nouns such as *advice*."],
     ["“She gave me two advice.”","If you want to use a number, you need a unit noun: *two pieces of advice*."]]),
   Q("e5u9-q04","e5u9-l1",2,"How can you count *furniture*?",0,[
     ["Use a unit noun: *two pieces of furniture*.","You can count the unit noun *pieces*, and *of* connects it to the mass noun *furniture*."],
     ["Add *-s*: *furnitures*.","*Furniture* has no plural, so you can’t add *-s*."],
     ["Use *a*: *a furniture*.","*A furniture* isn’t standard English."],
     ["You cannot count it in English, even with a number.","You can count furniture if you use a unit noun or name the single items."]]),
   Q("e5u9-q05","e5u9-l1",2,"Which pair shows *experience* used in a noncount and a count sense?",1,[
     ["“Two experiences” and “three experiences”","*Experiences* is plural in both phrases, so both of them are count uses."],
     ["“ten years of experience” and “an amazing experience”","*Ten years of experience* is about skill that somebody builds over time. *An amazing experience* is one event."],
     ["“an experience” and “a experience”","*A experience* has the wrong article, and neither phrase shows a noncount sense."],
     ["“more experience” and “too much experience”","*Experience* is noncount in both phrases."]]),
   Q("e5u9-q06","e5u9-l1",2,"Why is “The news are bad” wrong?",2,[
     ["*News* is a verb here, so it cannot be the subject.","*News* is a noun, so it can be the subject."],
     ["*News* is plural, so the problem is the article *the*.","*News* ends in *-s*, but it’s singular and noncount. There’s no problem with *the*."],
     ["*News* is noncount and takes a singular verb: *The news is bad*.","The *-s* at the end of *news* isn’t a plural ending, so the verb is singular."],
     ["It is correct in British English, but not in American English.","British speakers also say *The news is bad*."]]),
   Q("e5u9-q07","e5u9-l1",2,"A customer in a café says “Two coffees, please.” What does *coffees* mean?",1,[
     ["Two kinds of beans only.","When someone orders *coffees* in a café, they usually mean cups."],
     ["Two cups or servings of coffee.","The customer wants two servings. When a drink noun means a serving, you can count it."],
     ["It is a mistake.","This is a normal way to order in English."],
     ["Two stores that sell coffee.","*Coffees* would only mean that in a very different context."]]),
   Q("e5u9-q08","e5u9-l1",3,"Kaito writes: “I bought two furnitures.” What is the best correction and reason?",3,[
     ["“I bought two furniture.” Remove the *s* only, because *two* already shows the number.","*Furniture* is noncount, so a number still can’t go directly in front of it."],
     ["“I bought a furniture.” Singular is fine.","*Furniture* is noncount, so it doesn’t take *a*."],
     ["“I bought many furnitures.” *Many* fixes it.","*Furniture* has no plural, so *furnitures* is still wrong after *many*."],
     ["“I bought two pieces of furniture.” A unit noun carries the number.","You can count *pieces*, so the number goes with that word."]]),
   Q("e5u9-q09","e5u9-l1",3,"Which statement about US and UK English is correct?",2,[
     ["*Luggage* is count in the US and noncount in the UK, so Americans say *two luggages*.","*Luggage* is noncount in both the US and the UK."],
     ["*Accommodation* is plural-only in the UK.","In British English, *accommodation* is noncount. The plural *accommodations* is common in American English."],
     ["*Accommodation* is noncount in the UK; *accommodations* is common in the US.","This is a well-known difference between British and American English."],
     ["*Mail* is count in the US.","*Mail* is noncount in the US."]]),
   /* ---- Lesson 2: a, an, the ---- */
   Q("e5u9-q10","e5u9-l2",1,"What does *the* tell the listener?",0,[
     ["“You can identify which one I mean.”","*The* depends on what the listener knows."],
     ["“This is an important thing.”","A thing doesn’t need to be important to take *the*."],
     ["“I am sure about it.”","*The* doesn’t show how sure the speaker is."],
     ["“There is only one in the world.”","You can use *the* because there’s only one of something, but that’s just one of several reasons."]]),
   Q("e5u9-q11","e5u9-l2",1,"Which indefinite article goes before *university*?",1,[
     ["an","*University* starts with /j/, which is a consonant sound, so *an* doesn’t fit."],
     ["a","*University* starts with a vowel letter, but the first sound is /j/, a consonant."],
     ["either *a* or *an*","The first sound of *university* is /j/, so only *a* fits."],
     ["No article is possible.","*University* is a singular count noun, so it needs a determiner."]]),
   Q("e5u9-q12","e5u9-l2",1,"Which phrase is correct?",3,[
     ["a hour","You don’t say the *h* in *hour*, so the word starts with a vowel sound."],
     ["a honest person","You don’t say the *h* in *honest*, so *a* comes before a vowel sound here."],
     ["an university","*University* starts with a consonant sound, so *an* doesn’t fit."],
     ["an hour","The *h* is silent, so *hour* starts with a vowel sound."]]),
   Q("e5u9-q13","e5u9-l2",2,"“We rented a house. The kitchen was large.” Why *the kitchen*?",2,[
     ["Because kitchens are unique, so every kitchen takes *the*.","A house usually has one kitchen, but there’s no general rule that kitchens take *the*. It works here because of the link to *a house*."],
     ["Because the speaker likes the kitchen and wants to stress it.","The article doesn’t depend on what the speaker likes."],
     ["Because a house has a kitchen, so the listener can identify it.","You mention the house, and the listener knows that houses have kitchens. This is called an associated or bridging use."],
     ["Because it is the second sentence, and later nouns take *the*.","*Kitchen* is a new noun here, and a new noun doesn’t take *the* just because it comes later."]]),
   Q("e5u9-q14","e5u9-l2",2,"Which is the best reason for *the* in “Could you pass the salt?”",0,[
     ["Both people can see the salt on the table.","The two people share the situation, so the listener knows which salt is meant."],
     ["*Salt* is a noncount noun, so it always takes *the*.","Noncount nouns can take *the* or no article, so this can’t be the reason."],
     ["The salt was mentioned earlier in the conversation.","Nothing in the question tells you that somebody mentioned the salt before."],
     ["The speaker is the host, so the salt is hers.","It doesn’t matter who owns the salt. That has no effect on the article."]]),
   Q("e5u9-q15","e5u9-l2",2,"Which sentence uses *a* to classify?",1,[
     ["“I saw a film last night.”","Here *a* introduces something new, a film the listener doesn’t know about yet."],
     ["“She is a nurse.”","*A nurse* tells you what kind of person she is."],
     ["“I go twice a week.”","Here *a* means “per”: two times per week."],
     ["“A man called.”","Here *a* introduces a new person to the listener."]]),
   Q("e5u9-q16","e5u9-l2",2,"How is *the* said before *hour*?",2,[
     ["/ðə/","We say /ðə/ before a consonant sound, but *hour* starts with a vowel sound."],
     ["/θə/","*The* starts with the sound /ð/, so nobody says it like this."],
     ["/ði/","*Hour* starts with a vowel sound, so we say /ði/ in *the hour*."],
     ["/ðiː/ only","/ðiː/ is the strong form in SSBE, for emphasis or before a pause. Before a vowel sound, people usually say /ði/."]]),
   Q("e5u9-q17","e5u9-l2",3,"Hana says: “I know my friend well, so I will say *I met the friend of mine*.” What is the best reply?",3,[
     ["She is correct. If the speaker knows the friend well, *the* is the right article.","Hana knows her friend well, but that isn’t enough for *the*."],
     ["She should say *I met friend of mine*.","*Friend* is a singular count noun, so it needs a determiner."],
     ["She should say *I met an friend of mine*.","*Friend* starts with a consonant sound, so the article is *a*, not *an*."],
     ["She should say *I met a friend of mine*: the listener cannot tell which friend.","Hana has to think about what her listener knows. The listener has no idea which friend she met."]]),
   Q("e5u9-q18","e5u9-l2",3,"A customer holds up a jacket and tells a salesclerk: “I want to return the jacket.” Nobody has mentioned it before. Is *the* correct?",1,[
     ["No. It is the first mention, so the customer needs *a jacket*.","First mention is only one of the tests. Here the salesclerk can see which jacket the customer means."],
     ["Yes. The salesclerk can see which jacket, so it is a shared situation.","The customer is holding the jacket up, so the salesclerk can identify it from the situation."],
     ["Yes, because the jacket belongs to the customer.","It doesn’t matter who owns the jacket. The listener must be able to identify it."],
     ["No. *The* is only for things mentioned earlier in the talk.","*The* has other uses too. It works in a shared situation, for unique things and for things that are made specific."]]),
   /* ---- Lesson 3: zero article, generic, institutions ---- */
   Q("e5u9-q19","e5u9-l3",1,"Which noun phrase usually gives a **general** meaning?",2,[
     ["the books","*The books* means particular books that the listener can identify."],
     ["my cat","*My cat* is one particular cat, not cats in general."],
     ["books","A plural noun with no article usually has a general meaning."],
     ["a book","*A book* usually means just one book."]]),
   Q("e5u9-q20","e5u9-l3",1,"Which sentence is a general statement?",1,[
     ["“The water is cold.”","*The water* means particular water, for example the water in one pool."],
     ["“Water is essential for life.”","*Water* is a noncount noun with no article here, so the sentence is about water in general."],
     ["“A water is on the table for you.”","*A water* means one serving of water, and this one is in a particular place."],
     ["“I drank the water.”","*The water* means particular water that somebody drank."]]),
   Q("e5u9-q21","e5u9-l3",1,"Which name needs *the*?",3,[
     ["Japan","Most names of countries take no article, and *Japan* is one of them."],
     ["Mount Fuji","The name of a single mountain takes no article."],
     ["Lake Biwa","The name of a single lake takes no article."],
     ["Philippines","*Philippines* is a plural name, and plural names take *the*: *the Philippines*."]]),
   Q("e5u9-q22","e5u9-l3",2,"What is the difference between “Cats are mammals” and “The cat is a mammal”?",0,[
     ["Both are general. The second is more formal or scientific.","Both sentences can talk about all cats, but they belong to different registers."],
     ["The first is general and the second is about one cat.","*The cat* can also mean cats in general, for example in science writing."],
     ["The second is wrong, because *cat* needs no article.","This is standard English. *The* with a singular noun can name a whole class."],
     ["There is no difference in any context.","The two sentences belong to different registers, so there is a difference."]]),
   Q("e5u9-q23","e5u9-l3",2,"Which sentence is a definition of any one member of a class?",2,[
     ["“The triangle is on the board.”","*The triangle* is one particular triangle on the board."],
     ["“Triangles on the board are red.”","This sentence is only about the triangles on the board, so they’re particular ones."],
     ["“A triangle has three sides.”","*A* with a singular noun can define any one member of a class."],
     ["“Triangle has three sides.”","*Triangle* is a singular count noun, so it needs a determiner."]]),
   Q("e5u9-q24","e5u9-l3",2,"Why is “The life is hard” unusual when it is a general statement?",1,[
     ["*Life* is a count noun here, so it needs *a*: *A life is hard*.","In this sense, *life* is noncount. *A life is hard* sounds odd."],
     ["A general statement with a noncount noun usually has no article.","*Life* is noncount in this sense, so say *Life is hard* when you mean life in general."],
     ["*Is* should be *are*, because *life* is plural here.","*Life* is singular, so *is* is the right verb form."],
     ["*The* cannot go with a noncount noun in any sentence.","*The* can go with a noncount noun when the noun is specific, as in *the life of a sailor*."]]),
   Q("e5u9-q25","e5u9-l3",2,"What does *I went to the church* suggest?",0,[
     ["I visited the building, not for worship.","With *the*, *church* means the building."],
     ["I went to worship.","If you went there to worship, you’d say *went to church*."],
     ["I am staying inside a church at the moment.","The sentence says that I went there. It doesn’t say that I’m there now."],
     ["I went to many churches.","*The church* is singular, so it’s only one church."]]),
   Q("e5u9-q26","e5u9-l3",3,"A British writer says “Her son goes to university.” What would an American writer more naturally say?",3,[
     ["“Her son goes to the university.”","An American could say this about one particular university, but it isn’t the usual idiom."],
     ["“Her son goes to a university.”","An American could say this, but it’s less usual."],
     ["“Her son goes to universities.”","*Universities* is plural, so this sentence means something different."],
     ["“Her son goes to college.”","Americans usually say *go to college* for this."]]),
   Q("e5u9-q27","e5u9-l3",3,"Mariya hears *at night* and *in the morning* and asks for the rule. What is the best answer?",1,[
     ["There is a clear logical rule about time words that she should memorize.","There’s no logical rule that Mariya could memorize."],
     ["It is a fixed habit of the language, so learn the phrases as chunks.","Phrases like these are called chunks. You’ll do better if you learn each one as a whole than if you look for a rule."],
     ["*At night* is wrong and should be *in the night*.","*At night* is correct, and it’s the normal phrase."],
     ["British and American speakers differ in every case.","British and American speakers use the same phrases here. They do differ with *at the weekend* and *on the weekend*."]]),
   /* ---- Lesson 4: quantifiers ---- */
   Q("e5u9-q28","e5u9-l4",1,"Which quantifier goes with a **singular count** noun?",2,[
     ["many","*Many* goes with plural nouns."],
     ["much","*Much* goes with noncount nouns."],
     ["each","You say *each student*, for example, with a singular count noun."],
     ["a few","*A few* goes with plural nouns."]]),
   Q("e5u9-q29","e5u9-l4",1,"Which sentence is correct?",3,[
     ["“There is many water.”","*Water* is noncount here, so it doesn’t go with *many*."],
     ["“There are much people.”","*People* is a plural count noun, so it doesn’t go with *much*."],
     ["“There is a few water.”","*A few* needs a plural count noun, and *water* is noncount here."],
     ["“There is a little water.”","*Water* is noncount here, so *a little* fits."]]),
   Q("e5u9-q30","e5u9-l4",1,"What does *a few* suggest, compared with *few*?",1,[
     ["A larger number than *few*, and a negative feeling.","*A few* has a positive feeling, not a negative one."],
     ["Some, with a positive feeling. *Few* feels negative.","The little word *a* changes the speaker’s attitude from negative to positive."],
     ["Exactly three, no more and no fewer.","*A few* doesn’t mean a fixed number."],
     ["The same meaning as *few*, but more formal.","*A few* and *few* differ in feeling. One isn’t more formal than the other."]]),
   Q("e5u9-q31","e5u9-l4",2,"Which sentence uses *some* correctly?",0,[
     ["“Would you like some tea?”","We normally use *some* when we offer something."],
     ["“I don’t have some tea.”","In a negative sentence, we normally use *any*."],
     ["“Do you have some of tea?”","After *some of*, you need a determiner and a known set, such as *some of the tea*."],
     ["“She left without some money.”","We use *any* after *without*: *without any money*."]]),
   Q("e5u9-q32","e5u9-l4",2,"In which sentence does *any* mean “it does not matter which”?",2,[
     ["“I don’t have any questions.”","Here *any* goes with the negative *don’t*."],
     ["“Do you have any questions?”","Here *any* is part of a neutral question."],
     ["“Any day is fine for me.”","The speaker is free on all days, so you can choose. This is called the free-choice meaning."],
     ["“If you have any problems, call me.”","Here *any* comes after *if*, and it doesn’t offer a choice."]]),
   Q("e5u9-q33","e5u9-l4",2,"Which sentence sounds the most natural in everyday conversation?",1,[
     ["“There is much milk in the fridge.”","*Much* sounds stiff in a plain positive statement. In conversation, say *a lot of milk*."],
     ["“Is there much milk left?”","*Much* is common in questions and in negative sentences."],
     ["“There aren’t many milk left.”","*Milk* is noncount, so it doesn’t go with *many*."],
     ["“Is there a few milk left?”","*A few* goes with plural count nouns, but *milk* is noncount. Say *a little milk*."]]),
   Q("e5u9-q34","e5u9-l4",2,"What is the difference between *each* and *every*?",3,[
     ["*Each* goes with noncount nouns, and *every* with count nouns.","Both *each* and *every* go with singular count nouns."],
     ["*Every* takes a plural verb, and *each* takes a singular verb.","Both *each* and *every* take a singular noun and a singular verb."],
     ["There is no difference; they mean the same thing.","The two words don’t mean quite the same. *Each* looks at individuals, and *every* looks at the whole group."],
     ["*Each* looks at individuals one by one; *every* looks at the whole group.","*Each student* makes you think of the students one by one. *Every student* means all of them together."]]),
   Q("e5u9-q35","e5u9-l4",3,"A student writes “the my book.” Which explanation is best?",2,[
     ["*Book* needs a plural after two determiners, so write *the my books*.","*Book* is fine in the singular. The problem is that the student used two determiners."],
     ["*My* must come first: *my the book*.","*The* and *my* are both central determiners, and they can’t go together in either order."],
     ["*The* and *my* are both central determiners, so use one: *my book*.","The student should drop one of them. Another option is an *of* pattern, such as *one of my books*."],
     ["It is correct, but only in formal writing.","*The my book* isn’t standard, not even in formal writing."]]),
   Q("e5u9-q36","e5u9-l4",3,"Sione says: “Few people came, but a few of them stayed to help.” What is the best reading?",0,[
     ["*Few* sounds disappointed about how many came; *a few* sounds positive.","Sione changes the attitude by adding *a*. The number of people is small both times."],
     ["Sione contradicts himself, because *few* and *a few* mean exactly the same.","*Few* and *a few* show different attitudes, so Sione doesn’t contradict himself."],
     ["Both phrases mean that nobody came and nobody stayed.","Neither *few* nor *a few* means zero."],
     ["*Few* is a grammar mistake here; it should be *a few*.","*Few* and *a few* are both standard. *Few* fits here because Sione is disappointed."]]),
   /* ---- Lesson 5: explaining ---- */
   Q("e5u9-q37","e5u9-l5",1,"A learner’s first language has no articles and no plural on nouns. Which two choices does English ask for that the learner’s language does not?",1,[
     ["Whether the noun is a subject or an object, and its gender.","English nouns don’t change their form for subject, object or gender."],
     ["Whether the noun is one or more, and whether the listener can identify it.","In English, you have to choose between a plural and *a/an*, and between *the* and no *the*."],
     ["Whether the thing is concrete or abstract, and whether it is important.","Neither of these decides the article. It depends on countability and on what the listener knows."],
     ["Whether the speaker knows the thing, and whether it can be counted in the world.","The article depends on what the listener knows, not the speaker. Countability is a fact about grammar, not about the world."]]),
   Q("e5u9-q38","e5u9-l5",1,"Which three questions help a learner choose an article?",2,[
     ["Past or present tense? Singular or plural verb? Formal or informal style?","These questions are about verbs and style, so they won’t help you choose an article."],
     ["Noun or verb? Open or closed? Count or mass?","These questions mix in other grammar topics, such as open and closed word classes."],
     ["Count or noncount? Particular or general? Can the listener identify it?","If you ask yourself these three questions, you can choose the article for most noun phrases."],
     ["Which letter? How many syllables? What stress?","These questions are about spelling and sound, so they won’t help you choose an article."]]),
   Q("e5u9-q39","e5u9-l5",1,"Which sentence is most likely an over-use of *the* by a learner?",3,[
     ["“I saw a film.”","This sentence is fine. *Film* is singular and new to the listener, so *a* is right."],
     ["“She is a teacher.”","This sentence is fine. We use *a* when we name one person’s job."],
     ["“Please close the door.”","This sentence is fine when both people know which door is meant."],
     ["“The honesty is important.”","*Honesty* is a general idea, so it doesn’t need an article: *Honesty is important*."]]),
   Q("e5u9-q40","e5u9-l5",2,"A learner writes: “My brother is engineer.” What is the best kind explanation?",1,[
     ["“You forgot the article. Please check it again.”","The article is missing, but this comment gives no reason, so it won’t help the learner next time."],
     ["“A job names a kind of person, so add *an*: *an engineer*.”","The learner gets a reason and a correct example. It’s *an* because *engineer* starts with a vowel sound."],
     ["“Some learners can never use articles, so don’t worry.”","This comment isn’t true, and it would discourage the learner."],
     ["“Use *the*, because he is your own brother.”","*The engineer* would mean an engineer that the listener already knows about."]]),
   Q("e5u9-q41","e5u9-l5",2,"A learner’s first language has no articles and does not mark plural. Why is *I bought book* a problem in English?",0,[
     ["English must choose *a book*, *the book* or *books*.","The learner’s first language leaves this to the context, but in English you have to choose one of the forms."],
     ["*Bought* is the wrong form of the verb here.","*Bought* is the correct past form. The problem is in the noun phrase."],
     ["*Book* must come before the verb in English.","In English, the object comes after the verb: *I bought a book*."],
     ["English uses *the* before every object noun.","*The* is only one of the choices. If the book is new to the listener, use *a*."]]),
   Q("e5u9-q42","e5u9-l5",2,"Which approach is the best for most learners at first?",2,[
     ["Give a long list of all the article rules on the first day.","A full list is too long for the first day, and the rules have exceptions."],
     ["Correct every article error in every sentence the learner writes.","If you correct every error, some learners may stop speaking or writing."],
     ["Teach a short method, use real texts, and fix meaning errors first.","Learners can use a short method right away. They also see real texts, and you correct the most important errors first."],
     ["Ignore articles completely until the learner reaches an advanced level.","Articles matter in careful writing, and learners form habits early."]]),
   Q("e5u9-q43","e5u9-l5",2,"A student writes: “Every day I go to the school to study.” What is the best short explanation?",1,[
     ["“Use *a*: *I go to a school to study*.”","*A school* means some school that the listener doesn’t know. It doesn’t tell you that the student goes there to study."],
     ["“For the purpose, no article: *I go to school*.”","Without an article, *school* means the activity of studying."],
     ["“*School* is noncount, so it never takes *the*.”","*School* can take *the* when you mean the building, as in *I went to the school to meet the principal*."],
     ["“Use the plural: *I go to schools to study*.”","*Schools* means more than one school, and the student doesn’t mean that."]]),
   Q("e5u9-q44","e5u9-l5",3,"Toby’s former student wrote “I like dog” and asks why the plural is needed. What is the best part of a good answer?",3,[
     ["“English grammar requires it, so just learn the rule.”","The student asked for a reason, and this answer doesn’t give one."],
     ["“Because you made a mistake, so be more careful.”","The student wants to understand the plural, and this answer doesn’t help."],
     ["“Because your first language is different, so English is hard for you.”","The first language may play a part, but the answer isn’t complete. It doesn’t say what the plural means."],
     ["“Your meaning is right. English uses the plural for dogs as a kind.”","This answer first tells the student that the idea is good, and then it gives the reason for the plural."]]),
   Q("e5u9-q45","e5u9-l5",3,"A learner is checking the articles in a text. For “The life is hard”, the learner decides that the idea is general. What is the correct sentence?",2,[
     ["“A life is hard.”","*A life is hard* sounds odd as a general statement."],
     ["“The lives is hard.”","*The lives* is the wrong noun phrase here, and *is* doesn’t agree with it."],
     ["“Life is hard.”","*Life* is a noncount noun here, and the idea is general, so it takes no article."],
     ["“Lifes are hard.”","The plural of *life* is *lives*, and the noun is noncount here anyway."]])
  ],
  codex:[
   {id:"countability-english", title:"Count and noncount nouns in English", aka:["countable and uncountable nouns","mass nouns","unit nouns"], tags:["grammar","nouns"],
    summary:"Whether a noun is count or noncount is a grammar fact about the word or sense, shown by a/an, plural -s and much or many.",
    levels:{
     starter:[
      "English nouns come in two main groups. A **count noun** can be one or many: *a chair, two chairs*. A **noncount noun** (also called mass or uncountable) has no plural and takes no *a/an*: *furniture, advice, rice*.",
      "The group is a fact about English grammar, not about the world. You can count pieces of furniture, but the word *furniture* is still noncount. French *information* has a plural, but English *information* does not.",
      "Use three tests. Can it follow *a/an*? Does it take plural *-s*? Does it go with *many* (count) or *much* (noncount)?",
      "To count a noncount noun, use a unit noun: *a piece of advice, two pieces of furniture, a loaf of bread, a glass of water*. Many nouns belong to both groups with different senses: *coffee* (the drink) and *a coffee* (a cup), *experience* (skill) and *an experience* (an event).",
      {key:"Test the word and the sense. Use a unit noun to count a noncount noun."}
     ],
     builder:[
      "Linguists use the terms *count* and *noncount* (or mass). The tests are grammatical. A singular count noun needs a determiner (*a chair, my chair*), takes plural *-s*, and goes with *many, few, several*. A noncount noun goes with *much, little, a little*, takes a singular verb, and has no plural.",
      {table:[["Type","Examples","Notes"],["Count","*chair, idea, answer, suitcase*","*a/an*, plural, *many*"],["Noncount (abstract)","*advice, information, knowledge, evidence, progress, news*","unit noun: *a piece of*"],["Noncount (collective)","*furniture, luggage, equipment, mail, clothing*","unit noun: *an item of, a piece of*"],["Noncount (substance)","*water, rice, bread, milk*","container or portion: *a glass of, a loaf of*"],["Both","*coffee, experience, time, work, paper, glass, hair*","check the sense in a dictionary"]]},
      "Dictionaries label each sense: the Cambridge Dictionary uses [C] and [U]. Common patterns for nouns that are both are **serving** (*a coffee*), **kind** (*three cheeses*), **object from material** (*a glass, an iron*) and **event or example** (*an experience, a success*).",
      "Some nouns look plural but are noncount (*news, physics*), and some have only a plural form (*clothes, scissors, jeans*). The word *clothing* is noncount, and *clothes* is plural.",
      "There are US and UK differences: British *accommodation* is noncount, while American English often uses the plural *accommodations*. Both varieties treat *luggage* and *information* as noncount. For *less* and *fewer*, traditional guidance gives *fewer* with count nouns and *less* with noncount nouns."
     ],
     pro:[
      "Countability is a property of **senses** of lexical items, and it is partly arbitrary. Collective noncount nouns such as *furniture* and *luggage* are sometimes called **fake mass** or **superordinate** nouns, because they group a set of different count items. The arbitrariness shows across languages: *furniture* is noncount in English but a count noun in many others, and Japanese nouns are not marked for number and are counted with classifiers.",
      "Many analyses treat the noun *coffee* in *two coffees* as a derived count sense, sometimes called the **packaging** or **universal packager** use: a mass noun is turned into a count noun meaning a portion. The reverse, the **universal grinder** use, turns a count noun into a mass noun meaning the stuff: *There is dog all over the road.* These processes are productive but have limits and varied acceptability.",
      "Determiners test countability and their patterns have some exceptions: *a lot of* and *some* go with both, *much* is restricted to certain contexts (see the quantifiers entry), and *less* with count nouns is common in speech. Evidence from a large, balanced collection of real English shows how often a noun appears with a plural or with *a/an*, which helps to decide borderline cases such as *research* (*researches* is rare) and *accommodation*.",
      "The Semantics chapter of *Essentials of Linguistics* discusses countability in terms of boundedness: count nouns name bounded units, and mass nouns name unbounded stuff. It also says that each noun’s status is stored in the lexicon and that speakers can shift it. Boundedness does not predict every case: *furniture* names bounded items but is noncount."
     ]},
    related:["articles-english","quantifiers-english","word-classes-english"], read:[{book:"eling", where:"The Semantics chapter, section “Countability”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"},{t:"Cambridge Dictionary", url:"https://dictionary.cambridge.org/"},{t:"Merriam-Webster", url:"https://www.merriam-webster.com/"}], checked:"2026-11"},
   {id:"articles-english", title:"The articles a, an and the", aka:["definite and indefinite articles","definiteness"], tags:["grammar","articles","determiners"],
    summary:"The tells the listener whether they can identify the noun: the means yes, a/an means not yet, and no article is used for general plural and noncount nouns.",
    levels:{
     starter:[
      "English has two articles. **The** is the definite article: the listener can identify the noun. **A/an** is the indefinite article: one of a group, not yet identified. A noun with no article at all can also carry a meaning: a general one.",
      "Use *the* when the noun was mentioned before (*I bought a hat. The hat was cheap.*), when it is clear from the situation (*Please close the door*), when it is unique (*the sun*), or when the rest of the phrase points to one (*the girl who called*).",
      "Use *a/an* for a new singular count noun (*A man called*) and to say what kind of thing something is (*She is a nurse*). The choice of *a* or *an* depends on the **sound** of the next word: *a university, an hour*.",
      "What matters is the **listener’s** knowledge, as the speaker imagines it, not how important the thing is or how well the speaker knows it.",
      {key:"*The* means you can identify it. *A/an* means one that is not identified yet. No article means a general plural or noncount noun."}
     ],
     builder:[
      "A noun phrase is **definite** when the speaker expects the listener to identify its referent. Reasons include previous mention, shared situation, uniqueness in the context, and specification by modifiers (*the end of the film*). There are also bridging uses: *We stayed at a hotel. The receptionist was kind.*",
      "*A/an* has three main uses: introducing (*There is a message for you*), classifying (*She is a nurse*) and *per* (*twice a week*). It goes only with singular count nouns. Plural and noncount nouns have *the* or no article.",
      {table:[["Phrase","Pronunciation of the article","Reason"],["*a university*","/ə/","starts with /j/"],["*an hour*","/ən/","silent *h*, vowel sound"],["*the hour*","/ði/","vowel sound"],["*the book*","/ðə/","consonant sound"],["*an MRI*","/ən/","letter name *em*"]]},
      "Variation: Americans say *an herb* (no /h/), and British speakers say *a herb*. *A historic* is far more common today, but *an historic* is still found in formal writing and speeches.",
      "Japanese has no articles, but it marks known and new information with particles (*wa*, *ga*) and demonstratives (*sono*). The match is rough."
     ],
     pro:[
      "Descriptive grammars treat *the* as a determiner that marks **definiteness**, an area of semantics and pragmatics. Definiteness is not the same as specificity. *A* can introduce a specific referent that the listener cannot identify (*I met a man who knows you*), and *the* can occur with a non-specific description (*the winner will get a prize*).",
      "Uniqueness and familiarity both feature in theories. Uniqueness says the speaker presupposes exactly one thing that fits the description. Familiarity says the thing is already in the shared discourse. Bridging examples and *the best answer* show that neither explains every case alone, and many descriptions combine them.",
      "*The* also marks **generic** reference with singular nouns (*The tiger is endangered*), and appears in the *the + adjective* pattern for groups (*the elderly*). Fixed phrases and institutions (*go to school*, *in hospital*) are usually treated as lexicalized chunks with variation between varieties.",
      "Second language research reports that learners whose first language has no articles often use *the* and *a* with varied accuracy for a long time, and that errors of omission and of misuse of *the* are both common. Treat this as general background: individual learners vary widely, and good feedback uses explanation, noticing and practice with real texts."
     ]},
    related:["countability-english","generic-reference-english","articles-japanese-speakers"], read:[{book:"eling", where:"The Syntax chapter, section “Functional categories”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"},{t:"Cambridge Dictionary", url:"https://dictionary.cambridge.org/"},{t:"Merriam-Webster", url:"https://www.merriam-webster.com/"}], checked:"2026-11"},
   {id:"generic-reference-english", title:"General statements, zero article and institutions", aka:["generic reference","zero article","go to school"], tags:["grammar","articles"],
    summary:"A plural or noncount noun with no article makes a general statement. The cat is and A cat is are other generic forms, and institution nouns drop the article for their purpose.",
    levels:{
     starter:[
      "When a plural or noncount noun has no article, the meaning is usually **general**: *Cats are independent. Water is essential. Honesty matters.* Add *the* and the meaning becomes particular: *The cats are on my bed.*",
      "A singular noun can also be general. *The cat is a mammal* is formal or scientific. *A cat is a mammal* defines any one member. *Cats are mammals* is the most common.",
      "Some noun phrases take no article for regular reasons: most names (*Japan, Mount Fuji*), meals (*have breakfast*), transport with *by* (*by bus*), and times (*at night*). Some take *the*: *the Alps, the Pacific, the Philippines*.",
      "Institution nouns such as *school, church, bed, work* and *prison* take no article when they mean the purpose (*go to school*) and *the* when they mean the building (*go to the school*).",
      {key:"No article has a meaning of its own: “in general.” Ask whether you mean all of them or particular ones."}
     ],
     builder:[
      "**Generic** statements are about a kind and allow exceptions: *Dogs bark.* The three singular and plural forms differ in register and in use. *The* + singular suits species and types (*The tiger is endangered*), inventions and instruments (*The telephone changed our lives. She plays the piano*). *A* + singular suits definitions. The plural without article is the usual choice in speech.",
      {table:[["Idea","US","UK"],["patient","*in the hospital*","*in hospital*"],["student","*go to college*","*go to university*"],["prisoner","*in prison, in jail*","*in prison*"],["weekend","*on the weekend*","*at the weekend*"]]},
      "A common learner error is *the* before a general noun: *The life is hard.* A general statement uses no article: *Life is hard.* If the noun is specific (*the life of a sailor*), use *the*.",
      "Compare institution phrases with and without the article: *at school* and *at the school*, *in bed* and *on the bed*, *in prison* and *at the prison*."
     ],
     pro:[
      "Many formal analyses treat generic sentences as containing a silent generic operator. Generic sentences tolerate exceptions in a way that universal quantification does not: *Mosquitoes carry malaria* is true, although most mosquitoes do not. Bare plurals and bare mass nouns are the unmarked generic forms in English, while *the* + singular is restricted to **kind-denoting** nouns, which is why *The cat is on the sofa* is not generic and *The dodo is extinct* is generic.",
      "Institutional nouns form a closed set of mostly lexicalized patterns. The no-article form foregrounds the institution’s function, and the *the* form foregrounds the place. The set differs by variety: *hospital* and *university* are usually handled with the article in American English and without it in British English for the patient and student senses. Large collections of real English show variation within each variety, and the differences are tendencies.",
      "The bare plural also has an existential reading (*Dogs are barking outside*) that is not generic. Context and the predicate (individual-level or stage-level) decide the reading, a point discussed in the semantics literature. For teaching, give the generic and particular contrast with clear contrast pairs and use real example lines to check idioms."
     ]},
    related:["articles-english","countability-english"], read:[{book:"eling", where:"The Syntax chapter, section “Structure within the sentence: Phrases, heads, and selection”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"},{t:"Cambridge Dictionary", url:"https://dictionary.cambridge.org/"},{t:"Merriam-Webster", url:"https://www.merriam-webster.com/"}], checked:"2026-11"},
   {id:"quantifiers-english", title:"Quantifiers and determiners", aka:["few and a few","some and any","each and every"], tags:["grammar","determiners"],
    summary:"Quantifiers must agree with the noun type, and small differences such as few and a few, some and any, each and every change the meaning.",
    levels:{
     starter:[
      "A quantifier tells you how many or how much. Some go only with plural count nouns (*many, a few, several, both*), some only with noncount nouns (*much, a little*), and some with both (*some, a lot of, enough, all, most*). *Each* and *every* go with singular count nouns.",
      "**Few** means not many, and it sounds negative: *Few people came.* **A few** means some, and it sounds positive. The same is true for **little** and **a little**.",
      "**Some** is normal in positive statements, offers and requests (*Would you like some tea?*). **Any** is normal in negatives, neutral questions and *if* sentences (*Do you have any questions?*). *Any* also means “it does not matter which”: *Any day is fine.*",
      "**Each** looks at individuals one by one. **Every** looks at the whole group.",
      {key:"Check the noun type first. Then choose a quantifier that fits it."}
     ],
     builder:[
      "In plain positive statements, *a lot of* is the usual choice (*We have a lot of time*). *Much* is common in questions, negatives and after *so, too, as, how*. *Many* is more flexible, especially in writing.",
      {table:[["Word","Noun type","Notes"],["*many, few, several*","plural count","*fewer* for comparison"],["*much, little*","noncount","*less* for comparison"],["*some, any, enough, all, most, no*","both","*some of the* + plural"],["*each, every, another*","singular count","singular verb"]]},
      "Two central determiners cannot go together: *the my book* is wrong. Use *of*: *some of my books, a friend of mine*. A predeterminer comes first: *all the books, both my parents, half an hour.*",
      "Japanese 少し (*sukoshi*) is close to *a little* and *a few*. 少ない (*sukunai*) is close to *few* and *little*, and ほとんど〜ない (*hotondo … nai*) to *hardly any*."
     ],
     pro:[
      "*Any* is a **polarity-sensitive** item. Its distribution includes negation, interrogatives, conditionals, comparatives, and the scope of words such as *hardly, without* and *before*. A second use, **free-choice** *any*, occurs in modal and generic contexts (*Any student can apply*). Semantic theories explain these facts in terms of entailment and scale. Pedagogic rules that set *some* against *any* as positive and negative miss the offer, request and free-choice uses.",
      "The attitude contrast between *few* and *a few* is a matter of interpretation rather than quantity. Both can denote similar numbers. *Few* focuses attention on the shortfall (fewer than expected or hoped), while *a few* focuses on the ones that exist. Studies of quantifier meaning discuss this as a regular pragmatic effect.",
      "*Less* with count nouns has a long history in English, and the rule on *fewer* and *less* is a prescriptive tradition that goes back to a usage comment in the 1700s. Many descriptive grammars treat both as standard in different contexts. A style guide or exam may still require *fewer*."
     ]},
    related:["countability-english","articles-english","small-words-english"], read:[{book:"eling", where:"The Syntax chapter, section “Functional categories”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"},{t:"Cambridge Dictionary", url:"https://dictionary.cambridge.org/"},{t:"Merriam-Webster", url:"https://www.merriam-webster.com/"}], checked:"2026-11"},
   {id:"articles-japanese-speakers", title:"Explaining articles to Japanese speakers", aka:["teaching articles","article errors"], tags:["teaching","articles","Japanese"],
    summary:"Japanese has no articles and no required plural. Three questions, short explanations and priorities for feedback make article errors easier to teach.",
    levels:{
     starter:[
      "Japanese has no articles, and nouns do not show singular and plural. 犬 (*inu*) can mean one dog or many dogs. English asks the speaker to decide for each noun, so article errors are common, and they are a normal result of a different grammar.",
      "Three questions help: **Is the noun count or noncount? Is it particular or general? Can the listener identify it?** Then check the sound: *a university, an hour*.",
      "Common errors: *I like dog* (use *dogs*), *He is teacher* (use *a teacher*), *an advice* (use *some advice*), *The life is hard* (use *Life is hard*), *Please open window* (use *the window*).",
      "Give a short reason with the correction. Start with what is right: the idea is correct, and English asks for one more choice.",
      {key:"Japanese tracks what the listener knows with wa, ga and sono. English puts the same idea into a small word before the noun."}
     ],
     builder:[
      "The error types fall in three groups: **missing** (*I have cat*), **extra** (*the nature*) and **wrong type** (*informations*). Teach in this order: count and noncount and the general plural first, then *a* and *the* for first and second mention, then zero article, institutions and generic *the*.",
      {table:[["Error","Short explanation"],["*I like dog.*","In general, use the plural."],["*He is teacher.*","A job is a kind of person: use *a*."],["*The life is hard.*","A general idea has no article."],["*Please open window.*","You both know which one: *the*."]]},
      "Japanese particles *wa* (known, topic) and *ga* (new) and *sono* (that) give a rough parallel to *the* and *a*. Say so, and say that it is only rough.",
      "Use real texts, chunks (*a piece of advice, go to school*), recasts in conversation, and a proofreading checklist. Do not give a list of all the rules at once."
     ],
     pro:[
      "Research on second language acquisition reports that learners with article-less first languages often show lasting variability with articles, including cases where they know the rule and still omit or misuse the article in fast production. Several explanations are discussed: the transfer of the first language’s features, the difficulty of the semantic distinction of definiteness and specificity, and the low salience of the unstressed article. Do not treat any one of these as settled.",
      "In feedback, direct correction, recasts and metalinguistic explanation have all been studied, and results depend on the learner, the task and the target. A reasonable course of action for teachers is to give brief explanations, give many examples from real texts, and revisit the same patterns over time.",
      "Avoid claims about Japanese speakers as a group. Many learners from Japan use articles accurately, and errors differ by proficiency, task and text type. Treat error lists as common patterns, not predictions."
     ]},
    related:["articles-english","countability-english","generic-reference-english"], read:[{book:"eling", where:"The Syntax chapter, section “Functional categories”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"},{t:"Cambridge Dictionary", url:"https://dictionary.cambridge.org/"}], checked:"2026-11"}
  ],
  terms:[
   {id:"hew-article", term:"Article", def:"A small determiner at the start of a noun phrase: *the* (definite) or *a/an* (indefinite). A noun phrase can also have no article.", codex:"articles-english"},
   {id:"hew-definite", term:"Definite", def:"Describes a noun phrase that the speaker expects the listener to identify, such as *the book* or *my sister*.", codex:"articles-english"},
   {id:"hew-indefinite", term:"Indefinite", def:"Describes a noun phrase that the listener cannot identify yet, such as *a book*, or that only says what kind of thing it is.", codex:"articles-english"},
   {id:"hew-zero-article", term:"Zero article", def:"The use of a noun with no article. With plural and noncount nouns it often has a general meaning: *Cats are independent.*", codex:"generic-reference-english"},
   {id:"hew-generic", term:"Generic reference", def:"Talking about a whole kind of thing, not particular ones: *Cats are independent*, *The tiger is endangered*.", codex:"generic-reference-english"},
   {id:"hew-quantifier", term:"Quantifier", def:"A determiner that gives an amount, such as *many, much, few, some, all* or *every*.", codex:"quantifiers-english"},
   {id:"hew-unit-noun", term:"Unit noun", def:"A count noun that lets you count a noncount noun: *a piece of advice, a loaf of bread, a glass of water*.", codex:"countability-english"},
   {id:"hew-noncount", term:"Noncount noun", def:"A noun with no plural and no *a/an* in the sense used, such as *advice* or *furniture*. Also called uncountable or mass.", codex:"countability-english"}
  ]
});
})();
