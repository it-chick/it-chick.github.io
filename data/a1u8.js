/* Articulation · Unit 8 · Planning what you say */
ICA.addUnit({
  id:"a1u8", track:"a1", n:8, title:"Planning what you say", icon:"🗺️",
  blurb:"How to plan a short talk for a group, from a blank page to a recording. You learn to state a purpose in one sentence, think about the audience, fit a topic to the time and choose two or three main points. Then you add a pattern, an opening, signposts and a closing, write sentences for the ear, and make notes you can speak from. The unit ends with a 3-minute talk you plan and record in the Speaking Lab.",
  goals:[
    "Say the purpose of a talk in one sentence, and turn it into a central idea you can say to listeners",
    "Find out who will listen and adjust words, examples and length to them",
    "Narrow a topic until it fits the time, and choose two or three main points with support",
    "Organize a talk with a pattern that fits its purpose: time order, topics, cause and effect, problem and solution, comparison or PREP",
    "Plan an opening, spoken signposts and a closing that listeners can follow and remember",
    "Write sentences for the ear, prepare speaking notes, and plan, record and review a 3-minute talk"
  ],
  read:[
    {book:"eps", where:"Chapter 4 “Developing Topics for Your Speech” and Chapter 6 “Organizing and Outlining Your Speech”", note:"An open public-speaking textbook. These two chapters cover most of the unit: purpose, central idea, main points, patterns, connectives and outlines."},
    {book:"commprac", where:"Chapter 13 “Public Speaking I”, sections 13.3 to 13.9", note:"A shorter, friendly overview: purpose and occasion, topic, structure, introduction, body and conclusion."}
  ],
  checkpoint:["a1u8-q04","a1u8-q11","a1u8-q16","a1u8-q22","a1u8-q27","a1u8-q28","a1u8-q34","a1u8-q40","a1u8-q46","a1u8-q52","a1u8-q58","a1u8-q63"],
  cpBank:[
   {id:"a1u8-cp01", lesson:"a1u8-l1", level:2, q:"Which purpose sentence is ready to plan from?", options:[
     {t:"“To talk about the garden.”", why:"The sentence doesn’t say who’s listening or what should change for them."},
     {t:"“After my talk, everyone will understand gardens and the budget and the schedule.”", why:"The speaker joins three topics with “and,” so this is too much for one talk."},
     {t:"“To inform the volunteers why they must come every week.”", why:"“Why they must” tries to persuade people, so it doesn’t match the verb “inform.”"},
     {t:"“After my talk, the new volunteers will know how to water the seedlings without drowning them.”", ok:true, why:"You know who’s listening, what they’ll be able to do, and that there’s only one topic."}]},
   {id:"a1u8-cp02", lesson:"a1u8-l2", level:2, q:"You will explain a new booking system to clinic receptionists who are worried it will slow them down. What should your opening do?", options:[
     {t:"List every feature of the system", why:"The receptionists are worried. Until you answer that, they won’t care about the features."},
     {t:"Answer the worry first: show how long one booking takes", ok:true, why:"You know what these listeners are worried about, so answer that first. This is what psychographic analysis is good for."},
     {t:"Tell a joke about computers", why:"The receptionists may think that you don’t take their worry seriously."},
     {t:"Say that the decision is final", why:"If people hear that they have no say, they often resist more."}]},
   {id:"a1u8-cp03", lesson:"a1u8-l3", level:2, q:"Sakura has 3 minutes to speak at a gardening club. Which topic fits the time best?", options:[
     {t:"Three ways to keep balcony tomatoes alive in a hot summer", ok:true, why:"The topic is narrow and useful, and there’s enough time for two or three points."},
     {t:"The history of gardening", why:"The history of gardening is far too broad for three minutes."},
     {t:"Everything about soil, water, light and pests, for every kind of plant", why:"Soil, water, light and pests are four big topics, and three minutes isn’t enough for them."},
     {t:"Gardening", why:"“Gardening” is only a broad topic, so listeners can’t tell what they’ll learn."}]},
   {id:"a1u8-cp04", lesson:"a1u8-l4", level:2, q:"Which set of main points is separate, balanced and parallel?", options:[
     {t:"“Walking.” “You should sleep more.” “Stress.”", why:"One point is a full sentence, and the other two are only labels, so they aren’t parallel."},
     {t:"“Walk more.” “Walking is good.” “Go for walks.”", why:"All three points say the same thing in different words."},
     {t:"“Walk more.” “Sleep more.” “Worry less.”", ok:true, why:"The three points are different, they have the same form, and they’re about equally important."},
     {t:"“Walk more.” “Sleep more.” “My shoes are blue.”", why:"The third point is tiny, and it has nothing to do with the topic."}]},
   {id:"a1u8-cp05", lesson:"a1u8-l5", level:2, q:"A manager asks in a meeting, “Should we keep working from home on Fridays?” Which answer follows PREP?", options:[
     {t:"“There are lots of things to think about, and everyone is different, and it depends on the week…”", why:"The answer doesn’t start with a point, and there’s no example."},
     {t:"“Last Friday I finished the whole report.”", why:"The manager gets an example but no clear answer to the question."},
     {t:"“Yes.”", why:"The manager gets the point, but no reason and no example."},
     {t:"“Yes. Fridays at home are our quietest working time. Last Friday I finished the whole report. So let’s keep them.”", ok:true, why:"The speaker gives the point, a reason and an example, and then says the point again."}]},
   {id:"a1u8-cp06", lesson:"a1u8-l6", level:2, q:"Which opening fits a talk to new employees about the staff gym?", options:[
     {t:"“Hello, my name is Marco, and my talk is about the gym.”", why:"Many talks start this way, and it doesn’t give people a reason to listen."},
     {t:"“There’s a free gym two floors below your desk, and most people here have never seen it.”", ok:true, why:"The fact is surprising, it’s about their own workplace, and it leads straight into the topic."},
     {t:"“Sorry, I didn’t have much time to prepare this, so it may be a bit short.”", why:"After an apology like this, people expect less from the talk."},
     {t:"“The dictionary defines a gym as a place for physical exercise.”", why:"Everyone already knows what a gym is, so nobody learns anything new."}]},
   {id:"a1u8-cp07", lesson:"a1u8-l7", level:2, q:"Which sentence is a transition between two main points?", options:[
     {t:"“I’ll cover how to sign up, what it costs, and when it starts.”", why:"The speaker lists what’s coming in the talk, so this is a preview."},
     {t:"“The course costs forty dollars per person, including all the materials and a certificate.”", why:"The speaker is giving a fact about the price. That’s part of the content."},
     {t:"“That’s how to sign up. Now let’s look at what it costs.”", ok:true, why:"The speaker ends the last point and names the next one."},
     {t:"“Thank you.”", why:"“Thank you” ends the talk. It doesn’t lead to another point."}]},
   {id:"a1u8-cp08", lesson:"a1u8-l8", level:2, q:"Which closing for a talk about a book swap is complete?", options:[
     {t:"“So: bring a book, take a book, and meet your neighbors. See you at the library on Saturday at ten.”", ok:true, why:"The speaker repeats the three points in a few words and ends with a call to action."},
     {t:"“That’s it, I think.”", why:"There’s no signal, no summary and no strong last line."},
     {t:"“In conclusion, books are good. Oh, and the library might close early on Saturday.”", why:"After “In conclusion,” the speaker adds new information, and listeners don’t expect that."},
     {t:"“Sorry it was a bit long. Any questions?”", why:"The speaker ends with an apology and a question, so there’s no strong last line."}]},
   {id:"a1u8-cp09", lesson:"a1u8-l9", level:2, q:"Which is the best spoken version of “The aforementioned facility will be inaccessible to residents for the duration of the renovation works”?", options:[
     {t:"“The aforementioned facility is closed during works.”", why:"“Aforementioned” is still a word for the page, and listeners can’t tell which works are meant."},
     {t:"“Facility inaccessibility is expected for the renovation’s duration.”", why:"“Inaccessibility” and “duration” are heavy nouns, and they’re hard to follow by ear."},
     {t:"“Residents will find that the facility, which was mentioned above, cannot be accessed for some time.”", why:"The sentence is long, and “mentioned above” only makes sense on a page."},
     {t:"“The gym will be closed while the builders are working.”", ok:true, why:"The words are ordinary, the subject is clear, and there’s only one idea."}]},
   {id:"a1u8-cp10", lesson:"a1u8-l10", level:2, q:"Which situation suits extemporaneous speaking best?", options:[
     {t:"Reading a legal statement to the press", why:"The exact words matter in a legal statement, so use a script."},
     {t:"A 5-minute project update at next week’s team meeting", ok:true, why:"You have time to plan and practice, so you can speak from brief notes."},
     {t:"Answering a surprise question in a meeting", why:"When you answer without any preparation, it’s called impromptu speaking."},
     {t:"Reading the fire safety rules to every tour group", why:"Every group needs to hear exactly the same rules, so use a script."}]},
   {id:"a1u8-cp11", lesson:"a1u8-l11", level:3, q:"Your timed run-through takes 3 minutes 50 seconds. The opening alone takes a minute. What should you change first?", options:[
     {t:"Shorten the opening to about 20 to 30 seconds", ok:true, why:"You’d save about 30 to 40 seconds, and the structure of the talk stays the same."},
     {t:"Speak faster everywhere", why:"If you rush, the talk is harder to follow."},
     {t:"Cut the closing", why:"Listeners remember the closing, so keep it."},
     {t:"Add a preview, so listeners know the talk will be long", why:"A preview helps listeners, but your opening is already too long."}]},
   {id:"a1u8-cp12", lesson:"a1u8-l11", level:2, q:"What is the most useful thing to compare in your starting and final recordings?", options:[
     {t:"Whether you sound like a newsreader", why:"You don’t have to sound like someone else."},
     {t:"Only the total length", why:"The length alone doesn’t tell you much about how the talk has changed."},
     {t:"Specific habits: first line, one clear message, signposts, last line and time", ok:true, why:"You practiced these planning habits in this unit, and you can check each one in a recording."},
     {t:"How many difficult words you used, since more difficult words show more progress", why:"It’s easier for listeners to understand plain words, so difficult ones don’t show progress."}]}
  ],
  lessons:[
  /* ===================== LESSON 1 · Purpose in one sentence ===================== */
  {id:"a1u8-l1", title:"Purpose in one sentence", minutes:65,
   hook:{q:"Which of these could a speaker plan a talk from?", options:["“Recycling.”","“My talk is about recycling, and also composting, and the new bins that the city is giving everyone.”","“After my talk, my neighbors will know which three kinds of waste go in the new green bin.”","“To say some things about recycling.”"], answer:2,
     reveal:"**The third one.** It names the listeners and the result: what they will know when the talk ends. The first is only a topic. The second has three topics joined by “and”. The fourth has no listeners and no result. Public-speaking textbooks such as *Exploring Public Speaking* (Barbara Tucker, Kristin Barton and others) start planning at this point: one purpose, in one sentence, before anything else."},
   goals:[
     "Record a short starting talk, to compare with at the end of the unit",
     "Tell a topic, a specific purpose and a central idea apart",
     "Check a purpose sentence and fix the common problems",
     "Say a purpose and a central idea out loud for a real situation"
   ],
   learn:[
    {h:"Your starting recording", body:[
      {lead:"This unit is about planning what you say to a group: a team meeting, a class, a club, a family party or a community event."},
      "Before you learn anything new, record a short talk. You will record the same task in lesson 11 and compare the two takes. Don’t practice first. You may think for up to one minute, but don’t write a script.",
      {lab:"speak", task:"a1u8-l1-s0", textLabel:"Your task", t:"Starting recording: advice for newcomers", prompt:"Give a talk of about 90 seconds to a small group of newcomers: one piece of advice for their first month. Think for up to one minute first, without writing a script. Open in a way that makes them want to listen, give your reasons, and finish clearly.", seconds:90, text:"**Starting recording: a short talk to a group.**\n\nImagine a small group of newcomers: new neighbors, new colleagues or new classmates. Choose one group.\n\n**Your task:** give them **one piece of advice** for their first month. Talk for about 90 seconds.\n\nThink for up to one minute. Don’t write a script. Open in a way that makes them want to listen. Give your reasons. Finish clearly, so they know you have ended.\n\nYou can invent any details. Don’t use real names or addresses.", rubric:["A listener could repeat my one piece of advice in one sentence","My first sentence was not “My talk is about…” or “Today I will talk about…”","I gave at least two reasons","My last sentence made it clear that I had finished","The talk was about 90 seconds long (75 to 105 seconds)"]},
      "Play your take once. Check off only the points you can really hear. Keep it: you will need it in lesson 11."
    ]},
    {h:"Topic, purpose and central idea", body:[
      "A **topic** is what a talk is about: “recycling”, “the office move”, “my grandmother”. A topic doesn’t tell you what to say, so you can’t plan from it yet.",
      "In Unit 1 you met the four [[general-purpose|general purposes]]: to inform, to persuade, to connect and to entertain. The next step is narrower. The [[specific-purpose|specific purpose]] is one sentence for you, the planner. It names the listeners and what they should know, feel or do after the talk. A simple frame:",
      {key:"After my talk, [these listeners] will [know, feel or do] [one thing]."},
      "The [[central-idea|central idea]] is different. It is the sentence you actually say to the audience, early in the talk. It gives your main message, and it often previews your points. *Exploring Public Speaking* notes that teachers also call it the main idea statement. The slides unit calls it the [[key-message|main message]] (see {{presentation-planning}}).",
      {table:[["Step","Example"],["Topic","The new green bins"],["General purpose","To inform"],["Specific purpose (for you)","After my talk, my neighbors will know which three kinds of waste go in the green bin."],["Central idea (to say)","“The green bin takes three things: food scraps, garden waste and used paper towels. Let me show you each one.”"]]}
    ]},
    {h:"Example: from topic to one sentence", body:[
      "Femi volunteers at a community center. The organizer asks him to speak for 3 minutes at the volunteers’ evening about the new homework club for children. Here is how his plan changes.",
      {ex:"Topic: the homework club.\nGeneral purpose: to persuade (he needs helpers).\nFirst draft: “To tell people about the homework club and the new building and our budget.”\nProblem: three topics, no listeners, no result.\nSecond draft: “After my talk, at least three volunteers will sign up for one evening a month at the homework club.”\nCentral idea (what he will say): “Our homework club needs just three more helpers, one evening a month each, and you don’t need to be a teacher.”", label:"Example: Femi’s purpose"},
      "Femi’s second draft tells him what to leave out. The new building and the budget are interesting, but they don’t help anyone decide to sign up. They can wait for another talk.",
      "His central idea is written for listeners. It uses “you”, it is short, and it answers the question every audience has: “Why should I listen?”"
    ]},
    {h:"Five checks for a purpose sentence", body:[
      "*Exploring Public Speaking* (Chapter 4) lists the problems teachers see most often in purpose statements. Here they are as five checks:",
      {ol:[
        "**One audience.** Does it say who will listen? “My neighbors”, “the new interns”, “the parents of the soccer team”.",
        "**One result.** Will they know, feel or do something? “Understand stuff” is not a result you can check.",
        "**One topic.** Look for “and”. Two topics usually mean two talks. The textbook calls this the KISS rule: Keep It Simple, Speaker.",
        "**The right size.** “The history of medicine” needs a whole course. “Why our clinic changed its opening hours” fits 3 minutes.",
        "**The right verb.** If you want people to change what they do, the purpose is to persuade, not to inform. Be careful with the word “why”. “Why they should…” or “why we must…” argues for a position, so that talk is persuasive. A plain “why” can also just explain: “why our clinic changed its opening hours” or “why the river floods” is informative. Ask yourself: am I arguing for something, or explaining how it is?"
      ]},
      {tip:"Try to say your purpose sentence in one breath. If you can’t, it probably has two topics or too many details."},
      "One more piece of advice from the same chapter: the purpose sentence is for you, not the audience. Don’t open your talk with “The purpose of my talk is to…”. The central idea comes early, but after an opening that makes people want to listen (lesson 6)."
    ]},
    {h:"Fix the purpose", body:[
      {h:"Your turn 1"},
      "Each purpose sentence below has a problem. In your notes, name the problem (use the five checks), then rewrite the sentence. You can invent details.",
      {ex:"a) “To talk about health.”\nb) “After my talk, my team will understand our new expense system and also why the office is moving.”\nc) “To inform my neighbors why they should join the residents’ association.”\nd) “After my talk, the parents will know stuff about the trip.”", label:"Your turn 1: four purpose sentences"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** Your rewrites will be different. Check that each one has one audience, one result and one topic.",
      {ol:[
        "**a) No audience, no result, far too big.** “After my talk, my coworkers will know two stretches they can do at their desks.”",
        "**b) Two topics.** Choose one: “After my talk, my team will know how to send an expense claim in the new system.”",
        "**c) Wrong verb.** “Why they should join” is persuasive: “After my talk, at least five neighbors will join the residents’ association.”",
        "**d) Vague result.** “After my talk, the parents will know the date, the cost and what their child needs to bring on the museum trip.”"
      ]},
      "Notice that the rewrites are longer than the originals, but each one is still one sentence about one thing."
    ]},
    {h:"Same topic, different purpose", body:[
      "The purpose, not the topic, decides what goes into a talk. Here is one topic, cycling to work, with four purposes. Each central idea leads to a different talk.",
      {table:[["Purpose","Central idea"],["To inform","“Our town has three cycle routes to the business park, and each one takes under 25 minutes.”"],["To persuade","“Try cycling to work for one day next week. It costs nothing, and you’ll arrive awake.”"],["To connect","“Cycling to work changed how I see this town, and it started with one wet morning in March.”"],["To entertain","“My first week of cycling to work included two flat tires, one angry goose and no regrets.”"]]},
      "The informative talk needs maps and times. The persuasive one needs reasons and an easy first step. The connecting one needs a personal story. The entertaining one needs good timing. Choosing the purpose first saves you from collecting material you won’t use."
    ]},
    {h:"Find the central idea", body:[
      {h:"Your turn 2"},
      "Mateo gives a one-minute update at his team’s weekly meeting. Read the transcript. In your notes: (1) write his central idea in one sentence, (2) copy the **two** sentences that don’t serve it, and (3) write the specific purpose he seems to have.",
      {ex:"“Hi everyone. So, the printer. Um, as you know, the printer on the third floor has been jamming a lot. I called the company on Monday. By the way, the coffee machine is also old, and I think we should replace it one day. Anyway, the technician comes on Thursday morning, so please use the second-floor printer until Thursday afternoon. The second-floor printer is next to the kitchen. My cousin had the same printer at home, and it was terrible. So, yes, second floor until Thursday. Thanks.”", label:"Your turn 2: Mateo’s update"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {ol:[
        "**Central idea:** “Please use the second-floor printer, next to the kitchen, until Thursday afternoon, when the third-floor printer will be fixed.”",
        "**Sentences that don’t serve it:** the coffee machine sentence and the cousin’s printer sentence.",
        "**Specific purpose:** “After my update, my colleagues will use the second-floor printer until Thursday afternoon.”"
      ]},
      "Mateo’s update works, but listeners have to find the message themselves. With the central idea in his first or second sentence, the update would take 20 seconds and nobody would wonder about the coffee machine."
    ]},
    {h:"Say it out loud", body:[
      "A purpose sentence on paper is a start. Saying it out loud shows you whether it is clear. If you stumble, the idea is probably not clear yet.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u8-l1-s1", textLabel:"Your card", t:"Your turn 3: purpose and central idea", prompt:"For each of the three situations on the card, say your purpose: “My purpose: after I speak, … will …”. Then say the central idea as you would say it to those listeners, not “My talk is about…”. Keep one topic and one result each. That is about 60 seconds in total.", seconds:60, text:"**For each situation, say two sentences out loud.**\n\nFirst: “My purpose: after I speak, [listeners] will [know, feel or do] [one thing].”\n\nThen: the central idea, as you would say it to those listeners.\n\n**1.** You have 2 minutes at a neighborhood meeting to explain the new parking rules on your street. (Invent the rules.)\n\n**2.** You have 3 minutes at a friend’s farewell party. You want people to remember one good quality of your friend.\n\n**3.** You have 1 minute at a team meeting to ask for volunteers to help with the office move.", rubric:["Each purpose named the listeners","Each purpose named one thing they should know, feel or do","Each central idea was one sentence I could say to the listeners","No central idea started with “My talk is about…”","Each purpose had one topic, not two joined by “and”"], model:"My purpose: after I speak, my neighbors will know where they can park from next month."},
      "Play it back. Could a stranger repeat each central idea after hearing it once? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. “My purpose: after I speak, my neighbors will know where they can park from next month. What I’d say: From the first of next month, we can park on the north side of the street only, and visitors need a free pass from the town office.”\n2. “My purpose: after I speak, the guests will remember how generous Leila is. What I’d say: If you’ve ever needed help, you know Leila was the first to offer it, and I have one story that shows it.”\n3. “My purpose: after I speak, four colleagues will offer two hours to help with the office move. What I’d say: We need four people for two hours on Friday afternoon to pack the shared cupboards, and there will be pizza.”", label:"Model answer to Your turn 3 (about 60 seconds)"},
      "Each purpose names listeners and a result. Each central idea speaks to the listeners directly and could be said in one breath. If your take had a “My talk is about…” sentence, record it again and start straight with the message."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Planning from a topic: “My talk is about health”","Write who will listen and what should change for them"],["Two topics in one purpose, joined by “and”","Choose one; save the other for another talk"],["“To inform” when you want people to act","Use “to persuade” and plan reasons and a clear request"],["Opening the talk with “The purpose of my talk is…”","Keep the purpose for yourself; say the central idea after your opening"],["A central idea that only names the topic","Say the message itself: what you want them to remember"]]}
    ]},
    {h:"Key words", body:[
      {terms:["central-idea"]},
      "You met the [[general-purpose|general purpose]] and the [[specific-purpose|specific purpose]] in Unit 1. The rest of this unit builds on these three sentences."
    ]}
   ],
   try:[
    {id:"a1u8-l1-x1", after:1, type:"mcq", q:"Which of these is a central idea, not only a topic?", options:[
      {t:"“You can save the price of a coffee every day with one habit: a shopping list.”", ok:true, why:"The sentence gives the message itself, and you can say it to your listeners."},
      {t:"“Saving money”", why:"“Saving money” is a topic. Listeners don’t learn what they should remember about it."},
      {t:"“My talk today is going to be about some different ways of saving money at home.”", why:"The speaker announces the topic but doesn’t give the message."},
      {t:"“Three apps for saving money”", why:"You know what the talk is about, but not what the speaker wants to say about it."}]},
    {id:"a1u8-l1-x2", after:1, type:"match", q:"Match each central idea to its general purpose.", pairs:[
      ["“The pool now opens at 6 a.m. on weekdays, and the lanes are marked by speed.”","To inform","Swimmers need these facts, and the speaker isn’t asking them for anything."],
      ["“Please vote for the later school start time at Thursday’s meeting.”","To persuade","The speaker wants listeners to do something: to vote."],
      ["“My father taught me to fish, and he taught me patience too.”","To connect","The speaker shares a personal story to feel closer to the listeners."],
      ["“My first attempt at baking bread could have been used as a doorstop.”","To entertain","The speaker wants to make people laugh."]]},
    {id:"a1u8-l1-x3", after:3, type:"sort", q:"Is each purpose sentence ready to plan from, or does it need work?", buckets:["Ready to plan from","Needs work"], items:[
      {t:"“After my talk, the new interns will know how to book a meeting room.”", b:0, why:"The interns are the audience, and there’s one result and one topic."},
      {t:"“To talk about technology.”", b:1, why:"The sentence doesn’t name an audience or a result, and technology is a huge topic."},
      {t:"“After my talk, my classmates will try one breathing exercise before exams.”", b:0, why:"You know who’s listening and what they’ll do afterward."},
      {t:"“After my talk, the club will understand the new rules and our history and the budget.”", b:1, why:"The rules, the history and the budget are three topics, joined by “and.”"},
      {t:"“To inform my coworkers why they must stop using paper cups.”", b:1, why:"“Why they must” argues for a position, so the speaker really wants to persuade, not inform."},
      {t:"“After my toast, the guests will feel proud of the bride’s hard work.”", b:0, why:"A toast like this has one result: the guests feel proud. The purpose is to connect."}]},
    {id:"a1u8-l1-x4", after:3, type:"spot", q:"Tap the part of each purpose sentence that breaks one of the five checks.", ask:"breaks a check", parts:[
      "1. “After my talk, ",
      {t:"my colleagues", flag:false, why:"“My colleagues” tells you clearly who’s listening."},
      " will know ",
      {t:"how to use the new calendar", flag:false, why:"The colleagues will learn one thing, how to use the calendar."},
      " ",
      {t:"and agree to move lunch to 1 p.m.”", flag:true, why:"After “and” comes a second topic. The purpose also changes, because now the speaker wants to persuade."},
      " 2. “After my talk, ",
      {t:"the volunteers", flag:false, why:"“The volunteers” tells you clearly who’s listening."},
      " will ",
      {t:"know some stuff", flag:true, why:"“Some stuff” is vague, so you can’t check afterward whether they know it."},
      " about the food drive.”"]},
    {id:"a1u8-l1-x5", after:3, type:"mcq", q:"What does *Exploring Public Speaking* advise about your specific purpose sentence?", options:[
      {t:"Say it as the first sentence of the talk, so everyone knows the plan", why:"The textbook warns against this because it sounds awkward. Say your central idea instead, after an opening."},
      {t:"Write it on your slides", why:"The textbook doesn’t ask you to do this, and you may not even have slides."},
      {t:"Keep it for yourself as a guide to what goes in and what stays out", ok:true, why:"The sentence is a planning tool for you, like a note on the mirror."},
      {t:"Write it only after you finish the talk, as a summary of what you said", why:"If you write it first, it can help you choose what to say."}]},
    {id:"a1u8-l1-x6", after:6, type:"mcq", q:"Ana’s topic is “learning to swim as an adult”. Her purpose is to persuade. Which detail fits her talk best?", options:[
      {t:"The history of swimming in the Olympic Games, from the first modern Games to today", why:"The Olympic Games are interesting, but they don’t help anyone decide to start swimming."},
      {t:"A list of the different strokes and their names", why:"The strokes and their names fit an informative talk better."},
      {t:"A long story about her favorite beach vacation as a child", why:"The story might fit a talk to connect, but it won’t get listeners to start swimming."},
      {t:"Free beginner classes for adults start at the city pool next month", ok:true, why:"Adults who hear this know an easy first step, and that helps to persuade them."}]},
    {id:"a1u8-l1-x7", after:6, type:"order", q:"Put the planning steps in order, from first to last.", items:[
      {t:"Choose or receive a topic", why:"First you need to know what the talk is about."},
      {t:"Decide the general purpose: inform, persuade, connect or entertain", why:"Once you have a topic, decide what you broadly want to do with it."},
      {t:"Write the specific purpose: who will listen and what should change", why:"With this sentence, you narrow your aim to one group of listeners."},
      {t:"Write the central idea you will say to them", why:"At the end, turn your purpose into a sentence that you can say to them."}]},
    {id:"a1u8-l1-x8", after:8, type:"mcq", q:"Why should Mateo remove the sentence about the coffee machine from his update?", options:[
      {t:"Because it is impolite to mention old equipment at work", why:"It isn’t impolite to mention an old machine. It just doesn’t help his purpose."},
      {t:"Because it doesn’t help colleagues use the right printer until Thursday", ok:true, why:"The coffee machine takes attention away from the message about the printer."},
      {t:"Because updates should never be longer than three sentences", why:"There’s no rule like this about updates."},
      {t:"Because it is a joke, and jokes don’t belong in a work update at all", why:"The sentence isn’t a joke, and humor can sometimes fit an update."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Write one purpose sentence before you speak", how:["Before your next meeting contribution, class presentation, toast or announcement, write: “After I speak, [listeners] will [know, feel or do] [one thing].”","Write the central idea under it: the sentence you will actually say."]},
     {t:"Listen for central ideas", how:["In a talk, podcast, video or meeting, try to write the speaker’s central idea in one sentence.","Notice how long it took you to find it, and whether the speaker said it clearly."]},
     {t:"Reflect", how:["Could I say my purpose in one breath?","Did my purpose name the listeners and one result?","Did I leave out anything that didn’t serve it?"]}
   ], proof:"A starting recording, one purpose sentence and central idea for a real situation, and one central idea you heard from someone else."},
   read:[{book:"eps", where:"Chapter 4 “Developing Topics for Your Speech”, sections 4.2 “Formulating a Specific Purpose Statement”, 4.3 “Formulating a Central Idea Statement” and 4.4 “Problems to Avoid with Specific Purpose and Central Idea Statements”", note:"The source of the five checks, with many examples."}]
  },
  /* ===================== LESSON 2 · Knowing your audience ===================== */
  {id:"a1u8-l2", title:"Knowing your audience", minutes:60,
   hook:{q:"Two people give the same short talk about the library’s new self-checkout machines. One speaks to a class of 10-year-olds, the other to adults in an evening English class. What should change most between the two talks?", options:["The central idea","Nothing, because good content works for everyone, whoever is listening","The examples, the words and the pace","Only how loudly the speaker talks"], answer:2,
     reveal:"**The examples, the words and the pace.** The message can stay the same: “You can borrow books yourself in three steps.” What changes is how you bring it to these listeners. *Exploring Public Speaking* calls the audience the most important factor in planning a speech. This lesson shows how to find out who is listening and what to change for them."},
   goals:[
     "Ask three kinds of questions about an audience: who they are, what they think, and the situation",
     "Use facts about an audience as questions to check, not as stereotypes",
     "Find out about an audience before and at the start of a talk",
     "Adjust words, examples and length to real listeners"
   ],
   learn:[
    {h:"Plan for the listeners", body:[
      {lead:"A reader can go back and read a sentence again. A listener usually can’t."},
      "Listeners decide, moment by moment, whether to keep listening. They listen harder when the talk starts from what they already know and gives them something they need. So planning starts with them, not with you. In Unit 1 you met [[audience-analysis]] as a general idea (see {{purpose-and-audience}}). This lesson applies it to talks for a group.",
      "If your talk has slides, the slides unit has a short version of the same questions in {{presentation-planning}}. Here the focus is on what you say."
    ]},
    {h:"Three kinds of audience questions", body:[
      "Public-speaking textbooks group audience questions into three kinds. *Stand up, Speak out* calls them demographic, psychographic and situational. *Exploring Public Speaking* uses the word “contextual” for the third kind.",
      {table:[["Kind","Questions to ask"],["[[demographic-analysis|Demographic]]: who they are","What age range? What jobs or studies? Which languages do they use? What do they have in common?"],["[[psychographic-analysis|Psychographic]]: what they think","What do they already know about the topic? What do they believe or value? How do they feel about it: interested, worried, bored, against it?"],["[[situational-analysis|Situational]]: the setting","How many? Where and when? How long do I have? Why are they there? Did they choose to come? In person or online? What comes before and after me?"]]},
      "The second kind is often the most useful. A talk to people who already agree with you needs a next step. A talk to people who are worried needs to answer the worry first."
    ]},
    {h:"Questions, not stereotypes", body:[
      "Facts about who is listening can mislead you if you treat them as answers. “The audience is over 65, so they don’t use apps” is a stereotype. Many people over 65 use apps every day, and many younger people don’t. A better use of the same fact is a question: “Which apps does this group already use? I’ll ask the organizer.”",
      "The same care applies to culture and language. If many listeners use English as a second or third language, that tells you to plan clear words, a clear structure and a steady pace. It doesn’t tell you what they know, believe or like. Ask, and listen to the answer. (For how speakers adjust to each other across languages, see {{we-accommodation-theory}}.)",
      {key:"Use what you know about an audience to ask better questions, not to decide the answers."}
    ]},
    {h:"Example: audience notes", body:[
      "Aisha is a nurse. Her manager asks her to explain a new shift-swap app at the night-shift team meeting. She writes short notes before planning.",
      {ex:"Who: about 15 nurses and care assistants, night shift. Some have worked here 20 years, some 2 months.\nWhat they think: many are tired of new systems. Two people told me the last app “wasted a whole week”. They want swaps to be quick and fair.\nSituation: 7 a.m., at the end of a 12-hour shift. Standing in the break room. I have 3 minutes. They didn’t choose this meeting.\nThree changes:\n1. Start with the worry: “This one takes 30 seconds, and I timed it.”\n2. Show one real swap from start to finish, not every feature.\n3. Finish in under 3 minutes. Put the rest on a printed sheet by the door.", label:"Example: Aisha’s audience notes"},
      "Aisha’s message doesn’t change: “Use the app for shift swaps from next month.” Her notes change everything around it: the first sentence, the example and the length."
    ]},
    {h:"An audience card", body:[
      {h:"Your turn 1"},
      "Read the situation. In your notes, answer the three kinds of questions for Lucas’s audience in a few words each. Then write **two changes** Lucas should make to his plan because of these listeners.",
      {ex:"Lucas is a parent volunteer at an elementary school. He has 4 minutes at Tuesday’s parents’ night to explain the new afternoon pickup system: cars wait on a side street, and children walk out by class, every 5 minutes.\n\nWhat he knows: about 60 parents will come, at 7 p.m., after work. The meeting has four other items. About a third of the families speak a language other than English at home. Some parents are upset, because the old system changed without anyone asking them. Lucas’s first plan: explain the traffic study that led to the change.", label:"Your turn 1: Lucas’s parents’ night"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Who: about 60 parents; mixed language backgrounds; all have children at the school.\nWhat they think: they care about safety and time; some feel ignored and may be angry.\nSituation: 7 p.m., tired after work, 4 minutes, four other items, in person.\nChange 1: open by admitting the problem: “Many of you told us the change came as a surprise. That was our mistake.” Then explain what happens now.\nChange 2: replace the traffic study with one clear picture of a normal afternoon: where to wait, when your child comes out, who to ask. Use short sentences and plain words. Offer a one-page sheet with a map.", label:"Model answer to Your turn 1"},
      "Your changes may differ. Good answers respond to the worry first, cut what listeners don’t need, and make the practical steps very clear. The traffic study can go on the sheet for parents who want it."
    ]},
    {h:"How to find out", body:[
      "You rarely know an audience well at the start. Here are practical ways to learn more:",
      {list:[
        "**Ask the organizer.** “Who will be there? What do they already know? Why are they coming? What happened at the last meeting? How long do I really have?”",
        "**Ask two or three listeners.** A short chat or message before the day often tells you more than any list.",
        "**Look at the place and the time.** A room after lunch, a video call across time zones, a hall with no microphone: each changes your plan.",
        "**Arrive early.** Talk to people as they come in. You may hear their questions before you start.",
        "**Check at the start.** A quick show of hands (“Who has used the new app already?”) lets you adjust in the moment."
      ]},
      {tip:"Write your audience notes in three lines, one for each kind of question. If a line is empty, that is the question to ask before the talk."}
    ]},
    {h:"Adapting what you say", body:[
      "Once you know your listeners, adjust these five things. The message usually stays the same.",
      {list:[
        "**Words.** Replace jargon, short forms and in-group words, or explain them the first time.",
        "**Examples.** Choose examples from the listeners’ world: their jobs, their town, their day.",
        "**Starting point.** Begin from what they already know, then add one new step at a time.",
        "**Length.** Fit the real time, not the time you hoped for. Tired listeners need a shorter talk.",
        "**The reason to listen.** Answer the question every listener has. *Exploring Public Speaking* calls it WIIFM: “What’s in it for me?”"
      ]},
      "Listeners’ attitudes matter too. If they are against your idea, show that you understand their concern before you give reasons. If they don’t care yet, give them a reason to care. If they already agree, give them a clear next step. Unit 10 goes deeper into persuading different audiences."
    ]},
    {h:"Rewrite for the listeners", body:[
      {h:"Your turn 2"},
      "Ji-woo manages the computers at a public library. She wrote this for the IT team, but now she must say it to the library’s volunteers, who are not IT people. In your notes, rewrite it in 3 or 4 short sentences she could say to them.",
      {ex:"“From Monday, the ILS migration means all patron records move to the new cloud-based platform. Circ staff must authenticate with SSO via the staff portal; legacy credentials will be deprecated. Raise a ticket with IT for any auth issues.”", label:"Your turn 2: Ji-woo’s message"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“From Monday, we’re using a new library system. To log in at the front desk, use the same username and password you use for your staff email. Your old library password will stop working. If you can’t log in, tell me or send a message to the help desk.”", label:"Model answer to Your turn 2"},
      "The model keeps the facts that volunteers need: what changes, when, what to do and who to ask. It drops the facts they don’t need, such as the system’s name and where the data is stored. Every short form is gone: ILS, SSO, IT, auth. It also uses “we” and “you”, which spoken English often does."
    ]},
    {h:"Same message, two audiences", body:[
      "Now try the situation from the first question out loud. Keep the same message and change the words, the example and the pace for each audience.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u8-l2-s1", textLabel:"Your card", t:"Your turn 3: one message, two audiences", prompt:"Explain how to use the library’s self-checkout machine twice, about 30 seconds each: first for a class of 10-year-olds, then for adults in an evening English class. For each, use an example that fits them, avoid jargon, and end with one thing to do. That is about 60 seconds in total.", seconds:60, text:"**The message:** you can borrow books yourself at the self-checkout machine, in three steps. (1) Scan your library card. (2) Put your books on the pad, one at a time. (3) Take your receipt: it shows the return date.\n\n**Version A, about 30 seconds:** a class of 10-year-olds on a school visit.\n\n**Version B, about 30 seconds:** adults in an evening English class (intermediate level), visiting the library for the first time.\n\nFor each version: use an example or comparison that fits the listeners, avoid jargon, and end with one thing they should do.", rubric:["Version A had an example or comparison that fits 10-year-olds","Version B had an example that fits adults new to this library","Neither version used library or tech jargon, like “patron record” or “RFID”","Each version ended with one thing to do","Each version was about 30 seconds"], model:"It’s like the checkout at the supermarket, but for books."},
      "Play it back. Would a 10-year-old and a new adult visitor each feel the talk was for them? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Version A: “Who has used a supermarket checkout? This machine is the same, but for books, and it’s free! First, scan your library card, like a ticket. Next, put your book on the pad, one at a time, and wait for the beep. Last, take the little paper: it tells you when to bring the book back. Now go and choose a book and try it!”\n\nVersion B: “Welcome to the library. You don’t need to wait in line at the desk. You can use this machine. It works like a self-service checkout at a supermarket. First, scan your library card. Then place one book at a time on the pad. Finally, take your receipt. It shows the date when the book is due back. Try it today with one book.”", label:"Model answer to Your turn 3 (about 60 seconds)"},
      "Both versions have the same three steps. Version A is warmer and simpler, with a question to start. Version B is calm and clear, and it uses a few useful words for adult learners, like “receipt” and “due back”, with their meaning shown by the context."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Planning only from what you want to say","Start from what listeners know, need and feel"],["Treating age, job or culture as answers","Use them as questions, then check"],["Using the words of your own team","Replace or explain jargon and short forms"],["Ignoring a worried or angry audience","Answer the worry first, then explain"],["Using all the time you were given, whatever happens","Fit the real situation: tired listeners need less"]]}
    ]},
    {h:"Key words", body:[
      {terms:["demographic-analysis","psychographic-analysis","situational-analysis"]},
      "These three kinds of questions are part of [[audience-analysis]], which you met in Unit 1."
    ]}
   ],
   try:[
    {id:"a1u8-l2-x1", after:1, type:"sort", q:"Which kind of audience question is each one?", buckets:["Demographic: who they are","Psychographic: what they think","Situational: the setting"], items:[
      {t:"What age range are they?", b:0, why:"Age is a fact about who the listeners are."},
      {t:"Which languages do they use at work?", b:0, why:"The languages that people use are a fact about the people themselves."},
      {t:"Do they already agree with the new rule?", b:1, why:"If they agree with the rule, that’s an attitude, and attitudes are psychographic."},
      {t:"What do they already know about the topic?", b:1, why:"What people know about the topic is part of what they think."},
      {t:"Is the meeting right after lunch?", b:2, why:"The time of day is part of the setting."},
      {t:"Will it be in person or on a video call?", b:2, why:"A room or a video call is part of the setting."}]},
    {id:"a1u8-l2-x2", after:1, type:"mcq", q:"Which question is most likely to change the first minute of your talk?", options:[
      {t:"How many chairs does the room have, and are they in rows or around tables?", why:"It’s useful to know about the chairs, but they rarely change what you say first."},
      {t:"What color are the walls?", why:"The color of the walls doesn’t affect your message."},
      {t:"How do the listeners feel about the topic right now?", ok:true, why:"You’d start differently for worried, bored or opposed listeners than for interested ones."},
      {t:"What is the exact average age of the listeners in years?", why:"You don’t need an exact number. It matters more what the listeners think."}]},
    {id:"a1u8-l2-x3", after:2, type:"mcq", q:"The organizer tells Omar that most of his listeners are over 70. How should he use this fact?", options:[
      {t:"Ask the organizer which apps and devices the group already uses", ok:true, why:"Omar doesn’t guess from their age. He asks about something that he can find out."},
      {t:"Leave out the app, because older people don’t use phones", why:"Omar would be following a stereotype. Many people over 70 use apps."},
      {t:"Speak very slowly and loudly to everyone", why:"Omar would be guessing again. He should speak at the speed and volume that fit the room, not an age."},
      {t:"Ignore it completely", why:"Facts about an audience can help you, as long as you use them to ask questions."}]},
    {id:"a1u8-l2-x4", after:3, type:"mcq", q:"Aisha shows busy nurses a new app. Her first line is “This one takes 30 seconds, and I timed it.” What is the most likely reason?", options:[
      {t:"Because nurses like numbers more than other people do", why:"That’s a guess about a group of people. Her first line is about time."},
      {t:"Because every talk should start with a statistic", why:"There are many good openings. Aisha chose this one for these listeners."},
      {t:"Because her manager asked her to start every team talk with a number", why:"Nothing suggests that a manager asked for this. Her line is about time."},
      {t:"Because her listeners are worried that a new app will waste their time", ok:true, why:"Busy people often worry that a new app will cost them time, so she answers that worry first."}]},
    {id:"a1u8-l2-x5", after:6, type:"mcq", q:"You are asked to speak at a club you have never visited. Which question to the organizer helps your planning most?", options:[
      {t:"“Will there be coffee?”", why:"It’s nice to know about the coffee, but it doesn’t help you plan the talk."},
      {t:"“What do members already know about this topic, and why did you invite me?”", ok:true, why:"The answer tells you what the members know and why they want to hear you."},
      {t:"“Can I have a longer slot?”", why:"You can ask for more time, but find out about the listeners first."},
      {t:"“Is there a stage with lights, a lectern and a sound system I can use for my talk?”", why:"The stage matters for your delivery, but you don’t learn anything about the listeners."}]},
    {id:"a1u8-l2-x6", after:7, type:"spot", q:"Karim will say this to a general audience at a town meeting. Tap the words most listeners may not know.", ask:"may be unfamiliar", parts:[
      "“The new ",
      {t:"bus route", flag:false, why:"“Bus route” is an everyday word that everyone knows."},
      " will use the ",
      {t:"BRT corridor", flag:true, why:"Planners use this short form, but most listeners won’t know it. Karim can say “the new fast bus lane.”"},
      " and stop every ",
      {t:"ten minutes", flag:false, why:"“Ten minutes” is clear to everyone."},
      ". Tickets work on the ",
      {t:"headway-based schedule", flag:true, why:"“Headway” is a word from transport planning. Karim can say “Buses come every ten minutes, so you don’t need to check a schedule.”"},
      " and you can pay ",
      {t:"by card or phone", flag:false, why:"“Card” and “phone” are everyday words."},
      ".”"]},
    {id:"a1u8-l2-x7", after:7, type:"match", q:"Match each audience to the approach that fits best.", pairs:[
      ["Listeners who are against your idea","Show that you understand their concern, then give reasons","People who are against an idea want to feel heard before they listen to reasons."],
      ["Listeners who don’t care yet","Give them a reason to care that touches their own lives","If people don’t care yet, they first need a reason to listen."],
      ["Listeners who already agree","Give them a clear next step","These listeners already want to help, so tell them what to do."],
      ["Listeners who know the topic well","Skip the basics and go to what is new","If you repeat the basics, you waste the time of people who already know them."]]},
    {id:"a1u8-l2-x8", after:7, type:"mcq", q:"What does “WIIFM” remind a speaker to plan?", options:[
      {t:"What the listeners gain from the talk: “What’s in it for me?”", ok:true, why:"Every listener asks this question, even if they don’t say it aloud."},
      {t:"A way to keep the Wi-Fi working during an online talk", why:"The “Wi” in WIIFM has nothing to do with Wi-Fi."},
      {t:"How many minutes the speaker has", why:"The speaking time is a question about the situation, but WIIFM is about the benefit for listeners."},
      {t:"Which famous quotation to use at the start of the talk to make listeners trust you", why:"WIIFM doesn’t have anything to do with quotations."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Make audience notes for a real talk", how:["Choose a meeting, class, family event or club where you will speak, even for one minute.","Write three lines: who they are, what they think, the situation.","Write one change you will make because of these notes."]},
     {t:"Ask one question before you speak", how:["Ask the organizer or one listener a question from the lesson, such as “What do people already know about this?”","Notice what you learned that you didn’t expect."]},
     {t:"Reflect", how:["Did I use facts about my listeners as questions, not as answers?","Did I remove words that only my own team uses?","Did my talk answer “What’s in it for me?” for these listeners?"]}
   ], proof:"Three lines of audience notes for a real situation, one change you made, and what you learned from asking."},
   read:[{book:"eps", where:"Chapter 2 “Audience Analysis and Listening”, sections 2.1 “The Importance of Audience Analysis” to 2.4 “Contextual Factors of Audience Analysis”", note:"Demographic, psychographic and contextual questions, with examples."},{book:"commprac", where:"Chapter 5 “Audiences”, Section 5.3 “Levels of Audience Information: Demographics, Experiences, and Attitudes”", note:"Optional. A short, practical version of the same questions."},{book:"susso", where:"Chapter 5 “Audience Analysis”, Section 5.2 “Three Types of Audience Analysis”", note:"Optional. Demographic, psychographic and situational analysis, the three kinds this lesson names."}]
  },
  /* ===================== LESSON 3 · Choosing and narrowing a topic ===================== */
  {id:"a1u8-l3", title:"Choosing and narrowing a topic", minutes:55,
   hook:{q:"Speeches are often given at about 125 to 150 words per minute. About how many words can you say in a 3-minute talk?", options:["About 400","About 150","About 1,000","About 2,000"], answer:0,
     reveal:"**About 400.** At 125 to 150 words per minute (the range Jeremy Rose’s textbook *Communication in Practice* gives for speeches), 3 minutes is 375 to 450 words. That is about one typed page. It is enough for one central idea and two or three main points, each with an example. It isn’t enough for a whole subject. This lesson shows how to choose a topic and make it small enough."},
   goals:[
     "Find a topic where you, the listeners and the occasion meet",
     "Generate ideas quickly with a list, a mind map or questions",
     "Narrow a broad topic step by step until it fits the time",
     "Check a topic for size, fit and fairness before you plan"
   ],
   learn:[
    {h:"You, the listeners and the occasion", body:[
      {lead:"Sometimes you choose the topic. Often someone gives it to you: “Can you say a few words about the project?”"},
      "Either way, you still choose the angle: the part of the topic you will talk about. *Exploring Public Speaking* (Chapter 4) suggests three questions to guide the choice:",
      {list:[
        "**You:** What do you know, care about or have experienced? What can you find out in the time you have?",
        "**The audience:** What do they need or want? What will they find useful or interesting (lesson 2)?",
        "**The occasion:** Why is everyone there? How long do you have? Is it a celebration, a meeting, a class?"
      ]},
      "A good topic answers all three. A topic you love that the listeners don’t need is a poor choice. So is a topic they need that you can’t explain well yet."
    ]},
    {h:"Finding ideas", body:[
      "When you need a topic or an angle, collect ideas first and judge them later. Three quick methods:",
      {list:[
        "**A five-minute list.** Write every idea that comes, without stopping to judge. Silly ideas often lead to good ones.",
        "**A [[mind-map|mind map]].** Write the broad topic in the center and draw branches for parts, examples and questions.",
        "**Questions.** Who? What? When? Where? Why? How? What went wrong? What changed? What do people often get wrong about it?"
      ]},
      {ex:"Broad topic given: “our neighborhood”.\nList: the new bike lanes · the night market · the old movie theater · the flood two years ago · the community fridge · why the bus is always late · the oldest store · where to find free Wi-Fi.\nQuestion that helped: “What do newcomers always ask me?” Answer: where to find cheap, fresh food. That led to the community fridge and the night market.", label:"Example: Thandiwe’s five-minute list"},
      "Thandiwe’s best idea came from a question about her listeners, not from the topic itself."
    ]},
    {h:"Narrowing: the topic ladder", body:[
      "A broad topic is a large area. A talk needs a small, clear piece of it. [[topic-narrowing|Narrowing]] means going down a ladder, one step at a time, until the topic fits your time and your listeners.",
      {fig:"<svg viewBox='0 0 340 300'><rect class='d-soft' x='10' y='10' width='320' height='40' rx='6' stroke-width='2'/><text x='170' y='35' text-anchor='middle'>Food</text><path class='d-inkf' d='M163 54 L177 54 L170 62 Z'/><rect class='d-soft' x='20' y='66' width='300' height='40' rx='6' stroke-width='2'/><text x='170' y='91' text-anchor='middle'>Food waste</text><path class='d-inkf' d='M163 110 L177 110 L170 118 Z'/><rect class='d-soft' x='30' y='122' width='280' height='40' rx='6' stroke-width='2'/><text x='170' y='147' text-anchor='middle'>Food waste at home</text><path class='d-inkf' d='M163 166 L177 166 L170 174 Z'/><rect class='d-soft' x='40' y='178' width='260' height='40' rx='6' stroke-width='2'/><text x='170' y='203' text-anchor='middle'>Food waste in a family kitchen</text><path class='d-inkf' d='M163 222 L177 222 L170 230 Z'/><rect class='d-gold' x='50' y='234' width='240' height='58' rx='6' stroke-width='2'/><text x='170' y='258' text-anchor='middle'>Three habits that halved</text><text x='170' y='279' text-anchor='middle'>our family’s food waste</text></svg>", alt:"A ladder of five boxes, each narrower than the one above. From top to bottom: Food; Food waste; Food waste at home; Food waste in a family kitchen; Three habits that halved our family’s food waste.", cap:"Each step down is smaller, more concrete and closer to the listeners."},
      "Stop when you can cover the topic with two or three main points in the time. The last step on the ladder often becomes your central idea (lesson 1)."
    ]},
    {h:"A time budget", body:[
      "A time budget shows how much you can really say. *Exploring Public Speaking* suggests about 10 to 15 percent of the time for the opening and about 10 percent for the closing. For a 3-minute talk at about 135 words per minute:",
      {table:[["Part","Time and words"],["Opening","About 25 seconds: 55 words"],["Main point 1","About 45 seconds: 100 words"],["Main point 2","About 45 seconds: 100 words"],["Main point 3","About 45 seconds: 100 words"],["Closing","About 20 seconds: 45 words"]]},
      "That is 180 seconds and about 400 words. Each main point has room for one clear sentence and one example or story, not more. If your topic needs five points or a long history, it is still too big. Go down the ladder again."
    ]},
    {h:"Climb down the ladder", body:[
      {h:"Your turn 1"},
      "For each broad topic, write a ladder of three or four steps in your notes. The last step should fit the audience and the time. Then write a central idea for it.",
      {ex:"a) “Sport”: a 3-minute lunchtime talk to colleagues\nb) “Money”: a 2-minute talk to teenagers at a youth club\nc) “Technology”: a 3-minute talk at a neighborhood association with people of all ages", label:"Your turn 1: three broad topics"},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"a) Sport → exercise at work → moving during the workday → short walks → “A ten-minute walk after lunch can help you feel more awake in the afternoon, and here are three ways to fit it in.”\nb) Money → saving → saving as a teenager → saving for one thing you want → “If you want something that costs a lot, three small habits will get you there faster than you think.”\nc) Technology → phones → phone safety → scam messages → “Most scam texts follow the same three patterns, and once you know them, you can spot one in seconds.”", label:"Models for Your turn 1"},
      "Your ladders will differ. Check the last step: could you cover it with two or three points in the time, and does it matter to these listeners? In (c), scam messages affect people of every age, so the topic fits a mixed audience."
    ]},
    {h:"Too small, too risky, or a poor fit", body:[
      "Too broad is the most common problem, but not the only one. *Exploring Public Speaking* also warns about the opposite problem. Some topics are so narrow and specialized that only experts would care, such as the life cycle of one new kind of bean. Watch for these too:",
      {list:[
        "**Too technical** for these listeners, with no time to explain the basics.",
        "**Too personal** for the occasion, or too painful for you to speak about calmly.",
        "**Wrong for the occasion,** such as a political argument at a wedding.",
        "**Hard to check.** If you can’t find reliable facts in time, choose a different angle. Speakers are responsible for what they claim (see {{ethical-communication}})."
      ]},
      {h:"Five quick fit questions"},
      {ol:["Do I know enough, or can I find out in time?","Does it matter to these listeners?","Does it fit the occasion?","Can I cover it with two or three points in the time?","Can I say the central idea in one sentence?"]}
    ]},
    {h:"Choose the best topic", body:[
      {h:"Your turn 2"},
      "Nadia has 2 minutes at a welcome lunch for a new colleague, Ben. Her purpose is to connect: she wants Ben to feel welcome. In your notes, choose the best topic and write one reason why each of the others fits less well.",
      {ex:"A) “The history of our company since 1985”\nB) “Why the new tax rules are unfair”\nC) “The most useful thing I learned in my first month here”\nD) “How our database servers are backed up every night”", label:"Your turn 2: four possible topics"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.** **C** is the best fit. It is personal but not private, it helps Ben, and it fits 2 minutes. It also makes the occasion about welcoming him.",
      {list:[
        "**A** is far too broad for 2 minutes, and few people at a lunch want a history lesson.",
        "**B** is wrong for the occasion: a political argument at a welcome lunch can divide the room.",
        "**D** is too technical and too narrow for most of the people at the lunch, and it doesn’t connect anyone."
      ]}
    ]},
    {h:"Pitch your topic", body:[
      "Before you plan a whole talk, test the topic out loud in a few sentences. If the pitch is hard to say, the topic is probably still too big.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u8-l3-s1", textLabel:"Your card", t:"Your turn 3: a 30-second topic pitch", prompt:"Choose one topic from Your turn 1, or your own. In about 30 seconds, say the broad topic, your narrowed topic, who the listeners are, why it matters to them, and why it fits the time.", seconds:30, text:"**A 30-second topic pitch.** Use one of your ladders from Your turn 1, or a topic of your own.\n\nSay out loud:\n\n**1.** The broad topic.\n\n**2.** Your narrowed topic, the last step of your ladder.\n\n**3.** Who will listen, and why it matters to them.\n\n**4.** Why it fits the time (2 or 3 minutes): for example, “I have three points, each with one example.”", rubric:["I said the broad topic and my narrowed topic","I named the listeners","I gave one reason the topic matters to them","I said why it fits the time","The pitch was about 30 seconds"], model:"The broad topic was technology, and I narrowed it to scam text messages."},
      "Play it back. Did you sound sure of the topic? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“The broad topic was technology, and I narrowed it to scam text messages. My listeners are my neighborhood association, people from about twenty to eighty. It matters because almost everyone gets these messages, and some of our neighbors have lost money. It fits 3 minutes because I have three patterns to show, and one real example of each, with a quick tip for spotting it.”", label:"Model answer to Your turn 3 (about 30 seconds)"},
      "The model moves quickly from broad to narrow, names the listeners and gives a reason to care. The last sentence shows that the topic is the right size: three points, one example each."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A topic that needs a whole course","Climb down the ladder until two or three points fit the time"],["Choosing what interests only you","Find where you, the listeners and the occasion meet"],["Judging ideas while you list them","List first, judge later"],["Planning more words than the time allows","Make a time budget: about 135 words per minute"],["A topic you can’t check in time","Choose an angle you can support with reliable facts"]]}
    ]},
    {h:"Key words", body:[
      {terms:["topic-narrowing"]},
      "A [[mind-map|mind map]] is explained in the study skills track. Any method that gets ideas on paper quickly will work."
    ]}
   ],
   try:[
    {id:"a1u8-l3-x1", after:0, type:"mcq", q:"Kofi loves old trains. He must give a 3-minute talk at his daughter’s school career day. Which topic fits him, the listeners and the occasion best?", options:[
      {t:"The engineering history of steam locomotives in Europe", why:"The topic fits Kofi, but it’s too big, and it isn’t about a job."},
      {t:"Why the government should spend more on railways", why:"A political topic that tries to persuade people doesn’t fit a career day."},
      {t:"What a train driver does in one day, from his own job", ok:true, why:"Kofi knows this from his own job, children will find it interesting, and career days are about jobs."},
      {t:"His favorite train magazines", why:"The topic is too narrow, and children don’t learn anything about a job from it."}]},
    {id:"a1u8-l3-x2", after:1, type:"mcq", q:"What is the main rule while you make a five-minute list of ideas?", options:[
      {t:"Write only ideas you are sure about", why:"If you judge your ideas too early, you’ll have fewer of them."},
      {t:"Stop after three ideas", why:"With more ideas, you have more to choose from."},
      {t:"Write a full sentence for each idea, to use later", why:"Full sentences slow you down. Short notes are faster."},
      {t:"Write everything first and judge later", ok:true, why:"An odd idea often leads to a good one, so collect them all before you choose."}]},
    {id:"a1u8-l3-x3", after:2, type:"order", q:"Put this topic ladder in order, from the broadest to the narrowest.", items:[
      {t:"Health", why:"Health is the broadest area on the list."},
      {t:"Sleep", why:"Sleep is one part of health."},
      {t:"Sleep for shift workers", why:"Now the topic is sleep, but only for one group of people."},
      {t:"Sleeping after a night shift", why:"The topic is now a single situation in the life of that group."},
      {t:"Three ways to sleep better after a night shift", why:"Three ways are three points, and that’s small enough for a short talk."}]},
    {id:"a1u8-l3-x4", after:3, type:"number", q:"You speak at about 140 words per minute. How many words fit in a 2-minute talk?", answer:280, tol:0, unit:"words", why:"140 words per minute × 2 minutes = 280 words.", wrongs:[{v:140, tol:0, why:"140 words fit in one minute. Multiply by 2 for a 2-minute talk."},{v:70, tol:0, why:"You divided by 2. A longer talk has more words, so multiply."}]},
    {id:"a1u8-l3-x5", after:3, type:"mcq", q:"In a 3-minute talk with three main points, about how long does each point get, after the opening and closing?", options:[
      {t:"About 10 seconds", why:"In 10 seconds, you can’t give a point and an example."},
      {t:"About 45 seconds", ok:true, why:"The opening and closing together take about 45 seconds, so about 135 seconds are left for the three points."},
      {t:"About 90 seconds", why:"Three points of 90 seconds would take four and a half minutes."},
      {t:"It doesn’t matter, if the talk ends on time", why:"If you don’t plan the time, the first point usually takes most of it."}]},
    {id:"a1u8-l3-x6", after:6, type:"sort", q:"Sabine will give a 3-minute toast at a colleague’s retirement party. Does each topic fit?", buckets:["Fits","Doesn’t fit"], items:[
      {t:"One project where she helped everyone", b:0, why:"A story about one project is personal, warm and short enough."},
      {t:"What the team learned from her in twenty years", b:0, why:"The topic fits the party if Sabine tells it with two or three examples."},
      {t:"The pension rules for retiring workers", b:1, why:"Pension rules are technical, and people have come to celebrate."},
      {t:"Why the company’s new manager is a bad choice", b:1, why:"Some guests may disagree, and the topic isn’t about the person who’s retiring."},
      {t:"A funny moment that shows her patience", b:0, why:"A funny moment fits a toast if the story is kind."},
      {t:"The complete history of the department", b:1, why:"The history of a whole department is far too broad for 3 minutes."}]},
    {id:"a1u8-l3-x7", after:6, type:"mcq", q:"Why is “how the internet works” a poor topic for a 3-minute talk to a general audience?", options:[
      {t:"Because nobody is interested in the internet these days", why:"Many people are interested in the internet. The problem is the size of the topic."},
      {t:"Because technical topics are never allowed in talks", why:"Technical topics are fine if they fit the listeners and the time."},
      {t:"Because it is too broad to explain in three minutes with two or three points", ok:true, why:"A narrower topic would work, for example “What happens when you type a web address.”"},
      {t:"Because it is too personal a subject to discuss with people you don’t know well", why:"The internet isn’t a personal subject. The problem is the size of the topic."}]},
    {id:"a1u8-l3-x8", after:6, type:"match", q:"Match each topic problem with a fix.", pairs:[
      ["Too broad","Make it narrower, step by step","With each step, the topic gets smaller."],
      ["Too technical for the listeners","Choose an angle they use in daily life","Listeners understand more if you start from something they know."],
      ["Wrong for the occasion","Choose a topic that serves why people came","People have come for a reason, and your topic should fit it."],
      ["Hard to check in time","Choose a part you can support with reliable facts","Speakers are responsible for what they claim, so choose something that you can check."]]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Narrow a real topic", how:["Think of something you may be asked to speak about soon: a project, a hobby, your work, a family event.","Write a ladder of four steps from broad to narrow.","Check the last step with the five fit questions."]},
     {t:"Make a time budget", how:["For a talk you will give, write the time you have.","Multiply the minutes by about 135 to get the words you can say.","Divide the time between opening, two or three points and closing."]},
     {t:"Reflect", how:["Did my topic fit me, the listeners and the occasion?","Was it small enough for the time?","Could I pitch it in 30 seconds?"]}
   ], proof:"One topic ladder, one time budget and one 30-second pitch."},
   read:[{book:"eps", where:"Chapter 4 “Developing Topics for Your Speech”, Section 4.1 “Getting Started with Your Topic and Purpose”", note:"The three questions about you, the audience and the context."},{book:"commprac", where:"Chapter 13 “Public Speaking I”, sections 13.3 “Purpose and Occasion” and 13.4 “Choosing a Topic”", note:"Optional. A short, friendly version."}]
  },
  /* ===================== LESSON 4 · Two or three main points ===================== */
  {id:"a1u8-l4", title:"Two or three main points", minutes:60,
   hook:{q:"For a talk of 5 to 7 minutes, how many main points does the textbook *Exploring Public Speaking* call “safe territory”?", options:["One","Seven","As many as you have time for","About three"], answer:3,
     reveal:"**About three.** The authors add that two points are fine for a short talk, and that more than five is too many even for a long one. The reason is memory. Listeners can’t go back and reread, and they can hold only a few groups of ideas in mind at once. This lesson shows how to turn a pile of ideas into two or three strong main points."},
   goals:[
     "Explain why listeners need few, clear main points",
     "Group, label and order ideas into main points",
     "Write main points as full sentences that are separate, balanced and parallel",
     "Give each main point one piece of support"
   ],
   learn:[
    {h:"Why so few points?", body:[
      {lead:"A reader can see the structure of a page. A listener has to keep it in their head."},
      "While we listen, we hold the last few ideas in [[working-memory|working memory]], the small mental space for what we are using right now. It is easy to fill. In 1956, the psychologist George Miller described a limit of about “seven, plus or minus two” items, and many speaking guides still quote it. In 2001, Nelson Cowan reviewed later studies. He argued that when people can’t repeat or group items, adults hold only about **four** chunks at a time.",
      "A [[chunking|chunk]] is a group of small items that the mind treats as one unit, like a phone number split into three parts. Main points are chunks. Three main points with details inside them are much easier to follow than twelve separate facts.",
      "*Exploring Public Speaking* turns this into simple advice. Three main points are safe for a 5- to 7-minute talk, two are fine for a short talk, and more than five is too many. For a 3-minute talk, plan two or three."
    ]},
    {h:"Group, label, order", body:[
      "*Exploring Public Speaking* (Chapter 6) describes organizing as three steps: **grouping** similar ideas, **labeling** each group clearly, and **ordering** the groups. Here is the method with a real pile of notes.",
      {ex:"Central idea: “If you are starting to run after 40, three habits will keep you running and free of injury.”\nNotes (in the order they came): good shoes · start with walk–run intervals · rest days · warm-up walk · join a group · run slowly enough to talk · sleep · app to track runs · stretch after · friend to run with.\nGroup 1 (pace): walk–run intervals · run slowly enough to talk · warm-up walk.\nGroup 2 (recovery): rest days · sleep · stretch after.\nGroup 3 (company): join a group · friend to run with.\nLeft out: good shoes, the app (useful, but they don’t fit the three habits).\nLabels: 1. Start slower than you think. 2. Rest is part of training. 3. Run with other people.\nOrder: the first run, then the first week, then the long term.", label:"Example: Ren’s notes for a running club talk"},
      "Ren left out two good ideas. That is normal. *Exploring Public Speaking* notes that information that fits no group may not belong in the talk at all."
    ]},
    {h:"What makes a good main point", body:[
      "A [[main-point|main point]] is one of the two or three big ideas that support your central idea. Good main points share four features.",
      {table:[["Feature","Weak","Better"],["A full sentence","“Prices”","“Second-hand furniture costs a quarter of the price of new.”"],["Separate, not overlapping","“Saves money” and “Is cheaper”","“Saves money” and “Saves time”"],["About equal in weight","Two big reasons and “Rehearsals are on Thursday”","Three reasons of similar size"],["Parallel wording","“Rest days.” “You should stretch.” “Running with friends is fun.”","“Start slower.” “Rest more.” “Run with others.”"]]},
      "The textbook gives one more warning: don’t write main points as reminders to yourself, such as “Talk about the health department”. Write the point itself: “The health department offers free checks for low-income residents.” Then you know exactly what you will say."
    ]},
    {h:"Group the notes", body:[
      {h:"Your turn 1"},
      "Tomasz has written notes for a 3-minute talk to new members of an international students’ club. His central idea: “You can settle into a new city on a small budget if you plan your home, your travel and your friendships.” In your notes, put the nine items into **three groups**, then write each group’s label as a **full sentence**.",
      {ex:"shared apartment · monthly bus pass · library card · second-hand furniture apps · cycling · language exchange meetups · volunteer groups · check if bills are included in the rent · walking to explore the area", label:"Your turn 1: Tomasz’s notes"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Home: shared apartment · second-hand furniture apps · check if bills are included in the rent.\nMain point: “Share a home and furnish it second-hand.”\n\nTravel: monthly bus pass · cycling · walking to explore the area.\nMain point: “Choose one cheap way to get around and use it every day.”\n\nFriendships: language exchange meetups · volunteer groups · library card (free events and clubs).\nMain point: “Make friends through free groups, not expensive nights out.”", label:"Model answer to Your turn 1"},
      "The library card could also go with travel or home if you explain why. What matters is that each group has one clear idea, the groups don’t overlap, and each label says the point instead of only naming it."
    ]},
    {h:"Support for each point", body:[
      "A main point on its own is only a claim. Listeners believe it and remember it when you support it. *Exploring Public Speaking* (Chapter 7) describes several kinds of support:",
      {list:["**An example:** one real case. “My bus pass costs less than four taxi rides.”","**A short story:** something that happened, with a person and a moment.","**A number:** one fact or statistic, from a source you can name.","**A comparison:** “It’s like a supermarket checkout, but for books.”","**A quotation or testimony:** the words of someone who knows."]},
      "In a 3-minute talk, each point has about 45 seconds: one clear sentence, one piece of support, and one line on why it matters to the listeners.",
      {ex:"“Second, rest is part of training. When I started, I ran every day for two weeks, and then my knee hurt for a month. Now I run three days a week, and I haven’t missed a week since. The rest days are when your body gets stronger.”", label:"Example: one main point in about 25 seconds"},
      "Ren’s point has a claim, a short story and a reason. A full 45 seconds would allow one more detail or a second short example."
    ]},
    {h:"Fix the main points", body:[
      {h:"Your turn 2"},
      "Gabriela’s central idea: “Our community choir is a good way to spend Thursday evenings.” Her main points have problems. In your notes, name each problem, then write three main points that are full sentences, separate, about equal in weight and parallel.",
      {ex:"1. “Singing.”\n2. “You make friends and you also learn about music and it’s cheap.”\n3. “Rehearsals are on Thursday at 7:30 in the school hall.”", label:"Your turn 2: Gabriela’s main points"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Problems:** point 1 is only a label. Point 2 packs three ideas into one. Point 3 is a detail, not a point, and it is much smaller than the others.",
      {ex:"1. “You’ll feel better after singing for an hour.”\n2. “You’ll make friends from all over town.”\n3. “You’ll learn to read music for free.”", label:"Model answer to Your turn 2"},
      "All three start with “You’ll” and give a benefit, so they are parallel and easy to remember. The time and place can go in the closing, as part of the invitation."
    ]},
    {h:"Say your points", body:[
      "Now say a central idea and its main points out loud. Speaking them shows you whether they are clear and separate.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u8-l4-s1", textLabel:"Your card", t:"Your turn 3: central idea and main points", prompt:"Choose one topic from the card. In about 60 seconds, say your central idea, then two or three main points as full sentences that don’t overlap, each with one example.", seconds:60, text:"**Choose one topic.**\n\n**A.** Three ways to make a long commute better\n\n**B.** Why a library card is worth having\n\n**C.** How to prepare for a job interview in one evening\n\n**Say, in about 60 seconds:**\n\nYour central idea, in one sentence.\n\nTwo or three main points, each as a full sentence.\n\nOne example for each point.\n\nMake sure the points don’t overlap.", rubric:["I said my central idea in one sentence first","I gave two or three main points","Each main point was a full sentence, not just a word","Each point had one example","The points didn’t overlap","The take was about 60 seconds"], model:"A library card gives you three things for free: books, a quiet place to work, and classes."},
      "Play it back. Could a listener write your points down after one hearing? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“A library card gives you three things for free: books, a quiet place to work, and classes.\nFirst, you can borrow books, e-books and audiobooks. I listen to an audiobook on my phone every morning on the bus, and I haven’t paid for one in a year.\nSecond, you get a quiet place to work. When my apartment is noisy, I go to the library and use a desk and free Wi-Fi for the afternoon.\nThird, you can join free classes. Our library runs a coding club and a conversation group every week. Last spring, I joined the conversation group, and now I meet the same six people every Thursday evening.\nSo if you don’t have a card yet, it costs nothing to get one, and it takes about five minutes at the front desk.”", label:"Model answer to Your turn 3 (about 60 seconds)"},
      "Notice that the central idea already previews the three points. Each point starts with a signpost (“First”, “Second”, “Third”), states the point in one sentence and gives one personal example."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Six or seven main points in a short talk","Plan two or three; put the rest inside them or leave them out"],["Points that are only labels: “Prices”","Write full sentences that say the point"],["Two points that say the same thing","Make each point a different idea"],["One big point and one tiny one","Give the points about equal weight and time"],["A point with no support","Give each point one example, story, number or comparison"]]}
    ]},
    {h:"Key words", body:[
      {terms:["main-point","chunking","working-memory"]}
    ]}
   ],
   try:[
    {id:"a1u8-l4-x1", after:0, type:"mcq", q:"Mina’s 3-minute talk gives twelve separate tips, with no groups. What will most listeners probably do?", options:[
      {t:"Remember all twelve, as long as she speaks slowly and clearly", why:"If Mina speaks slowly, people can follow her better, but their working memory still can’t hold twelve tips."},
      {t:"Remember only a few, because listeners hold about four chunks at once", ok:true, why:"If Mina puts the twelve tips into two or three groups, listeners can keep them as a few chunks."},
      {t:"Remember about seven, the famous “seven, plus or minus two”", why:"Later research, such as Cowan’s 2001 review, suggests that the limit is lower, at about four chunks."},
      {t:"Remember them all, because tips are easy", why:"Easy tips take up space too, and every review of working memory finds a limit."}]},
    {id:"a1u8-l4-x2", after:0, type:"mcq", q:"Ama has 3 minutes at a staff meeting. How many main points should she plan?", options:[
      {t:"Five or six, to cover everything", why:"Five or six points are too many for 3 minutes, and listeners will remember few of them."},
      {t:"Ten, quickly", why:"Listeners don’t remember more because you speak faster."},
      {t:"None: just talk", why:"Listeners need points so that they can follow the talk."},
      {t:"Two or three", ok:true, why:"In a short talk, there’s time for two or three points with support."}]},
    {id:"a1u8-l4-x3", after:1, type:"order", q:"Put the steps for turning notes into main points in order.", items:[
      {t:"Collect all your ideas", why:"Write everything down first, so that you can see all your ideas."},
      {t:"Group similar ideas together", why:"The groups become the chunks that listeners can remember."},
      {t:"Label each group with a full sentence", why:"The sentence that names a group becomes your main point."},
      {t:"Decide the order of the groups", why:"Once you have your points, choose which one comes first."}]},
    {id:"a1u8-l4-x4", after:2, type:"sort", q:"Is each one a good main point, or a weak one?", buckets:["Good main point","Weak main point"], items:[
      {t:"“A ten-minute walk after lunch helps you focus in the afternoon.”", b:0, why:"The sentence is complete, and it has one clear idea."},
      {t:"“Talk about walking.”", b:1, why:"The speaker is reminding themselves to talk about walking, but the point is missing."},
      {t:"“Walking.”", b:1, why:"One word is only a label. Listeners don’t learn what the speaker wants to say about walking."},
      {t:"“Walking with a coworker turns exercise into a chat.”", b:0, why:"The sentence is complete, and listeners can see the benefit."},
      {t:"“Walking is good and also cycling and swimming are good too.”", b:1, why:"Walking, cycling and swimming are several ideas in one sentence."},
      {t:"“A short walk is free and needs no special clothes.”", b:0, why:"The sentence has one clear point, and the speaker can easily support it."}]},
    {id:"a1u8-l4-x5", after:2, type:"mcq", q:"Leo’s talk praises a retiring nurse. Which main point is much smaller than the others and should be replaced?", options:[
      {t:"“She trained over a hundred new nurses.”", why:"Training over a hundred nurses is a big contribution, so this point is as important as the others."},
      {t:"“She once fixed the staff room kettle.”", ok:true, why:"It was kind to fix the kettle, but that’s tiny next to the other two points. Leo could use it as a short detail inside another point."},
      {t:"“She started the night-shift support group.”", why:"Starting a support group is a big contribution."},
      {t:"None: all three are equal", why:"Compare the three points again. One of them is much smaller."}]},
    {id:"a1u8-l4-x6", after:2, type:"mcq", q:"Which set of main points uses parallel wording?", options:[
      {t:"“Plan your meals.” “Shop with a list.” “Freeze your leftovers.”", ok:true, why:"Each point starts with a verb and has the same form, so the set is easy to remember."},
      {t:"“Plan your meals.” “Shopping lists are useful.” “I freeze leftovers.”", why:"The three sentences have three different forms."},
      {t:"“Meals.” “Lists.” “Freezing leftover food so that it doesn’t get thrown away at the end of the week.”", why:"Two points are one-word labels, and the third is very long."},
      {t:"“Planning meals is good.” “Lists.” “You should freeze leftovers.”", why:"There’s a sentence, a label and a piece of advice, so the forms don’t match."}]},
    {id:"a1u8-l4-x7", after:5, type:"match", q:"Match each piece of support to its kind.", pairs:[
      ["“Last winter our pipes froze, and the repair took three days.”","A short story","The speaker tells what happened to them at a certain time."],
      ["“The city’s report says 40 percent of the water is lost through leaks.”","A number from a named source","Listeners can look for this number in the city’s report."],
      ["“A leaking faucet is like a coin dropping into a drain every minute.”","A comparison","Listeners know how a coin drops, so they can imagine the leak."],
      ["“As our plumber told me, ‘Most leaks start small.’”","A quotation","The speaker repeats the plumber’s own words."]]},
    {id:"a1u8-l4-x8", after:5, type:"mcq", q:"In a 3-minute talk, what fits best in one main point?", options:[
      {t:"Every fact you found during your research on the topic, so that nothing is missed", why:"A main point lasts about 45 seconds, and all your facts won’t fit in that time."},
      {t:"Only the point, with no support", why:"Without any support, listeners don’t have a reason to believe the point or remember it."},
      {t:"One clear sentence, one piece of support and why it matters to listeners", ok:true, why:"You can say all three in about 45 seconds."},
      {t:"Three stories", why:"Three stories would take most of the talk."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Turn notes into main points", how:["For a real talk, report or meeting contribution, list all your ideas first.","Group them into two or three groups and label each with a full sentence.","Give each point one example, story, number or comparison."]},
     {t:"Count the points you hear", how:["In a talk, video or meeting, count how many main points the speaker made.","Could you remember them an hour later? Were they separate and balanced?"]},
     {t:"Reflect", how:["Did I plan two or three points, not more?","Was each point a full sentence?","Did each point have support?"]}
   ], proof:"A set of two or three main points with support for a real situation, and notes on one talk you heard."},
   read:[{book:"eps", where:"Chapter 6 “Organizing and Outlining Your Speech”, Section 6.1 “Why We Need Organization in Speeches”", note:"Grouping, labeling and ordering, and why audiences need few main points."},{book:"eps", where:"Chapter 7 “Supporting Your Speech Ideas”, Section 7.2 “Types of Supporting Materials”", note:"Optional. Examples, stories, definitions, statistics and testimony."}]
  },
  /* ===================== LESSON 5 · Patterns that organize a talk ===================== */
  {id:"a1u8-l5", title:"Patterns that organize a talk", minutes:65,
   hook:{q:"You want the school board to pay for music lessons. According to *Exploring Public Speaking*, which order usually works better?", options:["The problem first, then the solution","The solution first, then the problem","Only the solution, because the board members are busy people and already know the problem","Only the problem, so they find their own solution"], answer:0,
     reveal:"**The problem first.** The authors explain that listeners are more motivated when you start with a need or a problem in their lives. A solution given first has no context, so it is hard to care about. “Problem, then solution” is one of several standard patterns for ordering main points. This lesson shows six that cover most everyday talks."},
   goals:[
     "Explain what an organizational pattern does for listeners",
     "Recognize and use time order, place, topics, comparison, cause and effect, and problem and solution",
     "Answer a question in a short, clear shape with PREP",
     "Choose a pattern that fits the purpose of a talk"
   ],
   learn:[
    {h:"What a pattern does", body:[
      {lead:"Once you have two or three main points, you need an order for them."},
      "An [[organizational-pattern|organizational pattern]] is a standard way of ordering main points. Listeners know these shapes from everyday life, so a familiar pattern helps them predict what comes next. *Exploring Public Speaking* (Chapter 6) describes chronological, spatial, topical, cause–effect and problem–solution patterns. *Stand up, Speak out* (Chapter 10) adds comparison–contrast and a few others.",
      {table:[["Pattern","Good for"],["Time order (chronological)","Steps, instructions, events, project updates"],["Place (spatial)","Tours, maps, buildings, regions"],["Topics (topical)","Types, parts or reasons"],["Comparison","Two options or ideas side by side"],["Cause and effect","Why something happens, or what it leads to"],["Problem and solution","Proposals and requests for action"]]},
      "The pattern should come from your purpose. You don’t choose a pattern first and then fit the talk into it."
    ]},
    {h:"Time and place", body:[
      "The [[chronological-pattern|chronological pattern]] puts main points in time order: first, next, last. It suits instructions, a history, a story or a project update (past, present, future). *Exploring Public Speaking* warns against a long list of steps. Group twenty small steps into three or four stages instead.",
      {ex:"Central idea: “A home move goes smoothly if you plan three stages.”\n1. Two weeks before: book the van, collect boxes, tell your bank and doctor.\n2. Moving day: pack a box of essentials, label every box by room.\n3. The first week: unpack the kitchen first, then meet the neighbors.", label:"Example: time order"},
      "The spatial pattern orders points by place: north to south, floor by floor, left to right. A tour guide uses it. So does a nurse explaining the parts of a new ward. Move in one direction; don’t jump around."
    ]},
    {h:"Topics and comparisons", body:[
      "The [[topical-pattern|topical pattern]] divides a subject into types, parts or reasons. *Exploring Public Speaking* calls it the most all-purpose pattern. Three reasons to volunteer, three kinds of tickets, the four parts of a good apology: all topical.",
      "When the points are reasons, the textbook suggests putting the strongest one last, so the talk builds to its best point.",
      "The [[compare-contrast-pattern|comparison pattern]] puts two things side by side to show how they are alike or different. *Stand up, Speak out* notes that it fits two main points easily, sometimes with a third point of background. It is useful when a group must decide.",
      {ex:"Central idea: “For our team trip, the train is a better choice than renting cars.”\n1. Cars give us freedom, but they cost more and someone must drive.\n2. The train is cheaper, and everyone can rest or talk on the way.\n3. So, let’s book the 8:15 train.", label:"Example: comparison with a recommendation"}
    ]},
    {h:"Causes, problems and solutions", body:[
      "The [[cause-effect-pattern|cause–effect pattern]] explains why something happens or what it leads to. *Exploring Public Speaking* gives a clue: if your purpose uses words like causes, origins or roots, the talk is about causes. If it uses effects, results or consequences, it is about effects.",
      "The [[problem-solution-pattern|problem–solution pattern]] describes a problem and then a way to solve it. A longer version adds the cause in the middle: problem, cause, solution. You can’t really solve a problem until you know what causes it.",
      {ex:"Central idea: “Free water bottles at the front desk could end our plastic cup problem.”\n1. Problem: we use about 600 plastic cups a week, and most go in the trash after one use.\n2. Cause: there is no easy way to refill your own bottle.\n3. Solution: a refill station and free bottles for staff. Can we try it for one month?", label:"Example: problem, cause, solution"},
      "Persuasive talks often use this pattern. Unit 10 shows a longer version, Monroe’s motivated sequence, which adds steps for picturing the result and for action."
    ]},
    {h:"Name the pattern", body:[
      {h:"Your turn 1"},
      "Each outline below shows the main points of a short talk. In your notes, name the pattern of each one.",
      {ex:"1. Before the storm: charge your phone, fill water bottles. · During it: stay inside, away from windows. · After it: check on neighbors, report damage.\n2. The ground floor has the reception and café. · The second floor has the meeting rooms. · The top floor has the quiet library.\n3. Many families throw away food they bought and never used. · A weekly meal plan cuts that waste. · Try planning just three dinners next week.\n4. Renting a car gives us freedom, but it costs more. · The train is cheaper, but less flexible. · For this trip, the train is the better choice.\n5. Kindness at work builds trust. · It makes hard news easier to hear. · It spreads: people copy it.\n6. Heavy rain filled the river. · The old drains couldn’t take the water. · The low streets flooded.", label:"Your turn 1: six outlines"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:[
        "**Time order:** before, during, after.",
        "**Place:** floor by floor, from the bottom up.",
        "**Problem and solution,** with a call to action at the end.",
        "**Comparison,** ending with a recommendation.",
        "**Topics:** three reasons, with the widest effect last.",
        "**Cause and effect:** a chain of causes that ends in the effect."
      ]},
      "Some outlines could fit two names. Outline 6 is also in time order, because causes come before effects. What matters is that the order is clear and fits the purpose."
    ]},
    {h:"PREP: a short answer with a shape", body:[
      "Many short contributions are not full talks: an answer in a meeting, a comment in a class, a question in an interview. For these, a four-step pattern called [[prep-pattern|PREP]] is common in business-speaking courses. The open textbook *Business Communication Skills for Managers* (Lumen Learning) teaches it as **Point, Reason, Example, Point**.",
      {ol:["**Point:** your answer or opinion, first.","**Reason:** say why.","**Example:** one example, story or fact.","**Point:** your point again, often with a next step."]},
      {ex:"Question: “Should our team move the weekly meeting from Monday morning to Tuesday morning?”\nPoint: “I think we should move it to Tuesday.”\nReason: “On Monday mornings, most of us are still catching up on weekend emails, so we miss the latest news.”\nExample: “Last Monday, we spent ten minutes on a delivery problem that a customer had already solved by email on Sunday night.”\nPoint: “So Tuesday would give us a shorter, more useful meeting. Could we try it for a month?”", label:"Example: a PREP answer in about 40 seconds"},
      "PREP puts the point at both ends, so listeners hear it first and remember it last."
    ]},
    {h:"Choosing a pattern", body:[
      "Look at your purpose sentence. Its words often point to a pattern:",
      {table:[["If your purpose says…","Try"],["“how to”, “steps”, “stages”, “what happened”","Time order"],["“types of”, “parts of”, “reasons for”","Topics"],["“which is better”, “A or B”","Comparison"],["“why it happens” (explaining), “what it leads to”","Cause and effect"],["“we should”, “why we must” (arguing), “please”, “let’s”","Problem and solution"],["A quick answer to one question","PREP"]]},
      "Remember the “why” check from lesson 1. “Why the river floods” explains, so the talk informs, and cause and effect fits. “Why we must fix the drains” argues for a position, so the talk persuades, and problem and solution usually fits better.",
      "Patterns can also mix. *Exploring Public Speaking* notes that the main points may follow one pattern while the details inside a point follow another. A problem–solution talk can describe the solution in time order, for example."
    ]},
    {h:"Pick a pattern", body:[
      {h:"Your turn 2"},
      "In your notes, choose a pattern for each situation and give a short reason. Then write two or three main points for situation (c).",
      {ex:"a) Explaining to new staff how to close the café at night.\nb) Helping your family choose between two phone plans.\nc) Telling the residents of your building why the elevator keeps breaking down, and what will happen next.\nd) Introducing three local hiking trails at a walking club.", label:"Your turn 2: four situations"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"a) Time order: closing is a series of steps.\nb) Comparison: two options side by side, then a choice.\nc) Problem, cause, solution: residents want to know why and what next.\nd) Topics (three trails), or place if you order them from north to south.\n\nMain points for (c):\n1. “The elevator has stopped working four times since June.”\n2. “The cause is the old control panel, which is thirty years old.”\n3. “The new panel will be fitted on May 12, and the elevator will be closed for two days.”", label:"Model answer to Your turn 2"},
      "Your reasons may differ, especially for (d). Any pattern works if it fits the purpose and the listeners can follow it."
    ]},
    {h:"Answer with PREP", body:[
      "Now use PREP out loud. Choose a side, even if you could argue both. This is practice, not a vote.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u8-l5-s1", textLabel:"Your card", t:"Your turn 3: a PREP answer", prompt:"Choose one question from the card and answer it with PREP in about 45 seconds: your point first, one reason, one example, then your point again.", seconds:45, text:"**Choose one question and answer it with PREP.**\n\n**A.** “Should our club meet online or in person this winter?”\n\n**B.** “Should students put their phones away during lunch breaks at school?”\n\n**C.** “Is it better to learn a language with an app or in a class?”\n\n**P**oint: your answer first.\n\n**R**eason: say why.\n\n**E**xample: one example, story or fact.\n\n**P**oint: your answer again, with a next step if you can.\n\nSpeak for about 45 seconds.", rubric:["My first sentence gave my point","I gave one clear reason","I gave one example, story or fact","My last sentence repeated my point","The answer was about 45 seconds"], model:"I think our club should meet in person this winter, at least twice a month."},
      "Play it back. Could a listener say your point after hearing only your first sentence? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Point: “I think our club should meet in person this winter, at least twice a month.”\nReason: “Our online meetings are shorter, and fewer people speak. It’s hard to have a real discussion when half the cameras are off and people are on mute.”\nExample: “In October, we met online, and only four of the twelve members said anything. At the November meeting in the library, everyone joined in, and we stayed an extra half hour because nobody wanted to stop.”\nPoint: “So let’s meet in person twice a month, and keep one online meeting for people who can’t travel.”", label:"Model answer to Your turn 3 (about 45 seconds)"},
      "The model gives the point in the first sentence and again at the end, with a next step that answers the other side fairly. If your take started with a long background, record it again and start with the point."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["No clear order: points in the order you thought of them","Choose a pattern that fits the purpose"],["A list of twenty steps","Group the steps into three or four stages"],["Solution first, problem later","Put the problem first, so the solution makes sense"],["A short answer that starts with long background","Use PREP and give your point first"],["Jumping between places in a spatial talk","Move in one direction"]]}
    ]},
    {h:"Key words", body:[
      {terms:["organizational-pattern","chronological-pattern","topical-pattern","compare-contrast-pattern","cause-effect-pattern","problem-solution-pattern","prep-pattern"]}
    ]}
   ],
   try:[
    {id:"a1u8-l5-x1", after:0, type:"mcq", q:"How does a familiar pattern help listeners?", options:[
      {t:"It makes the talk shorter", why:"A pattern puts the points in order, but the talk can still be long or short."},
      {t:"It means you don’t need a central idea", why:"The pattern only orders your points. You still need a central idea."},
      {t:"It replaces examples", why:"Each point still needs support, such as an example."},
      {t:"It lets them predict what comes next, so they can follow", ok:true, why:"Listeners already know these patterns, so it’s easier for them to keep the structure in mind."}]},
    {id:"a1u8-l5-x2", after:1, type:"mcq", q:"Which talk needs the chronological pattern most?", options:[
      {t:"Three reasons to visit the city museum this summer with your children", why:"Three reasons fit the topical pattern better."},
      {t:"Explaining how to set up a new phone, step by step", ok:true, why:"People have to do the steps in the right order, so the talk should follow it."},
      {t:"Choosing between two health insurance plans", why:"If you’re choosing between two plans, compare them."},
      {t:"A tour of the new office building", why:"A tour goes from place to place, so the spatial pattern fits better."}]},
    {id:"a1u8-l5-x3", after:2, type:"mcq", q:"Asha has three reasons for a later school start. One is much stronger than the others. Where does *Exploring Public Speaking* suggest putting it?", options:[
      {t:"First, so listeners hear it right away", why:"Asha could do this, but the textbook suggests building up to the strongest reason."},
      {t:"In the middle", why:"Listeners forget the middle most easily."},
      {t:"Last, so the talk builds to its strongest point", ok:true, why:"When the strongest point comes last, it’s called climax order."},
      {t:"Leave it out", why:"Asha shouldn’t leave out her strongest reason."}]},
    {id:"a1u8-l5-x4", after:3, type:"mcq", q:"A purpose sentence says: “After my talk, my classmates will know the effects of losing sleep before exams.” Which pattern does it point to?", options:[
      {t:"Cause and effect", ok:true, why:"The sentence says “effects,” so the talk will explain what losing sleep causes."},
      {t:"Comparison", why:"The sentence doesn’t compare two things."},
      {t:"Place", why:"The talk isn’t about different places."},
      {t:"PREP", why:"PREP fits a short answer better than a talk about effects."}]},
    {id:"a1u8-l5-x5", after:3, type:"order", q:"Put the main points of this problem–cause–solution talk in order.", items:[
      {t:"Our team misses about one deadline a month", why:"Listeners first need to know what the problem is."},
      {t:"Tasks are shared in long email threads, so some get lost", why:"Once people see the problem, explain where it comes from."},
      {t:"A shared task board would show every task and its owner", why:"The solution makes sense when listeners know the cause."},
      {t:"Let’s try one for the next project", why:"At the end, the speaker asks the team to do something."}]},
    {id:"a1u8-l5-x6", after:6, type:"order", q:"Put this PREP answer in order.", items:[
      {t:"“I’d choose the evening class over the app.”", why:"A PREP answer starts with the point."},
      {t:"“A teacher can correct my speaking, and an app can’t do that as well.”", why:"After the point, the speaker gives a reason for it."},
      {t:"“Last year my pronunciation got much clearer after just ten evening lessons.”", why:"The speaker’s own experience is the example."},
      {t:"“So for speaking, I’ll sign up for the class again in spring.”", why:"The speaker repeats the point and adds what they’ll do next."}]},
    {id:"a1u8-l5-x7", after:7, type:"match", q:"Match each purpose with the pattern that fits it best.", pairs:[
      ["How to apply for a library card, step by step","Time order","People have to do the steps one after another."],
      ["Which of two laptops our office should buy","Comparison","The office has two options, so put them side by side."],
      ["Why the river floods every spring","Cause and effect","The talk explains why the river floods."],
      ["Three kinds of volunteer work at the shelter","Topics","The three kinds of work are types of one subject."],
      ["Getting the town to fix a dangerous crossing","Problem and solution","The speaker wants the town to do something about a problem."]]},
    {id:"a1u8-l5-x8", after:6, type:"spot", q:"Tap the sentence that is the Example in this PREP answer.", ask:"the Example", parts:[
      {t:"“Yes, we should keep the Friday lunch.”", flag:false, why:"The speaker answers the question first, so this is the Point."}," ",
      {t:"“It’s the only time the whole team talks without an agenda.”", flag:false, why:"The speaker says why the lunch matters, so this is the Reason."}," ",
      {t:"“Last month, the idea for our new booking form came from a chat over lunch.”", flag:true, why:"The booking form is a real case that supports the reason."}," ",
      {t:"“So let’s keep it, even in busy weeks.”", flag:false, why:"The speaker repeats the first sentence in other words, so this is the Point again."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Use PREP in a meeting or class", how:["The next time someone asks your opinion, answer with your point first, one reason, one example and your point again.","Notice whether people respond to your point more quickly than usual."]},
     {t:"Name the pattern", how:["Listen to a short talk, news report or video.","Write its main points and name the pattern.","Was it a good choice for the purpose?"]},
     {t:"Reflect", how:["Did my pattern come from my purpose?","Did I put the problem before the solution?","In short answers, did I say my point first?"]}
   ], proof:"One PREP answer you used in real life, and the pattern of one talk you heard."},
   read:[{book:"eps", where:"Chapter 6 “Organizing and Outlining Your Speech”, Section 6.2 “Patterns of Organization”", note:"Chronological, spatial, topical, cause–effect, problem–solution and problem–cause–solution, with examples."},{book:"susso", where:"Chapter 10 “Creating the Body of a Speech”, Section 10.2 “Using Common Organizing Patterns”", note:"Optional. Adds comparison–contrast, biographical and psychological patterns."}]
  },
  /* ===================== LESSON 6 · Openings ===================== */
  {id:"a1u8-l6", title:"Openings that make people listen", minutes:60,
   hook:{q:"Which first sentence do public-speaking teachers most often warn against?", options:["“Last spring, our river rose two meters in a single night.”","“How many of you have been stuck on the bridge in a flood?”","“Hi, my name is Sam, and my talk today is about the river.”","“Everyone in this room lives less than a kilometer from the river.”"], answer:2,
     reveal:"**“Hi, my name is Sam, and my talk today is about the river.”** *Exploring Public Speaking* calls this the default opening of beginning speakers. It doesn’t catch attention, and the authors say it is what the brain does when nerves take over. The other three give listeners a reason to listen from the first sentence. If nobody introduces you, you can still say your name, but later, after the first line."},
   goals:[
     "List the jobs of an opening and plan its length",
     "Choose an attention-getter that is relevant, true and fits the listeners",
     "Link the attention-getter to your topic and preview your main points",
     "Start with a calm first five seconds, and check your body with a mirror, a friend or a second device"
   ],
   learn:[
    {h:"What an opening must do", body:[
      {lead:"The first sentences set the tone for everything after them."},
      "*Exploring Public Speaking* (Chapter 8) lists five jobs for an introduction, usually in this order:",
      {ol:["**Get attention** with an [[attention-getter]].","**Show credibility:** why you can speak about this.","**Build rapport:** a connection with these listeners.","**Give the topic and central idea.**","**Preview the main points** with a [[preview-statement|preview]]."]},
      "That sounds like a lot, but in a short talk each job can be one sentence, and some sentences do two jobs. The textbook suggests about 10 to 15 percent of the talk for the introduction. In a 3-minute talk, that is about 20 to 25 seconds.",
      {tip:"Write the opening last. The same textbook advises planning the body first, because “you cannot write an introduction if you do not know what you are introducing”."}
    ]},
    {h:"Ways to get attention", body:[
      "Here are common attention-getters, all for one talk: inviting neighbors to a free first-aid course at the community center.",
      {table:[["Kind","Example"],["A short story","“Last March, a man fell at our bus stop. Four of us stood there, and none of us knew what to do.”"],["A surprising fact you checked","“Our community center’s records show that only 3 of its 40 volunteers have first-aid training.”"],["A question","“Raise your hand if you’d know what to do if someone choked at dinner.”"],["A reference to the audience","“Everyone in this room looks after someone: a child, a parent, a customer.”"],["A quotation","“My grandmother used to say, ‘Help is what you can do, not what you wish you could do.’”"],["Humor","Use it only if it is kind, fits the topic and doesn’t depend on one culture’s jokes."]]},
      "A short story is often the strongest choice in a short talk. Keep it short, though: the textbook warns that a common mistake with stories is making them too long."
    ]},
    {h:"Choosing the right one", body:[
      "A good attention-getter passes four checks:",
      {list:["**Relevant:** it leads straight into your topic. A shocking line that has nothing to do with the talk confuses people.","**True:** a surprising fact must be correct, and you should say where it comes from. Famous quotations are often given to the wrong person, so check them too.","**Right for these listeners:** a TV show, a joke or a sports reference may mean nothing to some of them.","**Comfortable for you:** *Exploring Public Speaking* warns against a personal story so painful that you can’t speak calmly."]},
      {h:"Openings to avoid"},
      {list:["“My name is… and my talk is about…” as the first words.","Apologies: “Sorry, my English isn’t very good” or “I didn’t have time to prepare”. They lower expectations before you begin.","A dictionary definition, which the textbook calls pedantic: too formal and fussy.","A long warm-up: “So, um, okay, let me just say first that…”"]}
    ]},
    {h:"Example: before and after", body:[
      "Dmitri helps at a repair café, where volunteers fix broken things for free. He has 3 minutes to welcome new volunteers.",
      {ex:"Before: “Hi, um, I’m Dmitri. So, today I’m going to talk about the repair café. Sorry, I’m a bit nervous. So, the repair café is a place where people bring things that are broken…”\n\nAfter: “Last Saturday, a woman brought us a toaster that was older than me. Her mother had used it every morning for forty years. It took us twenty minutes to fix it, and she cried when it worked. That’s what we do here. I’ve volunteered for six years, and in the next three minutes I’ll tell you what a Saturday looks like, what you’ll fix, and how to ask for help.”", label:"Example: Dmitri’s opening"},
      "The new opening is about 25 seconds. The story gets attention. “That’s what we do here” links it to the topic. “Six years” shows credibility. The last sentence previews three points, so listeners know what is coming. His name can come from the person who introduces him, or right after the story."
    ]},
    {h:"Fix the openings", body:[
      {h:"Your turn 1"},
      "Each opening below has a problem. In your notes, name the problem and write a better opening of one or two sentences. You can invent details.",
      {ex:"a) A talk to coworkers about recycling at the office: “Hello, my name is Olga, and my talk is about recycling.”\nb) A talk at a parents’ meeting about a reading program: “Sorry, I didn’t have much time to prepare, so this won’t be very good.”\nc) A talk at a club about volunteering: “The dictionary defines ‘volunteer’ as ‘a person who freely offers to do something’.”", label:"Your turn 1: three weak openings"},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"a) Problem: it gives a name and a topic, but no reason to listen. Better: “Every week, our office throws away about four full bags of paper that could be recycled. I counted them on Friday.”\nb) Problem: an apology that lowers expectations. Better: “Ten minutes a night. That’s all it took for my son to go from hating books to asking for the next one.”\nc) Problem: a dictionary definition. Better: “Last year, the people in this room gave about 2,000 hours to our town. Here’s what one of those hours looked like.”", label:"Models for Your turn 1"},
      "Each new opening uses a fact, a story or a reference to the audience, and each one leads straight into the topic. Your facts may be different; in a real talk, check that any number you use is true."
    ]},
    {h:"After the attention-getter", body:[
      "The attention-getter opens the door. The next sentences take listeners through it:",
      {list:["**Link:** connect the attention-getter to the topic. “That’s why we started the course.”","**Why it matters to them:** “It could be your child, your neighbor or you.”","**Credibility, briefly:** “I’ve taught first aid for ten years.”","**Central idea and preview:** “The course is free, it takes three Saturday mornings, and you’ll learn what to do for choking, burns and while you wait for an ambulance.”"]},
      {warn:"**A myth to ignore.** You may hear that people now have an attention span of eight seconds, “shorter than a goldfish”, or that listeners always stop paying attention after ten minutes. Neither claim has good evidence. Neil Bradbury (2016) looked for the research behind the ten-minute claim. The most-quoted source hardly measured attention, and later studies had weak methods. Teachers mattered more than the format of the class. The eight-second figure came from a 2015 Microsoft Canada marketing report, which took it from a statistics website. Nobody has found a study behind it. A good opening matters because it tells listeners what to expect, not because their attention will run out."}
    ]},
    {h:"Label the opening", body:[
      {h:"Your turn 2"},
      "Read Mai’s opening for a 3-minute talk at a staff meeting. In your notes, write which sentence (1 to 5) does each job: **attention-getter**, **link to the topic**, **credibility**, **central idea**, **preview**.",
      {ex:"(1) “Last month, I sent the same question to three different departments and got three different answers. (2) Maybe that has happened to you too. (3) I’ve worked on the help desk for four years, so I see this every day. (4) A shared answers page would save all of us time. (5) I’ll show you what it looks like, how we keep it up to date, and how you can add to it.”", label:"Your turn 2: Mai’s opening"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {list:["**Attention-getter:** sentence 1, a short personal story.","**Link to the topic:** sentence 2. It connects the story to the listeners and builds rapport.","**Credibility:** sentence 3.","**Central idea:** sentence 4.","**Preview:** sentence 5, with three points."]},
      "Five jobs in five sentences, in about 25 seconds. Notice that Mai never says “My talk is about…”. Sentence 4 tells listeners the topic and the message at the same time."
    ]},
    {h:"The first five seconds", body:[
      "Listeners also notice how you start. *Exploring Public Speaking* advises: don’t start talking while you walk to the front. Reach your spot, pause, smile, and then begin. Use that pause to look at the listeners and take a breath. The textbook also warns against talking too fast at the start: let people get used to your voice.",
      "Online, the same pause works: look at the camera lens, not the screen, for your first sentence (see {{on-camera-presence}}).",
      "**The Speaking Lab records sound only.** It can’t show your body. Record your take first. Then check the body with a mirror, a friend or a second device: stand up and say your first sentence again. Did you stop, look up and breathe before you spoke?"
    ]},
    {h:"Two openings, out loud", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u8-l6-s1", textLabel:"Your card", t:"Your turn 3: two openings", prompt:"Record two different openings for the talk on the card, about 25 seconds each. Pause for a breath before each one. Use a different kind of attention-getter each time, link it to the course, and preview the three main points on the card in one sentence. Don’t start with your name or “My talk is about…”. That is about 50 seconds in total.", seconds:50, text:"**The talk:** inviting your neighbors to a free first-aid course at the community center.\n\n**The three main points of the talk:**\n\n1. It’s free, with 12 places.\n\n2. It takes three Saturday mornings in April, from 9 to 12.\n\n3. You learn what to do for choking, burns, and while you wait for an ambulance.\n\n**One more fact you can use:** you leave with a certificate.\n\n**Opening A, about 25 seconds:** start with a short story or a question.\n\n**Opening B, about 25 seconds:** start with a fact from this card or a reference to the audience.\n\nIn each one, take a breath first, link to the course, and use one sentence that previews the three main points.", rubric:["I paused for a breath before each opening","Neither opening started with my name or “My talk is about…”","The two openings used two different kinds of attention-getter","Each opening linked its attention-getter to the course","Each opening previewed the three main points in one sentence","Each opening was about 25 seconds"], model:"Raise your hand if you’d know what to do if someone choked at dinner."},
      "Play it back and check off the rubric. Then do the body check: stand up and give one opening again at a mirror, to a friend or to a second device. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Opening A: “Raise your hand if you’d know what to do if someone choked at dinner. … Most of us wouldn’t. That’s why the community center is running a first-aid course. It’s free, it takes three Saturday mornings in April, and you’ll learn what to do for choking, for burns, and while you wait for an ambulance.”\n\nOpening B: “Everyone here looks after someone: a child, a parent, a customer. The next time one of them needs help, you can be ready. Our first-aid course is free, with twelve places, it takes three Saturday mornings in April, and it covers choking, burns and the minutes before an ambulance comes.”", label:"Model answer to Your turn 3 (about 50 seconds)"},
      "In Opening A, the “…” shows a short pause after the question, so listeners can think. Both openings move from the attention-getter to the course in one sentence. Both end with one sentence that previews the three main points: it’s free, it takes three Saturday mornings, and what you learn. You will close this same talk in lesson 8."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting with “My name is… and my talk is about…”","Start with a story, question, fact or reference to the audience"],["Apologizing before you begin","Start with the content; let listeners judge"],["A long story at the start","Keep it to two or three sentences"],["An attention-getter that has no link to the topic","Choose one that leads straight into the talk"],["Talking while walking to the front","Arrive, stop, look, breathe, then speak"]]}
    ]},
    {h:"Key words", body:[
      {terms:["attention-getter","preview-statement"]}
    ]}
   ],
   try:[
    {id:"a1u8-l6-x1", after:0, type:"mcq", q:"A common guide gives the opening 10 to 15 percent of a talk. About how long should the opening of a 3-minute talk be?", options:[
      {t:"About 5 seconds", why:"In 5 seconds, you can’t even get people’s attention and give a preview."},
      {t:"About one minute, so listeners get to know you", why:"One minute is a third of the talk, so there would be too little time for the main points."},
      {t:"It doesn’t matter", why:"If the opening is long, there’s less time for the main points."},
      {t:"About 20 to 25 seconds", ok:true, why:"The talk has 180 seconds, and 10 to 15 percent of that is 18 to 27 seconds."}]},
    {id:"a1u8-l6-x2", after:1, type:"match", q:"Match each opening line with its kind of attention-getter.", pairs:[
      ["“Two years ago, I failed my driving test in four minutes.”","A short story","The speaker tells about a moment from their own life."],
      ["“How many of you checked your phone before breakfast today?”","A question","The question makes listeners think, or even answer."],
      ["“According to the town library, loans of e-books doubled last year.”","A fact with a source","The speaker gives a number and says where it comes from."],
      ["“As parents, you all know the bedtime battle.”","A reference to the audience","The speaker says what everyone in the audience has in common."]]},
    {id:"a1u8-l6-x3", after:2, type:"mcq", q:"Lin is nervous about speaking English and will talk about new recycling bins at work. Which first sentence is the best choice?", options:[
      {t:"“Sorry, my English isn’t very good, so please be patient with me today.”", why:"If Lin apologizes first, people expect less before she has even started."},
      {t:"“Our office filled forty bags of trash last week.”", ok:true, why:"The English is simple, and the short, clear fact leads into her topic."},
      {t:"“Hello. I’m Lin, and my talk is about our new recycling bins.”", why:"Many talks start this way, and listeners don’t get a reason to listen."},
      {t:"“Before I start, I’d just like to say a few words about why I was asked to speak.”", why:"Lin would only be warming up, and listeners would have to wait for the content."}]},
    {id:"a1u8-l6-x4", after:2, type:"mcq", q:"Paulo wants to open with a surprising statistic he found on social media. What should he do first?", options:[
      {t:"Check it in a reliable source and say where it comes from", ok:true, why:"The number has to be true, and listeners trust it more if Paulo names the source."},
      {t:"Use it as it is: surprising numbers get attention", why:"If the number is false, Paulo misleads his listeners, and they’ll trust him less."},
      {t:"Make the number bigger so the opening is stronger", why:"It’s dishonest to change a number."},
      {t:"Say “I read somewhere that…”", why:"“Somewhere” doesn’t tell listeners where they could check the claim."}]},
    {id:"a1u8-l6-x5", after:2, type:"sort", q:"Hamid will welcome new nurses on their first day. Is each opening a good choice or a weak one?", buckets:["Good choice","Weak choice"], items:[
      {t:"“Twenty years ago, I stood where you are, and I was terrified.”", b:0, why:"The short story fits the first day, and the new nurses will feel that Hamid understands them."},
      {t:"“My name is Hamid, and today I’m going to talk about the hospital.”", b:1, why:"Many talks start like this, and the nurses don’t get a reason to listen."},
      {t:"“Sorry, I only found out this morning that I had to speak.”", b:1, why:"After an apology, the nurses will expect less from the talk."},
      {t:"“By Friday, every one of you will have helped a patient.”", b:0, why:"Hamid talks about the nurses themselves and what they’ll do this week."},
      {t:"“The dictionary says a nurse is a person trained to care for the sick.”", b:1, why:"The nurses already know what a nurse is."},
      {t:"“Who here has a nurse in the family?”", b:0, why:"The nurses can answer from their own lives, so the question brings them closer to Hamid."}]},
    {id:"a1u8-l6-x6", after:6, type:"mcq", q:"Which sentence is a preview statement?", options:[
      {t:"“Last month I lost my wallet on the train.”", why:"A short story like this gets attention. It doesn’t say what the talk will cover."},
      {t:"“I’ve worked at the station for five years.”", why:"The speaker shows why listeners can trust them."},
      {t:"“I’ll cover where to report a loss, what to bring and how long it takes.”", ok:true, why:"Listeners hear the three main points in order."},
      {t:"“Losing something is stressful, and many of you have felt that too.”", why:"The speaker shows that they understand the listeners. That builds rapport."}]},
    {id:"a1u8-l6-x7", after:6, type:"mcq", q:"What did Neil Bradbury (2016) find when he looked for research behind the claim that attention falls after ten to fifteen minutes in a lecture?", options:[
      {t:"Strong proof that attention ends at exactly ten minutes for every listener", why:"Bradbury found the opposite. The evidence for the claim was weak."},
      {t:"Proof that attention lasts eight seconds", why:"Nobody has found a study behind the eight-second figure."},
      {t:"That lectures should never be longer than five minutes", why:"Bradbury didn’t recommend any length like this."},
      {t:"The evidence was weak, and teachers differed more than formats did", ok:true, why:"The source that people cite most hardly discussed attention at all."}]},
    {id:"a1u8-l6-x8", after:9, type:"mcq", q:"According to *Exploring Public Speaking*, when should you start speaking?", options:[
      {t:"While you walk to the front, to save time", why:"The textbook advises you not to speak while you’re walking."},
      {t:"After you reach your spot, pause and smile", ok:true, why:"If you start calmly, listeners have time to turn their attention to you."},
      {t:"Only after ten seconds of complete silence", why:"A short pause is enough."},
      {t:"Before the host finishes introducing you", why:"You’d cut off the host’s introduction."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Plan the first 20 seconds", how:["Before your next talk, toast, class presentation or meeting update, write two openings with two different attention-getters.","Choose the one that fits your listeners best, and check any fact in it."]},
     {t:"Listen to openings", how:["Notice the first sentence of three talks, videos or meetings this week.","Which ones made you want to keep listening, and why?"]},
     {t:"Reflect", how:["Did I avoid “My name is… and my talk is about…” and apologies?","Did I link the attention-getter to the topic and preview my points?","Did I stop and breathe before my first word?"]}
   ], proof:"Two written openings for a real situation, and notes on three openings you heard."},
   read:[{book:"eps", where:"Chapter 8 “Introductions and Conclusions”, sections 8.1 “General Guidelines for Introductions and Conclusions” and 8.2 “Structuring the Introduction”", note:"The five elements of an introduction and many kinds of attention-getter, with examples."}]
  },
  /* ===================== LESSON 7 · Signposts and transitions ===================== */
  {id:"a1u8-l7", title:"Signposts and transitions", minutes:55,
   hook:{q:"In a 2001 study, students watched a recorded lecture. Some versions included spoken organizing cues, such as “The second reason is…”. Which students learned the most right after the lecture?", options:["Those who heard no cues, so they had to concentrate harder","There was no difference between any of the groups of students in the study","Those who heard the cues but took no notes","Those who heard the cues and took notes"], answer:3,
     reveal:"**Those who heard the cues and took notes.** Scott Titsworth (2001) found that learning right after the lecture was greater when the lecture had organizing cues and students took notes. Spoken signals help listeners build a map of the talk. A reader has headings and paragraphs. A listener has only your words. This lesson shows the words that do that job."},
   goals:[
     "Name four kinds of connectives and what each one does",
     "Explain why spoken connectives need to be clearer than written ones",
     "Write connectives between the parts of a talk",
     "Speak a talk’s structure clearly, with a pause before each new point"
   ],
   learn:[
    {h:"A map for the ear", body:[
      {lead:"On a page, you can see where a new part starts. In a talk, you can only hear it."},
      "*Exploring Public Speaking* (Chapter 6) uses the word [[connective|connectives]] for the sentences that join the parts of a talk. They remind listeners where they have been, tell them where they are, and show what comes next. The textbook describes four main kinds:",
      {table:[["Kind","What it does","Example"],["[[internal-preview|Internal preview]]","Tells listeners what is coming in the next part","“In this next part, I’ll show you two ways to save on heating.”"],["Signpost","Shows exactly where they are, like a road sign","“First…” “The second step is…” “Finally…”"],["[[transition-statement|Transition]]","Moves from one main point to the next","“Now that we’ve seen why the bus is late, let’s look at what we can do.”"],["[[internal-summary|Internal summary]]","Sums up what has been covered so far","“So far: the cost, and the time it saves.”"]]},
      "The textbook also mentions bridging statements, which move listeners emotionally to the next step: “Is that what we want for our children? If not, what can we do?”"
    ]},
    {h:"Why speech needs more", body:[
      "In writing, a connective can be one word: “However,” or “Second,”. *Exploring Public Speaking* notes that in a talk, connectives often need to be a full sentence or two. You may feel that you are being too obvious. The authors say that overdoing it is less likely than you think, and that talks without connectives are hard to follow: new ideas seem to appear from nowhere.",
      "A changing slide is not a connective either. The same chapter warns that beginners often think, “The slide changed, so I don’t need a transition.” Listeners still need the words. (In the slides unit, a [[transition]] means a visual effect between slides. Here it means a sentence.)",
      {key:"Say where you are going, say where you are, and say where you have been."}
    ]},
    {h:"Example: with and without", body:[
      "Ngozi gives a 3-minute talk to parents about starting a compost bin at the school garden. Here is the middle of her talk, first without connectives, then with them.",
      {ex:"Without: “…Compost feeds the garden. The children can measure how fast it shrinks. It doesn’t smell if you mix it well. It costs about the price of two pizzas…”\n\nWith: “…**I’ll give you three reasons to start one this spring.** **First,** compost feeds the garden. … **That’s the garden. The second reason is the children:** they can measure how fast it shrinks. … **So it helps the soil and the lessons. But you may worry about one thing: the smell.** It doesn’t smell if you mix it well. … **My third reason is the cost:** it costs about the price of two pizzas.”", label:"Example: Ngozi’s middle part"},
      "Without connectives, the facts sound like a list. With them, listeners know there are three reasons, which one they are hearing, and how the parts fit together."
    ]},
    {h:"Label the connectives", body:[
      {h:"Your turn 1"},
      "Read part of Bilal’s talk about a new staff parking system. In your notes, label each sentence in bold (A to E) as an **internal preview**, a **signpost**, a **transition** or an **internal summary**. One kind is used twice.",
      {ex:"“(A) **Today I’ll explain where you can park, how to book a space, and what happens if you forget.** (B) **First, where to park.** The new lot is behind building C… (C) **Now that you know where to park, let’s look at how to book.** You open the app the night before… (D) **So far, then: park behind building C, and book the night before.** (E) **The last thing to cover is what happens if you forget.**”", label:"Your turn 1: Bilal’s parking talk"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {list:["**A: internal preview.** It lists the three parts before they start. (As the first one in a talk, it is also called the preview.)","**B: signpost.** “First” shows exactly where listeners are.","**C: transition.** It names the point just finished and the next one.","**D: internal summary.** It sums up what has been covered so far.","**E: signpost.** “The last thing” tells listeners this is the final point."]},
      "Sentence C is the most complete kind of transition: it looks back and forward in one sentence. Sentence D gives listeners who stopped paying attention a way back in."
    ]},
    {h:"Using connectives well", body:[
      "*Exploring Public Speaking* gives several pieces of advice:",
      {list:["**Connect, don’t add.** Connectives aren’t the place for new facts or evidence. Keep those for the main points.","**Vary them.** Don’t use “So…” before every sentence.","**Avoid fake questions.** “Now you’re probably asking, what about the second chamber? I’m glad you asked.” The audience didn’t ask. The textbook says this is usually annoying, not clever.","**Connect smaller parts too.** Short links between examples inside a point help as well."]},
      "Your voice is a connective too. A short pause before each new main point, and a slightly slower first sentence, tell listeners that a new part has started (see {{pauses-and-fillers}} and {{thought-groups-focus}}).",
      {h:"Useful phrases"},
      {list:["Preview: “I’ll cover three things: …” · “We’ll look at…, then…, and finally…”","Signpost: “First,…” · “The second reason is…” · “My last point is…”","Transition: “Now that we’ve seen…, let’s turn to…” · “That’s the cost. What about the time?”","Internal summary: “So far, we’ve seen…” · “So, two things to remember: … and …”"]}
    ]},
    {h:"Write the connectives", body:[
      {h:"Your turn 2"},
      "Here is the outline of a 3-minute talk. In your notes, write: (1) a preview, (2) a transition from point 1 to point 2, (3) a transition from point 2 to point 3, and (4) an internal summary just before the closing.",
      {ex:"Central idea: “You can cut your phone bill by a third without changing phones.”\nPoint 1: Check how much data you really use.\nPoint 2: Switch to a cheaper plan or provider.\nPoint 3: Use Wi-Fi for large downloads and video.", label:"Your turn 2: an outline"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Preview: “I’ll show you three steps: check your data, change your plan, and use Wi-Fi more.”\n2. Transition from point 1 to point 2: “Once you know how much data you use, the next step is to find a plan that fits it.”\n3. Transition from point 2 to point 3: “A cheaper plan is the big saving. The last step keeps it cheap: using Wi-Fi.”\n4. Internal summary: “So: check your data, change your plan, use Wi-Fi. Three steps, and a third off your bill.”", label:"Model answer to Your turn 2"},
      "Each transition names the point just finished and the next one. The summary repeats the three points in the same order and with the same key words as the preview, so listeners recognize them. Lesson 8 uses the same rule for the closing."
    ]},
    {h:"Speak the skeleton", body:[
      "Now speak a talk’s structure out loud. Say only the connectives and one sentence for each point. It is a fast way to test whether the structure is clear.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u8-l7-s1", textLabel:"Your card", t:"Your turn 3: the skeleton of a talk", prompt:"Use the outline on the card. Say a preview of all three points, then each point with a signpost or transition and one sentence of content. Use at least one transition that names both points. Pause before each new point. End with an internal summary. Speak for about 60 seconds.", seconds:60, text:"**Outline: “Three ways to sleep better after a night shift”**\n\n**Point 1:** Make the room dark and quiet. (Content idea: blackout curtains, earplugs.)\n\n**Point 2:** Keep the same sleep time every day. (Content idea: even on days off, if you can.)\n\n**Point 3:** Stop caffeine six hours before sleep. (Content idea: switch to water or decaf after midnight.)\n\n**Include:** a preview of all three points, a signpost or transition and one sentence for each point, at least one transition that names the last point and the next, a pause before each new point, and an internal summary at the end.", rubric:["My preview named all three points","Each point started with a signpost or a transition","At least one transition named both the last point and the next","I paused before each new point","I ended with an internal summary of the three points","The take was about 60 seconds"], model:"Now that your room is dark, the second step is about time."},
      "Play it back. If you only heard the connectives, could you draw the map of the talk? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“I’ll give you three ways to sleep better after a night shift: a dark room, a steady sleep time, and no late coffee. …\nFirst, make the room dark and quiet. Blackout curtains and earplugs cost less than a week of tired mornings. A sleep mask works too. …\nNow that your room is dark, the second step is about time. Go to sleep at the same time every day, even on your days off, if you can. Your body learns when to expect sleep. …\nThe last step is about what you drink. Stop caffeine six hours before you sleep, so switch to water or decaf after midnight. Caffeine can stay in your body for hours. …\nSo: a dark room, a steady time, no late coffee. Three small changes for better sleep.”", label:"Model answer to Your turn 3 (about 60 seconds)"},
      "Each “…” marks a short pause before a new part. The summary uses the same key words as the preview (dark room, steady time, no late coffee), so listeners hear the pattern twice."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["No connectives: facts that sound like a list","Use a preview, signposts, transitions and a summary"],["One-word connectives in a talk","Use a full sentence that names where you are"],["Letting the slide change do the work","Say the transition in words"],["“So…” before every new idea","Vary the phrases"],["Fake questions: “You’re probably asking…”","State the next point directly"]]}
    ]},
    {h:"Key words", body:[
      {terms:["connective","internal-preview","internal-summary","transition-statement"]},
      "Listeners in lectures use the same signals; the course for study calls them [[lecture-signpost|lecture signposts]] (see {{lecture-listening}})."
    ]}
   ],
   try:[
    {id:"a1u8-l7-x1", after:0, type:"match", q:"Match each sentence with the kind of connective it is.", pairs:[
      ["“Next, I’ll explain how to sign up and what it costs.”","Internal preview","Listeners hear what’s coming in the next part of the talk."],
      ["“The third step is the easiest.”","Signpost","With “the third step,” listeners know exactly where they are."],
      ["“Now that you know the cost, let’s talk about the time.”","Transition","The speaker leaves one point, the cost, and goes on to the next, the time."],
      ["“So far: it’s cheap, and it’s quick.”","Internal summary","The speaker repeats in a few words what they’ve already covered."]]},
    {id:"a1u8-l7-x2", after:1, type:"mcq", q:"Why do connectives in a talk often need to be longer than in writing?", options:[
      {t:"Because longer talks get better scores from audiences and teachers", why:"A longer talk isn’t a better one. It’s about being clear."},
      {t:"Because spoken English needs more grammar words, such as articles and prepositions, than writing", why:"Grammar words aren’t the reason. Think about what a reader can see and a listener can’t."},
      {t:"Because listeners can’t see headings or paragraphs, so the words must show the structure", ok:true, why:"Readers see how a text is divided on the page, but listeners only have your words."},
      {t:"They don’t: one word is always enough", why:"The textbook advises using a sentence or two when you speak."}]},
    {id:"a1u8-l7-x3", after:1, type:"mcq", q:"Sven’s slide changes from “Costs” to “Benefits”. What should he say?", options:[
      {t:"“So those are the costs. Now, what do we get for them?”", ok:true, why:"Sven ends the point about costs and leads into the next one."},
      {t:"Nothing, because the slide shows the change", why:"Listeners may see a new slide, but they still need words to understand the connection."},
      {t:"“Next slide.”", why:"“Next slide” is about the slide. Listeners don’t hear how the two ideas are connected."},
      {t:"“Um, okay.”", why:"“Um, okay” is only a filler, so it doesn’t connect the two points."}]},
    {id:"a1u8-l7-x4", after:2, type:"spot", q:"Tap the connectives in this part of a talk.", ask:"a connective", parts:[
      {t:"“I’ll cover two things: the cost and the time.", flag:true, why:"The speaker tells listeners which two points are coming, so this is a preview."}," ",
      {t:"The course costs forty dollars.", flag:false, why:"The price is part of the content."}," ",
      {t:"That’s the cost; now for the time.", flag:true, why:"The speaker leaves the first point and goes on to the second, so this is a transition."}," ",
      {t:"It takes two evenings a week.", flag:false, why:"The two evenings are part of the content."}," ",
      {t:"So: forty dollars and two evenings.”", flag:true, why:"The speaker repeats both points in a few words, so this is an internal summary."}]},
    {id:"a1u8-l7-x5", after:5, type:"mcq", q:"What is wrong with “Now you’re probably wondering, what about the price? Well, I’m glad you asked!”?", options:[
      {t:"It is too short", why:"A longer version would have the same problem."},
      {t:"Questions are never allowed in any part of a talk, even at the very start", why:"A real question to the audience can work very well."},
      {t:"It uses the word “price”", why:"You can use the word “price” in a talk."},
      {t:"It puts a question in the audience’s mouth that they didn’t ask", ok:true, why:"*Exploring Public Speaking* says that fake questions like this are usually annoying."}]},
    {id:"a1u8-l7-x6", after:5, type:"sort", q:"Is each connective used well, or is there a problem?", buckets:["Used well","Problem"], items:[
      {t:"“That’s why it matters. Now, how do we start?”", b:0, why:"The speaker ends one point and leads clearly into the next."},
      {t:"“So… so, the next thing, so, is…”", b:1, why:"The speaker says “so” too many times."},
      {t:"“Moving on: a study from 2019 found that 64 percent of people…”", b:1, why:"The speaker puts new evidence into the connective. Evidence belongs in the points themselves."},
      {t:"“So far: cheaper and quicker. One more reason: it’s greener.”", b:0, why:"The speaker sums up two points and announces the last one."},
      {t:"“You’re probably asking yourself what comes next. Good question!”", b:1, why:"The listeners didn’t ask this, so it’s a fake question."},
      {t:"“My last point is the simplest.”", b:0, why:"Listeners know that this is the last point."}]},
    {id:"a1u8-l7-x7", after:5, type:"mcq", q:"What can your voice do at a transition between main points?", options:[
      {t:"Speed up, to save time", why:"If you rush, listeners won’t notice that a new part is starting."},
      {t:"Pause briefly, then start the new point a little slower", ok:true, why:"The pause shows that one part has ended, and the slower start shows that a new one begins."},
      {t:"Drop to a whisper so that the listeners have to lean in and pay attention", why:"If you whisper, some listeners may miss the point."},
      {t:"Nothing: only words matter", why:"Your pauses and your speed also show the structure."}]},
    {id:"a1u8-l7-x8", after:5, type:"order", q:"Put these connectives in the order they would come in a talk.", items:[
      {t:"“I’ll cover three things: where, when and how.”", why:"The preview is part of the opening."},
      {t:"“First, where.”", why:"The signpost “first” starts the first point."},
      {t:"“That’s where. Now, when?”", why:"The transition closes “where” and opens “when.”"},
      {t:"“So: the north gate, on Saturdays.”", why:"After two points, the speaker sums them up."},
      {t:"“My last point is how.”", why:"“My last point” is a signpost to the third point."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Add connectives to a real talk", how:["For an update, presentation or explanation you will give, write a preview, one transition and one internal summary.","Say them out loud before the real talk."]},
     {t:"Listen for the map", how:["In a lecture, podcast or meeting, write down every connective you hear.","Could you follow the structure? Where did you get lost, and was a connective missing there?"]},
     {t:"Reflect", how:["Did I say where I was going, where I was and where I had been?","Did I pause before each new point?","Did I vary my phrases?"]}
   ], proof:"The connectives you wrote for a real talk, and a list of connectives you heard."},
   read:[{book:"eps", where:"Chapter 6 “Organizing and Outlining Your Speech”, Section 6.3 “Connective Statements”", note:"Internal summaries, internal previews, transitions, signposts and bridging statements, with advice."}]
  },
  /* ===================== LESSON 8 · Closings ===================== */
  {id:"a1u8-l8", title:"Closings people remember", minutes:55,
   hook:{q:"In memory experiments, people hear a list of words, then write down every word they remember. Which words do they usually remember best?", options:["The first and the last words","The words in the middle of the list","Only the longest words, because they take more effort to hear and to process","Every word equally"], answer:0,
     reveal:"**The first and the last words.** Bennet Murdock (1962) measured this carefully. It is called the serial position effect. A list of words isn’t a talk, so don’t treat it as a precise rule for speeches. But speaking teachers use it as one reason to plan the opening and the closing with care: they are the parts listeners are most likely to keep. This lesson is about the closing."},
   goals:[
     "Plan the three parts of a closing: signal, restatement and clincher",
     "Restate main points with the same key words as the preview, without adding new material",
     "Choose a clincher that fits the purpose, including a call to action",
     "End cleanly, with a final line, a pause and no false endings"
   ],
   learn:[
    {h:"Three jobs of a closing", body:[
      {lead:"A talk that just stops leaves listeners confused. A talk that ends three times leaves them tired."},
      "The [[serial-position-effect|serial position effect]] from the question at the start of this lesson suggests that last words matter. *Exploring Public Speaking* (Chapter 8) gives a closing three jobs:",
      {ol:["**Signal the end,** so listeners can get ready to collect your points.","**Restate the main points,** so they leave with the structure.","**End with a [[clincher]]:** a strong last line that makes the talk memorable."]},
      "The textbook suggests about 10 percent of the talk for the closing. In a 3-minute talk, that is about 20 to 30 seconds: three or four sentences."
    ]},
    {h:"Signal the end, once", body:[
      "An [[end-signal|end signal]] tells listeners that you are finishing. “In conclusion”, “To sum up” and “To finish” are clear, and that is their strength. *Exploring Public Speaking* also notes a risk: some listeners switch off as soon as they hear “In conclusion”, like people who leave a movie when the credits start. So you can also go straight to the summary. Or restate your central idea in a way that sounds final: “So, the course is free, it takes three mornings, and it could save a life.”",
      "Whatever you choose, signal the end **once**. The textbook warns against “multiple conclusions”: saying “Finally…” and then adding another point, and another. This is a [[false-ending|false ending]]. Each one makes listeners less patient. If you signal the end, finish."
    ]},
    {h:"Restate the points", body:[
      "In the opening, you previewed your points. In the closing, you review them. Hearing them a second time helps listeners remember (lesson 9 explains why speech needs this repetition).",
      "Two rules for the summary:",
      {list:["**Use the same key words.** Listeners recognize a point by its key words, so use the words from your preview and your signposts: the same labels, in the same order. You can put them in a closing sentence of their own, so it doesn’t sound like a recording.","**Add nothing new.** *Exploring Public Speaking* warns that a closing is not the place for a new fact, a new argument or a problem you forgot. “Wind power is the future, but it does kill some birds” brings up a new point that the body should have answered."]},
      {ex:"Preview: “I’ll show you three steps: check your data, change your plan, and use Wi-Fi more.”\nSummary: “So: check your data, change your plan, and use Wi-Fi for the big downloads. Do those three things, and your bill will shrink by a third.”", label:"Example: the same key words in a closing sentence"}
    ]},
    {h:"Clinchers", body:[
      "The clincher is the last thing listeners hear. *Exploring Public Speaking* lists many kinds. Here are six, for a talk inviting neighbors to a free first-aid course:",
      {table:[["Kind","Example"],["A challenge or [[call-to-action|call to action]]","“The sign-up sheet is by the door. Put your name on it before you leave.”"],["Back to the opening","“So, next time someone chokes at dinner, I hope you’ll be the one who knows what to do.”"],["Picture the future","“Imagine our street in a year, with a first-aider in every building.”"],["A question","“If not you, who will help?”"],["A quotation","“As my grandmother said, help is what you can do.”"],["A short story","“Last month, a student from our first course helped a child who had fallen at the park.”"]]},
      "For a talk that asks for action, a call to action is usually the best choice. Make it specific: who does what, and when. For a talk to connect or inspire, going back to the opening is a simple way to make the talk feel complete."
    ]},
    {h:"Fix the endings", body:[
      {h:"Your turn 1"},
      "Each ending below has a problem. In your notes, name the problem and write a better ending of two or three sentences. You can invent details.",
      {ex:"a) A talk about a neighborhood cleanup day: “So, yeah, that’s it, I guess. Any questions?”\nb) A talk about a new library service: “In conclusion, the service is great. Oh, and one more thing: the price might go up next year.”\nc) A talk about a team’s new schedule: “Okay, I’m out of time, so I’ll stop there. Sorry it was a bit long.”", label:"Your turn 1: three weak endings"},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"a) Problem: it has no signal, no summary and a weak last line. Better: “So, one Saturday morning, two hours, and our park is clean for the summer. Meet us at the north gate at nine, and bring gloves.”\nb) Problem: it adds new information after the signal, which worries listeners. Better: put the price in the body. End: “In short, it’s free, it’s fast, and it’s open to everyone with a card. Try it this week.”\nc) Problem: it ends with an apology and a sudden stop. Better: plan the time so this doesn’t happen. End: “So, starting Monday: early shift at seven, late shift at three, and swaps through the app. Thanks, everyone.”", label:"Models for Your turn 1"},
      "Each better ending signals once, restates the points, adds nothing new and gives a clear last line."
    ]},
    {h:"Example: back to the opening", body:[
      "Rafael wants his building to start a shared tool library in the basement. Here are the first and last lines of his 3-minute talk.",
      {ex:"Opening: “Three years ago, I bought a drill to make one hole for one picture. Since then, it has made exactly zero more holes.”\n\nClosing: “So, a shared tool library saves us money, saves space in our apartments, and helps us meet each other. And that drill I bought for one hole? It’s ready to go on the first shelf. Bring one tool you rarely use to the basement on Saturday, and let’s start.”", label:"Example: Rafael’s closing"},
      "The closing restates three points in one sentence, goes back to the drill from the opening, and ends with a call to action: what, where and when. The opening and closing frame the talk like two ends of a bookshelf."
    ]},
    {h:"Questions and the last moment", body:[
      "If there are questions at the end, keep a short final line for after them. Otherwise the talk ends on the last question, which may be about a small detail. “Thank you for the questions. So, remember: Saturday, the basement, one tool.”",
      "The last seconds also matter. *Exploring Public Speaking* advises against talking while you walk away, and against showing with your face that you were unhappy with your talk. Say your last line, pause, look at the listeners, and then say “Thank you”, or simply stop.",
      "**The Speaking Lab records sound only.** Record your closing first. Then check the body with a mirror, a friend or a second device. Give the last line again. Do you look up and stay still for a moment before you move?"
    ]},
    {h:"Find the problems", body:[
      {h:"Your turn 2"},
      "Read the end of Yusuf’s talk asking his office to add bike racks. In your notes, list **four** problems. Then rewrite the closing in three sentences.",
      {ex:"“So, to finish, that’s why we need bike racks. Oh, and also, I forgot to say that the city might pay for half of them. Anyway. So, to finish, um, bike racks are good. Sorry if that was confusing. So yeah.”", label:"Your turn 2: Yusuf’s closing"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {ol:["**A false ending:** “So, to finish” appears twice.","**New information:** the city’s money comes after the end signal. It belongs in the body.","**No real summary:** “bike racks are good” doesn’t restate the main points.","**A weak last line:** an apology and “So yeah” instead of a clincher."]},
      {ex:"“So, bike racks would get more of us cycling, free up parking spaces and cost the company very little. Next week, I’ll send a two-question survey. Please answer it, and let’s see how many of us would ride.”", label:"Model closing for Your turn 2"},
      "The city’s offer to pay half moves into the body, where it supports the point about cost. The closing adds nothing new: it restates the three points and ends with a call to action."
    ]},
    {h:"A closing, out loud", body:[
      "Now record the closing for the first-aid talk you opened in lesson 6.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u8-l8-s1", textLabel:"Your card", t:"Your turn 3: a closing", prompt:"Record a closing of about 30 seconds for the talk on the card. Signal the end once, restate the three main points with their key words, add nothing new, and end with a clincher that goes back to the opening question. Then pause and say “Thank you.”", seconds:30, text:"**The talk:** inviting your neighbors to a free first-aid course at the community center.\n\n**The opening was:** “Raise your hand if you’d know what to do if someone choked at dinner.”\n\n**The three main points were:**\n\n1. It’s free, with 12 places.\n\n2. It takes three Saturday mornings in April.\n\n3. You learn what to do for choking, burns, and while you wait for an ambulance.\n\n**Your closing, about 30 seconds:** signal the end once, restate the three points with their key words (free, three Saturday mornings, what you learn), add nothing new, and end with a clincher that goes back to the opening question. Then pause, and say “Thank you.”", rubric:["I signaled the end only once","I restated all three points with their key words","I didn’t add any new information","My clincher went back to the opening question","I paused before “Thank you”","The closing was about 30 seconds"], model:"So next time someone chokes at dinner, I hope you’re the one who knows what to do."},
      "Play it back and check off the rubric. Then do the body check at a mirror, with a friend or with a second device: say your last line, pause, look up, and stay still. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“So, to sum up: twelve free places, three Saturday mornings this April, and the skills to help with choking, burns, or the long minutes before an ambulance comes. At the start, I asked who would know what to do if someone choked at dinner. Next time it happens, at a dinner, in a store or at the bus stop, I hope you’re the one who knows. … Thank you.”", label:"Model answer to Your turn 3 (about 30 seconds)"},
      "The model signals once (“So, to sum up”), restates the three points in one sentence with their key words (free, three Saturday mornings, choking, burns, ambulance), and goes back to the opening question. The “…” is the pause before “Thank you”."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Stopping with no signal: “…and that’s it.”","Signal once, restate, then end with a clincher"],["Several false endings","If you signal the end, finish"],["A new fact or problem in the closing","Put it in the body, or leave it out"],["A summary in different words from the preview","Use the same key words, so listeners recognize the points"],["Ending on the last question","Keep one final line for after the questions"],["Talking as you walk away","Say your last line, pause, say “Thank you”, then move"]]}
    ]},
    {h:"Key words", body:[
      {terms:["end-signal","false-ending","clincher","serial-position-effect"]},
      "The [[call-to-action|call to action]] is explained in the slides unit (see {{presentation-planning}})."
    ]}
   ],
   try:[
    {id:"a1u8-l8-x1", after:0, type:"mcq", q:"What do speaking teachers take from the serial position effect?", options:[
      {t:"That the opening and closing deserve careful planning", ok:true, why:"Listeners will probably remember the first and last parts best, so plan them well."},
      {t:"That the middle of a talk doesn’t matter, so it can be left unplanned", why:"The middle has your main points, so it needs a plan too."},
      {t:"That talks should be exactly three minutes", why:"The effect has nothing to do with how long a talk is."},
      {t:"That listeners remember everything equally", why:"The effect shows that listeners remember some parts better than others."}]},
    {id:"a1u8-l8-x2", after:0, type:"order", q:"Put the three parts of a closing in order.", items:[
      {t:"Signal the end", why:"When listeners hear that the end is coming, they get ready to collect your points."},
      {t:"Restate the main points", why:"Listeners hear your main points one more time."},
      {t:"Say the clincher", why:"Listeners remember the last line, so make it a strong one."}]},
    {id:"a1u8-l8-x3", after:1, type:"mcq", q:"Ines says, “Finally…”, gives a point, then says, “And one last thing…”, then, “Oh, and finally…”. What is the problem called?", options:[
      {t:"A clincher", why:"A clincher is a strong last line. Ines keeps announcing an ending."},
      {t:"An internal preview", why:"With an internal preview, you tell listeners what comes next in the body."},
      {t:"A false ending", ok:true, why:"Ines says several times that she’s finishing, and listeners lose patience."},
      {t:"A call to action", why:"Ines doesn’t ask her listeners to do anything."}]},
    {id:"a1u8-l8-x4", after:2, type:"mcq", q:"A talk in favor of a new park ends: “So the park will be great. But, to be fair, it may increase traffic on Elm Street.” What is the main problem?", options:[
      {t:"It is too polite to people who are against the park", why:"It’s good to be fair. The problem is where this sentence comes."},
      {t:"It doesn’t mention the speaker’s name, so listeners can’t contact the speaker afterward", why:"The speaker doesn’t have to say their name in the closing."},
      {t:"It is too short", why:"The closing could be longer and still have the same problem."},
      {t:"It raises a new problem in the closing that the body should have answered", ok:true, why:"The body is the right place for new material, and even more for an argument against your idea."}]},
    {id:"a1u8-l8-x5", after:3, type:"match", q:"Match each clincher with its kind.", pairs:[
      ["“Sign up at the desk before Friday.”","Call to action","The speaker asks listeners to do something specific by a certain day."],
      ["“Picture this street next summer, full of trees.”","Picturing the future","Listeners can imagine what the street will look like."],
      ["“Remember the flat tire I told you about at the start? This time, I fixed it myself.”","Back to the opening","The speaker goes back to the story from the start of the talk."],
      ["“If we don’t look after this river, who will?”","A question","Listeners go home with a question to think about."]]},
    {id:"a1u8-l8-x6", after:3, type:"mcq", q:"Wen’s talk asks colleagues to join a charity run. Which clincher fits best?", options:[
      {t:"“Thank you for listening to my talk about the charity run.”", why:"It’s polite to say thank you, but nobody hears what they should do."},
      {t:"“The sign-up link is in today’s email. Join our team by Friday.”", ok:true, why:"Colleagues know what to do, how to do it and by when."},
      {t:"“Running has a long and interesting history going back to the ancient world and beyond.”", why:"The history of running is new material, and nobody is asked to do anything."},
      {t:"“That’s all.”", why:"The talk would stop suddenly, without a strong last line."}]},
    {id:"a1u8-l8-x7", after:7, type:"mcq", q:"Mona’s talk ends with questions. The last question is about parking. What should she do next?", options:[
      {t:"Leave right after answering it", why:"The last thing people hear would be a small detail about parking."},
      {t:"Start a new main point she forgot", why:"Mona would be adding new material at the very end."},
      {t:"Say a short final line that repeats her main message", ok:true, why:"People should go home with her message in their heads, not with the parking."},
      {t:"Apologize for running over time and for any mistakes she made during the talk", why:"If Mona apologizes, her ending gets weaker."}]},
    {id:"a1u8-l8-x8", after:7, type:"sort", q:"In the last seconds of a talk, is each action helpful or unhelpful?", buckets:["Helpful","Unhelpful"], items:[
      {t:"Saying the last line, then pausing", b:0, why:"With a pause, listeners have time to take in the last line."},
      {t:"Talking while walking back to your seat", b:1, why:"*Exploring Public Speaking* advises you not to do this."},
      {t:"Looking at the listeners as you say the last line", b:0, why:"When you look at your listeners, you stay connected with them until the end."},
      {t:"Shaking your head because you made a mistake", b:1, why:"Listeners see that you weren’t happy with the talk."},
      {t:"Saying “Thank you” and then stopping", b:0, why:"Listeners know that the talk is over, and nothing distracts them from the ending."},
      {t:"Saying “Sorry, that was a mess”", b:1, why:"An apology spoils a good ending."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Plan the last 20 seconds", how:["For your next talk, update or toast, write the closing: one signal, a summary with the same key words as your preview, and a clincher.","If you will take questions, write a one-line final message for after them."]},
     {t:"Listen to endings", how:["Notice how three talks, meetings or videos end.","Was there a false ending? New information at the end? What was the last line you remember?"]},
     {t:"Reflect", how:["Did I signal the end only once?","Did I add anything new in the closing?","Did I pause before “Thank you” and stay still?"]}
   ], proof:"A written closing for a real situation, and notes on three endings you heard."},
   read:[{book:"eps", where:"Chapter 8 “Introductions and Conclusions”, Section 8.4 “Structuring the Conclusion”", note:"Signal the end, restate the main points, and many kinds of clincher, with examples."}]
  },
  /* ===================== LESSON 9 · Writing for the ear ===================== */
  {id:"a1u8-l9", title:"Writing for the ear", minutes:60,
   hook:{q:"Which version is easier to follow if you hear it only once?", options:["A: “Due to the scheduled maintenance of the north elevator, which will take place between Monday and Wednesday, residents of floors 6 to 12 are advised to use the south elevator.”","B: “The north elevator will be closed from Monday to Wednesday for repairs. If you live on floors 6 to 12, please use the south elevator.”","Both are equally easy","Neither: news like this should always be written, never spoken"], answer:1,
     reveal:"**Version B.** It has two short sentences, everyday words, and “you”. *Stand up, Speak out* (Chapter 13) compares spoken and written language. Speech tends to use shorter sentences, shorter words, more words about the speaker such as “I” and “me”, more contractions and more repetition. The authors’ advice is that a talk should be simple enough to be understood in the moment. This lesson shows how to write sentences for listeners."},
   goals:[
     "Explain how listening differs from reading, and what that means for sentences",
     "Rewrite written sentences into spoken ones",
     "Say numbers so that listeners can take them in",
     "Use planned repetition, and test a draft by reading it aloud"
   ],
   learn:[
    {h:"Ears are not eyes", body:[
      {lead:"A reader controls the speed. A listener doesn’t."},
      "When you read, you can slow down, go back, look at a table or skip ahead. When you listen, the speaker sets the speed, and each sentence disappears as the next one starts. *Exploring Public Speaking* calls a talk “linear in time”: it doesn’t let listeners loop back.",
      "So a talk needs [[oral-style|oral style]]: language written for the ear. *Stand up, Speak out* lists features of spoken language, including shorter sentences, shorter words, more words about the speaker (“I”, “me”), more contractions (“it’s”, “we’ll”) and more repetition. Talking to listeners as “you” and “we” isn’t on that list, but it is common advice for talks, and the tools below use it. Some features on its list, like vague words (“some”, “many”), describe how people talk without planning. You don’t need to copy those. Copy the ones that help listeners.",
      "Writing for the ear doesn’t mean writing a script to read (lesson 10 looks at that choice). It means planning sentences that are easy to say and easy to hear, whether you read them, remember them or speak from notes."
    ]},
    {h:"Five tools for spoken sentences", body:[
      {table:[["Tool","Written style","Spoken style"],["One idea per sentence","“The office, which moved in May after the lease ended, now has a gym.”","“The office moved in May. It now has a gym.”"],["Subject and verb early","“Following a review of all costs, including staff time, the board decided…”","“The board decided… They looked at all the costs first.”"],["Key word at the end","“The course is free of charge for those who sign up before May.”","“If you sign up before May, the course is free.”"],["Verbs, not heavy nouns","“The implementation of the new policy”","“When we start the new policy”"],["“You”, “we” and contractions","“Residents are advised to…”","“Please…” or “You’ll need to…”"]]},
      "The third tool works with your voice. The last important word in a group of words often gets the main stress (see {{thought-groups-focus}}), so putting the key word there makes it easier to hear."
    ]},
    {h:"Numbers out loud", body:[
      "Numbers are hard to catch by ear. Listeners can’t look back at them. Five habits help:",
      {list:["**Use fewer.** Keep one or two numbers per main point. Put the rest in a handout or on a slide.","**Round them honestly.** “Almost two thousand” is easier than “one thousand nine hundred and forty-seven”, and still true.","**Make them human.** “About one in four people” is easier to picture than “24.6 percent”.","**Compare.** “The size of two tennis courts.” “More than our whole street.”","**Slow down and repeat** the one number that matters most."]},
      "Rounding must stay honest. “Almost half” is fine for 47 percent. It is not fine for 38 percent. For names, dates and numbers people must write down, see {{names-numbers-spelling}}."
    ]},
    {h:"Example: from page to voice", body:[
      "Imagine Hana has written a report about a survey of her housing cooperative. Now she must present the results at the members’ meeting.",
      {ex:"Written: “Of the 1,947 households surveyed, 24.6% reported that the frequency of maintenance responses was unsatisfactory, while the most frequently cited priority for future investment was the replacement of the laundry facilities.”\n\nSpoken: “We heard from almost two thousand households. Thank you! Two things stood out. First, about one in four of you are unhappy with how long repairs take. Second, your top wish is clear: new washing machines.”", label:"Example: Hana’s survey results (practice figures)"},
      "The spoken version has more sentences but fewer words in each. It rounds the numbers honestly, uses “you”, signposts the two findings and ends each sentence on its key words: “repairs take”, “new washing machines”."
    ]},
    {h:"Rewrite for the ear", body:[
      {h:"Your turn 1"},
      "Rewrite this paragraph so that it is easy to follow when heard once. Use three to five short sentences. Round the numbers honestly and use “we” or “you”.",
      {ex:"“In accordance with the findings of the residents’ survey, which received 312 responses (a response rate of 41.6%), the installation of additional lighting in the parking lot was identified as the highest priority, followed by improvements to the playground equipment.”", label:"Your turn 1: a written paragraph"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"“Thank you to everyone who answered the survey. We had 312 replies. That’s about two homes in every five. Your top wish was more lights in the parking lot. Second on the list was better playground equipment.”", label:"Model answer to Your turn 1"},
      "The model keeps 312 because it is easy to say and people like to hear it. It turns 41.6% into “about two homes in every five”. Each sentence has one idea, and the two priorities each get their own sentence."
    ]},
    {h:"Repetition on purpose", body:[
      "In writing, saying the same thing three times is padding. In a talk, it is a handrail. *Exploring Public Speaking* calls this [[planned-redundancy|planned redundancy]]: repeating and restating parts of a talk on purpose, so that listeners can follow and remember.",
      "You have already met its tools in this unit:",
      {list:["the **central idea** near the start, restated at the end;","the **preview** and the **summary** (lessons 6 and 8);","**connectives** between points (lesson 7);","a **key phrase** that comes back, like Rafael’s drill in lesson 8."]},
      {tip:"Choose one short phrase for your central idea, such as “one tool, one shelf”, and use the same words each time. Listeners notice a phrase that comes back. Changing the words each time makes it harder to recognize."}
    ]},
    {h:"Spot the written style", body:[
      {h:"Your turn 2"},
      "Read part of Chen’s script for a talk to new staff. In your notes, copy **five** phrases that belong on a page, not in a talk. Write a spoken version of each.",
      {ex:"“As shown in the table above, the staff parking permit renewal application deadline is March 31. It has been decided that late applications will not be accepted. The aforementioned permits are valid for twelve months (see Appendix B), i.e. until the following March.”", label:"Your turn 2: Chen’s script"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.** Your spoken versions may differ.",
      {list:["Instead of “As shown in the table above”, say “On this slide”, or just say the fact. Listeners have no table above.","Instead of “the staff parking permit renewal application deadline”, say “You need to renew your parking permit by…”. A stack of six nouns is hard to follow by ear.","Instead of “It has been decided that”, say “We won’t accept…” or “Management decided…”. Say who decided.","Instead of “The aforementioned permits”, say “These permits”.","Instead of “(see Appendix B), i.e.”, leave out the appendix and say “that means”."]},
      "A spoken version: “Please renew your parking permit by March 31. We can’t accept late forms. Your permit lasts a year, so until next March.” In the US, people usually say the date as “March 31”."
    ]},
    {h:"Test it out loud", body:[
      "The best test of a spoken draft is to say it. Read it aloud, slowly, and mark three things:",
      {list:["**Stumbles:** where you trip over words. Change the words.","**Breath:** where you run out of air. Each [[breath-group|breath group]] should hold one idea; split sentences that need two breaths (see {{breath-and-posture}}).","**Lost listeners:** record yourself, wait an hour, and listen as a stranger. Where did your mind drift?"]},
      "You can mark the draft for pauses and stress too. Unit 4 calls this [[script-marking|script marking]]."
    ]},
    {h:"From page to voice, out loud", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u8-l9-s1", textLabel:"Your card", t:"Your turn 3: page to voice", prompt:"First read the written notice on the card aloud exactly as written, in about 30 seconds. Then say the same information for the ear in about 30 seconds, without reading word for word. Start with the most important fact. Use short sentences, “you” or “we” and everyday words, and say the times simply. That is about 60 seconds in total.", seconds:60, text:"**Part 1: read this aloud exactly as written.**\n\n“NOTICE: Pursuant to the annual maintenance schedule, the water supply to Buildings A to C will be suspended on Thursday, March 14, between 09:00 and 15:30. Residents are advised to store sufficient water for drinking and cooking prior to the aforementioned period. Any inquiries should be directed to the building management office.”\n\n**Part 2: now say it for the ear.** Don’t read. Start with the most important fact. Use short sentences, “you” or “we”, everyday words, and say the times simply.", rubric:["In Part 2, my first sentence gave the most important fact","In Part 2, my sentences were short, one idea each","In Part 2, I used “you” or “we”","In Part 2, I used everyday words, not “pursuant” or “aforementioned”","In Part 2, I said the times simply, like “nine to three-thirty”","Each part was about 30 seconds"], model:"On Thursday, March 14, there’ll be no water in Buildings A, B and C from nine to three-thirty."},
      "Play both parts. Which one would you rather hear on a busy morning? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“On Thursday, March 14, there’ll be no water in Buildings A, B and C, from nine in the morning until three-thirty in the afternoon. It’s our yearly maintenance. So please fill some bottles or a big pot the night before, for drinking and for cooking. If you have questions, just call or visit the building office.”", label:"Model answer to Your turn 3, Part 2 (about 30 seconds)"},
      "The model’s first sentence is the fact listeners must know: no water, when, where. There is no lead-in such as “Here’s something to plan for” before it. It drops “pursuant” and “aforementioned”, turns “09:00” into “nine in the morning”, and gives a simple action: fill some bottles."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Long sentences with clauses in the middle","Use one idea per sentence"],["Many exact numbers","Use one or two, rounded honestly or made human"],["Page words: “above”, “i.e.”, “the aforementioned”","Say what you mean in everyday words"],["“It has been decided…”","Say who decided, or use “we”"],["Saying the main point only once","Plan to say it at the start, in the body and at the end"],["Never reading the draft aloud","Read it aloud; fix stumbles and long breaths"]]}
    ]},
    {h:"Key words", body:[
      {terms:["oral-style","planned-redundancy"]}
    ]}
   ],
   try:[
    {id:"a1u8-l9-x1", after:0, type:"mcq", q:"According to *Stand up, Speak out*, which feature is typical of spoken language compared with written language?", options:[
      {t:"Shorter sentences and more contractions", ok:true, why:"The book lists both of these as features of spoken language."},
      {t:"Longer sentences", why:"People usually speak in shorter sentences than they write."},
      {t:"Fewer words about the speaker, like “I” and “me”", why:"People say “I” and “me” more often when they speak."},
      {t:"More long, formal words, such as “aforementioned”", why:"When people speak, they usually choose shorter, everyday words."}]},
    {id:"a1u8-l9-x2", after:1, type:"mcq", q:"Which sentence is easiest to follow when heard once?", options:[
      {t:"“Because of the storm, which caused damage to several roads in the north of the county, the bus will be late.”", why:"Listeners have to wait through a long clause before they hear that the bus is late."},
      {t:"“Lateness of the bus is expected due to storm damage.”", why:"“Lateness” and “damage” are heavy nouns, and nobody in the sentence is doing anything."},
      {t:"“The bus, due to roads in the north that the storm damaged, will be late.”", why:"The verb comes very late, so listeners have to wait for the news."},
      {t:"“The bus will be late. The storm damaged some roads in the north.”", ok:true, why:"The most important fact comes first, and each sentence has only one idea."}]},
    {id:"a1u8-l9-x3", after:1, type:"match", q:"Match each written phrase with a spoken version.", pairs:[
      ["“Residents are advised to…”","“Please…”","“Please” speaks directly to the listener."],
      ["“Prior to the commencement of the session”","“Before we start”","“Before we start” uses everyday words."],
      ["“The implementation of the change”","“When we make the change”","The spoken version uses the verb “make” and doesn’t need a heavy noun."],
      ["“As indicated above”","“As I said a minute ago”","Listeners don’t have a page where they could look up."]]},
    {id:"a1u8-l9-x4", after:2, type:"mcq", q:"Suppose a report says 1,947 of 8,012 members voted. What is the best way to say this in a short talk?", options:[
      {t:"“One thousand, nine hundred and forty-seven out of eight thousand and twelve members voted.”", why:"The numbers are exact, but it’s hard to take them in by ear."},
      {t:"“About one in four members voted.”", ok:true, why:"1,947 ÷ 8,012 is about 24 percent, so this is honest and easy to imagine."},
      {t:"“Almost half of the members voted.”", why:"It wasn’t almost half. Only about a quarter of the members voted, so this isn’t honest."},
      {t:"“Lots of members voted.”", why:"“Lots of” is so vague that listeners don’t learn anything."}]},
    {id:"a1u8-l9-x5", after:2, type:"number", q:"A survey got 312 replies from 750 homes. To the nearest whole percent, what share of homes replied?", answer:42, tol:0.5, unit:"%", why:"312 ÷ 750 = 0.416, which is about 42 percent. That’s roughly two homes in every five.", wrongs:[{v:58, tol:0.5, why:"58 percent is the share of homes that did not reply. Divide the replies by the homes: 312 ÷ 750."},{v:240, tol:1, why:"You worked out 750 ÷ 312 × 100, which is upside down. Divide the replies by the homes."}]},
    {id:"a1u8-l9-x6", after:6, type:"mcq", q:"What is planned redundancy?", options:[
      {t:"Repeating and restating key parts on purpose, so listeners can follow and remember", ok:true, why:"For example, you can plan previews, connectives, summaries and a key phrase that comes back."},
      {t:"Saying the same sentence many times because you forgot your notes", why:"You didn’t plan to repeat the sentence, so it isn’t planned redundancy."},
      {t:"Leaving out the conclusion because the audience already heard the main points in the body", why:"This is the opposite. In the conclusion, you say the points again."},
      {t:"Using extra slides", why:"Planned redundancy is about what you repeat when you speak, not about slides."}]},
    {id:"a1u8-l9-x7", after:8, type:"spot", q:"Tap the phrases that belong on a page, not in a talk.", ask:"page style", parts:[
      {t:"“As outlined in section 2,", flag:true, why:"Listeners can’t see any sections. Say “As I said earlier.”"}," ",
      {t:"the café opens at eight.", flag:false, why:"The words are clear, and people would say them this way."}," ",
      {t:"Said café", flag:true, why:"“Said café” is how lawyers write. Say “The café.”"}," ",
      {t:"has new tables", flag:false, why:"The words are clear, and people would say them this way."}," ",
      {t:"(cf. last year’s layout).", flag:true, why:"“Cf.” is a note for readers. Say “unlike last year.”"}," ",
      {t:"Come and try them!”", flag:false, why:"The speaker talks directly to the listeners."}]},
    {id:"a1u8-l9-x8", after:9, type:"mcq", q:"You read your draft aloud and run out of breath in the middle of a sentence. What does that usually tell you?", options:[
      {t:"You need to speak faster", why:"If you speak faster, it’s harder for listeners to follow."},
      {t:"You should take a deep breath before every sentence", why:"Better breathing helps, but if you need two breaths for a sentence, it’s usually too long."},
      {t:"The sentence holds more than one idea; split it", ok:true, why:"One idea for each breath is easier to say and also easier to hear."},
      {t:"Nothing: written drafts always sound like that", why:"You can find these sentences by reading aloud, and then you can fix them."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Turn one written text into speech", how:["Choose an email, notice or report you have to tell people about.","Rewrite it for the ear: the main fact first, short sentences, “you” or “we”, and numbers rounded honestly.","Say it aloud once before you use it."]},
     {t:"Read a draft aloud", how:["Before your next talk or voice message, read your notes or draft aloud.","Mark every stumble and every place you run out of breath, and fix them."]},
     {t:"Reflect", how:["Did my sentences have one idea each?","Did I use fewer, simpler numbers?","Did my central idea come back at the end in the same key words?"]}
   ], proof:"One written text and its spoken version, with the changes you made after reading it aloud."},
   read:[{book:"eps", where:"Chapter 10 “Language”, Section 10.2 “Standards for Language in Public Speaking”", note:"Clarity, jargon, slang and complicated vocabulary in talks."},{book:"eps", where:"Chapter 2 “Audience Analysis and Listening”, Section 2.5 “Listening in Public Speaking Settings”", note:"Optional. Why a talk is “linear in time”, and planned redundancy."},{book:"susso", where:"Chapter 13 “The Importance of Language”, Section 13.1 “Oral versus Written Language”", note:"Optional. How spoken language differs from written language, the list this lesson uses."}]
  },
  /* ===================== LESSON 10 · Notes, outline or script ===================== */
  {id:"a1u8-l10", title:"Notes, outline or script", minutes:60,
   hook:{q:"Which way of giving a talk do most public-speaking courses in the United States teach as the main one?", options:["Reading a full script aloud, word for word, from the first line to the last","Memorizing every word of a written script, so you never look down","Speaking with no preparation at all","Speaking from brief notes after careful planning and practice"], answer:3,
     reveal:"**Speaking from brief notes after careful planning and practice.** *Exploring Public Speaking* (Chapter 11) calls this extemporaneous speaking and says it is the method public-speaking classes usually ask for. You know the talk well, but you choose the exact words as you speak. Each method has its place, though. This lesson shows when to use a script, when to use notes, and how to make notes you can really speak from."},
   goals:[
     "Compare four ways of delivering a talk and choose one for a situation",
     "Tell a preparation outline from speaking notes",
     "Turn a full outline into a short speaking card",
     "Rehearse with notes out loud, standing and timed"
   ],
   learn:[
    {h:"Four ways to deliver a talk", body:[
      {lead:"Once a talk is planned, you need to decide how you will deliver it."},
      "*Exploring Public Speaking* describes four methods:",
      {table:[["Method","Strength","Risk"],["[[manuscript-delivery|Manuscript]]: reading a full script","Every word is exact","Your eyes stay on the page, and it often sounds flat"],["[[memorized-delivery|Memorized]]: a script learned by heart","There are no notes, so your hands and eyes are free","It takes a lot of time, one lost line can stop you, and it can sound recited"],["Impromptu: no preparation","It is natural and quick","It is easy to ramble or lose the point"],["[[extemporaneous-delivery|Extemporaneous]]: planned and practiced, spoken from brief notes","It sounds like conversation, it is easy to adjust, and your eyes stay on the listeners","It needs real practice, not just one look the night before"]]},
      "Impromptu speaking has its own tools, like PREP from lesson 5. Unit 12 practices it. This lesson is about the other three."
    ]},
    {h:"When a script is right", body:[
      "A full script is the right choice when the exact words matter. Examples are a safety or legal statement, a statement to the press, a formal tribute or eulogy, and a recorded announcement. *Exploring Public Speaking* adds that reading can work well when the script is written in spoken English and the speaker has rehearsed it as a performance.",
      "If you read a script:",
      {list:["Write it for the ear (lesson 9).","Print it in large type, with short paragraphs and wide spaces.","Mark pauses and stressed words: Unit 4 calls this [[script-marking|script marking]].","Practice until you can look up at the end of each sentence and say the last words to the listeners.","Keep a finger at your place on the page, so you can find it again."]},
      "Memorizing a whole talk is rarely worth it for a short talk at work or in the community. The textbook notes that a memorized talk can sound flat unless every pause and gesture is rehearsed too, and that going blank is hard to recover from. Memorize only the first and last sentences."
    ]},
    {h:"Two kinds of outline", body:[
      "*Exploring Public Speaking* (Chapter 6) describes two outlines for an extemporaneous talk:",
      {list:["A [[preparation-outline|preparation outline]] is the full plan, in sentences. It has the purpose, the opening, the central idea and preview, each main point with its support, the connectives and the closing. You use it to plan and to check the talk. The textbook calls it the blueprint, like the plan for a house: you don’t live in the blueprint, but in the house built from it. So you don’t speak from this outline.","A [[speaking-outline|speaking outline]], or speaking notes, is what you hold while you speak. It has key words only, in large letters, with cues to yourself such as “PAUSE”, “SLOW” or “show photo”."]},
      "The textbook suggests a few cards of about 4 × 6 or 5 × 7 inches. It warns that the more you take with you, the more you will look down instead of at the listeners. Number your cards, so a dropped stack is easy to fix."
    ]},
    {h:"Example: from outline to card", body:[
      "Joon is planning a 3-minute talk to his apartment building about starting a shared tool library. He has a full preparation outline. Here is part of it, and the speaking card he made from it.",
      {ex:"Preparation outline (part):\nOpening: “Last month, I needed a ladder for ten minutes, so I bought one. Now it stands behind my sofa, taking up space.”\nCentral idea: A shared tool library in the basement would save us money and space.\nPreview: I’ll explain what it is, how it would work, and what we need to start.\nPoint 1: A tool library is a shelf of tools that anyone in the building can borrow, like a library for books.\nSupport: The building on Pine Street started one last year with 40 tools.\nTransition: So that’s what it is. How would it work here?\n…", label:"Joon’s preparation outline", mono:true},
      {ex:"CARD 1\n“Last month… ladder for ten minutes… behind my sofa.”\n→ Tool library = save money + space\nPREVIEW: what · how · start\n(PAUSE)\n1. WHAT: shelf, borrow, like books\n   Pine St: 40 tools\n→ “So that’s what it is. How here?”", label:"Joon’s speaking card", mono:true},
      "The card keeps the opening line nearly word for word, because Joon wants to start strongly. Everything else is key words. The arrows remind him of the connectives."
    ]},
    {h:"Make a speaking card", body:[
      {h:"Your turn 1"},
      "Elif will give a 2-minute talk to her neighbors about a community fridge. Turn her preparation outline into a speaking card of **about 30 words**. Keep her first and last lines almost word for word, and use key words for the rest. Add one cue to yourself, such as PAUSE.",
      {ex:"Opening: “Last week, I threw away half a bag of spinach. Somewhere on our street, someone was hungry that night.”\nCentral idea: A community fridge outside the library would let us share food instead of wasting it.\nPoint 1: Anyone can put in fresh food, and anyone can take it, no questions asked.\nPoint 2: Volunteers check it twice a day and remove anything old.\nPoint 3: The library has agreed; we need eight volunteers.\nClosing: “The next half bag of spinach could feed a neighbor. Sign up on the sheet by the door.”", label:"Your turn 1: Elif’s preparation outline"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"“Last week… half a bag of spinach… someone hungry.”\nFridge at library = share, not waste\n1. put in / take, no questions\n2. volunteers check 2× a day\n3. library says yes → need 8\n(PAUSE)\n“Next half bag… feed a neighbor. Sign up by the door.”", label:"Model answer to Your turn 1 (about 30 words)", mono:true},
      "The model keeps the shape of the talk on one card. The first and last lines are cues to sentences Elif knows well. A number like 8 is written as a figure, so she won’t forget it."
    ]},
    {h:"What to write out in full", body:[
      "On speaking notes, most lines are key words. A few things are worth writing in full or almost in full:",
      {list:["your **first sentence**, so you start strongly;","your **last sentence**, so you finish strongly;","**quotations**, so you quote exactly;","**numbers, names and dates**, so you get them right;","any wording that must be exact, such as a safety rule."]},
      {tip:"If you speak from a phone or tablet, use a large font, turn on Do Not Disturb, and set the screen so it doesn’t lock. Paper cards never run out of battery."}
    ]},
    {h:"Choose the method", body:[
      {h:"Your turn 2"},
      "In your notes, choose a delivery method for each situation: **manuscript**, **extemporaneous** or **impromptu**. Give one reason for each.",
      {ex:"a) Your manager asks, in a meeting, “Can you tell us quickly how the client visit went?”\nb) You must read a fire safety statement to visitors at the start of every tour.\nc) You present a 5-minute project update at next week’s team meeting.\nd) You give a short tribute at a family member’s memorial, and you are afraid emotion will make you lose your words.\ne) You introduce a guest speaker at a club meeting tonight. You have known about it for a week.", label:"Your turn 2: five situations"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {list:["**a) Impromptu.** There is no time to prepare. A quick PREP answer works well.","**b) Manuscript.** Safety wording must be exact and the same every time.","**c) Extemporaneous.** You have time to plan and practice, and listeners will ask questions.","**d) Manuscript,** or a very full outline. Strong emotion can make you lose your words, and a written page is a safety net. It is fine to look down.","**e) Extemporaneous.** Use a short card with the guest’s name, two facts and the title of the talk. Check the name’s pronunciation first."]},
      "Situation (d) shows that the choice depends on the speaker as well as the event. Some people give tributes from brief notes. Choose what lets you speak calmly."
    ]},
    {h:"Rehearse with your notes", body:[
      "*Exploring Public Speaking* (Chapter 11) gives practical advice for practice. Practice the talk:",
      {list:["**out loud,** not in your head;","**standing up,** if you will stand for the real talk;","**with your real notes,** so you know where everything is on the card;","**for time,** with a timer;","**with a listener,** if you can find one;","**recorded,** so you can hear what listeners will hear."]},
      "Practice the ideas, not the exact sentences. Each run will sound a little different, and that is normal for extemporaneous speaking. As you learn the talk, you may need fewer key words.",
      "**The Speaking Lab records sound only.** Record your practice first. Then check your eyes with a mirror, a friend or a second device: look down at the card, look up, and then speak. Try not to speak while you are looking down (see {{eye-contact}})."
    ]},
    {h:"Speak from a card", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u8-l10-s1", textLabel:"Your speaking card", t:"Your turn 3: speaking from a card", prompt:"Give a talk of about 60 seconds from the speaking card shown. Say the first and last lines as written on the card. Turn each key-word line into full sentences in your own words, cover all three points, and follow the PAUSE cue.", seconds:60, text:"**Speaking card: “A lunchtime walking group”**\n\n**First line (say as written):** “How many of us eat lunch at our desks? Yesterday I counted eleven.”\n\n→ walking group = move + talk + fresh air\n\n**1.** 20 min, Tue + Thu, 12:30, main door\n\n**2.** no special clothes; any pace\n\n**3.** last month: tried once, 6 people, back to work awake\n\n(PAUSE)\n\n**Last line (say as written):** “So, Tuesday at 12:30, by the main door. Bring your colleagues and your comfortable shoes.”", rubric:["I said the first line as written on the card","I turned the key words into full sentences","I covered all three points","I paused at the PAUSE cue","I said the last line as written on the card","The talk was about 60 seconds"], model:"How many of us eat lunch at our desks? Yesterday I counted eleven."},
      "Play it back. Did you sound like you were talking to people, or reading? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“How many of us eat lunch at our desks? Yesterday I counted eleven. I’d like to start a lunchtime walking group: a chance to move, talk and get some fresh air.\nHere’s the plan. We walk for twenty minutes on Tuesdays and Thursdays, starting at 12:30 from the main door.\nYou don’t need special clothes, and we go at any pace. Nobody is racing. Some of us walk fast, some walk slowly, and we wait for each other at the corner.\nLast month, a few of us tried it once. Six people came, and we all went back to work feeling more awake. One person said it was the best part of her week. …\nSo, Tuesday at 12:30, by the main door. Bring your colleagues and your comfortable shoes.”", label:"Model answer to Your turn 3 (about 60 seconds)"},
      "The first and last lines are exactly as written on the card. The middle uses the key words, but the sentences are new and conversational. Your middle sentences will be different, and that is the point."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Taking the full preparation outline to the front","Take a short card of key words"],["Reading a script with eyes down the whole time","Use notes, or rehearse the script until you can look up"],["Memorizing every word of a short talk","Memorize the first and last lines; practice the ideas"],["Practicing silently in your head","Practice out loud, standing and timed, with your real notes"],["Cards with long sentences in small letters","Write key words in large letters, and number the cards"]]}
    ]},
    {h:"Key words", body:[
      {terms:["extemporaneous-delivery","manuscript-delivery","memorized-delivery","preparation-outline","speaking-outline"]}
    ]}
   ],
   try:[
    {id:"a1u8-l10-x1", after:0, type:"match", q:"Match each delivery method with its description.", pairs:[
      ["Manuscript","Reading a full written script","The speaker reads every word from the page."],
      ["Memorized","Reciting a script learned by heart","The speaker has no notes, but every word was fixed before the talk."],
      ["Impromptu","Speaking with no preparation","The speaker doesn’t get any time to plan."],
      ["Extemporaneous","Speaking from brief notes after planning and practice","The speaker has prepared the talk but chooses the words while speaking."]]},
    {id:"a1u8-l10-x2", after:0, type:"mcq", q:"What is the biggest risk of memorizing a whole talk?", options:[
      {t:"You will speak too slowly", why:"People more often rush through a memorized talk."},
      {t:"Your listeners will know that you practiced", why:"It’s good if people notice that you practiced. The bigger risk is losing your place."},
      {t:"You will have too much eye contact", why:"Eye contact is good for a talk, so this isn’t a risk."},
      {t:"If you lose one line, it is hard to find your way back", ok:true, why:"The textbook says that it’s very hard to recover if you go blank in a memorized talk."}]},
    {id:"a1u8-l10-x3", after:1, type:"mcq", q:"Which situation is best for a full script?", options:[
      {t:"A quick update at the weekly team meeting", why:"A script would sound stiff in a team meeting, so notes are better."},
      {t:"A statement to reporters about a product recall", ok:true, why:"The exact words matter here, for the law and for people’s safety."},
      {t:"Answering a customer’s question at the counter", why:"There’s no time to write a script when a customer is waiting."},
      {t:"Chatting with new colleagues at lunch", why:"A chat at lunch is a conversation, not a talk."}]},
    {id:"a1u8-l10-x4", after:2, type:"sort", q:"Where does each item belong?", buckets:["Preparation outline","Speaking card"], items:[
      {t:"Every main point written as a full sentence", b:0, why:"In the outline, you write your whole plan in sentences."},
      {t:"“PAUSE” in large letters", b:1, why:"“PAUSE” reminds you to do something while you’re speaking."},
      {t:"The specific purpose: “After my talk, my neighbors will…”", b:0, why:"The purpose helps you plan, but you don’t say it to your listeners."},
      {t:"Key words such as “Pine St: 40 tools”", b:1, why:"You can read a few key words at a glance."},
      {t:"Full transitions between all points", b:0, why:"You write full transitions while you plan. On the card, an arrow or a few words is enough."},
      {t:"Arrows (→) as reminders of the connectives", b:1, why:"On the card, an arrow is enough to remind you of a transition that you planned in full."}]},
    {id:"a1u8-l10-x5", after:2, type:"mcq", q:"What does *Exploring Public Speaking* advise about note cards?", options:[
      {t:"Use as many small cards as you need, and write in small letters so that everything fits", why:"With small letters and many cards, you’d look down more often."},
      {t:"Never use notes", why:"You can use brief notes when you speak extemporaneously."},
      {t:"Use a few larger cards, key words in large letters, and number them", ok:true, why:"If you have only a few clear notes, you can keep looking at your listeners."},
      {t:"Write the whole talk on the cards", why:"The cards would become a script, and you’d start to read."}]},
    {id:"a1u8-l10-x6", after:6, type:"mcq", q:"On a speaking card, which of these is most worth writing almost word for word?", options:[
      {t:"Your first and last sentences", ok:true, why:"If you know these two sentences well, you can start and finish strongly."},
      {t:"Every example you plan to give", why:"You know your examples, so a few key words are enough."},
      {t:"Your transitions, word for word", why:"A few words or an arrow are usually enough to remind you of a transition."},
      {t:"Nothing: leave the card blank", why:"A blank card can’t help you while you’re speaking."}]},
    {id:"a1u8-l10-x7", after:9, type:"mcq", q:"Which practice is closest to the advice in *Exploring Public Speaking*?", options:[
      {t:"Reading the outline silently several times the night before", why:"If you read silently, you don’t practice speaking."},
      {t:"Writing the talk out by hand five times", why:"If you write the talk out, you practice writing, not speaking."},
      {t:"Practicing only the parts of the talk that you find most difficult to remember", why:"Practice the whole talk, not only the hard parts, so that you know how long it takes."},
      {t:"Saying it aloud, standing, with your real notes and a timer", ok:true, why:"Your practice should be as close to the real talk as possible."}]},
    {id:"a1u8-l10-x8", after:9, type:"order", q:"Put these preparation steps in a sensible order.", items:[
      {t:"Write the preparation outline in full sentences", why:"Start with the whole plan, so that you know what you want to say."},
      {t:"Make a speaking card of key words", why:"Now shorten the plan to a few words that you can speak from."},
      {t:"Rehearse aloud, standing and timed, with the card", why:"Practice the talk the way you’ll really give it."},
      {t:"Record one run and listen to it", why:"In the recording, you hear what your listeners will hear. Then you can change what doesn’t work."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Make one speaking card", how:["For a talk, update, toast or introduction you will give, write a full outline first.","Shrink it to one card of key words, with your first and last lines almost in full.","Rehearse once aloud, standing and timed."]},
     {t:"Choose the method on purpose", how:["Before your next time speaking to a group, decide: script, notes, or no preparation?","Write one reason for your choice."]},
     {t:"Reflect", how:["Did my card have key words, not sentences?","Did I look down, look up, and then speak?","Did I practice out loud, not just in my head?"]}
   ], proof:"A preparation outline and the speaking card you made from it."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, sections 11.2 “Methods of Speech Delivery” and 11.4 “Practicing Your Delivery”", note:"The four methods, and practical advice on practice."},{book:"eps", where:"Chapter 6 “Organizing and Outlining Your Speech”, Section 6.4 “Outlining”", note:"Preparation outlines and speaking outlines, with an example of note cards."}]
  },
  /* ===================== LESSON 11 · Practice: plan and record a 3-minute talk ===================== */
  {id:"a1u8-l11", title:"Practice: plan and record a 3-minute talk", minutes:90,
   hook:{q:"*Exploring Public Speaking* suggests an order for planning the parts of a talk. Which is it?", options:["The opening first, then the body, then the closing, in the same order you will say them","The closing first, then everything else","The purpose and central idea, then the body, then the opening and closing","The slides first, then the words"], answer:2,
     reveal:"**The purpose and central idea, then the body, then the opening and closing.** The authors put it simply: you can’t write an introduction if you don’t know what you are introducing. In this lesson you use the whole unit in that order. You plan a 3-minute talk on one card, record it, review it, and then record your starting task from lesson 1 again."},
   goals:[
     "Plan a 3-minute talk on one card, using every step from this unit",
     "Record the talk and review it with a checklist",
     "Record the starting task again and compare the two takes",
     "Choose one planning habit to keep"
   ],
   learn:[
    {h:"Your planning toolkit", body:[
      {lead:"Here is the unit as one checklist, in planning order."},
      {table:[["Lesson","The habit"],["1 Purpose","Write one sentence: after my talk, these listeners will know, feel or do one thing"],["2 Audience","Ask who they are, what they think, and what the situation is"],["3 Topic","Climb down the ladder; make a time budget"],["4 Main points","Choose two or three, as full sentences, each with support"],["5 Patterns","Choose an order that fits the purpose; use PREP for short answers"],["6 Openings","Use an attention-getter, a link and a preview; don’t start with “My talk is about…”"],["7 Connectives","Use a preview, signposts, transitions and a summary"],["8 Closings","Signal the end once, restate the points, and end with a clincher"],["9 Writing for the ear","Use short sentences, few numbers and planned repetition"],["10 Notes","Plan in full, speak from key words, rehearse aloud"]]},
      "You don’t need to remember it all. The planning card in Your turn 1 asks for each step in turn."
    ]},
    {h:"Choose a topic", body:[
      "Choose one topic, or use your own. Choose listeners too: real people you might speak to, such as colleagues, classmates, neighbors or a club. You can invent details. Don’t use real names or addresses.",
      {list:["One change that would make your street, workplace or school better","A skill everyone should learn before the age of twenty","How to give a new colleague a good first week","Why everyone should try volunteering once","Three things I learned from a mistake","A place in your town that visitors usually miss"]},
      "Your talk can inform, persuade or connect. Choose what fits the topic and the listeners."
    ]},
    {h:"Plan on one card", body:[
      {h:"Your turn 1"},
      "In your notes, copy this planning card and fill in every line. Then make a **speaking card** of about 40 words from it (lesson 10): key words, with your first and last lines almost in full.",
      {ex:"Listeners and situation:\nPurpose: After my talk, ___ will ___.\nCentral idea (to say):\nPattern:\nOpening (about 25 s): attention-getter · link · preview\nPoint 1 + support:\nTransition:\nPoint 2 + support:\nTransition:\nPoint 3 + support (optional):\nClosing (about 20 s): signal · summary · clincher\nTime check: 25 s + points + 20 s = about 180 s", label:"Your turn 1: the planning card", mono:true},
      "An example is at the start of the next part. If you get stuck on a line, look back at the lesson for that step."
    ]},
    {h:"Check Your turn 1", body:[
      "Imagine Kwame, who is planning a 3-minute talk for his colleagues. Here is his planning card.",
      {ex:"Listeners and situation: about 20 colleagues at a lunchtime talk; mixed teams; a few already volunteer; most are busy. Meeting room, after lunch, 3 minutes.\nPurpose: After my talk, at least five colleagues will book one volunteering morning this year.\nCentral idea: “Try volunteering just once this year. It’s easy to start, it’s good for you, and it helps more than you expect.”\nPattern: topics (three reasons), strongest last.\nOpening: can-sorting story at the food bank · “So here’s my invitation…” · preview of three reasons.\nPoint 1: easy to start · short slots, no training · “my only skill was reading the date on a can”.\nTransition: “So starting is easy. But what do you get out of it?”\nPoint 2: good for you · the bus driver and the student.\nTransition: “My last reason is the most important.”\nPoint 3: helps more than you expect · 8 people, 2,000 cans, Monday food parcels.\nClosing: “So, to sum up” · three reasons in the same key words · back to the cans · book a morning before Friday.\nTime check: 25 + 45 + 45 + 45 + 20 = 180 s.", label:"Example: Kwame’s planning card"},
      {ex:"“Last spring… sorting cans… laughed… three new friends.”\nVOLUNTEER ONCE: easy · good for you · helps\n1. EASY: one morning, no training; date on a can\n2. GOOD FOR YOU: bus driver + student\n3. HELPS: 8 people → 2,000 cans → Monday parcels\n(PAUSE)\n“…gone back every month. Just once. Book before Friday.”", label:"Kwame’s speaking card (about 40 words)", mono:true}
    ]},
    {h:"Before you record", body:[
      "Do one run-through out loud with a timer before you record. Stand up if you can. Use only your speaking card.",
      {list:["If the run takes much longer than 3 minutes, cut details inside the points, not the closing.","If the opening takes more than about 30 seconds, shorten the story.","If you stop to find your place, add one key word to the card.","Keep your own speaking card beside you, on paper or on another screen. The Speaking Lab shows only a blank planning card, not yours."]},
      "**The Speaking Lab records sound only.** After you record, give your first and last 20 seconds again at a mirror, to a friend or to a second device. Check that you stop, look up and breathe before the first line, and stay still after the last one."
    ]},
    {h:"Your 3-minute talk", body:[
      {h:"Your turn 2"},
      {lab:"speak", task:"a1u8-l11-s1", textLabel:"Your planning card", t:"Your turn 2: your 3-minute talk", prompt:"Give your planned talk of about 3 minutes from your speaking card. Open with an attention-getter and a preview. Give two or three main points, each with one piece of support, and clear connectives. Close with one end signal, a summary and a clincher.", seconds:180, text:"**Your planning card**\n\n**Listeners:** who, and what they think\n\n**Purpose:** after my talk, they will…\n\n**Opening, about 25 seconds:** attention-getter → link → preview\n\n**Point 1 + support** → transition\n\n**Point 2 + support** → transition\n\n**Point 3 + support** (optional)\n\n**Closing, about 20 seconds:** signal once → summary → clincher\n\n**Before you press Record:** stand up, look at your speaking card, breathe.", rubric:["My first sentence was an attention-getter, not “My talk is about…”","I previewed my main points","Each main point had one piece of support","A listener could hear where each new point started","I signaled the end once, restated the points and ended with a clincher","The talk was about 3 minutes (2:40 to 3:20)"], model:"Last spring, I spent one Saturday morning sorting cans at the food bank."},
      "Keep the recording. You will review it in the part after the model."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“Last spring, I spent one Saturday morning sorting cans at the food bank on River Road. I nearly canceled, because it was raining, and I expected to be bored. Instead, I laughed more than I had all month, and I went home with three new friends. … So here’s my invitation: try volunteering just once this year. I’ll give you three reasons: it’s easier to start than you think, it’s good for you, and it helps more than you expect.\n\nFirst, it’s easier to start than you think. Many places need help for just one morning, with no training and no long promise. The food bank, the animal shelter and the library’s reading club all have short slots you can book online. If you can give a whole morning, great. If you can give one hour, many places will still be glad to see you. You don’t need special skills. At the food bank, my only skill was reading the date on a can.”", label:"Model answer to Your turn 2: Kwame’s talk (about 3 minutes)"},
      {ex:"“So starting is easy. But what do you get out of it? That’s my second reason: it’s good for you. You meet people you would never meet at work. I sorted cans next to a retired bus driver and a nursing student. We talked about buses, exams and the best soup in town, and nobody mentioned work once. I went home feeling more connected to this town than I had in years.\n\nMy last reason is the most important: it helps more than you expect. That morning, eight of us sorted about two thousand cans. The manager told us that was enough for the Monday food parcels for the whole neighborhood. Those parcels go to families who are waiting for a first paycheck, or who have just lost a job. Two thousand cans, in one morning. Small jobs add up when many people do them.”", label:"Kwame’s talk: his second and third reasons"},
      {ex:"“So, to sum up: volunteering once is easier to start than you think, it’s good for you, and it helps more than you expect. … Remember the cans I expected to hate? I’ve gone back every month since. You don’t have to go every month. Just once. Choose one morning this year, book it before Friday, and tell me how it went. I’ll be the one by the coffee machine, waiting to hear your story.”", label:"Kwame’s talk: the closing"},
      "Kwame’s talk follows his card. Notice the preview and the signposts (“First”, “my second reason”, “My last reason”). Notice also the question that works as a transition: a real question that the talk answers at once, not a fake question put in the audience’s mouth (lesson 7). Then come the summary, with the same key words as the preview, and the clincher that goes back to the opening. The “…” marks pauses."
    ]},
    {h:"Review your talk", body:[
      "Play your talk once. In your notes, answer each question. Use the times shown in the Speaking Lab to check the parts.",
      {ol:["**Opening:** what was your first sentence? About how long was the opening?","**Preview:** did you name your points before you started them?","**Points:** how many? Did each one have support?","**Connectives:** write down each signpost or transition you hear.","**Closing:** did you signal once? Did you restate the points? What was your last line?","**Time:** how long was the whole talk?"]},
      "Then choose **one** thing to change, and record again if you want to. The Speaking Lab keeps your takes, so you can compare them.",
      {ex:"Opening: “So, um, volunteering.” Then the story. Opening about 40 seconds.\nPreview: no.\nPoints: three, all with support.\nConnectives: “First”, “Also”, “And”.\nClosing: “That’s it, I think.” No summary.\nTime: 3:25.\nMy one change: start straight with the story and add the preview sentence. That should also fix the time.", label:"Example: Ivana’s review"}
    ]},
    {h:"Your final recording", body:[
      "Now record the starting task from lesson 1 again: a short talk to newcomers with one piece of advice. Plan for up to one minute, as before, but this time use what you learned. Don’t listen to your starting take until you have finished this one.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u8-l1-s0-after", textLabel:"Your task", t:"Final recording: advice for newcomers", prompt:"Give a talk of about 90 seconds to a small group of newcomers: one piece of advice for their first month. Think for up to one minute first, without writing a script. Open in a way that makes them want to listen, give your reasons, and finish clearly. This is the same task as in lesson 1.", seconds:90, text:"**Final recording: a short talk to a group.**\n\nImagine a small group of newcomers: new neighbors, new colleagues or new classmates. Choose one group.\n\n**Your task:** give them **one piece of advice** for their first month. Talk for about 90 seconds.\n\nThink for up to one minute. Don’t write a script. Open in a way that makes them want to listen. Give your reasons. Finish clearly, so they know you have ended.\n\nYou can invent any details. Don’t use real names or addresses.", compare:"a1u8-l1-s0", rubric:["A listener could repeat my one piece of advice in one sentence","My first sentence was not “My talk is about…” or “Today I will talk about…”","I gave at least two reasons","My last sentence made it clear that I had finished","The talk was about 90 seconds long (75 to 105 seconds)"]},
      "The Speaking Lab plays your starting take next to this one. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“In my first month in this town, I knew exactly two people: my landlord and the woman at the bakery. If you’re new here, my one piece of advice is this: join one group in your first month. Any group: a choir, a running club, a language exchange, a volunteer team. It doesn’t matter which one.\nI’ll give you two reasons. First, a group gives you a reason to leave the house every week. When you’re new, it’s easy to stay home and wait to feel settled. A group puts a date in your calendar.\nSecond, a group gives you people who see you again. You can meet a hundred people once and still feel alone. When you see the same ten people every Tuesday, they start to ask how your week was. That’s how it worked for me: two people from my Thursday walking group are now my closest friends here.\nSo: one group, in your first month, for a reason to go out and for people who see you again. Your first month is the easiest time to start. Look at the notice board in the library or the community center this week, choose one group, and go.”", label:"Model answer to Your turn 3 (about 90 seconds)"},
      "The model opens with a short story, gives the advice in one sentence, previews two reasons, signposts each one and closes with a summary and a clear step. Yours will be different. The structure is what to compare."
    ]},
    {h:"Compare your two takes", body:[
      "Play your starting recording, then your final one. In your notes, answer for **each** take:",
      {ol:["What was your first sentence?","Could a listener repeat your advice in one sentence?","Did you preview or signpost your reasons?","What was your last sentence? Did you signal the end once?","How long was it?","What is the one planning habit you most want to keep?"]},
      {ex:"Start: first sentence “Okay, so, my advice is… um… try the market.” No preview. The reasons ran together with “and also”. Last line: “So yeah, that’s it.” 72 seconds.\nFinal: started with a story about getting lost on my first day. Advice in one sentence: “Walk to work for your first two weeks.” Then “Two reasons” with “First” and “Second”. Closing: “So, two weeks on foot, and you’ll know this town better than people who have lived here for years.” 88 seconds.\nThe habit I want to keep: planning the last line before I start.", label:"Model: Zainab’s comparison"},
      "If your two takes sound similar, that is useful information too. You’ll see your planning habits most clearly in real talks that you prepare for. Choose one habit and use it on purpose the next time you speak to a group."
    ]},
    {h:"Keep it going", body:[
      "Three small habits keep these skills growing after the unit:",
      {list:["**One card per talk.** Before any talk, update or toast, fill the planning card, even in five minutes.","**First and last lines.** Always plan these two sentences, even when you plan nothing else.","**One timed run aloud.** Before any talk that matters, say it once, standing, with a timer."]},
      "The next units build on this one. Unit 9 is about explaining and informing, Unit 10 about persuasion and Unit 11 about discussion and debate. Unit 12 covers stories, speaking without preparation, and nerves. For slides that support your talk, see the Digital Foundations unit “Presentations people remember” ({{presentation-planning}})."
    ]},
    {h:"Common mistakes in practice", body:[
      {table:[["Mistake","Better"],["Recording before any run-through","Do one timed run aloud first"],["Speaking from the full planning card","Speak from a short card of key words"],["Trying to fix everything in the next take","Make one change per take"],["Judging a take as “good” or “bad”","Check specific parts: first line, preview, connectives, last line, time"],["Comparing yourself with other speakers","Compare your final take with your own start"]]}
    ]},
    {h:"Key words", body:[
      {terms:["central-idea","preview-statement","connective","clincher"]},
      "These four come up most in a planned talk. The rest of the unit’s words are in the glossary."
    ]}
   ],
   try:[
    {id:"a1u8-l11-x1", after:0, type:"match", q:"Match each problem with the habit that fixes it.", pairs:[
      ["“Today I’ll talk about volunteering.”","An attention-getter, then a link","Listeners need a reason to listen before they hear the topic."],
      ["Five main points in 3 minutes","Two or three points with support","Listeners remember fewer points more easily, and 3 minutes is short."],
      ["Facts that sound like a list","Signposts and transitions","With signposts and transitions, listeners can hear where each point starts."],
      ["“So yeah, that’s it.”","Signal once, restate, then a clincher","If you signal the end, restate your points and add a clincher, the talk has a clear, strong ending."],
      ["Reading every word with eyes down","A speaking card of key words","With only key words on a card, you can keep looking at your listeners."]]},
    {id:"a1u8-l11-x2", after:3, type:"mcq", q:"Which pattern does Kwame’s planning card use?", options:[
      {t:"Time order: first, next and last", why:"The story in the opening moves through time, but Kwame’s main points are reasons."},
      {t:"Topics: three reasons, with the strongest last", ok:true, why:"Kwame gives three reasons and keeps the most important one for the end."},
      {t:"Comparison", why:"Kwame doesn’t compare two options."},
      {t:"PREP", why:"PREP fits a short answer, and this is a 3-minute talk with three reasons."}]},
    {id:"a1u8-l11-x3", after:4, type:"mcq", q:"In your timed run-through, the talk takes 4 minutes instead of 3. What should you cut first?", options:[
      {t:"Details inside the main points", ok:true, why:"You can cut extra examples or background and still keep the structure."},
      {t:"The closing", why:"Listeners remember the closing, so keep it."},
      {t:"The preview", why:"The preview takes only a few seconds, and it helps listeners a lot."},
      {t:"Nothing: just speak faster on the day", why:"If you rush, the talk is harder to follow."}]},
    {id:"a1u8-l11-x4", after:4, type:"mcq", q:"In her run-through, Yuki’s opening story takes 50 seconds of her 3 minutes. What is the best change?", options:[
      {t:"Keep it: stories are always good", why:"Even a good story is too long if it takes more than a quarter of the talk."},
      {t:"Remove the closing to make room for the long story", why:"The closing is as important as the opening."},
      {t:"Shorten the story to two or three sentences", ok:true, why:"If the opening takes only about 20 to 30 seconds, there’s time for the points."},
      {t:"Add a second story to balance it", why:"With a second story, the opening would be even longer."}]},
    {id:"a1u8-l11-x5", after:6, type:"spot", q:"In this part of Kwame’s talk, tap the connectives.", ask:"a connective", parts:[
      {t:"“So starting is easy.", flag:true, why:"Kwame sums up his first point here, so this is an internal summary."}," ",
      {t:"But what do you get out of it?", flag:true, why:"The question leads from the first point to the next, so it works as a transition."}," ",
      {t:"That’s my second reason:", flag:true, why:"“My second reason” tells listeners where they are, so it’s a signpost."}," ",
      {t:"it’s good for you.", flag:false, why:"“It’s good for you” is the point itself, not a connective."}," ",
      {t:"You meet people you would never meet at work.”", flag:false, why:"Kwame supports his point here, so this isn’t a connective."}]},
    {id:"a1u8-l11-x6", after:7, type:"mcq", q:"You’ve recorded a practice talk. Which review note will help you most the next time you record it?", options:[
      {t:"“It was okay.”", why:"“Okay” is so general that you don’t know what to change."},
      {t:"“I sounded nervous, I think, and maybe a bit too quiet in some places.”", why:"The note describes a feeling, but it doesn’t tell you what to change."},
      {t:"“It was shorter than Kwame’s.”", why:"It doesn’t help you to compare yourself with someone else. You still don’t know what to change."},
      {t:"“No preview. Next: add ‘I’ll give you three reasons’ after the story.”", ok:true, why:"The note says what was missing and names one change for next time."}]},
    {id:"a1u8-l11-x7", after:10, type:"mcq", q:"When you compare your starting and final recordings, what is most useful to listen for?", options:[
      {t:"Whether you sound like someone from another country", why:"You never had to sound like anyone else in this unit."},
      {t:"Specific planning habits: first line, one clear message, signposts, last line, time", ok:true, why:"You practiced these habits in this unit, and you can check each one in the recordings."},
      {t:"Only whether the second recording is longer", why:"The length alone doesn’t tell you much."},
      {t:"Every grammar mistake, so you can count how many fewer you made in the final take", why:"This unit is about planning a talk, not about grammar."}]}
   ],
   apply:{intro:"Use this lesson in real life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Plan a real talk on one card", how:["Choose a real situation in the next month: a meeting update, a class presentation, a toast, a club announcement.","Fill the planning card, make a speaking card, and do one timed run aloud."]},
     {t:"Give it, then review it", how:["After the real talk, write three lines: what went well, one thing to change, and how long it took.","If you can, ask one listener: “What was my main point?” Did they say your central idea?"]},
     {t:"Reflect", how:["Did I plan the purpose and body before the opening and closing?","Did listeners know where each point started?","Which one habit from this unit will I keep?"]}
   ], proof:"Your 3-minute recording, your planning card, your final recording and a written comparison of the two takes."},
   read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.7 “Sample Outline: Informative Speech on Lord Byron”", note:"A complete sample outline: purpose, central idea, introduction, main points, connectives and conclusion."},{book:"commprac", where:"Chapter 13 “Public Speaking I”, sections 13.6 “Structure and Theme” to 13.9 “Conclusions”", note:"Optional. A short review of the whole unit."}]
  }
  ],
  codex:[
   {id:"talk-purpose-central-idea", title:"Purpose and central idea of a talk", aka:["specific purpose","central idea","main idea statement","main message"], tags:["speaking","public speaking","planning"],
    summary:"How to say what a talk is for in one sentence, and turn it into the main message you say to listeners.",
    levels:{
     starter:[
      "A topic is what a talk is about. It doesn’t tell you what to say. Before planning, write one sentence for yourself: “After my talk, these listeners will know, feel or do one thing.” That is the specific purpose.",
      "Then write the sentence you will actually say to the listeners: the central idea. It gives your main message in words they can repeat.",
      {key:"The purpose is for you, and the central idea is for them. Write one sentence for each."}
     ],
     builder:[
      "Public-speaking textbooks such as *Exploring Public Speaking* (Tucker, Barton and others) build a talk from three statements: the general purpose (to inform, persuade, connect or entertain), the specific purpose, and the central idea, also called the main idea statement.",
      "A useful specific purpose names one audience, one result and one topic. Common problems: too broad (“the history of medicine”), too specialized for the listeners, a verb that doesn’t match (“to inform them why they should…” is persuasive), and two topics joined by “and”. The textbook’s rule is KISS: Keep It Simple, Speaker.",
      "The specific purpose guides what goes in and what stays out. It isn’t said aloud. The central idea comes early in the talk, after the opening."
     ],
     pro:[
      "The central idea often does two jobs: it states the message and previews the main points (“Our homework club needs three more helpers, one evening a month, and you don’t need to be a teacher”). In a speech, unlike a formal essay, it can use “I”, “we” and “you”.",
      "Purpose, not topic, decides the content. One topic with four purposes gives four different talks: facts and routes to inform, reasons and an easy first step to persuade, a personal story to connect, timing and surprise to entertain.",
      "A quick test: say the central idea in one breath. If you can’t, it probably holds two topics. A second test: after the talk, ask one listener what your main point was. If they say your central idea, the plan worked."
     ]},
    related:["purpose-and-audience","presentation-planning","choosing-narrowing-topic","speech-openings"],
    read:[{book:"eps", where:"Chapter 4 “Developing Topics for Your Speech”, sections 4.2 to 4.4"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking, Edition 4.2 (GALILEO Open Learning Materials)", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}],
    checked:"2026-12"},
   {id:"audience-analysis-talks", title:"Audience analysis for a talk", aka:["demographic analysis","psychographic analysis","situational analysis","knowing your audience"], tags:["speaking","public speaking","audience"],
    summary:"Three kinds of questions about who will listen, and how to adjust a talk to the answers.",
    levels:{
     starter:[
      "Before you plan what to say, think about who will listen. Ask three kinds of questions: Who are they? What do they think about the topic? What is the situation: where, when, how long, and why are they there?",
      "Then adjust your words, your examples and your length to them. The message usually stays the same.",
      {key:"Plan from what listeners know, need and feel."}
     ],
     builder:[
      "*Stand up, Speak out* names three kinds of audience analysis: demographic (age, jobs, languages, shared groups), psychographic (knowledge, beliefs, attitudes, values) and situational (size, place, time, why people came). *Exploring Public Speaking* calls the third kind contextual.",
      "Psychographic questions often change a talk most. Listeners who are against an idea need to hear their concern answered first. Listeners who don’t care yet need a reason to care. Listeners who agree need a next step.",
      "Ways to find out: ask the organizer, ask two or three listeners, look at the place and time, arrive early, and check at the start with a show of hands."
     ],
     pro:[
      "Demographic facts are questions to check, not answers. “They are over 70, so they don’t use apps” is a stereotype; “Which apps does this group use?” is a question you can ask. The same applies to culture and language background: a mixed-language audience tells you to plan clear words and structure, not what people believe.",
      "Adapting covers five things: words (remove or explain jargon), examples (from the listeners’ world), starting point (from what they know), length (the real time, for tired or busy listeners) and the reason to listen, which *Exploring Public Speaking* calls WIIFM: “What’s in it for me?”"
     ]},
    related:["purpose-and-audience","presentation-planning","we-accommodation-theory","talk-purpose-central-idea"],
    read:[{book:"eps", where:"Chapter 2 “Audience Analysis and Listening”, sections 2.1 to 2.4"},{book:"susso", where:"Chapter 5 “Audience Analysis”, Section 5.2 “Three Types of Audience Analysis”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking, Edition 4.2", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"},{t:"Stand up, Speak out: The Practice and Ethics of Public Speaking (Open Textbook Library)", url:"https://open.umn.edu/opentextbooks/textbooks/stand-up-speak-out-the-practice-and-ethics-of-public-speaking"}],
    checked:"2026-12"},
   {id:"choosing-narrowing-topic", title:"Choosing and narrowing a topic", aka:["topic selection","topic ladder","time budget"], tags:["speaking","public speaking","planning"],
    summary:"How to find a topic where you, the listeners and the occasion meet, and make it small enough for the time.",
    levels:{
     starter:[
      "A good topic fits three things: you (what you know and care about), the listeners (what they need) and the occasion (why everyone is there, and how long you have).",
      "Most topics start too big. Go down a ladder, one step at a time: from food to food waste, then to food waste at home, then to three habits that halved our family’s food waste. Stop when two or three points fit the time.",
      {key:"Smaller topics make better talks."}
     ],
     builder:[
      "To find ideas, list everything for five minutes before you judge anything, draw a mind map, or ask questions: who, what, why, how, what went wrong, what changed.",
      "A time budget shows the real size of a talk. Speeches often run at about 125 to 150 words per minute (the range Jeremy Rose gives in *Communication in Practice*), so 3 minutes is about 400 words. With about 10 to 15 percent for the opening and 10 percent for the closing (the guide in *Exploring Public Speaking*), each of three main points gets about 45 seconds."
     ],
     pro:[
      "Too broad is the most common problem, but *Exploring Public Speaking* also warns about the opposite: topics so specialized that only experts would care. Other poor fits are topics too technical for the listeners, too personal for the occasion, wrong for the event (a political argument at a wedding), or impossible to check in the time. Speakers are responsible for the accuracy of what they say.",
      "Five fit questions: Do I know enough, or can I find out? Does it matter to these listeners? Does it fit the occasion? Can I cover it with two or three points in the time? Can I say the central idea in one sentence?"
     ]},
    related:["talk-purpose-central-idea","main-points-structure","speaking-rate","ethical-communication"],
    read:[{book:"eps", where:"Chapter 4 “Developing Topics for Your Speech”, Section 4.1 “Getting Started with Your Topic and Purpose”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking, Edition 4.2", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"},{t:"Jeremy Rose, Communication in Practice (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"}],
    checked:"2026-12"},
   {id:"main-points-structure", title:"Main points: how many and how to shape them", aka:["main points","chunking","working memory","grouping, labeling, ordering"], tags:["speaking","public speaking","structure","memory"],
    summary:"Why a talk needs two or three main points, and how to group, label and support them.",
    levels:{
     starter:[
      "Listeners can’t reread, and they can keep only a few groups of ideas in mind at once. So a short talk needs two or three main points, not ten facts.",
      "Each main point is a full sentence that supports your central idea, with one example, story, number or comparison.",
      {key:"Plan two or three points, each with support."}
     ],
     builder:[
      "*Exploring Public Speaking* treats organizing as three steps: grouping similar ideas, labeling each group, and ordering the groups. Ideas that fit no group may not belong in the talk.",
      "Good main points are full sentences (not labels like “Prices” or reminders like “Talk about prices”), separate from each other, about equal in weight and time, and worded in parallel (“Start slower.” “Rest more.” “Run with others.”).",
      "The textbook calls three points safe for a 5- to 7-minute talk, two fine for a short talk, and more than five too many."
     ],
     pro:[
      "Working memory, the small mental space for what we are using now, limits how much listeners can hold. George Miller’s 1956 “seven, plus or minus two” is often quoted. Nelson Cowan’s 2001 review of later research argued that adults hold about four chunks when they can’t rehearse or group items.",
      "Chunking is what makes structure work: grouping twelve facts into three main points turns twelve items into three. In a 3-minute talk, each point has about 45 seconds: one clear sentence, one piece of support and one line on why it matters."
     ]},
    related:["choosing-narrowing-topic","organizational-patterns","connectives-signposts","lecture-listening"],
    read:[{book:"eps", where:"Chapter 6 “Organizing and Outlining Your Speech”, Section 6.1 “Why We Need Organization in Speeches”"}],
    sources:[{t:"Cowan (2001), The magical number 4 in short-term memory, Behavioral and Brain Sciences 24(1) (PubMed)", url:"https://pubmed.ncbi.nlm.nih.gov/11515286/"},{t:"Tucker, Barton and others, Exploring Public Speaking, Edition 4.2", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}],
    checked:"2026-12"},
   {id:"organizational-patterns", title:"Organizational patterns for talks", aka:["chronological pattern","topical pattern","problem–solution","cause–effect","comparison","PREP"], tags:["speaking","public speaking","structure"],
    summary:"Standard orders for main points, and how to choose one that fits the purpose of a talk.",
    levels:{
     starter:[
      "A pattern is a familiar order for the main points of a talk. Listeners know these shapes, so they can follow along:",
      {list:["**Time order:** first, next, last.","**Place:** floor by floor, north to south.","**Topics:** types, parts or reasons.","**Comparison:** A and B side by side.","**Cause and effect:** why it happens, or what it leads to.","**Problem and solution:** what is wrong, and what to do."]},
      {key:"Let the purpose choose the pattern."}
     ],
     builder:[
      "*Exploring Public Speaking* (Chapter 6) describes chronological, spatial, topical, cause–effect, problem–solution and problem–cause–solution patterns. *Stand up, Speak out* (Chapter 10) adds comparison–contrast, biographical and psychological patterns.",
      "Some advice from these books: group long lists of steps into three or four stages; in a topical talk of reasons, put the strongest last; in a persuasive talk, describe the problem before the solution, because a solution without a problem has no context.",
      "Patterns can mix: the main points may follow one pattern and the details inside them another."
     ],
     pro:[
      "For short answers in meetings, classes and interviews, a common business-speaking shape is PREP: Point, Reason, Example, Point. The open textbook *Business Communication Skills for Managers* (Lumen Learning) teaches it for impromptu speaking. It puts the point at both ends, so listeners hear it first and remember it last.",
      "Clue words in a purpose sentence often suggest a pattern: “steps” or “stages” (time order), “types” or “reasons” (topics), “which is better” (comparison), “causes” or “effects” (cause–effect), “we should” (problem–solution). Monroe’s motivated sequence, a longer persuasive pattern, is in Unit 10."
     ]},
    related:["main-points-structure","connectives-signposts","talk-purpose-central-idea","presentation-planning"],
    read:[{book:"eps", where:"Chapter 6 “Organizing and Outlining Your Speech”, Section 6.2 “Patterns of Organization”"},{book:"susso", where:"Chapter 10 “Creating the Body of a Speech”, Section 10.2 “Using Common Organizing Patterns”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking, Edition 4.2", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"},{t:"Stand up, Speak out, Section 10.2 “Using Common Organizing Patterns”", url:"https://saylordotorg.github.io/text_stand-up-speak-out-the-practice-and-ethics-of-public-speaking/s13-02-using-common-organizing-patter.html"},{t:"Business Communication Skills for Managers, 11.3 “Impromptu Speech” (Lumen Learning)", url:"https://courses.lumenlearning.com/suny-oswego-businesscommunicationmgrs2/chapter/11-3-impromptu-speech/"}],
    checked:"2026-12"},
   {id:"speech-openings", title:"Openings for a talk", aka:["introductions","attention-getter","preview statement","hook"], tags:["speaking","public speaking","openings"],
    summary:"What the first 20 seconds of a talk need to do, and which attention-getters fit which listeners.",
    levels:{
     starter:[
      "The first sentence should give listeners a reason to listen. Good first lines are a short story, a question, a surprising fact you have checked, or a sentence about the listeners themselves.",
      "Avoid starting with “My name is… and my talk is about…”, apologies, or a dictionary definition. After the first line, link it to your topic and say what is coming.",
      {key:"Get attention, link it to the topic and preview your points, all in about 20 seconds."}
     ],
     builder:[
      "*Exploring Public Speaking* (Chapter 8) gives an introduction five jobs: get attention, show credibility, build rapport, give the topic and central idea, and preview the main points. It suggests about 10 to 15 percent of the talk for the introduction, and writing it after the body.",
      "A good attention-getter is relevant, true (with a named source for any fact), right for these listeners, short, and comfortable for you to say. Humor works only if it is kind, fits the topic and doesn’t depend on one culture’s references.",
      "Start calmly: arrive, stop, look at the listeners, breathe, then speak. Don’t start while walking to the front."
     ],
     pro:[
      "Claims about tiny attention spans are popular but weak. Neil Bradbury (2016) looked for the evidence behind the claim that attention falls after ten to fifteen minutes in lectures and found that the evidence was weak: the most-quoted source hardly measured attention, and differences between teachers explained more than the format. The “eight-second attention span” figure came from a 2015 Microsoft Canada marketing report, which took it from the website Statistic Brain. Statistic Brain named the US National Library of Medicine and the Associated Press as sources, and neither had any record of the numbers. Researchers such as Gemma Briggs (Open University) point out that attention depends on the task, and there is no evidence that it has shrunk.",
      "Openings matter for a better reason: they set listeners’ expectations and give them the map of the talk. The preview is the first part of that map; connectives and the summary complete it."
     ]},
    related:["speech-closings","connectives-signposts","on-camera-presence","presenting-skills"],
    read:[{book:"eps", where:"Chapter 8 “Introductions and Conclusions”, sections 8.1 and 8.2"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking, Edition 4.2", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"},{t:"Bradbury (2016), Attention span during lectures: 8 seconds, 10 minutes, or more?, Advances in Physiology Education 40(4) (PubMed)", url:"https://pubmed.ncbi.nlm.nih.gov/28145268/"},{t:"“Goldfish MythBusting” (BBC report on the eight-second claim, reprinted in a University of Wisconsin psychology course handout)", url:"https://internet.psych.wisc.edu/wp-content/uploads/532-Master/532-UnitPages/Unit-09/Goldfish_MythBusting.pdf"}],
    checked:"2026-12"},
   {id:"connectives-signposts", title:"Connectives: previews, signposts, transitions and summaries", aka:["signposting","transitions","internal preview","internal summary"], tags:["speaking","public speaking","structure","listening"],
    summary:"The spoken sentences that show listeners where a talk is going, where it is, and where it has been.",
    levels:{
     starter:[
      "Readers can see headings and paragraphs. Listeners only hear words. So a talk needs sentences that show its structure: “I’ll cover three things.” “First…” “Now that we’ve seen the cost, let’s look at the time.” “So far: cheap and quick.”",
      {key:"Say where you are going, where you are, and where you have been."}
     ],
     builder:[
      "*Exploring Public Speaking* (Chapter 6) calls these connectives. Internal previews say what is coming; signposts say exactly where listeners are (“The second step is…”); transitions move from one point to the next, ideally naming both; internal summaries sum up what has been covered. Bridging statements move listeners emotionally to the next step.",
      "In speech, connectives often need a full sentence. A changing slide is not a transition: say it in words. Vary the phrases, avoid “So…” before everything, and avoid fake questions (“You’re probably asking…”). Connectives connect; they don’t add new evidence."
     ],
     pro:[
      "Research on lectures supports spoken organization. Scott Titsworth (2001) found that students learned more right after a lecture when it included organizational cues and they took notes.",
      "The voice is part of the signal: a short pause before a new main point and a slightly slower first sentence mark a new part. Lecture listeners use the same cues; see the study unit on lectures."
     ]},
    related:["lecture-listening","pauses-and-fillers","thought-groups-focus","organizational-patterns"],
    read:[{book:"eps", where:"Chapter 6 “Organizing and Outlining Your Speech”, Section 6.3 “Connective Statements”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking, Edition 4.2", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"},{t:"Titsworth (2001), The effects of teacher immediacy, use of organizational lecture cues, and students’ notetaking on cognitive learning, Communication Education 50(4)", url:"https://scilit.com/publications/148be2b334bee6c6b66fe71cddefbb07"}],
    checked:"2026-12"},
   {id:"speech-closings", title:"Closings for a talk", aka:["conclusions","clincher","end signal","call to action"], tags:["speaking","public speaking","closings"],
    summary:"How to end a talk: signal once, restate the points, and finish with a strong last line.",
    levels:{
     starter:[
      "A good closing does three things: it signals the end, it restates the main points, and it ends with a strong last line called a clincher.",
      "Signal the end only once. Don’t add anything new. Then say your last line, pause, and say “Thank you” or simply stop.",
      {key:"Signal the end once, restate your points, give your clincher, and stop."}
     ],
     builder:[
      "*Exploring Public Speaking* (Chapter 8) suggests about 10 percent of the talk for the conclusion. “In conclusion” is clear, but some listeners switch off when they hear it, so you can also go straight to a summary that sounds final. Repeated endings (“Finally… and one last thing…”) are a false ending.",
      "Restate the points with the same key words as the preview, in a closing sentence of their own, and add no new material, especially no new problem or counter-argument.",
      "Clinchers include a call to action, going back to the opening, picturing the future, a question, a quotation or a short story. For talks that ask for action, a specific call to action (who, what, when) usually fits best."
     ],
     pro:[
      "In list-memory experiments, people recall the first and last items best; Bennet Murdock (1962) measured this serial position effect. A word list isn’t a talk, but speaking teachers use it as one reason to plan the ends of a talk carefully.",
      "If questions follow the talk, keep a one-line final message for after them, so the talk doesn’t end on a small detail. Avoid talking while you walk away, and don’t show with your face that you were unhappy with the talk."
     ]},
    related:["speech-openings","presentation-planning","connectives-signposts","posture-and-movement"],
    read:[{book:"eps", where:"Chapter 8 “Introductions and Conclusions”, Section 8.4 “Structuring the Conclusion”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking, Edition 4.2", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"},{t:"Murdock (1962), The serial position effect of free recall, Journal of Experimental Psychology 64(5) (citation record)", url:"https://modeldb.science/citations/230974"}],
    checked:"2026-12"},
   {id:"writing-for-the-ear", title:"Writing for the ear", aka:["oral style","planned redundancy","spoken style"], tags:["speaking","public speaking","language"],
    summary:"How spoken language differs from written language, and how to write sentences that listeners can follow.",
    levels:{
     starter:[
      "A reader can go back; a listener can’t. So sentences for a talk should be short, with one idea each, everyday words, and “you” and “we”. Use few numbers, and round them honestly.",
      "Repeat the important things on purpose: say your main message at the start, in the middle and at the end.",
      {key:"If you can’t say it in one breath, split it."}
     ],
     builder:[
      "*Stand up, Speak out* (Chapter 13) lists features of spoken language, including shorter sentences, shorter words, more words about the speaker (“I”, “me”), more contractions and more repetition. Its advice is that a talk should be simple enough to be understood in the moment.",
      "Useful tools: one idea per sentence; subject and verb early; the key word at the end, where it is often stressed; verbs instead of heavy nouns (“when we start” for “the implementation of”); and no page words such as “above”, “i.e.” or “the aforementioned”."
     ],
     pro:[
      "*Exploring Public Speaking* calls a talk “linear in time” and calls the solution planned redundancy: purposeful repetition through the introduction, preview, connectives and summary. Using the same short phrase for the central idea each time helps listeners recognize it.",
      "Numbers need care: keep one or two per point, round honestly (“almost half” for 47 percent, not for 38), make them human (“about one in four”) or compare them with something familiar. Test every draft by reading it aloud: fix stumbles, split sentences that need two breaths, and listen to a recording as a stranger would."
     ]},
    related:["thought-groups-focus","breath-and-posture","names-numbers-spelling","connectives-signposts"],
    read:[{book:"eps", where:"Chapter 10 “Language”, Section 10.2 “Standards for Language in Public Speaking”"},{book:"susso", where:"Chapter 13 “The Importance of Language”, Section 13.1 “Oral versus Written Language”"}],
    sources:[{t:"Stand up, Speak out, Section 13.1 “Oral versus Written Language”", url:"https://saylordotorg.github.io/text_stand-up-speak-out-the-practice-and-ethics-of-public-speaking/s16-01-oral-versus-written-language.html"},{t:"Tucker, Barton and others, Exploring Public Speaking, Edition 4.2", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}],
    checked:"2026-12"},
   {id:"notes-outline-script", title:"Notes, outline or script", aka:["delivery methods","extemporaneous speaking","speaking outline","preparation outline","manuscript speaking"], tags:["speaking","public speaking","delivery","rehearsal"],
    summary:"Four ways to deliver a talk, two kinds of outline, and how to rehearse with speaking notes.",
    levels:{
     starter:[
      "You can read a script, memorize it, speak with no preparation, or plan carefully and speak from short notes. For most talks, the last one works best: you know the talk well, and your eyes stay on the listeners.",
      "Plan in full sentences. Speak from key words in large letters. Write your first and last lines almost in full.",
      {key:"Plan in sentences, speak from key words, practice out loud."}
     ],
     builder:[
      "*Exploring Public Speaking* (Chapter 11) describes manuscript, memorized, impromptu and extemporaneous delivery, and says public-speaking classes usually ask for extemporaneous speaking: planned, rehearsed and conversational, from brief notes.",
      "A script is right when exact words matter: a safety or legal statement, a press statement, a formal tribute. Write it for the ear, mark pauses, print it large, and rehearse until you can look up at the end of each sentence.",
      "Memorizing a whole talk takes time, can sound recited, and makes a lost line hard to recover from. Memorize the first and last sentences instead."
     ],
     pro:[
      "Chapter 6 of the same book separates the preparation outline (the full plan in sentences: purpose, introduction, central idea and preview, main points with support, connectives, conclusion) from the speaking outline (key words, large letters, cues such as PAUSE, a few numbered cards). The more you carry, the more you look down.",
      "Chapter 11 advises practicing out loud, standing, with your real notes, for time, with a listener, and with a recording. Practice ideas, not sentences; small differences between runs are normal."
     ]},
    related:["presenter-view","writing-for-the-ear","eye-contact","organizational-patterns"],
    read:[{book:"eps", where:"Chapter 11 “Delivery”, sections 11.2 and 11.4; Chapter 6, Section 6.4 “Outlining”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking, Edition 4.2", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"central-idea", term:"Central idea", def:"The one sentence you say early in a talk that gives your main message, and often previews your points. Also called the main idea statement.", codex:"talk-purpose-central-idea"},
   {id:"demographic-analysis", term:"Demographic analysis", def:"Questions about who the listeners are: their age range, jobs, languages and what they have in common.", codex:"audience-analysis-talks"},
   {id:"psychographic-analysis", term:"Psychographic analysis", def:"Questions about what listeners think: what they know about the topic, what they believe and value, and how they feel about it.", codex:"audience-analysis-talks"},
   {id:"situational-analysis", term:"Situational analysis", def:"Questions about the setting of a talk: place, time, length, audience size, in person or online, and why people came. Some textbooks call it contextual analysis.", codex:"audience-analysis-talks"},
   {id:"topic-narrowing", term:"Narrowing a topic", def:"Going step by step from a broad topic to a small, concrete part of it that fits your time and your listeners, for example from “food” to “three habits that cut our food waste”.", codex:"choosing-narrowing-topic"},
   {id:"main-point", term:"Main point", def:"One of the two or three big ideas in a talk that support the central idea. It is best written as a full sentence.", codex:"main-points-structure"},
   {id:"chunking", term:"Chunking", def:"Grouping small items into larger units that the mind treats as one, like splitting a phone number into three parts. Main points chunk the details of a talk.", codex:"main-points-structure"},
   {id:"working-memory", term:"Working memory", def:"The small mental space where we hold what we are using right now. It holds only a few chunks at a time.", codex:"main-points-structure"},
   {id:"organizational-pattern", term:"Organizational pattern", def:"A standard order for the main points of a talk, such as time order, topics, cause and effect, or problem and solution.", codex:"organizational-patterns"},
   {id:"chronological-pattern", term:"Chronological pattern", def:"Main points in time order: steps, stages or events from first to last.", codex:"organizational-patterns"},
   {id:"topical-pattern", term:"Topical pattern", def:"Main points that are types, parts or reasons of one subject. Often the strongest reason comes last.", codex:"organizational-patterns"},
   {id:"compare-contrast-pattern", term:"Comparison pattern", def:"Main points that put two things side by side to show how they are alike or different, often ending with a recommendation.", codex:"organizational-patterns"},
   {id:"cause-effect-pattern", term:"Cause–effect pattern", def:"Main points that explain why something happens, what it leads to, or both.", codex:"organizational-patterns"},
   {id:"problem-solution-pattern", term:"Problem–solution pattern", def:"Main points that describe a problem and then a way to solve it. A longer version adds the cause in the middle.", codex:"organizational-patterns"},
   {id:"prep-pattern", term:"PREP", def:"A short shape for an answer or comment: Point, Reason, Example, Point. The point comes first and again at the end.", codex:"organizational-patterns"},
   {id:"attention-getter", term:"Attention-getter", def:"The first line or two of a talk, chosen to make people want to listen: a short story, a question, a checked fact, a quotation or a reference to the audience.", codex:"speech-openings"},
   {id:"preview-statement", term:"Preview", def:"A sentence near the start of a talk that names the main points in order: “I’ll cover where, when and how.”", codex:"speech-openings"},
   {id:"serial-position-effect", term:"Serial position effect", def:"In memory tests with lists, people remember the first and last items best. Speaking teachers use it as one reason to plan openings and closings with care.", codex:"speech-closings"},
   {id:"connective", term:"Connective", def:"A word or sentence that joins the parts of a talk and shows listeners where they are: a preview, signpost, transition or summary.", codex:"connectives-signposts"},
   {id:"internal-preview", term:"Internal preview", def:"A sentence in the middle of a talk that tells listeners what the next part will cover.", codex:"connectives-signposts"},
   {id:"internal-summary", term:"Internal summary", def:"A sentence that sums up what a talk has covered so far, before it moves on or ends.", codex:"connectives-signposts"},
   {id:"transition-statement", term:"Transition (in a talk)", def:"A sentence that moves from one main point to the next, ideally naming both: “Now that we’ve seen the cost, let’s look at the time.”", codex:"connectives-signposts"},
   {id:"end-signal", term:"End signal", def:"Words that tell listeners a talk is finishing, such as “To sum up” or a final restatement of the central idea.", codex:"speech-closings"},
   {id:"false-ending", term:"False ending", def:"Signaling the end of a talk and then going on, often more than once: “Finally… and one last thing…”.", codex:"speech-closings"},
   {id:"clincher", term:"Clincher", def:"The strong last line of a talk, such as a call to action, a return to the opening, or a picture of the future.", codex:"speech-closings"},
   {id:"oral-style", term:"Oral style", def:"Language planned for listeners: short sentences with one idea each, everyday words, “you” and “we”, few numbers and planned repetition.", codex:"writing-for-the-ear"},
   {id:"planned-redundancy", term:"Planned redundancy", def:"Repeating and restating key parts of a talk on purpose, through the preview, connectives and summary, so listeners can follow and remember.", codex:"writing-for-the-ear"},
   {id:"preparation-outline", term:"Preparation outline", def:"The full plan of a talk in sentences: purpose, opening, central idea and preview, main points with support, connectives and closing.", codex:"notes-outline-script"},
   {id:"speaking-outline", term:"Speaking notes (speaking outline)", def:"The short notes you hold while you speak: key words in large letters, the first and last lines, and cues such as PAUSE.", codex:"notes-outline-script"},
   {id:"extemporaneous-delivery", term:"Extemporaneous speaking", def:"Giving a planned, practiced talk from brief notes, choosing the exact words as you speak.", codex:"notes-outline-script"},
   {id:"manuscript-delivery", term:"Manuscript speaking", def:"Reading a talk from a full written script, word for word.", codex:"notes-outline-script"},
   {id:"memorized-delivery", term:"Memorized speaking", def:"Giving a talk from a script learned by heart, with no notes.", codex:"notes-outline-script"}
  ],
  bank:[
   {id:"a1u8-q01", lesson:"a1u8-l1", level:1, q:"What is the difference between a specific purpose and a central idea?", options:[
     {t:"They are the same sentence with two different names, used by different teachers", why:"The two sentences are different, and you use them for different things."},
     {t:"The purpose is said first in the talk; the central idea comes at the end", why:"You don’t say the purpose aloud, and the central idea comes early in the talk."},
     {t:"The purpose is for the planner; the central idea is the sentence said to listeners", ok:true, why:"The purpose helps you plan, and the central idea tells listeners your message."},
     {t:"The purpose is always longer, because it has to include every detail of the talk", why:"A purpose sentence doesn’t have to be long, and length isn’t the difference."}]},
   {id:"a1u8-q02", lesson:"a1u8-l1", level:2, q:"Chiara writes: “After my talk, the new members will know how to book the club’s tennis courts.” What makes this a good purpose sentence?", options:[
     {t:"It has one audience, one result and one topic", ok:true, why:"Chiara knows who’s listening, what they’ll learn and that there’s only one topic, so she can plan from it."},
     {t:"It names the general purpose", why:"Chiara doesn’t use the word “inform,” although her aim is clear."},
     {t:"It is short enough to fit on a slide, so it is clear", why:"A purpose sentence isn’t for slides, so it doesn’t matter whether it fits on one."},
     {t:"It uses the word “and”", why:"The sentence doesn’t have an “and,” and that’s good, because there’s only one topic."}]},
   {id:"a1u8-q03", lesson:"a1u8-l1", level:2, q:"Which purpose sentence has the wrong verb for its content?", options:[
     {t:"“To persuade my team to try a stand-up meeting on Mondays.”", why:"The speaker wants to persuade the team, so the verb fits."},
     {t:"“To inform my neighbors about the new trash collection days.”", why:"The speaker wants to tell the neighbors something, so the verb fits."},
     {t:"“To entertain the guests with the story of how the couple met.”", why:"The story of how the couple met will entertain the guests, so the verb fits."},
     {t:"“To inform my classmates why they should stop buying bottled water.”", ok:true, why:"“Why they should” is about persuading people, so “to inform” doesn’t match."}]},
   {id:"a1u8-q04", lesson:"a1u8-l1", level:3, q:"Rui’s topic is the company’s new parental leave policy. He wants colleagues to apply for it on time. What should his central idea do?", options:[
     {t:"Name the topic only: “My talk is about parental leave.”", why:"Rui’s colleagues would hear the topic, but not what they should know or do."},
     {t:"Give the message and the action: who can apply, and by when", ok:true, why:"Rui’s colleagues hear the message in words that they can act on."},
     {t:"Explain the full history of the policy since it started, so nothing is left out", why:"The history of the policy doesn’t help anyone apply on time."},
     {t:"Stay vague, so nobody is offended", why:"If the message is vague, people don’t know what to do."}]},
   {id:"a1u8-q05", lesson:"a1u8-l1", level:1, q:"The KISS rule says “Keep It Simple, Speaker”: one topic per purpose. Which purpose sentence breaks it?", options:[
     {t:"“After my talk, my team will know how to use the new printer.”", why:"There’s one audience, one result and one topic, so the sentence is simple."},
     {t:"“After my talk, the club will know the rules, the budget and next year’s plans.”", ok:true, why:"The rules, the budget and next year’s plans are really three talks."},
     {t:"“After my toast, the guests will feel proud of Ana’s hard work.”", why:"The sentence names one feeling about one person, so it’s simple."},
     {t:"“After my talk, my neighbors will try the new recycling bins this week.”", why:"The neighbors should do one clear thing, so the sentence is simple."}]},
   {id:"a1u8-q06", lesson:"a1u8-l1", level:3, q:"Dong-hyun has 2 minutes at a team meeting. His notes include a request for help with a deadline, a story about his vacation and the new coffee machine. His purpose is to get two people to help with the deadline. What should he do?", options:[
     {t:"Keep all three, because colleagues like variety", why:"The vacation and the coffee machine don’t help him find two people, and they take time from the request."},
     {t:"Start with the coffee machine to warm up", why:"The coffee machine has nothing to do with his request, and he only has 2 minutes."},
     {t:"Keep the request and leave out the other two", ok:true, why:"If he only talks about the deadline, nothing distracts his colleagues from it."},
     {t:"Leave out the request because it might sound demanding", why:"He’s giving the talk to make this request, so he can’t leave it out."}]},
   {id:"a1u8-q07", lesson:"a1u8-l2", level:1, q:"Which is a situational question about an audience?", options:[
     {t:"“What do they believe about the topic?”", why:"What people believe is a psychographic question."},
     {t:"“What languages do they speak at home and at work?”", why:"The languages that people speak are a demographic question."},
     {t:"“How do they feel about change?”", why:"How people feel is a psychographic question."},
     {t:"“How long do I have, and what comes before me?”", ok:true, why:"The time you have and the order of the talks are part of the situation."}]},
   {id:"a1u8-q08", lesson:"a1u8-l2", level:2, q:"Svetlana will explain a new safety rule to warehouse staff who think the old rule was fine. What should she do first in her talk?", options:[
     {t:"List every detail of the new rule as quickly as possible", why:"The staff think that the old rule was fine. If you don’t talk about that first, they may not listen to details."},
     {t:"Acknowledge why the old rule felt fine, then explain the change", ok:true, why:"People who disagree want to feel heard before they listen to reasons."},
     {t:"Tell them the decision is final and that there is no point discussing it", why:"If people can’t discuss the decision, they often resist it even more."},
     {t:"Tell a joke about safety rules", why:"The staff may think that you don’t take their view seriously."}]},
   {id:"a1u8-q09", lesson:"a1u8-l2", level:2, q:"An organizer says, “Most of the audience are engineers.” What is the most useful next step?", options:[
     {t:"Fill the talk with technical terms to sound credible", why:"You’d be guessing that everyone knows these terms, but some engineers may work in a different field from yours."},
     {t:"Avoid all numbers, because engineers find talks boring", why:"This is a stereotype, and you haven’t checked whether it’s true."},
     {t:"Ask what kind of engineers, and what they already know about the topic", ok:true, why:"You use the fact to ask a better question, and the organizer can answer it."},
     {t:"Change the topic to engineering, since that is what the audience knows best", why:"Your topic should come from your purpose, not only from what the audience knows."}]},
   {id:"a1u8-q10", lesson:"a1u8-l2", level:1, q:"What does WIIFM stand for?", options:[
     {t:"What’s In It For Me?", ok:true, why:"Every listener asks this question, even if they don’t say it aloud."},
     {t:"When Is It Finished, Mostly?", why:"The letters would fit, but WIIFM stands for something else."},
     {t:"What Interests Increase Focus Most?", why:"WIIFM isn’t about focus. It’s a question that listeners ask."},
     {t:"Words In, Ideas For Me", why:"WIIFM is a question, and this isn’t one."}]},
   {id:"a1u8-q11", lesson:"a1u8-l2", level:3, q:"Jun gives the same 3-minute talk twice: at 9 a.m. to a team that chose to come, and at 5 p.m. to a team required to attend. What should change most?", options:[
     {t:"His central idea, because the second group is different", why:"The listeners are different, but the message can stay the same."},
     {t:"Nothing, because the content is identical and good content works at any time of day", why:"Tired people who had to come will listen in a different way, even to the same content."},
     {t:"Only his clothes", why:"Jun’s clothes won’t help the second group. The talk itself needs changes."},
     {t:"His opening and length: a reason to care, and a shorter talk", ok:true, why:"The second group is tired and had to come, so they need a reason to care and a shorter talk."}]},
   {id:"a1u8-q12", lesson:"a1u8-l2", level:2, q:"Which version of a sentence fits a general audience at a community meeting?", options:[
     {t:"“The new HVAC system will reduce kWh consumption by 20 percent.”", why:"Many people won’t know the short forms “HVAC” and “kWh.”"},
     {t:"“The new heating and cooling will use a fifth less electricity.”", ok:true, why:"The words are ordinary, and it’s easy to imagine a fifth."},
     {t:"“The building’s energy optimization will be implemented in Q3.”", why:"“Energy optimization” is hard to understand by ear, and “Q3” is a short form from business."},
     {t:"“HVAC upgrades go live in Q3, per the facilities roadmap.”", why:"“HVAC,” “Q3” and “roadmap” are words that many people at the meeting won’t know."}]},
   {id:"a1u8-q13", lesson:"a1u8-l3", level:1, q:"According to *Exploring Public Speaking*, which three things should guide a topic choice?", options:[
     {t:"You, the audience and the context", ok:true, why:"A good topic fits you, your listeners and the occasion."},
     {t:"The slides, the room and the microphone", why:"The slides, the room and the microphone matter later, when you give the talk."},
     {t:"Length, grammar and vocabulary of the talk", why:"The textbook names three other things for choosing a topic."},
     {t:"The news, social media and the weather", why:"You may get ideas from these, but the textbook names three other things."}]},
   {id:"a1u8-q14", lesson:"a1u8-l3", level:2, q:"Moana has 3 minutes at a parents’ night. Her topic is “education”. What is the best next step?", options:[
     {t:"Speak quickly so she can cover all of it", why:"Education is a huge topic, and it won’t fit into 3 minutes even if she speaks quickly."},
     {t:"Choose a different, smaller word, like “schools”", why:"“Schools” is still far too broad for 3 minutes."},
     {t:"Narrow it down to one small part that these parents need", ok:true, why:"For example, she could talk about “three ways to help with homework in ten minutes a night.”"},
     {t:"Keep “education” and add a second topic to make it more interesting", why:"With a second topic, there’d be even more to cover."}]},
   {id:"a1u8-q15", lesson:"a1u8-l3", level:2, q:"You speak at about 130 words per minute. About how many words fit in a 3-minute talk?", options:[
     {t:"About 130", why:"130 words would only take one minute."},
     {t:"About 1,300", why:"1,300 is ten times 130, so that talk would take ten minutes."},
     {t:"About 260", why:"260 words would only take two minutes."},
     {t:"About 390", ok:true, why:"You say 130 words in each of the 3 minutes, and 130 × 3 = 390."}]},
   {id:"a1u8-q16", lesson:"a1u8-l3", level:3, q:"Farid will speak for 3 minutes at a cousin’s engagement party. Which topic fits best?", options:[
     {t:"Why marriage laws should change", why:"People at an engagement party don’t want to hear a political argument."},
     {t:"How the couple helped each other through their first year in a new city", ok:true, why:"The story is personal and warm, and it’s the right size for a celebration."},
     {t:"The history of engagement rings, from ancient times to today, in many different countries", why:"The topic is far too broad, and it isn’t about the couple."},
     {t:"His own job search", why:"The party is for the couple, not for Farid."}]},
   {id:"a1u8-q17", lesson:"a1u8-l3", level:1, q:"You give yourself five minutes to list ideas for a talk. What is the best rule while you write?", options:[
     {t:"Write only ideas you already like", why:"If you judge your ideas early, you’ll have fewer of them."},
     {t:"Stop at the first good idea", why:"If you have more ideas, you can make a better choice."},
     {t:"Write everything first, and judge later", ok:true, why:"Collect all your ideas before you choose one."},
     {t:"Ask a friend to choose your topic for you first", why:"A friend can help later, but write your own list first."}]},
   {id:"a1u8-q18", lesson:"a1u8-l3", level:2, q:"Odile’s topic for a 3-minute talk to retirees is “how 5G radio frequencies are allocated”. What is the main problem?", options:[
     {t:"It is too specialized for these listeners", ok:true, why:"*Exploring Public Speaking* warns against topics that only experts would care about."},
     {t:"It is too broad", why:"The topic is narrow, not broad, but it’s narrow in a way that doesn’t help these listeners."},
     {t:"It is too personal", why:"Radio frequencies aren’t a personal topic."},
     {t:"Nothing: technical topics always work if you speak slowly", why:"Even if Odile speaks slowly and clearly, the topic doesn’t fit these listeners."}]},
   {id:"a1u8-q19", lesson:"a1u8-l4", level:1, q:"What are the three steps of organizing, according to *Exploring Public Speaking*?", options:[
     {t:"Writing, reading and memorizing", why:"The textbook’s steps are about what you do with your ideas before you write the talk."},
     {t:"Opening, body and closing", why:"These are the parts of a finished talk, not the steps for organizing your ideas."},
     {t:"Researching, practicing and getting feedback", why:"These are useful things to do, but they aren’t the textbook’s three steps."},
     {t:"Grouping, labeling and ordering", ok:true, why:"You put similar ideas in a group, give each group a label and then put the groups in order."}]},
   {id:"a1u8-q20", lesson:"a1u8-l4", level:2, q:"Which pair of main points overlaps?", options:[
     {t:"“It saves money.” and “It saves time.”", why:"Saving money and saving time are two different benefits."},
     {t:"“It saves money.” and “It’s cheaper.”", ok:true, why:"If something is cheaper, it saves money, so the two points say the same thing."},
     {t:"“It’s quick.” and “It’s fun.”", why:"Something can be quick without being fun, so these are two different points."},
     {t:"“Mornings are calmer.” and “Evenings are freer.”", why:"One point is about mornings and the other is about evenings, so they don’t overlap."}]},
   {id:"a1u8-q21", lesson:"a1u8-l4", level:2, q:"Alejandro’s three points for a toast are: she taught the whole team, she led the hospital move, and she liked blue pens. What is wrong?", options:[
     {t:"The third point is much smaller than the other two", ok:true, why:"Main points should be about equally important. Alejandro could mention the pens as a small detail inside another point."},
     {t:"There are too many points for a toast", why:"Three points are fine for a toast."},
     {t:"Toasts should be spontaneous, with no main points at all", why:"A toast is clearer if you plan it a little."},
     {t:"The points are too personal", why:"It’s good to be personal in a toast."}]},
   {id:"a1u8-q22", lesson:"a1u8-l4", level:3, q:"Thomas writes his main points as “1. Costs. 2. Talk about timing. 3. Staff.” What should he change?", options:[
     {t:"Add more points", why:"The number of points is fine. The problem is their form."},
     {t:"Make them shorter", why:"Thomas’s points are already very short."},
     {t:"Write each as a full sentence that states the point", ok:true, why:"Thomas has written labels and a reminder, so he still doesn’t know what he wants to say about each one."},
     {t:"Put them in alphabetical order, so they are easy to remember", why:"The order should come from his purpose, not from the alphabet."}]},
   {id:"a1u8-q23", lesson:"a1u8-l4", level:1, q:"Which piece of support is a comparison?", options:[
     {t:"“Last year, our bus broke down twice in one week.”", why:"The speaker tells what happened last year, so this is a short story."},
     {t:"“The council says 300 people use this bus every day.”", why:"The speaker gives a number and says who counted, so this is a fact with a source."},
     {t:"“As the driver told me, ‘This bus is the town’s heartbeat.’”", why:"These are the driver’s own words, so this is a quotation."},
     {t:"“Losing this bus is like closing a bridge.”", ok:true, why:"Everyone can imagine what happens when a bridge closes, so they understand what losing the bus means."}]},
   {id:"a1u8-q24", lesson:"a1u8-l4", level:2, q:"Why did Nelson Cowan’s 2001 review matter for speakers?", options:[
     {t:"It showed that people can remember about seven facts from any talk", why:"Cowan argued for a lower limit, about four chunks."},
     {t:"It suggested that working memory holds only about four chunks, so fewer main points are wiser", ok:true, why:"If working memory holds so little, it’s better to plan only two or three main points."},
     {t:"It proved that visual aids are always better than speech", why:"Cowan wrote about how much memory can hold, not about visual aids."},
     {t:"It showed that memory has no real limit if the listener is interested in the topic", why:"Cowan wrote about a limit. He didn’t say that memory has none."}]},
   {id:"a1u8-q25", lesson:"a1u8-l5", level:1, q:"Which pattern does a talk about “the four stages of getting a driver’s license” most likely use?", options:[
     {t:"Comparison", why:"The talk doesn’t compare two things."},
     {t:"Problem–solution", why:"The talk describes how something is done, not a problem."},
     {t:"Chronological", ok:true, why:"The stages come one after another in time."},
     {t:"Spatial", why:"The talk isn’t about different places."}]},
   {id:"a1u8-q26", lesson:"a1u8-l5", level:2, q:"Svenja wants her building to install bike racks. Which order of main points fits best?", options:[
     {t:"Problem: bikes block the entrance · solution: racks by the side door · vote yes on Monday", ok:true, why:"The neighbors hear what’s wrong, what would help and what they should do."},
     {t:"Racks are cheap · bikes are popular · the entrance", why:"The points don’t follow a pattern, and listeners don’t hear what the problem is."},
     {t:"Please vote yes · racks · bikes", why:"Svenja asks people to vote before they know what the problem is."},
     {t:"The history of the bicycle in our city · the many types of bikes people ride · racks", why:"The history and types of bicycles don’t help her get the racks."}]},
   {id:"a1u8-q27", lesson:"a1u8-l5", level:2, q:"Which reply to “Should we keep the Friday team lunch?” follows PREP?", options:[
     {t:"“Well, there are many views, and it depends, but some people like it and some don’t, so…”", why:"The speaker doesn’t start with a point and doesn’t give an example."},
     {t:"“Last month the form idea came from lunch.”", why:"The speaker gives an example, but no point and no reason."},
     {t:"“Yes.”", why:"The speaker gives only the point, without a reason or an example."},
     {t:"“Yes. It’s the only time we all talk. Last month the new form idea came from that lunch. So let’s keep it.”", ok:true, why:"The speaker gives the point, a reason and an example, and then says the point again."}]},
   {id:"a1u8-q28", lesson:"a1u8-l5", level:3, q:"Mehmet’s purpose: “After my talk, the board will understand why the river floods every spring.” Which pattern fits best?", options:[
     {t:"Comparison", why:"Mehmet doesn’t compare two things."},
     {t:"Cause and effect", ok:true, why:"“Why the river floods” asks for the causes. Mehmet wants the board to understand them, so his talk informs."},
     {t:"Topical, with three kinds of river", why:"The board wants to know why the river floods, and types of river don’t answer that."},
     {t:"PREP, because the board members are busy", why:"PREP fits a short answer, not an explanation of causes."}]},
   {id:"a1u8-q29", lesson:"a1u8-l5", level:1, q:"Priya’s team must choose between two places for the end-of-year party. Which set of main points uses the comparison pattern?", options:[
     {t:"The café is closer, but small. · The boathouse is bigger, but needs a bus. · So, let’s book the boathouse.", ok:true, why:"Priya puts the two places side by side and then chooses one."},
     {t:"First, book a place. · Next, send the invitations. · Last, order the food.", why:"These steps come one after another, so this is time order."},
     {t:"We still have no place. · The good places fill up early in December. · Let’s book one this week.", why:"First there’s a problem and then a way to solve it, so this is problem and solution."},
     {t:"The food. · The music. · The games.", why:"The food, the music and the games are parts of one subject, so this is the topical pattern."}]},
   {id:"a1u8-q30", lesson:"a1u8-l5", level:2, q:"Karin must explain twenty small steps for closing the store at night. What does *Exploring Public Speaking* suggest?", options:[
     {t:"List all twenty, quickly", why:"Listeners can’t remember twenty separate steps."},
     {t:"Choose the five easiest steps and drop the rest", why:"People will make mistakes if Karin leaves out steps that they need."},
     {t:"Group them into three or four stages", ok:true, why:"With three or four stages, listeners can see where each small step belongs."},
     {t:"Give only a handout and say nothing", why:"A handout can help, but Karin still has to explain the steps in a clear structure."}]},
   {id:"a1u8-q31", lesson:"a1u8-l6", level:1, q:"Which is NOT one of the five jobs of an introduction in *Exploring Public Speaking*?", options:[
     {t:"Get attention", why:"Getting attention is the first thing that the introduction should do."},
     {t:"Preview the main points", why:"The introduction should tell listeners which main points are coming."},
     {t:"Build rapport with the listeners", why:"The introduction should bring you closer to your listeners."},
     {t:"Give all the evidence for your points", ok:true, why:"The evidence belongs in the body of the talk."}]},
   {id:"a1u8-q32", lesson:"a1u8-l6", level:2, q:"Kalinda wants to open with a famous quotation she found online. What should she check first?", options:[
     {t:"That it is very long", why:"A shorter quotation is usually better."},
     {t:"That the person really said it, and that it fits her topic", ok:true, why:"People often give the wrong name with a famous quotation, so check it first."},
     {t:"That nobody has used it before", why:"It’s fine if other people have used the quotation before."},
     {t:"That it contains at least one difficult word, so that it sounds impressive", why:"Difficult words may sound impressive, but they don’t help listeners."}]},
   {id:"a1u8-q33", lesson:"a1u8-l6", level:2, q:"Which opening is best for a talk to new students about the campus food bank?", options:[
     {t:"“Hi, I’m Ayaan, and my talk is about the food bank.”", why:"Many talks start this way, and listeners don’t get a reason to listen."},
     {t:"“The dictionary defines a food bank as a place that gives food, free of charge, to people who need it.”", why:"Most students already know what a food bank is."},
     {t:"“If your money runs out before the month does, there’s a room upstairs you should know about.”", ok:true, why:"Students know what it’s like when money runs out, and the sentence leads straight into the topic."},
     {t:"“Sorry, I’m not a good speaker, but I’ll try.”", why:"If you start with an apology, listeners expect less from the talk."}]},
   {id:"a1u8-q34", lesson:"a1u8-l6", level:3, q:"Beatriz opens with a long story that takes 70 seconds of her 3-minute talk. What is the problem?", options:[
     {t:"The opening uses over a third of the time, leaving too little for the points", ok:true, why:"An opening should take about 10 to 15 percent of the talk. For Beatriz, that’s about 20 to 25 seconds."},
     {t:"Stories never work as openings", why:"A short story can be a very good opening."},
     {t:"The story should have been at the end", why:"A story can open a talk. The problem is how long this one is."},
     {t:"Nothing: if the listeners enjoy the story, the length of the opening doesn’t matter at all", why:"Even if people enjoy the story, there isn’t enough time left for the main points."}]},
   {id:"a1u8-q35", lesson:"a1u8-l6", level:1, q:"What does a preview statement do?", options:[
     {t:"Thanks the audience", why:"A preview is about what comes in the talk, not about thanking people."},
     {t:"Gives a surprising fact", why:"A surprising fact at the start is an attention-getter."},
     {t:"Shows a photo of the speaker and the speaker’s job title", why:"A photo and a job title tell listeners who’s speaking, but not what’s coming."},
     {t:"Names the main points before the body starts", ok:true, why:"Listeners hear which points are coming and in what order."}]},
   {id:"a1u8-q36", lesson:"a1u8-l6", level:2, q:"A colleague says, “People have eight-second attention spans now, so open with something shocking.” What is the best reply?", options:[
     {t:"“Yes, I read that a study found goldfish now concentrate for longer than people do.”", why:"Nobody has found a study behind the eight-second figure."},
     {t:"“That figure has no good evidence. I’ll open with something relevant.”", ok:true, why:"You need a good opening because it shows listeners what to expect, not because they stop listening after eight seconds."},
     {t:"“Then I’ll make every sentence shocking.”", why:"If something is shocking but has nothing to do with the topic, listeners get confused."},
     {t:"“Then talks should be eight seconds long.”", why:"There’s no good evidence for the eight seconds, so you can’t plan your talks around them."}]},
   {id:"a1u8-q37", lesson:"a1u8-l7", level:1, q:"Which connective sums up what has been covered so far?", options:[
     {t:"Internal summary", ok:true, why:"An internal summary looks back at what you’ve already said."},
     {t:"Signpost", why:"A signpost shows listeners where they are now."},
     {t:"Internal preview", why:"An internal preview looks ahead to what’s coming."},
     {t:"Attention-getter", why:"An attention-getter opens a talk."}]},
   {id:"a1u8-q38", lesson:"a1u8-l7", level:2, q:"Which transition is most complete?", options:[
     {t:"“Next.”", why:"One word is so short that listeners may not notice the change."},
     {t:"“So, um, yeah.”", why:"The speaker uses only fillers, so nothing connects the two points."},
     {t:"“Now that we know why the buses are late, let’s look at what we can do.”", ok:true, why:"The speaker names the point that’s finished and the one that comes next."},
     {t:"“Okay, moving on to the next slide now, which is the one about the second thing.”", why:"The speaker talks about the slide, not about how the two ideas are connected."}]},
   {id:"a1u8-q39", lesson:"a1u8-l7", level:2, q:"Tariq’s talk has good points, but listeners say it felt like a list of facts. What is most likely missing?", options:[
     {t:"More facts", why:"With more facts, the list would only get longer."},
     {t:"A longer opening about the speaker", why:"The opening isn’t the problem. Listeners got lost in the body of the talk."},
     {t:"Slides with animations", why:"Listeners still wouldn’t hear how the facts are connected."},
     {t:"Connectives between the points", ok:true, why:"If there are no previews, signposts or transitions, facts seem to come from nowhere."}]},
   {id:"a1u8-q40", lesson:"a1u8-l7", level:3, q:"In a talk, Esi says, “Now, you’re probably wondering how we pay for it. Great question!” What would be better?", options:[
     {t:"Ask the audience to guess the answer first", why:"It’s a real question, but it takes time, and Esi only needs a clear transition here."},
     {t:"“That’s the plan. Now, how do we pay for it?”", ok:true, why:"Esi goes directly to the next point and doesn’t pretend that the audience asked."},
     {t:"“Great question!” with more energy", why:"Esi would still be answering a question that nobody asked."},
     {t:"Skip the cost entirely", why:"Listeners need to know the cost."}]},
   {id:"a1u8-q41", lesson:"a1u8-l7", level:1, q:"What does research on lectures, such as Titsworth (2001), suggest for a speaker?", options:[
     {t:"Spoken signals make no difference, as long as the content itself is good", why:"In the study, students learned more with organizing cues and when they took notes."},
     {t:"Only slides help listeners follow a talk", why:"The cues in the study were spoken, not on slides."},
     {t:"Say the structure out loud: spoken cues help listeners learn", ok:true, why:"When students heard organizing cues, they could follow how the lecture was built."},
     {t:"Leave out structure, so listeners can relax", why:"The study found that structure helps listeners."}]},
   {id:"a1u8-q42", lesson:"a1u8-l7", level:2, q:"Where should new evidence, like a statistic, go?", options:[
     {t:"Inside a main point, as support", ok:true, why:"A main point needs support, and evidence like this gives it."},
     {t:"In a transition, to make it stronger", why:"*Exploring Public Speaking* says that connectives should only connect points, not add evidence."},
     {t:"In the closing, as a surprise", why:"New material doesn’t belong in the closing."},
     {t:"In the preview", why:"The preview tells listeners which points are coming, but it doesn’t prove them yet."}]},
   {id:"a1u8-q43", lesson:"a1u8-l8", level:1, q:"What are the three parts of a closing in *Exploring Public Speaking*?", options:[
     {t:"Thank, apologize, leave", why:"If you apologize, your ending gets weaker."},
     {t:"New fact, joke, questions", why:"A new fact doesn’t belong in the closing."},
     {t:"A long story, a summary and a list of what was left out", why:"The textbook lists three shorter parts, and a list of what you left out isn’t one of them."},
     {t:"Signal the end, restate the main points, clincher", ok:true, why:"The textbook lists these three parts in this order."}]},
   {id:"a1u8-q44", lesson:"a1u8-l8", level:2, q:"Which last line is a call to action?", options:[
     {t:"“Thank you for listening.”", why:"“Thank you” is polite, but it doesn’t ask listeners to do anything."},
     {t:"“Bring one book to the swap table by Friday.”", ok:true, why:"Listeners know what to do and by when."},
     {t:"“That’s all I have.”", why:"The talk just stops, and listeners aren’t asked to do anything."},
     {t:"“Books have shaped human history for thousands of years.”", why:"The sentence says something general about books, but it doesn’t ask for any action."}]},
   {id:"a1u8-q45", lesson:"a1u8-l8", level:2, q:"Lucía says “In conclusion” and then talks for two more minutes with new points. What is this called?", options:[
     {t:"A false ending", ok:true, why:"Lucía announces the end but doesn’t finish."},
     {t:"A preview", why:"A preview comes at the start of a talk or a part."},
     {t:"A clincher", why:"A clincher is the strong last line."},
     {t:"Planned redundancy", why:"Planned redundancy means saying your points again. Lucía adds new ones after the end."}]},
   {id:"a1u8-q46", lesson:"a1u8-l8", level:3, q:"Felix’s talk opened with a story about a broken umbrella. Which clincher goes back to the opening?", options:[
     {t:"“Repair cafés started in Europe and have spread to many countries since then, including ours.”", why:"The spread of repair cafés is new material, and it has nothing to do with the umbrella story."},
     {t:"“Any questions?”", why:"A question to the audience like this one isn’t a clincher."},
     {t:"“And that umbrella? It’s fixed, and it’s by the door of our new repair café.”", ok:true, why:"Felix goes back to the umbrella from his opening, so the start and the end fit together."},
     {t:"“That’s it.”", why:"The talk just stops, and Felix doesn’t mention the umbrella."}]},
   {id:"a1u8-q47", lesson:"a1u8-l8", level:1, q:"What is the serial position effect?", options:[
     {t:"Listeners remember the middle of a list best", why:"People usually remember the middle of a list least."},
     {t:"Speakers always speak faster at the end of a talk", why:"The effect is about what people remember, not about how fast speakers talk."},
     {t:"Talks with more than three points are always forgotten in a day", why:"The effect is about the position of an item, not about the number of points."},
     {t:"People remember the first and last items of a list best", ok:true, why:"Murdock measured this in 1962 with lists of words."}]},
   {id:"a1u8-q48", lesson:"a1u8-l8", level:2, q:"Ji-ho’s talk ends with ten minutes of questions. What should come after the last answer?", options:[
     {t:"Nothing", why:"The last thing people hear would be a detail from a question."},
     {t:"A one-line restatement of her main message", ok:true, why:"If she says her message again, people hear it last, and not some small detail."},
     {t:"A new main point she didn’t have time for", why:"Listeners get confused if there’s new material at the very end."},
     {t:"An apology for not covering everything she planned", why:"If Ji-ho apologizes, her ending gets weaker."}]},
   {id:"a1u8-q49", lesson:"a1u8-l9", level:1, q:"Why does *Exploring Public Speaking* call a talk “linear in time”?", options:[
     {t:"Because it must last exactly one minute per point", why:"The textbook isn’t giving a rule about minutes here."},
     {t:"Because speakers must stand in a straight line", why:"“Linear” describes the talk, not how speakers stand."},
     {t:"Because listeners can’t go back the way readers can", ok:true, why:"As soon as you start the next sentence, the last one is gone."},
     {t:"Because the slides must go in order", why:"A talk without any slides is linear in time too."}]},
   {id:"a1u8-q50", lesson:"a1u8-l9", level:2, q:"Which sentence is written for the ear?", options:[
     {t:"“The work was late because of the supplier. Now we expect to finish in the spring.”", ok:true, why:"The sentences are short, the words are ordinary, and the most important fact comes at the end."},
     {t:"“Notwithstanding the aforementioned delays, completion is anticipated in Q2.”", why:"“Notwithstanding” and “aforementioned” are words for a page, and “Q2” is a short form."},
     {t:"“Completion, following delays caused by the supplier, which we discussed last time, is now expected in spring.”", why:"Listeners have to wait through a long clause before the verb comes."},
     {t:"“Q2 completion (see above).”", why:"This is a short written note, and listeners have nothing above to look at."}]},
   {id:"a1u8-q51", lesson:"a1u8-l9", level:2, q:"Suppose a survey finds that 38 percent of members want longer opening hours. Which spoken version is honest?", options:[
     {t:"“Almost half of you want longer hours.”", why:"38 percent is a lot less than half."},
     {t:"“Most of you want longer hours.”", why:"“Most” means more than half, and 38 percent is less."},
     {t:"“Nearly everyone wants longer hours.”", why:"38 percent is very far from “nearly everyone.”"},
     {t:"“More than a third of you want longer hours.”", ok:true, why:"The number is rounded, it’s easy to imagine, and it’s true."}]},
   {id:"a1u8-q52", lesson:"a1u8-l9", level:3, q:"Ravi’s script says, “As the chart on page 4 shows, the trend is clear.” He is speaking with no slides. What should he say instead?", options:[
     {t:"The same sentence, but louder", why:"There’s no chart that listeners could look at, even if Ravi speaks louder."},
     {t:"“Over the last three years, visits have gone up every year.”", ok:true, why:"Ravi says in words what the chart shows, so listeners don’t need to see it."},
     {t:"“See page 4.”", why:"Listeners don’t have a page 4."},
     {t:"“The trend is clear, as anyone who has studied the data carefully will already know.”", why:"Listeners still don’t learn what the trend is."}]},
   {id:"a1u8-q53", lesson:"a1u8-l9", level:1, q:"Which is an example of planned redundancy?", options:[
     {t:"Saying the central idea in the opening and again in the closing", ok:true, why:"You repeat the most important sentence on purpose, and that helps listeners remember it."},
     {t:"Saying “um” before every sentence", why:"“Um” is a filler, and nobody plans to say it."},
     {t:"Repeating a sentence several times because you lost your place in your notes", why:"You didn’t plan to repeat the sentence, so it isn’t planned redundancy."},
     {t:"Using two slides with the same picture", why:"Planned redundancy is about what you say, not about your slides."}]},
   {id:"a1u8-q54", lesson:"a1u8-l9", level:2, q:"Which rewrite turns the heavy noun phrase “The implementation of the change” into spoken style?", options:[
     {t:"“The change implementation”", why:"The words are in a different order, but it’s still a heavy noun phrase."},
     {t:"“The implementing of the change”", why:"“The implementing” is as heavy as “the implementation.”"},
     {t:"“When we make the change”", ok:true, why:"“We make” is a verb with a clear subject, so it’s easier to understand by ear."},
     {t:"“The aforementioned implementation”", why:"“Aforementioned” makes the phrase even more formal."}]},
   {id:"a1u8-q55", lesson:"a1u8-l10", level:1, q:"What is extemporaneous speaking?", options:[
     {t:"Reading a script aloud", why:"When you read a script aloud, it’s called manuscript speaking."},
     {t:"Speaking with no preparation", why:"When you speak without preparation, it’s called impromptu speaking."},
     {t:"Reciting a talk learned by heart, with no notes at all", why:"When you recite a talk by heart, it’s called memorized speaking."},
     {t:"Giving a planned, practiced talk from brief notes", ok:true, why:"You know the talk well, but you choose the exact words while you speak."}]},
   {id:"a1u8-q56", lesson:"a1u8-l10", level:2, q:"Akosua must read the same safety rules aloud before every factory tour. Which method fits best?", options:[
     {t:"Impromptu, so it sounds fresh each time", why:"Safety rules must be exact and complete, so Akosua shouldn’t make them up each time."},
     {t:"Manuscript: a written script she reads", ok:true, why:"The exact words matter, and every group must hear the same ones."},
     {t:"Extemporaneous, from key words", why:"If Akosua only has key words, she might forget a rule."},
     {t:"No talk at all, only a sign on the wall", why:"Akosua has to read the rules aloud to every group."}]},
   {id:"a1u8-q57", lesson:"a1u8-l10", level:2, q:"Which line belongs on a speaking card rather than a preparation outline?", options:[
     {t:"“Specific purpose: After my talk, five colleagues will volunteer.”", why:"The purpose helps you plan, but you don’t say it to your listeners."},
     {t:"A full paragraph explaining point 2", why:"A paragraph is too long to read while you’re speaking."},
     {t:"“2. HELPS: 8 people → 2,000 cans”", ok:true, why:"You can read these key words at a glance."},
     {t:"Every transition written out in full sentences", why:"On the card, an arrow or a few words is enough for a transition."}]},
   {id:"a1u8-q58", lesson:"a1u8-l10", level:3, q:"Daniel memorized his whole 5-minute talk. Halfway through, he forgets one sentence and stops. What would have helped most?", options:[
     {t:"Planning the ideas, practicing from a key-word card, and memorizing only the first and last lines", ok:true, why:"If you know your ideas and have key words, you can go on even when you forget a sentence."},
     {t:"Memorizing it even more times", why:"Even if he practices more, he can still forget one line and get stuck."},
     {t:"Speaking faster so he wouldn’t forget", why:"People make more mistakes when they speak faster."},
     {t:"A full script in very small print, so that it fits on one page in his pocket", why:"He couldn’t find his place quickly in very small print."}]},
   {id:"a1u8-q59", lesson:"a1u8-l10", level:1, q:"Which practice does *Exploring Public Speaking* recommend?", options:[
     {t:"Reading the outline silently the night before", why:"If you read silently, you don’t practice speaking."},
     {t:"Practicing only the opening", why:"You need to practice the whole talk, not only the opening."},
     {t:"Never practicing, so the talk sounds natural and fresh on the day you give it", why:"If you practice well, you sound more natural, not less."},
     {t:"Practicing aloud, standing, for time, and recording yourself", ok:true, why:"Your practice should be close to the real talk."}]},
   {id:"a1u8-q60", lesson:"a1u8-l10", level:2, q:"Naveen will speak from his phone. Which setup is most sensible?", options:[
     {t:"A small font so the whole talk fits on one screen", why:"Naveen can’t read small text at a glance."},
     {t:"A large font, Do Not Disturb on, and a screen that doesn’t lock", ok:true, why:"Naveen can read his notes easily, and nothing will interrupt him."},
     {t:"Notifications on, in case someone needs him", why:"A message could appear in the middle of his talk."},
     {t:"His full preparation outline, scrolled slowly while he talks", why:"There’s too much text in an outline, so Naveen would read and not really speak."}]},
   {id:"a1u8-q61", lesson:"a1u8-l11", level:1, q:"In what order does the unit plan a talk?", options:[
     {t:"Purpose and central idea, then the body, then the opening and closing", ok:true, why:"You can only introduce the talk once you know what’s in it."},
     {t:"The opening first, then the body, then the closing, in speaking order", why:"The purpose comes first, and you write the opening late."},
     {t:"Slides, then notes, then purpose", why:"You make slides after you’ve planned the talk."},
     {t:"Closing, then the topic, then the listeners", why:"You should think about your topic and your listeners early."}]},
   {id:"a1u8-q62", lesson:"a1u8-l11", level:2, q:"In a 3-minute talk with three points and the usual opening and closing, about how long is each main point?", options:[
     {t:"About 15 seconds", why:"In 15 seconds, you can’t give a point and support it."},
     {t:"About 90 seconds", why:"Three points of 90 seconds would take four and a half minutes."},
     {t:"About 45 seconds", ok:true, why:"You need about 25 seconds to open and 20 to close, so about 135 seconds are left for three points."},
     {t:"About 2 minutes", why:"Three points of 2 minutes would take six minutes."}]},
   {id:"a1u8-q63", lesson:"a1u8-l11", level:2, q:"Bongani was aiming for a 3-minute talk. The review says: “Opening 45 s. No preview. Points had support. Closing: ‘That’s it.’ Time 3:20.” What is the best single change?", options:[
     {t:"Add a fourth main point", why:"With a fourth point, the talk would be longer and less clear."},
     {t:"Speak faster everywhere", why:"If Bongani rushes, the opening and the closing are still weak."},
     {t:"Remove the support from every point, so that the talk fits into three minutes more easily", why:"The points had good support, so Bongani should keep it."},
     {t:"Shorten the opening and use the time for a closing with a summary and a clincher", ok:true, why:"With this one change, Bongani saves time and also gets a better ending."}]},
   {id:"a1u8-q64", lesson:"a1u8-l11", level:3, q:"After her real talk, Leah asks a listener, “What was my main point?” The listener names a minor detail. What does this suggest?", options:[
     {t:"The listener wasn’t paying attention, so the result means nothing", why:"It’s only one listener, but the answer still tells Leah something useful."},
     {t:"Her central idea may need to be said more clearly, and repeated at the start and end", ok:true, why:"If Leah says her main point clearly at the start and again at the end, listeners will notice it more."},
     {t:"She should add more details and examples to every point", why:"With more details, it could be even harder to find her message."},
     {t:"She should never ask listeners questions", why:"It’s good to ask listeners, because you find out what they understood."}]},
   {id:"a1u8-q65", lesson:"a1u8-l11", level:1, q:"Why does the unit ask you to record the lesson 1 task again?", options:[
     {t:"Because the first recording is deleted", why:"You keep the first recording so that you can compare the two."},
     {t:"To practice memorizing", why:"You plan this task for one minute, but you don’t memorize it."},
     {t:"To compare the two takes and hear which planning habits changed", ok:true, why:"It’s fair to compare the two takes because the task is the same."},
     {t:"To check whether your accent has become more like a native speaker’s", why:"You’re working on clear, well-planned talks. You don’t have to sound like anyone else."}]},
   {id:"a1u8-q66", lesson:"a1u8-l11", level:2, q:"You record a talk before you practice and again afterward. Which note comparing the two is most useful?", options:[
     {t:"“First: no preview, ended with ‘So yeah’. Second: ‘Two reasons’ preview and a clear last line.”", ok:true, why:"The note names specific habits that you can count and repeat."},
     {t:"“The second take was better.”", why:"“Better” is so general that you don’t know what to do next time."},
     {t:"“I sounded more confident in the second take, I think, but I’m not sure why.”", why:"The note describes a feeling, but no habit that you could keep."},
     {t:"“Both takes were about the same length, which I suppose is good.”", why:"The length alone doesn’t tell you much."}]}
  ]
});
