/* Technology and Society · Unit 9 · Final project: argue it well */
ICA.addUnit({
  id:"t7u9", track:"t7", n:9, title:"Final project: argue it well", icon:"⚖️",
  blurb:"Choose one question about technology that thoughtful people disagree on, and take it from a first idea to a finished essay, talk or poster. You collect evidence, build the strongest case for each side, and then defend your own view. Two model projects grow beside yours: one about phones in schools, and a shorter one about public services that are only online. The rubric looks at how fair and clear you are. It never scores your opinion.",
  goals:[
    "Turn a broad topic into a fair question that people can discuss",
    "Find evidence for more than one side, and say what each piece can’t show",
    "Present each side so well that its own supporters would say yes",
    "Defend a claim that has limits, and say what could change your mind",
    "Share your work as an essay, a talk or a poster, and answer questions about it"
  ],
  read:[
    {book:"owg", where:"Section 10.1 “Making a Case: Defining a Position Argument”", note:"A short introduction to taking a position in writing, with attention to people who see it differently."},
    {book:"soc", where:"Section 8.2 “Media and Technology in Society”", note:"Background on how sociologists study technology in everyday life."}
  ],
  checkpoint:["t7u9-q01","t7u9-q03","t7u9-q06","t7u9-q08","t7u9-q10","t7u9-q12","t7u9-q14","t7u9-q17","t7u9-q20","t7u9-q22","t7u9-q26","t7u9-q29"],
  cpBank:[
    {id:"t7u9-cp01", lesson:"t7u9-l1", level:1, q:"A group wants to discuss “technology in museums”. Which version is ready for a project?", options:[
      {t:"Is technology in museums a good thing for visitors or not?", why:"“Technology” could mean anything from lights to robots, so this question is too big for a project."},
      {t:"Why do modern museums love screens so much?", why:"The question assumes that museums love screens, and it gives the group nothing to decide."},
      {t:"Should our museum replace printed labels with a phone app?", ok:true, why:"The question names one place and one change, and both sides could read it aloud."},
      {t:"How many museums in our country have their own app?", why:"There’s only one answer, and the group could look it up."}]},
    {id:"t7u9-cp02", lesson:"t7u9-l3", level:1, q:"Which sentence would supporters of a four-day school week accept as their own view?", options:[
      {t:"“A free day lets students rest and helps schools to keep teachers.”", ok:true, why:"Real supporters could give both of these reasons for a four-day week."},
      {t:"“Teachers would like to work less for the same money.”", why:"The sentence only guesses at a selfish motive, so supporters wouldn’t accept it."},
      {t:"“Children don’t need to learn as much as we did.”", why:"Supporters usually say that children can learn just as much in four days."},
      {t:"“It’s new, and new things are always better.”", why:"The sentence makes supporters sound silly, so their view is easy to beat."}]},
    {id:"t7u9-cp03", lesson:"t7u9-l5", level:1, q:"You have two minutes to speak at a parents’ evening about a homework app. What should your listeners hear early?", options:[
      {t:"The full history of the app and its makers", why:"The history of the app would use up most of your two minutes."},
      {t:"All the sources that you have read, with their dates", why:"It’s hard to follow a list by ear. Name only the one or two sources that matter."},
      {t:"An apology for having an opinion", why:"You’re there to give your opinion, and you can do that fairly without an apology."},
      {t:"What you think the school should do", ok:true, why:"When you state your claim clearly, listeners can judge your reasons as they hear them."}]},
    {id:"t7u9-cp04", lesson:"t7u9-l2", level:2, q:"Suppose that a town compares two parks on one Sunday. The park with free Wi-Fi has more visitors. What can the town say?", options:[
      {t:"Free Wi-Fi brings more visitors to parks", why:"The parks may differ in size, trees or bus stops, and one Sunday can’t show the cause."},
      {t:"On that Sunday, the park with Wi-Fi had more visitors", ok:true, why:"The town saw this on one Sunday. It still doesn’t know the reason."},
      {t:"Every park in the town should have Wi-Fi", why:"The town would be making a decision here. For that, it needs better evidence and also a view about costs."},
      {t:"People visit parks mainly to use the internet", why:"Nobody asked the visitors why they came."}]},
    {id:"t7u9-cp05", lesson:"t7u9-l3", level:2, q:"Practice text: “Drivers complain about the new bike lane, while cyclists point out its benefits.” What makes this unfair?", options:[
      {t:"It mentions drivers first, and the first group always wins", why:"The order can matter a little, but the verbs are the clear problem here."},
      {t:"It doesn’t say how many drivers and cyclists there are", why:"Numbers may be useful, but the sentence would still be unfair with them."},
      {t:"“Complain” and “point out” judge the two groups", ok:true, why:"“Complain” makes one group sound annoying, and “point out” makes the other sound right. You could use “say” for both."},
      {t:"It gives both groups the same number of words", why:"When a question is open, it’s usually good to give both groups similar space."}]},
    {id:"t7u9-cp06", lesson:"t7u9-l4", level:2, q:"Someone claims, “Our office should stop video meetings.” Which version has edges?", options:[
      {t:"“Our office should really stop all video meetings as soon as possible.”", why:"“Really” and “as soon as possible” add pressure, but they don’t set any limits."},
      {t:"“Video meetings are a waste of everybody’s time, as we all know.”", why:"The sentence complains about meetings and speaks for everyone, but it doesn’t propose anything."},
      {t:"“Offices everywhere should stop video meetings.”", why:"“Offices everywhere” makes the claim bigger, when it needs limits."},
      {t:"“Teams of up to five should phone, unless they need to see a drawing.”", ok:true, why:"You learn who the rule is for, what they should do and when it doesn’t apply."}]},
    {id:"t7u9-cp07", lesson:"t7u9-l1", level:2, q:"Two people discuss a tax on delivery drones. They agree about noise, cost and jobs. They still disagree. What should they talk about next?", options:[
      {t:"What each of them thinks matters most", ok:true, why:"They agree on the facts, so they must differ in their values. It helps to say these aloud."},
      {t:"Which of them has read more articles on drones", why:"They already agree on the facts, so more reading won’t explain why they still disagree."},
      {t:"Whether the figures about noise were made up", why:"Both of them accept the figures about noise."},
      {t:"How to change the subject politely", why:"They haven’t talked about the most important part of the question yet."}]},
    {id:"t7u9-cp08", lesson:"t7u9-l2", level:2, q:"You support longer opening hours for a repair workshop. You find a careful study that shows few people come after 8 p.m. What belongs in your evidence table?", options:[
      {t:"Nothing, because the study would confuse your readers", why:"If you leave the study out, you hide something that a listener may already know."},
      {t:"Only the studies that support longer hours, with their best figures", why:"With only these studies, the table would show what you want to be true, not what the evidence says."},
      {t:"The study, with its result and its limits", ok:true, why:"The study belongs in the table, even if it doesn’t support you. It may lead you to a better claim, such as “open until eight”."},
      {t:"A note that the authors probably don’t like workshops", why:"You’d only be guessing at the authors’ motives, and guesses have no place in the table."}]},
    {id:"t7u9-cp09", lesson:"t7u9-l4", level:3, q:"A shop owner wants to end self-checkout. The best objection is: “Lines will be longer.” Which answer follows all three steps?", options:[
      {t:"“Lines won’t be longer. People only imagine that, and they will get used to it.”", why:"The owner denies the objection and doesn’t admit that any part of it is true."},
      {t:"“It’s true, lines may grow at noon. So two more people will work then. It costs more, and I accept that.”", ok:true, why:"The owner admits that the point is true, answers with a plan and names the cost that remains."},
      {t:"“It’s true, lines may be longer. That is a very interesting point, and I thank you for it.”", why:"The owner admits that the point is true, but gives no answer and names no cost."},
      {t:"“Lines are not important. What matters is that people talk to each other in a shop.”", why:"The owner names a value, but pushes the objection away."}]},
    {id:"t7u9-cp10", lesson:"t7u9-l5", level:3, q:"An essay presents the other side in fair words and at length. Then it says, “But facts are facts, so my plan is the only possible one.” Which two lines of the rubric does the ending fail?", options:[
      {t:"Question and Space", why:"The ending doesn’t mention the question, and the other side had enough room."},
      {t:"Evidence and Respect", why:"The ending doesn’t tell us anything about the sources, and it doesn’t insult anybody."},
      {t:"Other side and Question", why:"The essay described the other side fairly."},
      {t:"Link and Mind-changer", ok:true, why:"“Facts are facts” hides the value behind the claim. If the plan is “the only possible one”, nothing could change the writer’s mind."}]},
    {id:"t7u9-cp11", lesson:"t7u9-l2", level:3, q:"Suppose that a study draws lots among 300 volunteers in one company. The new chat tool saves them time. A hospital wants to use it because of this study. What is the best comment?", options:[
      {t:"The result is likely true for that company, but the hospital should run its own trial", ok:true, why:"Drawing lots shows the cause well for the people who took part, but work in a hospital is different."},
      {t:"The study is useless, because volunteers always give false answers in every kind of study", why:"Volunteers can differ from other people, but we can still learn something from the study."},
      {t:"The hospital can be sure, because drawing lots makes a result true for everybody", why:"Drawing lots makes the groups alike. It doesn’t make the result true for every workplace."},
      {t:"The hospital should wait until all companies in the country have tried the tool", why:"The hospital would wait forever. A small trial would answer the question sooner."}]},
    {id:"t7u9-cp12", lesson:"t7u9-l4", level:3, q:"You planned to argue for a ban on ads in a children’s app. While you wrote the other side’s case, you learned that the app would then cost money, and poorer families would lose it. What now?", options:[
      {t:"Leave this out, because it would make your essay weaker", why:"A reader may already know about this cost, and would trust you less for leaving it out."},
      {t:"Give up the topic, because you are no longer sure", why:"You’re less sure now, so this is a good time to write a better claim."},
      {t:"Keep the claim, and say that the families will find another app", why:"You’d push the cost away without any evidence that there is another app."},
      {t:"Change the claim, for example: no ads that follow a child from app to app", ok:true, why:"The other side’s case showed you a real cost, and the new claim answers it."}]}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"t7u9-l1", title:"Choose a question people disagree on", minutes:55,
   hook:{q:"In 2012, many students in New York City weren’t allowed to bring a phone into school. Where did some of them leave it?", options:["At home, with a parent","In a truck outside that stored phones for a dollar a day","In the principal’s office","In a locker at the subway station"], answer:1,
     reveal:"**In a truck outside.** Small businesses parked near schools and charged about a dollar a day for each phone. The city’s rule has changed twice since then. Each time, sensible people argued on both sides, and they still do. In this lesson you choose a question like that, and write it so that both sides would accept it."},
   goals:[
     "Tell a topic from a question that people can discuss",
     "Separate disagreement about facts from disagreement about values",
     "Use four tests to choose a good question",
     "Write a question card, the first part of your project"
   ],
   learn:[
    {h:"One city, three answers", body:[
      {lead:"In 2006, New York City’s schools took a hard line on phones: students couldn’t bring them in. Some parents went to court, and in 2007 a judge decided against them."},
      "The parents said that children needed a way to call on the trip to and from school. The schools said that a rule about *using* phones would cost teachers too much time. Many students brought a phone anyway. By 2012, trucks near some schools were storing phones for about a dollar a day. For a student with little money, that became a lot of money.",
      "In January 2015, the city announced the end of the ban. Each school could now write its own rule. Then, in September 2025, a law for the whole state of New York went the other way. Phones have to stay away “from bell to bell”, which means the whole school day.",
      "The rule was strict, then loose, then strict again. Were the people in charge foolish in one of those years? Probably not. Each rule solved a real problem and caused another one. That is a sign of a good question for this project."
    ]},
    {h:"Two reasons to disagree", body:[
      "When informed people still disagree, there are usually two reasons, and often both.",
      {table:[["They disagree about…","For example","What helps"],["**Facts**","Do students learn more when phones are away?","Better evidence"],["**Values**","What matters more: fewer distractions, or more trust and freedom?","Clear reasons, and listening"]]},
      "A [[positive-statement|statement of fact]] can be tested. A [[normative-statement|statement about what should happen]] can’t be settled by a test alone. A **[[tas-contested-question|contested question]]** usually needs both: evidence about what happens, and a view about what matters.",
      "Not every question is contested. “Is the Earth warming?” has an answer that the evidence settles. Presenting it as a debate between two equal sides would mislead people. “Who should pay for the change?” is contested."
    ]},
    {h:"Four tests for your question", body:[
      "“Technology and children” is a topic. You could write about it for ten years. A project needs one question. Ask these four things about it.",
      {fig:'<svg viewBox="0 0 340 398"><defs><marker id="t7u9a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-lup" x="12" y="8" width="200" height="50" rx="8" stroke-width="2"/><text x="112" y="30" text-anchor="middle">1 Do informed</text><text x="112" y="47" text-anchor="middle">people disagree?</text><rect class="d-lup" x="12" y="82" width="200" height="50" rx="8" stroke-width="2"/><text x="112" y="104" text-anchor="middle">2 Would both sides</text><text x="112" y="121" text-anchor="middle">accept the wording?</text><rect class="d-lup" x="12" y="156" width="200" height="50" rx="8" stroke-width="2"/><text x="112" y="178" text-anchor="middle">3 Can evidence help</text><text x="112" y="195" text-anchor="middle">with part of it?</text><rect class="d-lup" x="12" y="230" width="200" height="50" rx="8" stroke-width="2"/><text x="112" y="252" text-anchor="middle">4 Is it small: who,</text><text x="112" y="269" text-anchor="middle">where and what?</text><rect class="d-sage" x="12" y="304" width="200" height="50" rx="8" stroke-width="2"/><text x="112" y="326" text-anchor="middle">Four times yes:</text><text x="112" y="343" text-anchor="middle">write the card</text><path class="d-ink" d="M112 58 V80" stroke-width="2" marker-end="url(#t7u9a1)"/><path class="d-ink" d="M112 132 V154" stroke-width="2" marker-end="url(#t7u9a1)"/><path class="d-ink" d="M112 206 V228" stroke-width="2" marker-end="url(#t7u9a1)"/><path class="d-ink" d="M112 280 V302" stroke-width="2" marker-end="url(#t7u9a1)"/><path class="d-ink" d="M212 33 H234" stroke-width="2" marker-end="url(#t7u9a1)"/><path class="d-ink" d="M212 107 H234" stroke-width="2" marker-end="url(#t7u9a1)"/><path class="d-ink" d="M212 181 H234" stroke-width="2" marker-end="url(#t7u9a1)"/><path class="d-ink" d="M212 255 H234" stroke-width="2" marker-end="url(#t7u9a1)"/><rect class="d-rose" x="236" y="8" width="96" height="272" rx="8" stroke-width="2"/><text x="284" y="128" text-anchor="middle">Any no:</text><text x="284" y="146" text-anchor="middle">change</text><text x="284" y="164" text-anchor="middle">the words,</text><text x="284" y="182" text-anchor="middle">and test</text><text x="284" y="200" text-anchor="middle">again</text><text class="s" x="170" y="382" text-anchor="middle">A “no” usually needs new words, not a new topic.</text></svg>', alt:"Four tests in a column. Do informed people disagree? Would both sides accept the wording? Can evidence help with part of it? Is it small: who, where and what? Four yes answers lead to writing the question card. Any no answer leads to changing the words and testing again.", cap:"The second test is the one people forget."},
      "Test 2 is about hidden opinions. “Should schools finally protect children from phones?” already takes a side. So does “Should schools take away students’ property?” A fair question uses words that a supporter and an opponent would both use."
    ]},
    {h:"Model project 1: from topic to question", body:[
      "This model project grows through the whole unit. Its topic is **phones in schools**. Watch the question get smaller.",
      {table:[["Try","Question","Problem"],["1","Are phones bad for children?","Too big. Which children? Bad for what?"],["2","Why should schools ban phones?","It assumes the answer"],["3","Do phones distract students in class?","Useful, but only about facts"],["4","**Should schools for ages 11 to 15 keep students’ phones away for the whole day, including breaks?**","Passes all four tests"]]},
      "Is the last one a real choice? Yes. New York’s state law covers the whole school day. South Korea’s national law, in force since March 2026, covers class time. In March 2026, UNESCO counted 114 education systems with national limits on phones in schools, more than half of all systems. Those limits differ a lot, so “ban or no ban” is a poor description of the debate."
    ]},
    {h:"Your turn 1: repair four questions", body:[
      {h:"Your turn 1"},
      "Each question fails at least one test. Say which one, and write a better question.",
      {ol:["Is social media good or bad?","Should greedy companies be allowed to spy on their workers?","How many people in the world use the internet?","Should our city use technology better?"]},
      "Our answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Question","Fails","One better version"],["1. Good or bad?","Test 4: too big","Should social media apps switch off endless scrolling for users under 16?"],["2. Greedy companies","Test 2: the words decide","Should employers be allowed to record what is on the screen of people who work from home?"],["3. How many people?","Test 1: look it up","Should governments pay for home internet for families who can’t afford it?"],["4. Use it better?","Test 1: nobody is against “better”","Should our city use cameras that recognize faces at train stations?"]]},
      "Your versions may be quite different. Check only this: could a supporter **and** an opponent read your question aloud without changing a word?"
    ]},
    {h:"The question card", body:[
      "Write your question on a card with six lines. It keeps you honest later, when you have read a lot and the question starts to change.",
      {ex:"**Question:** Should schools for ages 11 to 15 keep students’ phones away for the whole day, including breaks?\n**Who decides, and who is affected:** school leaders or governments; students, teachers, parents\n**What both sides already agree on:** no scrolling during lessons; students with a medical need keep their device\n**Facts we need:** learning, well-being, bullying, the cost of enforcing a rule\n**Values in it:** attention, safety, freedom, trust, equal treatment\n**My first opinion, before reading:** probably yes, about 60% sure", label:"Model project 1: the question card"},
      "Look at the third line. Finding what both sides share makes the real disagreement smaller and clearer. Here, the dispute is mostly about breaks and about who decides.",
      "The last line is private. You will need it in Lesson 4, to see whether the evidence moved you."
    ]},
    {h:"Your turn 2: public services and the internet", body:[
      {h:"Your turn 2"},
      "This is **model project 2**, and you will help to build it. Read the facts, and then write a question and a card.",
      {list:["On December 30, 2025, PostNord, Denmark’s national postal company, delivered its last letter there, after 401 years of public mail. Most people in Denmark now get letters from public offices in a digital mailbox.","In April 2025, the High Court in Kenya decided that parents can’t be forced to pay school fees through eCitizen, the government’s online platform.","About 6.3 billion people used the internet in 2026, according to the ITU, a UN agency. About 2 billion didn’t."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"**Question:** Should every essential public service keep a way to use it without the internet?\n**Who decides, and who is affected:** governments; people who are offline, everyone who pays taxes, office workers\n**What both sides already agree on:** good online services help most people; nobody should lose a right because of a form\n**Facts we need:** who is offline and why, what each way costs, what happens when a counter closes\n**Values in it:** equal access, careful use of public money, freedom to choose\n**My first opinion, before reading:** not sure", label:"Model project 2: the question card"},
      "“Not sure” is a fine first opinion. “Essential” is a word to watch, though. Which services does it include? A tax form, or also a library card? If a word can mean two things, write down which one you mean."
    ]},
    {h:"Now choose your own", body:[
      "Take a question from your work, your town or this track. Here are some starting points, already small enough.",
      {table:[["Unit","A question"],["2. The internet","Should large websites help to pay for the networks that carry their traffic?"],["3. Platforms","Should news companies be paid when platforms show links to their articles?"],["4. Work","Should delivery workers be able to see the rules that decide their pay?"],["5. Privacy","Should police use face recognition at large public events?"],["6. Fair AI","Should companies need permission before they train AI on published books?"],["7. World politics","Should governments use only software made in their own region?"],["8. Access","Should makers have to supply spare parts for ten years?"]]},
      "You may also use one of the two model questions. Then you can borrow our evidence, but you write your own case."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**In polls:** the same people can answer differently when a question uses “protect” and when it uses “forbid”. Read the question before the result.","**In meetings:** “Let’s discuss AI” goes nowhere. “Should we let the tool answer customers without a check?” can be decided.","**At home:** “Is the phone a problem?” starts a quarrel. “Where do phones sleep at night?” starts a talk."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing a question because you know the answer","Choose one where you could learn something"],["Making a debate out of a settled fact","Ask what we should do about the fact"],["Using a word that decides, such as “protect” or “spy”","Use a word that both sides would use"]]}
    ]},
    {h:"Key terms", body:[{terms:["tas-contested-question","tas-question-card","positive-statement","normative-statement"]}]}
   ],
   try:[
    {id:"t7u9-l1-x1", after:1, type:"sort", q:"Is each disagreement mostly about facts or mostly about values?", buckets:["Mostly facts","Mostly values"], items:[
      {t:"Do people drive more slowly on streets with speed cameras?", b:0, why:"You can measure how fast people drive before and after the cameras, or on similar streets."},
      {t:"Is it worse to stop a careful driver by mistake, or to miss a dangerous one?", b:1, why:"Both mistakes do harm. Which one you find worse depends on what you care about."},
      {t:"Does captioning help people remember a video?", b:0, why:"You can test in an experiment how much people remember."},
      {t:"Should a town spend its last money on faster internet or on the bus?", b:1, why:"Figures help, but the town still has to choose what matters most to it."},
      {t:"How much electricity does a data center use in a year?", b:0, why:"Someone can measure the electricity, even if the company doesn’t publish the number."},
      {t:"Is it more important that a service is quick or that it is personal?", b:1, why:"You can’t measure which of the two is more important for everyone."}]},
    {id:"t7u9-l1-x2", after:2, type:"mcq", q:"A good debate question has to pass some tests. A student wants to ask: “Should schools stop wasting money on tablets?” Which test does this fail most clearly?", options:[
      {t:"Do informed people disagree about it?", why:"The question passes this test. Teachers, parents and researchers disagree about tablets in schools."},
      {t:"Can evidence help with part of it?", why:"The question passes this test, because studies and budgets would tell us something."},
      {t:"Would both sides accept the wording?", ok:true, why:"The word “wasting” has already decided the question. Someone who supports tablets would never use it."},
      {t:"Is it about technology and society?", why:"The question is about technology and society, but that alone doesn’t make it a good or a bad debate question."}]},
    {id:"t7u9-l1-x3", after:3, type:"order", q:"Put these versions of a question in order, from the biggest topic to the question that is ready to use.", items:[
      {t:"Robots", why:"“Robots” is only a topic. It doesn’t ask anything."},
      {t:"Are robots good for society?", why:"Now there’s a question, but it covers everything at once."},
      {t:"Should robots be used in the care of older people?", why:"Now the question has a setting, but “used” could mean cleaning floors or holding hands."},
      {t:"Should care homes use robots at night to check whether residents are safe?", why:"The question says who, where, when and for what, so people could decide about it."}]},
    {id:"t7u9-l1-x4", after:1, type:"mcq", q:"Someone plans a project called “Do vaccines cause the diseases they prevent? Two sides.” What is the best advice?", options:[
      {t:"Go ahead, because every question has two sides that deserve the same space", why:"With equal space, a settled question would look open, and readers would be misled."},
      {t:"Choose a question that the evidence hasn’t settled, such as whether a job may require a vaccine", ok:true, why:"Whether a job may require something depends on values too, and informed people disagree about it."},
      {t:"Go ahead, but give the second side a little less space", why:"Even with less space, the project would still present a settled question as a debate."},
      {t:"Avoid health questions, because they are too sensitive for a project", why:"Sensitive questions can be good ones. This one doesn’t work because the facts are settled."}]},
    {id:"t7u9-l1-x5", after:6, type:"spot", q:"Someone wrote this question card. Tap the parts that need work.", ask:"needs work", parts:[
      "**Question:** ",{t:"Should our town’s library lend tablets to visitors?", flag:false, why:"This part is fine. The question is small, and both sides could read it aloud."},
      " **Who is affected:** ",{t:"everybody", flag:true, why:"“Everybody” hides the people who matter most here, such as the staff and visitors without a computer."},
      " **Both sides agree:** ",{t:"people without a computer need some way to get online", flag:false, why:"This part is fine. Both sides can start from this point."},
      " **Facts we need:** ",{t:"proof that tablets are a good idea", flag:true, why:"If you look for proof, you’ll find only one answer. Better: “How often are tablets borrowed, lost or broken elsewhere?”"},
      " **Values:** ",{t:"equal access, careful spending", flag:false, why:"This part is fine, because each side can find its own view in these words."},"."]},
    {id:"t7u9-l1-x6", after:3, type:"match", q:"Match each question with the rule that would answer it “yes”.", pairs:[
      ["Should phones be away for the whole school day?","A “bell to bell” rule, as in New York State","A “bell to bell” rule covers lessons, breaks and lunch."],
      ["Should phones be away during lessons?","A class-time rule, as in South Korea’s law","A class-time rule covers only the lessons. Schools can decide about the rest of the day."],
      ["Should each school decide for itself?","A local rule, as in New York City after 2015","The city lifted its ban, and schools wrote their own rules."]]},
    {id:"t7u9-l1-x7", after:4, type:"explain", q:"A friend says, “If there’s no right answer, why argue about it at all?” What would you say?", size:"3–4 sentences", model:"We still have to decide. A school needs some rule about phones on Monday, even if people disagree. Good arguments can remove wrong facts, show what each choice costs, and make the rule fairer. Two people may still disagree at the end, but they will understand why.", points:["Says that a decision is needed anyway","Mentions what a good argument improves, such as facts or fairness","Accepts that people may still disagree at the end"]}
   ],
   apply:{intro:"Choose the question for your own project, and write its card. You will use it in every lesson of this unit.",
    tasks:[
     {t:"Write your question card", how:[
       "List three technology questions that people around you disagree on. The table in this lesson can help.",
       "Test each one with the four tests. Change the words until the best one passes.",
       "Read it aloud. Would a supporter and an opponent both accept it?",
       "Write the card with its six lines, including your first opinion and how sure you are."],
      write:"Question… Who decides, and who is affected… What both sides already agree on… Facts we need… Values in it… My first opinion, and how sure I am (%)…"}],
    proof:"A card with six lines, for a question that passes the four tests."},
   read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.5 “Constructing a Persuasive Speech”", note:"See the parts on propositions of fact, value and policy. Your question will usually be about policy."}],
   sources:[
    {t:"Education Week (July 2006), N.Y.C. schools take hard line on cellphones", url:"https://edweek.org/education/n-y-c-schools-take-hard-line-on-cellphones/2006/07"},
    {t:"Price v. New York City Board of Education, Supreme Court, New York County, May 7, 2007", url:"https://www.nycourts.gov/REPORTER/3dseries/2007/2007_27214.htm"},
    {t:"Education Week (October 2012), N.Y.C. teens pay valets to store cellphones during school hours", url:"https://www.edweek.org/technology/n-y-c-teens-pay-valets-to-store-cellphones-during-school-hours/2012/10"},
    {t:"City of New York (January 2015), Mayor de Blasio and Chancellor Fariña lift school cell phone ban", url:"https://www.nyc.gov/office-of-the-mayor/news/013-15/mayor-de-blasio-chancellor-fari-a-lift-school-cell-phone-ban"},
    {t:"New York State, Phone-Free Schools Law (2025)", url:"https://www.governor.ny.gov/ensuring-distraction-free-learning-schools/new-york-state-phone-free-schools-law"},
    {t:"UNESCO, Global Education Monitoring Report: How many countries have phone bans in school?", url:"https://www.unesco.org/gem-report/en/articles/how-many-countries-have-phone-bans-school"},
    {t:"Asia News Network (August 2025), South Korea to ban phones in class in elementary, middle and high schools from March 2026", url:"https://asianews.network/south-korea-to-ban-phones-in-class-in-elementary-middle-and-high-schools-from-march-2026/"},
    {t:"Malay Mail (December 30, 2025), Denmark’s postal operator delivers its last letter", url:"https://www.malaymail.com/news/life/2025/12/30/snail-mail-signs-off-after-401-years-denmarks-postal-operator-delivers-its-last-letter/203775"},
    {t:"High Court of Kenya, Petition E059 of 2024, judgment of April 1, 2025 (Kenya Law)", url:"https://new.kenyalaw.org/akn/ke/judgment/kehc/2025/4405/eng@2025-04-01"},
    {t:"International Telecommunication Union, Facts and Figures 2026", url:"https://www.itu.int/itu-d/reports/statistics/facts-figures-2026/"}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"t7u9-l2", title:"Find and judge the evidence", minutes:60,
   hook:{q:"In 2026, two large American studies looked at schools where students lock their phones in a pouch all day. In May, one reported almost no average effect on test scores. What did the other report in November?", options:["The same: almost no effect","A small gain, about one to two weeks of learning a year","A very large gain, about a full school year","A large loss in every subject"], answer:1,
     reveal:"**A small gain, about one to two weeks of learning a year.** Both teams were serious, and both looked at the same kind of pouch. A person who has read only one of them will feel very sure. In this lesson you learn what to do when good studies don’t agree, and you build a table that keeps you fair."},
   goals:[
     "Search for evidence on more than one side from the start",
     "Ask five questions about any study",
     "Explain why careful studies can disagree",
     "Build an evidence table that shows limits as well as results"
   ],
   learn:[
    {h:"May and November", body:[
      {lead:"In May 2026, a team of six economists and psychologists published a study of schools across the United States that use lockable phone pouches. Phone use fell a lot. Average test scores hardly moved."},
      "There was more. In the first year, schools reported more discipline problems, and students felt worse. Later, students felt better than before, and the discipline problems faded. In high schools, scores rose a little. In middle schools, they fell a little.",
      "In November 2026, a group led by Tom Kane at Harvard University published another study. It had test results from 3.3 million students at about 4,600 schools. Here, schools with pouches gained about one to two weeks of learning a year. The gain was about the same at every school level.",
      "Which study is right? That is the wrong first question. A better one is: **what did each study look at, and what can it not tell us?**"
    ]},
    {h:"Search for both sides at once", body:[
      "Most people search for support. They type “phones harm students” and find pages that say so. Three habits help.",
      {ol:["**Use neutral words.** Search “school phone policy test scores study”, not “why phone bans work”.","**Search again for the other side.** Add words such as “no effect”, “criticism” or “limits”.","**Go to the source.** A news report is a good start. Then find the study, the law or the court decision itself, and see what others say about it ({{lateral-reading}})."]},
      "If you can, begin with a review: a paper that collects many studies on one question. Research Skills shows how to find and read them ({{systematic-reviews}})."
    ]},
    {h:"Five questions for any study", body:[
      {table:[["Ask","Because"],["**Who** was studied?","Adults at a college in India are not 12-year-olds in Norway"],["**Compared with what?**","“Better” needs something to be better than"],["**What** was measured?","Grades, test scores and “teachers say” are three different things"],["**How big** is the effect?","A real effect can be too small to matter much ({{reading-results}})"],["**Who** paid, and who checked it?","It doesn’t decide who is right, but readers should know"]]},
      "The second question does the most work. This picture shows four ways to compare. All of them were used in studies of phones."
    ]},
    {h:"Four ways to compare", body:[
      {fig:'<svg viewBox="0 0 340 386"><rect class="d-rose" x="10" y="8" width="320" height="82" rx="8" stroke-width="2"/><text x="22" y="29">1 Ask people what changed</text><text class="s" x="22" y="48">Dutch schools report better focus</text><text class="s" x="22" y="64">Shows: what people notice</text><text class="s" x="22" y="80">Weak point: they may see what they hope</text><rect class="d-gold" x="10" y="102" width="320" height="82" rx="8" stroke-width="2"/><text x="22" y="123">2 Compare schools at one time</text><text class="s" x="22" y="142">England: strict and less strict rules</text><text class="s" x="22" y="158">Shows: a difference, or none</text><text class="s" x="22" y="174">Weak point: the schools may differ anyway</text><rect class="d-lup" x="10" y="196" width="320" height="82" rx="8" stroke-width="2"/><text x="22" y="217">3 Follow the change over time</text><text class="s" x="22" y="236">Norway, Sweden, Florida, US pouches</text><text class="s" x="22" y="252">Shows: before and after, with a comparison</text><text class="s" x="22" y="268">Weak point: something else may change too</text><rect class="d-sage" x="10" y="290" width="320" height="82" rx="8" stroke-width="2"/><text x="22" y="311">4 Draw lots</text><text class="s" x="22" y="330">India: phones collected in some classes</text><text class="s" x="22" y="346">Shows: cause, most clearly</text><text class="s" x="22" y="362">Weak point: true for that place and age</text></svg>', alt:"Four ways to compare. One: ask people what changed, as in a Dutch study; people may see what they hope to see. Two: compare schools at one time, as in England; the schools may differ in other ways. Three: follow the change over time, as in Norway, Sweden, Florida and the US pouch studies; something else may change too. Four: draw lots, as in India; this shows cause most clearly, but only for that place and age.", cap:"As you go down the picture, it gets easier to say what caused what. Every method still has a weak point."},
      "In method 4, chance decides who gets the new rule. The two groups are then alike in everything else, so a difference probably comes from the rule. Methods 1 and 2 can’t show this ({{correlation-causation}}).",
      "Method 1 is still useful. In Brazil, where a national law has limited phones in schools since 2025, about 80% of students in a 2025 survey said that they paid more attention in class. In the same survey, about half of the teachers saw more anxiety among students. That tells you how people see the change. It doesn’t tell you how much more anyone learned."
    ]},
    {h:"Model project 1: the evidence table", body:[
      "An **[[tas-evidence-table|evidence table]]** has one row for each source. The most important column is the last one.",
      {table:[["Study","What it found","What it can’t show"],["**Norway**, 2024, middle schools","After bans: less bullying. Girls got better grades and needed less health care for psychological problems","Schools chose their own rules, so they may differ in other ways. A discussion paper by one author"],["**Florida**, 2025, one large district. Phones in backpacks all day","Second year: scores up by about 1 percentile point. First month: suspensions up 25%, and near normal again a year later","One district, in one state"],["**US pouches**, May 2026","Average scores: almost no change. Middle schools: slightly down. Well-being: worse, then better","Pouches only, not other rules"],["**US pouches**, Nov. 2026, 3.3 million students","About 1–2 weeks of learning a year, at every level","Results on state laws are only “suggestive”, the authors say"],["**England**, 2025, ages 12–15, 30 schools","Strict rules: less phone use at school. No difference in well-being or in total use","One moment in time, so no cause"],["**Sweden**, 2020","No effect on students’ results. It repeated an English study that had found a gain for weaker students","Swedish schools only, before 2020"],["**India**, 2025, 10 colleges, almost 17,000 students","Phones collected in class: slightly better grades, most of all for weaker students","Adults, and lessons only. Nothing about breaks"]]},
      "Read down the middle column. Neither side can say “studies prove it”. Some rows help the case for a strict rule, some help the case against it, and some help both."
    ]},
    {h:"Why good studies disagree", body:[
      "When two results differ, look for an ordinary reason before you suspect that something is wrong.",
      {list:["**Different people:** ages, countries, richer and poorer schools.","**Different rules:** in the bag, in a pouch, or only during lessons.","**Different times:** the first year of a rule may be harder than the third.","**Different measures:** a test in May doesn’t measure friendship at lunch.","**Small effects:** a small change is hard to see. One study catches it, and another doesn’t."]},
      "The November study’s own authors said that schools shouldn’t expect a large quick gain. Their one to two weeks a year equals about two minutes in every hour of class.",
      {key:"“The studies disagree” is not the end of the work. Say where they disagree, and what that means for your question."}
    ]},
    {h:"Your turn 1: check a headline", body:[
      {h:"Your turn 1"},
      "Imagine this headline: **“Science proves it: phone bans cure teenage unhappiness.”** The article below it names only the study from Norway. Use the evidence table. What is wrong with the headline? Find three problems. Then write a headline that is true.",
      "Our answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**“Proves”:** one study can support an idea. Others, such as the one from England, found no difference in well-being.","**“Cure”:** the study found that girls needed *less* health care. That is not the same as ending a problem.","**“Teenage”:** this result was about girls in middle schools in one country."]},
      {ex:"After phone bans in Norway’s middle schools, girls needed less care for psychological problems, one study finds", label:"Model headline"},
      "The true headline is longer and less exciting. It is also still interesting."
    ]},
    {h:"Your turn 2: evidence for model project 2", body:[
      {h:"Your turn 2"},
      "The question is: **should every essential public service keep a way to use it without the internet?** Here are four sources. For each one, write what it shows and what it can’t show.",
      {ol:["**ITU, 2026:** about 2 billion people are still offline.","**Belgium’s Constitutional Court, September 25, 2025:** public services in Brussels may go online, but people must also be able to use them in person, by phone and by mail, or in another offline way that is just as good.","**A UK government report, 2012:** on average, a phone call cost almost 20 times as much as an online service, and a visit to a counter about 50 times as much.","**High Court of Kenya, April 1, 2025:** the order to pay school fees through eCitizen was against the constitution. In November 2025, the Court of Appeal kept the payment rule on hold."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {table:[["Source","Shows","Can’t show"],["ITU","Being offline is common in the world","Who is offline in *your* country, and why"],["Belgian court","In one region, the law has to leave room for people who are offline","That other countries’ laws say the same, or that it is the best use of money"],["UK report","Each online visit is much cheaper","The cost for people who can’t go online. Its savings leave out the price of building the new services. It is also old, and written by the government that wanted the change"],["Kenyan courts","A government can’t always force people onto one platform","That paper is needed for every service. The government still defends its plan"]]},
      "A court decision is strong evidence about **the law**. It isn’t evidence about what works best. A cost report is the opposite. You need both kinds, and you should know which is which."
    ]},
    {h:"What evidence can’t decide", body:[
      "Suppose a perfect study shows that a phone-free day adds one week of learning a year. Is that worth it? One parent says, “Of course. It costs almost nothing.” Another says, “Not if my child can’t call me.” They agree about the fact, and they weigh it differently.",
      "Mark such places in your notes with a **V** for value. They are not a failure of your research. They are where your argument begins."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**In the news:** “A study shows…” Ask which of the four ways of comparing was used.","**In ads:** “9 out of 10 users feel better.” Compared with what?","**At work:** before a team copies another company’s rule, it can ask who was studied, and for how long."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Stopping at the first study you like","Look for one that disagrees, and add its row"],["Counting: “five studies against two”","Compare how they were done, and on whom"],["Hiding a limit, because it weakens your case","Write it down. Someone will ask about it"],["Using an AI summary as a source","Open the study or the official page that it names"]]}
    ]},
    {h:"Key terms", body:[{terms:["tas-evidence-table","replication","natural-experiment","effect-size"]}]}
   ],
   try:[
    {id:"t7u9-l2-x1", after:2, type:"match", q:"Imagine that you read these sentences in four reports. Match each one with the question it should make you ask.", pairs:[
      ["“Learning improved strongly.”","What was measured?","The report doesn’t say what improved. It could be test scores, grades or only an impression."],
      ["“The students were volunteers at one private college.”","Who was studied?","Volunteers at one college may differ from the people in your question."],
      ["“The result was statistically significant.”","How big is the effect?","If a study is large, even a tiny effect can be significant."],
      ["“After the change, complaints fell.”","Compared with what?","Perhaps complaints fell everywhere that year, so you need something to compare them with."]]},
    {id:"t7u9-l2-x2", after:3, type:"sort", q:"Imagine these six studies. Which way of comparing does each one use?", buckets:["Ask people","Compare at one time","Follow a change","Draw lots"], items:[
      {t:"A coin decides which 20 of 40 libraries get a new booking app.", b:3, why:"The coin chooses by chance, so the two groups are alike before the app arrives."},
      {t:"Bus drivers answer a survey: “Is the new screen helpful?”", b:0, why:"The survey shows what drivers think about the screen, not what the screen does."},
      {t:"Accidents are counted for three years before and after a new law, here and in a neighboring region.", b:2, why:"The researchers follow the accidents over several years, and they compare two regions."},
      {t:"On one day, researchers compare towns with cameras and towns without them.", b:1, why:"The researchers look at only one day. The towns may also differ in many other ways."},
      {t:"Parents rate their children’s sleep after a school changes its rule.", b:0, why:"The parents give their own ratings, so the result depends on what they notice and hope for."},
      {t:"Names are drawn from a box to decide who gets a free tablet first.", b:3, why:"Every name has the same chance, so later differences probably come from the tablet."}]},
    {id:"t7u9-l2-x3", after:4, type:"mcq", q:"Look at the evidence table. Which sentence is the fairest summary for ages 11 to 15?", options:[
      {t:"Strict rules clearly raise test scores for this age group in every country that has tried them", why:"The Swedish study found no effect, and one US study found a small loss in middle schools."},
      {t:"The effects on learning are small, and the studies disagree about them", ok:true, why:"The changes in the table go from slightly down to slightly up, and this sentence says so plainly."},
      {t:"Strict rules have no effect on anything, so the topic isn’t worth more research", why:"Phone use at school fell, and some studies found changes in scores, bullying or well-being."},
      {t:"The newest study is always the best one, so only the November result counts", why:"A new study isn’t always better. This is one more careful study to compare with the others."}]},
    {id:"t7u9-l2-x4", after:4, type:"mcq", q:"A study visited 30 schools in England once each. Schools with strict phone rules and schools with loose ones had similar well-being scores. Why can’t we say, “Strict rules don’t change well-being”?", options:[
      {t:"The study had too many schools to give a clear answer", why:"More schools usually make an answer clearer, and this study had 30."},
      {t:"Well-being can’t be measured by researchers at all", why:"Researchers can measure well-being with tested questionnaires, though never perfectly."},
      {t:"It looked at one moment, so other differences may hide an effect", ok:true, why:"Perhaps schools with more problems choose stricter rules. We can’t find that out from one moment."},
      {t:"The researchers wanted phones to be allowed in schools", why:"Nothing here says what the researchers wanted. A guess about motives isn’t a reason."}]},
    {id:"t7u9-l2-x5", after:4, type:"number", q:"In a study in England, 20 of the 30 schools had strict phone rules. What percentage is that? Round to the nearest whole number.", answer:67, tol:0.7, unit:"%", why:"20 ÷ 30 × 100 = 66.7, so about **67%**. The two groups weren’t the same size, which is normal in a study that compares schools as they are.", wrongs:[{v:33, tol:0.7, why:"You found the share of schools with looser rules: 10 of 30."},{v:20, tol:0.1, why:"You gave the number of strict schools. Divide it by 30, and multiply by 100."},{v:1.5, tol:0.05, why:"You divided 30 by 20. You need to divide the part by the whole."}], hint2:"Divide the strict schools by all the schools, then multiply by 100."},
    {id:"t7u9-l2-x6", after:5, type:"spot", q:"Practice text: someone wrote these notes. Tap the parts that claim more than the evidence table shows.", ask:"claims too much", parts:[
      {t:"In Florida, suspensions rose at first and later fell back", flag:false, why:"The table says the same about the suspensions, so this part is fine."},
      ". ",{t:"This happens wherever phones are taken away", flag:true, why:"The study covers only one district, so “wherever” claims far too much."},
      ". ",{t:"In India, collecting phones in class raised grades a little", flag:false, why:"The sentence matches the result in the table, and it keeps the words “a little”."},
      ". ",{t:"So a ban at lunch would help 12-year-olds too", flag:true, why:"The Indian students were adults, and the rule was about lessons, not lunch."},
      ". ",{t:"Strict schools in England saw less phone use at school", flag:false, why:"The study did find this difference, so this part is fine."},
      ", ",{t:"and their students spent less time on phones overall", flag:true, why:"The study found no difference in the total time that students spent on their phones."},"."]},
    {id:"t7u9-l2-x7", after:9, type:"explain", q:"Someone tells you, “I found a study that proves my side.” Which two or three things would you ask, and why?", size:"3–5 sentences", model:"I would ask who was studied, because a result for adults may not be true for children. I would also ask what the study compared, since “better” means nothing without a comparison. Then I’d ask whether they had looked for a study with a different result. One study can support a view, but it rarely proves it.", points:["Asks about the people, the comparison, the measure or the size","Gives a reason for each question","Says that one study doesn’t prove a side, or asks about other results"]}
   ],
   apply:{intro:"Build the evidence table for your own question. Five good rows are better than fifteen weak ones.",
    tasks:[
     {t:"Fill five rows", how:[
       "Search with neutral words. Then search again for the other side.",
       "Choose five sources. At least two should make your first opinion **harder** to defend.",
       "For each one, write what it found and what it can’t show. Add the date and the link.",
       "Mark each place where people could agree on the fact and still disagree. Write V next to it.",
       "No time to search? Use one of the model tables, and add one new source of your own."],
      write:"Source 1 (who, year, link): found… can’t show…\nSource 2…\nSource 3…\nSource 4…\nSource 5…\nWhere values decide (V)…"}],
    proof:"A table with five rows, including two sources that challenge your first opinion, and a limit for each one."},
   read:[{book:"bhatt", where:"Chapter 10, “Experimental Research”", note:"More on drawing lots, comparison groups, and studies that can’t use them. Academic in tone."},{book:"owg", where:"Section 12.3 “Glance at Genre: Introducing Research as Evidence”", note:"How writers use research in an argument."}],
   sources:[
    {t:"Allcott, H., Baron, E. J., Dee, T., Duckworth, A. L., Gentzkow, M. and Jacob, B. (2026), The Effects of School Phone Bans: National Evidence from Lockable Pouches, NBER Working Paper 35132", url:"https://www.nber.org/papers/w35132"},
    {t:"Harvard University, Center for Education Policy Research (November 17, 2026), Phone-Free Schools and Achievement Growth: press release", url:"https://cepr.harvard.edu/cell-phone-press-release"},
    {t:"NBER Digest (December 2025), School Cell Phone Bans and Student Achievement: summary of Figlio, D. N. and Özek, U., Working Paper 34388", url:"https://www.nber.org/digest/202512/school-cell-phone-bans-and-student-achievement"},
    {t:"Goodyear, V. and others (2025), School phone policies and their association with mental wellbeing, phone use, and social media use (SMART Schools), The Lancet Regional Health – Europe", url:"https://research.birmingham.ac.uk/en/publications/school-phone-policies-and-their-association-with-mental-wellbeing/"},
    {t:"Abrahamsson, S. (2024), study of smartphone bans in Norwegian middle schools, Norwegian School of Economics, Discussion Paper 1/2024", url:"https://swopec.hhs.se/nhheco/abs/nhheco2024_001.htm"},
    {t:"Study finds smartphone bans in Dutch schools improved focus (July 2025 news report on a study for the Dutch government, Malay Mail)", url:"https://malaymail.com/news/life/2025/07/06/study-finds-smartphone-bans-in-dutch-schools-improved-focus/182897"},
    {t:"Agência Brasil (September 2025), Cell phone ban boosts attention in class for 80% of Brazilian students", url:"https://agenciabrasil.ebc.com.br/en/educacao/noticia/2025-09/cell-phone-ban-boosts-attention-class-80-brazilian-students"},
    {t:"Kessel, D., Hardardottir, H. L. and Tyrefors, B. (2020), The impact of banning mobile phones in Swedish secondary schools, Economics of Education Review 77", url:"https://ideas.repec.org/p/hhs/iuiwop/1288.html"},
    {t:"University of Copenhagen, Phone-free lessons boost marks, major experiment shows (on Sungu, Choudhury and Bjerre-Nielsen’s study in India)", url:"https://www.ku.dk/econ/en/about-the-department/news/phone-free-lessons-boost-marks-major-experiment-shows"},
    {t:"Constitutional Court of Belgium, judgment 126/2025 of September 25, 2025: the court’s summary (in French)", url:"https://fr.const-court.be/public/f/2025/2025-126f-info.pdf"},
    {t:"High Court of Kenya, Petition E059 of 2024, judgment of April 1, 2025 (Kenya Law)", url:"https://new.kenyalaw.org/akn/ke/judgment/kehc/2025/4405/eng@2025-04-01"},
    {t:"UK Cabinet Office (2012), Digital Efficiency Report", url:"https://www.gov.uk/government/publications/digital-efficiency-report/digital-efficiency-report"}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"t7u9-l3", title:"Present the strongest case for each side", minutes:60,
   hook:{q:"Two researchers had published opposite answers to one question: does more money keep making people happier? What did they do next?", options:["Each wrote a book against the other","They asked a court to decide","They worked on the question together, with a third researcher to help","They both left the field"], answer:2,
     reveal:"**They worked together, with a third researcher to help.** In 2023, Daniel Kahneman, Matthew Killingsworth and Barbara Mellers published the result: “Income and emotional well-being: A conflict resolved.” To do that, each had to understand the other’s case properly. In this lesson you do the same, before you defend your own view."},
   goals:[
     "Explain what makes a version of an argument strong and fair",
     "Turn a weak version of a view into one that its supporters would accept",
     "Write two cases with about equal space, evidence and care",
     "Show exactly where two sides agree and where they part"
   ],
   learn:[
    {h:"Two opponents, one study", body:[
      {lead:"In 2010, the psychologist Daniel Kahneman and a colleague reported that everyday happiness in the US stopped rising above an income of about $75,000 a year. In 2021, Matthew Killingsworth reported that it went on rising."},
      "They could have attacked each other’s work for years. They chose an *adversarial collaboration*: people who disagree work on the question together. Barbara Mellers joined them as a neutral third person.",
      "Together they looked at the data again. For most people, happiness did go on rising with income. For a smaller, unhappy group, it rose only up to about $100,000 a year. Each side had seen something real. The discussion didn’t end there: other researchers have criticized the way they drew their conclusions.",
      "You won’t run a new study for this project. But you can copy the first step: before you answer the other side, learn to say what it says."
    ]},
    {h:"What “strongest” means", body:[
      "The strongest, fairest version of a view you disagree with is called a [[steelman]]. Articulation explains the word and practices it in live debate ({{rebuttal-speaking}}). In writing, you have more time, so there is more to get right.",
      "A strong case has five parts:",
      {ol:["**A reason that supporters really give,** not one that is easy to beat","**The best evidence** for it, with its source","**The value** behind it, in words that they would choose","**The people** it wants to protect","**An honest limit,** because serious defenders know the weak points"]},
      "Then use the **[[tas-supporter-test|supporter test]]**. Imagine that a thoughtful supporter reads your paragraph. Would this person say, “Yes, that’s my argument”? Or, “Well, that’s not quite what we mean”?"
    ]},
    {h:"Weak version, strong version", body:[
      "A weak version usually has one of three faults: it guesses motives, it picks the silliest supporter, or it leaves out the evidence.",
      {table:[["Side","Weak version","Strong version"],["Phones away all day","“Old people hate phones and want control.”","“Breaks are when children learn to talk to each other. A clear rule for everyone is easier than fifty small fights a day.”"],["Phones away in lessons only","“Kids are addicted, and their parents give up.”","“Lessons need attention, and breaks are the students’ own time. They should practice using a phone sensibly while adults are near.”"]]},
      "Both strong versions talk about what is good for children. That is typical. People on two sides of a question often share a goal and differ about how to reach it."
    ]},
    {h:"Model project 1: the two cases", body:[
      "The question is: **should schools for ages 11 to 15 keep students’ phones away for the whole day, including breaks?** Here are the two cases, at about the same length.",
      {ex:"**The case for the whole day.** A phone in a pocket can distract all day, and breaks are where friendships grow. A rule for the whole day is simple: a teacher doesn’t have to judge each case. In Norway’s middle schools, bullying fell after bans, and girls needed less care for psychological problems. In a large Florida district where phones stayed in backpacks all day, test scores rose slightly in the second year. A large US study in November 2026 found a gain of one to two weeks of learning a year. The first months can be hard, and suspensions may rise, so schools should start gently. But the rule treats rich and poor students alike, and students with a medical need keep their device.", label:"Model: the case for the whole day"},
      {ex:"**The case for lessons only.** Attention matters most in lessons, so that is where a rule belongs. In a large trial at colleges in India, collecting phones only in class improved grades a little. In England, students at stricter schools were no happier, and used their phones just as much in total. The May 2026 US study found slightly **lower** scores in middle schools. In Florida, suspensions jumped at first, and Black boys were hit especially hard. Many students travel alone or care for a brother or sister, and their families want to reach them. Young people learn good habits by practice. Phones at lunch can cause trouble, so schools should set rules for breaks together with their students.", label:"Model: the case for lessons only"},
      "Count the parts. Each case has a reason, evidence, a value, the people it protects, and a limit. Neither one uses the words “ban-lovers” or “phone addicts”."
    ]},
    {h:"Where the two sides part", body:[
      "Put the two cases next to each other, and look for the point where they separate. It is often later than you expect.",
      {fig:'<svg viewBox="0 0 340 372"><defs><marker id="t7u9a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-sage" x="10" y="8" width="320" height="86" rx="10" stroke-width="2"/><text x="170" y="30" text-anchor="middle">Both sides agree</text><text class="s" x="170" y="50" text-anchor="middle">No scrolling in lessons</text><text class="s" x="170" y="67" text-anchor="middle">Medical devices stay with students</text><text class="s" x="170" y="84" text-anchor="middle">Friendship and learning both matter</text><path class="d-ink" d="M100 94 L84 122" stroke-width="2" marker-end="url(#t7u9a3)"/><path class="d-ink" d="M240 94 L256 122" stroke-width="2" marker-end="url(#t7u9a3)"/><rect class="d-lup" x="10" y="124" width="152" height="112" rx="10" stroke-width="2"/><text x="86" y="146" text-anchor="middle">Whole day</text><text class="s" x="86" y="168" text-anchor="middle">Breaks need</text><text class="s" x="86" y="184" text-anchor="middle">protection too</text><text class="s" x="86" y="206" text-anchor="middle">One clear rule</text><text class="s" x="86" y="222" text-anchor="middle">for everybody</text><rect class="d-gold" x="178" y="124" width="152" height="112" rx="10" stroke-width="2"/><text x="254" y="146" text-anchor="middle">Lessons only</text><text class="s" x="254" y="168" text-anchor="middle">Breaks are the</text><text class="s" x="254" y="184" text-anchor="middle">students’ own time</text><text class="s" x="254" y="206" text-anchor="middle">Learning by</text><text class="s" x="254" y="222" text-anchor="middle">practice</text><path class="d-ink" d="M86 236 V264" stroke-width="2" marker-end="url(#t7u9a3)"/><path class="d-ink" d="M254 236 V264" stroke-width="2" marker-end="url(#t7u9a3)"/><rect class="d-panel" x="10" y="266" width="320" height="98" rx="10" stroke-width="2"/><text x="170" y="288" text-anchor="middle">What could move them</text><text class="s" x="170" y="308" text-anchor="middle">A study that compares the two rules</text><text class="s" x="170" y="325" text-anchor="middle">directly, for ages 11 to 15,</text><text class="s" x="170" y="342" text-anchor="middle">over several years</text></svg>', alt:"Both sides agree on three things: no scrolling in lessons, medical devices stay with students, and friendship and learning both matter. Then they part. Whole day: breaks need protection too, and one clear rule for everybody. Lessons only: breaks are the students’ own time, and they learn by practice. What could move them is a study that compares the two rules directly for ages 11 to 15 over several years.", cap:"The dispute is about breaks. Most of the shouting is about something else."},
      "The box at the bottom matters. Few studies compare the two rules directly. The Harvard group looked at both kinds of state law in the US, and reported small gains for each. It called this evidence only “suggestive”. So an honest writer on either side has to say: we don’t know enough about breaks yet."
    ]},
    {h:"Your turn 1: repair a weak version", body:[
      {h:"Your turn 1"},
      "Practice text: someone wrote these two sentences about the question “Should police use face recognition at large public events?” Rewrite each one so that its supporters would accept it.",
      {ol:["“Supporters want to watch everybody all the time.”","“Opponents don’t care about victims of crime.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Supporters say that a crowd of 50,000 people is hard to protect. If a camera can find one person who is wanted for a violent crime, the police can act before anyone is hurt. They accept clear limits, such as deleting the faces of everyone else at once.\n2. Opponents say that people should be able to attend a concert or a protest without being checked by a machine. A wrong match can lead to an innocent person being stopped. They want the police to search for suspects in ways that don’t scan everybody.", label:"Model strong versions"},
      "The first pair described **bad people**. The second pair describes **reasons**. You can answer a reason. You can only insult a bad person."
    ]},
    {h:"Your turn 2: two cases for model project 2", body:[
      {h:"Your turn 2"},
      "The question is: **should every essential public service keep a way to use it without the internet?** Write two or three sentences for each side. You can use these facts: about 2 billion people are offline (ITU, 2026); a Belgian court said that public services in Brussels must keep offline ways to use them (2025); a UK report found that online services cost much less than counters or phone lines (2012); Denmark’s national postal company stopped delivering letters at the end of 2025.",
      "Give both sides the same space. Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"**Yes, always keep another way.** Some people can’t use the internet because of age, disability, money or a broken phone, and they have the same rights as everyone else. Belgium’s Constitutional Court protected offline access in Brussels in 2025. A counter costs money, but so does a person who loses a benefit because a form was only online.", label:"Model: one side"},
      {ex:"**No, not for every service.** A counter that few people use takes money from things that many people need. A UK report in 2012 found online services much cheaper than the phone or a counter. Governments should make online services easy, offer help from a person, and pay for training. A second system for everything keeps the old problems alive.", label:"Model: the other side"},
      "Did you notice that the second side also cares about people who struggle? It offers them help, in place of a second system. If your version of that side sounded cold, give it another try."
    ]},
    {h:"Equal space, and when it is wrong", body:[
      "Equal space is right when informed people disagree about what to do. It is wrong when one “side” is a claim that evidence has settled. Then say what is known, and use your space for the open question.",
      "Watch your verbs, too. “Supporters **explain**…” and “opponents **claim**…” is a small trick, because one word sounds true and the other sounds doubtful. Use *say* or *argue* for both."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**In court:** before judges decide, they read the best arguments of both parties. Many judgments repeat the losing side’s case first.","**At work:** “Let me check that I understand why you want to wait” often shortens a meeting.","**In interviews:** a good reporter puts the strongest criticism to each guest, not only to one."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Quoting the angriest person on the other side","Find its most careful defender"],["Giving your side numbers and the other side feelings","Give each side its best evidence and its value"],["“They only want money or control”","Answer what they say, not what you guess"],["Adding “but this is wrong” to every line","Finish their case first. Your answer comes in Lesson 4"]]}
    ]},
    {h:"Key terms", body:[{terms:["steelman","tas-supporter-test","counterargument"]}]}
   ],
   try:[
    {id:"t7u9-l3-x1", after:2, type:"sort", q:"The question is whether shops should be allowed to refuse cash. Is each sentence a weak version or a strong version of a view?", buckets:["Weak version","Strong version"], items:[
      {t:"“People who pay cash have something to hide.”", b:0, why:"The sentence guesses at a motive and insults a large group of people."},
      {t:"“Cash works when the power or the network fails, and it helps people without a bank account.”", b:1, why:"You get two real reasons, and you learn which people cash protects."},
      {t:"“Small shops spend hours counting cash and risk being robbed.”", b:1, why:"Shop owners give this reason themselves."},
      {t:"“Shops that refuse cash hate poor people.”", b:0, why:"The shops have made a business decision, but the sentence says that they’re bad people."},
      {t:"“A shop should be free to choose how it is paid, if it tells customers at the door.”", b:1, why:"The sentence names a value (the shop’s freedom) and adds a fair condition."},
      {t:"“Cash fans are afraid of anything new.”", b:0, why:"The sentence calls these people afraid and doesn’t mention any of their reasons."}]},
    {id:"t7u9-l3-x2", after:3, type:"match", q:"Match each sentence from a case for longer library hours with the part it plays.", pairs:[
      ["“Students who share a room have nowhere quiet to study at night.”","The people it protects","The sentence says who would gain from longer hours."],
      ["“In the trial month, 60 people came each evening.”","Evidence","The sentence gives a figure that someone can check."],
      ["“A town should give everyone a fair chance to learn.”","The value","The sentence says what matters to supporters. It doesn’t describe what happens."],
      ["“Two late evenings may be enough. We don’t need all seven.”","An honest limit","Serious supporters say how much is enough, and they don’t ask for more than their case can show."]]},
    {id:"t7u9-l3-x3", after:4, type:"mcq", q:"Look at the two model cases about phones. Where do the two sides really part?", options:[
      {t:"One side cares about learning, and the other side doesn’t", why:"Both cases talk about learning, and both use evidence about grades."},
      {t:"One side wants phones in lessons, and the other side doesn’t", why:"Both sides want lessons without phones."},
      {t:"They see breaks differently", ok:true, why:"One side wants to protect breaks as well. The other sees them as the students’ own time."},
      {t:"They disagree about whether sick students may keep a medical device", why:"Both sides agree that sick students may keep a medical device."}]},
    {id:"t7u9-l3-x4", after:9, type:"spot", q:"Practice text: a report on scooters in the city center. Tap the words that treat the two sides unequally.", ask:"is unfair to one side", parts:[
      "Shop owners ",{t:"explain", flag:true, why:"“Explain” sounds as if the statement is true, but the other side only gets “claim”."},
      " that ",{t:"scooters block the sidewalk", flag:false, why:"This part is fine. It gives the reason itself, in plain words."},
      ". Riders ",{t:"claim", flag:true, why:"“Claim” makes the riders’ statement sound doubtful. Use “say” for both sides."},
      " that ",{t:"scooters replace short car trips", flag:false, why:"This part is fine. It gives a reason that riders use themselves."},
      ". The city ",{t:"counted 412 badly parked scooters in one week", flag:false, why:"This part is fine. The figure has a clear meaning, and readers can ask how the scooters were counted."},
      ". ",{t:"Even the riders’ group had to admit", flag:true, why:"“Even” and “had to admit” make the riders’ group sound guilty."},
      " that ",{t:"parking is a problem", flag:false, why:"This part is fine, because both sides agree on it."},"."]},
    {id:"t7u9-l3-x5", after:9, type:"mcq", q:"You write about how a coastal town should react to rising seas. A friend says, “Give half the space to people who say the sea isn’t rising.” What is the best answer?", options:[
      {t:"“Yes, because fairness always means the same number of words for every view.”", why:"You also have to be fair to your readers. A settled fact shouldn’t look open to them."},
      {t:"“No. The open question is what to do, so I’ll give the space to walls, moving, and who pays.”", ok:true, why:"People who accept the measurements still disagree strongly about these choices."},
      {t:"“No, because I should only present the side that I agree with myself.”", why:"You should present other views too, as long as they’re about an open question."},
      {t:"“Yes, but I’ll put their half at the end, where fewer people will read it.”", why:"If you move their half to the end, a settled fact still looks open. You’ve only made it harder to notice."}]},
    {id:"t7u9-l3-x6", after:3, type:"order", q:"Put these steps for writing the other side’s case in a useful order.", items:[
      {t:"Find a careful defender of the view, and read what this person says", why:"If you know a case only from its critics, you can’t describe it well."},
      {t:"Write down the main reason and the value behind it", why:"The main reason and the value are the most important parts of the case."},
      {t:"Add the best evidence for it, with its source", why:"Now you have a reason, so you can support it with evidence."},
      {t:"Add a limit that this defender would accept", why:"Real supporters also say where their view stops."},
      {t:"Ask whether a supporter would say, “Yes, that’s my argument”", why:"You can only test the case when you’ve finished writing it, so this step comes last."}]},
    {id:"t7u9-l3-x7", after:9, type:"explain", q:"Choose any view that you disagree with, about a small matter, such as pets in offices or music in shops. Write its strongest case in a few sentences.", size:"3–5 sentences", model:"Some people think that dogs should be allowed in offices. They say that a dog makes people take short breaks and talk to coworkers whom they don’t usually meet. Owners also don’t have to leave an animal alone for nine hours. They accept limits: one quiet room without animals, and no dog if a coworker has an allergy.", points:["Gives a reason that supporters really use","Names a value or the people it helps","Includes a limit or a condition","Uses no insults and no guesses about motives"]}
   ],
   apply:{intro:"Write both cases for your question. Do it before you decide, even if you are already sure.",
    tasks:[
     {t:"Two cases, equal care", how:[
       "Start with the side that you like **less**. It gets your fresh energy.",
       "Write 80 to 120 words for it: a reason, evidence, a value, the people it protects, a limit.",
       "Write the other case at the same length.",
       "Use the supporter test. If you can, ask a person who holds the view: “Is that fair?”",
       "Write one line: “They agree about… They part at…”"],
      write:"The case for…\n\nThe case for the other side…\n\nThey agree about… They part at…"}],
    proof:"Two cases of similar length, each with five parts, and one line that says where they part."},
   read:[{book:"owg", where:"Section 10.1 “Making a Case: Defining a Position Argument”", note:"On positions, and on readers who don’t share yours."}],
   sources:[
    {t:"Killingsworth, M. A., Kahneman, D. and Mellers, B. (2023), Income and emotional well-being: A conflict resolved, PNAS 120 (record in the Astrophysics Data System)", url:"https://ui.adsabs.harvard.edu/abs/2023PNAS..12008661K"},
    {t:"Inappropriate causal assumptions underlie Killingsworth, Kahneman, and Mellers’ conclusions (a published criticism; copy in PubMed Central)", url:"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11572929/"},
    {t:"News release on the study, EurekAlert (March 2023)", url:"https://www.eurekalert.org/news-releases/981848"},
    {t:"NBER Digest (December 2025), School Cell Phone Bans and Student Achievement", url:"https://www.nber.org/digest/202512/school-cell-phone-bans-and-student-achievement"},
    {t:"Harvard University, Center for Education Policy Research (November 17, 2026), press release on phone-free schools", url:"https://cepr.harvard.edu/cell-phone-press-release"},
    {t:"Allcott, H. and others (2026), The Effects of School Phone Bans, NBER Working Paper 35132", url:"https://www.nber.org/papers/w35132"},
    {t:"Constitutional Court of Belgium, judgment 126/2025 of September 25, 2025: the court’s summary (in French)", url:"https://fr.const-court.be/public/f/2025/2025-126f-info.pdf"}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"t7u9-l4", title:"Make and defend your own case", minutes:60,
   hook:{q:"In 2014, South Korea’s human rights commission said that schools shouldn’t collect all students’ phones. What did it say about such a case ten years later?", options:["The same as before","That collecting phones doesn’t violate students’ rights","That phones should be allowed in every lesson","That it would never discuss phones again"], answer:1,
     reveal:"**That collecting phones doesn’t violate students’ rights.** In October 2024, the commission changed its position after ten years, and the debate began again. Changing your mind with reasons is part of making a good case. In this lesson you make yours."},
   goals:[
     "Write a claim that says for whom, when and with what limits",
     "Connect your evidence to your claim, and name the value between them",
     "Answer the best objection by granting what is true in it",
     "Say what evidence could change your mind"
   ],
   learn:[
    {h:"A decision that turned around", body:[
      {lead:"For about ten years, South Korea’s National Human Rights Commission had told schools the same thing: don’t collect every student’s phone for the whole day. It saw this as a limit on students’ rights."},
      "Then, in October 2024, it decided a new complaint differently. Collecting phones under the school’s rules did not violate human rights, it said. Newspapers reported that the decision started the argument again.",
      "In August 2025, the parliament passed a law against phones during class. It took effect in March 2026. Before that, the newspapers reported that schools disagreed about the details.",
      "Someone who followed this story could say: “They were right before,” or “They are right now.” Both need reasons. “They changed, so they can’t be trusted” is not one."
    ]},
    {h:"A claim with edges", body:[
      "Your **claim** is the sentence that you defend. A claim without edges is easy to shout and hard to defend. Edges say *for whom, when, and unless*.",
      {table:[["Without edges","With edges"],["Phones must be banned.","Schools for ages 11 to 15 should keep phones away all day, with exceptions for medical needs."],["Face recognition is dangerous.","Police should not scan crowds with face recognition, unless a judge allows it for one named danger."],["AI should pay artists.","Companies should ask authors before they train AI on complete books that are for sale."]]},
      "Edges don’t make you weak. Stephen Toulmin called words such as *usually* and *unless* a normal part of an argument ({{toulmin-warrant}})."
    ]},
    {h:"How the parts hold together", body:[
      {fig:'<svg viewBox="0 0 340 404"><defs><marker id="t7u9a4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-lup" x="10" y="8" width="320" height="50" rx="8" stroke-width="2"/><text x="22" y="29">Claim, with edges</text><text class="s" x="22" y="47">What should happen, for whom, unless…</text><rect class="d-sage" x="10" y="80" width="320" height="50" rx="8" stroke-width="2"/><text x="22" y="101">Evidence</text><text class="s" x="22" y="119">Two or three rows from your table</text><rect class="d-gold" x="10" y="152" width="320" height="50" rx="8" stroke-width="2"/><text x="22" y="173">Link: the value</text><text class="s" x="22" y="191">Why this evidence matters to you</text><rect class="d-rose" x="10" y="224" width="320" height="50" rx="8" stroke-width="2"/><text x="22" y="245">The best objection</text><text class="s" x="22" y="263">Grant what is true, then answer it</text><rect class="d-panel" x="10" y="296" width="320" height="50" rx="8" stroke-width="2"/><text x="22" y="317">What could change my mind</text><text class="s" x="22" y="335">One result that you would accept</text><path class="d-ink" d="M170 58 V78" stroke-width="2" marker-end="url(#t7u9a4)"/><path class="d-ink" d="M170 130 V150" stroke-width="2" marker-end="url(#t7u9a4)"/><path class="d-ink" d="M170 202 V222" stroke-width="2" marker-end="url(#t7u9a4)"/><path class="d-ink" d="M170 274 V294" stroke-width="2" marker-end="url(#t7u9a4)"/><text class="s" x="170" y="370" text-anchor="middle">If the third box is empty, readers have to</text><text class="s" x="170" y="387" text-anchor="middle">guess why your facts lead to your claim.</text></svg>', alt:"The five parts of a case, from top to bottom: a claim with edges; evidence, two or three rows from your table; the link, which is the value that explains why the evidence matters to you; the best objection, where you grant what is true and then answer it; and what could change your mind.", cap:"One case, five parts. The gold box is the one that people leave out."},
      "The gold box is often missing. “Scores rose by one point, so phones must go” skips a step. The missing sentence is: “Even a small gain is worth a small inconvenience.” Somebody else may not think so. Say it, and then you can both discuss it. (The link is also called a [[warrant]].)"
    ]},
    {h:"Model project 1: one table, two claims", body:[
      "**Should schools for ages 11 to 15 keep students’ phones away for the whole day, including breaks?** Here are two people with the same evidence table and different answers.",
      {table:[["Part","Case A","Case B"],["Claim","Yes, all day, with medical exceptions and a gentle first year","No. Phones away in lessons. Each school sets rules for breaks with its students"],["Evidence","Norway: less bullying. Florida, second year: slightly higher scores. Nov. 2026: small gains at all levels","England: no difference in well-being. May 2026: middle schools slightly down. Florida: suspensions jumped"],["Link","Children need some hours a day without a phone, and a small gain for everyone is worth it","A rule that limits freedom needs clear evidence, and the evidence about breaks is thin"],["Objection","“Families can’t reach their children.” True. The office passes on urgent messages","“Phones cause trouble at lunch.” True. So a school may choose phone-free places"],["Would change my mind","A study in which students feel worse for years","A study in which breaks without phones clearly reduce bullying"]]},
      "Both cases are honest. They use the table, admit a cost, and could be proved wrong. The facts alone don’t choose between them: the links do."
    ]},
    {h:"Answer the best objection", body:[
      "Choose the objection that worries you most. If it doesn’t worry you, it isn’t the best one. Then take three steps.",
      {ol:["**Grant** what is true in it: “It’s true that…”","**Answer** with evidence, a limit or a plan: “That’s why…”","**Say what remains:** “There is still a cost, and I accept it because…”"]},
      {ex:"It’s true that the first months can be hard. In one Florida district, suspensions rose by 25% in the first month. That’s why I would begin with a phone call home, and not with a punishment. Some students will still get into trouble over a phone, and I accept that cost only if the numbers fall in the second year.", label:"Model: Case A answers an objection"},
      "The third step is rare, and readers trust it. Unit 10 of Articulation has more on this skill ({{answering-objections}})."
    ]},
    {h:"Your turn 1: too much, too fast", body:[
      {h:"Your turn 1"},
      "Practice text: this paragraph argues for lessons-only rules. Find three weak places, and repair each one.",
      {ex:"Banning phones at breaks is useless. A study in England proves that it does nothing. People who want such bans just want to control children. Also, everyone knows that students need their phones.", label:"Practice text"},
      "Our answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Weak place","Repair"],["“Proves that it does nothing”","“In a study in England, well-being was about the same at schools with strict and loose rules.” The strict schools did see less phone use"],["“Just want to control children”","Take it out, or give the real reason: “Supporters hope that breaks will be friendlier.”"],["“Everyone knows”","Say who needs a phone, and for what: “Some students travel alone, and their families want to reach them.”"]]},
      "“Useless” is a fourth. “We don’t yet know that it helps” claims less, and is much harder to attack."
    ]},
    {h:"Your turn 2: a claim for model project 2", body:[
      {h:"Your turn 2"},
      "**Should every essential public service keep a way to use it without the internet?** Choose a side for practice. Write (a) a claim with edges, (b) the link, and (c) one thing that could change your mind.",
      "Two models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {table:[["","If you said yes","If you said no"],["Claim","Health, tax, school and benefit services should keep a phone line or a counter, as long as part of the public can’t get online","Services should be online first, if every town has one place where a person helps you to use them"],["Link","A right that you can’t reach is not a right","Public money should go where it helps the most people"],["Would change my mind","Figures that show almost nobody uses the counter, even among people who are offline","Figures that show many people give up because helpers are too far away"]]},
      "The two claims are closer than the first arguments sounded. Both want a person who can help. The disagreement is now about counters, and it is small enough to test in one town."
    ]},
    {h:"What could change your mind?", body:[
      "A **[[tas-mind-changer|mind-changer]]** is a result that you agree to take seriously *before* you see it. Write it now, because later you will be tempted to change it.",
      "“Nothing could change my mind” is sometimes true, when the claim is purely about a value. Then say so: “For me, this is a matter of principle.” That is honest, and the reader knows that more studies won’t end the discussion.",
      "Now go back to your question card. What was your first opinion, and how sure were you? You may be more sure, less sure, or on the other side. You may also write a case for “It depends on one thing: …”, if you name that thing. “Everyone has a point” is not a case."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**In court:** some decisions come with a *dissent*, in which a judge who disagrees gives reasons. It is part of the public record.","**At work:** a proposal with a line “When we would stop” is easier to approve.","**In science:** many researchers register in advance what they will measure, so that they can’t change the target later."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A claim that covers everyone, everywhere, forever","Say for whom, when and unless"],["Answering a silly objection and skipping the hard one","Answer the one that worries you"],["Hiding that your opinion changed","Say what changed it. It is one of your best reasons"],["Leaving out the value, as if facts decided alone","Write the link in one sentence"]]}
    ]},
    {h:"Key terms", body:[{terms:["warrant","tas-mind-changer","counterargument","concession"]}]}
   ],
   try:[
    {id:"t7u9-l4-x1", after:1, type:"sort", q:"Does each claim have clear **edges**, or is it too wide?", buckets:["Has edges","No edges"], items:[
      {t:"“Robots should never be used in hospitals.”", b:1, why:"“Never” covers cleaning, surgery and deliveries in one word."},
      {t:"“Hospitals should let robots carry supplies at night, if a person can stop them.”", b:0, why:"The claim names a place, a job, a time and a condition."},
      {t:"“Everyone must learn to code.”", b:1, why:"The claim covers every person, and it gives no reason or limit."},
      {t:"“Schools should offer one year of coding, unless they have no trained teacher.”", b:0, why:"The claim says who, how much, and when the rule doesn’t apply."},
      {t:"“Drones are bad for cities.”", b:1, why:"The claim doesn’t say which drones. Deliveries, photos and rescue work are quite different."},
      {t:"“Delivery drones shouldn’t fly over homes between 9 p.m. and 7 a.m.”", b:0, why:"The claim makes clear which drones, which places and which hours it’s about."}]},
    {id:"t7u9-l4-x2", after:2, type:"match", q:"Someone argues for longer battery life in phones. Match each sentence with its part in the case.", pairs:[
      ["“Makers should promise that a battery works well for five years.”","Claim","The sentence says what should happen, and for how long."],
      ["“In our repair café, a weak battery was the reason for 4 of 10 visits.”","Evidence","Someone counted these visits, and others can check the number. It comes from only one place, though."],
      ["“People shouldn’t have to throw away a thing that mostly works.”","Link","The sentence names a value, and the value explains why the count matters."],
      ["“If a better battery made phones much more expensive, I’d think again.”","Mind-changer","The sentence names a result that would count against the claim."]]},
    {id:"t7u9-l4-x3", after:3, type:"mcq", q:"Two cases about phones at school, A and B, use the same studies. Why can they reach different claims?", options:[
      {t:"One of them must have read the table wrongly", why:"Both cases read the studies correctly, but the studies don’t say what a school should do."},
      {t:"They give different weight to what the evidence shows", ok:true, why:"One case accepts a limit on freedom for a small gain. The other wants clearer evidence first."},
      {t:"One case is about lessons, and the other is about the internet at home", why:"Both cases are about phones at school, and neither is about the home."},
      {t:"Case B uses no evidence and argues only from personal feelings", why:"Case B uses three studies, and names each one."}]},
    {id:"t7u9-l4-x4", after:4, type:"order", q:"Put these sentences in order, so that they answer an objection well.", items:[
      {t:"“Some people say that a sign isn’t enough to tell visitors about the cameras.”", why:"Start with the objection, and put it in fair words."},
      {t:"“It’s true that many visitors walk past signs without reading them.”", why:"Next, you admit which part of the objection is true."},
      {t:"“That’s why I’d also print it on the ticket and say it at the entrance.”", why:"Then you answer the objection by changing the plan."},
      {t:"“A few people will still miss it, and I accept that because the cameras delete everything each night.”", why:"At the end, you say what cost remains and why you accept it."}]},
    {id:"t7u9-l4-x5", after:9, type:"mcq", q:"Which sentence is a real mind-changer?", options:[
      {t:"“I would change my mind if people on the other side were more polite.”", why:"It’s nice when people are polite, but that says nothing about whether the claim is right."},
      {t:"“I’m always open to new ideas and to other opinions.”", why:"The sentence sounds open, but it doesn’t name any result that would change the writer’s mind."},
      {t:"“I would change my mind if everybody in the world agreed with them.”", why:"The whole world will never agree on this, so the writer risks nothing by saying it."},
      {t:"“If accidents don’t fall within two years, I’ll drop this idea.”", ok:true, why:"The sentence names a result and a time, and it could really happen."}]},
    {id:"t7u9-l4-x6", after:4, type:"spot", q:"Practice text: a case for allowing phones at lunch. Tap the parts that make it weaker.", ask:"makes the case weaker", parts:[
      {t:"Students should be allowed to use phones at lunch, in one marked area", flag:false, why:"This part is fine, because the claim has a time and a place."},
      ". ",{t:"It’s true that some of them will sit alone with a screen", flag:false, why:"This part is fine. The writer admits that the other side has a real point."},
      ". ",{t:"But nobody who has ever been young could disagree with me", flag:true, why:"The writer attacks everyone who disagrees and gives no reason."},
      ". ",{t:"That’s why the rest of the yard stays free of phones", flag:false, why:"This part is fine, because the plan answers the objection."},
      ". ",{t:"All the research is on our side", flag:true, why:"The studies disagree, so they aren’t all on the writer’s side. A reader can check that quickly."},
      ". ",{t:"If fights over videos go up, we should close the area", flag:false, why:"This part is fine. It’s a mind-changer, because it names a result and what the writer would do then."},"."]},
    {id:"t7u9-l4-x7", after:9, type:"explain", q:"A politician changes position on a technology question. A newspaper calls it “weak”. What would you want to know before you agree?", size:"3–4 sentences", model:"I would want to know what reasons the politician gave. If new evidence appeared, or if the situation changed, a new position can be a sign of careful thinking. If the only thing that changed was the date of an election, I would be less impressed. I would also check whether the old position was described fairly.", points:["Asks for the reasons for the change","Says that new evidence or a new situation can justify it","Names a case in which the change would be less convincing"]}
   ],
   apply:{intro:"Now it’s your turn to take a position. Write your case in five parts, about 150 to 200 words in all.",
    tasks:[
     {t:"Write your case", how:[
       "Look at your question card, your table and your two cases.",
       "Write your claim with edges: for whom, when, unless.",
       "Choose two or three rows of evidence. Write the link in one sentence.",
       "Answer the objection that worries you most: grant, answer, say what remains.",
       "Write your mind-changer. Then compare with your first opinion. What moved, and why?"],
      write:"My claim…\nMy evidence…\nThe link (what matters to me)…\nThe best objection, and my answer…\nWhat could change my mind…\nWhat moved since my first opinion…"}],
    proof:"A case in five parts, with a claim that has edges, a fair answer to a strong objection, and a mind-changer."},
   read:[{book:"owg", where:"Section 10.5 “Writing Process: Creating a Position Argument”", note:"Step by step from a position to a full draft."}],
   sources:[
    {t:"The Korea Times (October 16, 2024), South Korea’s human rights commission reverses school phone policy, igniting debate once more", url:"https://www.koreatimes.co.kr/southkorea/society/20241016/south-koreas-human-rights-commission-reverses-school-phone-policy-igniting-debate-once-more"},
    {t:"The Asia Business Daily, NHRCK rules “Mobile phone collection at school is not a human rights violation”… Reverses position after 10 years", url:"https://www.asiae.co.kr/en/article/2025042817444314232"},
    {t:"The Korea Times (February 1, 2026), Korea’s classroom phone ban faces first test as schools disagree over rules", url:"https://www.koreatimes.co.kr/amp/southkorea/society/20260201/koreas-classroom-phone-ban-faces-first-test-as-schools-disagree-over-rules"},
    {t:"NBER Digest (December 2025), School Cell Phone Bans and Student Achievement", url:"https://www.nber.org/digest/202512/school-cell-phone-bans-and-student-achievement"},
    {t:"Goodyear, V. and others (2025), SMART Schools study, The Lancet Regional Health – Europe", url:"https://research.birmingham.ac.uk/en/publications/school-phone-policies-and-their-association-with-mental-wellbeing/"}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"t7u9-l5", title:"Share it: essay, talk or poster", minutes:70,
   hook:{q:"In a study published in 2020, researchers looked at how people write to somebody they disagree with. What did they find about messages that show interest in the other view?", options:["Readers thought that the writers were weak","Readers found them more persuasive","They were always much longer","They made no difference at all"], answer:1,
     reveal:"**Readers found them more persuasive.** They were also more willing to work with the writers in the future. The researchers call it *conversational receptiveness*: your words show that you have taken in the other view, even while you disagree. That is the last skill of this project. In this lesson you turn your case into an essay, a talk or a poster, and share it with somebody who may not agree."},
   goals:[
     "Choose the format that fits your message and your audience",
     "Use one rubric for an essay, a talk and a poster",
     "Judge two finished models that take opposite positions",
     "Finish your own piece, and answer a question that you didn’t expect"
   ],
   learn:[
    {h:"Words that keep a door open", body:[
      {lead:"Michael Yeomans, Julia Minson and their colleagues studied what makes a message sound open to another view. They call it [[conversational-receptiveness|conversational receptiveness]]. Their paper appeared in 2020, with the title “Conversational receptiveness: Improving engagement with opposing views”. In one part, they looked at discussions between Wikipedia editors. Editors who had written more openly were less likely to be attacked by people who disagreed."},
      "Small phrases do much of the work. You have practiced most of them in this unit.",
      {table:[["Instead of…","Try…"],["“You don’t understand…”","“I understand that you worry about…”"],["“Obviously,…”","“I think…”, “In many schools…”"],["“But that’s wrong.”","“We agree that… Where I differ is…”"]]},
      "None of these lines gives up your position. They only make it possible for the other person to hear it."
    ]},
    {h:"Which format?", body:[
      {table:[["","Essay","Talk","Poster"],["Best when","Readers need the details and sources","You can meet your audience","People pass by, and you have a few seconds"],["Size here","300–500 words","2–3 minutes","One page, about 80–120 words"],["The danger","Nobody reaches the good part","Speaking too fast","A slogan without the other side"],["Lab","Writing Lab","Speaking Lab","Design Lab"]]},
      "Choose with your audience in mind, not with the format that you find easiest. All three carry the same five parts from Lesson 4. A poster has room for only the strongest line of each."
    ]},
    {h:"One rubric for all three", body:[
      "A [[tas-fairness-rubric|fairness rubric]] scores how you argue. **It never asks whether your opinion is right.** Two people with opposite claims can both get ten out of ten.",
      {ol:["**Question:** a supporter and an opponent would both accept its words.","**Claim:** it has edges: for whom, when, unless.","**Evidence:** each important fact names its source and year.","**Limits:** it says what a study can’t show, or where studies disagree.","**Other side:** its best reason appears, in words that its supporters would accept.","**Space:** that reason gets real room, not half a sentence.","**Link:** it says which value leads from the facts to the claim.","**Answer:** the objection is granted where it’s true, and then answered.","**Mind-changer:** it names a result that could change the claim.","**Respect:** no insults, and no guesses about motives."]}
    ]},
    {h:"Model project 1 as an essay", body:[
      {ex:"**A quiet break, too**\nShould schools for ages 11 to 15 keep students’ phones away all day, or only in lessons? I think all day, with exceptions for medical needs, and with a gentle first year.\nNobody should expect a miracle. In November 2026, a Harvard study of 3.3 million students found that schools using phone pouches gained one to two weeks of learning a year. Another US study, in May, found almost no average change, and slightly lower scores in middle schools. The studies disagree, and the effects are small.\nMy main reason is the break itself. In Norway’s middle schools, bullying fell after phone bans (Abrahamsson, 2024). Children need some hours a day when nobody can film them. For me, that is worth a small inconvenience.\nPeople who prefer a rule for lessons only have a serious point. Breaks belong to the students, and families want to reach a child who travels alone. In one Florida district, suspensions rose by 25% in the first month. That’s why the office should pass on urgent messages, and why the first step should be a phone call home, not a punishment. Some students will still feel trusted less.\nIf a long study showed that students feel worse for years, I would change my mind.", label:"Model essay (short version): Case A"}
    ]},
    {h:"Model project 1 as a talk", body:[
      {ex:"“Think of the last time somebody made a rule for you without asking. Did you follow it gladly?\nI’d like to talk about phones in schools for ages 11 to 15. I believe that phones should be away in every lesson. But for breaks, each school should decide together with its students.\nWhy stop there? Because a rule that limits freedom needs good evidence, and for breaks we don’t have much. In 2025, a study compared 30 schools in England. Students at stricter schools used their phones less at school, but they weren’t happier, and their total phone time was the same.\nI understand why many parents want more. In Norway, bullying fell after bans, and that matters to me too. A Harvard study found small gains in learning. So if a school sees trouble at lunch, it should act: a phone-free yard, or two phone-free days a week.\nBut let the students help to write that rule. In Florida, a strict start brought a wave of suspensions. My way has a price as well: it is slower, and some lunches will be noisy with videos.\nIf somebody shows me that phone-free breaks clearly reduce bullying, school after school, I’ll support them everywhere. Until then: phones away in lessons, and a real conversation about lunch. Thank you.”", label:"Model talk: Case B"},
      "The two models use mostly the same studies and almost the same number of words. Try the rubric on both before you read on."
    ]},
    {h:"Your turn: score both models", body:[
      {h:"Your turn"},
      "Give each model one point for each line of the rubric. Then answer: (a) Which line is weakest in the essay? (b) Which line is weakest in the talk? (c) Did you score the one that you agree with more kindly?",
      "Our notes are at the start of the next part."
    ]},
    {h:"Check Your turn", body:[
      {list:["**(a) The essay** gives the year and the source of some studies, but “another US study, in May” has no name. That is weak on *Evidence*. A list of sources under the text would fix it.","**(b) The talk** opens with a question that pushes the listener toward one side. It is a good opening, but for *Respect* and *Question* you may take off half a point. It also says little about what the studies can’t show.","**(c)** is the most useful question. If your scores differ by more than two points, try this: imagine that the weaker one is by your best friend, and score again."]},
      "Your scores may differ from ours. If you can point to a sentence for each point, your score is fair."
    ]},
    {h:"Model project 2 as a poster", body:[
      "A poster needs one message, big enough to read from three meters away. This one answers our second question with a **yes**. Notice that the other side has its own box.",
      {fig:'<svg viewBox="0 0 340 452"><rect class="d-panel" x="20" y="6" width="300" height="440" rx="6" stroke-width="2"/><rect class="d-lup" x="32" y="18" width="276" height="76" rx="6" stroke-width="2"/><text x="170" y="42" text-anchor="middle">Keep one door open</text><text x="170" y="62" text-anchor="middle">that needs no internet</text><text class="s" x="170" y="82" text-anchor="middle">for health, tax, school and benefits</text><rect class="d-sage" x="32" y="106" width="276" height="76" rx="6" stroke-width="2"/><text class="s" x="44" y="126">About 2 billion people are offline.</text><text class="s" x="44" y="142">ITU, 2026</text><text class="s" x="44" y="160">In Brussels, a court protects offline</text><text class="s" x="44" y="175">access. Constitutional Court, 2025</text><rect class="d-gold" x="32" y="194" width="276" height="50" rx="6" stroke-width="2"/><text class="s" x="44" y="215">Why it matters to us: a right that you</text><text class="s" x="44" y="232">can’t reach is not a right.</text><rect class="d-rose" x="32" y="256" width="276" height="96" rx="6" stroke-width="2"/><text x="44" y="277">The other side says</text><text class="s" x="44" y="296">Counters cost much more than online</text><text class="s" x="44" y="312">services (UK report, 2012). Help people</text><text class="s" x="44" y="328">get online with that money.</text><text class="s" x="44" y="344">True. So: one shared counter per town.</text><rect class="d-soft" x="32" y="364" width="276" height="70" rx="6" stroke-width="2"/><text class="s" x="44" y="384">We’d change our mind if almost nobody</text><text class="s" x="44" y="400">used it, even people who are offline.</text><text class="s" x="44" y="422">What do you think? Write it below.</text></svg>', alt:"Model poster. Headline: Keep one door open that needs no internet, for health, tax, school and benefits. Evidence box: about 2 billion people are offline, ITU 2026; in Brussels, a court protects offline access, Constitutional Court 2025. Value box: a right that you can’t reach is not a right. Box for the other side: counters cost much more than online services, UK report 2012; help people get online with that money. True, so one shared counter per town. Last box: we’d change our mind if almost nobody used it, even people who are offline. What do you think? Write it below.", cap:"All five parts of a case, on one page. The headline is the claim."},
      "A real poster needs a clearer difference in text sizes than this small sketch: a very large headline, and small sources. Visual Design takes you through a poster project ({{capstone-design-projects}}), and Research Skills covers posters for studies ({{academic-posters}})."
    ]},
    {h:"Make yours", body:[
      "Choose **one** lab. The rubric is the same in all three. Your work is saved on this device.",
      {lab:"write", tool:"draft", task:"t7u9-l5-essay", words:[300,500], textLabel:"Your brief", t:"Final project: the essay", prompt:"Write an essay of 300 to 500 words that answers your question. Present the other side’s best case, and then defend a claim that has limits. Use your evidence table.", text:"**Write an essay of 300–500 words on your question.**\n\n**Before you start,** put these next to you: your question card, your evidence table, your two cases and your own case.\n\n**A plan that works**\n\n1. The question, and your claim with its edges\n\n2. Your best two pieces of evidence, with source and year, and what they can’t show\n\n3. The link: why this matters to you\n\n4. The other side’s best reason, in its own words, and your answer\n\n5. What could change your mind\n\n**No question of your own?** Use one of these:\n\n- Should schools for ages 11 to 15 keep students’ phones away all day, including breaks?\n\n- Should every essential public service keep a way to use it without the internet?\n\nThe rubric scores how fairly and clearly you argue. It doesn’t score your opinion.", rubric:["Question: a supporter and an opponent would both accept its words","Claim: it has edges (for whom, when, unless)","Evidence: each important fact names its source and year","Limits: it says what a study can’t show, or where studies disagree","Other side: its best reason, in words its supporters would accept","Space: that reason gets real room, not half a sentence","Link: it says which value leads from the facts to the claim","Answer: the objection is granted where it’s true, and then answered","Mind-changer: it names a result that could change the claim","Respect: no insults, and no guesses about motives"]},
      {lab:"speak", task:"t7u9-l5-talk", t:"Final project: the talk", prompt:"In two to three minutes, answer your question for people who may disagree with you. Give your claim, your best evidence with its limits, the other side’s best reason, your answer, and what could change your mind. Speak from short notes.", seconds:180, textLabel:"Your card", text:"**Your talk in six steps**\n\n1. A question or a true story that opens the subject\n\n2. Your claim, with its edges\n\n3. Your best evidence: who found it, when, and what it can’t show\n\n4. “I understand why some people…”: the other side’s best reason\n\n5. Your answer, and what remains\n\n6. What could change your mind, and one last sentence that people can remember\n\n**No question of your own?** Use one of these:\n\n- Should schools for ages 11 to 15 keep students’ phones away all day, including breaks?\n\n- Should every essential public service keep a way to use it without the internet?\n\nThe rubric scores how fairly and clearly you argue. It doesn’t score your opinion.", rubric:["Question: a supporter and an opponent would both accept its words","Claim: it has edges (for whom, when, unless)","Evidence: each important fact names its source and year","Limits: it says what a study can’t show, or where studies disagree","Other side: its best reason, in words its supporters would accept","Space: that reason gets real room, not half a sentence","Link: it says which value leads from the facts to the claim","Answer: the objection is granted where it’s true, and then answered","Mind-changer: it names a result that could change the claim","Respect: no insults, and no guesses about motives"]},
      {lab:"design", tool:"poster", task:"t7u9-l5-poster", start:"poster-blank", textLabel:"Your brief", t:"Final project: the poster", prompt:"Make a one-page poster that answers your question for people who pass by. The headline is your claim. Give the other side its own box, and name your sources.", text:"**Make a poster with 80–120 words.**\n\n**It needs**\n\n1. A headline: your claim, short and with its edges\n\n2. Two facts, each with its source and year\n\n3. One line that says why this matters to you\n\n4. A box for the other side’s best reason, and your answer\n\n5. One line: “We’d change our mind if…”\n\nMake the headline by far the largest text. Leave empty space around the boxes. Check that the text has enough contrast.\n\n**No question of your own?** Use one of these:\n\n- Should schools for ages 11 to 15 keep students’ phones away all day, including breaks?\n\n- Should every essential public service keep a way to use it without the internet?\n\nThe rubric scores how fairly and clearly you argue. It doesn’t score your opinion.", rubric:["Question: a supporter and an opponent would both accept its words","Claim: it has edges (for whom, when, unless)","Evidence: each important fact names its source and year","Limits: it says what a study can’t show, or where studies disagree","Other side: its best reason, in words its supporters would accept","Space: that reason gets real room, not half a sentence","Link: it says which value leads from the facts to the claim","Answer: the objection is granted where it’s true, and then answered","Mind-changer: it names a result that could change the claim","Respect: no insults, and no guesses about motives"]}
    ]},
    {h:"Share it, and take questions", body:[
      "Show your piece to one person who agrees with you and one who may not. Ask both the same two things: “What is my claim?” and “Is the other side described fairly?” If they can’t repeat your claim, change the text, not the reader ({{testing-with-readers}}).",
      "Then let them ask. Three answers are always allowed: “That’s a good point, and it makes me less sure.” “I don’t know, but I can find out.” “We see that differently, and here is why.” ({{handling-questions}})",
      "If you put your piece online, leave out other people’s names and private stories. Check once more that every figure matches its source."
    ]},
    {h:"The whole track on one page", body:[
      {table:[["Unit","A question you can now ask"],["1. Thinking about technology","Who chose this design, and who wasn’t asked?"],["2. Who runs the internet?","Who sets this rule, and who can change it?"],["3. Platforms and attention","What does this service earn from, and what does it show me first?"],["4. AI, work and the economy","Which tasks change, and who gains?"],["5. Surveillance, privacy and power","What is recorded, for how long, and who can look?"],["6. Fair and accountable AI","Fair in which sense, and who answers for mistakes?"],["7. Chips, cables and world politics","How would each country involved describe this?"],["8. Who is reached, who is left out","Who is missing from these figures?"],["9. Argue it well","Would the other side say, “Yes, that’s my argument”?"]]},
      "You don’t need an opinion on every new technology. With these nine questions, you can take part in a decision about one."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**At a town meeting:** two minutes at the microphone is exactly the length of our talk.","**At work:** a one-page proposal with a box “Reasons against” often saves a second meeting.","**In a comment online:** one fair sentence about the other view can change how the rest of the thread sounds."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Saving the claim for the last line","Say it early. Readers can then judge your reasons"],["Reading a talk aloud from a full text","Speak from a few notes"],["A poster with every fact you found","Two facts with sources, in large letters"]]}
    ]},
    {h:"Key terms", body:[{terms:["tas-fairness-rubric","tas-supporter-test","tas-mind-changer","steelman"]}]}
   ],
   try:[
    {id:"t7u9-l5-x1", after:1, type:"match", q:"Match each situation with the format and length that fit it best.", pairs:[
      ["The town council gives each speaker two minutes.","A short talk","You’ll stand in front of your audience, and you have a fixed time."],
      ["A school asks parents for written comments with sources.","An essay","The people who read the comments want the details and can check them."],
      ["You want people in a busy hallway to think about a question.","A poster","People walk past quickly, so you have room for only one message."]]},
    {id:"t7u9-l5-x2", after:2, type:"sort", q:"You score a text with a fairness rubric. Does each sentence gain a point or lose one?", buckets:["Gives a point","Takes a point away"], items:[
      {t:"“This study covers one city, so it may be different here.”", b:0, why:"The writer names a limit of the study."},
      {t:"“Only a fool would disagree.”", b:1, why:"The writer insults people who disagree and gives no reason."},
      {t:"“Studies show that it works.”", b:1, why:"The writer doesn’t say which studies, or from which year, so no reader can check them."},
      {t:"“Drivers say that the app hides how pay is decided. They are right that the rules aren’t public.”", b:0, why:"The writer gives the other side’s reason fairly and admits which part is true."},
      {t:"“They only say this because they are paid to.”", b:1, why:"The writer guesses at a motive and doesn’t answer the argument."},
      {t:"“If waiting times go up, I’d drop this plan.”", b:0, why:"This sentence is a mind-changer, because it names a result that would count against the claim."}]},
    {id:"t7u9-l5-x3", after:2, type:"mcq", q:"Two students hand in posters. One says yes to cameras in classrooms, and the other says no. Both get 9 out of 10 with this rubric. What does that show?", options:[
      {t:"The rubric doesn’t work, because opposite answers can’t both be good", why:"The rubric scores how the students argue, and you can argue well for opposite answers."},
      {t:"The teacher has no opinion on cameras in classrooms", why:"The teacher may have a strong opinion, but the rubric keeps it out of the score."},
      {t:"Both argued fairly and clearly", ok:true, why:"The ten lines measure how fairly and clearly each student argues. The question itself is still open."},
      {t:"The true answer must be somewhere in the middle", why:"The score says nothing about which answer is right, and an answer in the middle can be wrong too."}]},
    {id:"t7u9-l5-x4", after:7, type:"spot", q:"Practice text for a poster about electric scooters. Tap the parts that should change.", ask:"should change", parts:[
      "Headline: ",{t:"Slower scooters near schools: 10 km an hour", flag:false, why:"This part is fine. The claim is short, and it says where and how fast."},
      ". ",{t:"Accidents are up 300%!!!", flag:true, why:"The poster gives no source, no year and no place, and the exclamation marks don’t help."},
      ". ",{t:"In May, we counted 85 scooters in one hour at our school gate", flag:false, why:"This part is fine, because the fact says who counted, when and where."},
      ". ",{t:"The other side: riders are selfish", flag:true, why:"The poster insults the riders and doesn’t give their reason. Riders might say, “Slow scooters aren’t faster than walking.”"},
      ". ",{t:"We’d change our mind if a trial showed no difference in accidents", flag:false, why:"This part is fine. It names a result that would count against the claim."},"."]},
    {id:"t7u9-l5-x5", after:9, type:"mcq", q:"After your talk, a listener names a study you have never heard of, and it goes against your claim. What is the best reply?", options:[
      {t:"“That study is probably not very good, because I would have found it.”", why:"You can’t judge a study that you haven’t seen."},
      {t:"“I don’t know it. Could you tell me the name? I’ll read it.”", ok:true, why:"You admit that you don’t know the study, and you keep the conversation open. You may learn something that improves your case."},
      {t:"“Then I was wrong about everything, and I take back my whole talk.”", why:"You prepared your case carefully, so don’t drop it because of one study that you haven’t read."},
      {t:"“We only have time for questions about the studies that I used.”", why:"You’d be avoiding the question, and the audience will notice."}]},
    {id:"t7u9-l5-x6", after:0, type:"order", q:"Put these lines in order, so that they form a short, open reply to a neighbor who wants cameras in the building.", items:[
      {t:"“I understand that you want cameras after the two break-ins.”", why:"The reply begins with the neighbor’s own reason."},
      {t:"“We both want everyone in the building to feel safe.”", why:"The next line names something that you both want."},
      {t:"“Where I differ is the camera in the hallway, because it records who visits whom.”", why:"Now you say where you disagree, and you give a reason."},
      {t:"“Could we try better locks and one camera at the front door for six months, and then decide again?”", why:"The reply ends with a small step that you can test together."}]},
    {id:"t7u9-l5-x7", after:9, type:"explain", q:"You have finished your project. In a few sentences, tell a friend what your question was, what you think now, and what you found hardest to answer.", size:"4–6 sentences", model:"My question was whether delivery workers should be able to see the rules that decide their pay. I think they should, at least the main ones, because people can’t object to something that they can’t see. The companies say that workers could then trick the system, and I found that hard to answer. Now I would ask for a clear explanation of each payment, and not for the whole program. If a trial showed that this made pay less fair, I would think again.", points:["Names the question fairly","States a claim with a limit","Describes a real difficulty from the other side","Says what changed, or what could change it"]}
   ],
   apply:{intro:"Finish your piece, share it, and keep it. You can be proud of a case that is also fair to people who see it differently.",
    tasks:[
     {t:"Finish, test and share", how:[
       "Finish your essay, talk or poster in the lab, and score it with the rubric. Fix the two weakest lines.",
       "Check every figure against its source once more.",
       "Show it to two people, if you can: one who agrees and one who may not. No readers today? Wait a day, and then read it as the other side.",
       "Write down one question that you couldn’t answer, and where you would look.",
       "Take your question card from Lesson 1. Write what you think now, and how sure you are."],
      write:"My score, and the two lines I fixed…\nWhat my readers said…\nA question I couldn’t answer…\nWhat I think now, and how sure I am (%)…"}],
    proof:"A finished essay, talk or poster, scored with the rubric, with two improvements and one open question."},
   read:[{book:"owg", where:"Section 19.5 “Writing Process: Writing to Speak”", note:"If you chose the talk: from a written text to words for the ear."},{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.5 “Constructing a Persuasive Speech”", note:"On answering the other side in front of an audience."}],
   sources:[
    {t:"Yeomans, M., Minson, J. and others (2020), Conversational receptiveness: Improving engagement with opposing views, Organizational Behavior and Human Decision Processes 160: 131–148 (Harvard Kennedy School page)", url:"https://www.hks.harvard.edu/publications/conversational-receptiveness-improving-engagement-opposing-views"},
    {t:"Harvard University, Center for Education Policy Research (November 17, 2026), press release on phone-free schools", url:"https://cepr.harvard.edu/cell-phone-press-release"},
    {t:"Abrahamsson, S. (2024), study of smartphone bans in Norwegian middle schools, Discussion Paper 1/2024", url:"https://swopec.hhs.se/nhheco/abs/nhheco2024_001.htm"},
    {t:"Goodyear, V. and others (2025), SMART Schools study, The Lancet Regional Health – Europe", url:"https://research.birmingham.ac.uk/en/publications/school-phone-policies-and-their-association-with-mental-wellbeing/"},
    {t:"NBER Digest (December 2025), School Cell Phone Bans and Student Achievement", url:"https://www.nber.org/digest/202512/school-cell-phone-bans-and-student-achievement"},
    {t:"International Telecommunication Union, Facts and Figures 2026", url:"https://www.itu.int/itu-d/reports/statistics/facts-figures-2026/"},
    {t:"UK Cabinet Office (2012), Digital Efficiency Report", url:"https://www.gov.uk/government/publications/digital-efficiency-report/digital-efficiency-report"}
   ]
  }
  ],
  bank:[
    /* L1 */
    {id:"t7u9-q01", lesson:"t7u9-l1", level:1, q:"What makes a question “contested”?", options:[
      {t:"People shout about it a lot on social media and on television", why:"People also shout about settled facts, so the noise doesn’t tell you anything."},
      {t:"Informed people still disagree about it", ok:true, why:"Informed people may disagree about the facts, about values or about both."},
      {t:"Nobody has ever collected any evidence about it", why:"Contested questions often have a lot of evidence, but it doesn’t settle everything."},
      {t:"It has exactly two sides, which are equally popular", why:"A question can have three or more sides, and it doesn’t matter how popular they are."}]},
    {id:"t7u9-q02", lesson:"t7u9-l1", level:1, q:"Which of these is a question for a project, and not only a topic?", options:[
      {t:"Smart homes and their effects on modern family life", why:"This title is only a topic. It doesn’t ask anything that people could decide."},
      {t:"The history of the doorbell from the bell rope to the camera", why:"You could write an interesting report about doorbells, but there’s nothing to argue about."},
      {t:"Everything that is wrong with voice assistants today", why:"The writer has already decided that something is wrong, and the topic covers far too much."},
      {t:"Should landlords be allowed to install smart locks without asking?", ok:true, why:"The question says who and what, and people could answer yes or no with reasons."}]},
    {id:"t7u9-q03", lesson:"t7u9-l1", level:2, q:"“Should our school rescue students from boring paper books?” Which change makes this question fair?", options:[
      {t:"“Should our school use e-books or paper books in history lessons?”", ok:true, why:"The words don’t praise or insult either choice, and the question is small."},
      {t:"“Should our school rescue students from paper books by next year?”", why:"The date makes the question smaller, but “rescue” still decides the answer."},
      {t:"“Why do so many students find paper books boring nowadays?”", why:"The question assumes that students find paper books boring, and it no longer asks what to do."},
      {t:"“Should our school force students to stare at screens all day?”", why:"“Force” and “stare” now push the reader to the other side."}]},
    {id:"t7u9-q04", lesson:"t7u9-l1", level:2, q:"Two neighbors agree that a new camera would record 200 people a day. One wants it, and the other doesn’t. What do they disagree about?", options:[
      {t:"The facts, so they should count the people again", why:"They already agree on the number, so another count won’t help."},
      {t:"Nothing, because they accept the same figure", why:"They accept the same figure, but they still disagree about what to do."},
      {t:"What matters more", ok:true, why:"One neighbor may put safety first, and the other privacy, so they disagree about values."},
      {t:"The law, so only a lawyer can help them", why:"The question doesn’t mention the law. They might disagree even if both choices are legal."}]},
    {id:"t7u9-q05", lesson:"t7u9-l1", level:3, q:"New York City’s phone rule was strict, then loose, and then a state law made it strict again. What does this best show?", options:[
      {t:"The first rule was right, because the last one is similar to it", why:"The city went back to a strict rule, but that doesn’t prove that the first one was right. The situation may have changed too."},
      {t:"Each rule solved a problem and also had a cost", ok:true, why:"Each rule helped with something and cost something. Both sides had reasons, so the question kept coming back."},
      {t:"Governments shouldn’t make any rules about phones", why:"The story doesn’t show this. Someone has to decide about phones, even if it’s each school."},
      {t:"Students’ opinions changed every ten years", why:"The story is about rules that the city and the state made. It says nothing about students’ opinions."}]},
    {id:"t7u9-q06", lesson:"t7u9-l1", level:3, q:"A writer on phones in schools begins with what both sides agree on. How does this help?", options:[
      {t:"It shows readers that the question isn’t very important", why:"Both sides agree on some points, but the rest of the question is still important."},
      {t:"It hides the writer’s own opinion until the last line", why:"A good case states its claim early. The points that both sides share help in another way."},
      {t:"It means that the other side has already lost the argument", why:"You can agree on some points without losing. The question itself is still open."},
      {t:"It shows where the real dispute begins", ok:true, why:"If everyone accepts lessons without phones, for example, the discussion can turn to breaks."}]},
    /* L2 */
    {id:"t7u9-q07", lesson:"t7u9-l2", level:1, q:"What does every row of an evidence table need, besides the source and the result?", options:[
      {t:"A grade from 1 to 10 for how famous the author is", why:"A famous author can still write a study that shows very little."},
      {t:"What this source can’t show", ok:true, why:"If you write down the limits, you won’t claim too much, and you can answer questions more easily later."},
      {t:"A sentence about which side is right", why:"One source rarely decides who is right. You make your case later, from the whole table."},
      {t:"A long quotation from the first page", why:"A short note in your own words is more useful."}]},
    {id:"t7u9-q08", lesson:"t7u9-l2", level:1, q:"In which kind of study does chance decide who gets the new rule?", options:[
      {t:"A survey that asks people what has changed for them", why:"A survey collects opinions, and nobody is put into groups."},
      {t:"A comparison of two towns on the same day", why:"The researchers take the towns as they are. Chance didn’t choose them."},
      {t:"An experiment that draws lots", ok:true, why:"The lots make the groups alike, so later differences probably come from the rule."},
      {t:"A count of accidents before and after a law", why:"The count follows a change over time. A government decided to have the law, and chance had no part in it."}]},
    {id:"t7u9-q09", lesson:"t7u9-l2", level:2, q:"Which search is the best start for a fair evidence table on electric scooters?", options:[
      {t:"“electric scooter injuries study city”", ok:true, why:"The words are neutral, so you can find results for both sides."},
      {t:"“why electric scooters are dangerous for everyone”", why:"You’d find pages that already agree that scooters are dangerous."},
      {t:"“electric scooters save cities”", why:"You’d find only pages that already like electric scooters."},
      {t:"“electric scooters stupid idea”", why:"You’d find a lot of angry opinions and only a few studies."}]},
    {id:"t7u9-q10", lesson:"t7u9-l2", level:2, q:"Suppose that 85% of teachers in a survey say, “Students focus better since the rule changed.” What does this show?", options:[
      {t:"Students’ focus has improved by 85% since the change", why:"85% is the share of teachers who said this. It doesn’t tell you how much students improved."},
      {t:"The rule caused better grades in most of the schools", why:"The survey didn’t ask about grades, and it can’t show a cause."},
      {t:"Nothing, because opinions are never evidence of anything", why:"It’s useful to know what teachers notice, but it isn’t a measurement of focus."},
      {t:"Most of these teachers have noticed a change", ok:true, why:"The survey asked what teachers think, so it can show this. To know whether focus really improved, you need another kind of study."}]},
    {id:"t7u9-q11", lesson:"t7u9-l2", level:3, q:"Suppose one study finds that an app helps adults to learn words. Another finds that it doesn’t help eight-year-olds. What is the best conclusion?", options:[
      {t:"One of the two teams must have made a mistake somewhere", why:"Both results can be right, because the people were different."},
      {t:"The effect may depend on age", ok:true, why:"Studies often get different results because they looked at different people. Here, one group was adults and the other was children."},
      {t:"The app helps everybody a little, if you take the average", why:"If you take the average of two different groups, the result may be true for neither."},
      {t:"We should trust the study with adults, since adults answer better", why:"To find out what helps children, you need a study with children."}]},
    {id:"t7u9-q12", lesson:"t7u9-l2", level:3, q:"The Constitutional Court of Belgium protected offline access to public services in Brussels. For which statement is this strong evidence?", options:[
      {t:"Offline services are the cheapest way to help people", why:"The court decided about people’s rights. It didn’t measure what the services cost."},
      {t:"Every country has to keep paper forms for all of its services", why:"A Belgian court can decide only for Belgium."},
      {t:"In Brussels, offline access has legal protection", ok:true, why:"A court’s decision tells us what the law is in the place where the court has power."},
      {t:"Most people in Brussels don’t like to use the internet", why:"The court’s decision doesn’t tell us what most people like."}]},
    /* L3 */
    {id:"t7u9-q13", lesson:"t7u9-l3", level:1, q:"What is the supporter test?", options:[
      {t:"A thoughtful supporter would say, “Yes, that’s my argument”", ok:true, why:"If supporters recognize their own view, you have described it fairly."},
      {t:"Your friends support your opinion after they read your text", why:"You’d find out whether you persuaded your friends, not whether you were fair."},
      {t:"A view has more supporters than any other view in a survey", why:"A survey like this shows how popular a view is, but not whether you described it well."},
      {t:"Each paragraph is supported by at least three different studies", why:"Evidence matters, but the test is about how you describe a view."}]},
    {id:"t7u9-q14", lesson:"t7u9-l3", level:1, q:"Which sentence describes a view by its reason, and not by a guess about motives?", options:[
      {t:"“They want self-driving buses because they hate bus drivers.”", why:"The sentence guesses at a feeling, and supporters wouldn’t accept it."},
      {t:"“They want self-driving buses because companies pay them to say so.”", why:"The sentence guesses that money is the motive, and it doesn’t answer the argument."},
      {t:"“They want self-driving buses because they follow every trend.”", why:"The sentence makes supporters look silly and doesn’t give their reason."},
      {t:"“They want self-driving buses so that villages have a bus at night.”", ok:true, why:"A supporter could really give this reason."}]},
    {id:"t7u9-q15", lesson:"t7u9-l3", level:2, q:"Someone writes 200 words for one side and one short sentence for the other. The question is open. What should change?", options:[
      {t:"Nothing, if the short sentence is polite", why:"It’s good to be polite, but readers still don’t see the other case."},
      {t:"The other side needs its best reason, evidence and value", ok:true, why:"Readers can compare two real cases when both get about the same space and care."},
      {t:"The first side should be cut to one sentence as well", why:"Readers would then learn very little about either side."},
      {t:"The short sentence should be moved to the beginning of the text", why:"The case doesn’t get any stronger when you move the sentence."}]},
    {id:"t7u9-q16", lesson:"t7u9-l3", level:2, q:"“Residents **say** that the trucks are loud. The company **insists** that it has rules.” What is the problem?", options:[
      {t:"The two sentences are too short for a serious report", why:"Short sentences can be fair. Look at the words in them."},
      {t:"The residents should have been asked for their names", why:"The names may be useful, but they don’t make the wording fair."},
      {t:"“Insists” makes the company sound doubtful", ok:true, why:"If you wrote “say” for both sides, you’d treat them alike."},
      {t:"A company’s view should never be in a report", why:"The report is about the company’s trucks too, so its answer belongs there."}]},
    {id:"t7u9-q17", lesson:"t7u9-l3", level:3, q:"Kahneman and Killingsworth disagreed about money and happiness. What made their joint study useful for both?", options:[
      {t:"They agreed not to talk about their earlier results", why:"The purpose of the joint study was to look at their disagreement directly."},
      {t:"Each side had seen something real, and the data showed where", ok:true, why:"For most people, happiness went on rising. For a smaller, unhappy group, it stopped at some point."},
      {t:"The third researcher decided which of the two was right", why:"The third researcher was a neutral helper. The answer came from the data."},
      {t:"They took the average of their two earlier answers", why:"An average wouldn’t explain why the answers were different."}]},
    {id:"t7u9-q18", lesson:"t7u9-l3", level:3, q:"When is it **wrong** to give two views the same space?", options:[
      {t:"When one of the views is much less popular in your country", why:"A view can be unpopular and still be a serious answer to an open question."},
      {t:"When you strongly disagree with one of the views", why:"When you strongly disagree, it’s even more important to treat both views with equal care."},
      {t:"When the two sides are both angry about the question", why:"People can feel strongly about a question that’s still open."},
      {t:"When one view denies something that evidence has settled", ok:true, why:"If both views got the same space, readers would think that the fact is still open."}]},
    /* L4 */
    {id:"t7u9-q19", lesson:"t7u9-l4", level:1, q:"What are the “edges” of a claim?", options:[
      {t:"The first and last words of the sentence that states it", why:"The “edges” are the limits of what you claim. They have nothing to do with the order of the words."},
      {t:"The insults that critics use against it", why:"Critics may be rude, but their insults aren’t part of your claim."},
      {t:"For whom, when, and unless", ok:true, why:"The edges say where your claim stops, so that you can defend it."},
      {t:"The sources that you list at the end", why:"The sources are your evidence. The edges are the limits of your claim."}]},
    {id:"t7u9-q20", lesson:"t7u9-l4", level:1, q:"What are the three steps for answering an objection?", options:[
      {t:"Grant what is true, answer, say what remains", ok:true, why:"First you admit what is true, and then you answer. At the end, you show the cost that you accept."},
      {t:"Repeat your claim, raise your voice, ask for a vote", why:"You could do all three and still not answer the objection."},
      {t:"Find a mistake in it, name the mistake, move on", why:"If you do this, you skip the part of the objection that may be true."},
      {t:"Say that it is interesting, thank the person, sit down", why:"You’d be polite, but you wouldn’t have answered the objection."}]},
    {id:"t7u9-q21", lesson:"t7u9-l4", level:2, q:"“The library’s app saved each visitor three minutes, so the desk should close.” What is missing between the two parts?", options:[
      {t:"A second study that also measured the minutes", why:"A second study might help, but the gap here is between the fact and the claim."},
      {t:"The name of the company that wrote the app", why:"The name may interest readers, but it doesn’t connect the two parts."},
      {t:"A stronger word than “should”", why:"A stronger word makes the claim louder, but it doesn’t support it any better."},
      {t:"Why saved time matters more than help from a person", ok:true, why:"The link is missing. Someone who values personal help could accept the fact and still reject the claim."}]},
    {id:"t7u9-q22", lesson:"t7u9-l4", level:2, q:"Which claim is the easiest to defend honestly?", options:[
      {t:"“Online exams are unfair, and every university has to end them now.”", why:"“Every” and “now” leave no room for online exams that work well."},
      {t:"“Universities should offer a room on campus to students whose internet is weak.”", ok:true, why:"The claim says who should do what, and for whom. It’s easy to say what evidence it needs."},
      {t:"“Nobody has ever learned anything from an online exam.”", why:"If one person has learned something from an online exam, the claim is wrong."},
      {t:"“Online exams are the future, whether people like it or not.”", why:"The sentence only predicts something and gives no reason."}]},
    {id:"t7u9-q23", lesson:"t7u9-l4", level:3, q:"In 2024, South Korea’s human rights commission changed its position on schools collecting students’ phones. Which criticism of this is a real argument?", options:[
      {t:"“They changed their position, so nobody can believe them any more.”", why:"People may change their position if they have reasons. This criticism doesn’t look at the reasons."},
      {t:"“They only wanted to please parents and teachers.”", why:"The sentence only guesses at the commission’s motives."},
      {t:"“They didn’t show that a whole-day rule was needed, when a lesson rule might do.”", ok:true, why:"The criticism questions the commission’s reasoning, and supporters could answer it."},
      {t:"“The old decision was older, so it had more experience behind it.”", why:"A decision isn’t right just because it’s older."}]},
    {id:"t7u9-q24", lesson:"t7u9-l4", level:3, q:"A writer says, “For me, reading people’s private messages is wrong, even if it prevents some crimes.” Does this claim need a mind-changer?", options:[
      {t:"Not a study: it should say that it is a principle", ok:true, why:"The claim rests on a value, and the writer already accepts a cost. It’s fair to tell readers so."},
      {t:"Yes, because a claim without a study behind it is worthless", why:"A claim about values can be serious too, and studies alone can’t settle it."},
      {t:"No, because the writer is obviously right", why:"Other people disagree and have reasons, such as the safety of victims."},
      {t:"Yes: “if everyone stopped committing crimes”", why:"Crime will never stop completely, so this isn’t a real test."}]},
    /* L5 */
    {id:"t7u9-q25", lesson:"t7u9-l5", level:1, q:"A fairness rubric scores an essay about an open question. What does it **not** score?", options:[
      {t:"Whether important facts have a source and a year", why:"The rubric does score this, because readers need to be able to check the facts."},
      {t:"Whether the claim says for whom and when", why:"The rubric does score this, because a claim needs clear limits."},
      {t:"Whether the other side gets real room", why:"The rubric does score this, because a fair text shows the other side’s case too."},
      {t:"Whether your opinion is right", ok:true, why:"Two people with opposite opinions can both get full points."}]},
    {id:"t7u9-q26", lesson:"t7u9-l5", level:1, q:"Which phrase shows that you have listened to the other view?", options:[
      {t:"“I see why the noise worries you, and I’d still allow it until ten.”", ok:true, why:"The speaker names the other person’s worry and still keeps their own position."},
      {t:"“With all respect, you simply don’t understand how this works.”", why:"“With all respect” doesn’t help if you attack the person right after it."},
      {t:"“Obviously the noise isn’t a problem for normal people.”", why:"The speaker is telling the other person that they aren’t normal."},
      {t:"“Let me say it once more, more slowly this time.”", why:"The speaker only repeats the point, and sounds as if the other person were slow."}]},
    {id:"t7u9-q27", lesson:"t7u9-l5", level:2, q:"Your poster has 340 words, eight facts and a small headline. What should you do first?", options:[
      {t:"Make the paper bigger, so that all the words can stay", why:"Even on bigger paper, people in a hallway still won’t read 340 words."},
      {t:"Take out the sources, because they are the smallest text", why:"Without the sources, nobody can check your facts. Cut some facts and keep the sources."},
      {t:"Cut to two facts, and make the claim the largest text", ok:true, why:"People who pass by need one message that they can read from a distance."},
      {t:"Take out the box for the other side to save space", why:"The other side is part of a fair case, so cut other text."}]},
    {id:"t7u9-q28", lesson:"t7u9-l5", level:2, q:"You score two essays for fairness. You agree with the first one, and it gets 10. The second gets 6. What is a good check?", options:[
      {t:"Give both an 8, so that nobody is unhappy", why:"Each score should describe one text, and an average doesn’t describe either of them."},
      {t:"Imagine that the authors changed places, and score again", ok:true, why:"If the scores change, your own opinion was part of them."},
      {t:"Ask the first author to explain the topic to the second", why:"The authors could talk about the topic, but you still wouldn’t know whether your scores are fair."},
      {t:"Trust the result, because a rubric can’t be influenced", why:"People use the rubric, and people can be kinder to their own side."}]},
    {id:"t7u9-q29", lesson:"t7u9-l5", level:3, q:"A reader says, “I liked your essay, but I’m not sure what you want.” Which part needs work?", options:[
      {t:"The link between the facts and the value", why:"If the link were missing, the reader would ask “Why?”, not “What?”"},
      {t:"The description of the other side", why:"The reader didn’t say that the other side was treated unfairly."},
      {t:"The list of sources at the end", why:"With sources, readers can check your facts, but they don’t learn what you want."},
      {t:"The claim", ok:true, why:"The reader can’t say what your claim is. State it earlier, in one clear sentence."}]},
    {id:"t7u9-q30", lesson:"t7u9-l5", level:3, q:"After a talk, a listener says, “You’ve convinced me that it’s complicated.” The speaker wanted a decision at tonight’s meeting. What was probably missing?", options:[
      {t:"More studies on both sides of the question", why:"The listener already sees many sides. With more studies, the decision would seem even harder."},
      {t:"A clear claim about what to do now", ok:true, why:"You can be fair to both sides and still take a position. The meeting needs a proposal with edges."},
      {t:"A stronger attack on the other side’s motives", why:"The talk would be less fair, and there still wouldn’t be a proposal."},
      {t:"A longer talk that explains the history", why:"More background doesn’t tell the people at the meeting what to decide."}]}
  ],
  codex:[
    {id:"tas-arguing-fairly", title:"Arguing a contested question fairly", aka:["how to write a balanced argument","steelman in writing","fair argument","two sides of a question"], tags:["argument","writing","speaking","society"],
     summary:"How to take a question that people disagree on from a fair wording to a case that you can defend, without treating the other side badly.",
     levels:{
      starter:[
        "Some questions about technology have no answer that everyone accepts. “Should the town put up cameras?” is one of them. You can still argue about it well.",
        "Think of a map of a hill with two paths. Before you choose a path, you look at both, and you say where each one is steep.",
        {ol:["**Ask a fair question.** Both sides should accept its words.","**Collect evidence for more than one side,** and write down what each source can’t show.","**Tell each side’s case** so that its supporters would say, “Yes, that’s my argument.”","**Give your own view,** with limits: for whom, when, unless.","**Say what could change your mind.**"]},
        {ex:"“I think the station should have cameras at the doors, but not on the platforms. People who want more cameras are right that thefts happen there too. If thefts rise, I’d think again.”", label:"Example: a short, fair case"}
      ],
      builder:[
        {h:"Five parts of a case"},
        {table:[["Part","A question to check it"],["Claim with edges","For whom, when, unless what?"],["Evidence","Who found this, when, and compared with what?"],["Link","Which value leads from the fact to the claim?"],["Objection and answer","Did I grant what is true, and say what cost remains?"],["Mind-changer","Which result would make me think again?"]]},
        {h:"Fair words"},
        {list:["Use the same verbs for both sides: *say, argue*. “Explain” and “claim” take sides.","Describe reasons, not motives.","Give about equal space when the question is open. Don’t present a settled fact as a debate.","Look for shared ground first. The real dispute is usually smaller than it sounds."]},
        "See also {{answering-objections}} for talks and {{rebuttal-speaking}} for live debate."
      ],
      pro:[
        {h:"Why values need to be visible"},
        "Two careful people can use the same studies and reach different claims, because the step from evidence to action contains a value. Toulmin’s model calls the step a warrant ({{toulmin-warrant}}). In disputes over technology, warrants often stay unsaid: “any gain in safety is worth it”, or “a limit on freedom needs strong evidence”. Written down, they can be discussed.",
        {h:"What research on disagreement offers"},
        "Yeomans, Minson and colleagues (2020) studied *conversational receptiveness*: language that shows interest in an opposing view. In their experiment, messages written with a short guide to such language seemed more persuasive, and their writers seemed better partners for future work. Kahneman, Killingsworth and Mellers (2023) used an adversarial collaboration, in which people with opposite findings work on one question together, to explain a conflict about income and happiness. Neither method makes disagreement disappear. Both make it more exact.",
        {h:"False balance"},
        "Equal space is a rule for open questions. If one position denies a well-established fact, equal space misinforms. The writer’s task is then to find the open question behind the settled one: what to do, how fast, and who pays.",
        {h:"Limits"},
        "A fair text can still be wrong. A rubric for fairness checks how a case is made, not whether its conclusion is true or just. It also can’t replace the people affected: ask them, because no description from outside is complete."
      ]},
     related:["building-an-argument","toulmin-warrant","answering-objections","rebuttal-speaking","tas-weighing-mixed-studies"],
     read:[{book:"owg", where:"Section 10.1 “Making a Case: Defining a Position Argument” and Section 10.5 “Writing Process: Creating a Position Argument”"}],
     sources:[
      {t:"Yeomans, M., Minson, J. and others (2020), Conversational receptiveness: Improving engagement with opposing views, Organizational Behavior and Human Decision Processes 160: 131–148", url:"https://www.hks.harvard.edu/publications/conversational-receptiveness-improving-engagement-opposing-views"},
      {t:"Killingsworth, M. A., Kahneman, D. and Mellers, B. (2023), Income and emotional well-being: A conflict resolved, PNAS 120", url:"https://ui.adsabs.harvard.edu/abs/2023PNAS..12008661K"}],
     checked:"2026-12"},
    {id:"tas-weighing-mixed-studies", title:"When studies disagree", aka:["mixed evidence","conflicting studies","evidence table","how to weigh studies"], tags:["evidence","research","studies"],
     summary:"What to do when careful studies give different answers: compare the people, the rule, the time, the measure and the size, and write down the limits.",
     levels:{
      starter:[
        "You read that something works. The next day, you read that it doesn’t. Nobody has to be lying.",
        "Two people can measure the temperature of one house and get different answers, because one stood in the kitchen and the other in the cellar. Ask where each study “stood”.",
        {list:["**Who** was studied?","**Compared with what?**","**What** was measured?","**How big** was the difference?","**When,** and for how long?"]},
        "Write the answers in a table with one row for each study. Add what each study **can’t** show. Then you can say, “They disagree about this, and probably because of that.”"
      ],
      builder:[
        {h:"Four ways to compare"},
        {table:[["Method","Good for","Weak point"],["Ask people","How they see a change","Hopes and memory"],["Compare at one time","A first look at differences","The groups may differ anyway"],["Follow a change over time","Before and after, with a comparison group","Something else may change too"],["Draw lots","Showing a cause","May be true only for that place and group"]]},
        {h:"Ordinary reasons first"},
        "Different ages, countries, rules, years and measures explain many conflicts. Small effects explain many others: if the true effect is small, one study may see it and another may not.",
        {h:"Don’t count votes"},
        "“Five studies against two” means little if the five are weak. Look for a systematic review ({{systematic-reviews}}), and read the size of an effect before you read whether it was “significant” ({{reading-results}})."
      ],
      pro:[
        {h:"A case from 2026"},
        "Two US studies of lockable phone pouches appeared within six months. Allcott and colleagues (NBER Working Paper 35132) used a staggered difference-in-differences design, with phone location data, surveys and school test records. They reported average test effects close to zero, with small gains in high schools and small losses in middle schools. Kane and colleagues (Harvard CEPR, November 2026) used student-level growth data for 3.3 million students, and reported gains of about 0.01 standard deviations a year, with no significant difference between school levels.",
        "The average results are close to each other. The difference in the headlines (“no effect” and “gains”) comes partly from what a reader counts as worth mentioning. The results for middle schools do conflict, and as of December 2026 that is still open.",
        {h:"Independence and money"},
        "Check whether several papers use the same data, because then they don’t count as separate pieces of evidence. Funding should be reported and doesn’t settle anything by itself. A company’s own study of its product should not be the only evidence for a claim about that product.",
        {h:"Reporting mixed results"},
        "Say what is agreed, where results differ, and which study would settle it. Avoid “more research is needed” without naming the research."
      ]},
     related:["reading-results","systematic-reviews","correlation-causation","lateral-reading","tas-phones-in-schools"],
     read:[{book:"bhatt", where:"Chapter 10, “Experimental Research”"}],
     sources:[
      {t:"Allcott, H. and others (2026), The Effects of School Phone Bans: National Evidence from Lockable Pouches, NBER Working Paper 35132", url:"https://www.nber.org/papers/w35132"},
      {t:"Harvard University, Center for Education Policy Research (November 17, 2026), Phone-Free Schools and Achievement Growth: press release", url:"https://cepr.harvard.edu/cell-phone-press-release"}],
     checked:"2026-12"},
    {id:"tas-phones-in-schools", title:"Phones in schools: rules and evidence", aka:["school phone bans","cellphone ban","smartphone ban in schools","phone-free schools"], tags:["schools","phones","policy","evidence"],
     summary:"Which kinds of phone rules schools use, what studies up to December 2026 found, and what supporters and critics say.",
     levels:{
      starter:[
        "Many countries now limit phones in schools. In March 2026, UNESCO counted 114 education systems with national limits, more than half of all systems.",
        "The rules differ. Some cover lessons only. Others cover the whole day, with phones in a bag, a locker or a locked pouch. Students with medical needs usually keep their device.",
        {list:["**Supporters** of strict rules say that children learn better, talk more and are bullied less without phones.","**Critics** say that the gains are small, that students need freedom and a way to reach their families, and that punishments can hit some students harder."]},
        "Studies don’t all agree. The effects on learning are small. Read who was studied, and which rule."
      ],
      builder:[
        {h:"Findings side by side"},
        {table:[["Study","Main result"],["Norway (2024), middle schools","Less bullying; girls: better grades, less psychological health care"],["Sweden (2020), secondary schools","No effect on results"],["England (2025), ages 12–15, 30 schools","Less phone use at school; no difference in well-being or total use"],["Florida (2025), one large district","First month: suspensions up 25%, near normal a year later. Second year: scores up about 1 percentile point"],["US pouches (May 2026)","Average scores almost unchanged; well-being worse at first, better later"],["US pouches (Nov. 2026)","About 1–2 weeks of learning a year"],["India (2025), college students","Phones collected in class: slightly better grades, more for weaker students"]]},
        {h:"What the dispute is about"},
        "Few people defend scrolling in lessons. The open questions are breaks, who decides, how to enforce a rule fairly, and how much a small gain is worth."
      ],
      pro:[
        {h:"Rules in law"},
        "New York State’s law has covered the school day from bell to bell since September 2025. South Korea’s law on class time took effect in March 2026. Its human rights commission had objected to the collection of all phones for years. In October 2024 it changed its position.",
        {h:"Reading the evidence"},
        "Kessel and colleagues (2020) repeated the approach of an influential English study by Beland and Murphy (2016), which had found gains for low-achieving students. In Sweden they found none, and could reject even small gains. The SMART Schools study in England was cross-sectional, so it can’t show causes. In the Florida district, Figlio and Özek estimated that better attendance may explain up to half of the gain in scores. Most studies compare a strict rule with a looser one or none. Direct comparisons of whole-day rules and class-time rules are rare. The Harvard team reported small gains for both kinds of US state law in 2025–26, and called this evidence “suggestive”.",
        {h:"Fair enforcement"},
        "In the Florida district, in-school suspensions of Black boys rose by 30% in the schools most affected by the ban, before discipline rates returned to near their old level. A rule that is written the same way for everyone can affect groups differently.",
        {h:"Still open in December 2026"},
        "Effects on friendship, sleep and life outside school; effects over many years; and results outside high-income countries."
      ]},
     related:["tas-weighing-mixed-studies","tas-arguing-fairly","correlation-causation"],
     read:[{book:"soc", where:"Section 8.2 “Media and Technology in Society”"}],
     sources:[
      {t:"UNESCO, Global Education Monitoring Report: How many countries have phone bans in school?", url:"https://www.unesco.org/gem-report/en/articles/how-many-countries-have-phone-bans-school"},
      {t:"Abrahamsson, S. (2024), Norwegian School of Economics, Discussion Paper 1/2024", url:"https://swopec.hhs.se/nhheco/abs/nhheco2024_001.htm"},
      {t:"Kessel, D., Hardardottir, H. L. and Tyrefors, B. (2020), The impact of banning mobile phones in Swedish secondary schools, Economics of Education Review 77", url:"https://ideas.repec.org/p/hhs/iuiwop/1288.html"},
      {t:"Goodyear, V. and others (2025), SMART Schools study, The Lancet Regional Health – Europe", url:"https://research.birmingham.ac.uk/en/publications/school-phone-policies-and-their-association-with-mental-wellbeing/"},
      {t:"NBER Digest (December 2025), School Cell Phone Bans and Student Achievement", url:"https://www.nber.org/digest/202512/school-cell-phone-bans-and-student-achievement"},
      {t:"Allcott, H. and others (2026), NBER Working Paper 35132", url:"https://www.nber.org/papers/w35132"},
      {t:"Harvard University, Center for Education Policy Research (November 17, 2026), press release", url:"https://cepr.harvard.edu/cell-phone-press-release"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"tas-contested-question", term:"Contested question", def:"A question on which informed people still disagree, because of facts, values or both. “Who should pay for the change?” is one.", codex:"tas-arguing-fairly"},
    {id:"tas-question-card", term:"Question card", def:"Six lines about your question: its words, who decides and who is affected, what both sides agree on, the facts you need, the values in it, and your first opinion.", codex:"tas-arguing-fairly"},
    {id:"tas-evidence-table", term:"Evidence table", def:"A table with one row for each source: what it found, and what it can’t show.", codex:"tas-weighing-mixed-studies"},
    {id:"tas-supporter-test", term:"Supporter test", def:"A check for fairness. Would a thoughtful supporter of the view read your description and say, “Yes, that’s my argument”?", codex:"tas-arguing-fairly"},
    {id:"tas-mind-changer", term:"Mind-changer", def:"A result that you name in advance and agree to take seriously, even if it goes against your claim.", codex:"tas-arguing-fairly"},
    {id:"tas-fairness-rubric", term:"Fairness rubric", def:"A list of points for judging how fairly and clearly someone argues. It never scores the opinion itself.", codex:"tas-arguing-fairly"}
  ]
});
