/* Writing Craft · Unit 12 · Personal essays and memoir */
ICA.addUnit({
  id:"w1u12", track:"w1", n:12, title:"Personal essays and memoir", icon:"📔",
  blurb:"A personal essay tells a true story from your own life and thinks about what it means. In this unit you choose a small true moment, write it as a scene, add reflection, find your own voice in English, and write about the real people in your story fairly. You start and finish with the same short piece, so you can see what changed.",
  goals:[
    "Explain what a personal essay and a memoir are, and how they differ from a diary or an autobiography",
    "Choose a small true moment and the question you want to explore through it",
    "Write a scene with a place, action and a few sharp details, and use summary to move between scenes",
    "Add reflection that shows your thinking now, without a tacked-on moral",
    "Write in your own voice in clear English, and check it by reading aloud",
    "Write about real people fairly: keep the nonfiction promise, protect privacy and check before you share"
  ],
  read:[
    {book:"ecw", where:"Creative Nonfiction, Chapter 1 “Creative Nonfiction and the Essay: Beyond ‘Just The Facts’”", note:"What creative nonfiction is, and where the essay fits. The example essays are used with permission, so read them on the book’s site."},
    {book:"ecw", where:"Creative Nonfiction, Chapter 2 “Truth and Memory, Truth in Memory”", note:"How memory works in true writing, and what readers expect."},
    {book:"wfs", where:"Chapter 10, Section 10.1 “Narration”", note:"Optional. Telling a story in an essay, with a sample narrative essay in Section 15.2."}
  ],
  sources:[
    {t:"Montaigne, Essays, translated by Charles Cotton (Project Gutenberg, public domain)", url:"https://gutenberg.org/ebooks/3600"},
    {t:"Charles Lamb, Essays of Elia, in The Works of Charles Lamb, vol. 2 (Project Gutenberg, public domain)", url:"https://www.gutenberg.org/ebooks/10343"},
    {t:"Virginia Woolf, The Common Reader (1925) (Project Gutenberg)", url:"https://gutenberg.org/ebooks/64457"},
    {t:"Elements of Creative Writing, 2nd edition (University of Northern Iowa, CC BY-NC 4.0)", url:"https://manifold.open.umn.edu/projects/elements-of-creative-writing-2nd-edition"}
  ],
  checkpoint:["w1u12-q04","w1u12-q11","w1u12-q18","w1u12-q25","w1u12-q32"],
  lessons:[
  /* ===================== LESSON 1 · True stories, small subjects ===================== */
  {id:"w1u12-l1", title:"True stories, small subjects", minutes:70,
   hook:{q:"Imagine that Femi wants to write a personal essay about his grandmother. Which plan gives him the best start?", options:["Her whole life, from childhood to old age, in about 800 words, with the main events in order","One afternoon when she taught him to bargain at the market","A list of her best qualities, kind, strong, funny and wise, with an example of each"], answer:1,
     reveal:"**One afternoon at the market.** A whole life in 800 words can only be a summary, and a summary moves too fast for readers to feel anything. A list of qualities tells readers what to think without showing them. One small moment lets Femi slow down, show his grandmother in action, and think about why it still matters. This lesson shows how to find moments like that."},
   goals:["Explain what a personal essay is, and how it differs from a diary, an autobiography and a memoir","Name the two parts of a personal essay: what happened and what it means","Turn a big topic into one small moment","Write an essay question that gives you something to explore"],
   learn:[
    {h:"What a personal essay is", body:[
      {lead:"A personal essay tells a true story from your own life and thinks about what it means."},
      "You already tell true stories: how you met a friend, the day the car broke down, the first meal you cooked in a new home. A personal essay does this on the page. Two things work together in it: something that happened, and your thinking about it now.",
      "Personal essays belong to a larger family called [[creative-nonfiction|creative nonfiction]]: true writing that uses the tools of stories, such as scenes, details and a clear voice. Here is how the main kinds of true personal writing differ.",
      {table:[["Form","What it covers","Usually written for"],["Journal or diary","Whatever happened today, in any order","Only yourself"],["Autobiography","A whole life, usually in time order","Readers who want the full record"],["[[memoir|Memoir]]","One part or one theme of a life: a year abroad, a parent’s illness, learning a trade","Readers who want to understand that experience"],["[[personal-essay|Personal essay]]","One experience or question, in a few pages","Readers of magazines, blogs, newsletters and collections"]]},
      "This unit focuses on the personal essay, because you can finish one in a week. Everything in it also works for a longer memoir.",
      "Personal essays are not only for professional writers. People write them for a family history, a community newsletter, a blog, an application, or to understand something that happened to them.",
      {key:"A personal essay is a true experience plus your thinking about it."}
    ]},
    {h:"Your starting piece", body:[
      "Before you learn anything new, write one short piece. In lesson 5 you will write about the same moment again, and the Writing Lab will show the two versions side by side. Don’t study first. Write what comes to mind.",
      {lab:"write", tool:"draft", task:"w1u12-l1-s0", words:[150,300], textLabel:"Your brief", t:"Starting task: a small true moment",
       prompt:"Write 150 to 300 words about a small moment from your own life that you still remember clearly, for a reader who wasn’t there. Take about 15 minutes. Don’t polish or check; the lab saves automatically.",
       text:"**Starting task: a small true moment.**\n\nChoose one moment from your own life that you still remember clearly. It can be small: a meal, a trip, a mistake, a conversation, a first day somewhere.\n\n**Your job:** write about it for a reader who wasn’t there. Take about 15 minutes, and don’t polish.\n\nYou choose what to share. Pick a moment you are comfortable keeping on this device. Leave out private details about other people, such as their health or money. Nobody else will see this unless you show them.\n\nThere is no wrong answer. In lesson 5 you will write about the same moment again and compare.",
       rubric:["It is about one moment, not a whole period of my life","A reader who wasn’t there can picture where it happened","There is at least one sentence about what the moment means to me now","Everything in it is true, as well as I remember","It is 150 to 300 words"]},
      "The lab saves your piece on this device only. You will not see a model for this task now. Lesson 5 has one."
    ]},
    {h:"An essay is an attempt", body:[
      "The word “essay” comes from the French writer Michel de Montaigne. In 1580 he published a book called “Essais.” In French, “essai” means an attempt or a try. Each chapter was a try at understanding something: idleness, friendship, smells, his own poor memory, the customs of other peoples.",
      "In one short chapter, “Of Idleness,” Montaigne explains why he started writing. He had gone home to rest and leave his mind in peace. Instead, his mind ran off in every direction, like a runaway horse, and filled with strange ideas. So he began to write those ideas down, hoping that in time his mind would be ashamed of them. You can read the chapter free in Charles Cotton’s 17th-century English translation, which is in the public domain.",
      "That idea is still at the center of the personal essay. You don’t start with a lesson you already know and then prove it. You start with something you want to understand, and the essay is your attempt.",
      "That something is your **[[essay-question|essay question]]**: the question the essay tries to answer. You may never write it in the essay. But knowing it keeps the essay focused.",
      {ex:"Why do I still keep my father’s broken watch?\nWhy was I so angry when my best friend moved away, and so relieved a month later?\nWhat did my grandmother know about bargaining that I didn’t?", label:"Three essay questions"},
      {tip:"A good essay question is one you can’t answer in a sentence. If you already know the answer, you are writing a speech, not an essay."}
    ]},
    {h:"What happened, and what it means", body:[
      "The American writer and teacher Vivian Gornick named the two parts of personal writing in her 2001 book “The Situation and the Story.” The **situation** is what happened: the events, the place, the people. The **story** is the emotional experience underneath: what the writer feels and comes to understand. Together they are called [[situation-and-story|the situation and the story]].",
      "A piece with only the situation reads like a report: this happened, then this. A piece with only the story reads like advice: life is short, be kind. A personal essay needs both, woven together.",
      {fig:'<svg viewBox="0 0 340 214"><defs><marker id="w12a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-panel" x="8" y="8" width="154" height="84" rx="8" stroke-width="2"/><text x="85" y="32" text-anchor="middle" font-weight="bold">What happened</text><text class="s" x="85" y="52" text-anchor="middle">the situation:</text><text class="s" x="85" y="68" text-anchor="middle">events, place,</text><text class="s" x="85" y="84" text-anchor="middle">people</text><rect class="d-lup" x="178" y="8" width="154" height="84" rx="8" stroke-width="2"/><text x="255" y="32" text-anchor="middle" font-weight="bold">What it means</text><text class="s" x="255" y="52" text-anchor="middle">the story:</text><text class="s" x="255" y="68" text-anchor="middle">what you come</text><text class="s" x="255" y="84" text-anchor="middle">to understand</text><path class="d-ink" d="M85 92 L150 136" stroke-width="2" marker-end="url(#w12a1)"/><path class="d-ink" d="M255 92 L190 136" stroke-width="2" marker-end="url(#w12a1)"/><rect class="d-gold" x="70" y="140" width="200" height="66" rx="8" stroke-width="2"/><text x="170" y="166" text-anchor="middle" font-weight="bold">A personal essay</text><text class="s" x="170" y="186" text-anchor="middle">both, woven together</text></svg>', alt:"A diagram. On the left, a box: What happened, the situation: events, place, people. On the right, a box: What it means, the story: what you come to understand. Arrows from both boxes meet in a box below: A personal essay, both, woven together.", cap:"A personal essay needs what happened and what it means."},
      "Imagine that Daniyar is writing about moving to a new country. Here is his first draft:",
      {ex:"I moved to Canada when I was 24. At first everything was hard. The language was difficult and the weather was cold. I missed my family. Slowly I made friends and found a job. Now I am happy here. Moving to a new country teaches you a lot about yourself.", label:"Before: a whole period, and a lesson anyone could write"},
      {ex:"On my third day in Canada, the bus driver said something I didn’t understand. He said it again, louder. Behind me, a line of people waited in the snow. I held out my open hand with all my coins on it. The driver took two and pushed the rest gently back.\n\nI was ashamed then. Now I think of that driver often. He didn’t sigh or roll his eyes. He took what he needed and let me sit down. I have tried to be that person for newcomers at my own job. I don’t always manage it.", label:"After: one moment, and what it means to him"},
      "The second version is about one minute at a bus stop. It has fewer facts and more meaning. It also ends with a small, uncomfortable admission (“I don’t always manage it”). A line like that can make readers trust a writer."
    ]},
    {h:"Think small", body:[
      "The most common problem in a first personal essay is a subject that is too big. “My childhood” or “My year in Seoul” covers hundreds of days. In 800 words you can only summarize them, and a summary carries little feeling. A small subject lets you slow down and show one moment fully.",
      {fig:'<svg viewBox="0 0 340 252"><defs><marker id="w12a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-panel" x="10" y="6" width="320" height="46" rx="8" stroke-width="2"/><text x="170" y="26" text-anchor="middle" font-weight="bold">My grandmother</text><text class="s" x="170" y="43" text-anchor="middle">a whole life</text><path class="d-ink" d="M170 52 V62" stroke-width="2" marker-end="url(#w12a2)"/><rect class="d-panel" x="40" y="66" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="86" text-anchor="middle" font-weight="bold">Summers at her house</text><text class="s" x="170" y="103" text-anchor="middle">a few years</text><path class="d-ink" d="M170 112 V122" stroke-width="2" marker-end="url(#w12a2)"/><rect class="d-panel" x="70" y="126" width="200" height="46" rx="8" stroke-width="2"/><text x="170" y="146" text-anchor="middle" font-weight="bold">Market days</text><text class="s" x="170" y="163" text-anchor="middle">a habit</text><path class="d-ink" d="M170 172 V182" stroke-width="2" marker-end="url(#w12a2)"/><rect class="d-gold" x="90" y="186" width="160" height="60" rx="8" stroke-width="2"/><text x="170" y="207" text-anchor="middle" font-weight="bold">The afternoon she</text><text x="170" y="225" text-anchor="middle" font-weight="bold">taught me to bargain</text><text class="s" x="170" y="240" text-anchor="middle">one moment</text></svg>', alt:"Four boxes, each narrower than the one above, joined by arrows. My grandmother: a whole life. Summers at her house: a few years. Market days: a habit. The afternoon she taught me to bargain: one moment.", cap:"Narrow a big subject down to one moment you can show."},
      {table:[["Too big","Small enough"],["My grandmother","The afternoon she taught me to bargain for tomatoes"],["Learning English","The first time I made a stranger laugh in English"],["My first job","The morning I dropped a tray of forty bread rolls"],["Moving house","The last night in the empty old apartment"]]},
      {tip:"Good places to look for small moments: a first time, a last time, an object you kept, a mistake, a meal, a misunderstanding, a small kindness from a stranger, a moment you changed your mind."},
      "A small moment doesn’t mean a small essay. Daniyar’s minute at the bus stop opens onto a large question: how should we treat people who are struggling? Small subjects often lead to the biggest ideas."
    ]},
    {h:"Find your small moments", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app.",
      {ol:["List ten small moments from your own life. Use the ideas in the tip above: firsts, lasts, objects, mistakes, meals, misunderstandings, kindnesses. One line each is enough.","Circle the three that still make you feel something: curious, amused, uneasy, warm.","For each of the three, write one essay question: a question you can’t answer in a sentence."]},
      "You choose what to share. Pick moments you are comfortable writing about, and keep the hardest memories for later, or never. If a painful memory comes up, it is fine to stop and do something else. Talking with someone you trust can help. Examples are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Moment: the day I lost my sister’s bracelet at the beach.\nQuestion: Why did she forgive me so fast, when I still haven’t forgiven myself?\n\nMoment: the first meal I cooked for my in-laws.\nQuestion: What was I really trying to prove with that soup?\n\nMoment: an old radio I took from my uncle’s store when it closed.\nQuestion: Why do I keep a radio that doesn’t work?", label:"Three example moments and questions"},
      {list:["**Each moment is small:** one day, one meal, one object.","**Each question has no quick answer.** “What was I trying to prove?” could take the whole essay to explore.","If your questions start with “What is the best…” or “Is it good to…,” they may be general opinion questions. Make them about you: “Why did I…?”, “What did I…?”"]}
    ]},
    {h:"Shapes a personal essay can take", body:[
      "Most personal essays tell one story in time order, with thinking woven in. That is a **narrative essay**, and it is the shape this unit practices. Writers also use other shapes.",
      {table:[["Shape","How it works","Example idea"],["Narrative","One story in time order, with reflection","The day I got lost in a new city"],["[[list-essay|List essay]]","Short parts with numbers or titles","Seven things in my mother’s kitchen drawer"],["[[braided-essay|Braided essay]]","Two or three threads that take turns","Learning to swim at 40, mixed with my father’s fear of water"],["Letter","Written to one person, often someone absent","A letter to the teacher who failed me"]]},
      {warn:"A shape is a tool, not a trick. Choose the one that fits your moment. Most first essays work best as a simple narrative."}
    ]},
    {h:"How shape creates feeling: two old examples", body:[
      "Montaigne’s chapters often follow his mind from one idea to the next, like a conversation with himself. The English writer Charles Lamb, who wrote as “Elia” in the 1820s, used the order of an essay to carry a feeling. In “Dream-Children,” a man tells two children stories about his family. Only at the end do readers learn that he was dreaming: they are the children he never had. Because the sad fact comes last, it affects readers more. So the order of your essay can carry the feeling, not only the words. You can read both writers free online."
    ]},
    {h:"Freewrite about one moment", body:[
      {h:"Your turn 2"},
      "Now go into one of your moments in the lab.",
      {lab:"write", tool:"free", task:"w1u12-l1-s2", seconds:300, textLabel:"Your brief", t:"Your turn 2: five minutes in one moment",
       prompt:"Choose one of your three small moments. Freewrite about it for five minutes. Start with “I remember…” and write everything you can see, hear, smell and feel. Don’t stop or fix anything. When the timer ends, mark the one detail you like best.",
       text:"**Five minutes in one moment.**\n\nChoose one of the three moments you circled in Your turn 1.\n\n**Your job:** write without stopping for five minutes. Begin with “I remember…” and, if you get stuck, write those words again and keep going.\n\nWrite what you saw, heard, smelled, touched and tasted. Write what people said, as well as you remember it. Don’t fix spelling or grammar.\n\nWhen the timer ends, read it once and mark the one detail you like best, for example with [*].",
       rubric:["I wrote for the full five minutes","I stayed with one moment","I wrote at least three things I could see, hear, smell, touch or taste","I marked the detail I like best"]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What you might find in Your turn 2.**",
      {list:["Your first minute may be summary (“It was a hot day and I was nervous”). Details may start to come in the second or third minute, once you stop planning.","Sounds and smells may come back later than pictures, and they can be the strongest details.","The detail you mark may be small and specific: the color of a plastic bag, a word someone said, a cold coin in the hand.","You may discover that a different moment is more interesting. That is useful too. Switch if you want to."]},
      "Keep the freewrite. In lesson 2 you will use details like these to build a scene."
    ]},
    {h:"Big topic, small moment", body:[
      {h:"Your turn 3"},
      "On paper, turn each big topic into one small moment that could start a personal essay. Then write an essay question for one of them. You may invent the moments here; this is practice.",
      {ol:["My childhood","Learning to drive","My first job"]},
      "Examples are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {list:["**My childhood:** the night the power went out and my father told stories by candlelight.","**Learning to drive:** the first time I drove on the highway, with my mother holding the door handle the whole way.","**My first job:** the day a customer shouted at me and my manager walked over, slowly, to stand beside me.","**An essay question for the last one:** “Why do I remember how slowly she walked?”"]},
      "If your moments last more than an afternoon, try again: find one hour inside them."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A subject that covers years (“My life in Brazil”)","One moment from those years"],["Starting with the lesson (“This taught me…”)","Start with a question you want to explore"],["Only events, no thinking","Add what the moment means to you now"],["Only thinking, no events","Show the moment the thinking comes from"],["Choosing a story you aren’t ready to share","Choose a moment you are comfortable writing about"],["Waiting for a dramatic subject","Small, ordinary moments often make the best essays"]]}
    ]},
    {h:"Key words", body:[{terms:["personal-essay","memoir","creative-nonfiction","essay-question","situation-and-story","list-essay","braided-essay"]}]}
   ],
   try:[
    {id:"w1u12-l1-x1", after:0, type:"mcq", q:"Which piece of writing is a personal essay?", options:[
      {t:"A 900-word article on the history of a town’s market", why:"This article gives information about a place. The writer doesn’t tell her own experience or think about it."},
      {t:"A 900-word piece about the night her family lost power, and why it matters", ok:true, why:"The writer tells one true experience from her life and shows what she thinks about it."},
      {t:"A diary entry about what the writer ate and did today", why:"People usually write a diary only for themselves, and it doesn’t shape an experience for readers."},
      {t:"A 300-page book about the writer’s whole life, from her birth in a small town to today", why:"A book that tells a whole life in time order is an autobiography."}]},
    {id:"w1u12-l1-x2", after:0, type:"match", q:"Match each kind of true writing with what it usually covers.", pairs:[
      ["Journal","Daily notes, usually only for yourself","You keep a journal as a private record, and you can write in any order."],
      ["Autobiography","A whole life, usually in time order","The writer of an autobiography wants to give a full record of a life."],
      ["Memoir","One part or theme of a life, often book length","A memoir might be about a year abroad, for example, or about learning a trade."],
      ["Personal essay","One experience and the writer’s thinking, in a few pages","A personal essay is short, it stays with one experience, and the writer thinks about what it means."]]},
    {id:"w1u12-l1-x3", after:2, type:"mcq", q:"What did the French word “essai” mean when Montaigne used it for his book?", options:[
      {t:"A report of facts", why:"Montaigne’s chapters are full of doubts and questions. He doesn’t present settled facts."},
      {t:"A lesson for young readers", why:"Montaigne wrote mostly for himself and his friends, and he didn’t claim to teach."},
      {t:"An attempt, or a try", ok:true, why:"In each chapter, Montaigne tried to understand something. Personal essays still work in this spirit."},
      {t:"A short school assignment", why:"School essays came much later, and they took the name from writers like Montaigne."}]},
    {id:"w1u12-l1-x4", after:3, type:"sort", q:"Daniyar writes an essay about a moment with a bus driver. Sort these lines from it.", buckets:["What happened (the situation)","What it means (the story)"], items:[
      {t:"The driver took two coins and pushed the rest back.", b:0, why:"A camera could record this event."},
      {t:"A line of people waited behind me in the snow.", b:0, why:"This line belongs to the scene. It shows where he is and why he feels under pressure."},
      {t:"I have tried to be that person for newcomers at my job.", b:1, why:"Daniyar tells us here what the moment means to him now."},
      {t:"I held out my open hand with all my coins on it.", b:0, why:"He describes an action in the moment."},
      {t:"Now I think of that driver often.", b:1, why:"“Now” shows that this is the writer today, looking back on the moment."}]},
    {id:"w1u12-l1-x5", after:4, type:"order", q:"Order these essay subjects from the biggest to the smallest.", items:[
      {t:"My twenties", why:"Ten years is far too much for one essay."},
      {t:"The year I worked in a bakery", why:"You’d still have to summarize most of a whole year."},
      {t:"My first week at the bakery", why:"A week is smaller, but it still covers several days."},
      {t:"The morning I dropped forty bread rolls", why:"This is one single moment, so the writer can show it fully."}]},
    {id:"w1u12-l1-x6", after:2, type:"mcq", q:"Rosa wants to write about her old bicycle. Which essay question gives her the most to explore?", options:[
      {t:"What color was my bicycle?", why:"Rosa can answer this question with one word."},
      {t:"Is cycling good exercise?", why:"This general question would suit an article. It doesn’t ask about Rosa’s own experience."},
      {t:"How many kilometers did I ride it before it finally broke down?", why:"This also asks for a fact. Rosa may mention the number in her essay, but there isn’t much to explore in it."},
      {t:"Why couldn’t I sell it, even when I needed the money?", ok:true, why:"Rosa can’t answer this in one sentence, and it’s about her own experience."}]},
    {id:"w1u12-l1-x7", after:4, type:"mcq", q:"Which subject is small enough for a 700-word personal essay?", options:[
      {t:"The evening my neighbor taught me to fold dumplings", ok:true, why:"There is one evening, one activity and one relationship, so the writer has room to show it fully."},
      {t:"My whole life as a newcomer in this city", why:"This subject covers years of experience. In 700 words, the writer could only summarize it."},
      {t:"Ten years of working in different hospitals", why:"Ten years is far too much time for one short essay."},
      {t:"Everything my family taught me about cooking", why:"This subject covers a lifetime of lessons. The writer could choose one meal instead."}]},
    {id:"w1u12-l1-x8", after:7, type:"match", q:"Match each essay shape with how it works.", pairs:[
      ["Narrative essay","One story in time order, with thinking woven in","You tell what happened in time order, and you add your thoughts as you go."],
      ["List essay","Short parts with numbers or titles","One example is an essay about seven things in a kitchen drawer."],
      ["Braided essay","Two or three threads that take turns","For example, a writer could mix swimming lessons with a father’s fear of water."],
      ["Letter essay","Written to one person, often someone absent","Readers feel as if they’re reading somebody else’s letter."]]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Keep a list of small moments", how:["Start a note on your phone or in a notebook called “Small moments.”","Add one moment a day this week: something you saw, remembered or did.","For two of them, write a possible essay question."]},
      {t:"Read one public-domain essay", how:["Find Montaigne’s “Of Idleness” (Cotton’s translation) or Charles Lamb’s “Dream-Children; A Reverie.” Both are free on Project Gutenberg.","Mark one sentence that tells what happened, and one that shows the writer thinking.","Note how long the essay is, and how small its subject is."]},
      {t:"Reflect", how:["Look again at your starting piece. Does it cover one moment, or a longer period?","Which of your small moments do you most want to write about, and why?"]}
     ],
     proof:"A starting piece and a five-minute freewrite in the Writing Lab. A list of small moments, with essay questions for at least three."},
   read:[{book:"owg", where:"Chapter 4, section 4.3 “Glance at Genre: Conflict, Detail, and Revelation”"}, 
    {book:"ecw", where:"Creative Nonfiction, Chapter 1 “Creative Nonfiction and the Essay: Beyond ‘Just The Facts’”", note:"What creative nonfiction is, and where the essay fits."},
    {book:"wwm", where:"Part “Writing your story”", note:"Optional. Personal narrative assignments, with ideas for finding a subject."}
   ]
  },
  /* ===================== LESSON 2 · Scene and summary ===================== */
  {id:"w1u12-l2", title:"Scene and summary", minutes:70,
   hook:{q:"Which opening pulls you into the story more?", options:["“At six in the morning, the chef handed me a knife and a box of onions. ‘Before breakfast,’ he said.”","“When I was nineteen, I worked in a hotel kitchen for a summer. It was hard work, and I learned a lot.”","Both pull you in equally, because both are true"], answer:0,
     reveal:"**The opening with the chef.** It puts you in one place, at one time, with a person doing something. You can see the knife and the box, and you want to know what happens next. That is a **scene**. The other opening is a **summary**: it covers a whole summer in two sentences. Summary has its jobs too, and this lesson shows when to use each."},
   goals:["Tell a scene from a summary, and say what each one is for","Build a scene from a place, an action and a few sharp details","Write remembered dialogue honestly","Choose a tense and keep it steady"],
   learn:[
    {h:"Two speeds: scene and summary", body:[
      {lead:"A true story moves at two speeds. Summary covers time quickly. A scene slows down and shows one moment as it happens."},
      "The Articulation track uses the same idea for spoken stories ([[scene-and-summary|scene and summary]]), and Unit 3 of this track showed the difference between {{showing-telling-figurative|showing and telling}}. A personal essay uses both speeds on purpose.",
      {table:[["","Summary","Scene"],["Time covered","Days, months, years","Seconds or minutes"],["What readers get","Facts and background","A place, people, action, details"],["Sounds like","“That winter I worked nights.”","“At 2 a.m., the phone rang twice and stopped.”"],["Good for","Moving through time, giving context","The moments that matter most"]]},
      {fig:'<svg viewBox="0 0 340 204"><defs><marker id="w12a3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><text class="s" x="85" y="16" text-anchor="middle">Time in the story</text><text class="s" x="265" y="16" text-anchor="middle">Space on the page</text><text x="10" y="42" font-weight="bold">Summary</text><rect class="d-panel" x="10" y="50" width="150" height="36" rx="6" stroke-width="2"/><text x="85" y="73" text-anchor="middle">3 years</text><path class="d-ink" d="M164 68 H194" stroke-width="2" marker-end="url(#w12a3)"/><rect class="d-lup" x="200" y="50" width="36" height="36" rx="6" stroke-width="2"/><text class="s" x="244" y="73">2 sentences</text><text x="10" y="118" font-weight="bold">Scene</text><rect class="d-panel" x="10" y="126" width="36" height="36" rx="6" stroke-width="2"/><text class="s" x="54" y="149">3 minutes</text><path class="d-ink" d="M120 144 H194" stroke-width="2" marker-end="url(#w12a3)"/><rect class="d-gold" x="200" y="126" width="130" height="36" rx="6" stroke-width="2"/><text x="265" y="149" text-anchor="middle">2 paragraphs</text><text class="s" x="170" y="194" text-anchor="middle">Summary speeds time up. A scene slows it down.</text></svg>', alt:"A diagram with two rows. Summary: three years of story time become two sentences on the page. Scene: three minutes of story time become two paragraphs on the page. Caption line: Summary speeds time up. A scene slows it down.", cap:"Summary covers a lot of time in little space. A scene does the opposite."},
      {key:"Use scenes for the moments that matter. Use summary to get between them."}
    ]},
    {h:"What a scene needs", body:[
      "A scene doesn’t need to be long. Four or five sentences can be enough. But it usually has these parts:",
      {list:["**A place and a time.** Where are we, and when? “At six in the morning, in the hotel kitchen.”","**A person doing something.** Action moves a scene: someone hands, drops, waits, laughs, walks out.","**A few sharp details.** Two or three things readers can see, hear, smell, touch or taste ([[sensory-detail|sensory details]]).","**Something that matters.** It can be a small change, a question or a risk. Without it, a scene is only a description.","**Sometimes, words that were spoken.** One short line can bring a person to life."]},
      {ex:"At six in the morning, the chef handed me a knife and a box of onions. “Before breakfast,” he said, and walked away. The knife was heavier than any knife at home. By the tenth onion my eyes were streaming, and the cook at the next table slid a wet towel toward me without looking up.", label:"A short scene"},
      "In fewer than 60 words, readers get a place, a time, two people, action, three details (the heavy knife, the streaming eyes, the wet towel) and a small kindness. They also get a question: will the writer last the summer?",
      "Details can also start a whole essay. In “Old China” (1823), Charles Lamb starts with the painted figures on his teacups. From there he moves to a remembered talk with his cousin Bridget about the years when they had little money and every small purchase felt like an event. One object carried a whole story."
    ]},
    {h:"Lucía’s first English class: before and after", body:[
      "Suppose Lucía writes about her first English class as an adult.",
      {ex:"My first English class was very stressful. I was nervous because I was the oldest student, and I was afraid to speak. The teacher was nice, though, and she helped me feel better. In the end it was a good experience.", label:"Before: all summary"},
      {ex:"The classroom had twelve desks, and eleven of them were filled with teenagers. I took the last one, by the radiator, which clicked every few seconds like a clock.\n\nThe teacher asked us to say our names and one thing we liked. When it was my turn, my mouth went dry. “I like… cooking?” I said, as if I were asking permission.\n\n“Me too,” she said. “What do you cook?” And for the next two minutes, I forgot I was speaking English.", label:"After: a scene"},
      "The revision never says “nervous,” “stressful” or “nice.” Readers see the full room, hear the clicking radiator, and feel the dry mouth. The teacher’s kindness is in what she does: a real question. The last line shows the change. The scene is longer, but it covers only a few minutes."
    ]},
    {h:"Summary has jobs too", body:[
      "“Show, don’t tell” is too strong as a rule for personal essays. An essay that is all scene is tiring and slow. Summary does four useful jobs:",
      {list:["**Background:** “My parents ran a small store for twenty years.”","**Moving through time:** “The next three weeks were quiet.”","**Habits and repeated events:** “Every Sunday, my uncle called at exactly noon.”","**Joining scenes:** a sentence or two that carries readers from one moment to the next."]},
      {ex:"[Summary] For the rest of that fall, I sat by the radiator and said as little as I could.\n[Scene] Then, one Thursday in November, the teacher handed back our essays, and mine had only one word written on it.", label:"Summary leading into a scene"},
      "Notice the words that signal each speed. Summary uses words like “for the rest of,” “every Sunday,” “usually,” “for years.” A scene starts with a specific time: “one Thursday,” “at six in the morning,” “then.”"
    ]},
    {h:"Scene or summary?", body:[
      {h:"Your turn 1"},
      "Read this practice passage. On paper, label each numbered sentence **scene** or **summary**.",
      {ex:"(1) For most of my childhood, we spent August at my aunt’s farm.\n(2) The days were long and mostly the same.\n(3) One morning, my cousin Ade woke me by dropping a live frog on my pillow.\n(4) It sat there, breathing, its throat going in and out.\n(5) The rest of that August went by in swimming and chores.\n(6) After that summer, Ade and I wrote to each other for ten years.", label:"Tevita’s passage"},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**(1) summary.** It puts many summers in one sentence, as background.","**(2) summary.** It describes a habit, not one day.","**(3) scene.** “One morning” starts a specific moment, with action.","**(4) scene.** It stays in the same moment and slows it down with a sharp detail.","**(5) summary.** It puts weeks of ordinary days in one sentence.","**(6) summary.** It puts ten years of letters in one sentence."]},
      "Notice how the passage speeds up (1–2), slows down for one moment (3–4), then speeds up again (5–6). Most personal essays move like this."
    ]},
    {h:"Choosing details from memory", body:[
      "When you remember a moment, many details may come back. A scene doesn’t need all of them. Choose two or three that really help the scene.",
      {table:[["Weak detail","Why it is weak","Stronger detail"],["The room was big.","Vague: readers can’t picture it","Twelve desks, eleven of them filled with teenagers"],["The weather was nice.","Could be any day","The first warm day, when everyone carried their coats"],["She looked sad.","Telling, not showing","She folded the same napkin three times"]]},
      "Don’t forget the other senses. Sounds, smells and the feeling of things in the hand often bring a memory back more strongly than sight. The radiator’s click and the heavy knife work because readers don’t expect them.",
      {tip:"If you can’t remember a detail, don’t invent it. Use one you do remember, or say plainly that you don’t remember: “I can’t remember what she wore, only her voice.” Lesson 5 explains why."}
    ]},
    {h:"Dialogue you can’t remember word for word", body:[
      "Almost nobody remembers conversations word for word. Memoir readers know this. They accept **[[reconstructed-dialogue|reconstructed dialogue]]**: lines that give the sense and the manner of what was said, as close as you can remember.",
      {list:["**Only write lines if you remember their general meaning.** Don’t give people words, opinions or secrets they never shared.","**Keep it short.** One or two lines usually bring a person to life. Long speeches sound invented.","**Use the way the person spoke:** their pauses, their favorite word, their language. “Eat, eat,” my grandmother said, which was all the English she needed.","**When you aren’t sure, report it instead of quoting it:** “She told me something like: don’t apologize for your accent.”"]},
      "Quoted words with quotation marks are [[direct-speech|direct speech]]. Reported words without them are indirect speech. Indirect speech is a good choice when you remember the meaning but not the words."
    ]},
    {h:"Past or present tense", body:[
      "Most personal essays tell the story in the past tense: “The chef handed me a knife.” It is natural, and readers expect it.",
      "Some writers tell a scene in the present tense: “The chef hands me a knife.” It can feel close and immediate, like the [[historical-present|historical present]] in spoken stories. It is a choice, not a rule.",
      {list:["**Choose one tense for the story, and keep it.** Switching by accident confuses readers.","**Use the present for now.** Reflection about today is in the present, whatever tense the story uses: “I still have the letters.”","**Past tense makes reflection easier.** The gap between “then” and “now” is already in the grammar. Lesson 3 builds on this."]},
      {ex:"Before: The teacher asks us our names. I said I like cooking, and she smiles.\nAfter: The teacher asked us our names. I said I liked cooking, and she smiled.", label:"Fixing a tense that slips"}
    ]},
    {h:"Turn a summary into a scene", body:[
      {h:"Your turn 2"},
      "Now write a scene in the lab from a summary in the brief.",
      {lab:"write", tool:"draft", task:"w1u12-l2-s2", start:"memoir-summary", words:[120,250], textLabel:"Your brief", t:"Your turn 2: from summary to scene",
       prompt:"Rewrite the summary in the brief as a scene of 120 to 250 words. Choose one moment, give a place and a time, show people doing things, use two or three sensory details, and use no more than two short lines of speech. Write it in place of the summary. Don’t name the feelings; show them.",
       text:"**From summary to scene.**\n\nThe lab opens a summary from a personal essay about a first trip abroad. This is the part to turn into a scene:\n\n“On my first trip abroad, I got lost in a huge market. I was scared and didn’t know what to do. A boy who was selling oranges helped me find the bus station. I was very grateful.”\n\n**Your job:** rewrite that part as a scene, in place of the summary on the sheet. Imagine it is your memory. This is practice, so you may add details that could be true. In your own essays, use only what you remember.\n\nChoose one moment, perhaps the moment the boy speaks to you.\nGive the place and the time.\nShow people doing things.\nAdd two or three details readers can see, hear, smell, touch or taste.\nUse no more than two short lines of speech.\nDon’t use the words “scared” or “grateful.”",
       rubric:["The scene shows one moment, not the whole day","Readers know where and when it happens","People do things: there is action","I used two or three sensory details, including one that isn’t sight","I showed the feelings instead of naming them","I kept the tense steady"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"By four o’clock, every row of the market looked the same: plastic buckets of chilies, stacks of sandals, a radio playing the same song from three directions. I had passed the woman selling brooms twice.\n\nI stopped at an orange stall and held out my bus ticket, as if it could explain itself. The boy behind the stall was maybe twelve. He read the ticket, said something to his sister, and pulled off his apron.\n\n“Come,” he said. It was the only English word he used.\n\nHe walked fast, peeling an orange as he went, and handed me half without turning around. Ten minutes later, I could see the blue roof of the bus station. When I turned to thank him, he was already walking back into the crowd.", label:"A model scene"},
      {list:["**One moment:** it goes from being lost to reaching the station, which takes about fifteen minutes.","**Place and time:** we are in the market rows at four o’clock.","**Sensory details:** chilies and sandals (sight), the radio from three directions (sound), the peeled orange (taste and touch).","**Feelings shown, not named:** passing the brooms twice shows being lost; holding out the ticket shows being unable to speak; the orange shows kindness.","**There is one line of speech,** and it is short and believable.","Your scene may be very different. Check it against the rubric, not against this model."]}
    ]},
    {h:"Build a bridge", body:[
      {h:"Your turn 3"},
      "Here are two scenes from one essay. On paper, write one or two sentences of **summary** to go between them and carry readers through the time that passes.",
      {ex:"Scene A: The night before I left home, my father gave me his old watch. “It runs slow,” he said. “Like me.”\n\n[Your bridge goes here]\n\nScene B: Five years later, at my own daughter’s first birthday, I noticed the watch had stopped.", label:"Two scenes, five years apart"},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"For five years I wore it every day, and I set it forward every Sunday morning, the way he had. I moved twice, changed jobs once and never thought about the watch at all.", label:"An example bridge"},
      {list:["**It covers the five years quickly,** with summary words: “for five years,” “every Sunday.”","**It keeps the watch in view,** so Scene B makes sense.","**It adds one small habit** (setting the watch forward) that connects the writer to the father without saying so."]},
      "Your bridge may be one sentence. A good bridge is short and keeps the two scenes connected."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Everything in summary, so nothing comes alive","Choose the one or two moments that matter and write them as scenes"],["Everything in scene, so the essay feels slow","Use summary for background and the time between scenes"],["A long list of details","Two or three sharp details that really help"],["Naming feelings (“I was so scared”)","Show what you did, saw and heard"],["Long, perfect dialogue nobody could remember","One or two short lines, or report it without quotation marks"],["The tense slipping between past and present","Choose one tense for the story; use the present for now"]]}
    ]},
    {h:"Key words", body:[{terms:["scene-and-summary","sensory-detail","reconstructed-dialogue","direct-speech","historical-present"]}]}
   ],
   try:[
    {id:"w1u12-l2-x1", after:0, type:"mcq", q:"What is the main difference between a scene and a summary?", options:[
      {t:"A scene shows one moment; a summary covers a lot of time quickly", ok:true, why:"The two move at different speeds, because they cover different amounts of story time."},
      {t:"A scene is always at least one page long, and a summary is only one sentence", why:"A scene can be as short as four or five sentences, as long as it shows one moment."},
      {t:"A summary is a mistake that good writers avoid", why:"Good writers do use summary. They need it to give background, move through time and join scenes."},
      {t:"A scene must include dialogue", why:"Dialogue can help, but many scenes don’t have any."}]},
    {id:"w1u12-l2-x2", after:1, type:"spot", q:"Tap the sensory details in this scene.", ask:"a sensory detail", parts:[
      {t:"It was a difficult evening.", flag:false, why:"The writer only tells us that it was difficult. Readers can’t see, hear, smell, touch or taste anything."},
      " ",
      {t:"The rice had burned to the bottom of the pot,", flag:true, why:"Readers can see the burned rice and almost smell it."},
      " ",
      {t:"and the smoke alarm beeped every thirty seconds.", flag:true, why:"Readers can hear the alarm. It beeps again and again, and that shows the pressure."},
      " ",
      {t:"My brother was upset.", flag:false, why:"The writer names the feeling here and doesn’t show it."},
      " ",
      {t:"He scraped at the pot with a metal spoon.", flag:true, why:"Readers can hear the scraping, and they see what he does with his feelings."}]},
    {id:"w1u12-l2-x3", after:2, type:"order", q:"Put these steps for turning a summary into a scene in a good order.", items:[
      {t:"Choose one moment from the summary", why:"A scene shows one moment, so you need to choose that first."},
      {t:"Set the place and the time", why:"Readers need to know where and when they are before anything happens."},
      {t:"Show what people do", why:"When people do something, the scene starts to move."},
      {t:"Add two or three sensory details", why:"With a few details, the moment feels real to readers."},
      {t:"Add a short line of speech, if you remember one", why:"You don’t have to add this. Use a line of speech only if it’s close to what was really said."}]},
    {id:"w1u12-l2-x4", after:3, type:"sort", q:"Is each sentence scene or summary?", buckets:["Scene","Summary"], items:[
      {t:"Every Friday, my mother made fish soup.", b:1, why:"“Every Friday” describes a habit over many weeks."},
      {t:"At the door, she wiped her hands on her apron and said, “You’re late.”", b:0, why:"Readers see one moment here, with action and speech."},
      {t:"I lived in that apartment for six years.", b:1, why:"The writer covers six years in one sentence."},
      {t:"The key stuck, and I had to lift the door before it would turn.", b:0, why:"This sentence shows one moment through action and touch."},
      {t:"The next few weeks were quiet.", b:1, why:"The sentence moves quickly through several weeks."}]},
    {id:"w1u12-l2-x5", after:3, type:"mcq", q:"In a personal essay, when is summary the better choice?", options:[
      {t:"For the moment the writer most wants readers to see, hear and feel for themselves", why:"The most important moment usually deserves a scene."},
      {t:"Whenever the writer can’t remember any details", why:"If you can’t remember any details, you can choose a different moment or say what you don’t remember. You don’t have to use summary."},
      {t:"To give background or move quickly through time between scenes", ok:true, why:"With a summary, readers get the background and move quickly to the next scene."},
      {t:"Never: good essays are written only in scenes", why:"An essay that has only scenes is slow and tiring. Good writers use summary too."}]},
    {id:"w1u12-l2-x6", after:6, type:"mcq", q:"Jomo is writing about his grandfather’s workshop. Which detail helps the scene most?", options:[
      {t:"The workshop was full of many interesting tools and things.", why:"“Interesting tools and things” is vague, so readers can’t picture anything in particular."},
      {t:"There was a bench, a saw, a hammer, nails, a lamp and a radio.", why:"This is only a list, and none of the things in it stands out."},
      {t:"It was a very special place to me.", why:"The writer tells us how the place felt but doesn’t show why."},
      {t:"Every tool had its outline drawn on the wall, so you could see what was missing.", ok:true, why:"This one detail is unexpected. It shows how careful the grandfather was, and a little about how he thought."}]},
    {id:"w1u12-l2-x7", after:7, type:"mcq", q:"Priyanka remembers that her teacher said something like “Don’t apologize for your accent,” but not the exact words. What is the most honest choice?", options:[
      {t:"Write a long speech in which the teacher explains all her views on accents and on learning languages", why:"In this speech, the teacher would have words and opinions that she never shared."},
      {t:"Report it without quotation marks: “She told me not to apologize for my accent.”", ok:true, why:"When you don’t remember the exact words, you can use indirect speech and still give the meaning honestly."},
      {t:"Leave the teacher out of the essay", why:"Priyanka doesn’t need to leave her teacher out. She can report honestly what the teacher said."},
      {t:"Quote it and add “(exact words)” after it", why:"Priyanka isn’t certain about the words, so she shouldn’t claim that they’re exact."}]},
    {id:"w1u12-l2-x8", after:8, type:"mcq", q:"Hamid tells his scene in the past tense. Which sentence is in the right tense for his reflection about today?", options:[
      {t:"“I still keep the ticket in my wallet.”", ok:true, why:"When you reflect about now, you use the present tense, whatever tense the story is in."},
      {t:"“I still kept the ticket in my wallet.”", why:"Here “still” is about today, but “kept” puts the ticket in the past."},
      {t:"“I would still keep the ticket in my wallet.”", why:"“Would” makes the ticket sound imagined, but this is a fact about today."},
      {t:"“I was still keeping the ticket in my wallet.”", why:"“Was keeping” is about the past, so readers can’t tell that he still has the ticket today."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Write one real scene", how:["Choose one of your small moments from lesson 1.","Write it as a scene of about 150 words: a place and a time, action, two or three details, and one short line of speech if you remember it.","Underline every word that names a feeling. Try to replace one with something people did."]},
      {t:"Notice the two speeds", how:["In a book, a magazine article or a long post you are reading, find one place where it slows down into a scene.","Find the sentence just before it. Is it summary? What words signal the change of speed?"]},
      {t:"Reflect", how:["Which sense came back most strongly when you remembered your moment?","Was anything hard to remember? How did you deal with it honestly?"]}
     ],
     proof:"A scene from a summary in the Writing Lab. One scene from your own life, about 150 words, with a place, action and sensory details."},
   read:[
    {book:"ecw", where:"Creative Nonfiction, Chapter 7 “Imagery and the Senses”", note:"Using the five senses in true writing."},
    {book:"wfs", where:"Chapter 10, Section 10.1 “Narration”", note:"Optional. Telling events in an order readers can follow."}
   ]
  },
  /* ===================== LESSON 3 · Reflection: what it means now ===================== */
  {id:"w1u12-l3", title:"Reflection: what it means now", minutes:65,
   hook:{q:"Imagine that Chidi is writing an essay about the summer his family’s store closed. Which ending is strongest?", options:["“And that summer taught me, more than anything else in my life, that hard work always pays off in the end.”","“In conclusion, life has its ups and downs, and as I learned that summer, we must all accept them.”","“The building sells phones now. I still can’t decide if my father failed, or knew when to stop.”"], answer:2,
     reveal:"**The ending about the building that sells phones.** It returns to a real place, says what is true now, and shows Chidi still thinking. The first ending gives a lesson that the story doesn’t prove: the store closed despite hard work. The “in conclusion” ending could end any essay at all. This lesson shows how to write reflection that grows out of your story."},
   goals:["Tell apart the you in the story and the you who is writing","Use four kinds of reflection: then, now, still wondering and something larger","Replace a tacked-on moral with honest thinking","Place reflection where it helps: at the start, in the middle or at the end"],
   learn:[
    {h:"Two of you in every personal essay", body:[
      {lead:"Every personal essay has two versions of you in it: the one who lived the moment, and the one who is writing about it now."},
      "The **[[experiencing-self|experiencing self]]** is you in the moment. That you doesn’t know how things will turn out. The **[[narrating-self|narrating self]]** is you today, writing. That you knows more: what happened next, what you learned, what you still don’t understand.",
      {fig:'<svg viewBox="0 0 340 188"><defs><marker id="w12a4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-panel" x="10" y="8" width="320" height="58" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle" font-weight="bold">Then: the experiencing self</text><text class="s" x="170" y="53" text-anchor="middle">in the moment; doesn’t know the ending</text><path class="d-ink" d="M70 120 V72" stroke-width="2" marker-end="url(#w12a4)"/><path class="d-ink" d="M270 120 V72" stroke-width="2" marker-end="url(#w12a4)"/><text x="170" y="92" text-anchor="middle" font-weight="bold">reflection</text><text class="s" x="170" y="109" text-anchor="middle">the writer looks back</text><rect class="d-lup" x="10" y="124" width="320" height="58" rx="8" stroke-width="2"/><text x="170" y="148" text-anchor="middle" font-weight="bold">Now: the narrating self</text><text class="s" x="170" y="169" text-anchor="middle">knows more; is still wondering</text></svg>', alt:"Two wide boxes, one above the other. Top: Then, the experiencing self, in the moment, doesn’t know the ending. Bottom: Now, the narrating self, knows more, is still wondering. Two arrows point up from Now to Then, labeled reflection: the writer looks back.", cap:"Reflection is the writer today looking back at the writer then."},
      "Scenes belong mostly to the experiencing self. Reflection is the narrating self speaking. A good essay lets readers hear both, and feel the distance between them.",
      {ex:"Then: I thought the driver was angry with me.\nNow: I think he had seen a hundred newcomers with open hands, and he had decided long ago to be kind about it.", label:"Two selves, one moment"}
    ]},
    {h:"What reflection does", body:[
      "**[[essay-reflection|Reflection]]** is your thinking on the page: what the moment meant, and what it means now. It is the “story” part of Gornick’s [[situation-and-story|situation and story]].",
      "Reflection can make four different moves. Most essays use two or three of them.",
      {table:[["Move","Example from Chidi’s essay"],["What I thought then","At the time, I thought my father had given up."],["What I know now","Now I know he had paid the rent from his savings for two years."],["What I still wonder","I still can’t decide whether closing was a failure or the bravest thing he did."],["Something larger (carefully)","Maybe every family business ends with one person deciding when to stop."]]},
      "Notice the last move says “maybe.” A connection to something larger is strongest when it stays tied to your story and doesn’t claim too much. “Maybe every family business…” invites readers to think. “All family businesses fail” would be a claim the essay can’t support.",
      {key:"Reflection is honest thinking, not a lesson for the reader."}
    ]},
    {h:"Amir’s video calls: before and after", body:[
      "Picture another writer, Amir, who is writing about teaching his father to use video calls. Here is his first draft:",
      {ex:"Last winter I taught my father to use video calls. It was difficult because he kept pressing the wrong buttons. I had to explain many times. Finally he learned, and now he calls my sister every week. This experience taught me that patience is very important and that you are never too old to learn.", label:"Before: summary and a moral"},
      {ex:"The first time, he held the phone so close to his face that my sister could see only one eye. “Is it working?” he shouted, the way he used to shout into the old phone in the hall.\n\nI explained the green button four times that afternoon. By the fourth time, I was explaining it the way he once explained long division to me: slowly, then less slowly, then with a sigh.\n\nI thought I was teaching him something. Now I’m less sure who was learning. He calls my sister every Sunday. He still holds the phone too close, and she has stopped telling him.", label:"After: a scene, then reflection"},
      "The revision has the same events. But the reflection now grows from details: the sigh he learned from his father, the phone still too close. Readers work out the meaning about patience and families themselves. Amir never has to say “patience is important.”"
    ]},
    {h:"The tacked-on moral", body:[
      "A **[[tacked-on-moral|tacked-on moral]]** is a lesson added to the end of a story, often in one sentence: “This taught me to never give up.” It is the most common weak ending in personal essays. It has three problems:",
      {list:["**It tells readers what to think,** after the story has let them think for themselves.","**It is often a cliché** that could end a thousand essays. (See [[cliche|cliché]] in Unit 3.)","**It is often bigger than the story.** One afternoon can’t prove that hard work always pays off."]},
      {table:[["Tacked-on moral","Honest reflection"],["This taught me never to give up.","I didn’t give up, but only because I was too embarrassed to leave."],["I learned that family is the most important thing.","I still don’t know how to talk to my brother, but I know I want to keep trying."],["Everything happens for a reason.","I have looked for a reason for ten years. I have stopped looking."]]},
      "Each honest version is smaller, more specific, and a little surprising. It sounds like one person thinking, not a slogan on a poster."
    ]},
    {h:"Replace the moral", body:[
      {h:"Your turn 1"},
      "On paper, rewrite each tacked-on moral as one or two sentences of honest reflection. You may invent details; this is practice.",
      {ol:["(An essay about failing a driving test three times.) “This experience taught me that failure is the key to success.”","(An essay about a friend who moved away.) “I learned that true friends are always there for you.”","(An essay about a first night shift at a hospital.) “It made me realize that nurses are heroes.”"]},
      "Examples are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**Driving test:** “I passed on the fourth try. I still can’t tell whether the examiner was strict or I was afraid. I leave ten minutes early for everything now.”","**Friend who moved:** “We write less every year. When her name comes up on my phone, I still feel the old, quick happiness, and then a small worry that I have nothing new to say.”","**Night shift:** “At 4 a.m., a nurse with twenty years’ experience showed me how to fold a blanket so it wouldn’t slip. I think about that more than anything else from that night.”"]},
      "Check your versions: are they specific to that story? Do they stay small? Could they end only this essay?"
    ]},
    {h:"Where reflection goes", body:[
      "Reflection doesn’t have to wait for the last paragraph. It can go in three places.",
      {list:["**At the start:** a question or a puzzle that the essay explores. “For years I couldn’t explain why I kept my uncle’s broken radio.”","**In the middle:** one or two sentences between scenes, where the narrating self steps in. “I didn’t know then that this was the last time we would cook together.”","**At the end:** a few sentences of what you understand now, or still don’t."]},
      "Many essays put a little reflection in the middle and more at the end. There is no fixed amount. If readers feel lectured, there is too much. If they finish and ask “so what?”, there is too little.",
      "In “The Modern Essay,” in “The Common Reader” (1925), Virginia Woolf wrote that the main principle of an essay is simply that it should give pleasure. A lecture is rarely a pleasure. Reflection works best when it feels like the writer thinking alongside the reader.",
      {tip:"It is fine to end with what you still don’t know. “I still can’t decide…” is often more honest, and more interesting, than a neat answer."}
    ]},
    {h:"Ending on an image", body:[
      "Another strong way to end is to return to a detail from the story and let it carry the meaning. Amir’s essay ends with his father holding the phone too close. Daniyar’s, from lesson 1, could end with the coins in his hand.",
      {ex:"Ending on a statement: My grandmother taught me to be brave.\nEnding on an image: I still bargain for tomatoes the way she did: one hand on the scale, smiling, not saying a word.", label:"Two possible endings for Femi’s essay (lesson 1)"},
      "An image at the end works when readers have already seen it in the essay. Its meaning has grown as they read. A brand-new image at the end often confuses them.",
      "You can also mix the two: one sentence of reflection, then the image. The Articulation track’s {{story-shape|shape of a spoken story}} ends in a similar way, with a short point."
    ]},
    {h:"Add reflection to a scene", body:[
      {h:"Your turn 2"},
      "Now add reflection to a scene in the lab.",
      {lab:"write", tool:"draft", task:"w1u12-l3-s2", words:[180,380], textLabel:"Your brief", t:"Your turn 2: add reflection",
       prompt:"Tap “Bring in a draft” and choose a scene you wrote: “Your turn 2: from summary to scene” (Unit 12 · Lesson 2) or “Starting task: a small true moment” (Unit 12 · Lesson 1). Add reflection: one sentence of what you thought then, two to four sentences of what you think now, and at most one question. End with honest thinking or an image from the scene. No tacked-on moral.",
       text:"**Add reflection.**\n\nStart with one of your scenes. Tap “Bring in a draft” and choose “Your turn 2: from summary to scene” (Unit 12 · Lesson 2) or “Starting task: a small true moment” (Unit 12 · Lesson 1). The scene from your Apply task is not in the lab, so type or paste it if you want to use it.\n\n**Your job:** add reflection.\n\nFirst, find one place in the middle where you can add a sentence about what you thought or didn’t know then.\nThen, after the scene, write two to four sentences about what you think now.\nYou may add one question you still can’t answer.\nFinally, end with honest thinking or with a detail from the scene.\n\nDon’t end with a lesson for readers, such as “This taught me…”.",
       rubric:["There is at least one sentence about what I thought or didn’t know then","There are two to four sentences about what I think now","The reflection grows from details in the scene","There is no tacked-on moral at the end","The ending is honest thinking or an image from the scene"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "Here is the practice market scene from lesson 2, with reflection added in **bold**.",
      {ex:"…He walked fast, peeling an orange as he went, and handed me half without turning around. **I didn’t know then whether to trust him. I followed because I had no better plan.**\n\nTen minutes later, I could see the blue roof of the bus station. When I turned to thank him, he was already walking back into the crowd.\n\n**I have been lost in many cities since, and I have always found my way with a map. I have never again been helped by someone who expected nothing. I think about that boy whenever a tourist stops me in my own city, holding out a phone with a map on it. I try to walk them there. I usually don’t think to offer them half an orange.**", label:"A model with reflection added"},
      {list:["**Then:** “I didn’t know then whether to trust him” shows the experiencing self.","**Now:** the last paragraph shows what the narrating self knows and does today.","**Grown from details:** the orange returns in the last line.","**No moral:** it never says “kindness matters.” The small admission at the end (“I usually don’t think to…”) keeps it from sounding like a lesson.","Your reflection will be different. Check it against the rubric."]}
    ]},
    {h:"Then, now, still wondering", body:[
      {h:"Your turn 3"},
      "Choose one of your own small moments from lesson 1. On paper, write three sentences:",
      {ol:["“At the time, I thought…”","“Now I think…” or “Now I know…”","“I still wonder…”"]},
      "You can use these three lines as notes for the reflection in your final piece in lesson 5. What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What you might find in Your turn 3.**",
      {list:["The “then” sentence may be the easiest, if the memory is clear.","The “now” sentence may be where the essay really is. You may find that you think something quite different from what you expected.","The “still wonder” sentence may be the strongest ending. It keeps the essay open, as an attempt should be.","If all three sentences sound the same, the moment may not have changed you much. Try another moment."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A tacked-on moral (“This taught me…”)","Specific, honest thinking that could end only this essay"],["A lesson bigger than the story","Stay close to what this moment shows; use “maybe” for larger ideas"],["No reflection at all","Add what you thought then, and what you think now"],["A lecture after every scene","A sentence in the middle, a few at the end"],["A neat answer you don’t believe","Say what you still don’t know"],["A brand-new image in the last line","Return to a detail readers already know"]]}
    ]},
    {h:"Key words", body:[{terms:["experiencing-self","narrating-self","essay-reflection","tacked-on-moral","situation-and-story"]}]}
   ],
   try:[
    {id:"w1u12-l3-x1", after:0, type:"match", q:"Match each part with what it does in a personal essay.", pairs:[
      ["The experiencing self","Is in the moment, not knowing how it ends","You hear this self mostly in the scenes."],
      ["The narrating self","Writes today, knowing more","You hear this self mostly in the reflection."],
      ["Reflection","Shows the writer looking back and thinking","In reflection, readers can see the distance between then and now."]]},
    {id:"w1u12-l3-x2", after:1, type:"sort", q:"Sort these lines from an essay about a grandmother’s sewing machine.", buckets:["What I thought then","What I know or think now","What I still wonder"], items:[
      {t:"At the time, I thought the machine was just noisy and old.", b:0, why:"“At the time” shows that this was the writer’s view as a child."},
      {t:"Now I know she sewed every school uniform my mother ever wore.", b:1, why:"The writer learned this later."},
      {t:"I still wonder why she never taught me to use it.", b:2, why:"The writer asks an open question here, and the essay doesn’t answer it."},
      {t:"As a child, I believed it would bite me if I touched it.", b:0, why:"The child believed this then, so it belongs to the experiencing self."},
      {t:"Now I think the machine was her way of taking care of us.", b:1, why:"“Now I think” tells you that this is the narrating self, thinking today."}]},
    {id:"w1u12-l3-x3", after:2, type:"spot", q:"Tap the sentences that are reflection.", ask:"reflection", parts:[
      {t:"I explained the green button four times that afternoon.", flag:false, why:"This line tells what happened that afternoon, so it’s part of the scene."},
      " ",
      {t:"I thought I was teaching him something.", flag:true, why:"The writer is looking back today and saying what they thought at the time."},
      " ",
      {t:"Now I’m less sure who was learning.", flag:true, why:"This is the narrating self, who is thinking about it today."},
      " ",
      {t:"He calls my sister every Sunday.", flag:false, why:"This is a fact about now. It supports the reflection, but the writer isn’t thinking about the meaning here."},
      " ",
      {t:"He held the phone close to his face.", flag:false, why:"Holding the phone close to his face is something he did, so this line belongs to the scene."}]},
    {id:"w1u12-l3-x4", after:3, type:"mcq", q:"Which ending is a tacked-on moral?", options:[
      {t:"“I still don’t know why she forgave me so quickly.”", why:"The writer thinks honestly about this story and leaves a question open."},
      {t:"“I still bargain the way she did: one hand on the scale, smiling.”", why:"This ending uses an image from the essay. It doesn’t give readers a lesson."},
      {t:"“This experience taught me that honesty is always the best policy.”", ok:true, why:"This is a cliché and a general lesson, and one story probably can’t prove something so big."},
      {t:"“We write less every year, but I still smile when her name appears.”", why:"This line is specific, and it fits only this friendship."}]},
    {id:"w1u12-l3-x5", after:3, type:"mcq", q:"Why is “This taught me never to give up” a weak ending for most personal essays?", options:[
      {t:"Because essays should never mention lessons", why:"Essays can show that somebody learned something. The problem is how this sentence does it."},
      {t:"Because it tells readers what to think and claims more than one story proves", ok:true, why:"A moral added at the end has these two problems, and it’s often a cliché too."},
      {t:"Because it is too short", why:"Short endings can be very strong, so the length isn’t the problem."},
      {t:"Because personal essays must always end with a question, not with a statement", why:"There is no such rule. An essay can also end with an image or an honest statement."}]},
    {id:"w1u12-l3-x6", after:6, type:"mcq", q:"Where can reflection go in a personal essay?", options:[
      {t:"Only in the final paragraph", why:"Reflection can also open the essay or come between scenes."},
      {t:"Only in the first paragraph, so readers know the point before the story starts", why:"If readers get the lesson first, they often have no reason to read on."},
      {t:"Nowhere: reflection makes an essay preachy", why:"Without reflection, a personal essay only reports events."},
      {t:"At the start, in the middle between scenes, or at the end", ok:true, why:"In many essays, there is a little reflection in the middle and more at the end."}]},
    {id:"w1u12-l3-x7", after:7, type:"mcq", q:"Fatima’s essay describes her mother’s blue thermos in the first scene. Which ending uses an image well?", options:[
      {t:"“I still carry the blue thermos, though the lid no longer closes properly.”", ok:true, why:"Readers already know the thermos from the first scene, and by the end it means more to them."},
      {t:"“My mother was the best person in the world.”", why:"This is a statement, not an image. It’s also too big for the story to show."},
      {t:"“Outside, a red bird landed on the fence.”", why:"The bird is completely new at the end, so readers don’t know what it means."},
      {t:"“Thermoses are useful for keeping drinks hot.”", why:"This general fact takes readers out of the essay."}]},
    {id:"w1u12-l3-x8", after:6, type:"mcq", q:"Wei ends his essay: “I still can’t decide if I was brave or just stubborn.” What is the effect?", options:[
      {t:"It looks unfinished, so readers will think he didn’t plan the essay", why:"Writers can choose to end with an open question, so it doesn’t mean that he didn’t plan."},
      {t:"It breaks the rule that every essay needs a clear lesson", why:"A personal essay doesn’t need a lesson, but it does need honest thinking."},
      {t:"It keeps the essay honest and open, and leaves readers thinking", ok:true, why:"An essay is an attempt. When you say what you still don’t know, that’s often the strongest ending."},
      {t:"It confuses readers, because they expect the writer to know the answer", why:"When a writer admits a doubt, readers of personal essays usually trust them more."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Find the morals around you", how:["Notice the endings of three short true stories this week: a post, a speech, a newsletter, a video.","How many end with a tacked-on moral? How many end with an image or an open question?","Rewrite one moral ending, in your head or on paper."]},
      {t:"Add reflection to your own scene", how:["Take the scene you wrote for the lesson 2 Apply task.","Add one sentence in the middle about what you didn’t know then.","Add two or three sentences at the end about what you think now."]},
      {t:"Reflect", how:["Which was harder to write: what you thought then, or what you think now?","Did you discover anything you didn’t expect?"]}
     ],
     proof:"A scene with reflection in the Writing Lab. Then, now and still-wondering notes for one of your own moments."},
   read:[{book:"owg", where:"Chapter 20, section 20.3 “Glance at Genre: Purpose and Structure”", note:"Written for students who look back on their course. It puts the main point near the end; the lesson shows other places."}, 
    {book:"wwm", where:"Part “Writing to reflect”", note:"How reflective writing connects experience and meaning."},
    {book:"ecw", where:"Creative Nonfiction, Chapter 1 “Creative Nonfiction and the Essay: Beyond ‘Just The Facts’”", note:"Optional. The essay as a way of thinking on the page."}
   ]
  },
  /* ===================== LESSON 4 · Your voice ===================== */
  {id:"w1u12-l4", title:"Your voice on the page", minutes:65,
   hook:{q:"What do writers mean by “voice” in a personal essay?", options:["Rare and beautiful words that show readers the writer is skilled and well read","One real person behind the words: what they notice and how they say it","Writing exactly the way you talk, with every “um,” “like” and “you know” left in"], answer:1,
     reveal:"**The sense of one real person.** Voice comes from many small choices: the words you use, the rhythm of your sentences, what you notice, and your attitude to it. Rare words often hide a voice instead of showing it. And voice on the page isn’t a recording of speech: it is speech made clear. This lesson helps you hear your own voice and keep it."},
   goals:["Explain what voice is, and how it differs from tone","Describe the voices of two public-domain essayists","Replace dressed-up words with plain, exact ones","Check your voice by reading aloud","Choose how close and how light or serious to be with your subject"],
   learn:[
    {h:"What voice is", body:[
      {lead:"Voice is the sense that one particular person is speaking to you from the page."},
      "Readers often say they love a writer’s **[[writing-voice|voice]]** before they can explain why. Voice is made of choices you make in every sentence:",
      {list:["**Words:** everyday or formal, plain or colorful, with or without words from your other languages.","**Rhythm:** short sentences, long ones, or a mix ({{sentence-length-rhythm|Unit 2}} showed how).","**What you notice:** two people at the same market notice different things. Your details are part of your voice.","**Attitude:** serious or playful, close to the reader or a little distant, sure or full of doubt."]},
      "Voice is different from [[writing-tone|tone]]. Tone is the attitude of one piece, and it changes: you write a condolence card in one tone and a party invitation in another. Voice is what stays the same: the person underneath.",
      {fig:'<svg viewBox="0 0 340 268"><text x="20" y="18" font-weight="bold">Formality</text><path class="d-ink" d="M20 34 H320" stroke-width="2"/><text class="s" x="20" y="54">formal</text><text class="s" x="320" y="54" text-anchor="end">everyday</text><circle class="d-inkf" cx="50" cy="34" r="7"/><circle class="d-gold" cx="230" cy="34" r="8" stroke-width="3"/><text x="20" y="80" font-weight="bold">Distance from the reader</text><path class="d-ink" d="M20 96 H320" stroke-width="2"/><text class="s" x="20" y="116">distant</text><text class="s" x="320" y="116" text-anchor="end">close</text><circle class="d-inkf" cx="60" cy="96" r="7"/><circle class="d-gold" cx="260" cy="96" r="8" stroke-width="3"/><text x="20" y="142" font-weight="bold">Mood</text><path class="d-ink" d="M20 158 H320" stroke-width="2"/><text class="s" x="20" y="178">serious</text><text class="s" x="320" y="178" text-anchor="end">playful</text><circle class="d-inkf" cx="40" cy="158" r="7"/><circle class="d-gold" cx="170" cy="158" r="8" stroke-width="3"/><text x="20" y="204" font-weight="bold">How often “I” appears</text><path class="d-ink" d="M20 220 H320" stroke-width="2"/><text class="s" x="20" y="240">rarely</text><text class="s" x="320" y="240" text-anchor="end">often</text><circle class="d-inkf" cx="50" cy="220" r="7"/><circle class="d-gold" cx="280" cy="220" r="8" stroke-width="3"/><circle class="d-inkf" cx="26" cy="259" r="6"/><text class="s" x="38" y="263">a work report</text><circle class="d-gold" cx="176" cy="259" r="7" stroke-width="3"/><text class="s" x="188" y="263">a personal essay</text></svg>', alt:"Four sliders. Formality, from formal to everyday: a work report is near formal; a personal essay is toward everyday. Distance from the reader, from distant to close: the report is distant; the essay is close. Mood, from serious to playful: the report is serious; the essay is in the middle. How often I appears, from rarely to often: the report rarely; the essay often.", cap:"Voice is a set of choices. Here is where a work report and a personal essay often are on four of them."},
      "A personal essay usually moves toward the everyday, the close and the personal. But there is no single right position. Your voice is where you choose to be."
    ]},
    {h:"Two voices from long ago", body:[
      "Public-domain essayists show how different two strong voices can be.",
      "**Montaigne** (in Cotton’s translation) talks about himself with surprising frankness: his poor memory, his laziness, his body, his changing opinions. He wanders from topic to topic, admits doubt, and argues with himself. He sounds like a curious man thinking out loud.",
      "**Charles Lamb**, writing as “Elia,” is playful and warm. He uses old-fashioned words on purpose, teases himself and his readers, and loves small, odd things: old china, a chimney sweep, a roast pig. He sounds like a friend telling stories after dinner.",
      "You don’t need to copy either of them. Their English is centuries old. What you can learn is this: neither tries to sound impressive. Each sounds like a particular person.",
      {key:"Your voice is not a style you put on. It is how you notice and say things when you stop trying to impress."}
    ]},
    {h:"Clear English is a voice", body:[
      "If English is not your first language, you may feel your voice is smaller in English. Often the opposite is true. Readers value clear, plain sentences, and the fresh way of seeing that comes from living in more than one language.",
      {list:["**You don’t need idioms.** An exact image of your own (“the bus was as full as a lunch box”) is better than a borrowed phrase.","**You don’t need rare words.** Plain words with exact details carry more feeling.","**Keep words from your other languages when English has no good match:** a food, a family title, a greeting. Make the meaning clear from the sentence around it: “My aunt served injera, the soft, sour flatbread we tore with our fingers.”","**Some publications print such words in italics. Many writers now choose not to.** Either is fine. Be consistent, and follow a publication’s own rules if you submit to one."]},
      "Your English may be American, British, Indian, Nigerian, Singaporean or another variety. All are real English. In a personal essay, the way people in your story really speak is part of its truth. This course uses US spelling, but your own essay can follow the English you use. The Codex entry {{we-variety-accent-dialect|Accent, dialect, variety and standard}} has more on varieties.",
      {tip:"Write a hard paragraph first in your strongest language, then write it again in English. Don’t translate word for word. Ask: how would I say this to a friend in English?"}
    ]},
    {h:"Dressed-up writing: before and after", body:[
      "Many writers, in any language, think a personal essay needs special “literary” words. The result often sounds like no one at all. Imagine that Grace writes about leaving her village for the city:",
      {ex:"The resplendent dawn illuminated the tranquil village as I embarked upon my momentous journey to the bustling metropolis. My heart was a tempest of emotions, and tears cascaded down my cheeks like a waterfall of sorrow.", label:"Before: dressed up"},
      {ex:"At five in the morning, the village was still dark. My mother walked me to the bus with a bag of boiled eggs, still warm. I cried for the first hour. Then I ate all six eggs.", label:"After: plain and exact"},
      "The second version has no rare words. But it has a time, a person, a specific gift and a small, funny admission at the end. That last line is voice: it sounds like one particular person.",
      {table:[["Dressed-up","Plain and exact"],["embarked upon my journey","got on the bus"],["a tempest of emotions","I didn’t know if I was happy or sad"],["tears cascaded down my cheeks","I cried for the first hour"],["the bustling metropolis","the city"]]},
      "Watch for [[cliche|clichés]] too (“tears like a waterfall,” “my heart skipped a beat”). They are the opposite of voice: phrases everyone has already used."
    ]},
    {h:"Make a paragraph plain", body:[
      {h:"Your turn 1"},
      "On paper, rewrite this practice paragraph in plain, exact words. Keep the meaning. Add one specific detail that could be true; this is practice.",
      {ex:"My father was an extraordinarily magnanimous individual who always endeavored to assist those less fortunate than himself. His benevolence knew no bounds, and his heart was as vast as the ocean. Every day, he would commence his labors at an exceedingly early hour.", label:"Mateo’s paragraph"},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"My father gave things away. Once he gave our second bicycle to a boy he had met that morning, and told my mother only at dinner. He started work at five every day, even on his birthday.", label:"An example rewrite"},
      {list:["**Plain words:** “gave things away” replaces “magnanimous” and “benevolence knew no bounds.”","**A specific example** (the bicycle) shows his generosity instead of praising it.","**A small, true-sounding detail** (telling his mother only at dinner) adds humor and a hint of family life.","**The cliché is gone:** no “heart as vast as the ocean.”"]}
    ]},
    {h:"Listen for your voice", body:[
      "The fastest way to hear your voice is to read your writing aloud, or to listen to it. You will hear at once where it sounds like you, and where it sounds like a textbook or a greeting card.",
      {list:["**Mark the places you stumble.** Often the sentence is too long or the word isn’t yours.","**Mark the places that sound like you.** Keep them, and use them as a guide for the rest.","**Try telling the story to a friend, or into a voice memo,** then write down your best spoken phrases. Spoken words often have more voice than first drafts.","**Cut the phrases you would never say,** unless the essay needs them."]},
      "Unit 6 of this track used a {{revision-strategies|read-aloud check}} to find errors. Here you use it to find your voice."
    ]},
    {h:"Read your piece aloud", body:[
      {h:"Your turn 2"},
      "Now listen to your own writing in the lab.",
      {lab:"write", tool:"aloud", task:"w1u12-l4-s2", textLabel:"Your brief", t:"Your turn 2: listen for your voice",
       prompt:"Tap “Bring in a draft” and choose your starting piece or your scene with reflection. Listen to it read aloud. Type [me] after each sentence that sounds like you, and [not me] after each one that sounds like a textbook, a card or a translation. Then rewrite two of the [not me] sentences so they sound like you.",
       text:"**Listen for your voice.**\n\nTap “Bring in a draft” and choose one of your pieces: “Starting task: a small true moment” (Unit 12 · Lesson 1) or “Your turn 2: add reflection” (Unit 12 · Lesson 3).\n\n**Your job:**\n\nFirst, listen to it read aloud once, without stopping.\nTyping stops the reading, so mark from memory: after each sentence that sounded like you, type [me]. After each one that didn’t, type [not me]. Then listen again to check your marks.\nNext, rewrite two of the [not me] sentences in plain, exact words, the way you would say them to a friend.\nFinally, listen once more, and delete the [me] and [not me] marks.",
       rubric:["I listened to my piece at least twice","I marked sentences that sound like me and ones that don’t","I rewrote two sentences in plain, exact words","I removed at least one cliché or dressed-up phrase, if I had one","I deleted the [me] and [not me] marks at the end"]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What you might find in Your turn 2.**",
      {list:["Your [not me] sentences may be the opening and the ending, where it is tempting to sound impressive or wise.","Sentences with details may be [me]. Sentences that sum up feelings may be [not me].","If English isn’t your first language, your English voice may be simpler than your other voice. You may even like it better.","A computer voice reads without feeling, so if a sentence still sounds good that way, it’s usually a strong sentence."]}
    ]},
    {h:"Humor, distance and hard subjects", body:[
      "Two more choices shape your voice: how light or serious you are, and how close you stand to your subject.",
      "**Humor.** Gentle jokes at your own expense ([[self-deprecating-humor|self-deprecating humor]]) often make readers trust a narrator. Grace eating all six eggs is an example. Laugh at yourself, at situations and at your past mistakes. Don’t laugh at people with less power than you in the story, or at someone else’s pain.",
      "**Distance.** You choose how close to go. You can write about a hard time in detail, or describe it calmly from far away. Both can be strong. A calm voice about a painful event often moves readers more than strong words.",
      "Some writers wait years before writing about painful events. A saying often repeated among writing teachers is “write from a scar, not an open wound”: write when you can look at the experience, not while you are still inside it.",
      {warn:"If writing about something brings back strong distress, stop. You can come back later, or never. Talking with someone you trust, or with a professional, can help. Your well-being matters more than any essay."}
    ]},
    {h:"Same moment, two voices", body:[
      {h:"Your turn 3"},
      "Now write the same small moment twice in the lab, to feel how voice changes.",
      {lab:"write", tool:"draft", task:"w1u12-l4-s3", words:[90,220], textLabel:"Your brief", t:"Your turn 3: same moment, two voices",
       prompt:"Choose a small, safe moment, such as missing a bus or burning a meal. Write it twice, 40 to 100 words each: first as a short factual note to a manager or a landlord, then as the opening of a personal essay in your own voice. Write both in one draft.",
       text:"**Same moment, two voices.**\n\nChoose a small, everyday moment: missing a bus, burning a meal, locking yourself out, getting caught in rain.\n\n**Your job:** write it twice in one draft.\n\n**Version 1, a factual note** (40 to 100 words): to a manager, a landlord or a teacher. Only the facts they need.\n\n**Version 2, the opening of a personal essay** (40 to 100 words): in your own voice. Use a place and a time, one or two sharp details, and something only you would notice or admit.\n\nThen read both aloud and notice what changed.",
       rubric:["Version 1 gives only the facts the reader needs","Version 2 has a place, a time and one or two sharp details","Version 2 includes something only I would notice or admit","Version 2 uses plain, exact words and no clichés","I read both aloud"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Version 1:\nHi Ms. Ruiz, I locked myself out of Apartment 4B at about 7 p.m. today. My keys are inside, on the kitchen table. Could you or someone from the building office bring the spare key? I will wait in the lobby until it comes. Thank you.\n\nVersion 2:\nThe door clicked shut behind me at seven, and I heard my keys land on the kitchen table: a small, satisfied sound, like a cat finishing its dinner. I stood in the hallway in one sock, holding a bag of trash, and wondered how to explain this to the building manager for the second time this year.", label:"A model in two voices (Version 1 is to Ms. Ruiz, the building manager)"},
      {list:["**Version 1** is clear and short. It has the facts, the request and nothing else. That is the right voice for a note.","**Version 2** has a time, a sound, a strange comparison (the keys like a cat), one sock and a small, funny admission at the end.","**Both tell about the same moment.** Only the choices changed: what to notice, how close to stand, how light or serious to be."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Rare words to sound “literary”","Plain words and exact details"],["Clichés (“my heart skipped a beat”)","An image of your own, or a plain statement"],["Copying another writer’s style","Notice what they do, then write as yourself"],["Apologizing for your English","Clear, simple English is a strong voice"],["Jokes at someone else’s pain","Laugh at yourself and at situations"],["Writing about a raw, painful event before you are ready","Choose another moment for now; you can come back later"]]}
    ]},
    {h:"Key words", body:[{terms:["writing-voice","writing-tone","cliche","self-deprecating-humor"]}]}
   ],
   try:[
    {id:"w1u12-l4-x1", after:0, type:"mcq", q:"What is the difference between voice and tone?", options:[
      {t:"They mean exactly the same thing", why:"Voice and tone are related, but they’re different. Your tone changes from piece to piece, and your voice stays the same."},
      {t:"Voice is for speaking; tone is for writing", why:"People use both words when they talk about writing."},
      {t:"Tone is about grammar and sentence length; voice is about spelling and punctuation", why:"You can’t explain voice or tone with grammar or spelling."},
      {t:"Voice is the person behind your writing; tone is one piece’s attitude", ok:true, why:"You may write a sad card and a funny email in different tones, but people will hear your voice in both."}]},
    {id:"w1u12-l4-x2", after:0, type:"match", q:"Match each voice choice with an example of it in a personal essay.", pairs:[
      ["Everyday words","“I got on the bus,” not “I embarked upon my journey”","Most readers use plain words like “got on the bus.”"],
      ["Close to the reader","Sharing doubts and small admissions","When a writer shares doubts, readers feel that they know the person."],
      ["A playful mood","A gentle joke at your own expense","A joke like this makes the essay lighter and doesn’t hurt anyone."],
      ["What you notice","A detail only you would see, like a clock that ran ten minutes fast","Two people in the same room notice different things, so your details show who you are."]]},
    {id:"w1u12-l4-x3", after:1, type:"mcq", q:"What do the voices of Montaigne and Charles Lamb have in common?", options:[
      {t:"Each sounds like a particular person, frank and not trying to impress", ok:true, why:"Montaigne thinks out loud, and Lamb teases and tells stories. They both sound like real people."},
      {t:"Both use short, modern sentences that are easy for today’s readers", why:"Their English is centuries old, and the sentences are long."},
      {t:"Both avoid writing about themselves and write mainly about other people", why:"Both of them write about themselves all the time."},
      {t:"Both write in a serious, distant voice", why:"Lamb is playful, and Montaigne is close to the reader and frank."}]},
    {id:"w1u12-l4-x4", after:3, type:"spot", q:"Tap the dressed-up phrases that hide the writer’s voice.", ask:"dressed up", parts:[
      {t:"I commenced my employment", flag:true, why:"In plain words, the writer would say, “I started work.”"},
      " ",
      {t:"at the bakery in June.", flag:false, why:"This part is plain and exact, so it can stay."},
      " ",
      {t:"My heart was a tempest of emotions.", flag:true, why:"The phrase is dressed-up and vague. Readers want to know what you felt or did."},
      " ",
      {t:"The owner gave me an apron that smelled of cinnamon.", flag:false, why:"This detail is plain and exact, and you can almost smell it. Here you hear the writer’s voice."},
      " ",
      {t:"It was a truly momentous occasion.", flag:true, why:"These big words tell readers how to feel but don’t show them anything."}]},
    {id:"w1u12-l4-x5", after:3, type:"mcq", q:"Which rewrite of “Tears cascaded down my cheeks like a waterfall of sorrow” keeps the meaning in plain, exact words?", options:[
      {t:"“My eyes produced a great volume of tears.”", why:"This sentence is still dressed-up, and it sounds even stranger than the original."},
      {t:"“I cried all the way to the second bus stop.”", ok:true, why:"The words are plain, and “all the way to the second bus stop” shows how long the writer cried."},
      {t:"“I was very, very sad.”", why:"This sentence is plain but vague. The writer names the feeling and shows nothing."},
      {t:"“My heart broke into a million pieces.”", why:"The writer has only replaced one cliché with another."}]},
    {id:"w1u12-l4-x6", after:2, type:"mcq", q:"Valentina wants to use the word “arepa” in an essay for English readers. What is a good way?", options:[
      {t:"Replace it with “bread,” so readers won’t be confused", why:"An arepa isn’t the same as bread. If she changes the word, the memory is no longer true."},
      {t:"Leave it with no explanation at all, and let readers search for it online if they want to know", why:"Some readers will stop to search, and some will give up. With a little help, they keep reading."},
      {t:"Explain it through the sentence: “arepas, flat corn cakes, still warm from her hands”", ok:true, why:"The word stays in the essay, and the sentence around it helps readers understand it."},
      {t:"Add a long glossary at the end of the essay", why:"With a glossary, readers have to leave the story. A few words in the sentence are enough."}]},
    {id:"w1u12-l4-x7", after:6, type:"mcq", q:"Why does reading your draft aloud help you find your voice?", options:[
      {t:"It is the only reliable way to find every spelling mistake in a draft", why:"You may hear some errors, but you’ll miss many spelling mistakes. Here you’re listening for something else."},
      {t:"You hear which sentences sound like you and which don’t", ok:true, why:"Your ear quickly notices when a sentence doesn’t sound like you."},
      {t:"Readers will always read your essay aloud", why:"Most readers read silently. You read aloud to check your own draft."},
      {t:"It makes the essay shorter", why:"You may decide to cut something, but that isn’t why it helps with your voice."}]},
    {id:"w1u12-l4-x8", after:9, type:"mcq", q:"Which use of humor suits a personal essay about a first job?", options:[
      {t:"A joke about how a coworker looked in his uniform, which everyone else at work found funny", why:"A joke about someone’s looks hurts that person, and readers trust you less."},
      {t:"A joke about a customer who didn’t speak English well", why:"This joke laughs at someone who has less power in the situation."},
      {t:"Several jokes in every paragraph, so that readers never get bored for a moment", why:"With too many jokes, readers lose the real moment."},
      {t:"“By noon I had put sugar in three customers’ soup. My manager moved me to the dishes.”", ok:true, why:"The writer laughs gently at their own mistake, and readers trust a narrator who can do that."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Collect your phrases", how:["For one day, notice phrases you say that you like: to friends, family or coworkers, in any language.","Write down three of them.","Ask: could one of them go into a personal essay, in English?"]},
      {t:"Tell it before you write it", how:["Tell one of your small moments to a friend, or record it as a voice memo for yourself.","Write down the two or three best phrases you said.","Use them in your next draft."]},
      {t:"Reflect", how:["When does your English writing sound most like you?","Which dressed-up habit do you want to drop?"]}
     ],
     proof:"A read-aloud check and the same moment in two voices in the Writing Lab. Three phrases of your own, written down."},
   read:[
    {book:"ecw", where:"Creative Nonfiction, Chapter 5 “Notes on Style”", note:"Style and voice in true writing."},
    {book:"wfs", where:"Chapter 4, Section 4.3 “Word Choice”", note:"Optional. Choosing plain, exact words."}
   ]
  },
  /* ===================== LESSON 5 · Writing about real people fairly ===================== */
  {id:"w1u12-l5", title:"Writing about real people fairly", minutes:70,
   hook:{q:"Imagine that Kemal is writing about the year his older brother stopped speaking to him. What is the fairest approach?", options:["Leave his brother out of the essay completely, even where the story needs him","Make his brother the villain, because it is Kemal’s own story to tell","Tell his side, show his brother’s actions, and don’t guess his motives"], answer:2,
     reveal:"**Tell his side fairly, without guessing his brother’s motives.** Kemal can’t tell this story without his brother, so leaving him out isn’t possible. But Kemal doesn’t know what was in his brother’s mind. He can show what his brother did and said, give him his best possible reason, and keep private details private. This lesson shows how to write about real people in a way you could defend if they read it."},
   goals:["Explain the nonfiction promise, and how to signal uncertainty, changed names and combined events","Write fair portraits that show actions instead of labels","Protect other people’s privacy, and know when to ask before you share","Write and compare your final piece"],
   learn:[
    {h:"Your story has other people in it", body:[
      {lead:"Your life is your story to tell. But the people in it didn’t choose to be in your essay."},
      "Almost every personal essay includes real people: family, friends, coworkers, neighbors, strangers. Writers have argued for a long time about how much they owe them. There is no single rule. There are good questions to ask before you share.",
      {table:[["Question","Why it matters"],["Is it true, as far as I remember?","Readers trust you with the facts."],["Is it my story to tell, or theirs?","Some experiences belong mostly to someone else."],["Have I protected their privacy?","True details can still harm people."],["Would I be fair if they read it?","Fairness makes your essay more believable too."]]},
      "This lesson goes through each question. At the end, you write your final piece and compare it with your starting piece."
    ]},
    {h:"The nonfiction promise", body:[
      "When you call something a personal essay or a memoir, you make readers a promise: this happened, as well as I remember. Call it **the [[nonfiction-promise|nonfiction promise]]**. Readers forgive a bad memory. They don’t forgive invented events presented as true.",
      "Memory isn’t a video recording. Since the British psychologist Frederic Bartlett published his memory experiments in 1932, psychologists have shown that people rebuild a memory when they recall it, and often fill gaps without noticing. Two people at the same dinner may remember it very differently, and both may be sincere.",
      "So the promise isn’t “every detail is exact.” It is “I am telling it as truly as I can, and I will tell you when I am unsure.”",
      {list:["**Signal uncertainty:** “I remember it as…,” “My sister says it was June; I remember snow.”","**Don’t invent events, people or words** and present them as true. Lesson 2’s [[reconstructed-dialogue|reconstructed dialogue]] gives the sense of real words; it doesn’t create new ones.","**Say when you change things.** If you change names, combine several people into one ([[composite-character|a composite character]]) or tell events from two summers as one, say so in a short note at the start or end."]},
      {ex:"Some names and details in this essay have been changed. The two summers I spent on the farm are told here as one.", label:"Example: a short note to readers"},
      {fig:'<svg viewBox="0 0 340 344"><defs><marker id="w12a5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-panel" x="10" y="8" width="180" height="54" rx="8" stroke-width="2"/><text x="100" y="31" text-anchor="middle">Is it true, as far</text><text x="100" y="50" text-anchor="middle">as I remember?</text><path class="d-ink" d="M190 35 H210" stroke-width="2" marker-end="url(#w12a5)"/><text class="s" x="200" y="27" text-anchor="middle">no</text><rect class="d-rose" x="214" y="12" width="116" height="46" rx="8" stroke-width="2"/><text class="s" x="272" y="31" text-anchor="middle">Cut it, or say</text><text class="s" x="272" y="48" text-anchor="middle">you aren’t sure</text><path class="d-ink" d="M100 62 V76" stroke-width="2" marker-end="url(#w12a5)"/><text class="s" x="112" y="74">yes</text><rect class="d-panel" x="10" y="80" width="180" height="54" rx="8" stroke-width="2"/><text x="100" y="103" text-anchor="middle">Is it my story</text><text x="100" y="122" text-anchor="middle">to tell?</text><path class="d-ink" d="M190 107 H210" stroke-width="2" marker-end="url(#w12a5)"/><text class="s" x="200" y="99" text-anchor="middle">no</text><rect class="d-rose" x="214" y="84" width="116" height="46" rx="8" stroke-width="2"/><text class="s" x="272" y="103" text-anchor="middle">Tell only</text><text class="s" x="272" y="120" text-anchor="middle">your part</text><path class="d-ink" d="M100 134 V148" stroke-width="2" marker-end="url(#w12a5)"/><text class="s" x="112" y="146">yes</text><rect class="d-panel" x="10" y="152" width="180" height="54" rx="8" stroke-width="2"/><text x="100" y="175" text-anchor="middle">Have I protected</text><text x="100" y="194" text-anchor="middle">their privacy?</text><path class="d-ink" d="M190 179 H210" stroke-width="2" marker-end="url(#w12a5)"/><text class="s" x="200" y="171" text-anchor="middle">no</text><rect class="d-rose" x="214" y="156" width="116" height="46" rx="8" stroke-width="2"/><text class="s" x="272" y="175" text-anchor="middle">Change details,</text><text class="s" x="272" y="192" text-anchor="middle">ask, or cut it</text><path class="d-ink" d="M100 206 V220" stroke-width="2" marker-end="url(#w12a5)"/><text class="s" x="112" y="218">yes</text><rect class="d-panel" x="10" y="224" width="180" height="54" rx="8" stroke-width="2"/><text x="100" y="247" text-anchor="middle">Is the portrait fair</text><text x="100" y="266" text-anchor="middle">if they read it?</text><path class="d-ink" d="M190 251 H210" stroke-width="2" marker-end="url(#w12a5)"/><text class="s" x="200" y="243" text-anchor="middle">no</text><rect class="d-rose" x="214" y="228" width="116" height="46" rx="8" stroke-width="2"/><text class="s" x="272" y="247" text-anchor="middle">Show actions,</text><text class="s" x="272" y="264" text-anchor="middle">not labels</text><path class="d-ink" d="M100 278 V292" stroke-width="2" marker-end="url(#w12a5)"/><text class="s" x="112" y="290">yes</text><rect class="d-sage" x="10" y="296" width="180" height="42" rx="8" stroke-width="2"/><text x="100" y="322" text-anchor="middle" font-weight="bold">Share it</text></svg>', alt:"A flow chart with four questions in a column. Is it true, as far as I remember? If no: cut it, or say you aren’t sure. Is it my story to tell? If no: tell only your part. Have I protected their privacy? If no: change details, ask, or cut it. Is the portrait fair if they read it? If no: show actions, not labels. If all four answers are yes: share it.", cap:"Four questions to ask before a real person goes into your essay."}
    ]},
    {h:"Fair portraits", body:[
      "It is easy to make people in your story into heroes or villains. Real people are more mixed, and readers know it. A one-sided portrait makes readers trust the writer less.",
      {list:["**Show actions instead of labels.** “My selfish aunt” is a judgment. “My aunt took the last piece of cake and said she was saving it for me” shows something, and readers can judge.","**Don’t guess at motives as if they were facts.** “She did it to hurt me” claims to know someone’s mind. “I thought she did it to hurt me” is honest.","**Give people their best possible reason.** “Maybe he was frightened too” makes your essay fairer and often more interesting.","**Be as honest about yourself.** Include your own mistakes. Readers trust a narrator who isn’t always right."]},
      "Imagine that Marisol is writing about an aunt who lived with her family for a year.",
      {ex:"My aunt Rosa was a cold, selfish woman who made our lives miserable. She criticized everything my mother did, just to feel superior.", label:"Before: labels and guesses"},
      {ex:"My aunt Rosa reorganized our kitchen on her first morning. By lunch, the spices were in alphabetical order, and my mother couldn’t find the salt. “I am only helping,” Rosa said, and I believed she meant it. Years later, my mother told me Rosa had just lost her own house. I think now that our kitchen was the only thing she could still control.", label:"After: actions, and a possible reason"},
      "The revision still shows the trouble Rosa caused. But it shows what she did, lets her speak, and offers a reason without claiming to be certain (“I think now”). Readers believe this version more, and Rosa could read it without feeling attacked.",
      {key:"Write about others as you would want to be written about: truthfully, and with their best reason in view."}
    ]},
    {h:"Find the unfair lines", body:[
      {h:"Your turn 1"},
      "Suppose Olga is writing about a former roommate. Read her draft. On paper, mark each numbered sentence **fair** or **unfair**. Then rewrite the unfair ones.",
      {ex:"(1) My roommate Dana was the laziest person I have ever met.\n(2) For three months, the dishes she used stayed in the sink until I washed them.\n(3) She obviously did it to make me angry.\n(4) One night I found a note on the fridge: “Sorry. Exams. Will do them Friday.”\n(5) She didn’t do them on Friday.\n(6) Everyone who knew her agreed she was selfish.", label:"Olga’s draft"},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**(1) unfair.** It is a label, and an extreme one. Let the dishes show it.","**(2) fair.** It is a fact Olga saw, over a stated time.","**(3) unfair.** It is a guess about Dana’s mind, presented as fact (“obviously”).","**(4) fair.** These are Dana’s own words, and they also give her side.","**(5) fair.** It is a fact.","**(6) unfair.** It is a vague claim about “everyone,” used to support a label."]},
      {ex:"For three months, the dishes Dana used stayed in the sink until I washed them. At the time, I was sure she did it to make me angry. One night I found a note on the fridge: “Sorry. Exams. Will do them Friday.” She didn’t do them on Friday. I still don’t know if she forgot, or if I never let her get to them first.", label:"An example rewrite"},
      "The rewrite keeps every fact. It turns the guess into Olga’s feeling at the time, and it ends with an admission about Olga herself. Notice too that “Dana” may need a different name if the essay is shared. That is the next part."
    ]},
    {h:"Privacy, permission and the law", body:[
      "Some details are true and still not yours to share. Be most careful with **private facts**: health, sexuality, immigration status, money, religion, family conflicts, and anything about children.",
      {list:["**Leave it out** if the essay works without it. It often does.","**Change names and identifying details:** a job, a city, an age. Say in a note that you did.","**Ask the person,** or show them the draft before you share it widely. Some writers do this; others don’t. If the person could be hurt, asking is the kinder choice.","**Wait.** An essay can stay in a drawer for years. People change, and so do you.","**Remember that online is permanent.** A post can be copied, shared and found by an employer or a relative long after you delete it."]},
      "The law matters too. In many countries, publishing a false statement of fact that damages a real person’s reputation can be **[[defamation|defamation]]**. Clearly marked opinions and true facts are usually treated differently, but the rules differ a lot from country to country. If your essay makes a serious claim about a real, recognizable person, get advice before you publish. This lesson is not legal advice.",
      {warn:"Never publish anything that could put someone in danger: an address, a workplace, a new name, or details that would let someone find a person who left a difficult situation."}
    ]},
    {h:"Before you share: a checklist", body:[
      "Before you share a personal essay, with one friend or with the world, run these checks.",
      {ol:["**True:** Is every event real, as far as I remember? Have I signaled where I’m unsure?","**Changes noted:** If I changed names, combined people or moved events in time, does a short note say so?","**Fair:** Do I show what people did, not labels? Do they get their best possible reason?","**Private:** Have I removed or changed private facts that aren’t mine to share?","**Safe:** Could anything here put someone at risk?","**Ready:** Am I ready for the people in it to read it?"]},
      "If you can’t say yes to one of these, it doesn’t always mean “don’t write it.” It may mean “don’t share it yet.” Writing only for yourself is still writing."
    ]},
    {h:"Your final piece", body:[
      "Now write about the moment from your starting piece again, using everything from this unit. When you finish, tap “⇄ Before and after” at the top of the task to see your starting version beside the new one. Try not to look at it until then.",
      {h:"Your turn 2"},
      {lab:"write", tool:"draft", task:"w1u12-l1-s0-after", words:[200,400], textLabel:"Your brief", t:"Final task: a small true moment",
       prompt:"Write about the same moment as in your starting piece, in 200 to 400 words. Show the moment as a scene, add reflection without a tacked-on moral, keep your own voice, and run the sharing checklist on every real person in it. Then compare it with your starting piece.",
       text:"**Final task: a small true moment.**\n\nWrite about the same moment you chose in lesson 1. You may also choose a different small moment if that one no longer works for you.\n\n**This time:**\nFirst, choose the one moment that matters most, and write it as a scene: a place, a time, action and two or three sharp details.\nThen use a sentence or two of summary for any background readers need.\nNext, add reflection: what you thought then, what you think now, and anything you still wonder.\nThen read it aloud and change any sentence that doesn’t sound like you.\nFinally, check every real person in it: true, fair and private.",
       rubric:["The essay centers on one moment, shown as a scene","There are two or three sharp sensory details","Reflection shows what I thought then and what I think now","There is no tacked-on moral","It sounds like me when I read it aloud","Everyone in it is shown fairly, and private details are protected"]},
      "A model is at the start of the next part."
    ]},
    {h:"A model final piece", body:[
      "Imagine that Femi has now written the essay about his grandmother from lesson 1. It might look like this:",
      {ex:"My grandmother never raised her voice at the market. That was the first thing I noticed, the summer I was eleven and finally allowed to carry the basket.\n\nAt the tomato stall, the seller named a price. My grandmother said nothing. She picked up one tomato, turned it slowly in her hand, and put it back. Then she picked up another. The seller named a lower price. She smiled at him, the way she smiled at babies on the bus, and put a coin in his hand.\n\n“You didn’t even argue,” I said on the way home.\n\n“Why argue?” she said. “He knows what they’re worth. I only had to wait.”", label:"A model final piece, part 1: the scene"},
    ]},
    {h:"A model final piece, continued", body:[
      {ex:"My mother says it was onions, not tomatoes. She may be right. I remember tomatoes, the coin, and how heavy the basket was.\n\nAt the time, I thought she was playing a trick. Now I think she was doing something I still find hard: staying quiet long enough for other people to be fair. I have tried it in meetings, with mixed results. I usually speak too soon.\n\nI still buy tomatoes the way she did. I pick one up, turn it slowly, and put it back. The sellers in my city never lower their prices. But I have started to like the waiting.", label:"A model final piece, part 2: memory and reflection (about 215 words in all)"},
    ]},
    {h:"Why the model works", body:[
      {list:["**One moment, as a scene:** it has one stall, one price and one coin.","**It has two lines of reconstructed dialogue,** and both are short and believable.","**A way to handle memory:** the line about onions shows how a writer can admit that two people remember a moment differently.","**Reflection:** then (“a trick”), now (“staying quiet long enough”), and a small admission (“I usually speak too soon”).","**Voice:** it uses plain words, one fresh comparison (babies on the bus), and gentle humor about meetings.","**Fair to everyone:** the seller is not a fool, and the grandmother is not a saint.","**It ends on an image** readers already know: turning a tomato."]},
      "This model was written for practice, so nothing in it had to happen. In your own piece, every event must be one you remember. Check your piece against the rubric, not against this model."
    ]},
    {h:"Compare your two pieces", body:[
      {h:"Your turn 3"},
      "Open your final piece in the lab and tap “⇄ Before and after” at the top of the task. “Both texts” shows your starting piece beside it, and “Changes marked” shows what changed. Then answer on paper or in notes:",
      {ol:["How much time does each version cover: years, a day, a few minutes?","Find the scene in each version. Where does time slow down?","Underline the reflection in each version. Is there a tacked-on moral in either one?","Read both aloud. Which sounds more like you?","Check the people in each version. Is anyone labeled instead of shown?"]},
      "What you might notice is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What you might notice in Your turn 3.**",
      {list:["Your starting piece may cover a longer stretch of time. Your final piece may focus on one scene.","Your starting piece may end with a sentence like “It was an important experience for me.” Your final piece may end with an image or an open question.","Your final piece may be longer, because the scene has details, or shorter, because you cut the summary. Both are fine.","In your final piece, you may show people doing and saying things more, and label them less.","The final piece may sound more like you, even with simpler words."]},
      "Whatever you found, you can now take a true moment, write it as a scene, think about it on the page, and share it fairly. Unit 13 turns to fiction, where you can use the same scene skills for stories you invent."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Inventing events or people and presenting them as true","Tell what happened; signal uncertainty; note any changes"],["Labels: “my lazy roommate,” “my cruel boss”","Show what they did, and let readers judge"],["Guessing motives as facts (“She did it to hurt me”)","“I thought she did it to hurt me”"],["Sharing someone’s private health or money details","Leave them out, change them, or ask first"],["Being kinder to yourself than to others","Include your own mistakes"],["Publishing at once, without checks","Run the checklist; wait if you aren’t sure"]]}
    ]},
    {h:"Key words", body:[{terms:["nonfiction-promise","composite-character","defamation","reconstructed-dialogue"]}]}
   ],
   try:[
    {id:"w1u12-l5-x1", after:1, type:"mcq", q:"Which choice keeps the nonfiction promise?", options:[
      {t:"Adding a dramatic car accident that didn’t happen, to make the essay more exciting", why:"The accident never happened, so presenting it as true breaks the promise."},
      {t:"Giving a friend a speech about her feelings that she never made", why:"The writer would be inventing words and opinions that the friend never shared."},
      {t:"Changing a coworker’s name, and saying in a note that names have been changed", ok:true, why:"Readers know about the change, so the promise is kept. The new name also protects the coworker."},
      {t:"Telling events from three different years as one evening, with no note", why:"You may put several events into one evening, but you should tell your readers."}]},
    {id:"w1u12-l5-x2", after:1, type:"sort", q:"Does each choice keep the nonfiction promise, or break it?", buckets:["Keeps it","Breaks it"], items:[
      {t:"“My brother says it was raining. I remember sun.”", b:0, why:"The writer shows that two people remember the day differently."},
      {t:"Inventing a grandfather the writer never had", b:1, why:"The grandfather never existed, but readers would think that he did."},
      {t:"A note at the end: “Some names have been changed.”", b:0, why:"The note tells readers about the change."},
      {t:"Quoting a long, perfect speech the writer can’t remember", b:1, why:"Readers would think that these invented words were real."},
      {t:"“I can’t remember what she wore, only her voice.”", b:0, why:"The writer says honestly what they can and can’t remember."}]},
    {id:"w1u12-l5-x3", after:2, type:"spot", q:"Tap the lines that are unfair to the person described.", ask:"unfair", parts:[
      {t:"My manager, Mr. Lee, was a heartless man.", flag:true, why:"“Heartless” is a harsh label. The writer should show what he did instead."},
      " ",
      {t:"He refused my request for a day off in March.", flag:false, why:"The writer knows this fact."},
      " ",
      {t:"He clearly enjoyed saying no.", flag:true, why:"The writer is guessing about his feelings but says it like a fact."},
      " ",
      {t:"Later I learned that two other people were already off that day.", flag:false, why:"This fact shows his side, and it makes the essay fairer."},
      " ",
      {t:"I was angry for a week.", flag:false, why:"The writer tells us honestly about their own feeling."}]},
    {id:"w1u12-l5-x4", after:2, type:"mcq", q:"Which is the fairest rewrite of “My stingy uncle never paid for anything”?", options:[
      {t:"“My uncle, a terribly stingy man, never once paid for anything at all, not even a coffee.”", why:"The uncle still gets a label here, and now it’s an even stronger one."},
      {t:"“At family dinners, my uncle checked the bill twice and paid only for what he ate.”", ok:true, why:"We see what the uncle did, and we can decide for ourselves whether he’s stingy or careful."},
      {t:"“Everyone in the family knew how stingy my uncle was.”", why:"“Everyone” is vague, and the writer uses it only to support the label."},
      {t:"“My uncle was stingy, but I loved him anyway.”", why:"This is kinder, but the uncle still gets a label without any evidence."}]},
    {id:"w1u12-l5-x5", after:5, type:"mcq", q:"Arjun’s essay is about the year he cared for his cousin, who was very ill. His cousin is alive and private. What should Arjun do first?", options:[
      {t:"Ask his cousin, or show him the draft, before sharing it", ok:true, why:"The story is partly his cousin’s, and it includes private details about his health. It’s kinder and safer to ask."},
      {t:"Publish it at once, because it is Arjun’s experience too", why:"Arjun was there too, but the essay also makes his cousin’s health public."},
      {t:"Add more medical details, so readers understand the illness", why:"With more private details, the risk to his cousin gets bigger."},
      {t:"Give the cousin a different illness, without telling readers", why:"This breaks the nonfiction promise, and it may not even protect his cousin."}]},
    {id:"w1u12-l5-x6", after:5, type:"mcq", q:"Which sentence in a published essay is most likely to raise a defamation risk?", options:[
      {t:"“I didn’t enjoy working in that office.”", why:"The writer gives a clear personal opinion about their own experience."},
      {t:"“The office was cold, and the coffee was bad.”", why:"This is a small complaint, and it doesn’t hurt anyone’s reputation."},
      {t:"“I think my manager, Ana Silva, could have handled the problem with the schedule better.”", why:"The writer names her, but “I think” clearly marks an opinion, and the criticism is mild."},
      {t:"“My former manager, Ana Silva at Brightline Foods, stole money from the company.”", ok:true, why:"The writer states a serious fact about a real person who is named. If it isn’t true, it could damage her reputation."}]},
    {id:"w1u12-l5-x7", after:6, type:"match", q:"Match each problem in a true essay with a fix.", pairs:[
      ["A friend’s name and workplace are in the essay","Change the identifying details, and add a note","Your friend didn’t choose to be in the essay, and this protects them."],
      ["Two summers are told as one","Add a short note saying so","If you tell readers about a change like this, they’ll forgive it."],
      ["“My lazy brother”","Show what he did instead","It’s fairer to show what your brother did than to give him a label."],
      ["The writer isn’t sure it happened in June","“I remember it as June”","In true writing, you tell readers when you’re not sure."]]},
    {id:"w1u12-l5-x8", after:9, type:"mcq", q:"A writer puts this line into a true essay: “My mother says it was onions, not tomatoes.” What does a line like this do?", options:[
      {t:"It shows that the mother has a bad memory", why:"The writer isn’t attacking the mother. The line only shows that they remember it differently."},
      {t:"It helps keep the nonfiction promise by admitting that memories differ", ok:true, why:"Readers see where a memory is uncertain, and this helps them trust the rest of the essay."},
      {t:"It adds a second subject to the essay", why:"One sentence about a memory doesn’t add a new subject."},
      {t:"It follows a rule that every essay must include another person’s view of events", why:"There is no such rule. A line like this makes the essay more honest."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Run the checklist on your final piece", how:["Read your final piece once for each person in it.","For each person, ask: Is it true? Is it fair? Is it private? Is it safe?","Change one thing: a label, a guess about a motive, a name, or a private detail."]},
      {t:"Decide where it goes", how:["You choose what to share. Decide who, if anyone, should read your piece: only you, one friend, your family, or a wider audience such as a blog or a newsletter.","If someone in it could be hurt, decide whether to ask them first, change details, or wait."]},
      {t:"Reflect", how:["Look at your starting piece and your final piece. What is the biggest change?","Which skill from this unit will you use most: finding small moments, scenes, reflection, voice or fairness?"]}
     ],
     proof:"A final piece in the Writing Lab, compared with your starting piece. Notes on what changed. Your final piece checked for truth, fairness and privacy."},
   read:[{book:"commprac", where:"Chapter 3, section 3.7 “Context #2: Secrets among Family and Friends”", note:"Not about essays, but about the same question: whose secret is it to tell?"}, 
    {book:"ecw", where:"Creative Nonfiction, Chapter 2 “Truth and Memory, Truth in Memory”", note:"Memory, truth and what readers of creative nonfiction expect."},
    {book:"ecw", where:"Creative Nonfiction, Chapter 9 “Forms”", note:"Optional. Other shapes for personal essays, for your next piece."}
   ]
  }
  ],
  cpBank:[
    {id:"w1u12-cp01", lesson:"w1u12-l1", level:2, q:"Which subject is small enough for a short personal essay?", options:[
      {t:"My eight years in the army, from training to my last posting", why:"In a short essay, you could only summarize so many years."},
      {t:"The night my sister and I hid our report cards under the rug", ok:true, why:"There is one night and one action, so the writer can show the moment fully."},
      {t:"Everything about the hometown where I grew up and went to school", why:"This subject is far too big. The writer could choose one moment in that town."},
      {t:"My whole working life", why:"You could write a memoir about a whole career, but it’s too much for one short essay."}]},
    {id:"w1u12-cp02", lesson:"w1u12-l1", level:2, q:"Which is a good essay question?", options:[
      {t:"In which year did my family move to the city by the sea?", why:"You can answer this question with one fact, in one line."},
      {t:"Is traveling abroad good for young people who have just finished school?", why:"This question asks for a general opinion. The writer’s own experience isn’t in it."},
      {t:"What is a memoir?", why:"This question only asks for a definition."},
      {t:"Why do I still feel guilty about the bracelet I lost at the beach?", ok:true, why:"The question is personal, and the writer can’t answer it in one sentence."}]},
    {id:"w1u12-cp03", lesson:"w1u12-l2", level:2, q:"Which sentence is a scene?", options:[
      {t:"At the gate, my father pressed a folded bill into my hand and didn’t look at me.", ok:true, why:"This sentence shows one moment, with a place, an action and a detail."},
      {t:"My father was always generous.", why:"The writer gives the father a label here but doesn’t show a moment."},
      {t:"For years, he gave me a little money every time I left home after a visit.", why:"“For years” and “every time” describe a habit, so this is summary."},
      {t:"Fathers in every culture show their love for their children in many different ways.", why:"This is a general statement about fathers. Readers don’t see a moment."}]},
    {id:"w1u12-cp04", lesson:"w1u12-l2", level:3, q:"Elif can’t remember the color of her grandmother’s dress at a wedding. What should she do?", options:[
      {t:"Choose a color that sounds beautiful and fits the happy mood of the wedding", why:"Elif would be inventing a detail, and readers would think that she remembers it."},
      {t:"Describe the clothes of every other guest instead", why:"In a long list of details, readers can’t see what matters."},
      {t:"Use a detail she does remember, or say she doesn’t remember the dress", ok:true, why:"This is honest, and a detail that she really remembers usually works better anyway."},
      {t:"Leave her grandmother out of the scene", why:"Elif can keep her grandmother in the scene, even if one detail is missing."}]},
    {id:"w1u12-cp05", lesson:"w1u12-l3", level:2, q:"Which ending is honest reflection, not a tacked-on moral?", options:[
      {t:"This taught me that money isn’t everything.", why:"This is a cliché that gives readers a lesson."},
      {t:"Life is a long journey, and we must learn to enjoy every single step of it.", why:"This general saying could end any essay."},
      {t:"I still don’t know why I kept the receipt, but I know exactly where it is.", ok:true, why:"The line is specific, honest and open, and it fits only this essay."},
      {t:"In the end, everything worked out for the best.", why:"The sentence sums everything up too neatly and tells readers what to think."}]},
    {id:"w1u12-cp06", lesson:"w1u12-l3", level:2, q:"What does the experiencing self know?", options:[
      {t:"Only what was known in the moment", ok:true, why:"The experiencing self doesn’t know what comes next, so scenes can have suspense and surprise."},
      {t:"Everything the writer knows today, including how it all ended", why:"The narrating self knows how everything ended."},
      {t:"What readers will think of the essay", why:"Neither of the two selves knows what readers will think."},
      {t:"Nothing at all, because it is invented", why:"The experiencing self isn’t invented. It’s the real writer, in the past."}]},
    {id:"w1u12-cp07", lesson:"w1u12-l4", level:2, q:"Which sentence uses plain, exact words?", options:[
      {t:"My heart was a tempest of joy.", why:"“A tempest of joy” is dressed-up, and it’s also vague."},
      {t:"It was a truly unforgettable experience for everyone there.", why:"This phrase is so general that it shows nothing."},
      {t:"I was filled with indescribable happiness.", why:"The writer says that the feeling can’t be described, and then doesn’t try."},
      {t:"I laughed so hard I had to sit down on the steps.", ok:true, why:"The words are plain, and readers can see the action."}]},
    {id:"w1u12-cp08", lesson:"w1u12-l4", level:3, q:"Bongani writes in Zulu at home and in English at work. He worries his English essays sound “too simple.” What does this unit suggest?", options:[
      {t:"Add more English idioms and phrasal verbs, so the essay sounds more natural", why:"Borrowed idioms rarely make a voice stronger. His own exact images would."},
      {t:"Simple, exact English is a strong voice; Zulu words can stay if explained", ok:true, why:"Simple words can show strong feelings, and his other language is part of his voice too."},
      {t:"Copy the style of a famous English essayist until a style of his own grows", why:"Bongani can learn from other writers, but if he copies them, readers won’t hear his own voice."},
      {t:"Write personal essays only in Zulu", why:"Bongani can do this if he wants to, but simple English is no reason to stop writing in English."}]},
    {id:"w1u12-cp09", lesson:"w1u12-l5", level:2, q:"Which choice keeps the nonfiction promise?", options:[
      {t:"Inventing a brother to make the story richer", why:"The brother never existed, but readers would believe that he’s real."},
      {t:"Making up a quote that sounds like something a friend might say", why:"Nobody said these words, but readers would think that the friend did."},
      {t:"Combining two people into one without telling readers", why:"The writer should tell readers about a change like this."},
      {t:"Writing “I remember it as winter, but my cousin says spring.”", ok:true, why:"The writer honestly shows that two people remember it differently."}]},
    {id:"w1u12-cp10", lesson:"w1u12-l5", level:2, q:"Which sentence presents a guess about a motive as a fact?", options:[
      {t:"He left without saying goodbye.", why:"The writer saw him do this."},
      {t:"He left early just to embarrass me.", ok:true, why:"The writer can’t know why he left. It would be honest to say, “I thought he wanted to embarrass me.”"},
      {t:"I thought he was angry with me.", why:"“I thought” clearly shows that this was the writer’s own view at the time."},
      {t:"He didn’t answer my call that night.", why:"The writer knows this fact and doesn’t guess the reason."}]},
    {id:"w1u12-cp11", lesson:"w1u12-l5", level:3, q:"Before publishing, which detail should a writer usually leave out or change?", options:[
      {t:"The color of the kitchen walls in the apartment where it happened", why:"The color of the walls can’t harm anyone, and it may be a good detail."},
      {t:"What the weather was like that day", why:"The weather can’t harm anyone, and it’s often a useful detail."},
      {t:"A friend’s medical diagnosis and the name of her workplace", ok:true, why:"This gives away private health details, and people could tell who she is. Leave it out, change it, or ask her first."},
      {t:"What the writer ate for dinner", why:"This detail is about the writer, and it’s harmless."}]},
    {id:"w1u12-cp12", lesson:"w1u12-l5", level:2, q:"In general terms, what is defamation?", options:[
      {t:"Publishing a false statement of fact that damages a real person’s reputation", ok:true, why:"The details are different from country to country, but this is the core idea."},
      {t:"Any negative opinion or unkind comment about another person, in print or online", why:"If an opinion is clearly marked, it’s usually treated differently from a false fact."},
      {t:"Changing a person’s name in an essay", why:"A changed name often protects people."},
      {t:"Writing about your own mistakes", why:"If you write about your own mistakes, you’re being honest about yourself."}]}
  ],
  codex:[
    {id:"personal-essays", title:"Personal essays and memoir", aka:["personal essay","memoir","creative nonfiction","narrative essay","essay question","list essay","braided essay","Montaigne"], tags:["writing","creative","nonfiction"],
     summary:"What a personal essay and a memoir are, how to choose a small true subject, and the shapes a personal essay can take.",
     levels:{
      starter:["A **personal essay** tells a true story from your own life and thinks about what it means. It is usually a few pages long and focuses on one experience. A **memoir** covers one part or theme of a life, often at book length. An autobiography covers a whole life; a diary is usually only for yourself.","Both belong to **creative nonfiction**: true writing that uses story tools such as scenes, details and a clear voice.","Start small. “My childhood” is too big for 800 words. “The night the power went out and my father told stories by candlelight” is small enough to show fully, and it can still lead to large ideas.",{key:"A personal essay is a true experience plus your thinking about it."}],
      builder:["The word “essay” comes from Michel de Montaigne’s “Essais” (1580). In French, “essai” means an attempt. A personal essay is a try at understanding something, not a report of a lesson you already know.","Write down your **essay question**: the question the essay explores, such as “Why do I still keep my uncle’s broken radio?” You may never print it, but it keeps the essay focused. A good essay question can’t be answered in a sentence.","Vivian Gornick (2001) called the two parts the **situation** (what happened) and the **story** (what the writer comes to understand). An essay with only the situation reads like a report; one with only the story reads like advice."],
      pro:["A personal essay can take several shapes. A **narrative** essay tells one story in time order with reflection; a **list essay** uses short numbered or titled parts; a **braided essay** lets two or three threads take turns; a letter essay is addressed to one person. Choose the shape that fits the material.","Public-domain models: Montaigne in Charles Cotton’s translation (for example “Of Idleness”), and Charles Lamb’s Elia essays (collected in 1823 and 1833), such as “Dream-Children; A Reverie” and “Old China.” Read them for how they think, not to copy their old English.","Good places to look for subjects are firsts, lasts, objects you kept, mistakes, meals, misunderstandings, small kindnesses, moments you changed your mind. Choose moments you are comfortable sharing."]},
     related:["scenes-in-true-stories","reflection-in-essays","voice-in-writing","writing-about-real-people","story-shape"],
     read:[{book:"ecw", where:"Creative Nonfiction, Chapter 1 “Creative Nonfiction and the Essay: Beyond ‘Just The Facts’”"},{book:"ecw", where:"Creative Nonfiction, Chapter 9 “Forms”"},{book:"wwm", where:"Part “Writing your story”"}],
     sources:[{t:"Montaigne, Essays, tr. Charles Cotton (Project Gutenberg)", url:"https://gutenberg.org/ebooks/3600"},{t:"Charles Lamb, Essays of Elia (Project Gutenberg)", url:"https://www.gutenberg.org/ebooks/10343"}],
     checked:"2026-12"},
    {id:"scenes-in-true-stories", title:"Scene and summary in true stories", aka:["scene","summary","showing a moment","sensory details in memoir","reconstructed dialogue","tense in personal essays"], tags:["writing","creative","nonfiction"],
     summary:"How to write a scene from memory, when to use summary instead, how to handle dialogue you can’t remember exactly, and how to choose a tense.",
     levels:{
      starter:["A true story moves at two speeds. **Summary** covers time quickly: “That winter I worked nights.” A **scene** slows down and shows one moment: “At 2 a.m., the phone rang twice and stopped.”","Use scenes for the moments that matter most, and summary for background and the time between scenes.",{key:"Use scenes for the moments that matter, and summary to get between them."}],
      builder:["A scene usually has a place and a time, a person doing something, two or three sharp sensory details, and something that matters. It can be four or five sentences long.","Choose details that really help: specific, unexpected, and from more than one sense. Sounds, smells and touch often bring memories back more strongly than sight. If you can’t remember a detail, don’t invent it: use one you remember, or say you don’t remember.","Summary uses words like “for years,” “every Sunday” and “the next three weeks.” A scene starts with words like “one Thursday,” “at six in the morning” and “then.”"],
      pro:["Memoir readers accept **reconstructed dialogue**: lines that give the sense and manner of what was said, as close as you can remember. Keep it short, keep each person’s way of speaking, and never give people words or opinions they didn’t share. When you aren’t sure of the words, use indirect speech: “She told me something like…”","Most personal essays tell the story in the past tense. The present tense can feel immediate. Either way, keep the story’s tense steady and use the present for reflection about today (“I still have the letters”).","An essay that is all scene feels slow; one that is all summary carries little feeling. Most essays speed up, slow down for a moment, and speed up again."]},
     related:["story-detail-dialogue","showing-telling-figurative","personal-essays","reflection-in-essays"],
     read:[{book:"ecw", where:"Creative Nonfiction, Chapter 7 “Imagery and the Senses”"},{book:"wfs", where:"Chapter 10, Section 10.1 “Narration”"}],
     sources:[{t:"Elements of Creative Writing, 2nd edition (CC BY-NC 4.0)", url:"https://manifold.open.umn.edu/projects/elements-of-creative-writing-2nd-edition"}],
     checked:"2026-12"},
    {id:"reflection-in-essays", title:"Reflection in personal essays", aka:["reflection","what it means","tacked-on moral","experiencing self","narrating self","essay endings"], tags:["writing","creative","nonfiction"],
     summary:"How to add honest thinking to a personal essay: the two selves, four kinds of reflection, where it goes, and why a tacked-on moral is weak.",
     levels:{
      starter:["Every personal essay has two of you in it. The **experiencing self** is you in the moment, not knowing how it ends. The **narrating self** is you today, writing, who knows more.","**Reflection** is the narrating self thinking on the page: what the moment meant, and what it means now.",{key:"Reflection is honest thinking, not a lesson for the reader."}],
      builder:["Reflection can make four moves: what I thought then, what I know now, what I still wonder and, carefully, something larger (“Maybe every family business ends with one person deciding when to stop”).","Reflection can open the essay (a question or puzzle), step in between scenes (one or two sentences), or close it. Many essays use a little in the middle and more at the end. Too much feels like a lecture; too little leaves readers asking “so what?”","A **tacked-on moral** (“This taught me never to give up”) tells readers what to think, is often a cliché, and usually claims more than one story can show."],
      pro:["Replace a moral with something specific and smaller: an honest admission, a question you still can’t answer, or a return to an image readers already know.","Ending on an image works when the image appeared earlier; its meaning grows as readers go. A brand-new image in the last line usually confuses readers.","In “The Modern Essay” (in “The Common Reader,” 1925), Virginia Woolf wrote that the main principle of an essay is simply that it should give pleasure. Reflection that thinks alongside the reader keeps that pleasure; reflection that preaches loses it."]},
     related:["personal-essays","scenes-in-true-stories","endings-in-writing","story-shape"],
     read:[{book:"wwm", where:"Part “Writing to reflect”"}],
     sources:[{t:"Virginia Woolf, The Common Reader (1925) (Project Gutenberg)", url:"https://gutenberg.org/ebooks/64457"},{t:"Write What Matters (Idaho, CC BY-NC-SA 4.0)", url:"https://idaho.pressbooks.pub/write/"}],
     checked:"2026-12"},
    {id:"voice-in-writing", title:"Voice in personal writing", aka:["voice","writing voice","finding your voice","voice and tone","writing in a second language","plain words in essays"], tags:["writing","creative","style"],
     summary:"What voice is, how it differs from tone, how to keep your voice in clear English, and how to check it by reading aloud.",
     levels:{
      starter:["**Voice** is the sense that one particular person is speaking to you from the page. It comes from your words, your sentence rhythm, what you notice, and your attitude.","Dressed-up words (“I embarked upon my journey”) usually hide a voice. Plain words and exact details (“I cried for the first hour. Then I ate all six eggs.”) show it.",{key:"Your voice is how you notice and say things when you stop trying to impress."}],
      builder:["**Tone** is the attitude of one piece, and it changes from a condolence card to a party invitation. Voice is the person underneath, and it stays.","If English is not your first language, clear, simple English is a strong voice. You don’t need idioms or rare words. Keep words from your other languages when English has no good match, and let the sentence explain them. Some publications use italics for such words; many writers now don’t. Be consistent.","Read your draft aloud, or listen to it. Mark sentences that sound like you and ones that sound like a textbook or a card. Rewrite the second kind the way you would say it to a friend."],
      pro:["Voice choices include formality, distance from the reader, mood and how often “I” appears. A personal essay usually moves toward the everyday and the close, but there is no single right setting.","Gentle humor at your own expense often builds trust. Don’t laugh at people with less power in the story or at anyone’s pain.","Distance is a choice: a calm voice about a painful event can move readers more than strong words. Writers often wait until they can look at an experience rather than still being inside it. If writing brings back strong distress, stop; you can return later, or never."]},
     related:["personal-essays","sentence-length-rhythm","tone-register-connotation-writing","plain-words-jargon-cliches","we-variety-accent-dialect"],
     read:[{book:"ecw", where:"Creative Nonfiction, Chapter 5 “Notes on Style”"},{book:"wfs", where:"Chapter 4, Section 4.3 “Word Choice”"}],
     sources:[{t:"Elements of Creative Writing, 2nd edition (CC BY-NC 4.0)", url:"https://manifold.open.umn.edu/projects/elements-of-creative-writing-2nd-edition"},{t:"Charles Lamb, Essays of Elia (Project Gutenberg)", url:"https://www.gutenberg.org/ebooks/10343"}],
     checked:"2026-12"},
    {id:"writing-about-real-people", title:"Writing about real people fairly", aka:["ethics of memoir","privacy in personal essays","nonfiction promise","composite character","changed names","defamation","fair portraits"], tags:["writing","creative","ethics"],
     summary:"How to keep the nonfiction promise, write fair portraits, protect other people’s privacy and check a personal essay before you share it.",
     levels:{
      starter:["A personal essay makes readers a promise: this happened, as well as I remember. Readers forgive a bad memory; they don’t forgive invented events presented as true.","The people in your story didn’t choose to be in it. Show what they did instead of labeling them, don’t present guesses about their motives as facts, and keep their private details private.",{key:"Write about others as you would want to be written about: truthfully, and with their best reason in view."}],
      builder:["We partly rebuild a memory when we recall it, so two honest people can remember one event differently. Signal uncertainty (“I remember it as June”). If you change names, combine people into a **composite character** or compress time, say so in a short note.","A fair portrait shows actions, not labels. It says “I thought she…” instead of “She obviously…”, gives people their best possible reasons, and includes your own mistakes too.","Private facts need the most care: health, sexuality, immigration status, money, religion, family conflicts and anything about children. Leave them out, change identifying details, ask the person, or wait."],
      pro:["In many countries, publishing a false statement of fact that damages a real person’s reputation can be **defamation**. True facts and clearly marked opinions are usually treated differently, but laws differ a lot between countries. Get advice before publishing serious claims about an identifiable person. This entry is not legal advice.","Never publish details that could put someone at risk, such as an address or details that would let someone find a person who left a difficult situation. Online posts can be copied and found long after you delete them.","Before you share, check that the piece is true, that any changes are noted, that it is fair, that private details are protected, that it is safe, and that you are ready for the people in it to read it. A “no” often means “not yet,” not “don’t write it.”"]},
     related:["personal-essays","scenes-in-true-stories","reflection-in-essays"],
     read:[{book:"ecw", where:"Creative Nonfiction, Chapter 2 “Truth and Memory, Truth in Memory”"}],
     sources:[{t:"Elements of Creative Writing, 2nd edition (CC BY-NC 4.0)", url:"https://manifold.open.umn.edu/projects/elements-of-creative-writing-2nd-edition"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"personal-essay", term:"Personal essay", def:"A short piece of true writing about one experience from the writer’s life, with the writer’s thinking about what it means.", codex:"personal-essays"},
    {id:"memoir", term:"Memoir", def:"True writing about one part or one theme of the writer’s life, such as a year abroad or learning a trade. It is often book length.", codex:"personal-essays"},
    {id:"creative-nonfiction", term:"Creative nonfiction", def:"True writing that uses the tools of stories, such as scenes, details and a clear voice. Personal essays and memoirs are kinds of creative nonfiction.", codex:"personal-essays"},
    {id:"essay-question", term:"Essay question", def:"The question a personal essay tries to answer, such as “Why do I still keep my father’s broken watch?” It can’t be answered in one sentence.", codex:"personal-essays"},
    {id:"braided-essay", term:"Braided essay", def:"A personal essay with two or three threads that take turns, such as swimming lessons and a parent’s fear of water.", codex:"personal-essays"},
    {id:"list-essay", term:"List essay", def:"A personal essay made of short parts with numbers or titles, such as seven things in a kitchen drawer.", codex:"personal-essays"},
    {id:"situation-and-story", term:"Situation and story", def:"Vivian Gornick’s names for the two parts of personal writing: the situation is what happened; the story is the emotional experience the writer comes to understand.", codex:"personal-essays"},
    {id:"reconstructed-dialogue", term:"Reconstructed dialogue", def:"Dialogue in true writing that gives the sense and manner of what was said, as close as the writer can remember, without inventing new content.", codex:"scenes-in-true-stories"},
    {id:"experiencing-self", term:"Experiencing self", def:"In a personal essay, the writer as they were in the moment, not yet knowing how things would turn out.", codex:"reflection-in-essays"},
    {id:"narrating-self", term:"Narrating self", def:"In a personal essay, the writer today, looking back and knowing more than they did then.", codex:"reflection-in-essays"},
    {id:"essay-reflection", term:"Reflection (in an essay)", def:"The writer’s thinking on the page: what a moment meant then, what it means now, and what the writer still wonders.", codex:"reflection-in-essays"},
    {id:"tacked-on-moral", term:"Tacked-on moral", def:"A general lesson added to the end of a story, such as “This taught me never to give up.” It tells readers what to think and often claims too much.", codex:"reflection-in-essays"},
    {id:"writing-voice", term:"Voice (in writing)", def:"The sense that one particular person is speaking from the page, made by their words, rhythm, what they notice and their attitude.", codex:"voice-in-writing"},
    {id:"nonfiction-promise", term:"Nonfiction promise", def:"The promise a personal essay or memoir makes to readers: this happened, as well as I remember, and I will say when I am unsure or have changed something.", codex:"writing-about-real-people"},
    {id:"composite-character", term:"Composite character", def:"One person in a piece of writing made by combining several real people. In true writing, readers should be told.", codex:"writing-about-real-people"},
    {id:"defamation", term:"Defamation", def:"Publishing a false statement of fact that damages a real person’s reputation. Laws on it differ between countries.", codex:"writing-about-real-people"}
  ],
  bank:[
    {id:"w1u12-q01", lesson:"w1u12-l1", level:1, q:"What are the two parts of a personal essay?", options:[
      {t:"An introduction and a conclusion", why:"Most kinds of writing have these, so they don’t tell you what makes a personal essay."},
      {t:"A problem in the writer’s life and the solution the writer found for it", why:"Reports and proposals often follow this pattern."},
      {t:"What happened, and the writer’s thinking about what it means", ok:true, why:"These two parts are often called the situation and the story. In the essay, they’re woven together."},
      {t:"A claim and the evidence for it", why:"Persuasive writing has these two parts."}]},
    {id:"w1u12-q02", lesson:"w1u12-l1", level:1, q:"What is creative nonfiction?", options:[
      {t:"True writing that uses story tools such as scenes, details and voice", ok:true, why:"Personal essays and memoirs are both creative nonfiction."},
      {t:"Made-up stories that feel true", why:"Made-up stories are fiction, even if they feel true."},
      {t:"News reports about real events", why:"News reports are nonfiction, but the writer’s own story and voice stay out of them."},
      {t:"Poems about the writer’s own life and family, and no other kind of writing", why:"This is too narrow, because most creative nonfiction is prose."}]},
    {id:"w1u12-q03", lesson:"w1u12-l1", level:2, q:"Kwame’s draft covers five years of playing in a band, in 800 words. What would help most?", options:[
      {t:"Add more years, so the story is complete", why:"With more years, Kwame would have to summarize even more."},
      {t:"Add a lesson at the end about following your dreams, so the meaning is clear to readers", why:"Kwame’s subject is too big, and a moral at the end doesn’t change that."},
      {t:"Make every sentence longer and more detailed", why:"Even with longer sentences, five years in 800 words would still be summary."},
      {t:"Choose one moment, such as the night the drummer didn’t come, and show it fully", ok:true, why:"With a small subject, Kwame can slow down and show a scene."}]},
    {id:"w1u12-q04", lesson:"w1u12-l1", level:3, q:"Mai is writing about her grandfather’s garden. Her draft ends: “He was a wonderful man, and gardens are important.” Which essay question would focus her essay best?", options:[
      {t:"Are gardens good for older people?", why:"This general question would suit an article."},
      {t:"Why did I stop visiting the garden after he died, and what made me go back?", ok:true, why:"The question is personal and specific, and Mai can’t answer it in one sentence."},
      {t:"How many kinds of plants were in the garden?", why:"Mai could answer this with one number."},
      {t:"What is the best soil for tomatoes?", why:"This question is about gardening. It doesn’t help Mai write about her grandfather."}]},
    {id:"w1u12-q05", lesson:"w1u12-l1", level:1, q:"In “Of Idleness,” why does Montaigne say he began to write?", options:[
      {t:"His publisher asked him for a book", why:"Montaigne doesn’t give this reason in the chapter."},
      {t:"His idle mind filled with strange ideas, so he wrote them down", ok:true, why:"Montaigne says that his idle mind ran off like a runaway horse. He wrote to deal with it."},
      {t:"He wanted to teach young people how to live a good and useful life", why:"Montaigne doesn’t claim to teach anyone in this chapter."},
      {t:"He wanted to record the history of his town", why:"Montaigne writes about his own mind. The chapter isn’t about a town."}]},
    {id:"w1u12-q06", lesson:"w1u12-l1", level:2, q:"Which essay plan is a braided essay?", options:[
      {t:"One story told in time order, with reflection at the end", why:"An essay like this is a narrative essay."},
      {t:"Seven numbered memories about one kitchen drawer", why:"Numbered parts like these make a list essay."},
      {t:"A letter to a favorite teacher who died before the writer could thank her", why:"An essay written to one person is a letter essay."},
      {t:"Driving lessons at 50, mixed with memories of her mother’s first car", ok:true, why:"The plan has two threads, the lessons and the memories, and they take turns."}]},
    {id:"w1u12-q07", lesson:"w1u12-l1", level:2, q:"Lena says, “Nothing interesting has ever happened to me, so I can’t write a personal essay.” Which advice is best?", options:[
      {t:"Small, ordinary moments, such as a meal or a mistake, can open large questions", ok:true, why:"A personal essay doesn’t need drama. You need a moment and a question about it."},
      {t:"Write about a famous person’s life instead", why:"If Lena wrote about somebody else’s life, it would be a biography."},
      {t:"Wait until something dramatic happens", why:"Lena doesn’t have to wait. Ordinary moments often make the best essays."},
      {t:"Invent an exciting event", why:"A personal essay must be true, so Lena can’t invent an event."}]},
    {id:"w1u12-q08", lesson:"w1u12-l2", level:1, q:"Which sentence is a scene, not a summary?", options:[
      {t:"I worked at the hotel for three summers.", why:"The writer puts three summers into one sentence, so this is summary."},
      {t:"Every morning, we started at six.", why:"“Every morning” describes a habit, so this is summary."},
      {t:"At six, the chef dropped a box of onions on my table.", ok:true, why:"Readers see one moment, with a time, a place and an action."},
      {t:"Those years in the kitchen taught me a lot about cooking and about people.", why:"This sentence sums up years and adds a reflection, but it doesn’t show a moment."}]},
    {id:"w1u12-q09", lesson:"w1u12-l2", level:1, q:"What jobs does summary do in a personal essay?", options:[
      {t:"Background, moving through time, habits and joining scenes", ok:true, why:"With summary, readers get from one important moment to the next."},
      {t:"Showing the most important moment in detail", why:"The most important moment usually needs a scene."},
      {t:"Replacing all the dialogue", why:"A summary can report what people said, but that isn’t its main job."},
      {t:"Ending the essay with a lesson", why:"A lesson at the end would be a tacked-on moral."}]},
    {id:"w1u12-q10", lesson:"w1u12-l2", level:2, q:"Which detail would help the most in a scene about a first day at a new school?", options:[
      {t:"The school was big.", why:"“Big” is vague, so readers can’t picture anything in particular."},
      {t:"There were desks, chairs, a board, windows, a clock and a map of the world on the wall.", why:"This is only a list, and nothing in it stands out."},
      {t:"My name was spelled wrong on my desk, and I didn’t dare correct it.", ok:true, why:"This one detail shows how the writer felt without naming the feeling."},
      {t:"It was a very important day for me.", why:"The writer tells us that the day was important but doesn’t show it."}]},
    {id:"w1u12-q11", lesson:"w1u12-l2", level:3, q:"Tomasz remembers that his father said something about not running from a dog, but not the exact words. Which choice is most honest?", options:[
      {t:"Write a long, wise speech that fits the moment", why:"Tomasz’s father never said these words."},
      {t:"Report it: “My father told me something like: never run from a dog.”", ok:true, why:"When you don’t remember the exact words, you can still report the meaning honestly."},
      {t:"Leave his father out of the scene", why:"Tomasz doesn’t need to take his father out of the scene."},
      {t:"Use a famous saying about dogs and present it as his father’s own words from that day", why:"Readers would think that his father really said this."}]},
    {id:"w1u12-q12", lesson:"w1u12-l2", level:2, q:"Ngozi writes: “The teacher asks our names. I said I liked cooking, and she smiles.” What is the problem?", options:[
      {t:"It has too many details", why:"The text has very few details."},
      {t:"It uses direct speech", why:"The text has no direct speech, and direct speech would be fine."},
      {t:"It uses the present tense, which isn’t allowed in essays", why:"You may use the present tense in an essay. Look at whether all the verbs match."},
      {t:"The tense slips between present and past", ok:true, why:"Ngozi writes “asks” and “smiles” but also “said.” She should choose one tense for the story and keep it."}]},
    {id:"w1u12-q13", lesson:"w1u12-l2", level:1, q:"Which words usually signal summary?", options:[
      {t:"“At six in the morning”", why:"A specific time usually starts a scene."},
      {t:"“Then, one Thursday”", why:"“One Thursday” leads readers into one moment, so a scene is starting."},
      {t:"“Suddenly, the door opened”", why:"The door opens in one moment, so this is a scene."},
      {t:"“For the next three years”", ok:true, why:"These words cover a long time quickly."}]},
    {id:"w1u12-q14", lesson:"w1u12-l2", level:3, q:"Felipe’s essay is twelve pages of scenes, one for every day of a trip. Readers say it is slow. What should he try?", options:[
      {t:"Add more dialogue to every scene", why:"The essay is already slow, and more dialogue would make it slower."},
      {t:"Keep the two or three moments that matter as scenes, and summarize the days between", ok:true, why:"If Felipe summarizes the days between the important scenes, the essay moves faster."},
      {t:"Switch the whole essay to the present tense, so every day feels more immediate to readers", why:"The essay would still have a scene for every day, so it would still be slow."},
      {t:"Remove all the sensory details", why:"The scenes would become flat, and the essay would still be slow."}]},
    {id:"w1u12-q15", lesson:"w1u12-l3", level:1, q:"What is the narrating self?", options:[
      {t:"A character the writer invents", why:"In true writing, the writer doesn’t invent either of the two selves."},
      {t:"The writer in the moment, not knowing the ending", why:"This is the experiencing self."},
      {t:"The writer today, looking back and knowing more", ok:true, why:"When you read reflection, you hear the narrating self."},
      {t:"The voice of the reader", why:"Readers don’t have a self in the essay."}]},
    {id:"w1u12-q16", lesson:"w1u12-l3", level:2, q:"Which ending is a tacked-on moral?", options:[
      {t:"And so I learned that family always comes first.", ok:true, why:"This is a general lesson that tells readers what to think."},
      {t:"I still keep his keys on my desk, though the locks have changed.", why:"The image of the keys has a meaning, but the writer doesn’t turn it into a lesson."},
      {t:"I don’t know if I was brave or only stubborn.", why:"The writer thinks honestly and leaves the question open."},
      {t:"We haven’t spoken since, and I still check for his messages.", why:"The line is specific, and it fits only this story."}]},
    {id:"w1u12-q17", lesson:"w1u12-l3", level:2, q:"Which line is reflection about what the writer thinks now?", options:[
      {t:"The bus was late, and it started to rain.", why:"This is part of the scene, because it tells what happened."},
      {t:"She handed me her umbrella, said nothing at all, and walked away into the rain.", why:"She hands over the umbrella and walks away. These are actions in the scene."},
      {t:"Now I think she gave it away because she had decided to be kind that day.", ok:true, why:"“Now I think” shows you the narrating self, thinking today."},
      {t:"I said thank you in the wrong language.", why:"This is something that happened in the scene."}]},
    {id:"w1u12-q18", lesson:"w1u12-l3", level:3, q:"Sanjay’s essay about losing a job ends: “Everything happens for a reason.” What is the best revision?", options:[
      {t:"An honest line about what he thinks now, or still doesn’t understand", ok:true, why:"The cliché is gone, and the new line fits only Sanjay’s essay."},
      {t:"A longer list of famous sayings about failure", why:"Sanjay would only add more clichés, not his own thinking."},
      {t:"Removing all reflection and ending on the last event, when he leaves the building", why:"Without any reflection, readers may ask, “So what?”"},
      {t:"Adding “I believe” before the same sentence", why:"With “I believe” in front, the sentence is still a cliché."}]},
    {id:"w1u12-q19", lesson:"w1u12-l3", level:1, q:"Where can reflection go in a personal essay?", options:[
      {t:"Only at the end", why:"Reflection can also go at the start or between scenes."},
      {t:"Only in the title, so the essay itself stays pure story", why:"A title can give a hint, but the reflection itself is in the text."},
      {t:"Only at the start", why:"There are more places than this, and if you start with the lesson, you can lose the suspense."},
      {t:"At the start, between scenes, or at the end", ok:true, why:"Many essays have a little reflection in the middle and more at the end."}]},
    {id:"w1u12-q20", lesson:"w1u12-l3", level:2, q:"Why does an ending on an image work best when readers have already seen the image earlier?", options:[
      {t:"Because new images are not allowed in the last paragraph of a personal essay", why:"There is no such rule, although a new image at the end usually confuses readers."},
      {t:"Its meaning has grown as they read, so it can carry the essay’s feeling", ok:true, why:"When the image comes back, readers remember everything that the essay has added to it."},
      {t:"Because images are shorter than sentences", why:"It doesn’t matter how short or long an image is."},
      {t:"Because it saves the writer from thinking", why:"A writer has to think carefully to find a good image for the ending."}]},
    {id:"w1u12-q21", lesson:"w1u12-l3", level:2, q:"Which line connects a story about one teacher to something larger, without claiming too much?", options:[
      {t:"All teachers are heroes.", why:"This claim is far bigger than one story can show."},
      {t:"Maybe every good teacher has one question they ask every class.", ok:true, why:"“Maybe” invites readers to think, and the line stays close to the story."},
      {t:"Teachers never get enough credit, anywhere.", why:"The claim is so sweeping that the essay can’t support it."},
      {t:"Education is the most important thing in the world, in every country and every age.", why:"This sounds like a slogan. The writer isn’t reflecting on the story."}]},
    {id:"w1u12-q22", lesson:"w1u12-l4", level:1, q:"What is voice in a personal essay?", options:[
      {t:"The number of rare words the writer uses", why:"Rare words often hide a writer’s voice."},
      {t:"The topic of the essay", why:"Two writers can choose the same topic and sound completely different."},
      {t:"Perfect grammar and spelling, with no mistakes at all", why:"Grammar matters, but perfect grammar doesn’t give you a voice."},
      {t:"The sense of one particular person behind the words", ok:true, why:"Readers get this sense from your words, your rhythm, what you notice and your attitude."}]},
    {id:"w1u12-q23", lesson:"w1u12-l4", level:2, q:"Which rewrite of “I embarked upon my journey to the bustling metropolis” is plain and exact?", options:[
      {t:"I got on the 6 a.m. bus to the city.", ok:true, why:"The words are ordinary, and “6 a.m.” is a specific detail."},
      {t:"I commenced travel toward the urban center.", why:"“Commenced travel” and “urban center” are still dressed-up."},
      {t:"I began my momentous voyage.", why:"“Momentous voyage” sounds big but shows nothing."},
      {t:"I went somewhere.", why:"This sentence is plain, but it’s vague."}]},
    {id:"w1u12-q24", lesson:"w1u12-l4", level:2, q:"Kofi writes his first drafts in Twi, then writes them again in English. A friend says this is “cheating.” What is a fair view?", options:[
      {t:"The friend is right: write only in English", why:"It helps to use your strongest language first, and it isn’t cheating."},
      {t:"He should translate word for word to stay accurate", why:"If you translate word for word, the result often sounds unnatural."},
      {t:"A useful first step, if he then writes it again in English as he would say it", ok:true, why:"In Twi, his ideas come out freely. Then he finds his own voice in English."},
      {t:"He should use a thesaurus to make the English sound more literary and educated", why:"Words from a thesaurus usually hide the writer’s voice."}]},
    {id:"w1u12-q25", lesson:"w1u12-l4", level:3, q:"Hye-jin’s essay opens: “My heart skipped a beat as I embarked upon this unforgettable adventure.” Reading it aloud, she feels this isn’t how she sounds. What should she do?", options:[
      {t:"Rewrite it in plain words, with where she was and what she did", ok:true, why:"With plain words and a real detail, the opening will sound like her again."},
      {t:"Add more adjectives to make it stronger", why:"More adjectives would only decorate the sentence, and it would sound even less like her."},
      {t:"Keep it, because first lines must sound literary", why:"There is no such rule. A first line should sound like the writer."},
      {t:"Delete every sentence in the essay that uses “I,” so it sounds more professional", why:"A personal essay needs “I,” because it’s about the writer."}]},
    {id:"w1u12-q26", lesson:"w1u12-l4", level:1, q:"How is tone different from voice?", options:[
      {t:"They are the same thing", why:"Tone and voice are related, but they’re different."},
      {t:"Tone is about spelling", why:"Tone has to do with attitude, not with spelling."},
      {t:"Tone is one piece’s attitude and changes; voice is the person behind it all", ok:true, why:"A sad card and a funny email have different tones, but you hear the same voice in both."},
      {t:"Voice changes in every piece you write, while tone stays the same in all of them", why:"This has the two words the wrong way around."}]},
    {id:"w1u12-q27", lesson:"w1u12-l4", level:2, q:"Which joke suits a personal essay?", options:[
      {t:"Laughing at a classmate’s accent", why:"This joke mocks someone, and often that person has less power."},
      {t:"A gentle joke about the writer’s own terrible first cake", ok:true, why:"When you joke about your own mistakes, readers trust you more."},
      {t:"A joke about a neighbor’s illness", why:"A writer should never laugh at someone else’s pain."},
      {t:"Mocking a cleaner who made a mistake", why:"This joke laughs at someone who has less power in the story."}]},
    {id:"w1u12-q28", lesson:"w1u12-l4", level:2, q:"What does the saying “write from a scar, not an open wound” suggest?", options:[
      {t:"Write only about injuries", why:"The scar and the wound are only a picture. The saying doesn’t tell you what topic to choose."},
      {t:"Never write about painful events", why:"The saying is about when to write, and it doesn’t say “never.”"},
      {t:"Write about pain as quickly as possible, before the strong feelings fade away", why:"The saying suggests the opposite: wait for a while."},
      {t:"Write about pain once you can look at it, not while you’re still inside it", ok:true, why:"After some time, you have room to reflect, and you’re better protected."}]},
    {id:"w1u12-q29", lesson:"w1u12-l5", level:1, q:"What is the nonfiction promise?", options:[
      {t:"Every detail is exactly right", why:"Nobody’s memory is perfect, and readers know that."},
      {t:"The writer will never change a name or a detail, even to protect someone", why:"A writer may change names if readers are told about it."},
      {t:"The essay will have a happy ending", why:"The promise has nothing to do with how the essay ends."},
      {t:"It happened, as well as I remember, and I’ll say when I’m unsure", ok:true, why:"The writer is honest about what they remember and about anything they’ve changed."}]},
    {id:"w1u12-q30", lesson:"w1u12-l5", level:1, q:"What is a composite character?", options:[
      {t:"A character based on a famous person", why:"A composite character doesn’t have to be based on anyone famous."},
      {t:"One character made by combining several real people", ok:true, why:"In true writing, you should tell readers when you do this."},
      {t:"The person who tells the story", why:"The person who tells the story is the narrator."},
      {t:"A person whose name has been changed", why:"With a changed name, it’s still one real person."}]},
    {id:"w1u12-q31", lesson:"w1u12-l5", level:2, q:"Which line shows a person fairly?", options:[
      {t:"My boss was a monster.", why:"“Monster” is a harsh label."},
      {t:"She obviously wanted me to fail, so she could give my project to someone else.", why:"The writer can’t know what she wanted but says it like a fact."},
      {t:"She returned my report with a note: “Good ideas. Fix the commas.”", ok:true, why:"Readers see what she did and read her own words, so they can judge for themselves."},
      {t:"Everyone hated her.", why:"“Everyone” is vague, and the writer gives no evidence."}]},
    {id:"w1u12-q32", lesson:"w1u12-l5", level:3, q:"Joon-ho wants to post an essay on his blog about his sister’s divorce, with her name and her ex-husband’s workplace. What is the best first step?", options:[
      {t:"Ask his sister, and remove or change identifying details", ok:true, why:"This is mostly his sister’s story, and it includes private details about two people."},
      {t:"Post it, because it is his family too", why:"It’s partly his story, but the essay makes private facts about other people public."},
      {t:"Add more details, so readers understand", why:"With more private details, the post could do more harm."},
      {t:"Post it without his own name, but keep the details about them", why:"Joon-ho would protect himself this way, but not the other two."}]},
    {id:"w1u12-q33", lesson:"w1u12-l5", level:2, q:"Why can two honest people remember the same event differently?", options:[
      {t:"One of them must be lying", why:"Both people can be sincere."},
      {t:"Memory works like a video recording, but some people press pause more often", why:"If memory worked like a video, both people would remember the same thing."},
      {t:"People rebuild memories each time they recall them", ok:true, why:"Research on memory since the 1930s has found that people rebuild what they remember."},
      {t:"Only children forget details", why:"Adults rebuild their memories too."}]},
    {id:"w1u12-q34", lesson:"w1u12-l5", level:2, q:"A writer has changed names and told two trips as one. Which note to readers is enough?", options:[
      {t:"“Some names have been changed, and two trips are told here as one.”", ok:true, why:"The note is short, and it tells readers about both changes."},
      {t:"No note: readers expect changes", why:"The writer should tell readers about changes like these."},
      {t:"“All events happened exactly as described.”", why:"This isn’t true, because the writer has changed some things."},
      {t:"“This is a true story, and everything in it happened just like this.”", why:"The story may be true in spirit, but this note hides the changes."}]},
    {id:"w1u12-q35", lesson:"w1u12-l5", level:3, q:"Lucas wrote: “My landlord, Mr. Haas of Haas Properties, stole our deposit.” He doesn’t know what happened to the money. What is the safest revision?", options:[
      {t:"Add “obviously” so it sounds certain", why:"Lucas can’t prove the claim, and “obviously” makes it even stronger."},
      {t:"Keep it, because it is only his opinion", why:"Lucas doesn’t mark this as an opinion. He states it as a fact about a named person."},
      {t:"Add the landlord’s home address and phone number, so that readers can go and complain to him directly", why:"If Lucas shares a private address, he could put someone at risk."},
      {t:"Say what he knows: “We never got our deposit back, and my letters asking why went unanswered.”", ok:true, why:"Lucas can show that these facts are true, and he doesn’t claim anything that he can’t prove."}]}
  ]
});
