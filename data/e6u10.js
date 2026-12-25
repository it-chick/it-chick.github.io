(function(){
/* World Englishes · Unit 10 (e6u10) · Teaching across Englishes */
/* Helpers that only save typing: Q builds a bank question (correct option at index k), M builds an mcq exercise. */
function Q(id, lesson, level, q, k, opts){ return {id:id, lesson:lesson, level:level, q:q, options:opts.map(function(o, i){ var r = {t:o[0], why:o[1].length < 12 ? o[1] + " This matches the lesson." : o[1]}; if (i === k) r.ok = true; return r; })}; }
function M(id, q, k, opts, extra){ var e = {id:id, type:"mcq", q:q, options:opts.map(function(o, i){ var r = {t:o[0], why:o[1]}; if (i === k) r.ok = true; return r; })}; if (extra) for (var p in extra) e[p] = extra[p]; return e; }
ICA.addUnit({
  id:"e6u10", track:"e6", n:10, title:"Teaching across Englishes", icon:"🎓",
  blurb:"This last unit turns the course into practice. It is for teachers and for learners who choose a model of English for themselves. You compare the main models and learner goals, set priorities for pronunciation, plan listening to many Englishes, and decide when a form is a local feature and when it is a learner’s error. You also look at fair marking and feedback, build a plan for a class in Japan, and finish with a review of all ten units.",
  goals:[
    "Compare native-speaker, local-standard and lingua franca models, and choose one for a learner’s goals",
    "Use functional load and the Lingua Franca Core to set priorities for pronunciation, and say what a teacher doesn’t need to correct",
    "Plan a listening program that uses many speakers and never asks learners to rate a speaker",
    "Decide whether a form is a feature of a variety or a learner’s error, and give fair feedback and marks",
    "Build a short teaching plan for a class in Japan, and review the ideas of all ten units"
  ],
  read:[
    {book:"eling", where:"Chapter 1, Human Language and Language Science, section 1.4 “Thinking about standards and “proper” grammar”; Chapter 10, Language Variation and Change, sections 10.2 “Language varies” and 10.4 “Language conveys more than semantic meaning”", note:"Read section 1.4 before Lesson 1 and section 10.2 after Lesson 4. The book is not about teaching, so use it for the ideas about standards and variation."}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"e6u10-l1", title:"Which English should we teach?", minutes:55,
   hook:{q:"A teacher says, “We should teach only the English that the exam uses, so other Englishes can wait.” Which reply is the most accurate?", options:["“Exams should never decide anything about a class.”","“That is a choice of model. A class can teach one reference model and also let learners hear many Englishes.”","“Only first-language teachers can decide this.”","“Every variety must get the same number of lessons.”"], answer:1, reveal:"**A class can do both.** Choosing a reference model for speaking and writing does not stop a teacher from adding listening to many speakers. This lesson compares the models and shows how a learner’s goals help you choose."},
   goals:[
     "Explain what an instructional model is, and say why every class already has one",
     "Compare the native-speaker, local-standard and lingua franca models, with their strengths and limits",
     "Describe Kirkpatrick’s (2007) comparison, and the EIL work of McKay (2002) and Matsuda (2012), with hedges",
     "Use learners’ own goals to choose a model, and avoid four common mistakes"
   ],
   learn:[
    {h:"Every class already has a model", body:[
      {lead:"A class always teaches some kind of English, so it always has a model, even when nobody chose one."},
      "An [[we-instructional-model|instructional model]] is the variety of English that learners are asked to aim at. You can see it in the voices on the audio files, in the spelling of the textbook, in the words of the answer key and in the way the teacher speaks. Often nobody decides this on purpose. The publisher decided, or the exam did.",
      "This unit is the last of the course, and it asks a practical question. What do you do with nine units about many Englishes when you teach, or when you choose how to learn? The answer is not “teach everything”. The answer is to choose on purpose, to say why, and to prepare learners for the many Englishes they will meet.",
      "Two earlier ideas help. Unit 8 explained that many conversations in English today are between people who use it as an additional language, and that estimates of the numbers vary. Unit 1 showed that the three circles do not rank skill. Both ideas mean that “the” English to teach is not obvious."
    ]},
    {h:"Three kinds of model", body:[
      {lead:"Writers on teaching often describe three models. Each one has strengths and limits."},
      "Andy Kirkpatrick (2007) discusses them in *World Englishes: Implications for International Communication and English Language Teaching* (Cambridge University Press). A published review says that the last part of the book (chapter 13) compares three models. They are an exonormative native-speaker model, an endonormative nativized model and a lingua franca model. The chapter gives the advantages and disadvantages of each. In the first model, learners aim at a first-language variety from outside the country, such as British or American English. In the second, they aim at the local variety of their own country. In the third, the aim is successful communication with other speakers who use English as a shared language. Unit 2 introduced the words [[we-exonormative|exonormative]] (norms taken from outside the community) and [[we-endonormative|endonormative]] (norms made inside it).",
      {table:[["Model","What learners aim at","Strengths","Limits"],["Native-speaker (exonormative)","A first-language variety, such as General American or Southern British English","Clear standard. Many books, recordings and exams.","Which variety? Units 3 and 4 show there are many."],["Local standard (endonormative)","The educated English of the local community, such as Standard Singapore English","Matches what learners hear around them. Local teachers are models.","Needs a recognized standard and materials. Exams may not use it."],["Lingua franca","Being understood by many kinds of speaker, with clear priorities","Matches use between additional-language speakers","ELF is not one variety (Unit 8), so there is no fixed target to test."]]},
      "The table shows common points in this debate. It is not a summary of Kirkpatrick’s own argument, so read his chapters before you say which model he prefers.",
      "The local-standard model needs a variety that people have described and accepted. In Schneider’s model of postcolonial Englishes (Unit 2), this happens in a later phase, when a variety becomes a source of its own norms. His model does not describe the expanding circle. There, a described and accepted local standard is less common, so learners often use a first-language model or a lingua franca model."
    ]},
    {h:"EIL: the work of McKay and Matsuda", body:[
      {lead:"English as an international language, or EIL, is a teaching approach based on the fact that English belongs to no single country."},
      "[[we-eil|EIL]] and ELF overlap, and writers use the two names in different ways. In this course, ELF names a way of using English between people (Unit 8), and EIL names an approach to teaching English for that use.",
      "Sandra Lee McKay (2002) published *Teaching English as an International Language: Rethinking Goals and Approaches* (Oxford University Press). According to a published review (Gray 2003, in the journal *TESL-EJ*), she argues that an international language is not tied to one nation or culture. She describes learners as bilingual users of English, and she argues that a native-speaker model should not be the final goal. Her chapters cover standards (chapter 3), culture in teaching and teaching methods. This summary follows the review, so check the book before you quote her.",
      "Aya Matsuda edited *Principles and Practices of Teaching English as an International Language* (Multilingual Matters, 2012). Its first part has chapters on principles, for example on selecting an instructional variety, on teaching materials, on assessing proficiency and on teacher education. Its second part shows courses and classroom ideas, including a case from a high school English class in Japan.",
      "In broad terms, these books do not give one recipe. They give questions. Which variety is the base? Which other varieties do learners hear? Whose culture appears in the materials? How do we assess? The rest of this unit follows these questions."
    ]},
    {h:"Start from the learner’s goals", body:[
      {lead:"A teacher can choose a model only after asking what the learners need."},
      "A [[we-needs-analysis|needs analysis]] is a short study of what learners need English for. You can do it quickly, with questions on paper. Ask five things.",
      {ol:[
        "**Who will you speak or write to?** First-language users, additional-language users, or both?",
        "**Which skills matter most?** Reading, listening, speaking or writing?",
        "**Which exams or courses are coming?** What do their documents say about the variety and spelling?",
        "**Where will you use English?** At work, in study, when you travel, online?",
        "**What do you want your English to say about you?** Some learners want to sound like a first-language speaker, and others do not."
      ]},
      {table:[["Learner","Main goal","A reasonable plan"],["Ana, a nurse in a hospital with colleagues from many countries","Be understood by many speakers, every day","Lingua franca priorities for speaking, and wide listening"],["Kenji, who has an exam in six months","Pass a test with a stated standard","Use the test’s variety and spelling, and add some listening practice"],["Priya, who will study at a university abroad","Follow lectures and write essays","A first-language reference model for writing, and listening to local and international voices"]]},
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="18" text-anchor="middle">Choosing a model, step by step</text><rect class="d-soft" x="30" y="30" width="280" height="50" rx="8" stroke-width="2"/><text x="170" y="51" text-anchor="middle">1. Who will learners talk to?</text><text class="s" x="170" y="69" text-anchor="middle">first-language users, others, or both</text><path class="d-ink" d="M170 82L170 96" fill="none" stroke-width="2"/><path class="d-inkf" d="M162 92L170 104L178 92z"/><rect class="d-sage" x="30" y="106" width="280" height="50" rx="8" stroke-width="2"/><text x="170" y="127" text-anchor="middle">2. What do exams require?</text><text class="s" x="170" y="145" text-anchor="middle">read the test’s own guidance</text><path class="d-ink" d="M170 158L170 172" fill="none" stroke-width="2"/><path class="d-inkf" d="M162 168L170 180L178 168z"/><rect class="d-lup" x="30" y="182" width="280" height="50" rx="8" stroke-width="2"/><text x="170" y="203" text-anchor="middle">3. What do you have?</text><text class="s" x="170" y="221" text-anchor="middle">materials, recordings, local teachers</text><path class="d-ink" d="M170 234L170 248" fill="none" stroke-width="2"/><path class="d-inkf" d="M162 244L170 256L178 244z"/><rect class="d-gold" x="30" y="258" width="280" height="56" rx="8" stroke-width="2"/><text x="170" y="280" text-anchor="middle">4. Choose and explain</text><text class="s" x="170" y="298" text-anchor="middle">one reference model + wide listening</text></svg>', alt:"Four boxes in a column joined by arrows: who will learners talk to, what do exams require, what do you have, and choose one reference model with wide listening.", cap:"A short path from the learners’ goals to a model."}
    ]},
    {h:"A middle path, and four mistakes", body:[
      {lead:"A common choice is one reference model for speaking and writing, and many voices for listening."},
      "This choice has a reason. Learners need a clear target to practice, and they also need to understand speakers who sound different. A reference model gives the first, and wide listening gives the second. The next lessons build both. You can change the reference model later, because it is a teaching choice and not an identity.",
      "Four mistakes are common when people first meet World Englishes in teaching.",
      {ol:[
        "**“Teach every variety.”** Nobody can. Choose one reference model, and use the others for listening and for discussion.",
        "**“Teaching a standard is harmful.”** A standard helps with exams, formal writing and a shared target. The harm comes from saying that other Englishes are wrong.",
        "**“ELF means teaching errors.”** The Lingua Franca Core is a proposal about priorities, and learners may choose a first-language model if they prefer (Unit 8).",
        "**“Only a first-language speaker can be a model.”** Kirkpatrick (2010) proposes that local multilingual teachers can be good models, and Unit 8 described his argument as a proposal for educators to weigh. Unit 9 discussed this belief as native-speakerism (Holliday 2006) and the native-speaker fallacy (Phillipson 1992)."
      ]},
      {warn:"A model is a target for production. It is not a ranking of people. A learner who aims at a different model is not behind."},
      {key:"Choose a reference model on purpose, from the learners’ goals, and explain the choice. Teach it next to wide listening to other Englishes."}
    ]}
   ],
   try:[
    M("e6u10-l1-x1","In his comparison of models for teaching, Kirkpatrick (2007) discusses which three?",2,[
      ["The inner, outer and expanding circles","These are Kachru’s three circles (Unit 1). They describe how English spread and what role it has in a country. They aren’t teaching models."],
      ["The basilect, the mesolect and the acrolect","These are the parts of a creole continuum (Unit 6)."],
      ["The native-speaker, local and lingua franca models","A published review of his book names three models: an exonormative native-speaker model, an endonormative nativized model and a lingua franca model."],
      ["The pidgin, the expanded pidgin and the creole, from Unit 7","These are contact languages (Unit 7), so they aren’t teaching models."]
    ]),
    {id:"e6u10-l1-x2", type:"sort", q:"English classes can aim at different models of English. Which model does each description fit best?", buckets:["Native-speaker model","Local-standard model","Lingua franca model"], items:[
      {t:"Learners aim at General American or Southern British English", b:0, why:"General American and Southern British English are first-language reference varieties, so this is a native-speaker (exonormative) model."},
      {t:"Learners aim at the educated English of their own country, with local teachers as models", b:1, why:"The norms come from inside the community, so this is a local-standard (endonormative) model."},
      {t:"The goal is to be understood by many kinds of speaker, with priorities for the features that matter most", b:2, why:"English is a lingua franca here, so being understood by many kinds of speaker matters most."},
      {t:"Exams and textbooks name one first-language variety for spelling and sound", b:0, why:"When exams and books name a first-language standard as the target, they’re using a native-speaker model."},
      {t:"There is no single fixed target, because ELF is not one variety", b:2, why:"This is one of the limits of the lingua franca model: it has no single fixed target."},
      {t:"The variety has been described in dictionaries and grammars and has accepted local norms", b:1, why:"A local standard needs dictionaries and grammars that describe it, and people who accept its norms."}
    ]},
    {id:"e6u10-l1-x3", type:"order", q:"Put the steps of a short plan for choosing a model in order, from first to last.", items:[
      {t:"Ask learners who they will speak and write to", why:"Start with the people your learners will talk to, because this shapes every other choice."},
      {t:"Read what the exam or course documents require", why:"You can’t change the requirements, so find out what they are before you decide."},
      {t:"Check which materials, recordings and teachers you have", why:"A model only helps if you have the materials and teachers to support it."},
      {t:"Choose one reference model and a listening plan", why:"By now you have the facts you need, so you can decide and give your reasons."},
      {t:"Explain the choice to learners and review it later", why:"Learners should know why you chose this model. Review it later, because goals can change."}
    ]},
    {id:"e6u10-l1-x4", type:"match", q:"Match each term to its meaning.", pairs:[
      ["Instructional model","The variety that learners are asked to aim at","You can find this model in the audio, the spelling and the teacher’s speech."],
      ["Exonormative","Norms taken from outside the community","These norms often come from a first-language variety in another country."],
      ["Endonormative","Norms made inside the community","For example, a community may have a local standard that people there accept."],
      ["EIL","A teaching approach for English as an international language","In this approach, English doesn’t belong to one nation or culture."],
      ["Needs analysis","A short study of what learners need English for","A needs analysis starts by asking who the learners will talk to."]
    ]},
    {id:"e6u10-l1-x5", type:"spot", q:"A teacher wrote these notes after Lesson 1. Tap each statement that is **wrong or misleading**.", ask:"wrong or misleading", parts:[
      "“", {t:"Every class has a model, even if nobody chose it.", flag:false, why:"The audio, the spelling and the teacher’s speech all show learners a model."}, " ", {t:"World Englishes teaching means that I must teach every variety.", flag:true, why:"Nobody can teach every variety. A teacher chooses one reference model and uses other varieties for listening."}, " ", {t:"A needs analysis starts by asking who learners will talk to.", flag:false, why:"Once you know who the learners will talk to, you can make the other choices."}, " ", {t:"A learner who aims at a local standard is behind a learner who aims at General American.", flag:true, why:"A model is a target and doesn’t rank learners. People with different goals need different models."}, " ", {t:"The Lingua Franca Core means that learners must not use a first-language model.", flag:true, why:"The Core is only a proposal about priorities, and learners may choose another model."}, " ", {t:"McKay (2002) describes learners as bilingual users of English.", flag:false, why:"A published review of McKay’s book gives this as one of her main ideas."}, "”"
    ]},
    {id:"e6u10-l1-x6", type:"number", q:"A teacher has 36 minutes of listening practice each month. She wants to use six speakers for the same amount of time. How many minutes does each speaker get?", answer:6, tol:0, unit:"minutes", why:"Divide the minutes by the number of speakers: 36 ÷ 6 = 6 minutes for each one.", wrongs:[{v:12, tol:0, why:"You divided by 3, as if there were three speakers."},{v:30, tol:0, why:"You subtracted 6 from 36. Divide instead."}], hint2:"Divide the total minutes by the number of speakers."},
    M("e6u10-l1-x7","Hana is 15 and wants to study at a university abroad. She also takes a test in one year, and the test states the spelling it accepts. Which plan is the most sensible?",1,[
      ["Teach only the test and give no listening practice, because the test is the only goal.","The test is only one of her goals. At the university she’ll also need to follow lectures, so she has to practice listening to many speakers."],
      ["Use the test’s variety and spelling for writing, and add listening to many speakers.","Hana gets ready for the test and for her wider goal of studying abroad. The model is also still a choice."],
      ["Teach a different variety every week for speaking and writing.","With a new variety every week, Hana would have no stable target, and most of the lessons wouldn’t match the test."],
      ["Choose the model that the teacher speaks, whatever the test says.","The teacher’s own habit isn’t a good reason. Start with Hana’s goals and the test."]
    ]),
    {id:"e6u10-l1-x8", type:"explain", q:"A colleague says, “Teaching World Englishes means we stop teaching a standard.” Write a short, kind answer.", size:"3–5 sentences", prompt:"Teaching about many Englishes does not mean …", hint:"Think about the reference model, wide listening and the goals of learners.", points:["Says that a class can keep one reference model for speaking and writing","Says that learners also hear many Englishes, because they will meet them","Says that the choice depends on the learners’ goals, and can change","Does not say that any variety is wrong"], model:"Teaching about many Englishes does not mean that we stop teaching a standard. A class can choose one reference model for speaking and writing, because learners need a clear target and exams often ask for one. The class can also add listening to many speakers, because learners will meet many Englishes. The choice depends on the learners’ goals, and it can change. No variety is called wrong."}
   ],
   apply:{
    intro:"These tasks use your own notes and one free web page. Nothing needs an account.",
    tasks:[
     {t:"Write a goal profile for one learner", how:[
       "Choose a real or imagined learner. Do not use a real person’s name in your notes if you plan to share them.",
       "Answer the five questions of a needs analysis for this learner, in one line each.",
       "Write the model you would choose and two reasons. Add one sentence about what the learner will hear."
     ], write:"The learner’s goals… the five answers… the model and two reasons…"},
     {t:"Read how an edited volume is organized", how:[
       "Open the table of contents of Matsuda (2012) on the [De Gruyter Brill page for the e-book](https://www.degruyterbrill.com/document/doi/10.21832/9781847697042/html).",
       "Choose two chapter titles that match your own goals.",
       "Write one question that each chapter might answer for you."
     ], write:"Two chapter titles… one question for each…"}
    ],
    proof:"A page with a learner’s goals, a chosen model with two reasons, and two chapter titles with one question each."
   },
   read:[
    {book:"eling", where:"Chapter 1, Human Language and Language Science, section 1.4 “Thinking about standards and “proper” grammar”", note:"This section helps you think about why one variety is treated as the model."}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"e6u10-l2", title:"Pronunciation for intelligibility", minutes:55,
   hook:{q:"According to the idea of functional load, which two English sounds separate more pairs of words: /p/ and /b/, or /θ/ and /ð/ (the two *th* sounds)?", options:["/p/ and /b/","/θ/ and /ð/","They separate the same number","Nobody has ever counted pairs"], answer:0, reveal:"**/p/ and /b/.** Pairs such as *pit* and *bit*, *pan* and *ban*, and *rope* and *robe* are easy to find. Pairs that differ only in the two *th* sounds are rare, for example *thigh* and *thy*. A contrast that separates many words has a high functional load, so a teacher may give it more time."},
   goals:[
     "Compare the nativeness principle and the intelligibility principle in pronunciation teaching",
     "Explain functional load, and describe what Munro and Derwing (2006) found, with hedges",
     "Use the Lingua Franca Core and functional load together to set priorities, and say what can vary",
     "Give feedback on pronunciation without telling a learner to lose an accent",
     "Say where this advice stops: exams, learner choice and the limits of the research"
   ],
   learn:[
    {h:"Two goals for pronunciation", body:[
      {lead:"A teacher can aim at a native-like accent or at being understood. These are different goals."},
      "John Levis (2005) named two ideas that have shaped pronunciation teaching. The [[we-nativeness-principle|nativeness principle]] says that learners should aim to sound like a first-language speaker. The [[we-intelligibility-principle|intelligibility principle]] says that the goal is to be understood, and that listeners can understand a speaker who has a noticeable accent.",
      "Research gives a reason to separate the two goals. Munro and Derwing (1995) recorded learners of English whose first language was Mandarin. Listeners whose first language was English rated the speech for accent and for ease of understanding, and they wrote down what they heard. The three measures were related but partly independent. Some speech that sounded strongly accented was still highly intelligible. Unit 1 introduced this finding, and Unit 9 described the study in detail.",
      "This lesson follows the intelligibility principle for most learners, because Unit 8 showed how many conversations in English are between additional-language speakers. It does not say that learners must give up a native-like goal. A learner who wants that goal can have it, with a teacher’s help."
    ]},
    {h:"Not every sound carries the same load", body:[
      {lead:"Some sound contrasts keep many words apart, and others keep very few."},
      "[[we-functional-load|Functional load]] is the amount of work that a contrast does to keep words apart. A simple way to measure it is to count [[minimal-pair|minimal pairs]]. These are pairs of words that differ in only that contrast. Catford (1987) made ranked lists of English contrasts from minimal-pair counts. Later summaries say that Adam Brown’s lists (1991) are more detailed, because they also consider how common the words are and whether the two words belong to the same word class. Researchers do not agree on one single way to measure functional load.",
      {table:[["Contrast","Minimal pairs you can find","How many pairs?"],["/p/ and /b/","*pit/bit*, *pan/ban*, *pear/bear*, *rope/robe*","Many"],["/s/ and /z/","*bus/buzz*, *ice/eyes*, *race/raise*, *Sue/zoo*","Many"],["/l/ and /r/","*light/right*, *lock/rock*, *collect/correct*","Many"],["/θ/ and /ð/","*thigh/thy*, *ether/either*, *teeth/teethe*","Few"]]},
      "The table gives examples and not a full count. The idea is easy to test with your own list of words.",
      "Munro and Derwing (2006) tested the idea in an exploratory study in the journal *System*. A small group of listeners whose first language was English heard sentences from speakers whose first language was Cantonese. Some sentences had consonant changes in high-load contrasts, and others in low-load contrasts. The listeners rated each sentence for accent and for comprehensibility. Sentences with high-load changes were rated as more accented and less comprehensible. Low-load changes had only a small effect on comprehensibility. One review (Sewell 2021) calls the result a preliminary confirmation of the idea. It was a small, early study, so treat it as a useful first result and not as a final answer.",
      {tip:"Functional load does not say that a low-load contrast never matters. It says that, on average, a learner’s limited practice time may do more good on a contrast that keeps many words apart."}
    ]},
    {h:"Priorities from the Core and from functional load", body:[
      {lead:"Two different kinds of evidence point to similar priorities, and they do not agree on everything."},
      "Unit 8 introduced the [[we-lfc|Lingua Franca Core]] (Jenkins 2000), which came from recorded talk between additional-language speakers. Functional load comes from counting words in a language. They are different methods, and both treat the two *th* sounds as less urgent. For other points, use the Core and your learners’ needs.",
      {table:[["Level","Features","Examples in the *Please call Stella* paragraph"],["Teach first","Most consonants, including the two in a word-start cluster. A puff of air after *p*, *t* and *k*. Long and short vowels. Nuclear stress.","*spoons*, *snow*, *please*, *big* and *peas*, *Please call STELLA*"],["Teach next","Word stress, and the rhythm of phrases (debated, see Unit 8). Understanding weak forms when you listen.","*brother*, *station*, *and* and *for*"],["Can vary","The two *th* sounds. Dark *l*. Weak forms when you speak. The exact quality of most vowels. Pitch that shows attitude.","*thick*, *with*, *bring*"]]},
      "Read the table as a plan for time. “Can vary” does not mean “wrong”, and “teach first” does not mean “never relax”. It means that a teacher with little practice time each week can begin with the first row.",
      "How English Works has the tools for this work. Unit 2 shows how sounds are made and has {{minimal-pairs-practice|minimal pairs and practicing hard contrasts}}. Unit 3 explains {{word-stress-english|word stress}}, {{weak-forms-english|weak forms}} and {{intonation-english|intonation}}.",
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="18" text-anchor="middle">A plan for pronunciation time</text><rect class="d-sage" x="20" y="32" width="300" height="82" rx="8" stroke-width="2"/><text x="170" y="54" text-anchor="middle">Teach first</text><text class="s" x="170" y="74" text-anchor="middle">most consonants, word-start clusters</text><text class="s" x="170" y="92" text-anchor="middle">long and short vowels, nuclear stress</text><rect class="d-lup" x="20" y="126" width="300" height="82" rx="8" stroke-width="2"/><text x="170" y="148" text-anchor="middle">Teach next</text><text class="s" x="170" y="168" text-anchor="middle">word stress, rhythm (debated)</text><text class="s" x="170" y="186" text-anchor="middle">weak forms for listening</text><rect class="d-gold" x="20" y="220" width="300" height="82" rx="8" stroke-width="2"/><text x="170" y="242" text-anchor="middle">Can vary</text><text class="s" x="170" y="262" text-anchor="middle">th sounds, dark l, exact vowel quality</text><text class="s" x="170" y="280" text-anchor="middle">pitch that shows attitude</text></svg>', alt:"Three bands from top to bottom: teach first, teach next, and can vary, each with short examples.", cap:"Priorities for a learner whose goal is to be understood by many listeners."},
      {ex:"Listen to a speaker from Sydney, Australia (31, male). Listen to the first sentence, and then to the words *spoons* and *snow*. Write the consonants that you hear at the start of each word. There is no single right answer, and one speaker is one person.", label:"Listen: Sydney", listen:"e6u10-l2-a1"}
    ]},
    {h:"What not to correct, and how to give feedback kindly", body:[
      {lead:"A teacher who doesn’t correct some features still has plenty to do. The task is to choose, and to say why."},
      "Many learners in Japan practice the contrast between /l/ and /r/, as Lesson 4 of How English Works Unit 2 describes. Both are consonants, so they stay in the first row. Unit 8 showed that a Japanese speaker may add vowels inside a cluster, as in *strike*. Katakana spellings put a vowel after most consonants, for example ストリート (*sutorīto*) for *street*. A teacher can show the cluster in the English word. These are examples of how a first language shapes learning, and they are not signs of poor ability.",
      "Feedback matters as much as the list. The table gives phrases that keep the learner’s identity safe.",
      {table:[["Instead of","Try"],["“Reduce your accent.”","“Everyone understood you. Now let’s make *street* easier to hear.”"],["“That is the wrong sound.”","“Which word did you want to say? Light or right?”"],["Correcting every sound","Choosing one feature in each lesson, and saying why"],["Silence when a listener is confused","A short model, then the learner says it again in a new sentence"]]},
      "A good routine has five steps: listen for meaning, check the context, ask a choice question, give a short model, and praise what worked. Praise should be specific. “Your *s* in *snow* was clear” teaches more than “good”.",
      "Pronunciation is also part of identity. Unit 9 looked at attitudes and identity in detail. For now, remember that nobody has to lose an accent to be understood, and that a teacher does not own the learner’s voice."
    ]},
    {h:"Where this advice stops", body:[
      {lead:"The Core and functional load are guides. They are not laws."},
      {list:[
        "**The evidence is partial.** The Core came from a limited set of recorded breakdowns, and critics have asked for more speakers and more first languages (Unit 8). Munro and Derwing’s (2006) study was exploratory.",
        "**Measures differ.** Researchers do not agree on one way to measure functional load, so two lists may rank a contrast differently.",
        "**Context matters.** A contrast with a low load can still matter in one sentence. A listener who knows the topic needs fewer cues.",
        "**Exams may ask for more.** A test can ask for a particular accent or particular sounds. A learner who wants to pass it should prepare for it.",
        "**Learners choose.** Some learners want a first-language accent as a goal. A teacher can support the goal and still explain the priorities."
      ]},
      "A teacher who knows these limits can use the ideas with confidence. The aim is to spend limited practice time where it helps listeners most, and to keep the learner’s respect.",
      {key:"Teach what keeps words apart and what helps listeners first, let low-load features vary, and give feedback that protects the learner’s identity."}
    ]}
   ],
   try:[
    M("e6u10-l2-x1","Which statement best defines functional load?",1,[
      ["The number of lessons that a teacher spends on a sound","The number of lessons is part of a teacher’s plan. Functional load is a property of the language."],
      ["The amount of work that a sound contrast does to keep words apart","If a contrast keeps many words apart, it has a high functional load."],
      ["How strongly an accent is heard by a listener","How strong an accent sounds to a listener is called accentedness, which is a different idea."],
      ["The number of speakers who use a sound","To find the functional load, you look at words. The number of speakers doesn’t matter."]
    ]),
    {id:"e6u10-l2-x2", type:"sort", q:"In the proposal of Unit 8, which items are a priority for intelligibility, and which can vary?", buckets:["Priority for intelligibility","Can vary"], items:[
      {t:"The cluster at the start of *snow*", b:0, why:"If a speaker drops a sound at the start of a word, it can become a different word. That’s why this is in the Core."},
      {t:"The two *th* sounds", b:1, why:"In Jenkins’ account, the *th* sounds seldom stopped people from understanding each other, so they’re not in the Core."},
      {t:"The difference between the vowels in *big* and *peas*", b:0, why:"The difference between long and short vowels is in the Core."},
      {t:"Weak forms of words such as *for* when you speak", b:1, why:"Weak forms aren’t in the Core, so speakers can vary here."},
      {t:"Nuclear stress in *Please call STELLA*", b:0, why:"Nuclear stress shows which word in the phrase is important, so it’s in the Core."},
      {t:"The exact quality of most vowels", b:1, why:"The Core leaves out the exact quality of most vowels."},
      {t:"The puff of air after *p* in *please*", b:0, why:"The puff of air keeps *p* apart from *b*, so the Core includes it."},
      {t:"Dark *l*", b:1, why:"Dark *l* isn’t in the Core, so speakers can vary here."}
    ]},
    {id:"e6u10-l2-x3", type:"number", q:"A teacher wrote eight word pairs: pin/bin, thigh/thy, pat/bat, ice/eyes, ether/either, rope/robe, light/right, teeth/teethe. How many of the pairs differ in /p/ and /b/?", answer:3, tol:0, unit:"pairs", why:"Pin/bin, pat/bat and rope/robe differ only in /p/ and /b/. In the first two, the sound is at the start of the word, and in rope/robe it’s at the end.", wrongs:[{v:2, tol:0, why:"You counted only the pairs with the sound at the start. The contrast also counts at the end, as in rope/robe."},{v:8, tol:0, why:"You counted every pair, but the other five pairs differ in other sounds."}], hint2:"Look for pairs that differ in /p/ and /b/ and in nothing else."},
    {id:"e6u10-l2-x4", type:"match", q:"Match each researcher’s work to the right description.", pairs:[
      ["Levis (2005)","Names the nativeness principle and the intelligibility principle","These two principles are different goals for teaching pronunciation."],
      ["Catford (1987)","Made ranked lists of contrasts from minimal-pair counts","Catford’s lists are an early source for the idea of functional load."],
      ["Munro and Derwing (2006)","An exploratory study of high-load and low-load changes","In this study, listeners rated speech with high-load changes as less comprehensible."],
      ["Jenkins (2000)","The Lingua Franca Core","Jenkins based the Core on talk between speakers of English as an additional language."],
      ["Munro and Derwing (1995)","Accent, comprehensibility and intelligibility are related but partly independent","Their study showed that a speaker can have a strong accent and still be understood."]
    ]},
    {id:"e6u10-l2-x5", type:"order", q:"A learner says *rice* when she means *lice*. Put the teacher’s feedback steps in a sensible order.", items:[
      {t:"Listen for the meaning of the whole sentence", why:"Think about the meaning first, because the context may already show which word she means."},
      {t:"Check the context with the learner", why:"With a short question, you can find out whether there was a real misunderstanding."},
      {t:"Ask a choice question: “Rice or lice?”", why:"When you offer two words to choose from, you keep the focus on the words and don’t shame the learner."},
      {t:"Give a short model and let the learner say it again", why:"After hearing your model, the learner can say the contrast again."},
      {t:"Praise the part that worked", why:"If you name the part that worked, the learner knows what to keep."}
    ]},
    {id:"e6u10-l2-x6", type:"spot", q:"A teacher wrote these notes. Tap each statement that is **wrong or misleading**.", ask:"wrong or misleading", parts:[
      "“", {t:"Functional load can be explored by counting minimal pairs.", flag:false, why:"Counting minimal pairs is a simple method, and researchers also use more detailed ones."}, " ", {t:"A contrast with low functional load never matters.", flag:true, why:"A low-load contrast can still matter in a particular sentence. Functional load only helps you see where practice time may do the most good."}, " ", {t:"Munro and Derwing (2006) gave final proof of the functional load principle.", flag:true, why:"Munro and Derwing’s study was exploratory, and one review calls the result a preliminary confirmation."}, " ", {t:"I can give feedback without telling a learner to lose an accent.", flag:false, why:"You can give feedback on one feature and explain why it matters."}, " ", {t:"The two *th* sounds are low priority in both the Lingua Franca Core and the functional load lists.", flag:false, why:"The Core and the functional load lists both treat these sounds as less urgent."}, " ", {t:"Learners must follow the Lingua Franca Core, even when their exam asks for something else.", flag:true, why:"The Core is only a proposal about priorities. A learner may prepare for what an exam asks for."}, "”"
    ]},
    M("e6u10-l2-x7","You will hear a speaker from Sydney. Whatever you hear, which statement is the most careful?",2,[
      ["“This speaker has a low-load accent, so the speech must be easy to understand.”","Contrasts have a functional load, but speakers and accents don’t. A clip also can’t show how easy the speech is for every listener."],
      ["“This clip shows how all Australians say the clusters in *spoons* and *snow*.”","You’re hearing only one person, and one clip can’t show how a whole country speaks."],
      ["“I can describe the consonants I hear, and I will not rank the speaker.”","You can hear the consonants at the start of *spoons* and *snow*. This claim only describes what you hear, so it stays within the evidence."],
      ["“The clip shows which learners need most help.”","A clip of one speaker doesn’t tell you anything about learners."]
    ], {listen:"e6u10-l2-a1", hint:"The answer does not depend on what the speaker does. Think about what one recording can show."}),
    {id:"e6u10-l2-x8", type:"explain", q:"A learner says, “My teacher wants me to lose my accent.” Write a short answer for a teacher who follows the intelligibility principle.", size:"3–5 sentences", prompt:"My goal is that listeners understand you, and …", hint:"Think about accent and understanding, what you will practice first, and the learner’s choice.", points:["Says that accent and understanding are different things","Names one or two priorities, such as clusters, vowel length or nuclear stress","Says that features such as the two *th* sounds can vary","Says that the learner can choose a different goal"], model:"My goal is that listeners understand you, and an accent is normal. Accent and understanding are different things. We will practice a few features that keep words apart, such as the clusters at the start of words, long and short vowels and the main stress of a phrase. Features such as the two *th* sounds can vary. If you want a different goal, tell me, and we will plan it together."}
   ],
   apply:{
    intro:"These tasks use your own notes. You do not need an account or a recording.",
    tasks:[
     {t:"Test functional load with your own word list", how:[
       "Write ten pairs of English words that differ in /p/ and /b/. You may use a dictionary.",
       "Write ten pairs that differ in /θ/ and /ð/. Count how many you can find.",
       "Write one sentence about what your two counts suggest, and one sentence about what they cannot show."
     ], write:"The /p/ and /b/ pairs… the /θ/ and /ð/ pairs… what the counts suggest and cannot show…"},
     {t:"Plan feedback for one feature", how:[
       "Choose one feature from the first row of the priority table.",
       "Write the five steps of your feedback: meaning, context, choice question, model, praise.",
       "Write one sentence that tells the learner why this feature comes first."
     ], write:"The feature… the five steps… the reason…"}
    ],
    proof:"A page with two word lists and what they suggest, and a feedback plan for one feature."
   },
   read:[
    {book:"eling", where:"Chapter 10, Language Variation and Change, section 10.4 “Language conveys more than semantic meaning”", note:"Read it for the idea that speech carries information about identity as well as words."}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"e6u10-l3", title:"Listening across Englishes", minutes:55,
   hook:{q:"A teacher plays six speakers reading the same paragraph and asks, “Which speaker is the easiest to understand?” What is the main problem with this task?", options:["It uses too many speakers","It asks learners to rank speakers, and ease of understanding depends on the listener, the task and what the listener already knows","It uses a paragraph that is too short","It should use only first-language speakers"], answer:1, reveal:"**It ranks people.** Understanding happens between a speaker and a listener (Unit 8). A ranking turns a personal experience into a score for a speaker. A better task asks what helped learners understand, and it is the same for every speaker."},
   goals:[
     "Explain why a class needs a listening plan with many speakers, with hedged evidence",
     "Apply five rules for a fair listening task",
     "Use this course’s recordings in a six-week plan, without rating or guessing about any speaker",
     "Teach learners what to do when they do not understand",
     "Check the license and the labels of listening materials"
   ],
   learn:[
    {h:"Why listening needs its own plan", body:[
      {lead:"Learners meet many Englishes before they speak any of them, so listening deserves its own plan."},
      "A learner in a class often hears one teacher and one set of recordings. Outside class, the learner may hear colleagues from several countries, videos from many places and travelers. If the class has taught only one voice, those other voices feel like a shock.",
      "Laboratory research suggests that hearing several voices helps. Bradlow and Bent (2008, in the journal *Cognition*) worked with listeners whose first language was American English. The listeners wrote down English sentences, played in noise, from talkers with what the study calls a Chinese accent. Listeners who trained with one talker did no better with a new talker than listeners who had only practiced the task. Listeners who trained with five talkers did better with a new talker who had the same accent. For a talker with a different accent, the training gave no extra help. This was one laboratory study, and its listeners were not learners of English. It is a reason to try a plan with several speakers, and not a proof that any class will gain.",
      "A plan has another benefit. Learners hear that many people succeed in English with many accents. This fits Units 3 to 8, where you listened to speakers from many places, and it fits the idea of Unit 1 that a variety is a full system.",
      "The word *exposure* alone is not enough. Learners need a task, support and a chance to think about what they heard."
    ]},
    {h:"Five rules for a fair listening task", body:[
      {lead:"A good task asks what a listener can do. A bad task asks learners to judge a speaker."},
      {ol:[
        "**One task, many voices.** Give every speaker the same task. Then the difference you notice comes from the voices and not from the task.",
        "**Start with a purpose.** Ask learners to listen for the gist, then for details, then to check with the text. The cycle is below.",
        "**Support first.** Teach three or four key words before the first play. Then listening practice is about sounds and not about hidden vocabulary.",
        "**Repeat over weeks.** Play different speakers again with the same kind of task. Listeners often follow a variety better after they have heard it more (Unit 1).",
        "**Never rate a speaker.** Do not ask who sounds best, who sounds educated or where the speaker is from. Ask what helped understanding."
      ]},
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="18" text-anchor="middle">A listening cycle for one clip</text><rect class="d-soft" x="40" y="30" width="260" height="42" rx="8" stroke-width="2"/><text x="170" y="56" text-anchor="middle">1. Predict from the topic</text><path class="d-ink" d="M170 74L170 86" fill="none" stroke-width="2"/><path class="d-inkf" d="M162 82L170 94L178 82z"/><rect class="d-sage" x="40" y="96" width="260" height="42" rx="8" stroke-width="2"/><text x="170" y="122" text-anchor="middle">2. Listen for the gist</text><path class="d-ink" d="M170 140L170 152" fill="none" stroke-width="2"/><path class="d-inkf" d="M162 148L170 160L178 148z"/><rect class="d-lup" x="40" y="162" width="260" height="42" rx="8" stroke-width="2"/><text x="170" y="188" text-anchor="middle">3. Listen for details</text><path class="d-ink" d="M170 206L170 218" fill="none" stroke-width="2"/><path class="d-inkf" d="M162 214L170 226L178 214z"/><rect class="d-gold" x="40" y="228" width="260" height="42" rx="8" stroke-width="2"/><text x="170" y="254" text-anchor="middle">4. Check with the text</text><path class="d-ink" d="M170 272L170 284" fill="none" stroke-width="2"/><path class="d-inkf" d="M162 280L170 292L178 280z"/><rect class="d-rose" x="40" y="294" width="260" height="32" rx="8" stroke-width="2"/><text x="170" y="315" text-anchor="middle">5. Say what helped</text></svg>', alt:"Five boxes in a column joined by arrows: predict from the topic, listen for the gist, listen for details, check with the text, and say what helped.", cap:"The cycle uses the same steps for every speaker."},
      "In the cycle, [[we-gist-listening|gist listening]] means listening for the main idea, and [[we-detail-listening|detail listening]] means listening for specific words or facts. The last step is a reflection that learners keep to themselves or share in words. It is not a score."
    ]},
    {h:"A six-week plan with this course’s recordings", body:[
      {lead:"The recordings in this course let a class compare many voices on one text."},
      "The Speech Accent Archive (Weinberger, George Mason University) has speakers who read the same English paragraph, “Please call Stella”. A learner can follow the printed text, so listening is about sounds and not about new words. The paragraph shows pronunciation only. It cannot show grammar or code-switching, and one speaker is one person.",
      "The table shows a plan with six speakers from Units 3 to 8. The bios are the archive’s labels.",
      {table:[["Speaker (recording)","Archive’s label","Unit"],["Edinburgh, Scotland","35, male","3"],["Columbus, Ohio, USA","30, male; close to General American","4"],["Singapore","25, male; English first, also Mandarin, Hokkien, Cantonese and Hainanese; always lived in Singapore","5"],["Quezon City, Philippines","43, male; English first, also Tagalog; Philippines and Canada","5"],["Accra, Ghana","21, male; English first, also Twi and Ga; Ghana and the US","6"],["Tokyo, Japan","21, female; Japanese first, English from 12; 2 months in the US","8"]]},
      {table:[["Week","Speakers","Task"],["1","Columbus and Edinburgh","Read the text first. Listen, and underline one word where you noticed a sound. Say which sound."],["2","Singapore and Accra","Cover the text. Write the food words you hear. Then check with the text."],["3","Quezon City and Tokyo","Listen twice. First, write what the text is about. Then write two things that helped you understand."],["4","None: a partner reads","Practice repair phrases (Unit 8) with a partner who reads one sentence quickly."],["5","A new pair of speakers","Use the week 1 task again."],["6","Any speaker","Write which strategy helped you most. Keep it private."]]},
      {ex:"Listen to a speaker from Edinburgh, Scotland (35, male). Read the paragraph, and then listen. Underline one word where you noticed a sound that your textbook audio does not have, or write that you noticed none. There is no single right answer, and one speaker is one person.", label:"Listen: Edinburgh", listen:"e6u10-l3-a1"},
      {ex:"Listen to a speaker from Singapore (25, male). English is his first language, and he also speaks Mandarin, Hokkien, Cantonese and Hainanese. He has always lived in Singapore. Cover the text and write the food words that you hear. Check them with the text.", label:"Listen: Singapore", listen:"e6u10-l3-a2"},
      {ex:"Listen to a speaker from Accra, Ghana (21, male). English is his first language, and he also speaks Twi and Ga. He has lived in Ghana and the US. Use the same task as for Singapore. Do not compare the two speakers. Compare your own results.", label:"Listen: Accra", listen:"e6u10-l3-a3"},
      {ex:"Listen to a speaker from Quezon City, Philippines (43, male). English is his first language, and he also speaks Tagalog. He has lived in the Philippines and Canada. Listen twice. First write what the text is about. Then write two things that helped you understand.", label:"Listen: Quezon City", listen:"e6u10-l3-a4"},
      {ex:"Listen to a speaker from Tokyo, Japan (21, female). Japanese is her first language, and she learned English from age 12. She had spent two months in the US. Use the same task as for Quezon City. Notice what helped you, and do not judge the speaker.", label:"Listen: Tokyo", listen:"e6u10-l3-a5"},
      {ex:"Listen to a speaker from Columbus, Ohio (30, male), who is close to General American. Use the same task as for Edinburgh: underline one word where you noticed a sound, or write that you noticed none. Then write one thing that helped you.", label:"Listen: Columbus", listen:"e6u10-l3-a6"}
    ]},
    {h:"What learners do when they do not understand", body:[
      {lead:"Teach learners what to do, and they will worry less about what they hear."},
      "Mariya Seto is from Shiojima, a small island an hour away by ferry. She studies English because she wants to become an interpreter, and speaking English makes her nervous. Imagine that she keeps a short notebook. She writes the date, the speaker’s place, one word she missed and what helped her to understand it: the text, a second play, the topic or a pause. After a month, she has facts about her own listening.",
      "An interpreter needs to understand many speakers, so Mariya’s plan fits her goal. Other learners can use the same notebook. A teacher can give them a small set of repair moves, from Unit 8:",
      {list:[
        "ask for a repeat: “Could you say that again, please?”",
        "ask for a slower or shorter version",
        "ask the speaker to spell a name or a word",
        "say back what you understood: “You mean the second bus?”",
        "use the topic and the other words to guess the missing word"
      ]},
      "With these moves, both people share the work of understanding. They also keep the speaker from feeling blamed. Units 1 and 5 introduced a similar idea, that understanding has three levels, and Unit 8 showed that both people adjust."
    ]},
    {h:"Choosing and checking materials", body:[
      {lead:"A listening plan is only as fair as its sources and its labels."},
      "Three open sources are useful. The Speech Accent Archive is licensed CC BY-NC-SA 4.0, so you credit the archive and the speaker, use it for non-commercial purposes and share any changes under the same license. Mozilla Common Voice is released under CC0, which means that it is free to use. Wikimedia Commons has a license for each file, so read the page of each file before you use it. If you record a visitor or a classmate, ask permission first.",
      "Use this checklist before a class.",
      {list:[
        "Is there a text or transcript for the first listening?",
        "Do the speakers come from several places, and are some of them additional-language speakers?",
        "Are the labels accurate? Say where a speaker lives and what the archive says. Never call one speaker “the accent of” a country.",
        "Is the task the same for each speaker?",
        "Does any task ask learners to rate or guess something about a speaker? If so, remove it."
      ]},
      "A careful claim about a clip has three parts, as Units 3 to 8 showed: what this speaker does, what is typical in the place, and a reminder that one speaker is one person. Teach learners to speak in this way.",
      {key:"Use one task with many voices, support the first listening, and ask what helped. Never ask learners to rank or guess about a speaker."}
    ]}
   ],
   try:[
    M("e6u10-l3-x1","Why does a plan with several speakers make sense, according to Bradlow and Bent (2008)?",1,[
      ["Because any amount of listening will teach all accents","The study didn’t show this. It looked at how listeners adapted to particular talkers."],
      ["Because several talkers in training helped listeners with a new talker","Training with one talker didn’t carry over to a new one. The new talker had the same accent, and the listeners were first-language listeners. It was only one laboratory study, so it’s a reason to try this, but it isn’t proof."],
      ["Because first-language speakers are always easier to understand than others","The study didn’t compare speakers in this way, and how easy someone is to understand depends on the listener."],
      ["Because learners should guess where each speaker is from","No study of this kind supports guessing, and you should avoid this task."]
    ]),
    {id:"e6u10-l3-x2", type:"sort", q:"Which tasks belong in a fair listening class, and which should a teacher avoid?", buckets:["Fair task","Avoid"], items:[
      {t:"Ask what helped you understand each speaker", b:0, why:"This question is about the listener’s own experience, and it doesn’t rank anyone."},
      {t:"Ask learners to say which speaker is the best", b:1, why:"When learners choose the best speaker, they’re ranking people."},
      {t:"Give every speaker the same task", b:0, why:"If every speaker gets the same task, the comparison is fair."},
      {t:"Ask learners to guess where each speaker is from", b:1, why:"When learners guess where a real person comes from, they stop listening and start judging."},
      {t:"Teach three key words before the first play", b:0, why:"When learners know the key words, they can listen to the sounds and don’t get stuck on new vocabulary."},
      {t:"Ask how educated each speaker sounds", b:1, why:"This task asks learners to judge a person by the way they speak."},
      {t:"Present one speaker as the accent of a whole country", b:1, why:"The speaker is one person, and one clip can’t show how a whole country speaks."},
      {t:"Ask learners to check their notes with the text", b:0, why:"Learners check with the text in one of the steps of the listening cycle."}
    ]},
    {id:"e6u10-l3-x3", type:"order", q:"Put these steps of a listening lesson in a sensible order.", items:[
      {t:"Predict from the topic", why:"When learners predict first, they’re better prepared to listen."},
      {t:"Listen for the gist", why:"Listen for the main idea before you listen for details."},
      {t:"Listen for details", why:"It’s easier to catch details once you understand the gist."},
      {t:"Check with the text", why:"With the text, learners can check what they heard."},
      {t:"Say what helped", why:"The lesson ends when learners think about what helped them. They don’t give a score."}
    ]},
    {id:"e6u10-l3-x4", type:"match", q:"Match each source to the correct note.", pairs:[
      ["Speech Accent Archive","Licensed CC BY-NC-SA 4.0: credit it and use it non-commercially","In this archive, every speaker reads the same paragraph."],
      ["Mozilla Common Voice","Released under CC0, so it is free to use","CC0 lets you use the recordings freely, but check the details of the data set first."],
      ["Wikimedia Commons","Each file has its own license","Licenses differ from file to file, so read the page of each one."],
      ["A recording of a visitor or classmate","Ask permission before you record or share it","A voice belongs to the person who is speaking, so ask first."]
    ]},
    {id:"e6u10-l3-x5", type:"spot", q:"A teacher wrote a plan. Tap each part that is **wrong or misleading**.", ask:"wrong or misleading", parts:[
      "“", {t:"Every speaker gets the same task.", flag:false, why:"If every speaker gets the same task, the comparison is fair."}, " ", {t:"Learners write a score from 1 to 5 for how easy each speaker is.", flag:true, why:"A score ranks people. Ask learners what helped them, not how well the speaker did."}, " ", {t:"I teach four key words before the first play.", flag:false, why:"Learners get support before they listen, so this part of the plan is fine."}, " ", {t:"Learners guess the country of each speaker from the voice.", flag:true, why:"If learners guess where a real person comes from, they’re judging that person. The class should use the archive’s label."}, " ", {t:"I credit the Speech Accent Archive and the speaker.", flag:false, why:"The license says that you must give credit."}, " ", {t:"The clip of one speaker shows how everyone in that city speaks.", flag:true, why:"The clip shows how one person speaks, so it can’t show how a whole city does."}, "”"
    ]},
    {id:"e6u10-l3-x6", type:"number", q:"A teacher plans two clips a week for six weeks. Each clip is played three times. How many plays are there in total?", answer:36, tol:0, unit:"plays", why:"First find the number of clips: 2 × 6 weeks = 12. Then multiply by the plays: 12 × 3 = 36 plays.", wrongs:[{v:12, tol:0, why:"You counted the clips, but each clip is played three times."},{v:18, tol:0, why:"You multiplied 6 weeks by 3 plays, but there are two clips each week."}], hint2:"First find the number of clips, and then multiply by the number of plays."},
    M("e6u10-l3-x7","You will hear a speaker from Singapore. The archive says that English is his first language and that he always lived in Singapore. Whatever you hear, which claim is the most careful?",2,[
      ["“This clip shows the Singapore accent.”","You’re hearing only one person, and no clip can show how a whole country speaks."],
      ["“His English must be weaker, because he also speaks four other languages.”","Speaking other languages doesn’t make a person’s English weaker. This claim also ranks the speaker."],
      ["“I can write the food words I hear, and I will not judge the speaker.”","This claim is about your own task as a listener, so it stays within the evidence. You could also describe what helped you."],
      ["“I can tell his grammar from this clip.”","The speaker is reading a printed paragraph, so you can only study the pronunciation, not the grammar."]
    ], {listen:"e6u10-l3-a2", hint:"The answer does not depend on what the speaker does. Think about what a clip can show."}),
    {id:"e6u10-l3-x8", type:"explain", q:"Design a short listening activity that uses two speakers and does not rate anyone. Write the steps.", size:"4–6 sentences", prompt:"First, learners …", hint:"Use the cycle, the same task for both speakers, a support step and a reflection.", points:["Gives the same task for both speakers","Includes support before the first play, such as key words","Uses at least two steps of the cycle, such as gist and check with the text","Ends with a reflection on what helped, and no score or ranking"], model:"First, learners read three key words and predict the topic. Then they listen to the first speaker for the gist and write what the text is about. Next they listen again for details and check their notes with the text. They repeat the same task with the second speaker. At the end, they write one thing that helped them understand, and nobody gives a score."}
   ],
   apply:{
    intro:"These tasks use your own notes and, if you like, the recordings in this unit.",
    tasks:[
     {t:"Keep a listening notebook for one week", how:[
       "Each day, listen to one clip for one or two minutes. Use this unit’s clips, or another open source whose license you have checked.",
       "Write the date, the speaker’s place from the label, one word you missed and what helped.",
       "At the end of the week, write which strategy helped you most."
     ], write:"Seven short notes… the strategy that helped most…"},
     {t:"Write a rule card for a listening class", how:[
       "Write the five rules of a fair listening task on one card, in your own words.",
       "Add one example task that follows the rules and one task that you would avoid.",
       "Write one sentence that you could say to a class about why you do not ask for ratings."
     ], write:"My five rules… a fair task and a task to avoid… the sentence for the class…"}
    ],
    proof:"A notebook of seven short notes, or a rule card with five rules and two example tasks."
   },
   read:[
    {book:"eling", where:"Chapter 10, Language Variation and Change, section 10.6 “Sociolinguistic correlations: Place”", note:"Read it for the idea that place matters for speech, and that a speaker is more than a place."}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"e6u10-l4", title:"Grammar, vocabulary and assessment", minutes:55,
   hook:{q:"A student writes, “You are coming tomorrow, isn’t it?” The task asks for a standard tag question. What is the most helpful first response?", options:["“That is wrong. Please fix it.”","“Many speakers use *isn’t it?* in this way, and it is recorded for Indian English. For this task, use *aren’t you?*.”","“Say nothing, because it is a variety feature.”","“Your English is poor.”"], answer:1, reveal:"**Name the feature and the task.** The invariant tag *isn’t it?* is documented for Indian English (Unit 5). The reply respects the variety and still prepares the student for the task."},
   goals:[
     "Separate a feature of a variety, a learner pattern and a slip, and ask four questions to decide",
     "Use eWAVE as a reference, and say what it can and cannot tell a teacher",
     "Teach local and shared words, and spelling, without calling a variety wrong",
     "Explain what tests reward, and why that does not make other forms wrong",
     "Mark fairly, and give feedback that does not “correct” someone’s variety"
   ],
   learn:[
    {h:"Three kinds of form that differ from the textbook", body:[
      {lead:"A form that differs from the textbook can be a feature of a variety, a learner pattern or a slip. The response is different for each."},
      {table:[["Kind","What it is","A typical sign"],["Feature of a variety","A regular pattern that many speakers share","It is documented, and many speakers use it the same way"],["Learner pattern","A rule that a learner is building","It appears often in one learner, and may come from the first language"],["Slip","A mistake that the writer would fix","It appears once, and the writer can correct it"]]},
      "The line between a feature and a pattern is not always clear. A learner in Japan who writes *isn’t it?* in every tag may have learned it from a book, from a teacher or from a first-language habit. The eWAVE atlas records varieties and communities, and it does not record every learner.",
      "A teacher can ask four questions. The diagram shows the order.",
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="18" text-anchor="middle">Four questions for a surprising form</text><rect class="d-soft" x="30" y="30" width="280" height="50" rx="8" stroke-width="2"/><text x="170" y="51" text-anchor="middle">1. Is it regular?</text><text class="s" x="170" y="69" text-anchor="middle">same form, same use, many times</text><path class="d-ink" d="M170 82L170 96" fill="none" stroke-width="2"/><path class="d-inkf" d="M162 92L170 104L178 92z"/><rect class="d-sage" x="30" y="106" width="280" height="50" rx="8" stroke-width="2"/><text x="170" y="127" text-anchor="middle">2. Is it documented?</text><text class="s" x="170" y="145" text-anchor="middle">a variety, or a learner pattern</text><path class="d-ink" d="M170 158L170 172" fill="none" stroke-width="2"/><path class="d-inkf" d="M162 168L170 180L178 168z"/><rect class="d-lup" x="30" y="182" width="280" height="50" rx="8" stroke-width="2"/><text x="170" y="203" text-anchor="middle">3. Does it block understanding?</text><text class="s" x="170" y="221" text-anchor="middle">for this reader or listener</text><path class="d-ink" d="M170 234L170 248" fill="none" stroke-width="2"/><path class="d-inkf" d="M162 244L170 256L178 244z"/><rect class="d-gold" x="30" y="258" width="280" height="56" rx="8" stroke-width="2"/><text x="170" y="280" text-anchor="middle">4. What does the task need?</text><text class="s" x="170" y="298" text-anchor="middle">accept, explain, or teach the form</text></svg>', alt:"Four boxes in a column joined by arrows: is it regular, is it documented, does it block understanding, and what does the task need.", cap:"The first three questions describe the form. The fourth decides what to do."}
    ]},
    {h:"eWAVE as a reference", body:[
      {lead:"eWAVE is a good first place to check a grammar feature, and it does not decide what is right in a classroom."},
      "The [[we-ewave|electronic World Atlas of Varieties of English]] (eWAVE 3.0) maps 235 grammar features across 77 Englishes, which are 51 varieties of English and 26 English-based pidgins and creoles. It is edited by Bernd Kortmann, Kerstin Lunkenheimer and Katharina Ehret, and it is licensed CC BY 3.0. The earlier units used it for features of Irish, Indian, Nigerian and other Englishes.",
      {table:[["Example sentence","Documented as","A form a task may require"],["*You are coming tomorrow, isn’t it?*","The invariant tag *isn’t it?*, in Indian English (Unit 5)","*aren’t you?*"],["*She is having two brothers.*","The progressive with stative verbs, in Indian English (Unit 5)","*She has two brothers.*"],["*I’m after finishing the report.*","The *after*-perfect, in Irish English (Unit 3)","*I’ve just finished the report.*"],["*He doesn’t know nothing about it.*","Negative concord, in many varieties, including African American English (Unit 4)","*He doesn’t know anything about it.*"]]},
      "Read the table in two directions. The middle column says that each form is a regular feature of a community. The right column says what one task may need. Both are true at the same time.",
      "Be careful in two ways. First, eWAVE shows what speakers of a variety do, and it does not say that a learner who writes the form is a speaker of that variety. Second, it cannot say that a form is acceptable in a particular exam or a particular reader’s eyes. The task decides that."
    ]},
    {h:"Words and spelling", body:[
      {lead:"Vocabulary is the easiest place to show that local forms are normal and shared forms are useful."},
      "Earlier units gave many local words: *prepone*, *lakh* and *crore* in Indian English (Unit 5), *comfort room* in Philippine English (Unit 5), *robot* for a traffic light in South African English (Unit 4), *wee* in Scottish English (Unit 3) and *chop* in West African English (Unit 6). Each word is regular in its community, and a dictionary of that variety may list it.",
      "A teacher can use two aims. For listening and reading, learners should meet many local words, and a short gloss helps. For speaking and writing to a wide audience, learners should choose words that many listeners know, as Unit 8 explained for idioms and fast slang. This is the difference between [[we-receptive-productive|receptive and productive knowledge]]. A learner can understand a word without choosing to use it.",
      "Spelling follows the same idea. American and British spelling are both standard (Unit 4 and How English Works Unit 11). Choose one for a text and keep it. A learner who writes *colour* in one place and *color* in another has made an inconsistency, and a teacher can mark the inconsistency. A learner who writes *colour* consistently in a task that accepts it has not made an error.",
      "Japanese words in English talk need care too. Unit 8 showed that *wasei-eigo* words are Japanese words. In an English conversation, a listener may not know them, so the speaker can choose the English word."
    ]},
    {h:"What tests reward", body:[
      {lead:"A test is a tool with one purpose. Its documents say which English it rewards."},
      "A [[we-construct|construct]] is what a test claims to measure, for example writing for an academic reader. The test’s documents define a target. Some tests accept more than one variety of spelling and sound, and some ask for one. A teacher should read the test’s own guidance and not rely on rumors.",
      "This matters for fairness. If a test rewards one variety, a learner who wants to pass should prepare for that variety. That is a fact about the test. It is not a claim that other varieties are wrong. A teacher can say, “For this task, use X”, and later say, “In other places, Y is also used”.",
      "Matsuda’s (2012) edited volume has a chapter titled “Assessing Proficiency in EIL”, and McKay (2002) discusses standards in her third chapter. They raise questions that this lesson cannot settle. Should an EIL class test understanding between people? Should a test accept several varieties? Read them if you design assessments.",
      {warn:"“Not accepted in this task” and “wrong” are different messages. A mark can reflect the first without teaching the second."}
    ]},
    {h:"Fair marking and feedback", body:[
      {lead:"Fair marking is planned before the marking begins."},
      "A [[we-rubric|rubric]] is a table of criteria and marks. A fair rubric for writing separates the task, the organization and the language. It also lists in advance which forms the task requires and which it accepts. If two teachers mark the same text, they should agree on this list.",
      {list:[
        "**List accepted forms.** Write down which spelling system the task uses and which local forms you will accept.",
        "**Mark patterns once.** If the same feature appears five times, comment on the pattern and take marks off once. This is a practical suggestion, and you can adapt it.",
        "**Separate understanding from form.** Give marks for whether a reader can follow the writing, and then marks for the required form.",
        "**Ask a second teacher** to mark a sample, and talk about differences.",
        "**Give feedback that teaches.** Say what the task needs, and why."
      ]},
      {table:[["Instead of","Try"],["“Wrong.”","“This is a common form in many Englishes. This task needs *aren’t you?*.”"],["“Bad English.”","“Your meaning is clear. Let’s make the tag match the task.”"],["Marking every instance","Marking the pattern once, with an example"],["“Native speakers do not say that.”","“Many speakers say it, and readers of this report expect X.”"]]},
      "Feedback also protects the learner’s identity. A teacher can ask, “Who will read this?”. The answer shows which form to choose. Feedback gives information. It does not ask a learner to give up a variety.",
      {key:"Name the feature, name the task, and choose the form for the reader. Plan accepted forms before marking, and mark patterns once."}
    ]}
   ],
   try:[
    M("e6u10-l4-x1","A student writes, “She is having two brothers.” The first question a teacher should ask is:",1,[
      ["“Who taught you this mistake?”","This question blames the learner, and it doesn’t describe the form."],
      ["“Is this form regular, and is it documented for a variety?”","Start by describing the form. The progressive with stative verbs is documented for Indian English."],
      ["“How many marks will I take off?”","Marks come at the end, when you know what the task needs."],
      ["“Which first-language speaker would say this?”","This question asks about a person, but the teacher should look at the form first."]
    ]),
    {id:"e6u10-l4-x2", type:"sort", q:"Is each form a documented feature of a variety of English, or is it more likely a slip?", buckets:["Documented feature of a variety","Slip or inconsistency"], items:[
      {t:"The tag *isn’t it?* used for many subjects (Indian English)", b:0, why:"This tag is documented for Indian English, for example in eWAVE, an atlas of the grammar of many Englishes."},
      {t:"*I’m after eating* for “I have just eaten” (Irish English)", b:0, why:"Irish English has a regular *after*-perfect."},
      {t:"A writer types *the the* once in a long text", b:1, why:"The writer repeated a word only once in a long text, so it’s a slip."},
      {t:"A writer writes *recieve* once and *receive* five times", b:1, why:"The writer spells the word correctly five times, so the one odd form is a slip."},
      {t:"Habitual *do be* (Irish English)", b:0, why:"Habitual *do be* is a documented feature of Irish English."},
      {t:"A writer uses *colour* in one line and *color* in the next", b:1, why:"Both spellings are standard. The problem is that the writer mixes them in one text."}
    ]},
    {id:"e6u10-l4-x3", type:"order", q:"Put the teacher’s steps in order when a surprising form appears in a student’s work.", items:[
      {t:"Notice the form and see whether it is regular", why:"If the form is regular, the writer is following a rule."},
      {t:"Check whether it is documented for a variety", why:"You can look the form up, for example in eWAVE, an online atlas of the grammar of many Englishes."},
      {t:"Ask whether it blocks understanding for the reader", why:"A text is written to be understood, so ask whether the reader can follow it."},
      {t:"Check what the task and the reader need", why:"The task decides which form the student needs."},
      {t:"Respond: accept, explain or teach the required form", why:"You can only respond well after you’ve done all four checks."}
    ]},
    {id:"e6u10-l4-x4", type:"match", q:"Match each term to its meaning.", pairs:[
      ["eWAVE","An atlas of grammar features of many Englishes","eWAVE lists 235 features and 77 Englishes."],
      ["Construct","What a test claims to measure","You can find the construct in the test’s own documents."],
      ["Rubric","A table of criteria and marks","A good rubric lists the accepted forms before anyone starts marking."],
      ["Receptive knowledge","Understanding a word when you hear or read it","Learners may understand a word but choose not to use it themselves."],
      ["Productive knowledge","Using a word when you speak or write","The words that learners produce should suit their audience."]
    ]},
    {id:"e6u10-l4-x5", type:"spot", q:"A teacher wrote these marking notes. Tap each one that is **unfair or misleading**.", ask:"unfair or misleading", parts:[
      "“", {t:"Before marking, I list the spelling system and the local forms that I accept.", flag:false, why:"With a list like this, marking is fair and clear."}, " ", {t:"If *isn’t it?* appears six times, I take off six marks.", flag:true, why:"These six examples are one pattern. It’s better to mark a pattern once and write a comment."}, " ", {t:"A form that eWAVE documents is acceptable in every exam.", flag:true, why:"eWAVE shows what speakers do, but each task and test decides what it accepts."}, " ", {t:"I tell students that a form is not accepted in this task, and I do not say that it is wrong.", flag:false, why:"This tells the students the truth: the form doesn’t fit this task, but it isn’t wrong in itself."}, " ", {t:"I give marks for whether a reader can follow the writing.", flag:false, why:"Whether a reader can follow the writing is a separate criterion, so it can have its own marks."}, " ", {t:"A student who writes *colour* consistently has made an error on a task that accepts both spellings.", flag:true, why:"The task accepts this spelling system and the student uses it consistently, so there’s no error."}, "”"
    ]},
    {id:"e6u10-l4-x6", type:"number", q:"A writing task has 20 marks: 8 for the task, 6 for organization and 6 for language in the required form. A student gets full marks for the task and organization, and 4 out of 6 for language. What is the student’s total?", answer:18, tol:0, unit:"marks", why:"Add the three parts: 8 + 6 + 4 = 18 marks out of 20.", wrongs:[{v:14, tol:0, why:"You left out the 4 marks for language: 8 + 6 = 14."},{v:16, tol:0, why:"You subtracted 4 from 20, as if the student had lost 4 marks. The student lost only 2."}], hint2:"Add the marks that the student earned in each part."},
    M("e6u10-l4-x7","Two essays are consistent in spelling. One uses *color*, and the other uses *colour*. The task says that both American and British spelling are accepted. What is the fair mark for spelling?",0,[
      ["The same mark for both, if each essay is consistent","The task accepts both spelling systems, so you only need to check that each essay is consistent."],
      ["A higher mark for *color*, because it is more common","The task accepts both spellings, so it would be unfair to give a better mark for the one you prefer."],
      ["A higher mark for *colour*, because it looks more formal","The task accepts both spellings, and looking more formal isn’t one of the criteria."],
      ["No mark for either, because each is a variety","Both spellings are standard, and the task accepts them."]
    ]),
    {id:"e6u10-l4-x8", type:"explain", q:"A student has written “You are coming tomorrow, isn’t it?” in a report. Write feedback in two or three sentences.", size:"2–4 sentences", prompt:"This form is common in many Englishes, and …", hint:"Name the feature, name the task and the reader, and say what to use.", points:["Says that the form is a regular feature in some varieties","Says what this task or reader needs","Gives the required form, for example *aren’t you?*","Does not call the student’s English wrong"], model:"This form is common in many Englishes, and it is a regular tag in Indian English. In this report, your reader expects the tag to match the verb, as in “You are coming tomorrow, aren’t you?”. Your meaning is clear, and this change helps your reader."}
   ],
   apply:{
    intro:"These tasks use your own notes and one free web page. Nothing needs an account.",
    tasks:[
     {t:"Check one feature in eWAVE", how:[
       "Open the [eWAVE atlas](https://ewave-atlas.org/) and find the page of features.",
       "Choose one feature that this course mentioned, such as the invariant tag or the *after*-perfect.",
       "Write where it is recorded, and one sentence about what the atlas cannot tell a teacher."
     ], write:"The feature… where it is recorded… what the atlas cannot tell a teacher…"},
     {t:"Write a short marking guide", how:[
       "Choose a short writing task, such as an email to a customer.",
       "List the spelling system, three accepted local forms and two forms that the task requires.",
       "Write four feedback sentences that follow the table in this lesson."
     ], write:"The task… the accepted and required forms… four feedback sentences…"}
    ],
    proof:"A page with one eWAVE feature, and a marking guide with accepted forms and four feedback sentences."
   },
   read:[
    {book:"eling", where:"Chapter 10, Language Variation and Change, section 10.2 “Language varies”", note:"Read it after this lesson for the idea that variation is normal in every language."}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"e6u10-l5", title:"Putting it together: a plan for a class, and ten units in one page", minutes:60,
   hook:{q:"A teacher has one 50-minute lesson each week and a set textbook. She wants to bring in the ideas of this course. Which plan fits best?", options:["Replace the textbook with recordings of many varieties","Add short routines to the existing lessons, and keep the textbook and the exam target","Stop all pronunciation teaching","Teach one new variety every week for speaking"], answer:1, reveal:"**Add short routines.** A teacher works inside a curriculum, a textbook and an exam. A routine of ten or fifteen minutes can add listening, priorities for pronunciation, repair phrases and careful feedback without replacing anything."},
   goals:[
     "Turn the ideas of Lessons 1 to 4 into a short plan for a class in Japan",
     "Adapt a plan to a curriculum, a textbook and an exam, without replacing them",
     "Answer common concerns from parents and colleagues in a neutral way",
     "Review the main ideas of all ten units, and say how each helps a teacher or a learner"
   ],
   learn:[
    {h:"From ideas to a plan", body:[
      {lead:"A plan needs six decisions, and the first four lessons of this unit gave you one decision each."},
      {table:[["Decision","Question","Lesson"],["Goal and model","Who will learners talk to, and which reference model fits?","1"],["Pronunciation","Which features come first, and which can vary?","2"],["Listening","Which speakers, which task, and how often?","3"],["Grammar and words","Which local forms do we accept, and which does the task need?","4"],["Assessment","What does the test reward, and how do we mark fairly?","4"],["Feedback","How do we give information without “correcting” a variety?","2 and 4"]]},
      "A plan does not have to be long. It has to be honest about its limits. The teacher works inside a curriculum, a textbook and often an exam. The plan adds to them. It does not replace them."
    ]},
    {h:"An example plan for a class in Japan", body:[
      {lead:"This example is a design, and it is not a description of any real school or program."},
      "Japan’s national curriculum states what each school subject teaches, and Unit 8 explained that the education ministry revises it about every ten years. Since 2020, English has been a formal subject in grades 5 and 6, and foreign language activities start in grade 3. A teacher in a school follows this curriculum. A teacher of adults has more freedom, but may still use a textbook and a test.",
      "The plan below suits a class of teenagers or adults who meet for one 50-minute lesson a week for eight weeks. Each week uses ten to fifteen minutes. The rest of the lesson follows the textbook.",
      {table:[["Week","Focus","Activity (about 15 minutes)"],["1","Who uses English","A needs analysis: learners write who they will speak English with (Units 1 and 8)"],["2","Listening, first round","Two speakers, the listening cycle, no ratings (Lesson 3)"],["3","Pronunciation priorities","Clusters and nuclear stress with *spoons*, *snow* and *Please call STELLA* (Lesson 2)"],["4","Katakana English and wasei-eigo","Compare Japanese words with English words, and choose the word a listener can follow (Unit 8)"],["5","Understanding each other","Repair phrases in pairs (Unit 8)"],["6","Feature or error?","Four sentences, with the response: accept, explain or teach the required form (Lesson 4)"],["7","Writing for a reader","A short email, with a rubric that lists accepted forms (Lesson 4)"],["8","Reflection","Learners write what helped, and the teacher reviews the plan (Lesson 1)"]]},
      "The plan has a pattern. Each week has one clear skill, one short task and one link to the course. The teacher can change the order, shorten the activities or repeat a week.",
      {tip:"Keep the exam target in view. If a test accepts one spelling system or one sound model, say so in week 1, and prepare for it. The plan adds understanding and listening, and it does not change the target."}
    ]},
    {h:"Toby plans a community class (imagined)", body:[
      {lead:"A teacher with experience can still choose to add other voices."},
      "Toby Whitlock grew up in Tasmania, Australia. He taught English at a country school in Japan for two years, and now he is a master’s student in Japanese linguistics. This scene is imagined. Suppose that a community group asks him to plan a short English class for adults in a small town.",
      "Toby knows that his own English is one variety among many, and Unit 4 described Australian English as a full system. He would not make it the only model. He would bring recorded voices from several places, and he would ask the adults who they expect to speak English with. If most of them expect to meet visitors from many countries, he would teach the priorities of Lesson 2 and practice the repair phrases of Unit 8. He would avoid idioms and fast slang in his own talk, as Unit 8 suggested.",
      "Toby would also remember his own learning of Japanese. A learner who speaks with care and asks for repetition is not weak. This helps him to give the adults the same kind of respect."
    ]},
    {h:"Answering the questions you will get", body:[
      {lead:"Parents, colleagues and learners will ask about the plan. A neutral answer uses what you have learned."},
      {table:[["Concern","A neutral reply","Basis"],["“Will this lower exam scores?”","“The plan adds short routines. The exam target stays the same, and we prepare for it.”","The test’s own documents (Lesson 4)"],["“We want a first-language model.”","“We teach a clear reference model. We also add listening to many voices, because learners will meet them.”","Lessons 1 and 3"],["“I am not a first-language speaker, so I am not a good model.”","“Learners need a clear model and many voices. Kirkpatrick (2010) proposes that local multilingual teachers can be good models.”","Unit 8, and Unit 9 on native-speakerism"],["“There is no time.”","“Ten minutes a week is enough to start: one clip, one task.”","Lesson 3"],["“Learners laugh at some accents.”","“We describe what helps understanding. We do not rank or mock speakers, and every variety is a full system.”","Unit 1 and Lesson 3"]]},
      "A neutral reply does not claim more than the evidence gives. Several ideas in this course are proposals or early results, such as the Core and functional load. Say so when you explain them."
    ]},
    {h:"Ten units in one page", body:[
      {lead:"The course has three parts. Each part gave you tools for the next."},
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="18" text-anchor="middle">The course in three parts</text><rect class="d-sage" x="14" y="30" width="312" height="84" rx="8" stroke-width="2"/><text x="170" y="52" text-anchor="middle">Part 1: How English became many Englishes</text><text class="s" x="170" y="74" text-anchor="middle">1 One language, many Englishes</text><text class="s" x="170" y="94" text-anchor="middle">2 How English spread</text><rect class="d-lup" x="14" y="124" width="312" height="104" rx="8" stroke-width="2"/><text x="170" y="146" text-anchor="middle">Part 2: A tour of the Englishes</text><text class="s" x="170" y="166" text-anchor="middle">3 Britain, Ireland · 4 North America and others</text><text class="s" x="170" y="186" text-anchor="middle">5 South and Southeast Asia · 6 Africa, Caribbean</text><text class="s" x="170" y="206" text-anchor="middle">7 Pidgins and creoles</text><rect class="d-gold" x="14" y="238" width="312" height="84" rx="8" stroke-width="2"/><text x="170" y="260" text-anchor="middle">Part 3: Using and teaching Englishes</text><text class="s" x="170" y="282" text-anchor="middle">8 English as a shared language · 9 Attitudes</text><text class="s" x="170" y="302" text-anchor="middle">10 Teaching across Englishes</text></svg>', alt:"Three bands from top to bottom. Part 1 has Units 1 and 2. Part 2 has Units 3 to 7. Part 3 has Units 8 to 10.", cap:"The course in three parts."},
      {table:[["Unit","The main idea","In teaching"],["1","Varieties are full systems. Circles describe history and role, not skill.","Do not rank learners or varieties."],["2","English spread through settlement, colonial rule and global media. Schneider’s model describes change.","Explain where a variety comes from."],["3","RP is one accent with a social history. Scottish and Irish English have their own features.","Use reference accents as tools, not as the standard of all English."],["4","General American, Canadian, Australian and other varieties are rule-governed.","Describe features, and do not mock them."],["5","Indian, Singapore and Philippine English have regular features and a range of styles.","Use eWAVE and sources to check a feature."],["6","African and Caribbean Englishes have their own histories. Language and school are linked.","Respect the whole repertoire of a learner."],["7","Pidgins and creoles are full languages with grammar.","Never call a creole “broken English”."],["8","ELF is a way of using English. The Core is a proposal about priorities. Accommodation is shared work.","Teach strategies, and plan priorities."],["9","Listeners judge accents, and identity and power matter.","Never ask learners to rank speakers."],["10","Choose a model on purpose, listen widely and mark fairly.","Plan with the learner’s goals."]]},
      "Unit 9 explained how listeners judge ways of speaking, for example with the matched-guise technique (Lambert and colleagues, 1960). It also looked at native-speakerism (Holliday 2006), at published studies of hiring, and at linguistic imperialism (Phillipson 1992) and its critics.",
      "Phillipson named five beliefs about teaching that he called fallacies: the monolingual, native-speaker, early-start, maximum-exposure and subtractive fallacies (Unit 9). This unit touches on three of them. Lesson 1 did not treat a first-language speaker as the only possible model. In week 4 of the plan, learners compare Japanese words with English words, so their first language has a place in the class. The early-start and maximum-exposure beliefs are about when English starts and how much of it a class gets. This unit does not take a side on them.",
      {key:"Many Englishes means many full systems. A teacher chooses a model on purpose, teaches for understanding, listens widely, and marks and gives feedback fairly."}
    ]}
   ],
   try:[
    M("e6u10-l5-x1","Which part of the plan for a class in Japan is the best fit for week 4?",1,[
      ["A needs analysis of what the learners need English for, and with whom","The needs analysis is the activity for week 1."],
      ["Comparing Japanese words from English with the English words","Learners also choose the word that a listener can follow. In Unit 8 you learned that katakana English and wasei-eigo are Japanese words."],
      ["A rubric with accepted forms for a writing task","The rubric belongs to week 7."],
      ["Repair phrases in pairs","The repair phrases belong to week 5."]
    ]),
    {id:"e6u10-l5-x2", type:"sort", q:"In which part of the course does each idea belong?", buckets:["Part 1: how English became many Englishes (Units 1–2)","Part 2: a tour of the Englishes (Units 3–7)","Part 3: using and teaching Englishes (Units 8–10)"], items:[
      {t:"Kachru’s three circles", b:0, why:"You met Kachru’s circles in Unit 1."},
      {t:"Schneider’s Dynamic Model", b:0, why:"Schneider’s model was a topic of Unit 2."},
      {t:"The Scottish Vowel Length Rule", b:1, why:"You met this rule in Unit 3, on Britain and Ireland."},
      {t:"Tok Pisin and Krio", b:1, why:"Tok Pisin and Krio were examples in Unit 7, on pidgins and creoles."},
      {t:"The Lingua Franca Core", b:2, why:"You met the Core in Unit 8, on English as a shared language."},
      {t:"Functional load", b:2, why:"Functional load is a topic of this unit, Unit 10."},
      {t:"The matched-guise technique", b:2, why:"The matched-guise technique came up in Unit 9, on attitudes."},
      {t:"Philippine English and Taglish", b:1, why:"You met Philippine English and Taglish in Unit 5."}
    ]},
    {id:"e6u10-l5-x3", type:"match", q:"Match each unit to its main idea.", pairs:[
      ["Unit 1","Circles describe the history and role of English, not skill","Kachru’s circles don’t rank people by skill."],
      ["Unit 4","General American, Canadian and Australian English are rule-governed varieties","Each of these varieties is a full system with its own rules."],
      ["Unit 6","African and Caribbean Englishes have their own histories","Unit 6 also showed that language and school are linked."],
      ["Unit 7","Creoles are full languages with grammar","“Broken English” is the wrong name for a creole."],
      ["Unit 8","The Lingua Franca Core is a proposal about priorities","Unit 8 also showed that accommodation is work that speakers share."],
      ["Unit 10","A teacher chooses a model on purpose and marks fairly","Listening to many voices is part of the plan in this unit too."]
    ]},
    {id:"e6u10-l5-x4", type:"order", q:"Put these steps for planning a few weeks of English lessons in a sensible order.", items:[
      {t:"Ask what the learners need English for", why:"Ask about goals first, because they shape every other decision."},
      {t:"Read what the curriculum, textbook and exam require", why:"You can’t change these requirements, so your plan has to fit them."},
      {t:"Choose a reference model and pronunciation priorities", why:"Now that you know the goals and the requirements, you can choose a target for speaking and writing."},
      {t:"Add listening, repair phrases and feedback routines", why:"These routines support the target and prepare learners for other voices."},
      {t:"Review the plan after a few weeks", why:"Goals and needs can change, so the plan should change with them."}
    ]},
    {id:"e6u10-l5-x5", type:"spot", q:"A teacher wrote these notes about the class plan. Tap each statement that is **wrong or misleading**.", ask:"wrong or misleading", parts:[
      "“", {t:"The plan adds short routines to the textbook lessons.", flag:false, why:"The routines are added to the textbook lessons and don’t replace them."}, " ", {t:"The plan lets me ignore the exam target.", flag:true, why:"The exam target stays the same. The plan adds practice in listening and understanding."}, " ", {t:"I will not ask learners to rate speakers.", flag:false, why:"When learners rate speakers, they’re judging people and not listening."}, " ", {t:"Katakana English words are mistakes in English.", flag:true, why:"Katakana English words are Japanese words, so they aren’t mistakes. In an English conversation, a speaker can choose the English word."}, " ", {t:"A neutral reply to a parent does not claim more than the evidence gives.", flag:false, why:"Some of these ideas are only proposals or early results, so careful wording is right here."}, " ", {t:"This plan is the way that all classes in Japan teach.", flag:true, why:"This plan is only an example. It doesn’t describe any real school or program."}, "”"
    ]},
    {id:"e6u10-l5-x6", type:"number", q:"The routines in the plan take 15 minutes of each 50-minute lesson. The plan lasts 8 weeks, with one lesson a week. How many minutes do the routines take in total?", answer:120, tol:0, unit:"minutes", why:"Multiply the minutes by the weeks: 15 × 8 = 120 minutes, which is two hours.", wrongs:[{v:400, tol:0, why:"You multiplied 50 × 8, which counts the whole lessons."},{v:23, tol:0, why:"You added 15 and 8. Multiply them instead."}], hint2:"Multiply the minutes of the routines by the number of weeks."},
    M("e6u10-l5-x7","In the imagined scene, Toby plans a community class for adults. Which choice fits the ideas of this unit best?",2,[
      ["He teaches only his own Australian English, because he knows it best.","Toby’s voice would be the only model in the class, and learners need to hear other voices too."],
      ["He tells the adults to lose their accents.","The unit teaches that having an accent isn’t the same as being hard to understand. Feedback should also protect a learner’s identity."],
      ["He asks who the adults expect to speak English with, and adds recorded voices from several places.","Toby starts with a needs analysis, and then he adds a listening plan with many voices."],
      ["He rates the recorded speakers and plays only the best.","Rating speakers is a task that teachers should avoid."]
    ]),
    {id:"e6u10-l5-x8", type:"explain", q:"Write the first paragraph of your own plan for a class or for your own study. Name the learners’ goal, the reference model and two routines.", size:"4–6 sentences", prompt:"My learners need English for …", hint:"Use the six decisions: goal and model, pronunciation, listening, grammar and words, assessment, and feedback.", points:["Names the learners’ goal and who they will speak to","Chooses a reference model and gives a reason","Names two routines, such as a listening cycle or repair phrases","Says how the plan fits the exam or textbook"], model:"My learners need English for work with colleagues from several countries. I will use General American as the reference model for speaking and writing, because our textbook and test use it. Each week I will add two routines: a listening cycle with two speakers and a pair task with repair phrases. The routines take fifteen minutes and fit inside the textbook lesson. We will not rate any speaker, and the test target stays the same."}
   ],
   apply:{
    intro:"These tasks use your own notes. They can describe a real class or an imagined one.",
    tasks:[
     {t:"Write a plan for eight weeks", how:[
       "Choose a class: teenagers, adults or yourself as a learner.",
       "Copy the table of the example plan, and change the focus and the activity for each week.",
       "Add one sentence per week that links to a lesson or a unit of this course."
     ], write:"The class… eight weeks with a focus and an activity… the links…"},
     {t:"Prepare answers to three concerns", how:[
       "Choose three concerns from the table that you are most likely to hear.",
       "Write a neutral reply for each, in two sentences or fewer.",
       "Mark which reply uses a proposal or an early result, and add a hedge."
     ], write:"Three concerns… three replies… the hedges…"}
    ],
    proof:"An eight-week plan with links to the course, and three neutral replies with hedges."
   },
   read:[
    {book:"eling", where:"Chapter 10, Language Variation and Change, section 10.3 “Language changes”", note:"Read it as a look back at the course: varieties change, and nobody’s English is frozen."}
   ]
  }
  ],
  checkpoint:["e6u10-q07","e6u10-q16","e6u10-q23","e6u10-q30","e6u10-q35","e6u10-q36","e6u10-q37","e6u10-q38","e6u10-q39","e6u10-q40","e6u10-q41","e6u10-q42"],
  codex:[
   {id:"we-which-english-to-teach", title:"Which English to teach: models and learner goals", aka:["instructional model","EIL","native-speaker model","local standard"], tags:["world englishes","teaching"],
    summary:"A class always has a model. Writers describe native-speaker, local-standard and lingua franca models, and learners’ goals help a teacher choose.",
    levels:{
     starter:[
      "Every English class has an **instructional model**: the variety that learners are asked to aim at. You hear it in the audio, see it in the spelling and notice it in the teacher’s speech. Often nobody chose it on purpose.",
      "Writers on teaching describe three models. In the **native-speaker model**, learners aim at a first-language variety such as General American or Southern British English. In the **local-standard model**, learners aim at the educated English of their own country. In the **lingua franca model**, learners aim at being understood by many kinds of speaker.",
      "A teacher can choose by asking what the learners need. Who will they talk to? Which exam is coming? What materials and teachers are there? A common choice is one reference model for speaking and writing, and many voices for listening. A model is a target, and it is not a ranking of people."
     ],
     builder:[
      "Kirkpatrick (2007) compares an exonormative native-speaker model, an endonormative nativized model and a lingua franca model in *World Englishes: Implications for International Communication and English Language Teaching* (Cambridge University Press). Each model has strengths and limits. A native-speaker model has many books and tests, but several first-language varieties exist. A local standard matches local use, but it needs a variety that people have described and accepted. A lingua franca model matches talk between additional-language speakers, but ELF is not one variety, so there is no fixed target to test.",
      "McKay (2002) and Matsuda (2012) write about English as an international language (EIL). A published review of McKay’s book says that she describes an international language as one that is not tied to one nation or culture, and that she treats learners as bilingual users of English. Matsuda’s edited volume has chapters on choosing an instructional variety, materials, assessment and teacher education, and it shows courses and classroom ideas.",
      "A needs analysis is a short study of what learners need. Five questions help: who will you speak or write to, which skills matter, which exams are coming, where will you use English, and what do you want your English to say about you? Then a teacher can choose a model and explain the choice."
     ],
     pro:[
      "The three-model scheme is a simplification. In practice, a class often mixes them. A textbook may use a first-language model for sound and spelling, the teacher may speak a local variety, and the learners may talk with additional-language speakers outside class. A useful question is which part of the mix is a choice and which part just happened by chance.",
      "Be careful with attributions. This entry gives only what a published review or a table of contents shows about the books. Read Kirkpatrick’s chapters before you say which model he prefers, and read McKay’s and Matsuda’s own arguments before you quote them. Kirkpatrick (2010) separately proposes a multilingual model for ASEAN (Unit 8).",
      "Two points need care. First, the local-standard model depends on codification and acceptance, which Schneider’s model (Unit 2) links to later phases of a variety’s development. Few expanding-circle countries have a variety in that position. Second, exams can set the target. A teacher should read the test’s own documents, and should say “not accepted in this task” and not “wrong”.",
      "Holliday (2006) describes native-speakerism as a widespread ideology in English teaching. In it, “native-speaker” teachers are seen as representing a “Western culture”, which is treated as the source of the ideals of English and of teaching methods. Unit 9 discusses it, with published studies of hiring. A model for production does not need to be a person’s first language, and a teacher’s own variety does not have to be the only voice in the class."
     ]},
    related:["we-lingua-franca-core-features","we-english-in-japan"],
    read:[{book:"eling", where:"Chapter 1, Human Language and Language Science, section 1.4 “Thinking about standards and “proper” grammar”"}],
    sources:[{t:"Gupta’s review of Kirkpatrick (2007), World Englishes: Implications for International Communication and English Language Teaching, Asian EFL Journal", url:"https://www.asian-efl-journal.com/book-reviews/world-englishes-implications-for-international-communication-and-english-language-teaching/"},{t:"Matsuda (ed., 2012), Principles and Practices of Teaching English as an International Language, Multilingual Matters", url:"https://www.degruyterbrill.com/document/doi/10.21832/9781847697042/html"},{t:"Library record: McKay (2002), Teaching English as an International Language: Rethinking Goals and Approaches, Oxford University Press", url:"https://search.library.uitm.edu.my/Record/wils-310166/Description"}], checked:"2026-11"},
   {id:"we-functional-load-priorities", title:"Pronunciation priorities: functional load and the Lingua Franca Core", aka:["functional load","intelligibility principle","nativeness principle"], tags:["world englishes","teaching","pronunciation"],
    summary:"Functional load counts how many words a sound contrast keeps apart. With the Lingua Franca Core, it helps a teacher decide what to teach first.",
    levels:{
     starter:[
      "Some sound contrasts keep many words apart, and others keep very few. The idea is called **functional load**. The contrast between /p/ and /b/ separates many pairs, such as *pit* and *bit*. The contrast between the two *th* sounds separates very few, such as *thigh* and *thy*.",
      "A teacher with limited time can give more attention to contrasts that keep many words apart. The Lingua Franca Core (Jenkins 2000, Unit 8) gives another view. It lists features that mattered for understanding between additional-language speakers, such as most consonants, word-start clusters, vowel length and nuclear stress.",
      "Both views treat the two *th* sounds as less urgent. They are guides, and they do not say that any sound is wrong. Learners can choose a different goal, and exams may ask for more."
     ],
     builder:[
      "Levis (2005) named two ideas in pronunciation teaching. The nativeness principle says that learners should aim to sound like first-language speakers. The intelligibility principle says that the goal is to be understood, and that a speaker with a noticeable accent can be understood. Munro and Derwing (1995) found that accentedness, comprehensibility and intelligibility are related but partly independent.",
      "Functional load can be estimated by counting minimal pairs. Catford (1987) produced ranked lists, and later summaries say that Brown’s lists (1991) also consider how common the words are and whether the words belong to the same word class. Researchers do not agree on one way to measure it. Munro and Derwing (2006), in *System*, ran an exploratory study. Listeners whose first language was English rated sentences from speakers whose first language was Cantonese. Sentences with consonant changes in high-load contrasts were rated as more accented and less comprehensible than sentences with low-load changes.",
      "A teacher can use the two sources together. Teach first: most consonants, word-start clusters, the puff of air after *p*, *t* and *k*, long and short vowels, and nuclear stress. Teach next: word stress and rhythm, and weak forms for listening. Let vary: the two *th* sounds, dark *l*, weak forms in speech, the exact quality of most vowels, and pitch that shows attitude."
     ],
     pro:[
      "Limits matter. The Core came from a limited set of recorded breakdowns. Critics ask for more speakers and more first languages, and some researchers argue that word stress matters more than the proposal says (Unit 8). Functional load is a statistical idea. A contrast with a low load can still cause a breakdown in one sentence, and the measure depends on how you count.",
      "The Munro and Derwing (2006) study is described as exploratory, and a later review (Sewell 2021) calls its result a preliminary confirmation. Treat it as a first step. A teacher should not present the principle as a law.",
      "Feedback follows from the priorities. Listen for meaning first. Check the context. Ask a choice question, such as “light or right?”. Give a short model. Praise what worked. Do not tell a learner to lose an accent, and do not use the Core to judge any person’s speech. A learner who wants a first-language accent as a goal can have it, and the teacher can still explain the priorities.",
      "In Japan, katakana spellings add a vowel after most consonants, and a Japanese speaker may add vowels in a cluster such as *strike* (Unit 8). A teacher can show the cluster in the English word. How English Works Unit 2 (Lesson 4) and Unit 3 give the tools for minimal pairs, stress and weak forms."
     ]},
    related:["we-lingua-franca-core-features","we-elf-research"],
    sources:[{t:"Sewell (2021), Functional load and the teaching-learning relationship in L2 pronunciation, Frontiers in Communication (reviews Catford 1987, Brown 1991 and Munro and Derwing 2006)", url:"https://www.frontiersin.org/articles/10.3389/fcomm.2021.627378"},{t:"Munro and Derwing (2006), The functional load principle in ESL pronunciation instruction: an exploratory study, System 34(4), 520–531", url:"https://doi.org/10.1016/j.system.2006.09.004"}], checked:"2026-11"},
   {id:"we-listening-plan", title:"A listening plan across Englishes", aka:["listening cycle","perceptual adaptation"], tags:["world englishes","teaching","listening"],
    summary:"A fair listening plan uses one task with many voices, supports the first listening, repeats over weeks and never asks learners to rate a speaker.",
    levels:{
     starter:[
      "Learners meet many Englishes before they speak any of them, so listening needs a plan. A good plan uses many speakers, gives every speaker the same task, and asks what helped understanding.",
      "Use a short cycle for each clip: predict from the topic, listen for the gist, listen for details, check with the text, and say what helped. Teach three or four key words before the first play.",
      "Never ask learners to say who is best, who sounds educated or where a speaker is from. Understanding happens between a speaker and a listener, and a score for a speaker hides this. Teach repair moves too, such as “Could you say that again, please?”."
     ],
     builder:[
      "Bradlow and Bent (2008, *Cognition*) studied how listeners adapt to foreign-accented speech. Listeners whose first language was American English wrote down sentences, played in noise, from talkers with what the study calls a Chinese accent. Training with one talker did not help with a new talker more than practice with the task did. Training with five talkers helped with a new talker who had the same accent, but not with a talker who had a different accent. It was one laboratory study with first-language listeners, so use it as a reason to try a plan with several speakers and not as proof for a class.",
      "The Speech Accent Archive has speakers who read the same paragraph, “Please call Stella”. Because the text is fixed, learners can follow the printed words and listen to sounds. The paragraph shows pronunciation only. It does not show grammar or code-switching, and one speaker is one person.",
      "A six-week plan can pair speakers from different places, repeat one task across weeks, add a week of repair practice with a partner, and end with a private reflection. A notebook helps: date, speaker’s place from the label, one missed word and what helped."
     ],
     pro:[
      "Check the license of every source. The Speech Accent Archive is licensed CC BY-NC-SA 4.0, so credit the archive and the speaker, use it for non-commercial purposes and share any changes under the same license. Mozilla Common Voice is released under CC0. Wikimedia Commons has a license for each file, so read the page of each file. Ask permission before you record or share a visitor’s or a classmate’s voice.",
      "A careful claim about a clip has three parts: what this speaker does, what is typical in the place, and a reminder that one speaker is one person. Never present one speaker as the accent of a country, and do not use a clip to say anything about grammar when the speaker reads a fixed paragraph.",
      "Do not use a listening task to test learners’ attitudes toward speakers. Unit 9 describes research on how listeners judge accents, and the lesson from that research is to avoid tasks that invite such judgments. Ask about the listener’s strategies instead."
     ]},
    related:["we-listening-accents","we-accommodation-theory"],
    sources:[{t:"Bradlow and Bent (2008), Perceptual adaptation to non-native speech, Cognition 106(2)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2213510"},{t:"Speech Accent Archive (Weinberger, George Mason University)", url:"https://accent.gmu.edu/"}], checked:"2026-11"},
   {id:"we-feature-or-error-marking", title:"Feature or error? Marking and feedback across Englishes", aka:["eWAVE in the classroom","fair marking","rubric"], tags:["world englishes","teaching","assessment"],
    summary:"A teacher can ask four questions about a surprising form, use eWAVE as a reference, and mark fairly by listing accepted forms in advance.",
    levels:{
     starter:[
      "A form that differs from the textbook can be a feature of a variety, a learner pattern or a slip. A feature is a regular pattern that many speakers share. A learner pattern is a rule that one learner is building. A slip is a mistake that the writer would fix.",
      "Ask four questions. Is it regular? Is it documented? Does it block understanding? What does the task need? The first three describe the form, and the fourth decides what to do: accept, explain or teach the required form.",
      "When you give feedback, name the feature and the task. For example, “*Isn’t it?* is a common tag in many Englishes. This report needs *aren’t you?*.” Do not say “wrong” when you mean “not accepted in this task”."
     ],
     builder:[
      "eWAVE 3.0 maps 235 grammar features across 77 Englishes (51 varieties of English and 26 English-based pidgins and creoles), and it is licensed CC BY 3.0. Earlier units used it for features such as the invariant tag *isn’t it?* in Indian English, the progressive with stative verbs, the *after*-perfect in Irish English and negative concord. eWAVE shows what speakers of a variety do. It does not say that a learner who writes the form is a speaker of that variety, and it does not say what a task accepts.",
      "A rubric separates criteria such as task, organization and language. A fair rubric lists the spelling system and the accepted local forms in advance. Give marks for whether a reader can follow the writing, and give separate marks for the required form. If the same feature appears five times, comment on the pattern and take marks off once.",
      "Vocabulary and spelling follow the same idea. Learners should meet many local words and choose widely shared words for a wide audience. American and British spellings are both standard, and a mark can reflect inconsistency inside one text."
     ],
     pro:[
      "Tests have constructs, which are what they claim to measure. Read the test’s own documents to see which varieties and spellings it accepts. A test that rewards one variety is a fact about the test. It is not a claim that other varieties are wrong. Matsuda’s (2012) volume has a chapter titled “Assessing Proficiency in EIL”, and McKay (2002) discusses standards. Both raise questions that a class has to answer for itself.",
      "Reliability needs care. Two teachers may differ on a form, so agree on a list and ask a second teacher to mark a sample. Keep a record of which forms you accepted, so that you treat all students the same way.",
      "Identity matters in feedback. Ask “Who will read this?”. The answer shows which form to use. Feedback gives information about a task, and it does not ask a learner to give up a variety."
     ]},
    related:["teach-grading-fairly", "we-english-in-japan","we-listening-accents"],
    sources:[{t:"eWAVE 3.0: the electronic World Atlas of Varieties of English", url:"https://ewave-atlas.org/"},{t:"Matsuda (ed., 2012), Principles and Practices of Teaching English as an International Language, table of contents", url:"https://www.degruyterbrill.com/document/doi/10.21832/9781847697042/html"}], checked:"2026-11"},
   {id:"we-teaching-plan-japan", title:"An example plan for a class in Japan", aka:["eight-week plan","teaching plan"], tags:["world englishes","teaching","Japan"],
    summary:"An eight-week plan adds short routines to a textbook and exam course: listening, pronunciation priorities, repair phrases, feature-or-error tasks and reflection.",
    levels:{
     starter:[
      "This plan is a design, and it is not a description of any real school or program. A teacher works inside Japan’s national curriculum, a textbook and often an exam. The plan adds to them and does not replace them.",
      "It uses ten to fifteen minutes of a 50-minute lesson each week for eight weeks. Week 1: who uses English. Week 2: listening, first round. Week 3: pronunciation priorities. Week 4: katakana English and wasei-eigo. Week 5: repair phrases. Week 6: feature or error. Week 7: writing for a reader. Week 8: reflection.",
      "If the exam asks for one variety or spelling system, say so in week 1 and prepare for it."
     ],
     builder:[
      "Japan’s national curriculum sets what each subject teaches, and the education ministry revises it about every ten years (Unit 8). Since 2020, English has been a formal subject in grades 5 and 6 of elementary school, and foreign language activities start in grade 3. Check the current official text before you plan.",
      "Each week has one skill, one short task and one link to the course. The listening weeks use the cycle of Lesson 3 and never ask for ratings. The pronunciation week uses clusters and nuclear stress. The katakana week treats wasei-eigo as Japanese words and asks learners to choose the English word a listener can follow. The feature-or-error week uses the four questions. The writing week uses a rubric that lists accepted forms.",
      "A teacher can answer concerns in a neutral way. To a worry about scores: the exam target stays the same. To a wish for a first-language model: teach a clear reference model, and add listening to many voices. To a worry about time: ten minutes a week is a start."
     ],
     pro:[
      "Adapt the plan to your setting. In a school, the curriculum, the approved textbook and the exam leave limited time, so choose two or three weeks. In an adult class, you can choose goals more freely after a needs analysis.",
      "Be honest about the evidence. The Core and functional load are proposals or early results. Bradlow and Bent (2008) is one laboratory study. Say so when you explain the plan to parents and colleagues, and do not promise gains.",
      "Review after a few weeks. Ask learners what helped, look at what they wrote in their notebooks, and change the order or the length of the routines. Do not ask them to rate speakers."
     ]},
    related:["we-english-in-japan","we-listening-plan"],
    sources:[{t:"Speech Accent Archive (Weinberger, George Mason University)", url:"https://accent.gmu.edu/"},{t:"eWAVE 3.0", url:"https://ewave-atlas.org/"}], checked:"2026-11"}
  ],
  terms:[
   {id:"we-instructional-model", term:"Instructional model", def:"The variety of English that learners are asked to aim at. It shows in audio, spelling and the teacher’s speech.", codex:"we-which-english-to-teach"},
   {id:"we-eil", term:"English as an international language (EIL)", def:"A teaching approach based on the idea that English belongs to no single country. This course uses ELF for a way of using English and EIL for a way of teaching it.", codex:"we-which-english-to-teach"},
   {id:"we-needs-analysis", term:"Needs analysis", def:"A short study of what learners need English for. It asks who they will speak to, which skills and exams matter, and where they will use English.", codex:"we-which-english-to-teach"},
   {id:"we-nativeness-principle", term:"Nativeness principle", def:"Levis’s (2005) name for the idea that learners should aim to sound like first-language speakers.", codex:"we-functional-load-priorities"},
   {id:"we-intelligibility-principle", term:"Intelligibility principle", def:"Levis’s (2005) name for the idea that the goal is to be understood, and that a speaker with a noticeable accent can be understood.", codex:"we-functional-load-priorities"},
   {id:"we-functional-load", term:"Functional load", def:"The amount of work that a sound contrast does to keep words apart. A simple measure counts minimal pairs, and researchers do not agree on one way to measure it.", codex:"we-functional-load-priorities"},
   {id:"we-gist-listening", term:"Gist listening", def:"Listening for the main idea of a clip, before you listen for details.", codex:"we-listening-plan"},
   {id:"we-detail-listening", term:"Detail listening", def:"Listening for specific words or facts in a clip, usually after a first listening for the gist.", codex:"we-listening-plan"},
   {id:"we-perceptual-adaptation", term:"Perceptual adaptation", def:"A listener’s change in how they hear a speaker or an accent after exposure. Bradlow and Bent (2008) studied it in foreign-accented speech.", codex:"we-listening-plan"},
   {id:"we-learner-pattern", term:"Learner pattern", def:"A rule that a learner is building, which may come from the first language or from what the learner heard. It differs from a feature of a variety and from a slip.", codex:"we-feature-or-error-marking"},
   {id:"we-receptive-productive", term:"Receptive and productive knowledge", def:"Receptive knowledge is understanding a word or form when you hear or read it. Productive knowledge is using it when you speak or write.", codex:"we-feature-or-error-marking"},
   {id:"we-construct", term:"Construct (in testing)", def:"What a test claims to measure, such as writing for an academic reader. The test’s documents define it.", codex:"we-feature-or-error-marking"},
   {id:"we-rubric", term:"Rubric", def:"A table of criteria and marks for a task. A fair rubric lists accepted forms in advance.", codex:"we-feature-or-error-marking"},
   {id:"we-corrective-feedback", term:"Feedback on form", def:"Information that a teacher gives about a form in a learner’s speech or writing. Good feedback names the feature and the task, and does not call a variety wrong.", codex:"we-feature-or-error-marking"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   Q("e6u10-q01","e6u10-l1",1,"What is an instructional model?",2,[
     ["A textbook that a school buys","A textbook may use a model, but the model itself is the variety of English in the book."],
     ["A teacher who gives a demonstration","A teacher may demonstrate the model, but the model itself is a variety of English."],
     ["The variety of English that learners are asked to aim at","You can notice the model in the audio, the spelling and the teacher’s own speech."],
     ["A test that learners must pass","A test may decide which target learners need, but the test isn’t the model itself."]]),
   Q("e6u10-q02","e6u10-l1",1,"Which three models does Kirkpatrick (2007) compare for teaching?",0,[
     ["Native-speaker, nativized (local) and lingua franca models","A published review of his book names these three models."],
     ["A pidgin model, a creole model and a standard model","Pidgins and creoles are contact languages, so these aren’t teaching models."],
     ["An inner-circle model, an outer-circle model and a dying model","The circles come from Kachru, and nobody in this debate talks about a “dying” model."],
     ["A spelling model, a grammar model and a vocabulary model","Spelling, grammar and vocabulary are parts of a language. They aren’t the three models in this debate."]]),
   Q("e6u10-q03","e6u10-l1",1,"What does *exonormative* mean?",1,[
     ["Norms that the learner invents","A norm is a standard that people share, so one learner can’t invent it alone."],
     ["Norms that come from outside the community","For example, a class may use a first-language variety from another country as its norm."],
     ["Norms that come from inside the community","Norms from inside the community are called *endonormative*."],
     ["No norms at all","Every model has norms. *Exonormative* tells you where those norms come from."]]),
   Q("e6u10-q04","e6u10-l1",2,"According to a published review of McKay (2002), how does she describe learners of an international language?",3,[
     ["As people who have failed to become first-language speakers","McKay doesn’t see learners this way. According to the review, she argues that a native-speaker model shouldn’t be the final goal."],
     ["As speakers of a single national culture","McKay argues that an international language isn’t tied to one nation or culture."],
     ["As beginners for life","McKay doesn’t describe learners this way."],
     ["As bilingual users of English","The review reports this as one of her main ideas."]]),
   Q("e6u10-q05","e6u10-l1",2,"Which is a limit of a local-standard model?",2,[
     ["Learners never hear it","Learners often hear the local standard around them, and that’s a strength of this model."],
     ["Local teachers cannot use it","Local teachers can be models for their learners, and that’s a strength."],
     ["It needs a described, accepted variety, and exams may not use it","A local standard works best when it has been codified and people accept it. Even then, an exam may ask for a different target."],
     ["It is the same as a lingua franca model, so it has no fixed target at all","The two models are different, because a local standard is tied to one community."]]),
   Q("e6u10-q06","e6u10-l1",2,"What is a good first question in a needs analysis?",1,[
     ["Which accent do you like best?","The learner’s favorite accent may matter later, but don’t start with it."],
     ["Who will you speak or write English to?","When you know who the learner will speak or write to, you can make the other choices."],
     ["How many words do you know?","The number of words is a test result. It doesn’t tell you what the learner needs."],
     ["Do you want to sound like a first-language speaker?","This is one possible goal, but first you need to know who the learner will talk to."]]),
   Q("e6u10-q07","e6u10-l1",3,"Kenji has a test in six months. The test states which spelling it accepts. He also wants to follow online talks by speakers from many countries. Which plan is the most sensible?",2,[
     ["Use only the test’s variety, and give no listening practice at all.","The test is only one of his goals. To follow the talks, Kenji needs to practice listening to many voices."],
     ["Ignore the test and practice with many accents only.","Kenji also has to prepare for what the test asks for."],
     ["Use the test’s spelling for writing, and add wide listening.","The test’s spelling helps Kenji with the test, and listening to many speakers helps him with the talks."],
     ["Change the model every week.","Kenji needs a stable target when he practices."]]),
   Q("e6u10-q08","e6u10-l1",3,"Ana is a nurse who works with colleagues from many countries. Her main goal is to be understood every day. Which model for learning English fits her best?",0,[
     ["Lingua franca priorities for speaking, with wide listening","Ana’s colleagues speak many first languages, and lingua franca priorities are made for that kind of talk."],
     ["A model that only uses idioms","Idioms can be hard to understand for people who speak English as an additional language."],
     ["A model chosen by the textbook publisher, whatever Ana needs","Choose the model that fits Ana’s goals. The publisher doesn’t know them."],
     ["No model at all","Every class has a model, even if nobody talks about it. The only question is whether you choose it on purpose."]]),
   Q("e6u10-q09","e6u10-l1",2,"A colleague says, “Teaching a standard is harmful.” Which reply is the most accurate?",3,[
     ["“Yes. We should never teach a standard.”","A standard helps learners with exams and formal writing, and it gives a class a shared target."],
     ["“No. A standard is the only correct English, so it cannot harm.”","This reply ranks varieties, and no variety is the only correct English."],
     ["“A standard is harmful only for adults.”","The learners’ age isn’t the issue here."],
     ["“The harm comes from calling other Englishes wrong.”","Teaching a standard doesn’t do the harm by itself. You can teach a standard and still respect other varieties."]]),
   /* ---- Lesson 2 ---- */
   Q("e6u10-q10","e6u10-l2",1,"What is functional load?",2,[
     ["How loud a sound is","Functional load is about words. It has nothing to do with how loud a sound is."],
     ["How many people use a sound","Functional load is about what a contrast does in the language. It doesn’t count speakers."],
     ["The work a contrast does to keep words apart","If a contrast separates many pairs of words, it has a high functional load."],
     ["How strongly a listener hears an accent in a sound","How strongly a listener hears an accent is called accentedness."]]),
   Q("e6u10-q11","e6u10-l2",1,"What does the intelligibility principle say about pronunciation teaching?",1,[
     ["Learners should sound like first-language speakers","This idea is called the nativeness principle."],
     ["The goal is to be understood, even with an accent","People can understand a speaker who has a noticeable accent. Levis (2005) gave this idea its name."],
     ["Pronunciation should not be taught","The principle gives teachers a goal for pronunciation lessons, so it doesn’t tell them to stop."],
     ["Only the *th* sounds matter","The *th* sounds have a low priority in the Core and in lists of functional load."]]),
   Q("e6u10-q12","e6u10-l2",2,"Which contrast has a higher functional load, in the examples of Lesson 2?",0,[
     ["/p/ and /b/, as in *pit* and *bit*","There are many pairs of words where /p/ and /b/ are the only difference."],
     ["/θ/ and /ð/, as in *thigh* and *thy*","There are only a few pairs of words where these two sounds are the only difference."],
     ["They are equal","The lesson gives different counts for these two contrasts."],
     ["Neither can be counted","You can count minimal pairs, although researchers don’t agree on one way to measure functional load."]]),
   Q("e6u10-q13","e6u10-l2",2,"What did Munro and Derwing (2006) find in their exploratory study?",3,[
     ["Low-load changes were rated as less comprehensible than high-load changes","Munro and Derwing reported the opposite."],
     ["Functional load has no effect on understanding","The study did find a difference between high-load and low-load changes."],
     ["The result is final proof for every class","This was an exploratory study, so its result is only preliminary."],
     ["High-load changes were rated less comprehensible","Listeners rated sentences with high-load changes as less comprehensible than sentences with low-load changes. A later review calls this a preliminary confirmation."]]),
   Q("e6u10-q14","e6u10-l2",2,"In the proposal of Unit 8, which feature is a priority for intelligibility?",1,[
     ["The two *th* sounds","The two *th* sounds aren’t part of the Core."],
     ["Consonant clusters at the start of words, such as *sn* in *snow*","If you drop a sound at the start, you change the word. For example, *snow* becomes *no*."],
     ["Weak forms in speech","Weak forms aren’t part of the Core."],
     ["The exact quality of every vowel","The Core leaves out the exact quality of most vowels."]]),
   Q("e6u10-q15","e6u10-l2",1,"Which of these is something a teacher may let vary, if the goal is intelligibility?",2,[
     ["The cluster in *spoons*","Clusters at the start of words are a priority for intelligibility."],
     ["Nuclear stress in *Please call STELLA*","Nuclear stress is a priority for intelligibility."],
     ["Dark *l*","Dark *l* isn’t part of the Core, so a teacher may let it vary."],
     ["Long and short vowels","Vowel length is part of the Core."]]),
   Q("e6u10-q16","e6u10-l2",3,"A learner says *no* when she means *snow*. Which feedback is best?",1,[
     ["“Your accent is a problem for listeners. Please reduce it before the test.”","A teacher should avoid this kind of feedback, because it doesn’t tell the learner what to change."],
     ["“Everyone understood. Let’s make the *sn* in *snow* easier to hear.”","The feedback starts kindly, and then it names one priority feature to work on."],
     ["“That is the wrong word.”","The learner did choose the right word. She only left out a sound at the start."],
     ["No feedback, because accents do not matter.","The cluster is a priority for intelligibility, so feedback would help her."]]),
   Q("e6u10-q17","e6u10-l2",2,"Why is it right to call the Lingua Franca Core and functional load “guides, not laws”?",0,[
     ["The evidence is partial, and measures differ","The evidence isn’t complete, and researchers measure functional load in different ways. Also, an exam may ask for more."],
     ["Because they are always wrong","The Core and functional load are useful guides, but they aren’t complete."],
     ["Because nobody has studied them","Researchers have studied both of them, and they’re still working on them."],
     ["Because teachers must ignore them when they plan lessons","Teachers can use both guides when they decide how to spend lesson time."]]),
   Q("e6u10-q18","e6u10-l2",3,"A learner wants to keep her first-language accent, and her goal is to be understood by many listeners. Which plan is the most helpful?",2,[
     ["Ask her to give up her accent first","The learner wants to keep her accent, so this isn’t her goal."],
     ["Teach the *th* sounds for most of the lesson","The *th* sounds have a low priority in both the Core and the functional load lists."],
     ["Practice a few priority features and let other features vary","She can keep her accent, and practicing the priority features helps other people understand her."],
     ["Give no feedback","She needs feedback on the priority features to reach her goal."]]),
   /* ---- Lesson 3 ---- */
   Q("e6u10-q19","e6u10-l3",1,"What did Bradlow and Bent (2008) report about listeners who trained with several talkers?",1,[
     ["They did worse with a new talker","Bradlow and Bent reported the opposite."],
     ["They did better with a new talker than listeners who trained with one talker","The new talker had the same accent as the talkers in the training. Remember that this was only one laboratory study."],
     ["They stopped adapting","The listeners in the study did adapt."],
     ["They could identify each talker’s country","The study tested how well listeners recognized speech. It didn’t ask about countries."]]),
   Q("e6u10-q20","e6u10-l3",1,"Which rule helps to make a listening task fair for every speaker?",2,[
     ["Use a different task for each speaker","If the tasks are different, you can’t compare the speakers fairly."],
     ["Ask learners which speaker is best","This question asks learners to rank people."],
     ["Give every speaker the same task","When the task stays the same, any difference comes from the voices."],
     ["Play each speaker once, with no text","Learners can listen to the sounds more easily when they have a text and some support."]]),
   Q("e6u10-q21","e6u10-l3",1,"A listening lesson starts with predicting and then listening for the gist. Which step comes next?",0,[
     ["Listen for details","It’s easier to catch the details when you already understand the gist."],
     ["Say what helped","Saying what helped is the last step of the lesson."],
     ["Predict from the topic","Predicting from the topic is the first step of the lesson."],
     ["Give each speaker a score","A good listening lesson has no step where you score speakers."]]),
   Q("e6u10-q22","e6u10-l3",1,"Under which license is the Speech Accent Archive available?",3,[
     ["CC0","CC0 is the license of Mozilla Common Voice."],
     ["All rights reserved","The archive uses an open license, so some uses are allowed."],
     ["No license","Every source has a license, and you need to check it before you use the material."],
     ["CC BY-NC-SA 4.0","You have to credit the archive, use it only for non-commercial purposes and share your work under the same license."]]),
   Q("e6u10-q23","e6u10-l3",3,"A teacher plays clips from the Speech Accent Archive and asks learners to guess each speaker’s country from the voice. What is the best comment on this task?",1,[
     ["It is fine, because it is only a game.","Even as a game, the task asks learners to judge a real person."],
     ["It judges real speakers, so use the archive’s labels","When learners guess, they judge a real speaker by the voice. Ask them what helped them understand instead."],
     ["It is fine, if the learners are adults.","The task has the same problem with adults."],
     ["It is the best way to teach accents, because learners enjoy it.","Guessing countries doesn’t teach learners any listening strategies."]]),
   Q("e6u10-q24","e6u10-l3",3,"Mariya, who studies English to become an interpreter, keeps a notebook with the date, the speaker’s place, one missed word and what helped. What is the main benefit?",2,[
     ["It shows which speakers are bad","Mariya writes about her own listening. She doesn’t rate any speaker."],
     ["It replaces listening practice","The notebook supports her listening practice, but she still has to practice."],
     ["It turns a worry into facts about her own listening","Mariya can look back at her notes and see which strategies help her."],
     ["It proves that all accents are the same","A notebook about her listening can’t prove anything like this."]]),
   Q("e6u10-q25","e6u10-l3",2,"What are the three parts of a careful claim about how someone speaks in a recording?",3,[
     ["The speaker’s age, job and country","The claim describes how the person speaks, so you don’t need to know about a job."],
     ["A score, a ranking and a guess","A careful claim avoids all three of these."],
     ["The speaker’s first language, the school and the exam","A careful claim about a clip has three other parts."],
     ["What this speaker does, what is typical, and a limit","The limit reminds you that one speaker is only one person."]]),
   Q("e6u10-q26","e6u10-l3",2,"In the Speech Accent Archive, speakers read the same “Please call Stella” paragraph. What can one such reading show?",0,[
     ["Pronunciation only, from one person","The speaker is reading a fixed text, so you can’t learn anything about their grammar or code-switching."],
     ["The grammar of the speaker’s first language","The paragraph is in English, so it can’t show you the grammar of another language."],
     ["How all people from that place speak","You’re hearing only one person, not everybody from that place."],
     ["How well the speaker uses English in daily life","Reading a paragraph aloud doesn’t show how somebody uses English in daily life."]]),
   /* ---- Lesson 4 ---- */
   Q("e6u10-q27","e6u10-l4",1,"What is the difference between a feature of a variety and a slip?",1,[
     ["There is no difference","There is a difference. A feature is regular, but a slip is a mistake that happens once."],
     ["A feature is a shared, regular pattern, and a slip is a one-off","A writer would correct a slip. A feature is a regular pattern, so a teacher should respond to it differently."],
     ["A slip is documented in eWAVE","eWAVE documents the features of varieties. It doesn’t list slips."],
     ["A feature always blocks understanding for a reader, and a slip never does","Some features make a text hard to understand, and others don’t."]]),
   Q("e6u10-q28","e6u10-l4",1,"What does eWAVE record?",2,[
     ["The marks that each student got in English exams","eWAVE is an atlas of varieties, so it doesn’t have any information about students."],
     ["The names of all speakers","eWAVE records the features of Englishes, not the names of speakers."],
     ["Grammar features of many Englishes","eWAVE 3.0 maps 235 features across 77 Englishes. These include varieties of English and English-based pidgins and creoles."],
     ["The rules of every exam","eWAVE doesn’t tell you what an exam accepts."]]),
   Q("e6u10-q29","e6u10-l4",2,"A teacher asks four questions about a surprising form in a student’s work, and then responds. Which of these questions is best asked last?",3,[
     ["Is it regular?","You ask this question first."],
     ["Is it documented?","You ask this question second."],
     ["Does it block understanding?","You ask this question third."],
     ["What does the task need?","When you know what the task needs, you can decide what to do about the form."]]),
   Q("e6u10-q30","e6u10-l4",3,"A student writes “I’m after finishing the report.” The task asks for a form that most readers expect. Which feedback is best?",2,[
     ["“This is wrong English.”","The *after*-perfect is a regular feature of Irish English, so it isn’t wrong English."],
     ["“Never write this.”","This message is too strong, and it doesn’t mention the task."],
     ["“This is regular in Irish English. Here, write *I’ve just finished*.”","The student learns that the form is regular in Irish English and also what to write in this task."],
     ["No comment at all, because it is a feature, and every reader will accept it","The student still needs to know which form this task asks for."]]),
   Q("e6u10-q31","e6u10-l4",3,"A task accepts both American and British spelling. One essay uses *color* throughout, and another uses *colour* throughout. What is fair?",0,[
     ["The same spelling mark for both","The task accepts both spellings, and each essay is consistent."],
     ["A higher mark for *color*","The task accepts both spellings, so the teacher’s own preference shouldn’t count."],
     ["A higher mark for *colour*","The task accepts both spellings, so it wouldn’t be fair to prefer one."],
     ["A lower mark for both","Both essays use an accepted spelling all the way through, so there’s no error."]]),
   Q("e6u10-q32","e6u10-l4",2,"What is the difference between “wrong” and “not accepted in this task”?",1,[
     ["There is none","These two messages tell the student different things."],
     ["The second says only what this task needs","The form may be fine in other places. “Not accepted in this task” makes this clear, so it’s more accurate."],
     ["The first is kinder","“Wrong” is the stronger message, and it’s often less accurate."],
     ["The second means that the form is a slip, and the first does not","A form can be a regular feature of a variety, even when a task doesn’t accept it."]]),
   Q("e6u10-q33","e6u10-l4",2,"A student writes in a local variety of English. The same local feature appears five times in one essay. How should the teacher comment?",2,[
     ["Take marks off five times","The student would lose marks many times for one pattern."],
     ["Ignore it","The learner may need to know what the task asks for."],
     ["Comment on the pattern once","You’d also take marks off only once. This is a practical suggestion, and you can adapt it."],
     ["Ask the student to change variety","Feedback should give the student information. It shouldn’t ask them to give up a variety."]]),
   Q("e6u10-q34","e6u10-l4",1,"What is receptive knowledge of a word?",0,[
     ["Understanding it when you hear or read it","A learner may understand a word like this but not choose to use it."],
     ["Using it when you speak or write","Using a word when you speak or write is called productive knowledge."],
     ["Spelling it correctly","Spelling is a different skill, and receptive knowledge doesn’t depend on it."],
     ["Knowing its origin","You can understand a word without knowing where it comes from."]]),
   /* ---- Lesson 5: wrap-up of Units 1-9, then the plan ---- */
   Q("e6u10-q35","e6u10-l5",1,"In Kachru’s model, which circle includes countries such as India, Nigeria and Singapore, where English is often used alongside other languages in daily life and has an official role?",1,[
     ["The inner circle","In inner-circle countries, such as the UK and the US, English is the first language of most people."],
     ["The outer circle","English came to these countries through colonial history, and it still has a role there."],
     ["The expanding circle","In expanding-circle countries, English has no official role, but many people study it."],
     ["The creole circle","Kachru’s model has no creole circle."]]),
   Q("e6u10-q36","e6u10-l5",1,"Which is the correct order of the five phases of Schneider’s Dynamic Model?",2,[
     ["Nativization, foundation, differentiation, exonormative stabilization, endonormative stabilization","The model starts with foundation and ends with differentiation."],
     ["Foundation, nativization, exonormative stabilization, differentiation, endonormative stabilization","Two pairs are swapped here. Exonormative stabilization comes before nativization, and endonormative stabilization comes before differentiation."],
     ["Foundation, exonormative stabilization, nativization, endonormative stabilization, differentiation","In Schneider’s model, the phases come in this order, from foundation to differentiation."],
     ["Differentiation, foundation, nativization, exonormative stabilization, endonormative stabilization","Differentiation is the last of the five phases."]]),
   Q("e6u10-q37","e6u10-l5",2,"Which statement about accents is the most accurate?",0,[
     ["A variety is a set of tendencies, and one speaker may differ","A speaker may follow some of the tendencies and not others. So describe the features you hear, and don’t rank or label a whole region because of one speaker."],
     ["An accent can be ranked from best to worst by its distance from RP","Accents can’t be ranked from best to worst. RP is one accent with its own social history."],
     ["General American is the accent of every person in the US","General American is a reference label. It doesn’t describe how everybody in the US speaks."],
     ["One speaker shows how everyone in a city speaks","One person can’t show you how a whole city speaks."]]),
   Q("e6u10-q38","e6u10-l5",2,"How is Singapore English best described?",3,[
     ["As broken English","No variety of English is broken."],
     ["As one single style that all speakers use in the same way, everywhere","Singapore English has a range of styles."],
     ["As the same as Indian English","Singapore English and Indian English are different varieties."],
     ["As a range from standard to colloquial, with its own grammar","Speakers move along this range from standard to colloquial. The colloquial end also has its own particles."]]),
   Q("e6u10-q39","e6u10-l5",2,"Which is a fair summary of the Achebe–Ngũgĩ debate?",1,[
     ["Achebe was right and Ngũgĩ was wrong","A fair summary doesn’t say who won."],
     ["They answered differently, and a fair summary gives both","Achebe and Ngũgĩ both took language seriously, so a fair summary gives the reasons of each writer."],
     ["Both said that English should be removed from all of Africa","Achebe and Ngũgĩ gave different answers, and this sentence doesn’t describe either of them."],
     ["Neither one said anything about language","The whole debate was about language."]]),
   Q("e6u10-q40","e6u10-l5",1,"What is a creole?",2,[
     ["A pidgin with no native speakers","A contact language with no native speakers is a pidgin at its start."],
     ["Broken English","A creole isn’t broken, because it has its own grammar."],
     ["A contact language that children of a community learn as a first language","A creole can do everything that a full language does."],
     ["A dialect of French","Some creoles have a French lexifier, but a creole is a language of its own."]]),
   Q("e6u10-q41","e6u10-l5",2,"How is the Lingua Franca Core best described?",3,[
     ["As a rule that every learner must follow in every lesson","The Core is only a proposal, so nobody has to follow it."],
     ["As a list of sounds that are wrong","The Core lists priorities. It doesn’t say that other sounds are wrong."],
     ["As a test of how good a speaker is","The Core shouldn’t be used to judge how anyone speaks."],
     ["As a hypothesis about which features matter most","The Core is about pronunciation when additional-language speakers talk to each other. You can use it to think about your priorities."]]),
   Q("e6u10-q42","e6u10-l5",2,"What does the matched-guise technique (Lambert and colleagues, 1960) study?",1,[
     ["How fast a speaker talks","The technique doesn’t measure how fast someone talks."],
     ["Listeners’ attitudes, with one speaker in two guises","In the Montreal study, the guises were French and English, and the listeners didn’t know that they were hearing the same person. If they rated the two guises differently, this points to their attitudes toward the guises."],
     ["How many words a learner knows","The technique doesn’t test anyone’s vocabulary."],
     ["Which accent is correct, by asking a group of listeners to vote","The technique doesn’t decide which accent is correct."]]),
   Q("e6u10-q43","e6u10-l5",2,"Unit 10. Which statement best sums up the teaching advice of the unit?",0,[
     ["Choose a model on purpose, teach for understanding, listen widely and mark fairly","These four pieces of advice are the summary of Unit 10."],
     ["Teach every variety in equal time","No teacher could do this, and the unit doesn’t ask for it."],
     ["Stop teaching standards","The unit still uses a reference model."],
     ["Ask learners to rank speakers","The unit says that you should never ask learners to do this."]]),
   Q("e6u10-q44","e6u10-l5",2,"In the example eight-week plan, which week uses repair phrases in pairs?",1,[
     ["Week 3","Week 3 is about pronunciation priorities."],
     ["Week 5","Repair phrases belong to week 5, which is called “Understanding each other”."],
     ["Week 7","Week 7 is about writing for a reader."],
     ["Week 8","Week 8 is for reflection."]]),
   Q("e6u10-q45","e6u10-l5",3,"A parent tells an English teacher, “We want a first-language model.” Which reply is best?",2,[
     ["“That is wrong. We will not teach one.”","A class still needs a reference model, so it can teach one."],
     ["“Only first-language teachers can do that, so we cannot.”","This isn’t true. A teacher doesn’t have to be a first-language speaker to teach a reference model."],
     ["“We teach a reference model, and we add many voices.”","The parent’s goal stays in the plan, and learners also practice listening to the many voices they’ll meet. The reply is neutral, too."],
     ["“All accents are the same.”","Accents do differ, so it isn’t true that they’re all the same."]])
  ]
});
})();
