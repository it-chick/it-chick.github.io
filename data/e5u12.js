(function(){
/* How English Works · Unit 12 (e5u12) · Explaining English */
/* Helpers that only save typing: Q builds a bank question (correct option at index k), M builds an mcq exercise. */
function Q(id, lesson, level, q, k, opts){ return {id:id, lesson:lesson, level:level, q:q, options:opts.map(function(o, i){ var r = {t:o[0], why:o[1]}; if (i === k) r.ok = true; return r; })}; }
function M(id, q, k, opts, extra){ var e = {id:id, type:"mcq", q:q, options:opts.map(function(o, i){ var r = {t:o[0], why:o[1]}; if (i === k) r.ok = true; return r; })}; if (extra) for (var p in extra) e[p] = extra[p]; return e; }
ICA.addUnit({
  id:"e5u12", track:"e5", n:12, title:"Explaining English", icon:"💬",
  blurb:"This last unit makes the Explain it skill clear and reviews the whole course. You learn to find the cause of a learner’s error, give a short explanation that works, check understanding with good questions, and answer why-questions honestly, including when the answer is “it’s usage” or “I’ll check.” The last lesson brings the course together.",
  goals:[
    "Tell a slip from an error, and name likely causes: first-language transfer, overgeneralization and developmental sequence",
    "Give a short explanation made of a rule of thumb, an example and a contrast, and avoid false rules",
    "Write concept-checking questions and use simple timelines to check meaning",
    "Answer why-questions honestly as a reason, a piece of history, a matter of usage or a difference between varieties, and check a dictionary or real examples in front of the learner",
    "Use what you learned in the whole course to answer realistic learner questions"
  ],
  read:[
    {book:"eling", where:"The Adult Language Learning chapter, sections “Adults are not children” and “Cognitive processes in language learning”", note:"Cited by topic. It describes how adults learn a later language. Use this unit’s explanations first and read the sections afterward."}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"e5u12-l1", title:"Finding the cause of an error", minutes:55,
   hook:{q:"A learner says *I buyed a ticket*. What does this error most likely show?", options:["The learner is careless and does not study.","The learner has found the regular *-ed* rule and uses it on an irregular verb.","The learner’s first language has no past tense.","The learner cannot learn irregular verbs."], answer:1, reveal:"**The learner knows the regular *-ed* rule and uses it too widely.** This is called overgeneralization, and it is a sign of learning, not of carelessness. Many errors look alike on paper but have different causes. This lesson shows how to tell them apart, because the cause decides what help works."},
   goals:[
     "Tell a *slip* from an *error*, and say what Corder (1967) meant by the two words",
     "Explain *interlanguage*, and name four common causes of an error: transfer, overgeneralization, developmental sequence and slips",
     "Use a short routine to make a working guess about the cause",
     "Describe common learner patterns (for example, those of Japanese speakers) kindly, as tendencies and not as faults"
   ],
   learn:[
    {h:"An error is evidence", body:[
      {lead:"A learner’s error shows what the learner’s mind is doing with English at that moment."},
      "When someone writes *two book* or says *He go to school*, the first reaction is often “wrong, fix it.” A good explainer asks a different question first: why did this learner choose this form? Two learners can write the same sentence for different reasons, and one explanation will not help both.",
      "Researchers began to study errors in this way in the 1960s. The field is called [[hew-error-analysis|error analysis]]. Its main idea is that errors are clues about the rules the learner is using now.",
      {key:"Before you correct an error, ask what caused it. The cause tells you what kind of help to give."}
    ]},
    {h:"Slips and errors: Corder’s distinction", body:[
      "In 1967 the British applied linguist S. Pit Corder published an article called “The significance of learners’ errors.” In it he separated two things that look alike. He used the word *mistake* for one and *error* for the other.",
      {table:[["Kind","Where it comes from","Can the learner fix it?"],["Mistake (a [[hew-slip|slip]])","Tiredness, speed, nerves, a lapse of memory. The learner knows the form.","Usually yes, at once or when you point to it."],["Error","The learner’s present knowledge of English. The form seems right to the learner.","Usually no. The same form comes back again and again."]]},
      "Examples: a tired speaker says *I went to the the station* and fixes it. That is a slip. A speaker who writes *He go to school* in every text is showing an error. Native speakers make slips too. Only learners make errors of this second kind, because they are still building the system.",
      "Today many writers say *slip* for Corder’s first kind, because in everyday English *mistake* and *error* mean the same thing. Use the two labels as handy tools, not as a perfect test. Some cases are in between: a learner may fix a form on Monday and not on Friday.",
      "The distinction is useful because it tells you which question to ask. A slip needs no new teaching. An error needs an explanation."
    ]},
    {h:"Interlanguage", body:[
      "In 1972 the linguist Larry Selinker used the word [[hew-interlanguage|interlanguage]] for a learner’s own system. It is between the first language and English, and it has rules of its own. Those rules change as the learner learns.",
      "This idea changes how you hear errors. *She buyed a ticket* is not English that is broken in a random way. It follows a rule: add *-ed* for the past. The rule is real, and it is the wrong one for this verb. A learner with an interlanguage is a learner who is making progress."
    ]},
    {h:"Four common causes", body:[
      "Four causes explain most of what you will see. They often appear together, so treat each one as a guess.",
      {list:[
        "**[[hew-l1-transfer|First-language transfer]].** The learner uses a pattern from another language. It can help (*positive transfer*: Japanese *kōhī*, コーヒー, helps with *coffee*) or cause errors (*negative transfer*, also called interference).",
        "**[[hew-overgeneralization|Overgeneralization]].** The learner applies a rule too widely: *goed, childs, mans, buyed, more better*. Young children who learn English as a first language do the same.",
        "**A [[hew-developmental-sequence|developmental sequence]].** Learners with different first languages often learn features in a similar order. Third-person *-s* (*she works*) comes late, and many learners leave it out even when they know the rule. A question such as *You like coffee?* often comes before *Do you like coffee?* This order is a tendency, not a fixed schedule.",
        "**Slips.** Mistakes in the moment, from speed, tiredness or nerves."
      ]},
      {fig:'<svg viewBox="0 0 340 380"><defs><marker id="e5u12a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-soft" x="14" y="8" width="312" height="36" rx="8" stroke-width="2"/><text x="170" y="31" text-anchor="middle">An error in a learner’s sentence</text><path class="d-ink" d="M170 46V62" stroke-width="2" marker-end="url(#e5u12a)"/><rect class="d-gold" x="14" y="66" width="312" height="46" rx="8" stroke-width="2"/><text x="170" y="87" text-anchor="middle">Can the learner fix it</text><text x="170" y="105" text-anchor="middle">when you point to it?</text><path class="d-ink" d="M82 114V136" stroke-width="2" marker-end="url(#e5u12a)"/><text class="s" x="92" y="130">yes</text><path class="d-ink" d="M258 114V136" stroke-width="2" marker-end="url(#e5u12a)"/><text class="s" x="268" y="130">no</text><rect class="d-sage" x="14" y="140" width="136" height="44" rx="8" stroke-width="2"/><text x="82" y="160" text-anchor="middle">Slip</text><text class="s" x="82" y="176" text-anchor="middle">no new teaching</text><rect class="d-lup" x="190" y="140" width="136" height="44" rx="8" stroke-width="2"/><text x="258" y="160" text-anchor="middle">Error</text><text class="s" x="258" y="176" text-anchor="middle">look at the pattern</text><path class="d-ink" d="M258 186V206" stroke-width="2" marker-end="url(#e5u12a)"/><rect class="d-soft" x="14" y="210" width="312" height="48" rx="8" stroke-width="2"/><text x="170" y="231" text-anchor="middle">Matches the first language?</text><text class="s" x="170" y="249" text-anchor="middle">Possible transfer</text><rect class="d-soft" x="14" y="268" width="312" height="48" rx="8" stroke-width="2"/><text x="170" y="289" text-anchor="middle">Regular rule on an exception?</text><text class="s" x="170" y="307" text-anchor="middle">Overgeneralization</text><rect class="d-soft" x="14" y="326" width="312" height="48" rx="8" stroke-width="2"/><text x="170" y="347" text-anchor="middle">Late-learned feature the learner knows?</text><text class="s" x="170" y="365" text-anchor="middle">Developmental sequence</text></svg>', alt:"A flow chart. An error in a learner’s sentence leads to the question: can the learner fix it when you point to it? Yes leads to slip, no new teaching. No leads to error, look at the pattern. Under error are three stacked questions: does it match the first language (possible transfer), is it a regular rule used on an exception (overgeneralization), is it a late-learned feature the learner knows (developmental sequence).", cap:"A first sort: slip or error, and then three questions about the pattern of an error."},
      {table:[["Cause","Clue","Helpful response"],["Transfer","The pattern matches the first language, and it appears often","Show the English pattern and where it differs"],["Overgeneralization","A regular rule on an irregular word; the learner sometimes says the right form","Praise the rule, then teach the exceptions as a short list"],["Developmental","The learner knows the rule but leaves the form out in free speech","Be patient; give short reminders"],["Slip","One time, and the learner fixes it","Say nothing, or nod"]]}
    ]},
    {h:"A short diagnosis routine", body:[
      "A cause is a working guess. One sentence cannot prove it. Use these steps.",
      {ol:[
        "Understand what the learner meant. Ask if you are not sure.",
        "Ask the learner to fix it. If the learner can, you probably saw a slip.",
        "Look for a pattern. Does the same error appear in other sentences?",
        "Compare with the learner’s first language, if you know it. If you do not know it, ask. Also check whether a regular rule was used on an exception.",
        "Choose one cause as your guess and give an explanation for that cause.",
        "Watch the next sentences. If the error stays, try another cause."
      ]},
      {ex:"Kaito, a first-year undergraduate in information engineering from a small mountain town in Gifu, might write to an exchange student: “Yesterday I made dinner for two friend. Is very delicious.” There are two errors and each needs its own guess. *Two friend*: Japanese does not mark plural on the noun, so transfer is a good guess. *Is very delicious*: Japanese often leaves out the subject, so transfer is again likely. (He also needs the past: *It was very delicious*.) *Made* is correct, which shows that Kaito can mark the past. The next step is to check his other sentences before you explain.", label:"Example"}
    ]},
    {h:"Patterns Japanese speakers often show", body:[
      "These patterns are tendencies. Many Japanese speakers never make them, and speakers of other languages make them too. Russian and Mandarin, for example, also have no articles.",
      {table:[["Pattern","Example","Likely link to Japanese"],["Missing articles","*I bought book.*","Japanese has no articles (Unit 9)."],["No plural ending","*two book, many student*","Japanese nouns do not mark plural. Number words and counters carry the number."],["Missing subject","*Is raining. Went to Nara.*","Japanese often leaves out a subject that is clear from context (Unit 6)."],["Yes or no to a negative question","“Don’t you like natto (fermented soybeans)?” “Yes.” (meaning *No, I don’t*)","Japanese *hai* often means “what you said is right,” so it agrees with the question."]]},
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "The last pattern shows how a good habit in one language can mislead in another. In Japanese, *hai* agrees with the form of the question. In English, *yes* agrees with the facts: *Yes, I do* or *No, I don’t*. A learner who answers *Yes* is not confused about the meaning. The learner is using a polite pattern from Japanese. Give a short model, such as *No, I don’t. It’s a bit sticky for me.*, and let the learner try it.",
      "Sounds work the same way. Japanese has no /l/ and /r/ contrast, so *rice* and *lice* may sound alike to a learner (Unit 2). This is transfer in listening, and it is not a lack of effort."
    ]},
    {h:"Giving feedback kindly", body:[
      "Name one pattern at a time. A list of ten corrections is hard to use. Say what the learner did well: a learner who writes *buyed* has found a real rule. Explain the pattern in one or two sentences, then ask the learner to try a new sentence.",
      "Avoid words that sound like blame, such as “again” and “still.” Say “This is a common pattern, and here is how English handles it.” Learners who feel safe try more, and trying more is how interlanguage grows."
    ]}
   ],
   try:[
    M("e5u12-l1-x1", "What is the main idea of Corder’s 1967 distinction between mistakes and errors?", 0, [
      ["Mistakes are one-off slips; errors are systematic and recur.","Corder separates the two by their cause and by whether learners can correct themselves. A mistake is a slip in the moment, but an error keeps coming back."],
      ["Mistakes happen in speech, and errors happen in written work.","Both mistakes and errors can be spoken or written. Corder’s distinction is about the cause."],
      ["Mistakes are serious problems, and errors are small ones.","Corder’s distinction isn’t about size. Even a small form can be a systematic error."],
      ["Only native speakers make mistakes, and only learners make errors.","Everybody makes slips, learners and native speakers alike. Errors in Corder’s sense are the systematic ones that show what a learner knows at present."]
    ]),
    {id:"e5u12-l1-x2", type:"sort", q:"What is the most likely cause of each pattern?", buckets:["Slip","Overgeneralization","First-language transfer","Developmental sequence"], items:[
      {t:"A tired learner says *I went to the the station* and fixes it at once.", b:0, why:"The learner repeated a word because of tiredness and fixed it at once, so it’s only a slip."},
      {t:"*She buyed a ticket.* The learner has just learned the *-ed* ending.", b:1, why:"*Buy* is an irregular verb, but the learner has used the regular *-ed* rule with it."},
      {t:"A Japanese speaker writes *I saw movie.* Japanese has no articles.", b:2, why:"Japanese has no articles, and the learner has left one out in English. Transfer is the best guess."},
      {t:"A learner writes *-s* correctly on a grammar test but says *He work in Sendai* in a conversation.", b:3, why:"The learner knows the rule on a test, but third-person *-s* comes late in free speech."},
      {t:"*Two mans came in.* The learner knows that plurals take *-s*.", b:1, why:"*Man* has an irregular plural, but the learner has used the regular *-s* rule with it."},
      {t:"A learner writes *Is cold today.* In the learner’s first language, the subject is often left out.", b:2, why:"The learner has left out the subject, as people often do in this first language. Transfer is likely."},
      {t:"A learner asks *You like coffee?* and has not yet used *Do you like coffee?*", b:3, why:"Learners usually ask questions with a rising voice first, and questions with *do* come later."},
      {t:"A learner writes *recieve*, rereads the email before sending it and fixes it at once.", b:0, why:"The learner finds the mistake and fixes it without help, so it’s a slip."}
    ]},
    {id:"e5u12-l1-x3", type:"match", q:"Match each term with its meaning.", pairs:[
      ["Interlanguage","A learner’s own developing system, with rules that change","Selinker used the word *interlanguage* in 1972 for the learner’s own system."],
      ["Overgeneralization","A regular rule used on a word that is an exception","Learners who say *goed* or *childs* are using a regular rule on an exception."],
      ["Positive transfer","A first-language pattern that helps in English","For example, the Japanese word *kōhī* (コーヒー) helps a learner with *coffee*."],
      ["Developmental sequence","A common order in which many learners acquire features","For example, third-person *-s* tends to come late for many learners."],
      ["Slip","A performance mistake that the speaker can usually fix","People often make slips when they’re nervous or speaking fast."]
    ]},
    {id:"e5u12-l1-x4", type:"spot", q:"Kaito writes to a friend. His first language does not mark plural on nouns and often leaves out a clear subject. Tap each part that may come from **first-language transfer**.", ask:"may come from transfer", parts:[
      "“Hello Sam! On Saturday I ", {t:"cooked lunch", flag:false, why:"This part is correct. Kaito uses the past tense *cooked*."}, " for ", {t:"three student", flag:true, why:"In Kaito’s first language, the noun doesn’t change for the plural, because the number word is enough. English needs *three students*."}, ". ", {t:"Was very fun", flag:true, why:"Kaito’s first language often leaves out a subject when it’s clear. English needs one: *It was very fun*."}, ". We played ", {t:"board games", flag:false, why:"This part is correct. You can use a plural with no article for games in general."}, ". Please come ", {t:"to to", flag:false, why:"Kaito wrote the same word twice. This looks like a slip, not a pattern."}, " my place next week.”"
    ]},
    M("e5u12-l1-x5", "In the learner’s first language, *yes* means “what you said is right.” The learner answers “Yes.” to “Don’t you like coffee?” and means “No, I don’t.” What is the best explanation and help?", 1, [
      ["It is overgeneralization, so teach the irregular verbs again from the start.","Overgeneralization means using a regular rule too widely, and the learner isn’t doing that. The cause is a different pattern."],
      ["It is transfer: English *yes* follows the facts, so practice *No, I don’t*.","In the learner’s first language, *yes* agrees with what the speaker said. A short model such as *No, I don’t* shows the English pattern."],
      ["It is a slip from tiredness, so ignore it this time.","The learner will probably answer this way again, so it’s a pattern and not a slip."],
      ["It is rudeness, so tell the learner to answer politely.","By the rules of the first language, the learner is being polite. The two languages have different conventions, so rudeness isn’t the cause."]
    ]),
    {id:"e5u12-l1-x6", type:"order", q:"Put the steps of the diagnosis routine in order.", items:[
      {t:"Understand what the learner meant.", why:"You can’t find the cause of an error in a sentence that you haven’t understood."},
      {t:"Ask the learner to fix it.", why:"This quick test finds slips. If the learner can fix the sentence, you can stop here."},
      {t:"Look for a pattern: the same error elsewhere, a match with the first language, or a regular rule on an exception.", why:"You only need this search if the learner can’t fix the error. It can point to transfer or overgeneralization."},
      {t:"Choose one cause as a guess and explain for it.", why:"One clear explanation helps more than three guesses."},
      {t:"Watch the next sentences.", why:"What the learner says next tells you if your guess was good."}
    ]},
    {id:"e5u12-l1-x7", type:"number", q:"A learner writes seven sentences that need third-person *-s*. Five of them have no *-s*. What percentage of the needed *-s* endings are missing? Round to a whole number.", answer:71, tol:1, unit:"%", why:"5 ÷ 7 = 0.714, so about 71% are missing. The error comes back in most cases, so it’s a pattern and not a slip. The learner does use *-s* in two sentences and knows the form, so a late-learned feature is the best guess.", wrongs:[{v:50, tol:1, why:"You divided by 10. Only seven sentences need *-s*, so divide by 7."},{v:29, tol:1, why:"29% is the share of sentences that *have* the *-s* (2 ÷ 7). The question asks for the missing ones."}], hint2:"Divide the missing endings by the number of cases where *-s* was needed."},
    {id:"e5u12-l1-x8", type:"explain", q:"Hana, a learner from Japan (Japanese nouns do not mark plural), says: “I know that *two books* is correct. But I keep writing *two book*, and I do not see it. Why?” Explain what you would tell her.", size:"3–4 sentences", prompt:"I would say: …", hint:"Say what is common about this pattern, link it to Japanese kindly, and give her one thing to do.", model:"This is a very common pattern and it is not carelessness. In Japanese, nouns do not change for plural, and a number word or counter shows the number. So the plural *-s* carries little new information for you when *two* is already there, and it is easy to miss. Try checking only for this: after you write, look for number words and make sure the next noun ends in *-s*.", points:["Says the pattern is common and not carelessness", "Links it to Japanese nouns having no plural marking", "Explains why the -s is easy to miss after a number word", "Gives one practical editing step"]}
   ],
   apply:{
    intro:"These tasks need only a short text. Use your own writing, or a short text that a friend gives you with permission.",
    tasks:[
     {t:"Diagnose five errors", how:[
       "Find five errors in your own recent English writing, or in a short text from a learner who agreed to share it.",
       "For each one, write the error, the correct form, and your best guess at the cause: slip, transfer, overgeneralization or developmental.",
       "For two of them, write one sentence that you could say to the learner. Check that it is kind and short."
     ], write:"Error 1… correct form… my guess… (five lines). Two sentences to say…"},
     {t:"Check the guess", how:[
       "Choose one of your five errors. Look for the same pattern in other texts by the same writer.",
       "Count how often the pattern appears and how often the right form appears.",
       "Write one sentence: does the count support your guess, or does it point to a different cause?"
     ], write:"The pattern… how often… what it suggests…"}
    ],
    proof:"A table of five errors with correct forms and guessed causes, two kind explanations, and one sentence that tests a guess against the counts."
   },
   read:[
    {book:"eling", where:"The Adult Language Learning chapter, section “Cognitive processes in language learning”", note:"It introduces interlanguage (Selinker, 1972) and explains why early learner grammars often leave out small words and endings."},
    {book:"eling", where:"The Adult Language Learning chapter, section “Learning a New Modality”", note:"Read its first paragraphs, which explain positive and negative transfer."}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"e5u12-l2", title:"Short explanations that work", minutes:55,
   hook:{q:"A learner asks: “When do I use *for* and when do I use *since*?” Which answer is the best?", options:["“*For* goes with the present perfect, and *since* goes with the past simple.”","“Use *for* with a length of time (*for two years*) and *since* with a starting point (*since 2024*).”","“There are fourteen rules. I will list them.”","“It is just usage.”"], answer:1, reveal:"**The second answer.** It is short, it is mostly true, and a learner can use it at once. The first is wrong: both are common with the present perfect (*I’ve lived here for two years*, *since 2024*). The third overloads the learner. The fourth is not true, because there is a clear pattern. This lesson shows how to build answers like the second one."},
   goals:[
     "Build an explanation from a rule of thumb, an example and a contrast",
     "Spot and replace common false rules",
     "Decide when a short, honest “it’s usage” is the right answer, and how to say it kindly",
     "Fit the size and words of an explanation to the learner"
   ],
   learn:[
    {h:"Rule, example, contrast", body:[
      {lead:"A short explanation has three parts: one rule of thumb, one example, one contrast."},
      "A [[hew-rule-of-thumb|rule of thumb]] is a short statement that is true in most cases and says so. The example shows the rule at work. The contrast shows the nearest wrong or different choice, so the learner sees where the rule ends. Together they make a short answer.",
      {table:[["Part","Its job","Example: *for* and *since*"],["Rule of thumb","Gives the pattern","Use *for* with a length of time and *since* with a starting point."],["Example","Shows it in a real sentence","*I’ve lived here for two years.*"],["Contrast","Shows the nearest alternative","*I’ve lived here since 2024.* The time is a point, not a length."]]},
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e5u12b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-sage" x="14" y="10" width="312" height="70" rx="8" stroke-width="2"/><text x="170" y="34" text-anchor="middle">1 Rule of thumb</text><text class="s" x="170" y="56" text-anchor="middle">for + a length of time</text><text class="s" x="170" y="72" text-anchor="middle">since + a starting point</text><path class="d-ink" d="M170 84V104" stroke-width="2" marker-end="url(#e5u12b)"/><rect class="d-gold" x="14" y="108" width="312" height="70" rx="8" stroke-width="2"/><text x="170" y="132" text-anchor="middle">2 Example</text><text class="s" x="170" y="158" text-anchor="middle">I’ve lived here for two years.</text><path class="d-ink" d="M170 182V202" stroke-width="2" marker-end="url(#e5u12b)"/><rect class="d-lup" x="14" y="206" width="312" height="82" rx="8" stroke-width="2"/><text x="170" y="230" text-anchor="middle">3 Contrast</text><text class="s" x="170" y="254" text-anchor="middle">I’ve lived here since 2024.</text><text class="s" x="170" y="274" text-anchor="middle">A point in time, not a length</text></svg>', alt:"Three boxes joined by arrows. The first, rule of thumb, says for plus a length of time, since plus a starting point. The second, example, says I’ve lived here for two years. The third, contrast, says I’ve lived here since 2024, a point in time and not a length.", cap:"A short explanation in three steps."},
      "Most of the time, three sentences are enough. If the learner needs more, they will ask, and then you can add."
    ]},
    {h:"What makes a good rule of thumb", body:[
      "A good rule of thumb is true often enough to be useful, and it is honest about its limits. It uses words such as *usually* or *most of the time*. It is stated in words the learner knows, not in grammar terms that the learner has not learned.",
      "Take the prepositions of time. A common rule of thumb is: *at* for clock times (*at 7:30*), *on* for days and dates (*on Monday, on June 5*), *in* for months, years and parts of the day (*in July, in 2024, in the morning*). It has exceptions: *at night*, and *on Monday morning*. Say so in one sentence, and the learner will trust you more, not less.",
      "A good rule is about the learner’s next sentence. “Use *a* or *an* by the sound of the next word” helps with the next noun. A long list of the history of articles does not.",
      {tip:"Say *usually* and give one exception. A rule that claims no exceptions will fail sooner or later, and then the learner trusts the next rule less."}
    ]},
    {h:"False rules and better ones", body:[
      "Some classroom rules are false or misleading, and learners repeat them for years. The course met several. Here they are with better versions.",
      {table:[["False or misleading rule","Why it fails","Better rule"],["Use *the* when something is important.","*A jacket* can be very important to you. The test is the listener’s knowledge.","Use *the* when the listener can tell which one you mean."],["*Some* is for positive sentences and *any* for negative ones.","*Would you like some coffee?* is a question with *some*.","Use *some* in positive statements, offers and requests. Use *any* in most negatives and questions."],["Use *an* before vowel letters.","*A university*, *an hour*: sound decides.","Use *a* or *an* by the first sound of the next word."],["The present perfect is for the recent past.","*I’ve lived here for ten years* is not recent.","Use the present perfect when the time period reaches the present. Use the past simple for a finished time."],["Never start a sentence with *and* or *but*.","Careful writers do it often (Unit 1).","Start with *and* or *but* when it helps the flow, and use it in moderation in formal writing."],["A noun is a person, place or thing.","*Destruction* and *Tuesday* are nouns (Unit 4).","Test the word: can it take *the* or *a*, or a plural?"]]},
      "These rules were not made to hurt. They were attempts to make something simple, and the attempts went too far. When you notice a false rule in your learner’s head, say that it was a useful start and give the better one."
    ]},
    {h:"When “it’s usage” is the honest answer", body:[
      "Some questions have no neat rule. Why do we say *in the morning* and *at night*? Why *make a decision* and not *do a decision*? Here, the honest answer is that English speakers say it this way. This is [[hew-usage|usage]]: the way people use words and phrases in practice.",
      "“It’s usage” should not just mean “I don’t know”. A good usage answer has four parts.",
      {ol:[
        "Look first for a pattern. If there is a tendency, say it, and say that it is a tendency.",
        "If there is none, say so plainly: “I don’t know a rule that predicts this.”",
        "Give the usable chunk and one example: *make a decision, make a mistake, do homework.*",
        "Say how to check: a learner dictionary, or a search of real English (Unit 1, Lesson 2)."
      ]},
      {ex:"Toby, a master’s student in Japanese linguistics who taught English in the Japanese countryside for two years, is asked: “Why *on the bus* but *in the car*? I want a rule.” Toby says: “Usually we say *on* for large public vehicles that you can walk around in, such as a bus, a train or a plane, and *in* for small ones such as a car or a taxi. There are exceptions, so treat it as a tendency and learn the phrases. A quick check in a dictionary gives examples.” That is a rule of thumb, an example (*on the bus*), a contrast (*in a car*) and an honest note about limits.", label:"Example"},
      "A kind “it’s usage” also says that the question is a good one. The learner is looking for a pattern, and that is how language learning works."
    ]},
    {h:"Fit the answer to the learner", body:[
      "The same question needs different answers for different people. Ask first: what do you already know, and what sentence did you want to say? Then answer in words that are simpler than the topic.",
      {table:[["Too long or too technical","Works"],["“*Article choice depends on definiteness, which is a feature of the noun phrase and the shared knowledge of speaker and hearer.*”","“Use *the* when we both know which one. Use *a* when it is new.”"],["“*The verb is in the present perfect, which expresses current relevance.*”","“We use this form when the time reaches now: *since 2024*.”"],["“*That is irregular.*”","“*Go* has a special past form: *went*. Learn it as a pair.”"]]},
      "Start from the learner’s own sentence whenever you can. It shows you what the learner already controls, and the learner pays more attention to it. A grammar term can come later, if the learner will meet it in a book.",
      {h:"Compared with the learner’s first language"},
      "A comparison works only if you know the other language well. If you do not, ask: “How do you say this in your language?” That is kind, and it gives you data for the diagnosis in Lesson 1. If you do know the language, a one-line contrast can save time: *Japanese leaves out the subject, but English needs one.* Keep it short, and never say that the first language is the problem."
    ]}
   ],
   try:[
    M("e5u12-l2-x1", "A learner asks: “Why do we say *on Monday* but *in July*?” Which answer is the best short explanation?", 1, [
      ["“It comes from Old English case endings, which marked days and months differently.”","A learner can’t use this explanation to choose a preposition, and case endings aren’t what causes the pattern in modern English."],
      ["“Use *on* for days and dates (*on Monday*) and *in* for months and years (*in July*).”","This answer gives a rule of thumb with examples. You could add a contrast with *at* for clock times (*at 7:30*)."],
      ["“It’s just usage. Learn it as a chunk.”","English has a clear tendency here. If you say “It’s just usage,” the learner misses a useful pattern."],
      ["“*On* is for short times, and *in* is for long times.”","Length doesn’t decide which word you use. *In the morning* is a short time but takes *in*, and *on Monday* covers a whole day."]
    ]),
    {id:"e5u12-l2-x2", type:"sort", q:"Is each rule a useful rule of thumb or a false or misleading rule?", buckets:["Useful rule of thumb","False or misleading rule"], items:[
      {t:"Use *at* with clock times, *on* with days, *in* with months and years.", b:0, why:"This pattern helps learners in most cases. It has exceptions, such as *at night*."},
      {t:"Use *the* when something is important.", b:1, why:"Importance doesn’t decide when we use *the*. What the listener already knows does."},
      {t:"Choose *a* or *an* by the first sound of the next word.", b:0, why:"This rule is short and true, because the sound decides: *a university, an hour*."},
      {t:"The present perfect is for the recent past.", b:1, why:"In *I’ve lived here for ten years*, the time started long ago but reaches the present. So the present perfect isn’t only for the recent past."},
      {t:"Use *for* with a length of time and *since* with a starting point.", b:0, why:"This pattern helps with the present perfect and similar sentences."},
      {t:"Use *an* before vowel letters.", b:1, why:"The first sound decides, not the first letter. *University* starts with a vowel letter, but we say *a university*."},
      {t:"Never start a sentence with *and* or *but*.", b:1, why:"This rule is a myth. Good writers start sentences with *and* and *but*."},
      {t:"Use *some* in positive statements, offers and requests, and *any* in most negatives and questions.", b:0, why:"This pattern works in most cases. For example, *Would you like some coffee?* is an offer, so it has *some*."}
    ]},
    {id:"e5u12-l2-x3", type:"order", q:"A learner asks: “Why do we say *on the bus*?” Put the parts of a good short answer in order.", items:[
      {t:"“We usually say *on* for large public vehicles that you can walk around in, such as buses, trains and planes.”", why:"Start with a rule of thumb. The word *usually* shows that it has exceptions."},
      {t:"“For example, *I’m on the bus.*”", why:"After the rule, an example shows the learner what it looks like in a real sentence."},
      {t:"“Small vehicles take *in*: *in a car, in a taxi*.”", why:"The contrast with small vehicles shows the learner where the rule stops."},
      {t:"“There are exceptions, so learn the phrases and check a dictionary if you are unsure.”", why:"At the end, you tell the learner that the rule has limits and how to check."}
    ]},
    {id:"e5u12-l2-x4", type:"match", q:"Match each learner question with the kind of answer that is most honest.", pairs:[
      ["Why do we say *on Monday* but *in July*?","A rule of thumb with exceptions","*On* with days and *in* with months is a clear tendency, so you can give a rule of thumb."],
      ["Why is *knight* spelled with a *k*?","History","People pronounced the *k* long ago, and the spelling stayed when the sound was lost."],
      ["Why do we say *make a decision* and not *do a decision*?","Usage: learn the chunk","No rule predicts *make* here. A dictionary or real examples show which verb people use."],
      ["Why is *-ed* in *walked* pronounced /t/?","A rule about sounds","The sound of *-ed* depends on the voicing of the last consonant before it."]
    ]},
    {id:"e5u12-l2-x5", type:"spot", q:"A new tutor wrote this explanation sheet. Tap each statement that is **false or overclaimed**.", ask:"false or overclaimed", parts:[
      "“", {t:"We use *the* when something is important.", flag:true, why:"Importance doesn’t decide when we use *the*. What the listener already knows does."}, " ", {t:"Use *since* with a starting point.", flag:false, why:"This rule is correct, and it’s useful for learners."}, " ", {t:"Use *an* before vowel letters.", flag:true, why:"The first sound decides, not the first letter: *a university, an hour*."}, " ", {t:"Use *at* with clock times.", flag:false, why:"This rule is correct, as in *at 7:30*."}, " ", {t:"The present perfect is always about the recent past.", flag:true, why:"*I’ve known her for years* isn’t about the recent past. The word *always* also makes this rule false."}, " ", {t:"For *on the bus*, there is no neat rule, so learn the phrase.", flag:false, why:"This is a fair note. It would be better if it also gave the tendency, but it doesn’t claim anything false."}, "”"
    ]},
    M("e5u12-l2-x6", "A learner asks why we say *in the morning* but *at night*. What is the most honest answer?", 1, [
      ["“Morning is a longer time than night, so we use *in*.”","This reason is made up. *At night* covers many hours too, and *in the evening* is just as long."],
      ["“I don’t know a rule that predicts it. Learn them as chunks.”","This answer admits that there’s no rule to offer and still gives the learner chunks to use. A dictionary shows more examples."],
      ["“Don’t worry about small words like these.”","Small words matter, and the learner asked a fair question."],
      ["“It is because night is dark, and darkness always takes *at*.”","This sounds like an explanation, but it doesn’t help you predict other phrases. For example, *in the dark* uses *in*."]
    ]),
    {id:"e5u12-l2-x7", type:"explain", q:"Toby, who taught English in the Japanese countryside for two years and now studies Japanese linguistics, is asked by a learner: “When do I use *much*, and when do I use *many*?” Write the explanation he could give.", size:"3–4 sentences", prompt:"I would say: …", hint:"Use a rule of thumb, one example, one contrast and a note about limits.", model:"Use *many* with plural nouns that you can count, such as *many people*, and *much* with nouns that you cannot count, such as *much time*. So we say *How many books?* but *How much money?* One limit: in everyday positive sentences, *a lot of* usually sounds more natural than *much*, so say *I have a lot of time*. A learner dictionary shows whether a noun is countable.", points:["Gives a rule of thumb about nouns you can count and nouns you cannot", "Gives an example with many", "Gives a contrast with much", "Gives a limit, such as a lot of in positive sentences, or says how to check"]},
    {id:"e5u12-l2-x8", type:"explain", q:"A learner asks: “Why is it *interested in* and not *interested on*? Is there a reason?” Explain what you would tell her.", size:"3–4 sentences", prompt:"I would say: …", hint:"Be honest that it is usage, and give her a way to learn it.", model:"This is usage: English speakers say *interested in*, and I don’t know a rule that predicts the preposition. Some words go with a fixed preposition, and it helps to learn the whole phrase: *interested in, good at, afraid of*. A learner dictionary shows the preposition in the entry, so you can check each new adjective. Asking is a good habit, because you are looking for patterns.", points:["Says honestly that it is usage", "Gives the chunk interested in", "Says how to check in a dictionary", "Is kind about the question"]}
   ],
   apply:{
    intro:"These tasks use your own questions and a free learner’s dictionary such as the Cambridge Dictionary or the Oxford Learner’s Dictionaries.",
    tasks:[
     {t:"Write three short explanations", how:[
       "Choose three questions that learners often ask: for example *for* and *since*; *in*, *on* and *at* for time; or *some* and *any*.",
       "For each, write a rule of thumb, one example and one contrast, in about three sentences.",
       "Read your three explanations aloud. Cut any word that a B1 learner might not know."
     ], write:"Question 1… rule… example… contrast… (three times)"},
     {t:"Replace a false rule", how:[
       "Choose one false rule from the table in this lesson, or one that you were taught.",
       "Write why it fails, with one sentence that breaks it.",
       "Write the better rule, and check it in a learner dictionary or a grammar reference."
     ], write:"The false rule… the sentence that breaks it… the better rule… how I checked…"}
    ],
    proof:"Three short explanations in rule, example and contrast form, and one false rule with its replacement."
   },
   read:[
    {book:"eling", where:"The Adult Language Learning chapter, section “Gaining proficiency”", note:"Read it for the question “Who decides what counts as fluent?” It is a good reminder that learners set their own goals, and that a rule should serve the learner’s goal."}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"e5u12-l3", title:"Checking understanding: concept-checking questions", minutes:55,
   hook:{q:"You just explained *I used to play the piano*. Which question best checks that the learner understood the meaning?", options:["“Do you understand?”","“Do I play the piano now?”","“Can you say *used to* ten times?”","“What is the grammar name of *used to*?”"], answer:1, reveal:"**“Do I play the piano now?”** The answer (*no*) shows that the learner understands that *used to* talks about a past state that has ended. “Do you understand?” gets a polite *yes* from almost everyone. This lesson shows how to write short questions about meaning, and how to draw a timeline when a picture helps."},
   goals:[
     "Explain why “Do you understand?” does not check understanding",
     "Define a *concept-checking question* (CCQ) and write good ones for a form",
     "Draw and read a simple timeline, and say when a timeline can mislead",
     "Use CCQs one-to-one without turning an explanation into a lesson plan"
   ],
   learn:[
    {h:"Why “Do you understand?” does not work", body:[
      {lead:"People often say yes when they have not understood. A good question asks about the meaning and makes a yes or no answer useful."},
      "After an explanation, the quick check is “Does that make sense?” or “Do you understand?” Most learners say yes. They may want to be polite. They may not want to slow the conversation. Or they may believe that they understood, but they understood something different. This happens to everyone who is learning.",
      "A second problem is that a learner can repeat a sentence perfectly and still miss its meaning. A model sentence shows the form. It does not show that the learner knows what the form says about the world.",
      "So you need a check that cannot be answered by politeness. That check is a question about the situation."
    ]},
    {h:"What a concept-checking question is", body:[
      "A [[hew-ccq|concept-checking question]] (CCQ) is a short question about the **meaning** of a form, with an answer that shows whether the learner has understood the idea. The answer is usually *yes* or *no*, or a few words.",
      "A good CCQ has these properties:",
      {list:[
        "It asks about **meaning**, not about form or grammar terms. Ask *Do I play now?*, not *Is this a past form?*",
        "It is **short**, and its words are simpler than the target word.",
        "The answer is **short**: yes, no, or one or two words.",
        "It does **not** repeat the sentence, so the learner cannot answer by echoing it.",
        "It asks about **the situation**: time, duration, who, how sure, how strong."
      ]},
      "Here are CCQs for sentences from earlier units.",
      {table:[["Sentence","CCQs (expected answers)"],["*I used to live in Nara.*","Did I live in Nara before? (Yes) Do I live there now? (No)"],["*I’ve lost my keys.*","Do I have my keys now? (No) Do I know where my keys are now? (No)"],["*You should see a doctor.*","Is it a rule? (No) Is it a good idea? (Yes)"],["*You’d better go now.*","Is something bad likely if you stay? (Yes) Is it strong advice? (Yes)"],["*I’m having lunch.*","Is lunch finished? (No) Is it happening now? (Yes)"],["*If I were you, I’d wait.*","Am I you? (No) Is this my advice? (Yes)"]]},
      "Compare weak CCQs: *What does* used to *mean?* (it is hard to answer, and it tests the learner’s skill at explaining), *Is this the present perfect?* (it asks about a term, not meaning), and *Is it past?* (a yes or no that does not show the idea).",
      {ex:"CCQs also work for words. A learner mixes up *borrow* and *lend*. After a short explanation, give one sentence, *Mei borrowed Tomás’s pen*, and ask: “Whose pen is it?” (Tomás’s.) “Who used it?” (Mei.) “Will Mei give it back?” (Yes.) Then give the contrast, *Tomás lent Mei his pen*, and ask: “Who gave the pen?” (Tomás.) The same short questions about the situation work for both words. If the learner answers “Mei” to the last question, you know exactly which part to explain again.", label:"Example"}
    ]},
    {h:"Use them one-to-one, in conversation", body:[
      "This unit is about explaining English, not about running a class, so keep the method small. Use CCQs in a short chat after you explain something.",
      {ol:[
        "Explain with a rule of thumb, an example and a contrast (Lesson 2).",
        "Ask one to three CCQs about the example sentence or about a new situation.",
        "Listen to the answers. A wrong answer is useful: it shows what the learner thinks the form means.",
        "Ask the learner to make a sentence about their own life. This checks that the learner can use the form, not only understand it."
      ]},
      "Ask two or three questions, not one. A yes or no question gives a right answer by luck half of the time. Two or three questions in a row make a pattern.",
      {warn:"Avoid leading questions. *It is only advice, isn’t it?* tells the learner the answer. Also avoid questions that use a word that is harder than the one you are checking."},
      {h:"Compared with Japanese"},
      {tip:"This note is optional. Skip it if you prefer."},
      "Japanese often marks duration with the *-te iru* form. 奈良に三年住んでいる (*Nara ni san-nen sunde iru*) uses a present form with a length of time. A Japanese speaker may carry this over and say *I live in Nara for three years*. A CCQ finds the gap kindly: *Do I still live in Nara? Did I start three years ago?* Then the explanation, *I’ve lived in Nara for three years*, answers a question the learner now sees (Unit 7)."
    ]},
    {h:"Timelines", body:[
      "A [[hew-timeline|timeline]] is a line that stands for time, with a mark for *now*. It shows when a situation happens and whether it reaches the present. It is the simplest drawing in explaining tenses.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e5u12c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="18" text-anchor="middle">I lived in Nara in 2020.</text><path class="d-ink" d="M20 80H320" stroke-width="2" marker-end="url(#e5u12c)"/><rect class="d-gold" x="60" y="62" width="70" height="36" rx="4" stroke-width="2"/><text class="s" x="95" y="85" text-anchor="middle">2020</text><path class="d-ink" d="M230 56V100" stroke-width="3"/><text x="230" y="120" text-anchor="middle">NOW</text><text class="s" x="95" y="120" text-anchor="middle">finished</text><text x="170" y="170" text-anchor="middle">I’ve lived in Nara since 2020.</text><path class="d-ink" d="M20 232H320" stroke-width="2" marker-end="url(#e5u12c)"/><rect class="d-gold" x="60" y="214" width="170" height="36" rx="4" stroke-width="2"/><text class="s" x="145" y="237" text-anchor="middle">since 2020, continuing</text><path class="d-ink" d="M230 208V252" stroke-width="3"/><text x="230" y="272" text-anchor="middle">NOW</text><text class="s" x="95" y="272" text-anchor="middle">starts then</text></svg>', alt:"Two timelines. The first shows a short box labeled 2020 well before the NOW mark, with the label finished, for I lived in Nara in 2020. The second shows a long box that starts at 2020 and reaches the NOW mark, for I’ve lived in Nara since 2020.", cap:"The same place and a different relation to now."},
      "The picture is really a CCQ: *Does the box touch now?* A timeline is quick, and learners can copy it to their notes.",
      "Timelines also mislead. They show the **time of the situation**, not the verb form. *My train leaves at six* is a present form for a future time. *If I were you* is about an unreal situation now, not the past, so a timeline cannot show why the verb looks past. Do not draw a line for every form (Unit 7 explained that tense is not time).",
      "When a timeline would hide the point, use a CCQ instead."
    ]},
    {h:"Reading the answers", body:[
      "If the answers are right, ask for a sentence. If they are wrong, do not repeat your explanation. Try a new example, or draw a timeline. The wrong answer tells you what the learner understood.",
      {ex:"A learner hears *I used to live in Nara* and answers *yes* to “Do I live in Nara now?” The learner may think *used to* means *am used to*, as in *I’m used to the noise*, which is a different structure. Your next step is a contrast: *I used to live in Nara, but now I live in Sendai.* Then ask again.", label:"Example"},
      "CCQs also teach you what to explain next time. If many learners answer one question wrongly, the explanation needs a new example."
    ]}
   ],
   try:[
    M("e5u12-l3-x1", "Which is a good concept-checking question (CCQ) for *I’m going to see a doctor tomorrow* (a plan)?", 0, [
      ["“Have I already decided?”","The question asks about the meaning: it’s a plan that was decided before speaking. The learner can also answer it in a word or two."],
      ["“Is *going to* a future form?”","This question asks about a grammar label, so it doesn’t check the meaning."],
      ["“Do you understand *going to*?”","Many learners will say *yes* to be polite, so the answer shows you nothing."],
      ["“What does *going to* mean?”","Learners would find this hard to answer, and it tests how well they can explain things."]
    ]),
    {id:"e5u12-l3-x2", type:"sort", q:"Is each one a good concept-checking question (CCQ) or not?", buckets:["Good CCQ","Not a good CCQ"], items:[
      {t:"“Do I live in Nara now?” (after *I used to live in Nara*)", b:0, why:"This short question checks whether the learner understands the situation in the sentence."},
      {t:"“Do you understand?”", b:1, why:"Most learners will politely say yes, even if they haven’t understood."},
      {t:"“Is *used to* followed by the base form?”", b:1, why:"This question asks about form. A CCQ should check the meaning."},
      {t:"“Is it a rule or advice?” (after *You should see a doctor*)", b:0, why:"This short question checks how strong the meaning of *should* is."},
      {t:"“What is the difference between *should* and *must*?”", b:1, why:"This question is hard to answer, and the learner would have to give a long explanation."},
      {t:"“Is lunch finished?” (after *I’m having lunch*)", b:0, why:"The learner can answer yes or no, and the answer shows whether the situation is clear."},
      {t:"“Is the verb in the present perfect?”", b:1, why:"This question uses a grammar term and asks about form, not meaning."}
    ]},
    {id:"e5u12-l3-x3", type:"match", q:"Match each sentence with a concept-checking question (CCQ) that checks its meaning.", pairs:[
      ["*I’ve lost my keys.*","Do I know where my keys are now?","I lost the keys in the past, but the result is true now: I don’t know where they are."],
      ["*You’d better go.*","Is something bad likely if you stay?","*Had better* is a warning, so this question asks whether something bad may happen."],
      ["*I used to walk to school.*","Do I walk to school now?","*Used to* shows that the habit has ended, and this question checks that."],
      ["*She’s been waiting for an hour.*","Is she still waiting?","The waiting started an hour ago and continues until now, so the question asks about now."]
    ]},
    M("e5u12-l3-x4", "A timeline shows a box that starts in 2020 and continues up to the NOW mark. Which sentence does it match?", 1, [
      ["*I lived in Nara in 2020.*","*I lived in Nara in 2020* is about a finished period, so the box would stop before NOW."],
      ["*I’ve lived in Nara since 2020.*","*Since 2020* gives the start of the period, and the present perfect brings it up to now."],
      ["*I will live in Nara next year.*","*Next year* puts the time in the future, so the box would be to the right of NOW."],
      ["*I had lived in Nara before 2020.*","*Before 2020* tells you that this period ended before 2020, so the box would be far to the left."]
    ]),
    {id:"e5u12-l3-x5", type:"spot", q:"A tutor wrote these concept-checking questions (CCQs) for *You should see a doctor*. Tap each question that is **weak**.", ask:"is weak", parts:[
      "“", {t:"Is it a rule or advice?", flag:false, why:"This is a good CCQ, because it’s short and asks about the meaning."}, " ", {t:"Do you understand *should*?", flag:true, why:"The learner will politely say yes, whether they know the meaning or not."}, " ", {t:"Is *should* a modal verb followed by the base form?", flag:true, why:"This question asks about form and uses grammar terms."}, " ", {t:"Will I be in trouble if I don’t go?", flag:false, why:"This is a good CCQ. It’s short and checks how strong *should* is."}, " ", {t:"What is the difference between *should* and *must*?", flag:true, why:"This question is hard to answer, and the learner would need a long reply."}, "”"
    ]},
    {id:"e5u12-l3-x6", type:"number", q:"A learner guesses the answers to three yes or no concept-checking questions (CCQs). What is the chance, as a percentage, that all three guesses are right?", answer:12.5, tol:0.1, unit:"%", why:"Each guess has a 1 in 2 chance. For three in a row, multiply: ½ × ½ × ½ = 1/8 = 12.5%. So two or three CCQs in a row tell you more than one.", wrongs:[{v:50, tol:0.1, why:"50% is the chance for one question. You need the chance for three in a row."},{v:25, tol:0.1, why:"25% is the chance for two questions in a row, but there are three."}], hint2:"Multiply the chance for one question by itself three times."},
    {id:"e5u12-l3-x7", type:"explain", q:"A new tutor says: “I always ask *Do you understand?* and my learners say yes. But the next week they make the same error again. What should I do?” Explain what you would suggest.", size:"3–4 sentences", prompt:"I would say: …", hint:"Say why the yes is not a good check and give a better check.", model:"People often say yes to be polite, or because they believe they understood something different. A learner can also repeat a sentence perfectly without knowing what it means. Try a short question about the meaning, such as *Do I play the piano now?* after *I used to play the piano*. Ask two or three of these, and then ask the learner to make a sentence about their own life.", points:["Explains why the yes is not reliable", "Suggests a short question about meaning", "Gives a concrete example of a CCQ", "Adds a production check or asks for more than one question"]},
    {id:"e5u12-l3-x8", type:"explain", q:"Write two or three concept-checking questions, with the expected answers, to check the meaning of *I used to play the piano*.", size:"3–5 lines", prompt:"My questions: …", hint:"Ask about now and about the past. Use short words.", model:"Did I play the piano in the past? (Yes.) Do I play the piano now? (No.) Did I play it often, or one time? (Often.) These questions check that *used to* talks about a past habit or state that has ended.", points:["Asks about the past", "Asks about now", "Uses short questions with short answers", "Does not ask about grammar terms"]}
   ],
   apply:{
    intro:"A friend who is willing to be the learner makes the second task better.",
    tasks:[
     {t:"Write CCQs for four forms", how:[
       "Choose four forms from the course, for example *had better*, the present perfect, *if I were*, *be going to*.",
       "For each, write one example sentence and two or three CCQs with expected answers.",
       "Check each CCQ against the five properties in this lesson: it asks about meaning, it is short, its answer is short, it does not echo the sentence, and it asks about the situation."
     ], write:"Form 1… example sentence… CCQs and answers… (four times)"},
     {t:"Try one with a friend", how:[
       "Explain one form to a friend in three sentences (rule, example, contrast).",
       "Ask your CCQs, and then ask the friend to say a sentence about their own life with the form.",
       "Write what the answers showed you. Change one CCQ if it was unclear."
     ], write:"What the friend answered… what I would change…"}
    ],
    proof:"Four forms with example sentences and CCQs, and a short note about how one check went."
   },
   read:[
    {book:"eling", where:"The Adult Language Learning chapter, section “Adults are not children”", note:"Its part on socioemotional differences explains why adults can feel embarrassed to make mistakes. That is one reason a polite “yes” is so common."}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"e5u12-l4", title:"Answering “why?”", minutes:60,
   hook:{q:"A learner asks: “Why *an hour* but *a university*? Both start with a vowel letter.” Which answer is best?", options:["“*An* goes before vowel letters. *University* is an exception, so memorize it.”","“We choose *a* or *an* by the first **sound** of the next word. *Hour* starts with a vowel sound, and *university* starts with a /j/ sound, like *y*.”","“It’s just usage.”","“*An* is only for formal words.”"], answer:1, reveal:"**The second answer.** *A* or *an* depends on the sound, not the letter. In *hour* the *h* is silent, so the first sound is a vowel. In *university* the *u* is pronounced /j/, a consonant sound. A real reason exists here, and it explains many cases at once, so “memorize the exception” is the weaker answer. This lesson looks at which why-questions have reasons, which have history, and which have only usage."},
   goals:[
     "Sort a why-question into a reason, a piece of history, a matter of usage or a difference between varieties",
     "Explain *a university* and *an hour* by sound, with examples and an IPA check",
     "Explain *I’m loving it* as a marked use of a stative verb",
     "Explain *Do you have* and *Have you got* as a difference of variety and register",
     "Check a dictionary or real examples in front of the learner, and say “I’ll check” without embarrassment"
   ],
   learn:[
    {h:"Four kinds of why", body:[
      {lead:"Learners ask “why?” all the time. The honest answer depends on what kind of question it is."},
      {table:[["Kind of answer","What you say","Example"],["A reason or pattern","There is a rule or process that explains it","*A university, an hour*: the sound decides. *Walked* ends in /t/ because of voicing."],["History","The form comes from the past, and the reason is no longer visible","*Knight* has a *k* because the letter was once pronounced. *Oxen* keeps an old plural ending."],["Usage","Speakers say it this way and no rule predicts it","*In the morning* but *at night*; *make a decision*."],["Variety","Different groups of speakers choose differently","*Do you have* and *Have you got*; US *in the hospital* and UK *in hospital*."]]},
      "Say which kind of answer you are giving. Learners can then decide how much effort to spend: a reason is worth understanding, usage is worth memorizing, and a variety difference is worth choosing once and noticing in others.",
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-sage" x="14" y="8" width="312" height="70" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Reason or pattern</text><text class="s" x="170" y="54" text-anchor="middle">a university, an hour</text><text class="s" x="170" y="70" text-anchor="middle">Understand it, then use it</text><rect class="d-gold" x="14" y="86" width="312" height="70" rx="8" stroke-width="2"/><text x="170" y="110" text-anchor="middle">History</text><text class="s" x="170" y="132" text-anchor="middle">knight, oxen</text><text class="s" x="170" y="148" text-anchor="middle">Interesting, and it does not predict the next word</text><rect class="d-lup" x="14" y="164" width="312" height="70" rx="8" stroke-width="2"/><text x="170" y="188" text-anchor="middle">Usage</text><text class="s" x="170" y="210" text-anchor="middle">in the morning, at night</text><text class="s" x="170" y="226" text-anchor="middle">Learn the chunk, and say so</text><rect class="d-soft" x="14" y="242" width="312" height="70" rx="8" stroke-width="2"/><text x="170" y="266" text-anchor="middle">Variety</text><text class="s" x="170" y="288" text-anchor="middle">Do you have / Have you got</text><text class="s" x="170" y="304" text-anchor="middle">Both are English. Choose, and notice</text></svg>', alt:"Four stacked boxes. Reason or pattern: a university, an hour; understand it, then use it. History: knight, oxen; interesting, and it does not predict the next word. Usage: in the morning, at night; learn the chunk and say so. Variety: Do you have, Have you got; both are English, choose and notice.", cap:"Four kinds of answer to a why-question."},
      "Sometimes a full reason exists but is too long for the moment. Then say: “There is a reason, and the short version is…” You can give the long version later."
    ]},
    {h:"Case 1: a university, an hour", body:[
      "The choice between *a* and *an* follows the first **sound** of the next word, not the first letter. *A* goes before a consonant sound. *An* goes before a vowel sound.",
      {table:[["Word","First sound","Article","Why"],["*university*","/j/ (GA /ˌjunəˈvɝsəti/, SSBE /ˌjuːnɪˈvɜːsəti/)","a university","The letter *u* sounds like *y*, a consonant sound."],["*hour*","vowel (GA /aʊr/, SSBE /aʊə/)","an hour","The *h* is silent."],["*honest*","vowel","an honest person","The *h* is silent."],["*European*","/j/","a European city","The *eu* sounds like *y*."],["*one-time*","/w/","a one-time offer","*One* starts with /w/."],["*MBA*","vowel (*em*)","an MBA","A letter name: the first sound is *em*."],["*hotel*","/h/","a hotel","The *h* is pronounced."]]},
      "Why does English do this? *A* and *an* come from the Old English word *ān*, which also became *one*. In Middle English the *n* was lost before consonant sounds. It stayed before vowel sounds, where it keeps two vowel sounds apart. So this is both a reason (sound) and a bit of history.",
      "Some cases vary. The word *herb* has a silent *h* in much American speech, so many Americans say *an herb*, and British speakers pronounce the *h* and say *a herb*. Some writers use *an* before *historic* and *hotel*, but *a historic* and *a hotel* are the usual choice today. When a case varies, say that it varies and give the main choice.",
      "The short explanation that works: **“Use *a* or *an* by the first sound of the next word. *A university*, *an hour*.”** Learners who think in letters can hear the difference if they say the word out loud."
    ]},
    {h:"Case 2: I’m loving it", body:[
      "Unit 7 explained that verbs of state (stative verbs), such as *know*, *own* and *love*, usually do not take the progressive. We say *I love this song*, not *I’m loving this song*. But native speakers do say *I’m loving this show*. Is that wrong?",
      "No. The stative-verb pattern is a tendency, not a law. A [[hew-marked-use|marked use]] is a less usual choice that carries extra meaning. The progressive *I’m loving it* adds the idea that the feeling is **new, temporary or still developing**, and it sounds informal and lively. *I’m really liking this new city* works the same way.",
      "The McDonald’s slogan *i’m lovin’ it*, used since 2003, uses this pattern to sound fresh and fun. Advertisers may choose it because it is a little unexpected, and that gets attention. This is also why you should not copy it into a formal essay.",
      {table:[["Sentence","Meaning","Comment"],["*I love this song.*","A general, stable feeling","The usual form"],["*I’m loving this song.*","A feeling that is strong now, perhaps new","Informal and expressive"],["*I’m knowing the answer.*","Not used in standard US or UK English","*Know* does not take the progressive in this sense"]]},
      "Some varieties use the progressive with more stative verbs. In Indian English, for example, *We are knowing each other* and *I am having two brothers* are normal.",
      "The short explanation: **“Verbs of state usually don’t take *-ing*. But in informal speech, *love* and *like* can, to say that the feeling is new or in progress right now. It is good to recognize it, and you do not need to use it.”**"
    ]},
    {h:"Case 3: Do you have, Have you got", body:[
      "Both questions ask about possession. The difference is variety and register.",
      {table:[["Form","Typical use","Register"],["*Do you have a pen?*","The usual question in American English. Also used in British English.","Neutral"],["*Have you got a pen?*","The usual question in British English. Also heard in American English, but less often in questions.","More informal"],["*I’ve got a cold.*","Common in both varieties.","Informal"],["*I don’t have time.* or *I haven’t got time.*","The first is the usual American form. The second is more British.","The first is neutral, and the second is more informal"]]},
      "There are two limits. First, *have got* is used for possession and similar states, not for actions: say *I have lunch at noon every day* (a habit), not *I’ve got lunch at noon every day*. For one planned event, *I’ve got lunch with Mei at noon* is fine. Second, *have got* is informal, so formal writing prefers *have*.",
      "For a learner, the short explanation is: **“Both are fine. *Do you have…?* works in the US and the UK and is the neutral choice. *Have you got…?* is common in British English and sounds informal. You will hear both.”** Do not say that one is correct and the other wrong."
    ]},
    {h:"Checking live, and saying “I’ll check”", body:[
      "Experts do not know everything. A teacher who says “I’m not sure, let me check” teaches the learner a habit that lasts: look at the evidence.",
      {ol:[
        "Say what you do know, and what you are not sure about.",
        "Open a learner dictionary: the Cambridge Dictionary, the Oxford Learner’s Dictionaries or Merriam-Webster. Look at the labels (*informal*, *US*, *UK*), the example sentences and the usage notes.",
        "Search real English: the Corpus of Contemporary American English (COCA), a free online collection of real American English at english-corpora.org, is free with registration, and the same site has collections of British English. Search the phrase, and read ten lines.",
        "Look at who uses it: spoken or academic, fiction or news. Do not trust the count alone.",
        "Report back in short form: rule of thumb, example, note on register."
      ]},
      {ex:"A learner asks if *a historic* or *an historic* is right. You say: “I think *a historic* is the usual form today, but I’m not sure about *an*. Let me check.” You search COCA for *a historic* and *an historic* and read the lines. Suppose that *a historic* is much more common, and *an historic* appears mostly in formal writing. Then you report exactly that. The answer is honest, and it shows the learner the method.", label:"Example"},
      {tip:"Useful phrases: “I’m not sure, so let’s check.” “My guess is…, but let me confirm.” “Dictionaries say…” “In real examples, the usual form is…”"}
    ]}
   ],
   try:[
    {id:"e5u12-l4-x1", type:"ipa", q:"Transcribe the word *hour* in General American. Then think: does it start with a vowel sound or a consonant sound?", answer:["aʊr","aʊɚ","aʊər"], stress:false, why:"The *h* in *hour* is silent, so the word begins with the vowel sound /aʊ/. That’s why we say *an hour*.", wrongs:[{v:"haʊr", why:"We don’t pronounce the *h* in *hour*. Compare it with *how*, which does start with /h/."}]},
    {id:"e5u12-l4-x2", type:"sort", q:"Does each word take *a* or *an*?", buckets:["a","an"], items:[
      {t:"university", b:0, why:"*University* starts with /j/, which is a consonant sound."},
      {t:"hour", b:1, why:"The *h* in *hour* is silent, so the word starts with a vowel sound."},
      {t:"honest", b:1, why:"The *h* in *honest* is silent, so the word starts with a vowel sound."},
      {t:"European", b:0, why:"*European* starts with /j/, which is a consonant sound."},
      {t:"MBA", b:1, why:"You say the letter *M* as *em*, so *MBA* starts with a vowel sound."},
      {t:"unit", b:0, why:"*Unit* starts with /j/, which is a consonant sound."},
      {t:"umbrella", b:1, why:"*Umbrella* starts with the vowel sound /ʌ/."},
      {t:"hotel", b:0, why:"We pronounce the *h* in *hotel*, and /h/ is a consonant sound."}
    ]},
    M("e5u12-l4-x3", "Which statement about *I’m loving it* is accurate?", 1, [
      ["An error, because *love* is stative and never takes *-ing*.","The stative pattern is only a tendency. In informal speech, *love* can take the progressive."],
      ["A marked, informal use that adds a new or in-progress feeling.","Speakers choose *I’m loving it* because of the extra meaning. It’s fine in speech and rare in formal writing."],
      ["A form used only in British English, not in American.","Speakers of many varieties of English use this form."],
      ["A form used only in advertisements, not in speech.","People also say it in ordinary conversation, for example *I’m loving this weather*."]
    ]),
    M("e5u12-l4-x4", "A learner asks: “My British teacher says *Have you got a pen?* and my American friend says *Do you have a pen?* Who is right?” Which answer is best?", 2, [
      ["The British teacher, because *have got* is more traditional and more correct.","Both questions are good English, so neither one is the only correct form."],
      ["The American friend, because *have got* is a mistake.","*Have got* isn’t a mistake. It’s normal in British English and informal in American English."],
      ["Both: *Do you have…?* is neutral; *Have you got…?* is mostly British and informal.","*Do you have…?* is the usual American form, and people in Britain use it too. *Have you got…?* is mostly British and informal."],
      ["Neither: formal English uses *own* for this.","*Own* is about ownership. People don’t ask *Do you own a pen?* when they want to use one."]
    ]),
    {id:"e5u12-l4-x5", type:"match", q:"Match each why-question with the kind of answer that fits best.", pairs:[
      ["Why do we say *a university*?","Reason: the sound at the start","*University* starts with /j/, and that’s a consonant sound, so there’s a clear reason for *a*."],
      ["Why is the plural of *ox* *oxen*?","History: an old plural ending survived","*Oxen* still has an ending from an older way of making plurals."],
      ["Why *at night* but *in the morning*?","Usage: learn them as chunks","No rule predicts the difference, so it’s best to learn each phrase as a chunk."],
      ["Why do people say both *Do you have* and *Have you got*?","Variety: both are used, with different frequency and register","People in the US and the UK have different habits here, and both forms are used."]
    ]},
    {id:"e5u12-l4-x6", type:"order", q:"A learner asks a question and you are not sure of the answer. Put the steps in order.", items:[
      {t:"Say what you are sure about, and that you will check the rest.", why:"The learner can trust you if you admit what you don’t know. This is better than inventing a reason."},
      {t:"Check the evidence: a learner dictionary, then real examples.", why:"You can only check once you know what you’re unsure about. The dictionary shows labels, and real examples show use and register."},
      {t:"Report back with a rule of thumb, an example and a note on register.", why:"You can only report what you’ve already checked, so this step comes last."}
    ]},
    {id:"e5u12-l4-x7", type:"explain", q:"Mariya, who studies English interpreting and gets nervous speaking English, says: “In practice I said *a hour*, and my partner smiled. My textbook says *a* before consonants, and *h* is a consonant. What did I do wrong?” Explain what you would tell her.", size:"3–5 sentences", prompt:"I would say: …", hint:"Say that sound decides, not letters, and be kind to her.", model:"Your textbook is right about consonants, but it means consonant sounds, not letters. In *hour*, the *h* is silent, so the word starts with a vowel sound, and we say *an hour*. A quick check is to say the word and listen to the first sound. Many learners do the same, because textbooks often say *letters*, so you can feel good that you noticed it.", points:["Says that sound decides, not letters", "Explains that the h in hour is silent", "Gives a quick method such as listening to the first sound", "Is kind and reassures her"]},
    {id:"e5u12-l4-x8", type:"explain", q:"A learner says: “Why can people say *I’m loving it* when my grammar book says *love* is a stative verb?” Explain what you would tell him.", size:"3–4 sentences", prompt:"I would say: …", hint:"Say what the book is right about, what the exception adds, and when to use it.", model:"Your book is right that verbs of state usually do not take *-ing*, and *I love it* is the normal form. But this is a tendency. In informal speech, *I’m loving it* adds the idea that the feeling is new or happening right now. It is not a mistake, but it sounds informal, so it is good to recognize it, and you do not need to use it in formal writing.", points:["Agrees with the book as a tendency", "Says the progressive adds a new or in-progress feeling", "Says it is informal", "Advises on when to use it"]}
   ],
   apply:{
    intro:"These tasks use free tools. The Cambridge Dictionary and the Oxford Learner’s Dictionaries need no account. COCA at english-corpora.org is free with a registered account, and daily search limits apply.",
    tasks:[
     {t:"Check real usage: do you have or have you got", how:[
       "Open COCA and search *do you have a*. Read ten lines from different genres (spoken, fiction, academic).",
       "Search *have you got a* and read ten lines. Where does it appear? Does the speaker sound informal?",
       "Write two sentences: what you found about the two forms, and how sure you can be from ten lines."
     ], write:"Do you have a… Have you got a… What I found…"},
     {t:"Dictionary check: a or an", how:[
       "Open a learner dictionary. Look up *herb, hour, university, honest, historic* and listen to the US and UK pronunciations if the dictionary has audio.",
       "For each word, write whether it starts with a vowel sound or a consonant sound, and the article that goes with it.",
       "Write one word where US and UK speakers may choose differently, and say why."
     ], write:"herb… hour… university… honest… historic… the word that varies…"},
     {t:"Write three honest answers", how:[
       "Choose three why-questions, one for each: reason, history, usage.",
       "For each, write a short answer in three sentences that says which kind of answer it is.",
       "Add one sentence that says how you would check, in case you are unsure."
     ], write:"Question 1… kind… answer… how to check… (three times)"}
    ],
    proof:"A short report of a COCA check with two sentences about what you found, a dictionary table for five words, and three honest answers."
   },
   read:[
    {book:"eling", where:"The Language Variation and Change chapter, section “Language varies”", note:"Use it for the idea that variation is normal. It helps with variety questions such as US and UK differences."}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"e5u12-l5", title:"Putting it together: a course review", minutes:60,
   hook:{q:"Hana writes: “I have visited Nara last year.” Which short explanation is both true and usable?", options:["“Use the past simple with a finished time such as *last year*: *I visited Nara last year*.”","“English has no past tense.”","“The present perfect is only for the recent past.”","“It is just usage.”"], answer:0, reveal:"**The first answer.** It gives a rule of thumb and a corrected sentence. The present perfect connects a time period to the present, so a finished time such as *last year* needs the past simple (Unit 7). The second is false, because English does mark the past in the verb (Unit 7: it is the future that has no tense ending of its own). The third is a false rule, and the fourth hides a real pattern. This lesson uses what you learned in the whole course."},
   goals:[
     "Follow one routine from the learner’s sentence to an honest, short answer",
     "Recall the main idea of each unit in the course, with a typical learner question",
     "Answer mixed learner questions with a rule of thumb, an example and a contrast, and say which kind of why you are giving",
     "Plan how to keep learning, and know where to go next in the course"
   ],
   learn:[
    {h:"The explainer’s routine", body:[
      {lead:"Good explaining is a small routine that you can repeat for any question."},
      {ol:[
        "**Listen.** What did the learner mean? What sentence did they want to say?",
        "**Diagnose.** Is it a slip or an error? If it is an error, is it transfer, overgeneralization or a late-learned feature (a developmental sequence)? (Lesson 1)",
        "**Choose the kind of answer.** Is it a reason, history, usage or a difference between varieties? If you are not sure, check. (Lesson 4)",
        "**Explain briefly.** One rule of thumb, one example, one contrast. (Lesson 2)",
        "**Check.** Ask one to three questions about the meaning, and ask for a sentence. (Lesson 3)",
        "**Follow up.** Write down what you did not know, and look it up later."
      ]},
      "The Codex entry {{explainers-routine-english|The explainer’s routine}} sums up the six steps.",
      {fig:'<svg viewBox="0 0 340 360"><defs><marker id="e5u12d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-sage" x="14" y="6" width="312" height="44" rx="8" stroke-width="2"/><text x="170" y="26" text-anchor="middle">1 Listen</text><text class="s" x="170" y="43" text-anchor="middle">What did they mean?</text><path class="d-ink" d="M170 52V60" stroke-width="2" marker-end="url(#e5u12d)"/><rect class="d-sage" x="14" y="62" width="312" height="44" rx="8" stroke-width="2"/><text x="170" y="82" text-anchor="middle">2 Diagnose</text><text class="s" x="170" y="99" text-anchor="middle">Slip, transfer, overgeneralization, sequence</text><path class="d-ink" d="M170 108V116" stroke-width="2" marker-end="url(#e5u12d)"/><rect class="d-gold" x="14" y="118" width="312" height="44" rx="8" stroke-width="2"/><text x="170" y="138" text-anchor="middle">3 Choose the kind of answer</text><text class="s" x="170" y="155" text-anchor="middle">Reason, history, usage, variety</text><path class="d-ink" d="M170 164V172" stroke-width="2" marker-end="url(#e5u12d)"/><rect class="d-gold" x="14" y="174" width="312" height="44" rx="8" stroke-width="2"/><text x="170" y="194" text-anchor="middle">4 Explain briefly</text><text class="s" x="170" y="211" text-anchor="middle">Rule of thumb, example, contrast</text><path class="d-ink" d="M170 220V228" stroke-width="2" marker-end="url(#e5u12d)"/><rect class="d-lup" x="14" y="230" width="312" height="44" rx="8" stroke-width="2"/><text x="170" y="250" text-anchor="middle">5 Check</text><text class="s" x="170" y="267" text-anchor="middle">CCQs, then the learner’s own sentence</text><path class="d-ink" d="M170 276V284" stroke-width="2" marker-end="url(#e5u12d)"/><rect class="d-lup" x="14" y="286" width="312" height="44" rx="8" stroke-width="2"/><text x="170" y="306" text-anchor="middle">6 Follow up</text><text class="s" x="170" y="323" text-anchor="middle">Look up what you did not know</text></svg>', alt:"Six boxes in a vertical chain: 1 Listen (what did they mean?), 2 Diagnose (slip, transfer, overgeneralization, sequence), 3 Choose the kind of answer (reason, history, usage, variety), 4 Explain briefly (rule of thumb, example, contrast), 5 Check (CCQs, then the learner’s own sentence), 6 Follow up (look up what you did not know).", cap:"The explainer’s routine in six steps."}
    ]},
    {h:"The course in one page", body:[
      "Each unit gave you one big idea. If a learner’s question seems hard, find the unit that it belongs to.",
      {table:[["Unit","The idea to remember","A typical question"],["1 Rules, usage and myths","Grammar describes how people use English. Check evidence, not slogans.","“Is *ain’t* a word?”"],["2 The sounds of English","Letters are not sounds. Use IPA and minimal pairs.","“Why do *ship* and *sheep* sound the same to me?”"],["3 Stress, rhythm and connected speech","Stress and weak forms make English sound like English.","“Why does *record* sound different as a noun?”"],["4 Word classes and word building","Test words by what they do, not by meaning.","“Is *destruction* a noun?”"],["5 Vocabulary in use","Words come in chunks, and register matters.","“Why *make a mistake* and not *do*?”"],["6 How a sentence is built","Phrases have heads, and English needs a subject.","“Why must I say *It’s cold*?”"],["7 Tense and aspect","Time is not tense. Aspect shows how a situation is seen.","“Why not *I have visited Nara last year*?”"],["8 Modality, conditionals and voice","Modals show strength and politeness. The passive hides or shows the doer.","“Is *You’d better* rude?”"],["9 Nouns, articles and determiners","Count or noncount is a grammar fact. Articles depend on what the listener knows.","“Why *information* and not *informations*?”"],["10 Joining ideas","Link ideas with clear structure and cohesion.","“Is a comma splice always wrong?”"],["11 Spelling, punctuation and style","Spelling carries history. Punctuation marks structure.","“Why is *knight* spelled that way?”"],["12 Explaining English","Diagnose, explain briefly, check, and be honest.","“Why?”"]]}
    ]},
    {h:"Worked questions", body:[
      "Toby, a master’s student in Japanese linguistics who taught English in the Japanese countryside for two years, answers five questions with the routine. Each answer names the kind of why.",
      {table:[["Question","Kind of why","Toby’s short answer"],["“Why is it *The news is good* and not *are*?”","Pattern (grammar)","*News* ends in *-s* but is a noncount noun, so it takes a singular verb. *Some news, a piece of news.* (Unit 9)"],["“Is *You’d better stop* rude?”","Pattern (meaning and politeness)","It can sound like a warning or a threat. For friendly advice, *you should* or *I think you should* is softer. (Unit 8)"],["“Why can’t I say *I have visited Nara last year*?”","Reason","The present perfect connects a time to now. *Last year* is a finished time, so use *I visited*. (Unit 7)"],["“My teacher wrote *comma splice*. Is that always wrong?”","Usage (a writing convention)","In formal writing, join two full sentences with a period, a semicolon or a joining word. Writers of fiction sometimes break the convention on purpose. (Unit 10)"],["“Why is it *colour* in my book and *color* in this app?”","Variety and history","British and American spelling sets differ. Choose one for each text and stay with it. (Units 1 and 11)"]]},
      "Look at what Toby does not do. He does not invent reasons, he does not list every exception, and he gives a usable sentence each time. He also names the unit, because the next step for a curious learner is to read more.",
      {ex:"Suppose Kaito, a first-year undergraduate in information engineering, writes: “I am interesting in programming.” **Listen:** he means that he likes programming. **Diagnose:** he writes it this way in several texts, so it is a pattern, not a slip. Learners with many different first languages mix up these adjectives, so transfer is not the best guess. **Choose the kind of answer:** there is a clear pattern. **Explain briefly:** “An *-ed* adjective says how a person feels. An *-ing* adjective describes the thing that causes the feeling. So *I’m interested in programming*, and *Programming is interesting*.” **Check:** “Who feels the interest, you or programming?” (Me.) “Does programming give you the feeling?” (Yes.) Then Kaito writes a new sentence about his own life. **Follow up:** note that *bored* and *boring*, and *tired* and *tiring*, work the same way, for the next question.", label:"Example"}
    ]},
    {h:"Habits that keep you improving", body:[
      "A course ends, but explaining improves with practice. These habits take little time.",
      {list:[
        "**Keep a question notebook.** Write each why-question you could not answer well, with a short answer after you check.",
        "**Use evidence.** Check a learner dictionary and real examples before you say “always” or “never.”",
        "**Explain aloud.** Say a three-sentence explanation to a friend. If you get stuck, shorten it.",
        "**Listen to more kinds of English.** The English of other regions teaches you about variety.",
        "**Stay kind.** Errors show learning, and your tone teaches as much as your words."
      ]},
      "If you speak more than one language, that knowledge is a strength for explaining. You know from the inside how a rule of another language can feel."
    ]},
    {h:"Course wrap-up", body:[
      {lead:"You started with the idea that grammar describes and does not make laws. You end with a way to answer almost any learner’s question honestly."},
      "In twelve units you met the sounds of English, its words and its grammar, then spelling and style, and finally the skill of explaining. You do not need to remember every term. You need to remember how to find out: ask what the learner meant, look for a pattern, check the evidence and say what you do not know.",
      "If you want to go further, the **Academic Language** elective is already on the site. It helps you read, write and speak English for study, and its Unit 4 gives a short introduction to World Englishes and English as a lingua franca. The **World Englishes** elective is the next step after the US and UK comparisons in this course.",
      "Thank you for working through this course. Whether you explain English to a class, a friend or yourself, be patient and curious. Learners remember kindness, and a short honest answer helps them more than a long one."
    ]}
   ],
   try:[
    {id:"e5u12-l5-x1", type:"sort", q:"Which kind of why-answer fits each question best?", buckets:["Reason or pattern","History","Usage (learn the chunk)","Variety (US and UK)"], items:[
      {t:"Why *a university* and *an hour*?", b:0, why:"The first sound decides between *a* and *an*, so you can give a clear reason."},
      {t:"Why does *knight* start with *k*?", b:1, why:"People pronounced the *k* in Middle English, and the spelling stayed."},
      {t:"Why *make a decision* and not *do a decision*?", b:2, why:"No rule predicts *make* here, so learn the whole chunk."},
      {t:"Why *in the hospital* in the US and *in hospital* in the UK?", b:3, why:"This is a difference between American and British English."},
      {t:"Why *in the morning* but *at night*?", b:2, why:"These are fixed phrases, so learn them as chunks."},
      {t:"Why *an herb* for many Americans and *a herb* for many British speakers?", b:3, why:"British speakers pronounce the *h* in *herb*, and American speakers often don’t."},
      {t:"Why is *-ed* in *walked* pronounced /t/?", b:0, why:"This is a sound rule: *-ed* follows the voicing of the last consonant."},
      {t:"Why is the plural of *ox* *oxen*?", b:1, why:"*Oxen* has an old plural ending that survived."}
    ]},
    {id:"e5u12-l5-x2", type:"match", q:"Match each learner question with the best short answer.", pairs:[
      ["“Is *advice* countable?”","No. Say *some advice* or *a piece of advice*.","*Advice* is a noncount noun, so you need *some* or *a piece of*."],
      ["“Is *You’d better go* a rude thing to say?”","It can sound like a warning. For friendly advice, *you should* is softer.","*You’d better* is stronger than *you should*, and it can sound like a warning."],
      ["“Why do I hear *ship* and *sheep* the same?”","English separates /ɪ/ and /i/ by vowel quality and length. Practice with minimal pairs.","The contrast between /ɪ/ and /i/ is hard for many learners."],
      ["“Why do I say *I have visited Nara last year* and get corrected?”","*Last year* is a finished time, so use the past simple: *I visited Nara last year*.","The present perfect reaches now, so it doesn’t fit a finished time like *last year*."]
    ]},
    M("e5u12-l5-x3", "Hana, whose first language does not mark the person on verbs, always writes *She don’t like coffee*, but she gets *-s* right on grammar tests. What is the best diagnosis?", 2, [
      ["She is careless and should concentrate more when writing.","Calling Hana careless ignores the pattern. She gets *-s* right on tests, so she knows the rule."],
      ["Transfer: her first language marks the person on the verb.","The question says that Hana’s first language does not mark the person on verbs, so this can’t be the cause."],
      ["A late-learned feature: she knows the rule, but it is not yet automatic.","Third-person *-s* often goes missing in free writing and speech, even when a learner knows the rule. Short reminders and patient practice will help Hana."],
      ["Overgeneralization of the *-ed* rule to the present.","The *-ed* rule is about the past tense. Hana’s error is about *-s* and the negative."]
    ]),
    {id:"e5u12-l5-x4", type:"spot", q:"Here are some statements from a study sheet about English. Tap each statement that is **false or misleading**.", ask:"false or misleading", parts:[
      {t:"English has only two tenses marked on the verb: present and past.", flag:false, why:"This statement is correct as a description of English. We talk about the future with other forms."}, " ", {t:"A noun is a person, place or thing.", flag:true, why:"*Destruction* and *Tuesday* are nouns, but neither one is a person, place or thing."}, " ", {t:"Singular *they* is a new invention.", flag:true, why:"People have used singular *they* for centuries, since at least the 1300s."}, " ", {t:"Use *an* before vowel letters.", flag:true, why:"The first sound decides, not the first letter: *a university, an hour*."}, " ", {t:"*Information* is noncount, so we say *a piece of information*.", flag:false, why:"This statement is correct. *Information* has no plural, so we count pieces of it."}, " ", {t:"*I’m loving it* is informal and adds the idea of a new or developing feeling.", flag:false, why:"This statement is correct. In *I’m loving it*, the progressive is informal and suggests a feeling that is new or developing."}
    ]},
    {id:"e5u12-l5-x5", type:"order", q:"Put the explainer’s routine in order.", items:[
      {t:"Listen: what did the learner mean?", why:"You need to know what the learner meant before you can do anything else."},
      {t:"Diagnose: slip, transfer, overgeneralization or sequence?", why:"You need to know the cause, because it decides what kind of help the learner needs."},
      {t:"Choose the kind of answer: reason, history, usage or variety.", why:"The kind of answer tells you whether to explain a reason, tell a bit of history or give a chunk to learn."},
      {t:"Explain briefly: rule of thumb, example, contrast.", why:"Keep it short. Three sentences are usually enough."},
      {t:"Check with questions about meaning and a sentence from the learner.", why:"The learner’s answers and their own sentence show you whether the explanation worked."},
      {t:"Follow up: look up what you did not know.", why:"When you look up what you didn’t know, your own knowledge grows too."}
    ]},
    M("e5u12-l5-x6", "A learner says: “I make so many errors. I am bad at English.” Which reply fits what you learned in this unit?", 1, [
      ["“You should be more careful when you speak and write, and check every sentence.”","This reply blames the learner and ignores the fact that errors have causes."],
      ["“Errors are part of learning, and we can work on one pattern at a time.”","The reply is kind and gives a next step. It’s also true, because many errors show rules that the learner has found."],
      ["“Don’t worry. Native speakers make the same errors.”","Native speakers make slips, but they don’t make the same errors as learners, so this reply isn’t accurate."],
      ["“Stop speaking until you are sure you are right.”","A learner’s interlanguage grows through practice, so this advice would slow the learning down."]
    ]),
    {id:"e5u12-l5-x7", type:"explain", q:"Hana, a learner from Japan, writes: “Yesterday I go to the museum. Is very big.” and asks: “Please tell me everything that is wrong.” What do you do?", size:"3–5 sentences", prompt:"I would say: …", hint:"Choose one or two patterns, name the cause kindly, give a short explanation and a way to check.", model:"First I would say what she did well: the message is clear, and she used *very big* correctly. Then I would choose two patterns and not a long list. *Yesterday I go* shows that the past form is missing. Japanese marks the past too, so transfer is unlikely. It may be a slip, or a form that she does not use yet in free writing, so I would check her other sentences. *Is very big* needs a subject: *It is very big*, because a statement in English needs a subject. Then I would ask her to write one more sentence about the museum.", points:["Praises what works and does not list everything", "Chooses one or two patterns", "Names the cause as a guess, kindly", "Gives a short explanation and asks for a new sentence"]},
    {id:"e5u12-l5-x8", type:"explain", q:"A friend says: “English has no logic. Nothing in it has a reason.” Write a short, honest reply.", size:"3–5 sentences", prompt:"I would say: …", hint:"Say what is true in the view, and then show the kinds of why-answers.", model:"Some of it is true: many things in English are usage, and no rule predicts them, such as *in the morning* but *at night*. But many things have reasons. We say *a university* and *an hour* because of the first sound, and *knight* has a *k* because of history. Some things differ between varieties, such as *Do you have* and *Have you got*. It helps to ask what kind of why a question is, and to learn the chunks that have no reason.", points:["Admits that much is usage", "Gives a case with a reason, for example a/an by sound", "Mentions history or variety", "Suggests learning chunks or checking sources"]}
   ],
   apply:{
    intro:"These tasks bring the course together. Use a learner’s dictionary such as the Cambridge Dictionary or the Oxford Learner’s Dictionaries, and COCA at english-corpora.org if you have an account.",
    tasks:[
     {t:"Answer six questions with the routine", how:[
       "Choose six learner questions from any units, or from your own experience as a learner or teacher.",
       "For each, write the cause or kind of why, a three-sentence explanation (rule, example, contrast) and one concept-checking question.",
       "Check each answer against the table in this lesson. Add the unit number."
     ], write:"Question 1… kind… explanation… CCQ… unit… (six times)"},
     {t:"Start your question notebook", how:[
       "Open a note app or a notebook. Write the date and three why-questions that you could not answer well in the past.",
       "For each, check a dictionary or COCA and write a short answer and the source.",
       "Write which kind of why each one is: reason, history, usage or variety."
     ], write:"Question… what I found… source… kind of why… (three times)"},
     {t:"Explain to a person", how:[
       "Choose one idea from the course. Explain it to a friend or colleague in three or four sentences.",
       "Ask one concept-checking question and ask for a sentence of their own.",
       "Write one thing that went well and one thing that you would change."
     ], write:"The idea… what the person said… what I would change…"}
    ],
    proof:"Six answers in the routine format, a notebook page with three checked questions, and a short note on one real explanation."
   },
   read:[
    {book:"eling", where:"The Language Variation and Change chapter, section “Language varies”", note:"A good bridge to the World Englishes elective."}
   ]
  }
  ],
  checkpoint:["e5u12-q03","e5u12-q08","e5u12-q12","e5u12-q17","e5u12-q21","e5u12-q26","e5u12-q30","e5u12-q35","e5u12-q38","e5u12-q41","e5u12-q43","e5u12-q45"],
  cpBank:[
   Q("e5u12-cp01","e5u12-l1",1,"Which learner behavior is the clearest sign of a slip rather than an error?",2,[
     ["The same form appears in every text.","If the same form keeps coming back, there’s a pattern. Corder would call that an error."],
     ["The learner cannot say why the form is right.","Not knowing why doesn’t make it a slip. Learners often have no explanation in mind for their errors, either."],
     ["The learner notices and fixes it when you point to it.","A slip is a mistake in something the learner already knows, so they can usually fix it at once."],
     ["The form matches the first language.","When a form matches the first language, transfer is a likely cause."]]),
   Q("e5u12-cp02","e5u12-l1",2,"A learner writes *I have two sister* and *three book* in one text, and correct plurals after *a lot of*. What is the best working guess?",1,[
     ["A slip, because the learner was writing in a hurry.","The learner leaves out the plural after a number twice, so this isn’t a one-time slip."],
     ["Transfer: the first language may not mark plural after a number.","The plural is missing after both numbers, so the pattern is systematic. The correct plurals after *a lot of* show that the learner knows the form."],
     ["Overgeneralization of the past-tense *-ed* rule to nouns.","The learner’s error is about plurals, and the *-ed* rule is about the past tense."],
     ["The learner has never met English plurals before.","The learner writes correct plurals after *a lot of*, so they have met plurals before."]]),
   Q("e5u12-cp03","e5u12-l2",1,"What does a good short explanation contain?",3,[
     ["The full history of the form and all exceptions.","The full history and all the exceptions would be too much for a short explanation."],
     ["A grammar term and its definition.","A grammar term alone doesn’t help the learner use the form."],
     ["Only an example.","If you give only an example, the learner doesn’t find out how to choose the form in other sentences."],
     ["A rule of thumb, an example and a contrast.","The rule of thumb gives the pattern, the example gives a model, and the contrast shows where the rule stops."]]),
   Q("e5u12-cp04","e5u12-l2",3,"A learner says: “My last teacher told me that *the* is for important things.” What is the best reply?",0,[
     ["“A useful start. The real test is whether the listener knows which one.”","This reply respects the earlier teacher and gives a better rule. *A jacket* can be important and still take *a*."],
     ["“That is wrong. Forget everything your last teacher said about articles.”","The old rule is wrong, but this reply is unkind and doesn’t give a better one."],
     ["“It is just usage, so there is no rule to learn.”","Articles do follow a clear pattern here, and this reply keeps it from the learner."],
     ["“Yes, and *a* is for things that are not important.”","This reply repeats the false rule and adds a second one."]]),
   Q("e5u12-cp05","e5u12-l3",1,"Why is “Do you understand?” a weak check?",2,[
     ["It is rude to ask this question in an English conversation with adults.","“Do you understand?” isn’t a rude question. The trouble is that the answer isn’t reliable information."],
     ["It is a question about grammar, not meaning.","The question isn’t about grammar. It asks about a general feeling."],
     ["It invites a polite yes, so the answer shows little.","Many learners say *yes* just to be polite. Ask about the meaning instead."],
     ["It has too many words for a learner to follow.","The question is short enough to follow. The problem is the answer you get."]]),
   Q("e5u12-cp06","e5u12-l3",2,"Which pair of CCQs best checks *I’ve lost my keys*?",1,[
     ["“Is it the present perfect? Is *lost* irregular?”","Both questions ask about form and grammar terms, so they don’t check the meaning."],
     ["“Do I have my keys now? Do I know where they are?”","These questions ask about the situation now, and the learner can answer them in a word or two."],
     ["“What does *lost* mean? Can you explain?”","Both questions are hard to answer, and they test how well the learner can explain things."],
     ["“Do you understand? Is that clear?”","Learners often say *yes* to questions like these, even when something isn’t clear."]]),
   Q("e5u12-cp07","e5u12-l4",1,"Which phrase uses the article correctly?",0,[
     ["*an hour*","The *h* in *hour* is silent, so the word starts with a vowel sound and takes *an*."],
     ["*an university*","*University* starts with /j/, a consonant sound, so it takes *a*."],
     ["*an one-time offer*","*One* starts with /w/, a consonant sound, so it takes *a*."],
     ["*an European city*","*European* starts with /j/, a consonant sound, so you say *a European city*."]]),
   Q("e5u12-cp08","e5u12-l4",3,"A learner asks why English says *I’m loving this show*, when a stative verb should not take *-ing*. Which reply is the most accurate?",2,[
     ["“It is a mistake that has become common, so avoid it.”","*I’m loving this show* isn’t a mistake. It’s a recognized informal use."],
     ["“It is only used in advertisements, never in conversation.”","People also say it in ordinary conversation."],
     ["“That rule is a tendency; *-ing* adds an informal, in-the-moment feel.”","This reply tells the learner that there are exceptions and what they mean. Here *-ing* adds a new or in-progress feeling."],
     ["“*Love* is not a stative verb, so it can take *-ing*.”","*Love* is usually a stative verb. The learner needs to know that the pattern has marked exceptions."]]),
   Q("e5u12-cp09","e5u12-l4",2,"Which source shows how often a phrase appears in real texts and speech?",1,[
     ["A thesaurus of words with similar meanings.","A thesaurus lists related words, but it doesn’t tell you how often people use them."],
     ["A collection of real English, such as COCA.","You can search for a phrase in a collection like COCA and read real examples of it."],
     ["A spelling checker in your email program.","A spelling checker looks at how words are spelled, so it can’t tell you how often a phrase is used."],
     ["An encyclopedia of facts about topics.","An encyclopedia gives you facts about topics. It doesn’t show how people use phrases."]]),
   Q("e5u12-cp10","e5u12-l5",1,"What is the first step in the explainer’s routine?",0,[
     ["Listen, and understand what the learner meant.","You need to know what the learner meant before you can find the cause."],
     ["Give the rule of thumb.","You can give the rule of thumb once you know the cause."],
     ["Ask a concept-checking question.","A concept-checking question comes after your explanation."],
     ["Look up the answer in real examples and a dictionary.","You look things up later in the routine, when you’re not sure of the answer."]]),
   Q("e5u12-cp11","e5u12-l5",2,"A learner asks: “Why is there a *b* in *debt*?” Which kind of why-answer fits?",2,[
     ["A usage answer: learn the chunk.","A spelling like *debt* has a history, so there’s more to say than “learn the chunk.”"],
     ["A variety answer: US and UK differ.","American and British English both spell *debt* with a *b*."],
     ["A history answer: writers added the *b* to look like Latin.","In the 1500s, writers added the *b* to match Latin *debitum* (Unit 11). The history explains this spelling, but it doesn’t help you predict other words."],
     ["A reason answer: a sound rule about *b* before *t* explains it.","No sound rule explains the *b*, because people never said it in English."]]),
   Q("e5u12-cp12","e5u12-l5",2,"Why does the explainer’s routine end with a follow-up step?",1,[
     ["To make the learner repeat the answer several times.","The explainer does the follow-up step, so it isn’t a drill for the learner."],
     ["To look up what you did not know, for next time.","Even experts keep learning. If you write down what you didn’t know and look it up, you’ll have the answer next time."],
     ["To show that the explanation was long enough.","An explanation doesn’t need to be long. Short ones are better."],
     ["To give the learner a short test at the end.","The explainer’s routine doesn’t include a test."]])
  ],
  bank:[
   /* ---- Lesson 1: finding the cause ---- */
   Q("e5u12-q01","e5u12-l1",1,"When we talk about learners’ errors, what is a **slip**?",1,[
     ["A rule that the learner has built wrongly and uses every time.","If a learner builds a rule wrongly and uses it every time, Corder calls it an error."],
     ["A mistake in the moment, in a form the learner knows.","Speed, tiredness or nerves can cause a slip, and the learner can usually fix it."],
     ["A pattern from the learner’s first language.","A pattern that comes from the first language is called transfer."],
     ["A feature that comes late in a learning order.","A feature that comes late in a learning order is part of a developmental pattern."]]),
   Q("e5u12-q02","e5u12-l1",1,"Who wrote “The significance of learners’ errors,” and in which year?",2,[
     ["Larry Selinker, 1972","Larry Selinker introduced a different idea, the term *interlanguage*, in 1972."],
     ["Noam Chomsky, 1957","Noam Chomsky’s 1957 work is a different one, *Syntactic Structures*."],
     ["S. Pit Corder, 1967","In this 1967 article, Corder separates mistakes from errors."],
     ["No one: the distinction has no author.","The distinction does have an author. It comes from an article published in 1967."]]),
   Q("e5u12-q03","e5u12-l1",1,"What is an interlanguage?",0,[
     ["A learner’s own developing system, with rules that change over time.","An interlanguage is a real system with its own rules, and the rules change as the learner learns more."],
     ["A mixed language that two groups use for trade, with a very small grammar.","A mixed language that groups use for trade is called a pidgin."],
     ["A list of all the errors a learner has made.","A learner’s errors give you evidence of the interlanguage, but they aren’t the system itself."],
     ["The first language that a learner grew up with.","An interlanguage lies between the learner’s first language and the new one."]]),
   Q("e5u12-q04","e5u12-l1",2,"Mei writes *three childs*. What is the best guess about the cause?",1,[
     ["Transfer from a first language.","Transfer is possible, but *childs* fits another cause better. Mei puts the regular *-s* on an irregular noun."],
     ["Overgeneralization of the regular plural rule.","Mei knows the plural rule, but she uses it too widely. *Child* has an irregular plural."],
     ["A slip from tiredness.","A slip would be a one-time form that Mei fixes at once."],
     ["The learner has never seen the plural *children*.","Mei may never have seen *children*, but another guess fits *childs* better. Look at the ending she used."]]),
   Q("e5u12-q05","e5u12-l1",2,"A learner whose first language has no articles often writes *She is teacher.* and *He is doctor.* What is the most likely cause?",3,[
     ["Overgeneralization of a rule about *be*.","The learner isn’t applying any rule too widely in these sentences."],
     ["A slip from speed.","The learner often leaves the article out, so this looks like a pattern and not a slip."],
     ["A developmental sequence that has nothing to do with the first language.","A developmental sequence may play a part, but the pattern also fits the first language well."],
     ["Possible transfer from the first language.","The first language has no articles, so transfer is a good first guess. You can test it on other sentences."]]),
   Q("e5u12-q06","e5u12-l1",2,"A learner says *I went to the the station* and fixes it at once. What is the best response?",0,[
     ["Say nothing, or nod. It was a slip and the learner fixed it.","The learner has already fixed the slip, so extra teaching wouldn’t add anything."],
     ["Explain all the rules for articles in detail.","The learner already knows the article, so a long explanation wouldn’t help."],
     ["Write the sentence on the board as an error.","The learner made a slip and fixed it. Writing it on the board as an error would be unkind, and nobody needs it."],
     ["Tell the learner to speak more slowly in all situations.","Speaking more slowly in all situations is very general advice, and this was only one small slip."]]),
   Q("e5u12-q07","e5u12-l1",3,"A learner leaves out third-person *-s* in conversation but uses it correctly in a grammar test. Which statement fits best?",2,[
     ["The learner does not really know the rule yet.","The learner uses *-s* correctly in the test, so they do know the rule."],
     ["The learner is careless and should try harder in conversation.","Leaving out *-s* in conversation is a well-known pattern, and trying harder isn’t enough to remove it."],
     ["The learner knows the rule, but the form is not automatic yet.","The test shows that the learner knows the rule, but the form isn’t automatic yet in conversation. Patience and short reminders help."],
     ["The learner is overgeneralizing a rule to an exception.","Overgeneralizing means using a rule too widely. This learner leaves a form out."]]),
   Q("e5u12-q08","e5u12-l1",3,"Why is one wrong sentence not enough to name the cause of an error?",1,[
     ["Because all errors have the same cause anyway.","Errors have different causes, and one sentence is usually not enough to tell them apart."],
     ["Because one sentence can have several causes; look for a pattern.","Several causes can lead to the same wrong sentence. Look at other sentences, and ask the learner to fix this one."],
     ["Because one sentence cannot contain a real error.","One sentence can contain a real error, but a single example can’t tell you the cause."],
     ["Because only a trained teacher can decide the cause of an error.","You don’t have to be a trained teacher. You can make a working guess and then test it."]]),
   Q("e5u12-q09","e5u12-l1",2,"Which feedback is both kind and useful?",1,[
     ["A list of ten corrections in red, so nothing is missed.","Ten corrections at once are hard to use, and they can discourage the learner."],
     ["Praise what works, explain one pattern, then ask for a new sentence.","The learner hears what works and has only one pattern to think about, so the feedback is easier to use."],
     ["“You make the same mistake again and again.”","This comment blames the learner and doesn’t help."],
     ["No feedback at all, so that the learner stays confident.","Learners need some information about their English to improve."]]),
   /* ---- Lesson 2: short explanations ---- */
   Q("e5u12-q10","e5u12-l2",1,"What are the three parts of the short explanation in this lesson?",2,[
     ["A definition, a history and a list.","A short explanation needs three other parts. A definition, a history and a list aren’t in the pattern."],
     ["A grammar term, an example and a quiz.","An example is one of the parts, but a grammar term and a quiz aren’t."],
     ["A rule of thumb, an example and a contrast.","Start with a rule of thumb, add an example, and finish with a contrast."],
     ["A story, a joke and a question.","A story, a joke and a question don’t explain the pattern to the learner."]]),
   Q("e5u12-q11","e5u12-l2",1,"What is a rule of thumb?",0,[
     ["A short statement that is true in most cases and says so.","A rule of thumb is useful, and it’s open about its limits."],
     ["A rule that is true in every case, with no exceptions at all.","A rule with no exceptions at all would be a law. Rules of thumb allow exceptions."],
     ["A rule that a dictionary publishes.","You may find help in a dictionary, but a rule of thumb is about how general the statement is."],
     ["A false rule that teachers use.","False rules are a different problem. A rule of thumb is true often enough to help the learner."]]),
   Q("e5u12-q12","e5u12-l2",2,"A learner asks: “*Some* is for positive sentences, but a waiter asked me *Would you like some coffee?* Why?” Which reply is best?",1,[
     ["“The waiter made a mistake. It should be *any coffee*.”","The waiter didn’t make a mistake. *Would you like some coffee?* is normal English."],
     ["“*Some* is also normal in offers and requests, such as this one.”","The learner had a false rule, and this reply gives a better one. *Would you like some coffee?* is an offer, so *some* is normal."],
     ["“It is just usage, so learn the phrase by heart.”","*Some* follows a pattern in questions like this one, so “just usage” is an incomplete answer."],
     ["“Always use *some* in questions, and *any* in all positive statements.”","This reply gives the learner another false rule. For example, *any* is normal in negatives."]]),
   Q("e5u12-q13","e5u12-l2",2,"Why does “Use *the* when something is important” fail?",3,[
     ["Because important things never take an article in English.","Important things can take any article."],
     ["Because *the* is used only before names and titles.","People use *the* in many other places, not only before names and titles."],
     ["Because *the* is used only in formal writing.","People use *the* in all registers, both formal and informal."],
     ["Because the test is whether the listener can identify the noun.","Ask whether the listener knows which one you mean. A jacket can be important, and you still say *a jacket* if the listener can’t identify it."]]),
   Q("e5u12-q14","e5u12-l2",2,"A learner asks why we say *make a mistake* and not *do a mistake*. What is the most honest answer?",0,[
     ["“I don’t know a rule for it. Learn the chunk *make a mistake*.”","This answer admits that you don’t know a rule and still gives the learner a chunk to use. A dictionary shows the pattern."],
     ["“*Make* is for things you create, and a mistake is created.”","This reason is made up. You say *make the bed*, but you don’t create anything, and you say *do a drawing*, although you do create something."],
     ["“You should not ask why. Just accept it.”","The learner asked a good question, and it deserves an answer."],
     ["“It is because of Latin, where *make* meant *err*.”","This history is false. It only sounds like an explanation."]]),
   Q("e5u12-q15","e5u12-l2",3,"A tutor answers the question “Why *a university*?” with a long lecture about vowel and consonant sounds in English. What is the best advice?",2,[
     ["Keep going: more detail is always better for curious learners.","Too much detail overloads the learner, even a curious one."],
     ["Say that it is usage, so the learner stops asking.","There is a reason for *a university*, so it isn’t honest to say that it’s only usage."],
     ["Keep it short: “*University* starts with /j/, so *a*.”","The learner needs only one short reason here. A rule of thumb, an example and a contrast are enough."],
     ["Give the learner a textbook chapter to read at home.","If you send the learner to a textbook, you avoid the question."]]),
   Q("e5u12-q16","e5u12-l2",1,"Which word helps to make a rule of thumb honest?",1,[
     ["*always*","*Always* says that there are no exceptions, and that’s rarely true."],
     ["*usually*","*Usually* tells the learner that the rule is a tendency and can have exceptions."],
     ["*never*","*Never* has the same problem as *always*, because it leaves no room for exceptions."],
     ["*obviously*","*Obviously* says nothing about exceptions, and it can sound dismissive."]]),
   Q("e5u12-q17","e5u12-l2",3,"A learner who does not know grammar terms asks when to use *a* and *an*. Which explanation fits best?",1,[
     ["“*A* is the indefinite article for singular count nouns with an initial consonant phoneme.”","The learner doesn’t know grammar terms, and this explanation is full of them."],
     ["“Say the next word. If it starts with a vowel sound, use *an*: *an apple, a university*.”","This explanation is short and uses plain words. The learner only has to say the next word and listen to its first sound."],
     ["“Use *an* before the letters a, e, i, o and u.”","This is the false rule about letters. *University* begins with the letter u, but it takes *a*."],
     ["“It depends on the noun phrase.”","“It depends on the noun phrase” doesn’t help the learner choose between *a* and *an*."]]),
   Q("e5u12-q18","e5u12-l2",2,"You do not know a learner’s first language. What is a good way to use it in your explanation?",3,[
     ["Guess and say how it differs from English.","If you guess wrong, you could confuse the learner, and it may be unkind."],
     ["Do not mention it, ever.","You don’t have to avoid the topic. Asking about the first language can help, and it’s kind."],
     ["Tell the learner that the first language causes the problem.","This reply blames the first language, and it may be false."],
     ["Ask the learner how the same idea is said in their language.","It’s kind to ask, and the answer gives you evidence for your diagnosis."]]),
   /* ---- Lesson 3: concept checking ---- */
   Q("e5u12-q19","e5u12-l3",1,"What is a concept-checking question?",1,[
     ["A question that tests whether the learner knows grammar terms.","A concept-checking question checks the meaning, so it doesn’t need grammar terms."],
     ["A short question about meaning, with a short answer that shows understanding.","The question is about meaning, and the short answer shows you whether the learner understood."],
     ["A question that asks the learner to explain the rule.","Explaining a rule is hard, and it tests a different skill from understanding."],
     ["A question about how the learner feels about the lesson.","A concept-checking question is about the meaning of the language, not about feelings."]]),
   Q("e5u12-q20","e5u12-l3",1,"Which is NOT a property of a good concept-checking question (CCQ)?",3,[
     ["It is short and easy to answer.","Good CCQs are short and easy to answer, so this is one of their properties."],
     ["The answer is yes, no or a few words.","Learners can answer a good CCQ with yes, no or a few words, so this is one of its properties."],
     ["It asks about the situation, not the form.","Good CCQs do ask about the situation, so this is one of their properties."],
     ["It uses grammar terms such as *present perfect*.","A good CCQ asks about the meaning and avoids grammar terms like this one."]]),
   Q("e5u12-q21","e5u12-l3",2,"Which concept-checking question (CCQ) checks the meaning of *I’ve been to Nara*? (The speaker means that the experience is part of life up to now.)",0,[
     ["“Am I in Nara now?”","The answer is no. It shows that the sentence is about an experience, not about where the speaker is now."],
     ["“Is *been* the past participle?”","The past participle is a matter of form, so this question doesn’t check the meaning."],
     ["“Do you understand *been to*?”","The learner may say *yes* just to be polite, so the answer tells you nothing."],
     ["“What is the difference between *been to* and *gone to*?”","Explaining the difference between two phrases is too hard for a quick check."]]),
   Q("e5u12-q22","e5u12-l3",2,"Which of these is the weakest concept-checking question (CCQ) for *You should see a doctor*?",2,[
     ["“Is it a rule?”","“Is it a rule?” is a good CCQ. It checks how strong *should* is."],
     ["“Is it a good idea?”","“Is it a good idea?” is a good CCQ, because it checks the meaning of *should*."],
     ["“Is *should* a modal verb?”","“Is *should* a modal verb?” asks about a grammar label, so a learner could answer it without understanding the sentence."],
     ["“Will I be in trouble if I don’t go?”","This is a good CCQ, because it asks about the consequence of not going."]]),
   Q("e5u12-q23","e5u12-l3",2,"What does a simple timeline show?",1,[
     ["The spelling of each verb form in a tense.","A timeline shows time. You can’t see the spelling of a verb on it."],
     ["The time of a situation and whether it reaches the present.","A timeline has a mark for *now*, so you can see when a situation happens and whether it reaches the present."],
     ["The sound of a word, from its first syllable.","You can’t see the sound of a word on a timeline."],
     ["Which verbs are regular and which are irregular.","A timeline doesn’t tell you whether a verb is regular or irregular."]]),
   Q("e5u12-q24","e5u12-l3",3,"Why can a timeline mislead for *My train leaves at six*?",2,[
     ["Because the sentence is not about time at all.","The sentence is about time, because it tells you when the train leaves. The problem is the form."],
     ["Because trains and schedules have no tense in English sentences.","Sentences about trains do have a tense, so the problem is somewhere else."],
     ["Because it shows time, not form: present form, future time.","A timeline would put the train in the future, but it can’t explain why *leaves* is a present form."],
     ["Because timelines only work for the past tense.","You can draw a timeline for any time, not only for the past."]]),
   Q("e5u12-q25","e5u12-l3",3,"A learner answers “Yes” to “Do I live in Nara now?” after you explained *I used to live in Nara*. What is the best next step?",3,[
     ["Repeat the same explanation again, but more slowly and clearly this time.","The explanation didn’t work the first time, so repeating it probably won’t help."],
     ["Say that the learner is not paying attention.","This reply blames the learner and doesn’t explain anything."],
     ["Move on to the next topic and come back later.","The wrong answer shows that the learner hasn’t understood yet, so don’t leave the topic now."],
     ["Give a contrast, such as *…but now I live in Sendai*, and ask again.","The learner needs a new example with a contrast: *I used to live in Nara, but now I live in Sendai.* Then ask again."]]),
   Q("e5u12-q26","e5u12-l3",2,"Why ask two or three concept-checking questions (CCQs) and not one?",1,[
     ["Because the learner needs more practice saying yes and no in English.","You ask CCQs to check understanding, not to practice *yes* and *no*."],
     ["Because one answer can be right by luck; a pattern is more reliable.","A learner can get one answer right by luck. A pattern of right answers is more reliable."],
     ["Because asking only one question is impolite.","One question is perfectly polite, so this isn’t the reason."],
     ["Because the rule says that you must ask three.","No rule says that you must ask three. The reason has to do with how reliable the answers are."]]),
   Q("e5u12-q27","e5u12-l3",1,"What does the timeline for *I’ve lived in Nara since 2020* show?",0,[
     ["A period that starts in 2020 and reaches now.","*Since 2020* gives the start of the period, and *I’ve lived* tells you that it reaches now."],
     ["A single point in 2020.","A single point in 2020 would match *I moved to Nara in 2020*."],
     ["A period that started earlier and ended in 2020.","A period that ended in 2020 would match *I lived in Nara until 2020*."],
     ["A future plan.","*I’ve lived in Nara since 2020* isn’t about the future."]]),
   /* ---- Lesson 4: why? ---- */
   Q("e5u12-q28","e5u12-l4",1,"Which is correct?",1,[
     ["*a hour*","The *h* in *hour* is silent, so it takes *an*."],
     ["*an hour*","The *h* in *hour* is silent, so the first sound is a vowel."],
     ["*an university*","*University* starts with /j/, a consonant sound, so it takes *a*."],
     ["*a honest answer*","The *h* in *honest* is silent, so it takes *an*."]]),
   Q("e5u12-q29","e5u12-l4",2,"Which phrase is correct?",2,[
     ["*an European city*","*European* starts with /j/, a consonant sound, so it takes *a*."],
     ["*an one-time offer*","*One* starts with /w/, a consonant sound, so it takes *a*."],
     ["*a European city*","*European* starts with /j/, a consonant sound, so *a* is right."],
     ["*a MBA program*","The name of the letter *M* starts with a vowel sound, so you say *an MBA*."]]),
   Q("e5u12-q30","e5u12-l4",1,"Why does *knight* begin with *k*? Which kind of answer is it?",3,[
     ["A usage answer: learn the chunk.","*Knight* is a question of spelling, and we know how the spelling came about."],
     ["A variety answer: US and UK differ.","American and British English both spell *knight* with a *k*."],
     ["A reason answer: a sound rule about *k* before *n* explains it today.","No sound rule in today’s English explains the *k*."],
     ["A history answer: the *k* was once said, and the spelling stayed.","People once said the *k* in *knight*. The sound disappeared, but the spelling stayed."]]),
   Q("e5u12-q31","e5u12-l4",2,"What does the word *marked* mean in *a marked use of a stative verb*?",1,[
     ["Marked wrong by a teacher.","*Marked* is a technical word here. It has nothing to do with a teacher’s corrections."],
     ["A less usual choice that carries extra meaning.","In *I’m loving it*, the progressive is less usual, and it adds the idea of a new or developing feeling."],
     ["A use that only appears in formal writing, not speech.","People say *I’m loving it* in speech, so a marked use isn’t only for formal writing."],
     ["A use with a special spelling.","*Marked* is about meaning here. The spelling of the verb doesn’t change."]]),
   Q("e5u12-q32","e5u12-l4",2,"Which statement about *have got* is accurate?",0,[
     ["It is informal, and it is for possession and states, not actions.","*Have got* is informal, and you use it for things you have and for states, not for actions."],
     ["It is used only in American English, mostly in speech and in songs.","*Have got* is common in British English, and Americans use it too."],
     ["It is a mistake in all varieties, so avoid it.","*Have got* is normal English, so you don’t need to avoid it."],
     ["It is more formal than *have*, so use it in essays.","*Have got* is more informal than *have*, so it isn’t a good choice for essays."]]),
   Q("e5u12-q33","e5u12-l4",3,"A learner asks why we say *at night*. A tutor replies: “Because night is dark, and *at* is for points.” What is wrong with this answer?",1,[
     ["Nothing. It is a good reason that learners can use.","The reason sounds good, but it doesn’t help you predict other phrases, such as *in the dark*."],
     ["It invents a reason for a usage pattern, and it predicts nothing.","The tutor made up a reason. It’s better to tell the learner that *at night* is a fixed phrase."],
     ["It is too short to help a learner remember.","Short answers are good. The problem is that the reason is invented."],
     ["It uses grammar terms such as *points* that the learner does not know.","The answer uses few grammar terms. The problem is that the reason is invented."]]),
   Q("e5u12-q34","e5u12-l4",2,"Which resource lets you read real examples of a phrase in different kinds of text?",2,[
     ["A thesaurus of similar words","A thesaurus lists words with similar meanings. You can’t read a phrase in real texts there."],
     ["A spell checker in a word processor","A spell checker only looks at the spelling of words."],
     ["A collection of real English, such as COCA","You can search for the phrase in COCA and read the lines where people really used it."],
     ["A pronunciation guide with audio","A pronunciation guide lets you hear a word, but it doesn’t show how people use it in texts."]]),
   Q("e5u12-q35","e5u12-l4",3,"A learner asks whether *an historic* is right. You are not sure. What is the best reply?",3,[
     ["“Yes. *An historic* is the only correct form in modern English.”","You aren’t sure, so it isn’t honest to sound so certain. The claim isn’t true, either."],
     ["“No. *An* is never used before a word that starts with *h*.”","You aren’t sure, so this firm answer isn’t honest, either. *An hour* shows that the rule is wrong."],
     ["“It depends on your teacher, so ask them.”","If you send the learner to their teacher, you avoid the question."],
     ["“I’m not sure. I think *a historic* is more common now, but let me check.”","You say openly that you aren’t sure. The learner also sees how to check a dictionary and real examples."]]),
   Q("e5u12-q36","e5u12-l4",1,"Where do *a* and *an* come from?",2,[
     ["From the word *and*, said quickly.","*A* and *an* look a little like *and*, but they aren’t related to it."],
     ["From the word *the*, used for new things.","*A* and *an* aren’t related to *the*."],
     ["From the Old English word that became *one*.","*A* and *an* come from the Old English word that became *one*. The *n* stayed before vowel sounds."],
     ["From French, after the Norman Conquest.","*A* and *an* don’t come from French. They come from Old English."]]),
   /* ---- Lesson 5: putting it together ---- */
   Q("e5u12-q37","e5u12-l5",1,"A tutor explains a learner’s error step by step. The tutor has just diagnosed the likely cause. Which step comes next?",1,[
     ["Listening to what the learner meant","You listen to the learner first, before you diagnose the cause."],
     ["Choosing the kind of answer","Once you know the cause, you choose the kind of answer: reason, history, usage or variety."],
     ["Following up on what you did not know","Following up is the last step, after you explain and check."],
     ["Checking with concept-checking questions","You check with concept-checking questions after you explain."]]),
   Q("e5u12-q38","e5u12-l5",2,"Which unit’s main idea is “time is not tense”?",2,[
     ["Unit 2, the sounds of English","Unit 2 is about sounds, so it doesn’t deal with time and tense."],
     ["Unit 5, vocabulary in use","Unit 5 is about words and how to use them."],
     ["Unit 7, tense and aspect","Unit 7 explains that time and tense are two different things."],
     ["Unit 10, joining ideas","Unit 10 is about linking ideas."]]),
   Q("e5u12-q39","e5u12-l5",3,"Aya says: “Why do I say *a university* but my teacher says *an umbrella*? I thought both started with a vowel.” Which reply explains this well?",1,[
     ["“Memorize the list of exceptions to the vowel-letter rule, and you will always be fine.”","Aya would have to memorize a list, and she still wouldn’t know the pattern."],
     ["“The first sound decides: *university* starts with /j/, *umbrella* with a vowel.”","Aya gets a rule of thumb, examples and a contrast in one short reply. You could also tell her to say the word and listen."],
     ["“It is just usage, so there is no reason to learn.”","There is a reason for *a university* and *an umbrella*, so this reply isn’t honest."],
     ["“Your teacher is wrong; both words take *a*.”","Aya’s teacher is right about *an umbrella*, and the reply is unkind."]]),
   Q("e5u12-q40","e5u12-l5",2,"*Center* and *centre* are an example of which kind of why-answer?",2,[
     ["A usage answer with no pattern","American and British spelling differ in a clear pattern here."],
     ["A sound rule","*Center* and *centre* sound the same, so a sound rule can’t explain the difference."],
     ["A variety answer: US and UK spelling sets differ","*Center* is the American spelling and *centre* is the British one. Choose one set for each text."],
     ["An answer about learners’ errors in spelling words","Neither spelling is an error. Each one is correct in its own variety."]]),
   Q("e5u12-q41","e5u12-l5",3,"A new tutor asks: “I want to give my learners a list of all the English article rules.” Which advice is best?",0,[
     ["Answer questions as they come: rule, example, contrast, then check.","The learners get a short explanation when they need it, and you check that they understood."],
     ["Give the full list on the first day, so that nothing is ever missing.","A long list overloads the learners and hides the most useful rules."],
     ["Do not explain articles at all, because they are only usage.","Many article choices follow patterns, and you can explain them."],
     ["Explain articles only with grammar terms, which are exact.","Grammar terms alone don’t help a learner choose the right article."]]),
   Q("e5u12-q42","e5u12-l5",2,"What is a benefit of saying “I’m not sure, let me check”?",3,[
     ["It makes the learner doubt you.","Learners trust you more when you’re honest and check."],
     ["It lets you avoid the question.","You aren’t avoiding the question, because you come back with an answer."],
     ["It means you do not need to learn more about the topic later.","You learn something yourself when you check."],
     ["It models using evidence, and it keeps your answer true.","The learner sees how to look for evidence, and you don’t say anything that might be wrong."]]),
   Q("e5u12-q43","e5u12-l5",3,"Sione, a learner, often says: “I live in Nara since 2020.” Which reply is best?",1,[
     ["Say it is a slip, so ignore it and keep talking.","Sione says this often, so it’s more likely to be a pattern than a slip."],
     ["Guess the cause, give a rule of thumb (*I’ve lived…*), and check meaning.","Many languages use a present form here, so transfer is possible. A question such as *Do I still live there?* checks that Sione understands the meaning."],
     ["List every English verb form, with an example sentence for each one of them.","A list of every verb form is too long an answer to one question."],
     ["Tell him it is wrong, and move on to the next point.","Sione hears that the sentence is wrong, but he doesn’t get any help with it."]]),
   Q("e5u12-q44","e5u12-l5",2,"A learner asks why her Indian English teacher says *I am having two brothers*. Which reply is best?",0,[
     ["“It is normal in Indian English; US and UK English say *I have*.”","This reply names the variety and explains the difference. In standard US and UK English, *have* for possession does not take *-ing*."],
     ["“Your teacher is wrong. *Have* can never take *-ing* in English.”","*Have* does take *-ing* for actions, as in *I’m having lunch*. The teacher’s sentence is also normal in Indian English."],
     ["“It is a marked use that adds a new or developing feeling.”","A new or developing feeling fits *I’m loving it*. *I am having two brothers* is the usual form in a variety of English."],
     ["“It is a slip, so the teacher will fix it next time.”","The teacher uses a regular pattern of a variety, so this isn’t a slip."]]),
   Q("e5u12-q45","e5u12-l5",1,"Which attitude to learners’ errors is best?",2,[
     ["Errors show carelessness, so the learner should slow down.","Many errors have nothing to do with carelessness. They show a rule that the learner has found."],
     ["Errors should be corrected at once, all of them together.","If you correct every error at once, you overload the learner."],
     ["Errors are evidence of learning, and the cause decides the help.","Errors show you what a learner is working out. When you know the cause, you know what help to give."],
     ["Errors do not matter as long as people understand you.","Some errors change the meaning, so they do matter."]])
  ],
  codex:[
   {id:"error-analysis-interlanguage", title:"Learner errors, error analysis and interlanguage", aka:["error analysis","mistakes and errors","L1 transfer"], tags:["learning","explaining"],
    summary:"Learner errors are evidence of a developing system (an interlanguage), and their cause (transfer, overgeneralization, developmental sequence or a slip) decides what help works.",
    levels:{
     starter:[
      "When a learner writes *two book* or *I goed*, the error shows what the learner knows now. A good explainer asks what caused the error before correcting it.",
      "A **slip** (Corder’s *mistake*) is a performance error that the learner can usually fix. An **error** comes from the learner’s present knowledge and comes back again and again.",
      "Four causes are common: **first-language transfer** (a pattern from another language), **overgeneralization** (a regular rule used on an exception, such as *goed*), a **developmental sequence** (features learned in a common order, such as third-person *-s* late) and **slips**.",
      "A learner’s system is called an **interlanguage**. It has rules, and the rules change as the learner learns.",
      {key:"Find the cause first. Then explain for that cause, kindly, one pattern at a time."}
     ],
     builder:[
      "Error analysis grew in the 1960s. In 1967 S. Pit Corder published “The significance of learners’ errors,” arguing that errors give evidence of the learner’s strategies and knowledge. He separated mistakes (performance, fixable) from errors (systematic, from the learner’s present knowledge). Many writers now use *slip* for the first kind.",
      "In 1972 Larry Selinker named the learner’s own system *interlanguage*. It is not a bad copy of English, but a system with its own rules that moves toward English.",
      {table:[["Cause","Example","Helpful response"],["Transfer","*I bought book.* (no articles in the first language)","Show the English pattern and the difference"],["Overgeneralization","*She buyed a ticket.*","Praise the rule, teach the exceptions"],["Developmental","Missing third-person *-s* in speech","Short reminders, patience"],["Slip","*the the station*, fixed at once","Do nothing"]]},
      "Use a routine: understand the meaning, ask the learner to fix it, look for a pattern, compare with the first language and with regular rules, choose a guess and explain, then watch what happens."
     ],
     pro:[
      "Error analysis was a response to **contrastive analysis**, which predicted errors from the differences between the first and second languages (for example in Lado’s 1957 *Linguistics Across Cultures*). Studies found that many predicted errors do not occur and many errors that do occur were not predicted. Corder’s article moved attention to what the learner is doing, and away from a list of differences between two languages.",
      "Limits of error analysis are well known. It looks only at errors and so misses the correct forms that a learner uses. It cannot see **avoidance**, where learners avoid a structure they find hard and so produce no error. Error categories overlap, and one sentence can have several causes. The mistake–error line is a useful idealization, and in real data it is fuzzy: a learner may self-correct on one day and not on another.",
      "Developmental sequences come from studies that followed which features learners produce correctly over time. In the 1970s the morpheme-order studies measured how accurately learners supplied English grammatical morphemes. Dulay and Burt (1973, 1974) studied children, and Bailey, Madden and Krashen (1974) studied adults. They reported similar orders across learners with different first languages: progressive *-ing* and plural *-s* came early, and third-person *-s* and possessive *’s* came late. Later work questioned the methods and found that the first language does affect some morphemes, such as articles. Treat sequences as tendencies. Selinker also used the term **fossilization** for a learner’s system that stops changing before it reaches the target, and the idea is debated.",
      "For an explainer, the practical point is modest. Causes are hypotheses. Use a few sentences and the learner’s own corrections as evidence, ask about the first language when you do not know it, and revise the guess when the next sentences disagree."
     ]},
    related:["short-explanations-english","concept-checking-questions","articles-japanese-speakers"], read:[{book:"eling", where:"The Adult Language Learning chapter, section “Cognitive processes in language learning”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"},{t:"Cambridge Dictionary", url:"https://dictionary.cambridge.org/"}], checked:"2026-11"},
   {id:"short-explanations-english", title:"Short explanations that work", aka:["rule of thumb","explaining grammar","false rules"], tags:["explaining","grammar"],
    summary:"A good short explanation has a rule of thumb, an example and a contrast, avoids false rules, and says honestly when the answer is usage.",
    levels:{
     starter:[
      "A short explanation is about three sentences: a **rule of thumb** (true in most cases, with *usually*), an **example**, and a **contrast** that shows the nearest alternative.",
      "Example: *Use for with a length of time and since with a starting point. I’ve lived here for two years. I’ve lived here since 2024.*",
      "Some classroom rules are false: “use *the* for important things,” “use *an* before vowel letters,” “never start with *and*.” Replace them with true ones: *the* when the listener can tell which one, *a* or *an* by sound, and start with *and* when it helps the flow.",
      "Some questions have no neat rule. *In the morning* but *at night* is usage. Say so, give the chunk and say how to check.",
      {key:"Keep it short, true enough to help, and honest about its limits."}
     ],
     builder:[
      "Start from the learner’s own sentence, and use words that are simpler than the topic. Add a grammar term only if the learner will meet it in a book.",
      "A good **usage** answer has four parts: look for a pattern; say plainly if there is none; give the chunk and an example; say how to check, with a learner dictionary or real examples.",
      "A comparison with the learner’s first language helps only if you know it well. Otherwise, ask how the learner says the idea. Never say that the first language is the problem.",
      {table:[["Too long","Works"],["*Article choice depends on definiteness.*","*Use the when we both know which one.*"],["*That is irregular.*","*Go has a special past form: went. Learn them as a pair.*"]]}
     ],
     pro:[
      "A rule of thumb is a **heuristic**: it is chosen for usefulness, not for completeness. A good heuristic fails in predictable places, and a good explainer names one of them. This keeps trust and prepares the learner for exceptions.",
      "False rules persist because they are short and they cover many easy cases. Real examples often show that a rule that sounds right fails in speech: *some* in questions, *much* in positive sentences, *an* before *historic*. Check real examples before you say “always” or “never.”",
      "Not every *why* has the same status. Some answers are principled (sound and grammar), some are historical (spelling and irregular plurals), some are conventional (collocation and fixed prepositions) and some reflect differences between varieties. Name the kind. The same learner’s question may mix two kinds.",
      "A short explanation is not a simplified lie. It is a true statement about a part of the pattern, and it is meant to be followed by more if the learner asks."
     ]},
    related:["error-analysis-interlanguage","concept-checking-questions","descriptive-prescriptive"], read:[{book:"eling", where:"The Adult Language Learning chapter, section “Gaining proficiency”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"},{t:"Cambridge Dictionary", url:"https://dictionary.cambridge.org/"},{t:"Corpus of Contemporary American English", url:"https://www.english-corpora.org/coca/"}], checked:"2026-11"},
   {id:"concept-checking-questions", title:"Concept-checking questions and timelines", aka:["CCQs","checking understanding","timelines"], tags:["explaining"],
    summary:"A concept-checking question is a short question about meaning with a short answer. A timeline shows when a situation happens and whether it reaches now.",
    levels:{
     starter:[
      "When you explain something, “Do you understand?” gets a polite yes. A **concept-checking question** (CCQ) asks about the meaning instead.",
      "After *I used to play the piano*: *Do I play the piano now?* (No.) *Did I play in the past?* (Yes.) The answers show that the learner understands that the habit has ended.",
      "A good CCQ is short, asks about the situation, has a short answer and does not use grammar terms or repeat the sentence.",
      "A timeline is a line of time with a mark for *now*. It helps with sentences such as *I’ve lived here since 2020*, where the period reaches now.",
      {key:"Ask about the meaning, in short words, with short answers."}
     ],
     builder:[
      "Ask two or three CCQs. One yes or no question is right by luck half of the time. A wrong answer is useful: it shows what the learner thinks the form means. Then give a new example or a contrast and ask again.",
      "Avoid leading questions (*It is just advice, isn’t it?*), weak questions (*Do you understand?*), questions about form (*Is this the present perfect?*) and questions that are harder than the target.",
      "Use a timeline when the meaning is about time, not for every form. Tense is not time: *My train leaves at six* has a present form for a future time, and *If I were you* is about an unreal present, so a timeline cannot explain its past form. Instruction-checking questions are a different thing: they check that learners know what to do in an activity, not what a form means.",
      "Finish with production: ask the learner for a sentence about their own life."
     ],
     pro:[
      "CCQs come from teaching practice, and this course presents them as a practical tool and not as a research result. The idea fits a general principle: understanding a form means connecting it with a meaning, and a question about a situation tests that connection.",
      "A CCQ set can be written from a **meaning analysis** of the form: time, duration, completion, certainty, strength and attitude. For *had better*, the dimensions are warning, consequence and speaker’s authority; for the present perfect of experience, the dimensions are time period, reach to now and relevance.",
      "Timelines map the relation between the **time of the situation** and the **reference time**. They fit simple and perfect meanings well, and they fit progressive and modal meanings less well. When a timeline needs many exceptions, a CCQ is a better tool."
     ]},
    related:["teach-questions-for-all", "short-explanations-english","tense-and-time-english","perfect-present-perfect-english"], read:[{book:"eling", where:"The Adult Language Learning chapter, section “Adults are not children”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"},{t:"Cambridge Dictionary", url:"https://dictionary.cambridge.org/"}], checked:"2026-11"},
   {id:"why-questions-english", title:"Answering why: a/an, I’m loving it, have got", aka:["a or an","stative verbs with -ing","have got"], tags:["explaining","usage"],
    summary:"Three common why-questions have different answers: a/an follows sound, I’m loving it is a marked informal use, and have got differs by variety and register.",
    levels:{
     starter:[
      "Why-questions have four kinds of answers: a reason, history, usage, or a difference between varieties.",
      "**A or an.** Choose by the first sound of the next word, not the first letter. *A university* (starts with /j/), *an hour* (the *h* is silent).",
      "**I’m loving it.** Verbs of state such as *love* usually take the simple form (*I love it*). The progressive adds the idea of a new or developing feeling and sounds informal. It is not wrong, and it is rare in formal writing.",
      "**Do you have and Have you got.** Both are good English. *Do you have…?* is the usual American question and also works in Britain. *Have you got…?* is common in British English and sounds informal.",
      {key:"Name the kind of why, then give a short answer."}
     ],
     builder:[
      {table:[["Word","First sound","Article"],["*university*, *European*, *unit*","/j/","a"],["*hour*, *honest*","vowel","an"],["*MBA*, *FBI*","a letter name starting with a vowel sound","an"],["*one-time*","/w/","a"]]},
      "*A* and *an* come from the Old English word that became *one*. Some words vary: Americans often say *an herb* (silent *h*), while British speakers say *a herb*.",
      "Stative verbs are a tendency. A **marked** use is a less usual choice that carries extra meaning, which is why an advertising slogan can use *I’m lovin’ it*. Note *I’m having lunch* (an action) and *I’m having a car* (not used in standard US or UK English).",
      "*Have got* is used for possession and similar states, not for actions or habits (*I have lunch at noon every day*, not *I’ve got lunch at noon every day*). In formal writing, *have* is more usual.",
      "To check, use a learner dictionary for labels and examples, and a collection such as COCA to read real lines."
     ],
     pro:[
      "The article rule is phonological, not orthographic. Old English *ān* meant “one.” In Middle English the unstressed article lost its *n* before consonant sounds and kept it before vowel sounds, so the split into *a* and *an* is conditioned by sound. Some variation remains where stress and an initial /h/ interact (*a historic*, *an historic*) and in abbreviations that can be read two ways (*an SQL query* if you say the letters, *a SQL query* if you say “sequel”).",
      "The progressive with stative verbs is explained in several ways. One analysis treats the progressive as adding a **limited duration** or **changing** meaning that a state does not normally have. Under that analysis, *I’m loving it* is a reinterpretation of *love* as an event or a developing experience. How often such uses appear depends on the verb and the register, and they are most common in informal speech and writing.",
      "*Have got* is best seen as a variety and register difference. British usage favors it in spoken questions and negatives, and American usage favors *do*-support with *have*, while *I’ve got* statements are widespread in American speech. The two forms differ in some contexts: *have* is the normal form for actions and in the past (*Did you have…?*)."
     ]},
    related:["articles-english","aspect-progressive-stative-english","descriptive-prescriptive"], read:[{book:"eling", where:"The Language Variation and Change chapter, section “Language varies”"}],
    sources:[{t:"Merriam-Webster", url:"https://www.merriam-webster.com/"},{t:"Cambridge Dictionary", url:"https://dictionary.cambridge.org/"},{t:"Oxford Learner’s Dictionaries", url:"https://www.oxfordlearnersdictionaries.com/"},{t:"Corpus of Contemporary American English", url:"https://www.english-corpora.org/coca/"}], checked:"2026-11"},
   {id:"explainers-routine-english", title:"The explainer’s routine", aka:["explaining routine","answering learner questions"], tags:["explaining"],
    summary:"A six-step routine for any learner question: listen, diagnose, choose the kind of answer, explain briefly, check, and follow up.",
    levels:{
     starter:[
      "Good explaining is a short routine that you can repeat for any question. It has six steps.",
      "**Listen** to what the learner meant. **Diagnose** the cause: a slip, transfer, overgeneralization or a developmental sequence. **Choose the kind of answer**: a reason, history, usage or a difference between varieties.",
      "**Explain briefly** with a rule of thumb, an example and a contrast. **Check** with two or three concept-checking questions and a sentence from the learner. **Follow up**: write down what you did not know and look it up.",
      {key:"Listen, diagnose, choose, explain, check, follow up."}
     ],
     builder:[
      {table:[["Step","Question to ask","Unit 12 lesson"],["Listen","What did the learner mean?","Lesson 1"],["Diagnose","Slip or error? Which cause?","Lesson 1"],["Choose the kind of answer","Reason, history, usage or variety?","Lesson 4"],["Explain briefly","Rule of thumb, example, contrast?","Lesson 2"],["Check","Do the CCQ answers and the new sentence show understanding?","Lesson 3"],["Follow up","What do I need to look up?","Lesson 5"]]},
      "Example. A learner writes *I am interesting in programming* in several texts. **Listen:** he means that he likes programming. **Diagnose:** it is a pattern, not a slip, and learners with many first languages mix up these adjectives. **Choose:** there is a clear pattern. **Explain:** “An *-ed* adjective says how a person feels; an *-ing* adjective describes the cause. *I’m interested in programming. Programming is interesting.*” **Check:** “Who feels the interest?” (Me.) Then ask for a new sentence. **Follow up:** note that *bored* and *boring* work the same way."
     ],
     pro:[
      "The routine combines ideas from error analysis (a cause is a working guess), from teaching practice (short explanations and concept-checking questions) and from descriptive linguistics (some why-questions have reasons, some have history, some are usage and some reflect variety). It is a practical checklist, not a research model.",
      "The steps can loop. A wrong answer to a CCQ sends you back to a new example or a new diagnosis, and a gap in your own knowledge sends you to a dictionary or a search of real English before you answer."
     ]},
    related:["error-analysis-interlanguage","short-explanations-english","concept-checking-questions","why-questions-english"], read:[{book:"eling", where:"The Adult Language Learning chapter, section “Cognitive processes in language learning”"}],
    sources:[{t:"Essentials of Linguistics, 2nd ed. (eCampusOntario)", url:"https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/"},{t:"Cambridge Dictionary", url:"https://dictionary.cambridge.org/"}], checked:"2026-12"}
  ],
  terms:[
   {id:"hew-error-analysis", term:"Error analysis", def:"The study of learners’ errors to find out what rules the learner is using and what causes the errors. It grew in the 1960s.", codex:"error-analysis-interlanguage"},
   {id:"hew-slip", term:"Slip", def:"A mistake made in the moment (linguists call this *performance*) in a form that the speaker knows, caused by speed, tiredness or nerves. The speaker can usually fix it. Corder called this kind a *mistake*.", codex:"error-analysis-interlanguage"},
   {id:"hew-interlanguage", term:"Interlanguage", def:"A learner’s own developing system of the new language, with rules that change as the learner learns. Larry Selinker used the term in 1972.", codex:"error-analysis-interlanguage"},
   {id:"hew-l1-transfer", term:"First-language transfer", def:"The use of a pattern from the first language in the new language. It can help (positive transfer) or cause errors (negative transfer).", codex:"error-analysis-interlanguage"},
   {id:"hew-overgeneralization", term:"Overgeneralization", def:"Using a regular rule on a word that is an exception, such as *goed* or *childs*.", codex:"error-analysis-interlanguage"},
   {id:"hew-developmental-sequence", term:"Developmental sequence", def:"A common order in which many learners acquire features of a language. It is a tendency and not a fixed schedule.", codex:"error-analysis-interlanguage"},
   {id:"hew-rule-of-thumb", term:"Rule of thumb", def:"A short statement that is true in most cases and says so. It is chosen because it is useful.", codex:"short-explanations-english"},
   {id:"hew-usage", term:"Usage", def:"The way speakers use words and phrases in practice. In an explanation, “it’s usage” means that no rule predicts the choice.", codex:"short-explanations-english"},
   {id:"hew-ccq", term:"Concept-checking question (CCQ)", def:"A short question about the meaning of a form, with a short answer, that shows whether a learner has understood. Example: *Do I play the piano now?* after *I used to play the piano*.", codex:"concept-checking-questions"},
   {id:"hew-timeline", term:"Timeline", def:"A line that stands for time, with a mark for *now*. It shows when a situation happens and whether it reaches the present.", codex:"concept-checking-questions"},
   {id:"hew-marked-use", term:"Marked use", def:"A less usual choice that carries extra meaning. For example, *I’m loving it* uses the progressive with a stative verb to suggest a new or developing feeling.", codex:"why-questions-english"}
  ]
});
})();
