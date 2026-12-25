/* Articulation · Unit 9 · Explaining and informing */
ICA.addUnit({
  id:"a1u9", track:"a1", n:9, title:"Explaining and informing", icon:"💡",
  blurb:"How to explain things so that other people understand them the first time: at work, at home, in class or in front of a group. You test your own understanding, start from what listeners know, use examples and analogies, walk through a process, say numbers so people remember them, adjust to beginners and experts, use visuals and demonstrations, check understanding and answer questions. The unit ends with a 4-minute informative talk and questions, and you record one short explanation at the start and again at the end.",
  goals:[
    "Test your own understanding before you explain, and build an explanation from a point, steps or parts, an example and a check",
    "Find out what listeners already know, and explain new ideas without jargon they don’t share",
    "Choose examples, analogies and comparisons that fit the listener, and say where an analogy stops working",
    "Explain a process step by step, and give a demonstration that people can follow and repeat",
    "Say numbers and data out loud so that listeners can remember them and know what they mean",
    "Adjust an explanation for beginners, experts and mixed groups, and use a visual without competing with it",
    "Check understanding with open questions and teach-back, and answer questions honestly and briefly"
  ],
  read:[
    {book:"eps", where:"Chapter 12 “Informative Speaking”, Sections 12.1 to 12.4", note:"What an informative speech is, the five types of informative speeches, and how to keep one accurate, clear and interesting."},
    {book:"eps", where:"Chapter 7 “Supporting Your Speech Ideas”, Section 7.2 “Types of Supporting Materials”", note:"Examples, definitions, descriptions and statistics, with advice on choosing examples your audience knows."}
  ],
  checkpoint:["a1u9-q02","a1u9-q08","a1u9-q14","a1u9-q20","a1u9-q26","a1u9-q29","a1u9-q32","a1u9-q38","a1u9-q44","a1u9-q50","a1u9-q56","a1u9-q62"],
  lessons:[
  /* ===================== LESSON 1 · What makes an explanation clear ===================== */
  {id:"a1u9-l1", title:"What makes an explanation clear", minutes:65,
   hook:{q:"In a 2002 study, people rated how well they understood everyday things, such as how a zipper works. Then they wrote a step-by-step explanation and rated their understanding again. What happened to the second rating?", options:["It went up, because writing it out made them feel more sure","It stayed about the same","It went down, because they found gaps they hadn’t noticed","Most people refused to rate themselves a second time"], answer:2,
     reveal:"**It went down.** Leonid Rozenblit and Frank Keil called this the **illusion of explanatory depth**: we feel we understand familiar things much better than we can explain them. This lesson shows how to find your own gaps before you explain something to others, and the four parts that make an explanation clear."},
   goals:[
     "Record a short explanation to compare with at the end of the unit",
     "Tell informing apart from persuading",
     "Test your own understanding before you explain",
     "Build an explanation from four parts: the point, the steps or parts, an example and a check"
   ],
   learn:[
    {h:"Your starting recording", body:[
      {lead:"This unit is about explaining: telling other people how something works, what something means, or how to do something."},
      "Before you learn anything new, record how you explain today. You will do the same task in lesson 11 and compare the two takes. Read the card, then record once, without practicing first.",
      {lab:"speak", task:"a1u9-l1-s0", t:"Starting recording: explain CityCycle", prompt:"Explain CityCycle to a new neighbor who has never used a shared bike, in about 90 seconds, so that they could use it after hearing you once. Say what it is, the pass and its price, how to unlock, ride and return a bike, and how to know the bike is returned. Use the card. Do it once, without practicing first.", seconds:90, textLabel:"Your card", text:"**CityCycle (an imaginary service)**\n\n**What it is:** shared bikes for short trips around the city center. There are 40 stations and about 300 bikes.\n\n**The pass:** buy a monthly pass in the CityCycle app or at any public library: $10 a month. Every ride up to 45 minutes is included. Longer rides cost $2 for each extra 15 minutes.\n\n**To unlock:** at a station, scan the code on the bike with the app, or tap your pass card on the reader. The lock opens and a small light turns green.\n\n**To return:** ride to any station. Push the bike into an empty dock until you hear a click. The light turns red, and the app says “Ride ended”. If a station is full, the app shows the nearest one with space.\n\n**Your listener:** a new neighbor who has never used a shared bike.\n\n**Your task (about 90 seconds):** explain what CityCycle is and how to use it, from the pass to returning the bike.", rubric:["My first sentence said what CityCycle is","The steps came in order: pass, unlock, ride, return","I said the price and the 45-minute limit clearly","I said how to know the bike is returned: the click, the red light or the app message","A newcomer could use CityCycle after hearing me once","The explanation took about 90 seconds (75 to 105)"]},
      "Play your take once. Check off only the points you can really hear. Then keep it and leave it: you will need it in lesson 11."
    ]},
    {h:"Informing is not persuading", body:[
      {lead:"You explain things every day: directions to a visitor, a new rule at work, how to take a medicine, the rules of a card game."},
      "The public-speaking textbook *Exploring Public Speaking* (Barbara Tucker, Kristin Barton and co-authors) defines an [[informative-speech|informative speech]] as one based on facts. It helps people understand something. It does not try to convince them that one thing is better than another, and it does not take sides.",
      {table:[["","Informing","Persuading"],["Goal","Listeners understand","Listeners change a belief or an action"],["Main content","Facts, steps, parts, examples","Claims, reasons, evidence"],["Opinions","Only as someone’s opinion, with the source","Your own position"]]},
      "Informing can still change what people do. After a clear explanation of how to treat a burn, people may treat burns better. But the goal is understanding, not winning. Unit 10 (“Persuasion and rhetoric”) covers persuading.",
      "Facts alone don’t hold attention. The same textbook reminds speakers that listeners are always asking “What’s in it for me?” ([[wiifm|WIIFM]]). Answer that question early: “This will save you a trip to the office.”"
    ]},
    {h:"The illusion of explanatory depth", body:[
      "In 2002, the psychologists Leonid Rozenblit and Frank Keil, at Yale University, published a series of studies in the journal *Cognitive Science*. University students first rated how well they understood everyday devices, on a scale from 1 (very little) to 7 (very well). The devices included a zipper, a flush toilet, a cylinder lock and a sewing machine.",
      "Then each person wrote a step-by-step explanation of how a device works. After that, they rated their understanding again. The ratings went down. They stayed low after a test question, such as “How would you open a cylinder lock without the key?”",
      "Rozenblit and Keil called this the [[illusion-of-explanatory-depth|illusion of explanatory depth]]. Familiar things feel understood, because we see and use them every day. We discover the gaps only when we try to explain how they work.",
      "The illusion was smaller, or absent, for other kinds of knowledge. With simple facts, such as capital cities, ratings fell much less. With step-by-step procedures and with the plots of films, ratings did not fall. The illusion was strongest for explanations of **how something works**: exactly the kind of explanation people often give at work and at home."
    ]},
    {h:"Explain it to yourself first", body:[
      "If familiar things feel understood, the feeling “I know this” is not a good test. A better test is to try. Before you explain something important, do a short self-test:",
      {ol:["**Say it out loud, or write it as steps,** without looking at notes.","**Mark every gap.** Listen for words like “somehow”, “basically” and “it just works”. They often cover a step you can’t explain.","**Ask yourself a “what if” question.** “What happens if the card reader is broken?” If you can’t answer, there is a gap.","**Fill the gaps** from a good source, or from someone who knows.","**Explain it again,** out loud."]},
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="a9a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-soft" x="95" y="10" width="150" height="46" rx="10" stroke-width="2"/><text x="170" y="38" text-anchor="middle">Say it out loud</text><rect class="d-gold" x="200" y="100" width="130" height="46" rx="10" stroke-width="2"/><text x="265" y="128" text-anchor="middle">Mark the gaps</text><rect class="d-rose" x="95" y="192" width="150" height="46" rx="10" stroke-width="2"/><text x="170" y="214" text-anchor="middle">Ask “what if?”</text><rect class="d-sage" x="10" y="100" width="130" height="46" rx="10" stroke-width="2"/><text x="75" y="128" text-anchor="middle">Fill the gaps</text><path class="d-ink" d="M245 40 Q 290 50 275 98" stroke-width="2" fill="none" marker-end="url(#a9a)"/><path class="d-ink" d="M270 148 Q 270 200 248 210" stroke-width="2" fill="none" marker-end="url(#a9a)"/><path class="d-ink" d="M95 214 Q 60 205 70 150" stroke-width="2" fill="none" marker-end="url(#a9a)"/><path class="d-ink" d="M70 98 Q 60 45 93 36" stroke-width="2" fill="none" marker-end="url(#a9a)"/></svg>', alt:"A loop of four boxes with arrows: say it out loud, mark the gaps, ask what if, fill the gaps, and back to say it out loud.", cap:"The self-test is a loop. Go around it until the explanation has no “somehow” left."},
      {tip:"This is also why explaining something to a friend helps you learn it. You find your own gaps while you talk."}
    ]},
    {h:"Your turn 1: test your own understanding", body:[
      {h:"Your turn 1"},
      "Choose one of these everyday things: **how a zipper closes**, **how a refrigerator keeps food cold**, or **how bicycle gears make pedaling easier**.",
      {ol:["Rate your understanding from 1 (very little) to 7 (very well). Write the number in your notes.","Write how it works as numbered steps. Don’t look anything up.","Underline every “somehow”, “basically” or “it just”.","Answer one “what if” question, for example: “What happens if one tooth of the zipper is missing?”","Rate your understanding again."]},
      "There is no single right answer. A model, for the zipper, is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"First rating: 6.\nSteps: 1. The zipper has two rows of small teeth. 2. When I pull the slider up, it **somehow** joins them. 3. When I pull it down, they come apart.\nWhat if one tooth is missing? I’m not sure. **Gap.**\nAfter checking: inside the slider, the two rows come in at an angle. The slider presses each tooth into the space on the tooth opposite, so they lock together. Going down, a small wedge in the slider pushes them apart. If one tooth is missing, the teeth near the gap may not lock, and the zipper can split open there.\nSecond rating: 3 at first. After checking, I can explain it.", label:"Example notes, for the zipper"},
      "Notice step 2. Most people can describe what a zipper **does**. Fewer can describe **how** it does it. That missing middle is the illusion of explanatory depth.",
      "If your rating went down, the test worked. Finding a gap before you explain is much better than finding it in front of your listener."
    ]},
    {h:"Four parts of a clear explanation", body:[
      {lead:"Once you understand something, you need to give it a shape that listeners can follow."},
      "Most clear explanations, from a two-minute answer to a long talk, have four parts:",
      {ol:["**The point.** Answer the listener’s question in one sentence, first. This is a [[point-first|point-first]] opening.","**The steps or the parts,** in an order the listener can follow. Lesson 4 shows how to do this for a process.","**An example.** One concrete case that the listener can picture. Lesson 3 covers examples and analogies.","**A check.** Find out whether the listener understood. Lesson 9 shows how."]},
      {fig:'<svg viewBox="0 0 340 238"><rect class="d-sage" x="10" y="8" width="320" height="48" rx="10" stroke-width="2"/><text x="170" y="30" text-anchor="middle">1 The point</text><text class="s" x="170" y="48" text-anchor="middle">the answer, in one sentence</text><rect class="d-soft" x="10" y="64" width="320" height="48" rx="10" stroke-width="2"/><text x="170" y="86" text-anchor="middle">2 Steps or parts</text><text class="s" x="170" y="104" text-anchor="middle">in an order the listener can follow</text><rect class="d-gold" x="10" y="120" width="320" height="48" rx="10" stroke-width="2"/><text x="170" y="142" text-anchor="middle">3 An example</text><text class="s" x="170" y="160" text-anchor="middle">one case they can picture</text><rect class="d-rose" x="10" y="176" width="320" height="48" rx="10" stroke-width="2"/><text x="170" y="198" text-anchor="middle">4 A check</text><text class="s" x="170" y="216" text-anchor="middle">did it land?</text></svg>', alt:"Four stacked boxes: 1 the point, the answer in one sentence; 2 steps or parts, in an order the listener can follow; 3 an example, one case they can picture; 4 a check, did they understand?", cap:"Point, steps or parts, example, check. The same shape works for a quick answer and for a talk."},
      "Unit 8 (“Planning what you say”) showed how to plan a whole talk around one central idea. In a short spoken explanation, the point does the same job. The *Exploring Public Speaking* authors add three standards for any informative speech: be **accurate**, **clear** and **interesting**."
    ]},
    {h:"An example: Kofi’s first try", body:[
      "Imagine Kofi is showing Sunita, a new colleague, how to claim back money she spent on a work trip. Here is his first try.",
      {ex:"“So, a few years ago we had paper forms, which was a nightmare, and then finance bought this app, and the first version had some problems… Anyway, basically you take a photo, and it somehow goes to your manager, and then at some point you get paid. It’s easy.”", label:"Before"},
      "Sunita hears a history she doesn’t need, two gaps (“somehow”, “at some point”) and “It’s easy”, which can make her feel slow if she has a question."
    ]},
    {h:"An example: Kofi’s second try", body:[
      "Here is Kofi’s second try.",
      {ex:"“You get your money back by sending a photo of the receipt in the expenses app. There are three steps. First, take a photo of the receipt in the app. Second, choose the project code. For you, it’s always 104. Third, press Submit. Your manager approves it, and the money comes with your next paycheck.\nFor example, the taxi you took on Monday: photo, code 104, Submit.\nSo, what code will you choose for your next receipt?”", label:"After"},
      "The second version has a point, three numbered steps, an example from Sunita’s own week and a check that asks her to use the information. It is also shorter."
    ]},
    {h:"Your turn 2: label the parts", body:[
      {h:"Your turn 2"},
      "Imagine a librarian, Mr. Haddad, explaining holds to a student. In your notes, label each sentence **P** (point), **S** (step or part), **E** (example) or **C** (check).",
      {ol:["“A hold is a way to reserve a book that someone else has borrowed.”","“You ask for it on the library website or at the desk.”","“When the book comes back, we keep it for you on the hold shelf for seven days.”","“We send you a text when it’s ready.”","“Last week, a student put a hold on a cookbook, got a text on Tuesday, and picked it up the same day.”","“So, what would you do if the book you want is checked out right now?”"]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {ol:["P: it answers “What is a hold?” in one sentence.","S: this is the first step.","S: this is what the library does next.","S: this says how the student knows the book is ready.","E: this is one specific case the student can picture.","C: the student has to use the information to answer."]},
      "Mr. Haddad’s check does not ask “Do you understand?” It asks the student to use what they heard. Lesson 9 explains why that works better."
    ]},
    {h:"Your turn 3: the rice cooker", body:[
      {h:"Your turn 3"},
      "Read the card, then explain it out loud with the four parts.",
      {lab:"speak", task:"a1u9-l1-s1", t:"Your turn 3: how a rice cooker knows", prompt:"In about 60 seconds, explain to a friend how a simple rice cooker knows the rice is done. Use the four parts: the point first, then the steps in order, one example or comparison, and a check question at the end.", seconds:60, textLabel:"Your card", text:"**How a simple rice cooker knows the rice is done**\n\n**The point:** it watches the temperature, not the clock.\n\n**The steps:** while water boils, it stays at about 100 °C (212 °F) at sea level, and the bottom of the pot stays at about that temperature too. When the rice has absorbed the water and the rest has boiled away, the bottom of the pot gets hotter than 100 °C. A sensor under the pot notices this rise and switches the cooker to “keep warm”.\n\n**A comparison:** a pot of soup on a stove starts to burn only when the liquid is gone.\n\n**Note:** many newer cookers also use a small computer chip and more sensors. This card describes the simple kind.", rubric:["My first sentence gave the point: it watches the temperature, not the clock","I gave the steps in order: water at 100 °C, water gone, hotter, sensor switches","I used one example or comparison","I ended with a check question","The explanation took about 60 seconds"], model:"A simple rice cooker doesn’t use a timer. It watches the temperature of the pot."},
      "Play it back. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“A simple rice cooker doesn’t use a timer. It watches the temperature of the pot. Here’s how. While there’s water in the pot, the water boils at about a hundred degrees, and the bottom of the pot stays at about a hundred too. When the rice has soaked up the water and the rest has boiled away, there’s nothing to keep it at a hundred, so the bottom gets hotter. A sensor under the pot notices that jump and switches to keep warm. It’s like soup on the stove: it only starts to burn when the liquid is gone. So, why do you think the cooker switches off later when you add more water?”", label:"Model answer (about 60 seconds)"},
      "Your words will be different. Check your take against the rubric, not against this model. If the steps felt hard to say, that is the self-test from earlier in this lesson: practice the middle step until it has no “somehow” left."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting with the history","Start with the point: the answer to their question"],["Trusting the feeling “I know this”","Explain it to yourself first and mark the gaps"],["“Somehow”, “basically”, “it just works”","Fill the gap, or say honestly what you don’t know"],["“It’s easy”","Say how many steps there are"],["Ending with “OK?”","End with a check that asks them to use it"]]}
    ]},
    {h:"Key words", body:[
      {terms:["informative-speech","wiifm","illusion-of-explanatory-depth","point-first"]}
    ]}
   ],
   try:[
    {id:"a1u9-l1-x1", after:1, type:"sort", q:"Is each talk mainly informing or mainly persuading?", buckets:["Informing","Persuading"], items:[
      {t:"How to renew a passport online", b:0, why:"The talk explains the steps and doesn’t ask anyone to change their mind."},
      {t:"Why everyone should cycle to work", b:1, why:"When speakers say “should,” they have an opinion and want listeners to accept it."},
      {t:"How the new bus fare zones work", b:0, why:"The talk explains a system so that people can use it."},
      {t:"Why our club should buy a new boat", b:1, why:"The speaker wants the club to choose one thing, so this is persuading."},
      {t:"The three types of visa for students", b:0, why:"The talk describes three categories and doesn’t say that one of them is better."},
      {t:"The best phone you can buy this year", b:1, why:"“Best” is an opinion, and the speaker wants you to share it."}]},
    {id:"a1u9-l1-x2", after:2, type:"mcq", q:"In Rozenblit and Keil’s studies, people rated how well they understood a device, then explained it step by step. What happened to their ratings?", options:[
      {t:"They rated their understanding higher", why:"The opposite happened. Writing the explanation showed people what they didn’t know."},
      {t:"They rated their understanding lower", ok:true, why:"The devices felt familiar, but when people tried to explain them, they noticed the gaps in their knowledge."},
      {t:"Their rating did not change", why:"With devices, people’s ratings went down after they explained them."},
      {t:"They refused to rate a second time", why:"People did rate themselves again. The studies report new ratings after each step."}]},
    {id:"a1u9-l1-x3", after:2, type:"mcq", q:"In Rozenblit and Keil’s studies, people rated their understanding, explained, and rated it again. For which of these did the ratings not drop?", options:[
      {t:"How a flush toilet works", why:"The flush toilet was one of the clearest cases where people thought they knew more than they did."},
      {t:"How a cylinder lock works", why:"The ratings for the lock did drop, especially after people were asked how to open it without a key."},
      {t:"The plot of a film they had seen", ok:true, why:"For stories, like the plots of films, the ratings didn’t fall after people explained them."},
      {t:"How a zipper works", why:"The ratings for the zipper dropped too."}]},
    {id:"a1u9-l1-x4", after:3, type:"mcq", q:"Amaya will explain the office’s new phone system to her team tomorrow. She uses it every day and feels sure she knows it. What is the best test of her understanding?", options:[
      {t:"Read the user guide again, from start to finish, the night before", why:"When you read something again, it feels as if you understand it, but you don’t see what’s missing."},
      {t:"Ask herself if it feels familiar", why:"The phone system feels familiar because Amaya uses it every day. That feeling is what misleads people."},
      {t:"Explain it out loud, step by step, and mark each “somehow”", ok:true, why:"When Amaya tries to explain each step, she’ll notice the ones that she can’t explain."},
      {t:"Make her slides first", why:"Slides can hide what Amaya doesn’t know. She has to try explaining without any help."}]},
    {id:"a1u9-l1-x5", after:6, type:"order", q:"Put the four parts of a clear explanation in their usual order.", items:[
      {t:"The point: the answer in one sentence", why:"When listeners hear the point first, they know what the rest is for."},
      {t:"The steps or parts", why:"The steps or parts explain the point, in an order that the listener can follow."},
      {t:"An example", why:"After the steps, an example shows the listener what they look like in real life."},
      {t:"A check", why:"At the end, the check shows you if the listener has understood."}]},
    {id:"a1u9-l1-x6", after:6, type:"mcq", q:"A visitor asks Tariq, “How do I get to the hospital from here?” Which first sentence is point-first?", options:[
      {t:"“Well, it depends a bit on the traffic, and on which bus comes first at this time of day.”", why:"The visitor still doesn’t know how to get there after this sentence."},
      {t:"“Take the number 7 bus from across the street; it stops at the hospital door.”", ok:true, why:"The visitor gets the answer in one sentence, and Tariq can add details later."},
      {t:"“The hospital was built in the 1980s, so it’s a bit out of town.”", why:"The visitor didn’t ask about the history of the hospital."},
      {t:"“Have you been in this city long?”", why:"The answer might help later, but the visitor still doesn’t know the way."}]},
    {id:"a1u9-l1-x7", after:8, type:"spot", q:"Tap the parts that make this explanation of a staff discount harder to follow.", ask:"makes it harder to follow", parts:[
      {t:"“So, back in 2019 the company tried a points card,", flag:true, why:"The listener didn’t ask what happened in 2019. Start with the point."},
      " ",{t:"but that didn’t work out.", flag:true, why:"This is still about the past, and the listener is waiting for the answer."},
      " ",{t:"Now you get 15% off in all our stores.", flag:false, why:"The listener wants to know this most of all, so it should come first."},
      " ",{t:"You show your staff card at the checkout,", flag:false, why:"This step is clear, because the listener knows what to do and where."},
      " ",{t:"and basically it somehow goes on your account.", flag:true, why:"With “basically … somehow,” the speaker hides a step that they can’t explain."},
      " ",{t:"It’s easy.”", flag:true, why:"“It’s easy” doesn’t tell listeners anything, and someone with a question may feel slow."}]},
    {id:"a1u9-l1-x8", after:13, type:"mcq", q:"Renata explains a new parking rule to her neighbors and ends with “OK?” Everyone nods. Two days later, several park in the wrong place. What should she change next time?", options:[
      {t:"Speak more slowly and say “OK?” twice", why:"People also nod when they haven’t understood, however slowly you say “OK?”"},
      {t:"End with a check that asks them to use the rule", ok:true, why:"If Renata asks, “So where would you park on a Sunday?”, she can hear who understood."},
      {t:"Give the history of the rule first", why:"If the history comes first, the rule is even harder to follow."},
      {t:"Print the rule on a notice instead", why:"A printout can help, but Renata still won’t know if people have understood it."}]}
   ],
   apply:{intro:"Use the four parts the next time you explain something in real life: at work, at home or to a friend. You can do this at any time this week and come back to the lesson later.",
    tasks:[
     {t:"Self-test, then explain", how:[
       "Choose one thing you will explain soon anyway: a task at work, a household routine, a game, a phone setting.",
       "Before you explain it, say it to yourself out loud and mark any “somehow” or “basically”. Fill the gaps.",
       "Explain it with the four parts: point, steps or parts, example, check.",
       "Afterward, write a few words about how it went. Don’t write names or private details."],
      write:"What I explained (a short label)… A gap I found in the self-test… My point sentence… My check question… What the listener said or asked…"}],
    proof:"A starting recording, a self-test with your gaps marked, and one real explanation built from the four parts."},
   read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.1 “What is an Informative Speech?”", note:"Facts versus opinions, and why an informative speech still needs to answer “What’s in it for me?”"}]
  },
  /* ===================== LESSON 2 · What the listener already knows ===================== */
  {id:"a1u9-l2", title:"What the listener already knows", minutes:60,
   hook:{q:"In a study at Stanford University, one person tapped the rhythm of a well-known song on a table, and another person tried to name the song. The tappers expected listeners to get about half of the songs. Out of 120 songs, how many did listeners name?", options:["About 60","About 30","About 10","3"], answer:3,
     reveal:"**Only 3 out of 120.** The tappers could hear the tune in their heads, so the taps sounded clear to them. The listeners heard only knocking. This is the **curse of knowledge**: once you know something, it is hard to imagine not knowing it. This lesson shows how to find out what your listeners know and how to start from there."},
   goals:[
     "Explain the curse of knowledge and notice its signs in your own speech",
     "Find out what listeners already know, before and during an explanation",
     "Start new information from something the listener already knows",
     "Swap, define or skip jargon, without talking down to people"
   ],
   learn:[
    {h:"Tappers and listeners", body:[
      {lead:"You know your topic. Your listener doesn’t. That difference is harder to see than it sounds."},
      "In a study for her doctorate at Stanford University (1990), Elizabeth Newton put people in pairs. One person, the tapper, chose a well-known song and tapped its rhythm on a table. The other person, the listener, tried to name the song.",
      "Before they heard the answers, the tappers guessed that listeners would name about half of the songs. Out of 120 songs, the listeners named 3.",
      "Why the gap? While tapping, the tappers heard the melody in their heads. To them, the taps were obviously the song. The listeners heard only a series of knocks. Chip and Dan Heath retold this study in their book *Made to Stick* (2007) as a picture of how experts lose touch with beginners.",
      {fig:'<svg viewBox="0 0 340 210"><rect class="d-sage" x="10" y="10" width="150" height="150" rx="12" stroke-width="2"/><text x="85" y="36" text-anchor="middle">The tapper</text><text x="85" y="70" text-anchor="middle">♪ ♫ ♪ ♫</text><text class="s" x="85" y="92" text-anchor="middle">hears the tune</text><text x="85" y="122" text-anchor="middle">+ tap tap tap</text><rect class="d-soft" x="180" y="10" width="150" height="150" rx="12" stroke-width="2"/><text x="255" y="36" text-anchor="middle">The listener</text><text x="255" y="70" text-anchor="middle">? ? ?</text><text class="s" x="255" y="92" text-anchor="middle">hears no tune</text><text x="255" y="122" text-anchor="middle">tap tap tap</text><text class="s" x="170" y="190" text-anchor="middle">Same taps. Different knowledge.</text></svg>', alt:"Two boxes. The tapper hears the tune plus the taps. The listener hears only taps, with question marks.", cap:"Your knowledge fills the gaps for you, but not for your listener."}
    ]},
    {h:"The curse of knowledge", body:[
      "The economists Colin Camerer, George Loewenstein and Martin Weber gave this effect a name in 1989: the [[curse-of-knowledge|curse of knowledge]]. Once you know something, it is hard to imagine not knowing it, and hard to predict what others will find difficult.",
      "Being an expert doesn’t protect you. It makes the problem larger, because more things feel obvious. Here are common signs of it in speech:",
      {list:["**Words from your world:** technical terms, abbreviations, names of internal tools.","**Missing steps:** you skip a step because it feels too obvious to mention.","**Small words that judge:** “obviously”, “as you know”, “you just…”, “it’s simple”.","**Speed on the familiar parts:** you rush the parts you know best, which are often the parts the listener knows least.","**Examples from your own world** that the listener has never seen."]},
      {tip:"You can’t switch the curse off by trying harder to imagine. It is more reliable to ask, and to watch how people react."}
    ]},
    {h:"Find out what they know", body:[
      "Unit 8 (“Planning what you say”) showed how to think about your audience before a talk. For an explanation, you can also find out on the spot, with a [[level-check|level check]]: one short, specific question before you start.",
      {table:[["Vague","Specific"],["“Do you know about computers?”","“Have you set up two-step login on your phone before?”"],["“Are you familiar with budgets?”","“Have you ever made a budget in a spreadsheet?”"],["“Any experience with this?”","“Have you used a shared calendar at work?”"]]},
      "A specific question gets a useful answer. A vague one often gets a polite “Yes, a bit.”",
      "Make “no” an easy answer. In many groups, people don’t like to admit what they don’t know, especially in front of others or to someone senior. “Most people haven’t used this yet. Have you?” makes “no” sound normal. With a group, you can ask for a show of hands, or ask people to write one line in the chat.",
      "Keep watching while you talk. A frown, a pause before a nod, or a question about something you already covered can be signs to slow down. Unit 5 (“Body, face and space”) warned against reading too much into one signal, so check with a question instead of guessing."
    ]},
    {h:"Start from what they know", body:[
      "People understand new information by connecting it to what they already know. So start from something familiar, then add the new part. Writers call this [[given-new|given-to-new order]]; it works out loud too.",
      "Ji-woo explains a health-insurance deductible to her cousin Mateus, who has just started his first job with health insurance in the US.",
      {ex:"“Your plan has a five-hundred-dollar deductible, then twenty percent coinsurance up to the out-of-pocket max.”", label:"Before: from the expert’s side"},
      {ex:"“You know that when you go to the doctor, someone has to pay the bill. With your plan, you pay the first five hundred dollars of your medical bills each year yourself. That amount is called the **deductible**. After that, the plan pays most of each bill, and you pay a smaller share, for example twenty percent. Every plan is different, so check the numbers in your own plan’s papers.”", label:"After: from what he knows"},
      "The second version starts with something Mateus knows (a bill), adds one new idea at a time, and gives the term **after** the idea, not before. It is longer, but he only needs to hear it once."
    ]},
    {h:"Jargon: swap it, define it or skip it", body:[
      "[[jargon|Jargon]] means words that a group uses among themselves and outsiders don’t share. Inside the group it is useful: it is short and exact. Outside the group it blocks understanding. For each term, you have three choices:",
      {list:["**Swap it** for an everyday word, if the listener won’t need the term again. For example, say “when it will arrive” instead of “ETA”.","**Define it once,** in plain words, if the listener will need it later, for example to read a form or talk to a doctor. Then use the same word every time.","**Skip it,** if it adds nothing for this listener."]},
      "Two more habits help:",
      {list:["**Say an abbreviation in full the first time:** “the HR team, human resources, ...”.","**Don’t switch words.** If you say “deductible”, keep saying “deductible”. Changing to “the amount you pay first” or “your share” halfway makes the listener wonder if it is a new thing."]},
      {key:"Assume the listener is intelligent. Don’t assume they know your words."}
    ]},
    {h:"Your turn 1: find the jargon", body:[
      {h:"Your turn 1"},
      "Wen, from the IT team, helps a new employee on her first day. In your notes, list every word or phrase she might not know. Then rewrite Wen’s explanation in plain words, from what the employee knows.",
      {ex:"“OK, so just SSO into the portal, and MFA will push to your authenticator. If it times out, clear your cache and retry. Obviously, don’t share your creds.”", label:"Wen’s explanation"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** Possible jargon: **SSO**, **portal**, **MFA**, **push**, **authenticator**, **times out**, **cache**, **creds**. “Just” and “obviously” are signs of the curse of knowledge too.",
      {ex:"“You’ll use one password for all the company systems. Here’s how to log in. Open the staff website and type your work email and password. Then your phone will show a message from the login app, asking if it’s you. Tap Yes. That second check is called two-step login, and it protects your account if someone learns your password. If the page stops loading while you wait, clear the browser’s saved files. I’ll show you where that button is. Then try again. And please never tell anyone your password, even someone from IT.”", label:"Model rewrite"},
      "Your version may keep a term like “two-step login” if the employee will see it again. That is fine, as long as you explain it once."
    ]},
    {h:"Don’t overcorrect", body:[
      "The opposite mistake is talking down: speaking very slowly, explaining things people know well, or using a tone you would use with a small child. Listeners notice it, and it can feel insulting.",
      {list:["**Explain the idea, not every word.** Most adults know “bill”, “each year” and “share”.","**Keep a normal pace and tone.** Slow down for new terms and numbers, not for everything.","**Don’t remove the real term** when the listener will need it: a patient may need to say “deductible” on the phone later. Teach it.","**Speaking with someone who uses English as a second language** calls for clarity, not childish words. They may know the topic better than you."]},
      "If you are not sure, ask: “Would it help if I explained how the deductible works, or do you know that part already?”"
    ]},
    {h:"Your turn 2: explain a term from your world", body:[
      {h:"Your turn 2"},
      {lab:"speak", task:"a1u9-l2-s1", t:"Your turn 2: a term from your world", prompt:"Choose a term from your work, studies or hobby that outsiders don’t know. In about 45 seconds, explain it to a newcomer. Start with a short level-check question, then pause for a moment, as if they answer. Start from something they know, define the term in plain words, give one example, and use the term once more at the end.", seconds:45, textLabel:"Your card", text:"**Choose one term** from your work, studies or hobby. If you can’t think of one, use one of these: **“triage”** (in a hospital), **“offside”** (in soccer), **“a backup”** (on a computer), **“proofing”** (in baking bread).\n\n**Say, in about 45 seconds:**\n\n1. A short level-check question, for example “Have you ever…?” Then pause for a moment, as if they answer.\n\n2. Something the listener already knows.\n\n3. The term, defined in plain words.\n\n4. One example.\n\n5. The term once more, at the end.", rubric:["I started with a short, specific level-check question","I started the explanation from something the listener already knows","I defined the term in plain words","I gave one example","I used the term once more at the end"], model:"Have you ever waited in a hospital emergency room? Then you’ve seen triage, even if you didn’t know the word."},
      "Play it back as if you were the newcomer. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“Have you ever waited in a hospital emergency room? (pause) You probably noticed that some people who came after you were seen first. That’s not because they were more important. When you arrive, a nurse checks how serious your problem is: breathing, bleeding, pain. Then the people in the most danger are seen first. That sorting is called **triage**. For example, someone with chest pain goes before someone with a sprained ankle, even if the ankle arrived first. So next time you’re waiting, you’ll know it’s triage at work.”", label:"Model answer (about 45 seconds)"},
      "Notice the order: a question, something familiar (waiting), the idea in plain words, the term, an example, and the term again. The term arrives after the idea, so it has something to attach to."
    ]},
    {h:"Your turn 3: rewrite for one listener", body:[
      {h:"Your turn 3"},
      "Rewrite each sentence for the listener named. Start from what they know, and swap, define or skip each term.",
      {ol:["For a new volunteer at a food bank: “Log your hours in the VMS and check the SOP before your first shift.”","For a parent at a school meeting: “Your child’s formative assessments show progress against the benchmarks.”","For a neighbor: “The HOA approved a special assessment for the roof.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answers to Your turn 3.** Other good versions are possible.",
      {ol:["“Each time you volunteer, write down your hours on the volunteer website. Before your first shift, please read the one-page guide on how we do things here. You’ll find it on the same website.”","“During the year, teachers give small tests and tasks that don’t count toward a grade. They show what your child can already do and what needs more practice. Your child is moving closer to the goals for this grade.”","“The homeowners’ association, the group that runs our building, has agreed that every owner will pay an extra one-time fee to fix the roof.”"]},
      "In 1, “SOP” (standard operating procedure) was swapped for “guide”. In 3, “homeowners’ association” was defined, because the neighbor will meet the term again."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Assuming the listener knows your words","Ask a specific level-check question"],["“Obviously”, “as you know”, “just”","Say the step, without the judging word"],["Giving the term first, then the idea","Give the idea first, then its name"],["Switching between two words for one thing","Choose one word and keep it"],["Talking down: very slow, very simple","Keep a normal pace; slow down only for new terms and numbers"]]}
    ]},
    {h:"Key words", body:[
      {terms:["curse-of-knowledge","level-check","jargon"]}
    ]}
   ],
   try:[
    {id:"a1u9-l2-x1", after:0, type:"mcq", q:"In Newton’s study, people tapped the rhythm of well-known songs and expected listeners to name many of them. Why did the tappers expect this?", options:[
      {t:"They chose very easy songs", why:"The songs were well known; the listeners still named only 3 of 120."},
      {t:"They heard the tune in their heads while they tapped", ok:true, why:"The tappers added the melody in their heads without noticing, so the taps sounded clear to them."},
      {t:"They tapped faster than the listeners could follow", why:"The study doesn’t explain the result with the speed of the tapping."},
      {t:"They had been told that most people do well", why:"The study doesn’t report anything like this. The tappers made their own guess."}]},
    {id:"a1u9-l2-x2", after:1, type:"spot", q:"A manager explains a new form to his team. Tap the signs of the curse of knowledge.", ask:"a sign of the curse of knowledge", parts:[
      {t:"“As you know, the PO process changed,", flag:true, why:"Maybe the team doesn’t know, although he says “As you know.” He also doesn’t explain what “PO” means."},
      " ",{t:"so now you fill in this form", flag:false, why:"The team knows what to do in this step, so it’s clear."},
      " ",{t:"before you order anything over $200.", flag:false, why:"The rule is clear, and it gives a number."},
      " ",{t:"Obviously, you just route it through Ops.", flag:true, why:"“Obviously” and “just” can make people feel stupid. “Route it through Ops” is team jargon, and it skips some steps."},
      " ",{t:"Your manager signs it within two days.”", flag:false, why:"The team learns who does this step and how long it takes."}]},
    {id:"a1u9-l2-x3", after:2, type:"mcq", q:"Before explaining how to send money with a phone app, which level-check question is most useful?", options:[
      {t:"“Are you good with technology, generally speaking, or not so much?”", why:"Most people would answer “a bit,” and that doesn’t tell you much."},
      {t:"“Have you ever paid someone with an app on your phone?”", ok:true, why:"The question is about one specific thing, so the answer tells you where to start."},
      {t:"“You know how this works, right?”", why:"Most people will politely say yes, because it’s hard to say no to this question."},
      {t:"“Do you understand banking?”", why:"It is vague, and it may sound like a test."}]},
    {id:"a1u9-l2-x4", after:2, type:"mcq", q:"Aliyu will train a mixed group of new staff, and some may not want to admit what they don’t know. How should he ask what they know?", options:[
      {t:"Ask each person, one by one, in front of the group, to say what they know", why:"It’s even harder to say “I don’t know” when everyone is listening."},
      {t:"Skip the question and start at the expert level, so that nobody is offended", why:"The beginners would get lost, and Aliyu wants to prevent that with his question."},
      {t:"Make “no” sound normal: “Most people haven’t used this yet. Have you?”", ok:true, why:"People hear that it’s normal not to know this, so it’s easier for them to answer honestly."},
      {t:"Ask “Is anyone here a complete beginner?”", why:"In a group, it can be embarrassing to say that you’re a “complete beginner.”"}]},
    {id:"a1u9-l2-x5", after:3, type:"mcq", q:"Which explanation of a “phishing email” starts from what the listener knows?", options:[
      {t:"“Phishing is a social-engineering attack that uses spoofed messages to harvest credentials.”", why:"The explanation starts with expert terms and then adds even more of them."},
      {t:"“You know those letters that look like they’re from your bank but ask for your password? Emails like that are called phishing.”", ok:true, why:"The listener knows letters like that. The new word only comes after they’ve understood the idea."},
      {t:"“Phishing comes from the word ‘fishing’, with a ph.”", why:"It’s interesting where the word comes from, but the listener still doesn’t know what phishing is."},
      {t:"“Phishing is when, basically, people try to get your stuff.”", why:"“Basically” and “your stuff” are too vague, so the listener doesn’t get a clear idea."}]},
    {id:"a1u9-l2-x6", after:4, type:"match", q:"Match each piece of jargon to a plain version you could say instead.", pairs:[
      ["ETA","When it will arrive","If the listener won’t need the abbreviation, you can use this everyday phrase."],
      ["Out of office","Away from work, not answering messages","The phrase is common at work, but these words are easier to understand."],
      ["Onboarding","The first weeks of training for new staff","The plain version describes what happens in those weeks."],
      ["Deadline extension","More time to finish","“More time” means the same thing, and everybody knows these words."]]},
    {id:"a1u9-l2-x7", after:4, type:"mcq", q:"A pharmacist explains “generic medicine” to a customer, who will see the word on future prescriptions. What should she do with the term?", options:[
      {t:"Avoid it completely and say “the cheaper one”", why:"The customer will see the term on future prescriptions, so it doesn’t help to hide it."},
      {t:"Define it once in plain words, then keep using it", ok:true, why:"The customer will need this word again. Explain it, and use the same word every time."},
      {t:"Use it without explaining, because it is printed on the box anyway", why:"The customer can read the word on the box and still not know what it means."},
      {t:"Switch between “generic”, “copy” and “unbranded” so it is clear", why:"If the pharmacist uses three words, the customer may think that they’re three different things."}]},
    {id:"a1u9-l2-x8", after:7, type:"mcq", q:"Lena explains a train schedule to a visitor who speaks English as a second language. Which approach fits this lesson?", options:[
      {t:"Speak very slowly and use only very short, simple words, like with a child", why:"The visitor isn’t a child. They need a clear explanation, not childish words."},
      {t:"Keep a normal pace and tone, slower for the times and platform numbers", ok:true, why:"Lena should slow down for new and exact details, but not for everything."},
      {t:"Speak louder", why:"Speaking louder doesn’t help the visitor understand, and it can sound rude."},
      {t:"Use as many travel terms as possible, so the visitor learns them", why:"Lena should use only the terms that the visitor will need, and explain them."}]}
   ],
   apply:{intro:"Notice the curse of knowledge this week, in yourself and in others. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Your own jargon list", how:[
       "Think about your work, studies or a hobby. Write down five words that you use every day and a newcomer might not know.",
       "For each one, decide: swap, define or skip. Write a plain version or a one-sentence definition.",
       "The next time you explain something to a newcomer, start with a specific level-check question, and use your plain versions.",
       "Afterward, write a few words about how it went. Don’t write names or private details."],
      write:"My five words… Swap, define or skip… My level-check question… What happened when I used it…"}],
    proof:"A list of your own jargon with plain versions, and one explanation that started with a level check."},
   read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.4 “Guidelines for Preparing an Informative Speech”", note:"Read the part “Keep in Mind Audience Diversity”: information that is too complex or too simple loses listeners."}]
  },
  /* ===================== LESSON 3 · Examples, analogies and comparisons ===================== */
  {id:"a1u9-l3", title:"Examples, analogies and comparisons", minutes:65,
   hook:{q:"In a classic 1980 study, people first read a story about an army that captured a fortress by splitting up and attacking from many sides at once. Then they got a medical problem with the same kind of solution. What happened?", options:["Almost everyone used the army story at once","Many people used the story only after they were told it might help","Nobody could solve the medical problem, even with a hint","The story made people worse at the problem"], answer:1,
     reveal:"**Many used it only when told to.** Mary Gick and Keith Holyoak found that people often don’t notice that a story fits a new problem. When they were told to use the story, many more solved it. For speakers, the message is clear: when you use an analogy, say how it connects. This lesson shows how to choose examples, analogies and comparisons, and how to say them so that listeners make the link."},
   goals:[
     "Choose a concrete example that your listener can picture",
     "Use examples and non-examples to show where an idea stops",
     "Build an analogy: say what matches and where it breaks",
     "Choose analogies and comparisons that your listeners know"
   ],
   learn:[
    {h:"One good example", body:[
      {lead:"An abstract sentence is easy to say and hard to picture. An example gives the listener something to hold."},
      {ex:"Abstract: “The new scheduling app improves efficiency.”\nConcrete: “Last week, Hamid swapped a shift with Lucy in two taps. Before, that took three emails and a phone call.”", label:"Abstract or concrete?"},
      "The authors of *Exploring Public Speaking* describe examples as short, concrete cases that give listeners a reference point. They give two warnings:",
      {list:["**What is an example to you may not be an example to your audience.** A television show from twenty years ago, or a soccer star, means nothing to someone who has never seen them.","**One good example is better than several weak ones.**"]},
      "A good example is **specific** (a person, a day, a number), **quick to picture**, and **typical**: it shows the normal case, not a rare one."
    ]},
    {h:"Examples and non-examples", body:[
      "An example shows what something is. A [[non-example]] shows what it is not. Used together, they show where the idea stops.",
      {ex:"Idea: a renewable energy source, one that nature refills in a human lifetime.\nExamples: sunlight, wind, the flow of rivers.\nNon-example: natural gas. It comes from nature too, but it formed over millions of years, and once we burn it, it is gone.", label:"Example: renewable energy"},
      "The best non-example is a **near miss**: something that looks like the idea but isn’t. Natural gas is a good non-example because it is natural, which is what many people confuse with renewable.",
      "Vary your examples, too. If every example of “renewable” is a solar panel, listeners may think renewable means solar. Sunlight, wind and rivers look different but share the same feature."
    ]},
    {h:"How analogies work", body:[
      "An [[analogy]] explains something new by pointing to something familiar that works in a similar way. “The heart is a pump” is an analogy. It helps because the listener already knows how a pump works.",
      "The psychologist Dedre Gentner, in her structure-mapping theory (1983), explained what makes an analogy useful. What should carry over is the **relationships**: what pushes what, what causes what. How things **look** doesn’t matter. A heart doesn’t look like a garden pump. But in both, something squeezes, and liquid is pushed through pipes in one direction.",
      {table:[["A pump","The heart"],["A chamber that squeezes","The heart muscle contracts"],["Pushes water through pipes","Pushes blood through blood vessels"],["Valves stop water flowing back","Heart valves stop blood flowing back"]]},
      "Each row is a relationship that is true on both sides. That is the [[analogy-mapping|mapping]]: the list of parts that match."
    ]},
    {h:"Say the mapping out loud", body:[
      "In the study in the opening question, Mary Gick and Keith Holyoak (1980) gave people a medical problem: how to destroy a tumor with rays that would also harm healthy tissue on the way. Some first read a story about an army that split up and attacked a fortress from many roads at once. The medical problem has the same kind of solution: many weak rays from different sides, meeting at the tumor.",
      "Many people solved it with the story when they were told to use it. Far fewer did when they were not told. The connection was there, but they didn’t see it.",
      "Your listeners are in the same position. So don’t just say “It’s like a pump” and move on. Say which parts match:",
      {ex:"“The heart works like a pump. A pump squeezes and pushes water through pipes. In the same way, the heart muscle squeezes and pushes blood through your blood vessels. And just as a pump has valves so that water can’t flow back, the heart has valves so that blood only goes one way.”", label:"An analogy with its mapping said out loud"},
      "Useful phrases: “In the same way, …”, “Just as …, so …”, “The X is like the Y.”"
    ]},
    {h:"Say where it breaks", body:[
      "Every analogy stops working somewhere. If you don’t say where, listeners may carry over the wrong parts. Name the [[analogy-limit|limit]] in one sentence.",
      {ex:"“A computer’s memory is like your desk, and its storage is like a filing cabinet. On the desk, you keep only what you are working on right now. It’s small, but everything is within reach. The cabinet holds everything, but it takes longer to find things. When you open a file, the computer takes a copy from the cabinet and puts it on the desk.\nHere’s where the comparison breaks: when you switch off the computer, the desk is cleared completely. Anything you didn’t save to the cabinet is gone. A real desk doesn’t do that.”", label:"Example: memory and storage"},
      "The limit sentence is the most useful part of this example, because it explains why you lose unsaved work. “Unlike a…” and “Here’s where the comparison breaks…” are good ways to start it.",
      {fig:'<svg viewBox="0 0 340 230"><rect class="d-gold" x="10" y="10" width="140" height="50" rx="10" stroke-width="2"/><text x="80" y="40" text-anchor="middle">Familiar thing</text><rect class="d-sage" x="190" y="10" width="140" height="50" rx="10" stroke-width="2"/><text x="260" y="40" text-anchor="middle">New idea</text><path class="d-ink" d="M150 80 H190 M150 105 H190 M150 130 H190" stroke-width="2"/><text class="s" x="80" y="84" text-anchor="middle">part A</text><text class="s" x="260" y="84" text-anchor="middle">part A</text><text class="s" x="80" y="109" text-anchor="middle">part B</text><text class="s" x="260" y="109" text-anchor="middle">part B</text><text class="s" x="80" y="134" text-anchor="middle">part C</text><text class="s" x="260" y="134" text-anchor="middle">part C</text><rect class="d-rose" x="10" y="160" width="320" height="56" rx="10" stroke-width="2"/><text x="170" y="184" text-anchor="middle">The limit: where it breaks</text><text class="s" x="170" y="204" text-anchor="middle">“Unlike a desk, …”</text></svg>', alt:"Two boxes, a familiar thing and a new idea, with lines joining parts A, B and C on each side. Below them, a box: the limit, where it breaks, unlike a desk.", cap:"An analogy has three parts: the familiar thing, the mapping, and the limit."}
    ]},
    {h:"Your turn 1: map and break", body:[
      {h:"Your turn 1"},
      "For each analogy, write in your notes **one thing that matches** and **one place where it breaks**.",
      {ol:["“A firewall is like a security guard at the door of a building.”","“A budget is like a map for your money.”","“The immune system’s memory is like a list of wanted posters.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** Other good answers are possible.",
      {ol:["**Matches:** both check what comes in and stop what isn’t allowed. **Breaks:** a guard can use judgment about a new face; a firewall follows rules that people set, and it doesn’t stop a problem that is already inside.","**Matches:** both show where you plan to go and help you notice when you go off the route. **Breaks:** a map shows roads that exist; a budget is a plan you make, and you can change it.","**Matches:** after an infection or a vaccine, the body keeps a record of the germ’s features and can react faster next time, like guards with a poster. **Breaks:** germs can change their features, so the body may not recognize a changed one, as with new flu viruses each year."]},
      "If your limit sentence felt hard to write, that is normal. It often needs the most thought, and it is often the part that prevents a misunderstanding."
    ]},
    {h:"Choose analogies your listeners know", body:[
      "An analogy only works if the listener knows the familiar side well. That depends on age, place, work and culture.",
      {list:["**Sports analogies are risky with mixed groups.** “A home run” or “a hat trick” is clear only to people who follow those sports.","**Weather and seasons differ.** “Like the first snow” means nothing in places where it doesn’t snow.","**Shared, everyday experiences are safer:** cooking, traffic, waiting in line, water in pipes, a library, a phone battery."]},
      "Comparisons of size work the same way. “About the size of a basketball court” or “a ten-minute walk” helps only if the listener knows the thing you compare to. Lesson 5 shows how to do this with numbers.",
      {tip:"If you’re not sure the listener knows your analogy, offer two: “It’s like a relay race, or like passing buckets of water along a line.”"}
    ]},
    {h:"Your turn 2: the traffic jam with no accident", body:[
      {h:"Your turn 2"},
      {lab:"speak", task:"a1u9-l3-s1", t:"Your turn 2: a jam with no accident", prompt:"In about 60 seconds, explain to a friend why a traffic jam can start with no accident. Use the facts on the card and one analogy: say clearly what in the analogy matches the traffic, and say where the analogy stops working.", seconds:60, textLabel:"Your card", text:"**The facts**\n\nIn a 2008 experiment in Japan, 22 drivers drove around a circular track, 230 meters around. They were asked to keep a steady speed of 30 km/h. There was no accident and no narrow point.\n\nAt first, traffic flowed freely. Then small changes in speed began to grow: one driver slowed a little. The car behind braked a little harder, and the next car harder again. Soon a jam formed, with short stops. The jam moved backward around the track, while the cars kept moving forward.\n\n**Analogy ideas** (or use your own):\n\n- people walking in a line on a narrow path, when one person stops for a moment\n\n- a wave that fans make in a stadium, which travels around while each person stays in place", rubric:["I said the main point: a jam can start when one driver slows down a little","I explained how each car brakes a little more than the one in front","I used one analogy and said what in it matches the traffic","I said where the analogy stops working","The explanation took about 60 seconds"], model:"A traffic jam can start with no accident at all. One driver slows down a little, and the car behind brakes a little harder."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“A traffic jam can start with no accident at all. In an experiment in Japan, 22 drivers went around a circle at a steady speed. Then one driver slowed a little. The car behind braked a bit harder, the next one harder again, and soon cars were stopping. It’s like people walking in a line on a narrow path. If the first person stops for a second, the person behind stops a bit longer, and the stop moves back down the line. In the same way, the jam moved backward while the cars moved forward. The difference is that people on a path can see far ahead. Drivers often see only the car in front.”", label:"Model answer (about 60 seconds)"},
      "Notice “In the same way” (the mapping) and “The difference is…” (the limit). Your analogy may be different. Check that you said both parts."
    ]},
    {h:"Your turn 3: examples and non-examples", body:[
      {h:"Your turn 3"},
      "For each idea, write **two examples** and **one non-example** that is a near miss. Add a few words to say why the non-example doesn’t fit.",
      {ol:["**A fixed expense:** a cost that is the same every month.","**An open question:** a question that can’t be answered with yes or no.","**A primary source:** a first-hand record from the time or the person."]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answers to Your turn 3.** Other good answers are possible.",
      {ol:["Examples: rent, a phone contract. Non-example: groceries. You pay them every month, but the amount changes.","Examples: “What did you like about the trip?”, “How did you get started?” Non-example: “Did you like the trip?” It is about the same topic, but it can be answered with “yes”.","Examples: a diary written during a war, a photo taken at an event. Non-example: a textbook chapter about the war. It is about the same events, but someone wrote it later, from other sources."]},
      "Each non-example shares something with the idea, which is what makes it useful: it marks the exact edge."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["An abstract sentence with no example","Give one specific case the listener can picture"],["An example from your world only","Choose an example from the listener’s world"],["“It’s like X” and nothing more","Say which parts match"],["No limit, so listeners carry over the wrong parts","Say where the analogy breaks"],["An analogy from a sport or place the listener doesn’t know","Use everyday, widely shared experiences"]]}
    ]},
    {h:"Key words", body:[
      {terms:["non-example","analogy","analogy-mapping","analogy-limit"]}
    ]}
   ],
   try:[
    {id:"a1u9-l3-x1", after:0, type:"mcq", q:"Which sentence gives the most concrete example of “The new bus app saves time”?", options:[
      {t:"“It makes your daily journey across the city much more efficient.”", why:"It’s hard to imagine what “more efficient” means here."},
      {t:"“It shows the bus is 4 minutes away, so you can wait inside.”", ok:true, why:"Listeners can imagine this situation, and they hear how many minutes it is."},
      {t:"“It uses real-time data from the bus company.”", why:"Listeners learn how the app works, but not how it saves them time."},
      {t:"“Lots of people say it’s great.”", why:"It’s only an opinion, and listeners don’t learn how the app helped anyone."}]},
    {id:"a1u9-l3-x2", after:1, type:"sort", q:"Sort these into examples and non-examples of a renewable energy source.", buckets:["Example","Non-example"], items:[
      {t:"Sunlight", b:0, why:"The sun shines again every day, so nature refills this source."},
      {t:"Wind", b:0, why:"The weather keeps making new wind, so it doesn’t run out."},
      {t:"Coal", b:1, why:"Coal formed over millions of years, and it’s gone when you burn it."},
      {t:"The flow of a river", b:0, why:"The water cycle keeps refilling the river."},
      {t:"Natural gas", b:1, why:"This is close, because natural gas is natural. But it isn’t refilled in a human lifetime."},
      {t:"Oil", b:1, why:"Oil formed over millions of years, like coal and gas."}]},
    {id:"a1u9-l3-x3", after:2, type:"mcq", q:"According to Gentner’s structure-mapping theory, what makes an analogy useful?", options:[
      {t:"The two things look alike", why:"It doesn’t matter much how things look. A heart doesn’t look like a garden pump, for example."},
      {t:"The two things share relationships, such as what pushes or causes what", ok:true, why:"An analogy helps when the parts of both things act on each other in the same way."},
      {t:"The familiar thing is funny or surprising, so listeners remember it better later", why:"Listeners may pay more attention, but that doesn’t help the analogy explain anything."},
      {t:"The analogy is long and detailed", why:"A long analogy doesn’t make it clearer which parts belong together."}]},
    {id:"a1u9-l3-x4", after:3, type:"mcq", q:"In Gick and Holyoak’s study, people read a story that could help them solve a new problem. What does the study suggest a speaker should do with an analogy?", options:[
      {t:"Avoid analogies, because people don’t understand them", why:"People used the story well when they were told to, so analogies can help a lot."},
      {t:"Say the analogy, then let listeners find the connection themselves", why:"Without a hint, many people didn’t notice the connection."},
      {t:"Say clearly how the familiar thing connects to the new one", ok:true, why:"It made a big difference when people were told to use the story. You can help your listeners in the same way."},
      {t:"Use as many analogies as possible, one after another, so that one of them fits", why:"One clear analogy helps more than several weak ones, if you show how it fits."}]},
    {id:"a1u9-l3-x5", after:3, type:"match", q:"“The heart is a pump.” Match each part of the pump to the part of the heart it maps to.", pairs:[
      ["The pump’s chamber squeezes","The heart muscle contracts","The chamber and the heart muscle both squeeze to push liquid."],
      ["The pipes","The blood vessels","Pipes and blood vessels both carry the liquid away and back."],
      ["The valves","The heart valves","In both cases, the valves stop the liquid from flowing backward."],
      ["The water","The blood","The water and the blood are both the liquid that is moved."]]},
    {id:"a1u9-l3-x6", after:4, type:"mcq", q:"“A computer’s memory is like a desk, and its storage is like a filing cabinet.” Which sentence names the most important limit of this analogy for a user?", options:[
      {t:"“A real desk is made of wood, and a computer is made of metal and plastic.”", why:"It’s true, but it doesn’t help anyone understand how memory works."},
      {t:"“When the computer is switched off, the desk is cleared, so unsaved work is lost.”", ok:true, why:"This difference explains a real problem: why you lose work that you haven’t saved."},
      {t:"“Some people have very messy desks.”", why:"A messy desk has nothing to do with how computers work."},
      {t:"“Filing cabinets are often locked.”", why:"It may be true, but it doesn’t help a computer user understand storage."}]},
    {id:"a1u9-l3-x7", after:7, type:"mcq", q:"Valentina explains a team handover process to new colleagues from many countries. Which analogy is safest?", options:[
      {t:"“It’s like a quarterback handing off to the running back.”", why:"Only people who follow American football will understand this."},
      {t:"“It’s like a relay race: you pass the baton, and the next runner carries on.”", ok:true, why:"People in many countries know relay races, and it’s clear that something is passed on."},
      {t:"“It’s like a rugby scrum, when the ball comes out at the back and the scrum-half picks it up.”", why:"Only people who know rugby will understand this."},
      {t:"“It’s like the first snow of winter.”", why:"Not everyone knows snow, and it isn’t clear what it has to do with a handover."}]},
    {id:"a1u9-l3-x8", after:4, type:"order", q:"Put the parts of a well-told analogy in order.", items:[
      {t:"Name the familiar thing", why:"First, the listener needs something that they already know."},
      {t:"Say which parts match", why:"When you say which parts match, you connect the familiar thing with the new idea."},
      {t:"Say where it breaks", why:"If you say where the analogy stops working, listeners won’t get wrong ideas from it."},
      {t:"Return to the new idea itself", why:"At the end, go back to your real topic, so that listeners don’t only remember the comparison."}]}
   ],
   apply:{intro:"Collect examples and analogies this week. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"An analogy you can use", how:[
       "Choose one idea that you often explain at work, at home or in class.",
       "Write one concrete example and one near-miss non-example.",
       "Write one analogy, with two parts that match and one place where it breaks.",
       "Use it the next time you explain the idea. Notice whether the listener asked about the analogy or used it to ask a question."],
      write:"The idea… Example… Non-example… Analogy… What matches… Where it breaks… What happened when I used it…"}],
    proof:"One idea with an example, a non-example and an analogy with its mapping and limit, tried out in real life."},
   read:[{book:"eps", where:"Chapter 7 “Supporting Your Speech Ideas”, Section 7.2 “Types of Supporting Materials”", note:"Read the parts on examples and definitions."}]
  },
  /* ===================== LESSON 4 · A process, step by step ===================== */
  {id:"a1u9-l4", title:"A process, step by step", minutes:60,
   hook:{q:"Researchers compared two kinds of route directions for walking through a city. Which kind helped people find their way better?", options:["Directions that used only street names","Directions that used landmarks, such as a bank or a fountain","Directions that used exact distances in meters","There was no difference"], answer:1,
     reveal:"**Directions with landmarks.** Ariane Tom and Michel Denis (2003) found that directions referring to landmarks guided people better than directions referring to streets. People also used more landmarks than street names when they wrote directions themselves. This lesson shows how to explain any process, from directions to a work task, so that listeners can follow it and know they are on track."},
   goals:[
     "Tell a “how to do it” explanation from a “how it works” explanation",
     "Give an overview before the steps",
     "Say steps one at a time, with warnings before the step and checkpoints after it",
     "Explain how something works in stages, linked by causes"
   ],
   learn:[
    {h:"Two kinds of process", body:[
      {lead:"Many explanations describe a process: a series of steps that happen in order."},
      "The *Exploring Public Speaking* authors describe two kinds of [[process-explanation|process explanation]]:",
      {list:["**How to do it.** The goal is that listeners can do it themselves: change a tire, renew a library card, set up a new phone. After the explanation, they should be able to act.","**How it works.** The goal is understanding. After an explanation of how a law is passed, or how a package reaches your door, listeners understand the process, but they won’t do it themselves."]},
      "The two kinds need slightly different tools. “How to do it” needs exact actions and checks. “How it works” needs stages and causes: what makes the next stage happen.",
      "Both follow time order. Unit 8 (“Planning what you say”) showed time order as a pattern for a whole talk. This lesson is about the sentences inside it: how to say each step so that it is easy to follow and do."
    ]},
    {h:"Give the map first", body:[
      "Before the first step, tell listeners three things: **what the result will be**, **how many steps or stages** there are, and, if it helps, **how long it takes**.",
      {ex:"“I’ll show you how to reset the Wi-Fi router. There are four steps, and it takes about five minutes. At the end, the lights will be steady and your phone will connect.”", label:"An overview"},
      "With an overview, listeners know where they are (“step 3 of 4”) and when they are finished. Without one, every step could be the last, or the first of twenty.",
      "If there are many steps, group them into three to five **stages**: “First we prepare, then we fill in the form, then we check and send.” Listeners can hold a few stages in mind more easily than twelve separate steps."
    ]},
    {h:"One step at a time", body:[
      "For “how to do it” explanations, these habits make each step easy to follow:",
      {list:["**Number the steps aloud:** “Step two.” “Next.” “The last step.”","**Use one action per step.** “Unplug the router and wait thirty seconds” is two actions. Split it.","**Start with the verb:** “Unplug the power cable”, not “The power cable should be unplugged.”","**Give the reason when a step seems strange.** “Wait thirty seconds. That gives the router time to clear its memory.” People skip steps they don’t understand.","**Give the warning before the step**, not after it: a [[warning-first|warning first]]. “Before you unplug it, save any work that is online.” A warning after the step comes too late.","**Add a checkpoint:** a [[checkpoint-cue|checkpoint cue]] tells listeners what they should see if the step worked. “The lights will go off.”"]},
      {ex:"“Step one: before you start, save anything you’re working on online. Step two: unplug the router’s power cable. All the lights will go off. Step three: wait thirty seconds. That gives the router time to reset. Step four: plug it back in. The lights will blink for about two minutes. When they stop blinking and stay on, you’re done. Connect your phone to check.”", label:"Example: the router, step by step"},
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-rose" x="10" y="8" width="320" height="44" rx="10" stroke-width="2"/><text x="170" y="35" text-anchor="middle">⚠ Warning (before)</text><rect class="d-soft" x="10" y="64" width="320" height="56" rx="10" stroke-width="2"/><text x="170" y="88" text-anchor="middle">Step: one action</text><text class="s" x="170" y="108" text-anchor="middle">verb first, number aloud, reason if needed</text><rect class="d-sage" x="10" y="132" width="320" height="56" rx="10" stroke-width="2"/><text x="170" y="156" text-anchor="middle">✓ Checkpoint (after)</text><text class="s" x="170" y="176" text-anchor="middle">“You should now see…”</text></svg>', alt:"Three stacked boxes: a warning before the step; the step itself, one action, verb first, numbered aloud, with a reason if needed; a checkpoint after it, you should now see.", cap:"Each step can have a warning before it and a checkpoint after it."}
    ]},
    {h:"Directions: landmarks as well as names", body:[
      "Directions are the process explanation people give most often. In the study in the opening question, Tom and Denis found that landmarks guided walkers better than street names. A street sign can be small or missing; a red post office is hard to miss.",
      {ex:"“Go up Market Street, turn left on Third, right on Elm, and it’s number 214.”", label:"Before: names only"},
      {ex:"“It’s about ten minutes on foot, with two turns. Leave the station by the exit marked Market Street. Turn left, and walk past a big red post office on your right. At the fountain, turn right. The community center is the third building on your left. It has glass doors and a blue sign. If you reach the park, you’ve gone too far.”", label:"After: overview, landmarks, a checkpoint"},
      "The second version gives the overview first (“ten minutes, two turns”), one landmark for each turn, and a checkpoint for going too far. Use street names as well, if listeners will see them, but add the landmark.",
      {tip:"Say “on your left” or “on your right” from the walker’s point of view, not yours. On a video call, your right may be their left."}
    ]},
    {h:"Your turn 1: fix the instructions", body:[
      {h:"Your turn 1"},
      "Rafael explains the shared washing machines to new residents. Find the problems, then rewrite his instructions in your notes, with an overview, one action per step, the warning in the right place and at least one checkpoint.",
      {ex:"“Put your clothes in and close the door and choose the program, then pay with the app and press Start. Oh, and you have to empty all your pockets first, or coins can break the machine. When it’s done you take them out.”", label:"Rafael’s instructions"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** The problems: there is no overview, one step has several actions, the warning comes after the steps it belongs to, and there is no checkpoint, so people don’t know if the payment worked.",
      {ex:"“Using the washing machines takes five steps.\nStep one: empty all your pockets. Coins and keys can break the machine.\nStep two: put your clothes in and close the door until it clicks.\nStep three: turn the dial to the program you want.\nStep four: pay with the laundry app. The screen on the machine will show a green check mark.\nStep five: press Start. You’ll hear the water.\nWhen it beeps, it’s finished, and the door unlocks after about a minute.”", label:"Model rewrite"},
      "The warning about pockets is now step one, so it comes before it can be too late."
    ]},
    {h:"How it works: stages and causes", body:[
      "For a “how it works” explanation, listeners don’t need exact actions. They need the **stages** and what makes each one lead to the next. Words like **so**, **then**, **because** and **once** carry that link.",
      {ex:"“A package you order online goes through four stages. First, at the warehouse, a worker or a machine picks your item and packs it. Once it has a label, it goes to a large sorting center, where machines read the label and sort packages by area. Then trucks take them to a local depot near you. There, the packages are loaded into vans by street, so a driver can deliver them in order.”", label:"Example: how a package reaches you"},
      "Notice the overview (“four stages”) and the links: “once it has a label”, “then”, “so a driver can…”. Without the links, it is a list of places. With them, it is a process the listener can understand.",
      {warn:"Real processes differ by company, city and country. If you describe a general version, say so: “In many cities, …” or “Usually, …”."}
    ]},
    {h:"Your turn 2: directions on the phone", body:[
      {h:"Your turn 2"},
      {lab:"speak", task:"a1u9-l4-s1", t:"Your turn 2: directions on the phone", prompt:"A visitor calls you from West Station. In about 60 seconds, give them directions to the Lakeside Community Center, using the card. Give the overview first, number the steps, use a landmark for each turn, give the ramp warning before you tell them to turn left, and end with what they will see when they arrive.", seconds:60, textLabel:"Your card", text:"**From West Station to the Lakeside Community Center (practice directions)**\n\n**Overview:** about 10 minutes on foot, two turns.\n\n**Route:** leave the station by the south exit (the signs say “River Road”). Walk to the corner and turn left. Walk two blocks, past a yellow pharmacy on your right. At the clock tower, turn right onto Oak Avenue. The community center is the third building on your left.\n\n**Warning:** as soon as you come out of the exit, before the corner, there is a ramp going down on your right. It’s the entrance to a parking garage. Don’t take it.\n\n**On arrival:** green doors and a big painted wall. If you reach the bridge, you’ve gone too far.", rubric:["I gave the overview first: about 10 minutes, two turns","I numbered the steps or said clearly when each new step began","I used a landmark for each turn","I gave the warning about the ramp before I told them to turn left","I ended with what they will see when they arrive"], model:"It’s about ten minutes on foot, with two turns. Step one: leave the station by the south exit, where the signs say River Road."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“OK, it’s about ten minutes on foot, with two turns. Step one: leave the station by the south exit, where the signs say River Road. Careful: as soon as you come out, there’s a ramp going down on your right. That’s a parking garage, so don’t take it. Walk past it to the corner. Step two: at the corner, turn left and walk two blocks. You’ll pass a yellow pharmacy on your right. Step three: at the clock tower, turn right. That’s Oak Avenue. The community center is the third building on your left. It has green doors and a big painted wall. If you reach the bridge, you’ve gone too far.”", label:"Model answer (about 60 seconds)"},
      "The ramp warning comes in step one, as soon as the visitor leaves the station and before “turn left”. By the time they turn, the ramp is behind them. A warning at the end would come too late. On the phone, the visitor can’t see your face or a map, so numbered steps and landmarks matter even more."
    ]},
    {h:"Your turn 3: stages of a process", body:[
      {h:"Your turn 3"},
      "Here are the facts about how drinking water reaches homes in many cities. In your notes, turn them into a short “how it works” explanation: an overview, three or four stages, and a linking word between each stage.",
      {list:["Rain falls and collects in rivers, lakes, reservoirs or under the ground.","Water is pumped to a treatment plant.","At the plant, it is filtered and cleaned so it is safe to drink.","It is stored in tanks and pushed through pipes under the streets.","It comes out of your tap."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“In many cities, tap water goes through four stages. First, rain collects in rivers, lakes or reservoirs, or under the ground. Then it is pumped to a treatment plant, where it is filtered and cleaned, so it is safe to drink. Once it is clean, it is stored in large tanks. From there, it is pushed through pipes under the streets, until it comes out of your tap.”", label:"Model answer to Your turn 3"},
      "“In many cities” tells listeners that this is the general version. Some towns use wells or other systems."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting with step one, no overview","Say the result and how many steps first"],["Two or three actions in one step","Use one action per step"],["Warnings at the end","Give the warning before the step it belongs to"],["No way to know a step worked","Add a checkpoint: “You should now see…”"],["Directions with street names only","Give a landmark for each turn"]]}
    ]},
    {h:"Key words", body:[
      {terms:["process-explanation","warning-first","checkpoint-cue"]}
    ]}
   ],
   try:[
    {id:"a1u9-l4-x1", after:0, type:"sort", q:"Is each explanation mainly “how to do it” or “how it works”?", buckets:["How to do it","How it works"], items:[
      {t:"How to replace a bicycle chain", b:0, why:"Afterward, listeners should be able to do it themselves."},
      {t:"How an election result is counted", b:1, why:"Listeners should understand the process, but they won’t count votes themselves."},
      {t:"How to book a table on a restaurant app", b:0, why:"Listeners want to book a table themselves."},
      {t:"How a vaccine is tested before it is approved", b:1, why:"Listeners should understand the stages. They won’t test a vaccine themselves."},
      {t:"How to make a cup of pour-over coffee", b:0, why:"Listeners can follow these steps and make the coffee."},
      {t:"How a city decides where to build a bus stop", b:1, why:"Listeners should understand how this happens, but they won’t do it themselves."}]},
    {id:"a1u9-l4-x2", after:1, type:"mcq", q:"Which opening gives the best overview for explaining how to apply for a parking permit?", options:[
      {t:"“OK, so first you go to the city website and then you find the form for it.”", why:"The speaker begins with step one. Listeners don’t know what the result is, how many steps there are or how long it takes."},
      {t:"“There are three stages: the form, the proof of address and the payment. It takes about fifteen minutes.”", ok:true, why:"Listeners learn at the start how many stages there are and how long it takes."},
      {t:"“Parking permits were introduced in our area in 2015.”", why:"Listeners hear some history, but they don’t learn what they’ll have to do."},
      {t:"“It’s easy. Most people manage it the first time they try.”", why:"Listeners don’t learn anything about the steps, and people who find it hard may feel slow."}]},
    {id:"a1u9-l4-x3", after:2, type:"mcq", q:"When should a speaker say “Make sure the oven is off before you clean the glass”?", options:[
      {t:"At the end, as a reminder", why:"By then, someone may already have touched the hot glass."},
      {t:"Before the cleaning step", ok:true, why:"People need the warning before the step where they could get hurt."},
      {t:"After the cleaning step, so it is fresh in their minds", why:"It’s too late to warn people when they’ve already done the step."},
      {t:"Only if someone asks about safety later on in the explanation", why:"People have to hear a safety warning even if nobody asks about it."}]},
    {id:"a1u9-l4-x4", after:2, type:"spot", q:"Tap the parts of these instructions that break a habit from this lesson.", ask:"breaks a habit from this lesson", parts:[
      {t:"“Step one: open the app.", flag:false, why:"This step has a number, starts with a verb and asks for only one action."},
      " ",{t:"Step two: the account settings page should then be opened and your new address typed in and saved.", flag:true, why:"There are three actions in this one step, and the passive sentence makes it hard to see who does them."},
      " ",{t:"Step three: tap Confirm.", flag:false, why:"This step has only one action, and it starts with the verb."},
      " ",{t:"Oh, and make sure your old address is copied somewhere first.", flag:true, why:"The warning comes too late, because the old address is already gone by now."},
      " ",{t:"You’ll see a green message that says “Saved”.”", flag:false, why:"The green message is a checkpoint, so listeners know that the step worked."}]},
    {id:"a1u9-l4-x5", after:3, type:"mcq", q:"What did the researchers Tom and Denis find about route directions for walkers?", options:[
      {t:"Street names guided walkers better than landmarks did", why:"The study found the opposite: landmarks guided walkers better."},
      {t:"Landmarks guided walkers better than street names did", ok:true, why:"You can see and remember a landmark more easily than a small street sign."},
      {t:"Distances in meters were the most helpful kind of direction for walkers", why:"The study didn’t look at distances. It compared landmarks and street names."},
      {t:"Walkers preferred to use only a map", why:"The study didn’t look at maps. It compared directions given in words."}]},
    {id:"a1u9-l4-x6", after:2, type:"order", q:"Put this explanation of how to restart a frozen laptop in the best order.", items:[
      {t:"“This takes three steps and about two minutes.”", why:"Start with the overview, so that people know how many steps there are and how long it takes."},
      {t:"“Before you start, know that any unsaved work will be lost.”", why:"People need this warning before the step where they lose their work."},
      {t:"“Step one: hold down the power button for ten seconds.”", why:"Now people are ready for the first action."},
      {t:"“The screen will go black.”", why:"After step one, people can check that it worked."},
      {t:"“Step two: wait a few seconds, then press the power button once.”", why:"The screen is black now, so people can do the next action."},
      {t:"“Step three: when the login screen appears, sign in as usual.”", why:"This is the last step, and it has its own checkpoint: the login screen."}]},
    {id:"a1u9-l4-x7", after:2, type:"mcq", q:"Which sentence is a checkpoint cue?", options:[
      {t:"“Next, pour in the milk.”", why:"This sentence tells listeners what to do, not how they can check it."},
      {t:"“Be careful, the pan is hot.”", why:"This is a warning. It doesn’t tell listeners if the step worked."},
      {t:"“When it’s ready, the sauce will coat the back of a spoon.”", ok:true, why:"The listener learns what the sauce will do if the step worked."},
      {t:"“This recipe comes from my grandmother.”", why:"It’s nice background, but it doesn’t help listeners check their work."}]},
    {id:"a1u9-l4-x8", after:6, type:"mcq", q:"Which version explains how a library book reaches the shelf as a process, not just a list?", options:[
      {t:"“Ordering. Delivery. Labeling. Shelving.”", why:"The stages are all there, but nothing shows how one leads to the next."},
      {t:"“The library orders the book. Once it arrives, staff add a label with its number, so it can be found. Then it goes on the shelf.”", ok:true, why:"With words like “once,” “so” and “then,” you can hear how the stages are linked and why each one leads to the next."},
      {t:"“Books are ordered, delivered, labeled and shelved, and all four of these stages are important for every library.”", why:"You hear the names of the stages, but not why one leads to the next."},
      {t:"“Our library has over two hundred thousand books on its shelves.”", why:"You learn how big the library is, but not how a book gets to the shelf."}]}
   ],
   apply:{intro:"Give one set of directions or instructions this week with the habits from this lesson. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Directions or instructions with checkpoints", how:[
       "Choose a process you will explain soon: directions to your home or workplace for a visitor (don’t write the address anywhere), a task at work, or a household routine.",
       "Plan it in your notes: the overview, the steps (one action each), any warning before its step, and one or two checkpoints.",
       "Give the explanation. If you can, ask the listener afterward which part was easiest and which was hardest to follow."],
      write:"The process (a short label)… My overview sentence… The warning and where it goes… My checkpoints… What the listener found hard…"}],
    proof:"A planned and spoken process explanation with an overview, one action per step, a warning before its step and at least one checkpoint."},
   read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.2 “Types of Informative Speeches”", note:"Read “Type 3: Processes”: how-to speeches and speeches about how a process works."}]
  },
  /* ===================== LESSON 5 · Numbers and data out loud ===================== */
  {id:"a1u9-l5", title:"Numbers and data out loud", minutes:65,
   hook:{q:"A team leader reports on last month’s phone calls. Which version are listeners most likely to remember after hearing it once?", options:["“We answered 2,847 of 3,912 calls.”","“We answered 72.78 percent of calls.”","“We answered about three out of every four calls.”","“We answered 2,847 calls, up 312 from 2,535.”"], answer:2,
     reveal:"**“About three out of every four.”** A listener can’t go back and reread a number. Round figures, simple fractions and one number at a time are easier to hold. On a page, the exact figures are fine; out loud, listeners soon forget them. This lesson shows how to choose, round and frame numbers so that people remember them and know what they mean."},
   goals:[
     "Choose fewer numbers, and round them when the exact figure doesn’t matter",
     "Give every number its unit and time",
     "Make a number mean something with a comparison listeners know",
     "Describe a change and a chart out loud, and end with what it means"
   ],
   learn:[
    {h:"Listeners can’t reread", body:[
      {lead:"A reader can stop, look back and compare two numbers. A listener hears each number once, while the next sentence is already starting."},
      "The *Exploring Public Speaking* authors warn that audiences can’t remember large amounts of data after listening. In their words, public speaking is not a good way to “dump data” on an audience; the speaker’s job is to make information meaningful.",
      "This lesson is about **choosing and framing** numbers. **Saying** them clearly is in Unit 4 (“Clear speech: articulation and diction”), lesson 10: digits in groups, dates, prices and check-backs ({{names-numbers-spelling}}). And reading numbers critically, such as percentages and risks, is in Data Literacy, Unit 1 (“Reading numbers critically”). This lesson links to both and doesn’t repeat them."
    ]},
    {h:"Fewer, rounder numbers", body:[
      "Use as few numbers as you can, and help listeners take in each one:",
      {list:["**Use one number per sentence.** Two numbers in one sentence make listeners choose which to remember. The exception is a change or a comparison, where two numbers belong together (see “Changes: from what, to what” below).","**Round when the exact figure doesn’t change the meaning.** 2,847 becomes “almost three thousand”. 72.78 percent becomes “almost three in four”. This is [[spoken-rounding|spoken rounding]].","**Keep the exact figure when it matters:** a medicine dose, a price someone must pay, a deadline, a phone number.","**Say the unit and the time.** “Twelve” means nothing. “Twelve dollars per person, per month” does.","**Say a key number twice, in two forms:** “seventy-three percent: almost three out of four”."]},
      "Round honestly. Use “about”, “almost” or “just over”, so listeners know it is rounded. Don’t round in a way that changes the story: if a vote was 48 percent to 52, “about half” hides the result."
    ]},
    {h:"Make it mean something", body:[
      "A big number alone is hard to imagine. A [[number-anchor|number anchor]] compares it to something the listener already knows.",
      {table:[["Bare number","With an anchor"],["“The new park is four hectares.”","“The new park is almost as big as six soccer fields.”"],["“The budget is two million dollars.”","“The budget is two million dollars: about twenty dollars for each of the 100,000 people in our town.”"],["“The wait was 95 minutes.”","“The wait was about an hour and a half: as long as a feature film.”"]]},
      "Two anchors work almost everywhere: **per person** (“twenty dollars each”) and **everyday time and distance** (“a ten-minute walk”).",
      "Simple frequencies help too. “One in four” is often easier to picture than “25 percent”, because the listener can imagine four people and one of them. Data Literacy, Unit 1, calls this a [[natural-frequency|natural frequency]].",
      {tip:"Check the anchor with arithmetic before you use it. A soccer field is about 0.7 hectares, so four hectares is almost six fields."}
    ]},
    {h:"Changes: from what, to what", body:[
      "When a number changed, say **where it started**, **where it is now**, and the change in a form listeners can picture.",
      {ex:"Weak: “Bus delays went up 25 percent.”\nBetter: “Last year, about 40 buses a week were late. This year, it’s about 50: ten more each week, or a quarter more.”", label:"A change, out loud"},
      "Be careful with changes described only as percentages. “The risk doubled” sounds frightening, but it could mean from 1 in 10,000 to 2 in 10,000. Give the starting point too. The difference between a [[relative-change|relative change]] (“doubled”, “up 25 percent”) and an [[absolute-change|absolute change]] (“ten more buses”) is covered in Data Literacy, Unit 1 ({{absolute-relative-risk}})."
    ]},
    {h:"The so-what sentence", body:[
      "After a number, tell listeners what it means **for them**. That sentence is the [[data-takeaway|data takeaway]].",
      {ex:"“The clinic’s average wait on Mondays is about forty minutes. On Wednesdays, it’s about twenty. **So if you can choose, come in the middle of the week.**”", label:"Number, comparison, takeaway"},
      "Without the takeaway, listeners have to work out the meaning themselves, while you keep talking. Many won’t. With it, the number has a job.",
      {key:"Numbers support a point. Say the point."}
    ]},
    {h:"An example: before and after", body:[
      "Malia gives a short update at a community library meeting.",
      {ex:"“In the third quarter we had 12,418 visits, compared with 10,973 in the second, which is a 13.17 percent increase, and e-book loans were 3,206, while print loans were 9,844, and the average visit length was 47 minutes.”", label:"Before: a data dump"},
      {ex:"“Visits are up. This summer, we had about twelve thousand visits, up from about eleven thousand in the spring. That’s around one more visitor for every eight. People also stay longer: about three quarters of an hour on average. E-books are growing, but print is still bigger: about three printed books borrowed for every e-book. So we’re asking for more evening hours, when the library is fullest.”", label:"After: for the ear"},
      "Malia replaced every exact figure with a rounded one, used one number per sentence, turned 13 percent into “one more for every eight”, and ended with what the numbers mean. Her written report can keep the exact numbers. The spoken version gives the meaning."
    ]},
    {h:"Your turn 1: rewrite for the ear", body:[
      {h:"Your turn 1"},
      "Rewrite each sentence so that it is easy to understand when heard once. Round where it is safe, keep exact figures where they matter, give the unit and time, and add a comparison or takeaway where it helps.",
      {ol:["“Attendance was 1,486 out of 2,012 registered members.”","“Take 2.5 milliliters of the syrup.” (said by a pharmacist)","“The project cost increased by 50 percent.” (from $40,000 to $60,000)","“Our café sold 3,912 coffees.” (in four weeks)"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** Other good versions are possible.",
      {ol:["“About three out of four registered members came. That’s almost fifteen hundred people.”","Keep it exact. “Take two and a half milliliters, two point five, of the syrup. Use the measuring syringe in the box.” A medicine dose is not a number to round.","“The project cost went from forty thousand dollars to sixty thousand. That’s twenty thousand more, or half as much again.”","“Our café sold almost four thousand coffees in four weeks. That’s about a thousand a week, or around a hundred and forty a day.”"]},
      "Each new number gets its own sentence. The one place two numbers share a sentence is a change, from what to what, because listeners need both ends together.",
      "Check your arithmetic: 1,486 ÷ 2,012 is about 0.74, so “about three out of four” is honest. 3,912 ÷ 28 days is about 140."
    ]},
    {h:"Your turn 2: a data update", body:[
      {h:"Your turn 2"},
      {lab:"speak", task:"a1u9-l5-s1", t:"Your turn 2: the pool update", prompt:"In about 60 seconds, give a spoken update to neighbors about the community pool, using the card. Round the numbers where it is safe, use one number per sentence, give the unit and time for each number, use at least one comparison listeners know, and end with what the numbers mean for them.", seconds:60, textLabel:"Your card", text:"**Community pool: summer numbers (practice figures)**\n\nVisits this summer: 18,240. Last summer: 15,960. (That is about 14% more: about one extra visit for every seven.)\n\nBusiest time: Saturdays, 2 p.m. to 5 p.m. Average wait to get in: 25 minutes.\n\nQuietest time: weekday mornings. Almost no wait.\n\nAn evening lifeguard for next summer would cost $9,600: about 50 cents per visit.\n\nThe council will decide about evening hours in March.", rubric:["I rounded the numbers where exact figures didn’t matter","I used one number per sentence","Each number had its unit and time","I used at least one comparison, such as one in seven or per visit","I ended with what the numbers mean for the neighbors","The update took about 60 seconds"], model:"The pool was busier this summer: about eighteen thousand visits, up from about sixteen thousand."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“Here’s a quick update on the pool, with just a few numbers. It was busier this summer: about eighteen thousand visits, up from about sixteen thousand last year. That’s roughly one extra visit for every seven. The busiest time was Saturday afternoon. On average, people waited about twenty-five minutes to get in. Weekday mornings were the quietest, with almost no wait at all. That’s a big difference for the same pool. An evening lifeguard next summer would cost about ten thousand dollars. That’s about fifty cents a visit. The council will decide on evening hours in March. So, for now, if you want to swim without waiting, try a weekday morning.”", label:"Model answer (about 60 seconds)"},
      "Notice that $9,600 became “about ten thousand dollars”, and the per-visit figure makes it easier to judge. Your version can keep $9,600 if your listeners are deciding about money: then the exact figure matters."
    ]},
    {h:"Talking about a chart", body:[
      "When you show a chart, listeners need to know what they are looking at before they can see the pattern. Say four things, in this order:",
      {ol:["**What it shows:** “This chart shows the average wait at the clinic, in minutes, for each weekday.”","**How to read it:** “Each bar is one day. The taller the bar, the longer the wait.”","**The one pattern:** “Mondays and Fridays are the longest.”","**The takeaway:** “So, if you can, come from Tuesday to Thursday.”"]},
      "Don’t read every number on the chart aloud. Listeners can see them. Point to the one or two that matter. Data Literacy, Unit 4 (“Charts that tell the truth”), covers how to choose and read charts; lesson 7 of this unit covers speaking with any visual.",
      {fig:'<svg viewBox="0 0 340 260"><text x="170" y="18" text-anchor="middle">Average wait at the clinic (minutes)</text><path class="d-ink" d="M40 220 H330" stroke-width="2"/><rect class="d-rose" x="52" y="52" width="44" height="168" stroke-width="2"/><rect class="d-soft" x="108" y="120" width="44" height="100" stroke-width="2"/><rect class="d-soft" x="164" y="132" width="44" height="88" stroke-width="2"/><rect class="d-soft" x="220" y="124" width="44" height="96" stroke-width="2"/><rect class="d-rose" x="276" y="68" width="44" height="152" stroke-width="2"/><text x="74" y="46" text-anchor="middle">42</text><text x="130" y="114" text-anchor="middle">25</text><text x="186" y="126" text-anchor="middle">22</text><text x="242" y="118" text-anchor="middle">24</text><text x="298" y="62" text-anchor="middle">38</text><text class="s" x="74" y="240" text-anchor="middle">Mon</text><text class="s" x="130" y="240" text-anchor="middle">Tue</text><text class="s" x="186" y="240" text-anchor="middle">Wed</text><text class="s" x="242" y="240" text-anchor="middle">Thu</text><text class="s" x="298" y="240" text-anchor="middle">Fri</text></svg>', alt:"A bar chart of the average wait at a clinic in minutes: Monday 42, Tuesday 25, Wednesday 22, Thursday 24, Friday 38. The Monday and Friday bars are highlighted.", cap:"A practice chart for an imaginary clinic. You will describe it in Your turn 3."}
    ]},
    {h:"Your turn 3: describe the chart", body:[
      {h:"Your turn 3"},
      "In your notes, write what you would say about the clinic chart above, in four short sentences: what it shows, how to read it, the one pattern, and the takeaway. Use at most two numbers. Then say it aloud once.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“This chart shows the average wait at the clinic, in minutes, for each weekday. Each bar is one day: the taller the bar, the longer the wait. Mondays and Fridays are the longest, around forty minutes, compared with just over twenty in the middle of the week. So, if you can choose, come from Tuesday to Thursday.”", label:"Model answer to Your turn 3"},
      "The model uses two rounded numbers (“around forty” and “just over twenty”), compared in one sentence. It doesn’t read all five bars."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Many exact numbers in one sentence","Use one number per sentence, rounded"],["A number with no unit or time","Give the unit and time: “…dollars per person, per month”"],["Rounding a dose, a price owed or a deadline","Keep exact figures when exactness matters"],["“Up 50 percent” with no starting point","Say from what, to what, and the change"],["Reading every number on a chart","Say what it shows, the pattern and the takeaway"]]}
    ]},
    {h:"Key words", body:[
      {terms:["spoken-rounding","number-anchor","data-takeaway"]}
    ]}
   ],
   try:[
    {id:"a1u9-l5-x1", after:0, type:"mcq", q:"Why are numbers harder to follow in a talk than in a written report?", options:[
      {t:"Listeners hear each number once and can’t go back to compare", ok:true, why:"A reader can look back. A listener has to remember the number while the next sentence starts."},
      {t:"Numbers are less accurate when spoken", why:"A spoken number can be just as accurate, but it’s harder to remember."},
      {t:"Most audiences don’t like numbers and stop listening as soon as they hear one", why:"Listeners can follow numbers well if there are only a few and they’re rounded and explained."},
      {t:"Speakers always say numbers too quickly", why:"The speed can matter, but the main problem is that listeners can’t go back and read again."}]},
    {id:"a1u9-l5-x2", after:1, type:"mcq", q:"In which situation should the speaker keep the exact number, without rounding?", options:[
      {t:"A manager says how many people visited the website last month", why:"In a spoken update, the manager can say “about twelve thousand.”"},
      {t:"A nurse tells a parent how much medicine to give a child", ok:true, why:"The parent needs the exact dose, because rounding could harm the child."},
      {t:"A guide tells tourists how old a building is", why:"It’s enough for the tourists to hear “about three hundred years old.”"},
      {t:"A teacher says how many students took part in the school’s spring field day", why:"Listeners only want to know roughly how many students there were, so the teacher can round."}]},
    {id:"a1u9-l5-x3", after:1, type:"match", q:"Match each written number to a good spoken version for an update.", pairs:[
      ["72.6% of members voted","Almost three in four members voted","72.6 percent is close to 75 percent, so you can honestly say “almost three in four.”"],
      ["2,847 visitors","Almost three thousand visitors","2,847 is a little less than 3,000, so you can say “almost three thousand.”"],
      ["$1,995 raised at the book sale this year","About two thousand dollars raised this year","Nobody has to pay this exact amount, so it’s safe to round it. You still say when it was raised."],
      ["0.51 of the budget","Just over half of the budget","0.51 is a little more than half, and “just over” tells people that."]]},
    {id:"a1u9-l5-x4", after:2, type:"mcq", q:"A soccer field is about 0.7 hectares. Which anchor for “The new park is four hectares” is accurate?", options:[
      {t:"“About the size of two soccer fields.”", why:"Two soccer fields are only about 1.4 hectares, so that’s far too small."},
      {t:"“Almost as big as six soccer fields.”", ok:true, why:"4 ÷ 0.7 is about 5.7, so “almost six” is a fair description."},
      {t:"“About the size of twenty soccer fields.”", why:"Twenty soccer fields would be about 14 hectares, so that’s far too big."},
      {t:"“About the size of a soccer field.”", why:"One soccer field is only 0.7 hectares, so the park is much bigger."}]},
    {id:"a1u9-l5-x5", after:3, type:"mcq", q:"Suppose a study finds that a side effect went from 1 in 10,000 people to 2 in 10,000. What is the clearest honest way to say it?", options:[
      {t:"“The risk doubled.”", why:"It’s true, but listeners don’t hear how small the risk was before, so it sounds much bigger than it is."},
      {t:"“The risk went from one in ten thousand people to two in ten thousand.”", ok:true, why:"Listeners hear both numbers, so they can judge for themselves how big the change is."},
      {t:"“The risk increased by 100 percent, according to the new study published this year.”", why:"It’s also true, but it sounds even more alarming, and listeners still don’t know how small the risk was before."},
      {t:"“The risk didn’t change.”", why:"The risk did change. It’s only a small change when you look at the actual numbers."}]},
    {id:"a1u9-l5-x6", after:4, type:"spot", q:"Tap the parts of this spoken update that make the numbers hard to use.", ask:"makes the numbers hard to use", parts:[
      {t:"“Sales were 4,218 units, at an average of $36.40, with 612 returns,", flag:true, why:"There are three exact numbers in one sentence, and listeners can’t remember them all."},
      " ",{t:"and costs went up 30 percent.", flag:true, why:"Listeners hear about a change, but they don’t know where the costs started or where they are now."},
      " ",{t:"That’s about one in seven items coming back.", flag:false, why:"Listeners can imagine one in seven items, so this comparison helps them."},
      " ",{t:"So we need to look at why people return them.”", flag:false, why:"The speaker tells listeners what the number means for them, so this part is useful."}]},
    {id:"a1u9-l5-x7", after:5, type:"order", q:"Put these sentences from a spoken update in the best order.", items:[
      {t:"“More people are cycling to work.”", why:"Say your main point first, so that people know what the numbers are about."},
      {t:"“This spring, about 600 people a day crossed the bridge by bike.”", why:"Listeners get one rounded number, and they hear what it counts and when."},
      {t:"“That’s up from about 400 last spring: half as many again.”", why:"After the number, listeners hear how it has changed, and “half as many again” makes that easy to imagine."},
      {t:"“So the city plans to widen the bike lane on the bridge.”", why:"At the end, listeners hear what will happen because of these numbers."}]},
    {id:"a1u9-l5-x8", after:10, type:"mcq", q:"Arjun shows a chart of monthly electricity use. What should he say first?", options:[
      {t:"Every number on the chart, from January to December", why:"People can see the numbers themselves. If Arjun reads them all, nobody notices the pattern."},
      {t:"What the chart shows and how to read it", ok:true, why:"Listeners need to know what they are looking at before they can see the pattern."},
      {t:"The takeaway, then nothing else, because charts explain themselves", why:"People may not understand a chart without help. Arjun should also say what it shows and what the pattern is."},
      {t:"How he made the chart in his spreadsheet", why:"Listeners don’t need to know how the chart was made, or at least not first."}]}
   ],
   apply:{intro:"Use numbers for the ear the next time you report anything: at work, in a club, at home. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"One number, said well", how:[
       "Find one number you will mention soon: a result at work, a price, a time, a score in a club. Don’t use private or confidential figures in your notes; a made-up number with the same shape is fine for practice.",
       "Plan it in your notes: the rounded form (or the exact one, if it matters), the unit and time, one comparison, and the takeaway.",
       "Say it aloud once, then use it in real life."],
      write:"The number (rounded or exact)… Unit and time… Comparison… So-what sentence…"}],
    proof:"One rewritten set of numbers, a spoken data update and a chart described in four sentences."},
   read:[{book:"eps", where:"Chapter 7 “Supporting Your Speech Ideas”, Section 7.2 “Types of Supporting Materials”", note:"Read the part on statistics: how speakers and audiences often misunderstand them."}]
  },
  /* ===================== LESSON 6 · Beginners, experts and mixed groups ===================== */
  {id:"a1u9-l6", title:"Beginners, experts and mixed groups", minutes:60,
   hook:{q:"Detailed, step-by-step examples help beginners learn. What did researchers find when experienced learners got the same detailed help?", options:["It helped them even more than beginners","It helped them exactly as much","It helped them less, and sometimes made learning worse","It made no difference to anyone"], answer:2,
     reveal:"**It helped less, and sometimes got in the way.** Slava Kalyuga, John Sweller and colleagues called this the **expertise reversal effect**: methods that help beginners can lose their value, or even hurt, for people who already know the topic. For a speaker, one version of an explanation rarely fits everyone. This lesson shows how to adjust for beginners, for experts, and for mixed groups."},
   goals:[
     "Explain the expertise reversal effect in plain words",
     "Adjust an explanation for beginners and for experts",
     "Build a layered explanation for a mixed group",
     "Avoid words that talk down to listeners or shut them out"
   ],
   learn:[
    {h:"Same topic, different listeners", body:[
      {lead:"In lesson 2, you learned to find out what listeners know. This lesson is about what to do with the answer."},
      "Imagine the city changes its recycling rules. A new resident needs to know which bin is which. A building manager who has handled the bins for ten years needs to know only what changed. If you give the manager the beginner version, she stops listening before the new part. If you give the resident the manager’s version, he doesn’t know what “the yellow bin” is.",
      "The facts are the same. The explanation is different."
    ]},
    {h:"The expertise reversal effect", body:[
      "In 2003, the educational psychologists Slava Kalyuga, Paul Ayres, Paul Chandler and John Sweller reviewed a series of studies in the journal *Educational Psychologist*. Many teaching methods help beginners: examples, extra explanations, step-by-step guidance. They found that these methods lose their value, and sometimes make learning worse, as learners gain experience. They called this the [[expertise-reversal-effect|expertise reversal effect]].",
      "Their explanation: experienced learners already have the knowledge in long-term memory. When a speaker explains it again in full, they still have to listen to it and match it against what they know. That extra work takes attention away from the new part.",
      "For speakers, this means:",
      {list:["**Beginners** need more support: definitions, steps, examples, checks.","**Experts** need less: the new part, quickly, in their own terms.","**One version for everyone** is too much for some listeners and too little for others."]}
    ]},
    {h:"Explaining to beginners", body:[
      "Beginners need a solid base before details. A useful rule: **the normal case first, the exceptions later**.",
      {list:["**Give the why** before the details: “Sorting matters because mixed bins can’t be recycled.”","**Give one idea at a time,** with a pause between ideas.","**Define each new term** the first time (lesson 2).","**Give an example for each main idea** (lesson 3).","**Check often,** after each part (lesson 9).","**Leave out** history, rare exceptions and alternatives for now. They can come later."]},
      "Leaving things out feels uncomfortable to experts. But a beginner who knows the normal case well can learn the exceptions next week. A beginner who hears ten exceptions on day one often remembers none of them."
    ]},
    {h:"Explaining to experts", body:[
      "Experts want to know what is **new** or **different**, and why. Start there.",
      {list:["**Lead with the change:** “Two things change in January.”","**Use their terms.** Defining words they know wastes their time and can sound like you think they don’t know them.","**Skip the basics,** or cover them in one sentence: “Everything else stays the same.”","**Give the evidence or the reason** for the change. Experts often want to judge it themselves.","**Invite questions and challenge:** “You know this system better than I do. What problems do you see?”"]}
    ]},
    {h:"An example: two listeners", body:[
      "Here are the recycling rules from the start of this lesson, explained to each listener.",
      {ex:"Beginner version (a new resident): “In this city, recycling is sorted into four bins at home. The blue bin is for paper and cardboard, like cereal boxes. The yellow bin is for plastic bottles and cans. From January, it also takes soft plastic, like shopping bags. The green bin is for food scraps. Everything else goes in the gray bin. Rinse containers first. The bins are collected on Thursdays.”\n\nExpert version (a building manager): “Two changes from January. Soft plastics, bags and wrappers, now go in yellow. And pickup moves from Tuesday to Thursday. Everything else stays the same.”", label:"Example: the same rules, two listeners"}
    ]},
    {h:"Your turn 1: cut it for experts", body:[
      {h:"Your turn 1"},
      "Bettina, a nurse, explains a change in the hand-washing routine. Her version is right for new nursing students. Rewrite it in your notes for experienced nurses: lead with what is new, use their terms, and cut what they already know.",
      {ex:"“Hand hygiene means cleaning your hands to remove germs. There are two ways: washing with soap and water, or rubbing with an alcohol hand rub. You clean your hands before you touch a patient and after you touch a patient, and in some other moments too. From next week, there is one new rule: after you take off your gloves, you must also clean your hands. Gloves can have tiny holes, so germs can still reach your skin.”", label:"Bettina’s beginner version"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"“One change from next week: hand hygiene after you take off gloves, every time. The reason is that gloves can have tiny holes, so we can’t treat them as a replacement for clean hands. Everything else stays the same. Any questions about how this fits into your routine?”", label:"Model expert version"},
      "The definition of hand hygiene and the two methods are gone; experienced nurses know them. The change and its reason stay, and the question invites their experience."
    ]},
    {h:"Mixed groups: a layered explanation", body:[
      "Most real groups are mixed: a team with new and experienced members, a family, a neighborhood meeting. Aiming at the middle often loses the people at both ends. A [[layered-explanation|layered explanation]] works better for a [[mixed-audience|mixed audience]]:",
      {ol:["**The headline,** in plain words, for everyone. Use one or two sentences.","**The core,** at the level the newest people need, with an example. Keep it short, so experts don’t lose patience.","**The deep layer,** offered, not forced: “For anyone who wants the details, I’ll stay after the meeting”, or a handout, or a link."]},
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-sage" x="10" y="8" width="320" height="56" rx="10" stroke-width="2"/><text x="170" y="32" text-anchor="middle">1 Headline</text><text class="s" x="170" y="52" text-anchor="middle">for everyone, plain words</text><rect class="d-soft" x="30" y="76" width="280" height="56" rx="10" stroke-width="2"/><text x="170" y="100" text-anchor="middle">2 Core</text><text class="s" x="170" y="120" text-anchor="middle">at the newest person’s level, short</text><rect class="d-gold" x="50" y="144" width="240" height="56" rx="10" stroke-width="2"/><text x="170" y="168" text-anchor="middle">3 Deep layer</text><text class="s" x="170" y="188" text-anchor="middle">offered: after, handout, link</text></svg>', alt:"Three stacked boxes, each narrower than the one above: 1 headline, for everyone, in plain words; 2 core, at the newest person’s level, short; 3 deep layer, offered after the talk, in a handout or a link.", cap:"Everyone hears the headline. Fewer people need each deeper layer."},
      "Two more habits help in mixed groups:",
      {list:["**Give experts a reason to stay.** “If you already know this part, here’s a quick reminder before the new part.” This respects them without singling anyone out.","**Use the experts.** “Kemal has done this for years. Kemal, what do new people usually get wrong?” Experts feel valued, and beginners hear from someone with experience."]},
      {warn:"Don’t say “for the beginners in the room” or “the simple version for some of you”. It singles people out and can embarrass them."}
    ]},
    {h:"Words that talk down", body:[
      "Some small words make listeners feel slow, especially beginners:",
      {list:["**“Just” and “simply”:** “Just click Export.” If it doesn’t work for them, they feel it is their fault.","**“Obviously”, “of course”, “as everyone knows”:** if it isn’t obvious to them, they feel left out.","**“The dumbed-down version”:** it suggests listeners are not smart.","**“It’s easy”:** say how many steps there are instead."]},
      "The opposite problem happens with experts: using jargon to sound clever, or over-explaining to prove you know the topic. Both lose trust.",
      {key:"Adjust the level of the explanation, not your respect for the listener."}
    ]},
    {h:"Your turn 2: the same rules, two listeners", body:[
      {h:"Your turn 2"},
      {lab:"speak", task:"a1u9-l6-s1", t:"Your turn 2: two versions", prompt:"Explain the recycling rules on the card twice, about 30 seconds each (about a minute in total), with a short pause between. First, to a new resident who has never sorted recycling in this city. Then, to a building manager who knows the old rules well.", seconds:60, textLabel:"Your card", text:"**Recycling rules in an imaginary city**\n\n**Blue bin:** paper and cardboard.\n\n**Yellow bin:** plastic bottles and cans. New from January: also soft plastics, such as bags and wrappers.\n\n**Green bin:** food scraps.\n\n**Gray bin:** everything else.\n\nRinse containers before you put them in.\n\n**Pickup:** new from January: Thursdays (it used to be Tuesdays).\n\n**Version 1:** to a new resident (about 30 seconds).\n\n**Version 2:** to a building manager who knows the old rules (about 30 seconds).", rubric:["Version 1 explained what each bin is for, from the beginning","Version 1 gave at least one example for a bin","Version 2 started with what changed","Version 2 left out what the manager already knows","Each version took about 30 seconds"], model:"Here, recycling goes into four bins. Blue is for paper and cardboard, like cereal boxes."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Version 1: “Here, recycling goes into four bins. Blue is for paper and cardboard, like cereal boxes. Yellow is for plastic bottles and cans, and from January, also soft plastic like shopping bags. Green is for food scraps, and gray is for everything else. Rinse containers first, so they don’t smell. The bins are collected on Thursdays, so put them out on Wednesday evening.”\n\nVersion 2: “Two changes from January. Soft plastics, bags and wrappers, now go in yellow. And pickup moves from Tuesday to Thursday, so you’ll need to put the bins out on Wednesday evening instead. Everything else stays the same. I’ll put a notice in the lobby for the residents.”", label:"Model answer (about 30 seconds each)"},
      "Version 2 also links the change to the manager’s routine: the bins now go out on Wednesday evening *instead* of Monday. Saying what a change means for someone’s work is the kind of detail experts value."
    ]},
    {h:"Your turn 3: a layered opening", body:[
      {h:"Your turn 3"},
      "You will explain a new online booking system for meeting rooms to your whole team. Some people have used booking systems for years; two people started this month. In your notes, write the three layers: a headline for everyone, a short core with one example, and one sentence that offers the deep layer. Don’t single out the new people.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Headline: “From Monday, we book meeting rooms in the calendar app instead of on the paper sheet by the door.”\nCore: “You open a new event, choose ‘Add room’, and pick a room that shows as free. For example, for our Tuesday team meeting, you’d pick Room B, and it appears on everyone’s calendar.”\nDeep layer: “If you want to set up repeating bookings or see who booked a room, I’ll send a short guide, and I’m happy to show anyone after this meeting.”", label:"Model layered explanation"},
      "The experienced people get the change in one sentence. The new people get the steps and an example. Nobody is named as a beginner."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["One version for every listener","Adjust: more support for beginners, less for experts"],["All the exceptions on day one","Give the normal case first and the exceptions later"],["Defining terms experts know","Use their terms and lead with what is new"],["Aiming at the middle of a mixed group","Give a headline and a short core, and offer the deep layer"],["“Just”, “simply”, “obviously”","Say the step without the judging word"]]}
    ]},
    {h:"Key words", body:[
      {terms:["expertise-reversal-effect","layered-explanation","mixed-audience"]}
    ]}
   ],
   try:[
    {id:"a1u9-l6-x1", after:1, type:"mcq", q:"What is the expertise reversal effect?", options:[
      {t:"Experts learn less than beginners in every situation, whatever the teaching method and the topic", why:"The effect isn’t about every situation. It’s about methods that help beginners but not experts."},
      {t:"Methods that help beginners can lose value, or even hurt, for people with more experience", ok:true, why:"Kalyuga, Sweller and their colleagues define the effect like this."},
      {t:"Beginners become experts faster when they are taught by beginners", why:"The effect isn’t about who teaches the beginners."},
      {t:"Experts forget things when they explain them", why:"The effect is about how people learn from explanations. It has nothing to do with forgetting."}]},
    {id:"a1u9-l6-x2", after:1, type:"mcq", q:"Why can a full beginner-level explanation slow down experienced listeners?", options:[
      {t:"They have to process information they already know, which takes attention from the new part", ok:true, why:"It takes extra work to compare what you hear with what you already know."},
      {t:"Experts are not interested in learning anything new at all", why:"Experts may be very interested, but they have to process too much at once."},
      {t:"Beginner explanations are usually wrong, or at least too simple to be accurate", why:"A beginner explanation can be completely correct and still slow experts down."},
      {t:"Experts can’t understand simple words", why:"Experts understand simple words, of course. It’s extra work for them to hear things that they already know."}]},
    {id:"a1u9-l6-x3", after:3, type:"sort", q:"You’re explaining something. Is each of these better for beginners or for experts?", buckets:["Beginners","Experts"], items:[
      {t:"Define each new term the first time", b:0, why:"Beginners don’t know these words yet, so they need an explanation."},
      {t:"Lead with what changed", b:1, why:"Experts already know the rest, so they want to hear what’s new."},
      {t:"Give an example for each main idea", b:0, why:"With an example, beginners can imagine what the idea means."},
      {t:"Give the evidence for the change", b:1, why:"Experts often want to judge for themselves if the change makes sense."},
      {t:"Leave out the rare exceptions for now", b:0, why:"Beginners should learn the normal case first. The exceptions can come later."},
      {t:"Invite challenge: “What problems do you see?”", b:1, why:"Experts know the topic well, so they may see problems that you missed."}]},
    {id:"a1u9-l6-x4", after:3, type:"mcq", q:"Gustavo tells experienced accountants about a new tax form. Which opening fits them best?", options:[
      {t:"“A tax form is a document that you send to the tax office every year.”", why:"The accountants know this very well. It wastes their time, and it can sound disrespectful."},
      {t:"“Line 14 is new this year: it replaces the old home-office allowance.”", ok:true, why:"The accountants hear at once what has changed, in words that they use themselves."},
      {t:"“Taxes have a long history going back to ancient Egypt.”", why:"The accountants need to know about the new form, not about ancient Egypt."},
      {t:"“This might be a bit complicated for some of you, so I’ll go slowly today.”", why:"The accountants are experts, so this sounds as if Gustavo doesn’t take them seriously."}]},
    {id:"a1u9-l6-x5", after:7, type:"order", q:"Put the layers of an explanation for a mixed group in order.", items:[
      {t:"A headline for everyone, in plain words", why:"Everyone needs the main point first."},
      {t:"A short core at the newest person’s level, with an example", why:"Beginners get what they need here, and it’s short enough for the experts to stay with you."},
      {t:"An offer of more detail: after the meeting, a handout or a link", why:"Some people want more detail, so you offer it. You don’t make everyone listen to it."}]},
    {id:"a1u9-l6-x6", after:7, type:"mcq", q:"Halima explains a new safety rule to a team of six experienced workers and two new ones. What should she do?", options:[
      {t:"Say “This part is for the two new people” and look at them", why:"Everybody would look at the two new people, and that can embarrass them."},
      {t:"Use the expert version, and give the new people a guide to read later", why:"The new people need to understand the main part during the meeting too."},
      {t:"Say “If you know this part, here’s a quick reminder”, give a short core, and offer more detail after", ok:true, why:"The experienced workers feel respected, and the new ones get what they need without being named."},
      {t:"Give the full beginner version, slowly, to be safe", why:"The experienced workers may stop listening before Halima gets to the new part."}]},
    {id:"a1u9-l6-x7", after:8, type:"spot", q:"A trainer explains a spreadsheet tool. Tap the words that may talk down to listeners.", ask:"may talk down", parts:[
      {t:"“To make a chart,", flag:false, why:"The trainer only says what the steps are for, and that’s fine."},
      " ",{t:"you just", flag:true, why:"With “just,” it sounds very easy. If it doesn’t work, people blame themselves."},
      " ",{t:"select the data and click Insert.", flag:false, why:"The trainer says clearly what to do here."},
      " ",{t:"Obviously,", flag:true, why:"If it isn’t obvious to someone, they feel left out."},
      " ",{t:"the chart appears next to the table.", flag:false, why:"Listeners can check if it worked, so this part is useful."},
      " ",{t:"It’s easy.”", flag:true, why:"Listeners don’t learn anything from this sentence, and someone who has trouble may feel slow."}]},
    {id:"a1u9-l6-x8", after:4, type:"mcq", q:"In the example of the recycling rules, which detail is in the expert version but not in the beginner version?", options:[
      {t:"What goes in the blue bin", why:"You only find this in the beginner version, because the building manager already knows it."},
      {t:"That pickup used to be on Tuesdays", ok:true, why:"The manager knows the old day, so “from Tuesday to Thursday” tells her what changed. A new resident needs only the new day."},
      {t:"An example for the blue bin, such as cereal boxes", why:"You only find this in the beginner version. Experts don’t need examples of things that they already deal with."},
      {t:"That containers should be rinsed first", why:"You only hear this in the beginner version. For the manager, it’s part of “everything else stays the same.”"}]}
   ],
   apply:{intro:"Notice the level of explanations around you this week, and adjust your own. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Two versions of one explanation", how:[
       "Choose something you explain at work, in class or at home.",
       "Write two versions: one for a beginner, one for someone who knows the topic. Use the beginner and expert checklists from this lesson.",
       "If you explain it to a mixed group, use the three layers.",
       "Afterward, notice whether anyone looked bored or lost, and which version they needed."],
      write:"The topic… Beginner version (key points)… Expert version (what is new)… Headline, core, deep layer… What I noticed…"}],
    proof:"A beginner version and an expert version of one explanation, and a layered plan for a mixed group."},
   read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.4 “Guidelines for Preparing an Informative Speech”", note:"Read “Don’t Be Too Broad” and “Keep in Mind Audience Diversity”."}]
  },
  /* ===================== LESSON 7 · Visuals that help ===================== */
  {id:"a1u9-l7", title:"Visuals that help an explanation", minutes:60,
   hook:{q:"A speaker explains a diagram out loud. Should the same words also appear as text on the screen?", options:["Yes: people learn more when they hear and read the same words","No: on-screen text that repeats the speaker doesn’t help people learn more","Only if the room is large and the screen is far away","Only if the talk is longer than ten minutes"], answer:1,
     reveal:"**No.** Richard Mayer, a psychologist who has studied learning from words and pictures for decades, summarizes it this way: people do not learn more deeply when on-screen text is added to narrated graphics. A picture plus your voice is usually better than a picture, your voice and a block of text. This lesson shows how to use any visual, from a slide to a quick sketch, so that it helps your explanation instead of competing with it."},
   goals:[
     "Explain why words plus a picture often beat words alone",
     "Use three principles: cut extras, signal what matters, don’t repeat your words on screen",
     "Introduce, show and explain a visual, one part at a time",
     "Describe a visual out loud for people who can’t see it well"
   ],
   learn:[
    {h:"Words plus pictures", body:[
      {lead:"Some things are much easier to show than to say: a route, a shape, a trend, how parts fit together."},
      "Mayer’s [[multimedia-principle|multimedia principle]] says that people learn more deeply from words and graphics than from words alone. A “graphic” can be a diagram, a photo, a chart, a map, an object you hold up or a sketch on a whiteboard.",
      "Directions are an example. In lesson 4, the landmarks did a lot of work. A quick sketch of the two turns, with the fountain and the post office, does even more.",
      "This lesson is about **speaking with** a visual: what you say while people look at it. How to design slides is covered in Digital Foundations, Unit 10 (“Presentations people remember”), with its guide to {{slide-visuals|visuals on slides}}."
    ]},
    {h:"Three principles for speaking with a visual", body:[
      "Mayer and his colleagues have tested many design principles. Three of them matter most when you speak:",
      {list:["**Cut the extras.** People learn more deeply when material that isn’t needed is left out. A funny photo or an interesting side fact can pull attention away from the point. Digital Foundations calls these [[seductive-details|seductive details]]. Mayer calls this the coherence principle.","**Signal what matters.** The [[signaling-principle|signaling principle]]: cues that highlight the important parts help people learn. Point, highlight, circle, or say “Look at the red bar.”","**Don’t put your words on the screen as well.** The [[redundancy-principle|redundancy principle]]: adding on-screen text that repeats your narration doesn’t help people learn more deeply. A few labels are fine; full sentences that you then read aloud are not."]},
      "A fourth point follows from Mayer’s research too: **talk about a picture while people can see it**, not before you show it or after you take it away.",
      {tip:"If your slide has full sentences, people will read them while you talk, and they will hear less of what you say. Say the sentences, and show only the picture on the screen."},
      "Live captions are a different matter. They help people who are deaf or hard of hearing, and anyone in a noisy room or with a weak connection. If your meeting tool offers captions, turn them on."
    ]},
    {h:"Introduce, show, explain", body:[
      "A visual works best when you guide the eyes. Use this sequence:",
      {ol:["**Introduce it:** say what they are about to see. “Here’s a plan of our floor.”","**Show it, and pause.** Give people two or three seconds of silence to look. They will look anyway, so let them.","**Point to one part at a time:** “We are here, by the kitchen.” Say where to look before you explain it.","**Explain** that part. Then point to the next one.","**Remove it or move on** when you’re finished. A picture left up keeps pulling eyes away from you."]},
      "Face the people, not the screen. Glance at the visual to point, then turn back to speak. Unit 5 (“Body, face and space”) covered eye contact with a room and with a camera.",
      {ex:"“Here’s a plan of our floor. (pause) We’re here, by the kitchen: the blue dot. If the alarm sounds, follow the green arrow, down the corridor to Exit A, the stairs at the end. Don’t use the elevator: it’s marked with a red cross. Once you’re outside, go to the meeting point, in the parking lot across the street: the green circle. So: green arrow, stairs, parking lot.”", label:"Example: a fire exit plan at a staff meeting"}
    ]},
    {h:"Low-tech visuals", body:[
      "Many of the best visuals need no screen:",
      {list:["**A sketch you draw while you talk.** Drawing step by step signals the order, and the listener watches it grow. Draw big and simple: boxes, arrows, a few words.","**An object.** Hold up the real thing: the form, the part, the tool. Hold it still and high enough for everyone to see.","**Your hands.** Gestures can show size, shape, direction and order (Unit 5 called these [[illustrator-gesture|illustrator gestures]]).","**A handout.** If people need to write on it or follow along, give it before. If it would distract them, give it after and say so: “You’ll get this on paper at the end.”"]},
      {warn:"Passing an object around a group while you talk means each person looks at it at a different time, and the next part of your talk is lost for whoever is holding it. Show it from the front, or let people look after."}
    ]},
    {h:"Your turn 1: fix the slide and the script", body:[
      {h:"Your turn 1"},
      "Siddharth is explaining a new booking rule at a sports club. Here is his slide and what he says. In your notes, list the problems, then write what the slide should show and what he should say.",
      {ex:"Slide: a photo of a famous tennis player (no connection to the rule), and this text: “From May 1, members can book courts up to 7 days in advance instead of 14 days. Each member can have at most 2 bookings at a time. Bookings not used without canceling 24 hours before will count as used.”\n\nSiddharth: (turns to the screen and reads the text aloud, word for word)", label:"Siddharth’s slide and script"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** The problems: the photo is an extra with no link to the rule (a seductive detail); the slide repeats his words in full sentences (redundancy); he faces the screen and reads, so nobody sees his face, and the slide delivers the message instead of him.",
      {ex:"Slide: three short labels with small icons: “Book 7 days ahead (was 14)” · “Max 2 bookings” · “Cancel 24 h before”.\n\nSiddharth (facing the members): “Three changes to court bookings from May first. (pause) First, the top line: you can book up to seven days ahead, not fourteen. Second: at most two bookings at a time. And third, the one people forget: if you can’t come, cancel at least a day before. Otherwise, it counts as one of your two.”", label:"Model slide and script"},
      "The slide now has labels, not sentences. Siddharth signals where to look (“the top line”) and explains each change in his own words, facing the room."
    ]},
    {h:"On a call or video", body:[
      "When you share a screen, you can’t see where people are looking, and some people may see a very small picture on a phone, or only hear you.",
      {list:["**Say what is on the screen:** “You should now see a floor plan with a green arrow.” Then ask: “Can everyone see it?”","**Move the pointer slowly,** and say where it is: “I’m pointing at the stairs, bottom right.”","**Zoom in** on the part you are explaining.","**Stop sharing** when you’re done, so you can see faces again."]},
      "Describe the key point of every visual out loud. A short [[visual-description|visual description]] (“The chart shows that waits are longest on Mondays”) helps people who are blind or have low vision, people on a phone, and anyone who looked away for a moment. If the meaning of your talk depends on a picture, the meaning should also be in your words."
    ]},
    {h:"Your turn 2: talk through the plan", body:[
      {h:"Your turn 2"},
      {fig:'<svg viewBox="0 0 340 290"><rect class="d-panel" x="10" y="10" width="320" height="200" rx="6" stroke-width="2"/><rect class="d-soft" x="20" y="20" width="90" height="70" rx="4" stroke-width="2"/><text class="s" x="65" y="60" text-anchor="middle">Kitchen</text><rect class="d-soft" x="230" y="20" width="90" height="70" rx="4" stroke-width="2"/><text class="s" x="275" y="54" text-anchor="middle">Elevator</text><path class="d-rose" d="M260 64 L290 84 M290 64 L260 84" stroke-width="3"/><rect class="d-soft" x="20" y="130" width="90" height="70" rx="4" stroke-width="2"/><text class="s" x="65" y="170" text-anchor="middle">Meeting room</text><rect class="d-sage" x="250" y="130" width="70" height="70" rx="4" stroke-width="2"/><text class="s" x="285" y="160" text-anchor="middle">Exit A</text><text class="s" x="285" y="176" text-anchor="middle">stairs</text><circle class="d-lup" cx="125" cy="80" r="9" stroke-width="2"/><text class="s" x="125" y="114" text-anchor="middle">you</text><path class="d-sage" d="M138 110 H 230 V 160 H 248" stroke-width="5" fill="none"/><path class="d-sage" d="M240 152 L250 160 L240 168" stroke-width="4" fill="none"/><text class="s" x="185" y="100" text-anchor="middle">corridor</text><circle class="d-sage" cx="170" cy="250" r="22" stroke-width="2"/><text class="s" x="170" y="246" text-anchor="middle">meeting</text><text class="s" x="170" y="260" text-anchor="middle">point</text><text class="s" x="270" y="250" text-anchor="middle">parking lot,</text><text class="s" x="270" y="264" text-anchor="middle">across the street</text></svg>', alt:"A simple floor plan. A dot labeled you, by the kitchen. A green arrow goes along the corridor to Exit A, the stairs, at the bottom right. The elevator, top right, is crossed out. Below the building, a green circle marks the meeting point in the parking lot across the street.", cap:"An invented floor plan for Your turn 2."},
      {lab:"speak", task:"a1u9-l7-s1", t:"Your turn 2: talk through the plan", prompt:"Imagine you share the floor plan on a video call. Some people are on a phone and may see only a small picture. In about 60 seconds: say what is on the screen, point to one part at a time with signals like “the green arrow”, explain the route to the exit and the meeting point, and end with the one thing to remember.", seconds:60, textLabel:"Your card", text:"**The floor plan (shown in the lesson)**\n\n- A dot marked “you”, near the top on the left: you are here, by the kitchen.\n\n- A green arrow: along the corridor to Exit A, the stairs, bottom right.\n\n- The elevator, top right: crossed out. Don’t use it in a fire.\n\n- A green circle: the meeting point, in the parking lot across the street.\n\n**Your task (about 60 seconds):** you are sharing this plan on a video call. Some people see only a small picture on a phone.", rubric:["I said what is on the screen before I explained it","I pointed to one part at a time, with signals like “the green arrow” or “bottom right”","I explained the route: corridor, Exit A, the stairs","I said not to use the elevator","I described the meeting point in words, as well as pointing to it","I ended with the one thing to remember"], model:"You should see a floor plan of our office. The dot marked “you”, near the top on the left, is where we are."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“You should now see a floor plan of our office. If you’re on a phone, don’t worry, I’ll describe it. The dot marked “you”, near the top on the left, is where we are, by the kitchen. If the alarm sounds, follow the green arrow: along the corridor, to Exit A at the bottom right. That’s the stairs. At the top right is the elevator, crossed out: don’t use it in a fire. Once you’re outside, go to the meeting point. That’s the green circle, in the parking lot across the street. So, the one thing to remember: stairs, not the elevator, then the parking lot.”", label:"Model answer (about 60 seconds)"},
      "Someone listening without the picture could still follow this route. That is a good test for any visual."
    ]},
    {h:"Your turn 3: plan a sketch", body:[
      {h:"Your turn 3"},
      "Go back to the directions from lesson 4: from the station, turn left, pass the red post office, turn right at the fountain, and the community center is the third building on the left. Plan a sketch you could draw on paper or a whiteboard while you explain. In your notes, write what you draw **first, second, third and fourth**, and what you say while you draw each part.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. Draw: a box at the bottom, labeled “Station”. Say: “We start at the station, here, at the Market Street exit.”\n2. Draw: a line going left, with a small square labeled “Post office” on the right of it. Say: “Turn left and walk past the red post office, on your right.”\n3. Draw: a circle labeled “Fountain”, and a line turning right. Say: “At the fountain, turn right.”\n4. Draw: three boxes on the left, and a star on the third. Say: “The community center is the third building on your left. If you reach the park, you’ve gone too far.”", label:"Model sketch plan"},
      "Each part of the drawing appears as you say it, so the sketch signals where to look. Keep it simple: lines, boxes and short labels."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Full sentences on the slide, read aloud","Short labels on screen; the sentences are spoken"],["Decorative pictures with no link to the point","Cut the extras"],["Talking to the screen","Glance to point, then face the people"],["Showing everything at once","Introduce, show, pause, point, explain"],["Meaning only in the picture","Describe the key point in words too"]]}
    ]},
    {h:"Key words", body:[
      {terms:["multimedia-principle","signaling-principle","redundancy-principle","visual-description"]}
    ]}
   ],
   try:[
    {id:"a1u9-l7-x1", after:0, type:"mcq", q:"What does Mayer’s multimedia principle say?", options:[
      {t:"People learn more deeply from words and graphics than from words alone", ok:true, why:"Mayer describes the principle in this way."},
      {t:"People learn best from graphics with no words at all", why:"According to the principle, words and graphics work best together."},
      {t:"Slides should contain as much text as possible, so that people can read along", why:"Mayer’s research shows something different: extra text can make learning harder."},
      {t:"Videos are always better than live talks", why:"The principle is about using words and pictures together, not about video."}]},
    {id:"a1u9-l7-x2", after:1, type:"mcq", q:"Laila puts her whole script on the slides and reads it aloud. Which principle does this go against most directly?", options:[
      {t:"The multimedia principle", why:"Laila does use words and a screen. The problem is that the same text is there twice."},
      {t:"The redundancy principle", ok:true, why:"The text on the screen repeats what Laila says, and that doesn’t help people learn more deeply."},
      {t:"The expertise reversal effect", why:"That effect is about how much your listeners already know."},
      {t:"The signaling principle", why:"Signaling means that you highlight what matters. Laila’s main problem is that the slides repeat her words."}]},
    {id:"a1u9-l7-x3", after:1, type:"match", q:"Match each principle to what a speaker does.", pairs:[
      ["Coherence: cut the extras","Removes the funny photo that has no link to the point","The photo isn’t needed, and it would only distract people from the point."],
      ["Signaling","Says “Look at the red bar” and points","The speaker’s words and hand show people where to look."],
      ["Redundancy","Shows labels, not the full sentences being spoken","It doesn’t help people if they have to read the same sentences that they hear."],
      ["Timing: talk while the picture is up","Explains the chart while people can see it","People learn better when they hear the words and see the picture at the same time."]]},
    {id:"a1u9-l7-x4", after:2, type:"order", q:"Put the steps for using a visual in order.", items:[
      {t:"Say what they are about to see", why:"Tell people what’s coming, so that they know what to look for."},
      {t:"Show it and pause", why:"People will look at the picture anyway, so give them a moment."},
      {t:"Point to one part", why:"Show people where to look before you explain it."},
      {t:"Explain that part", why:"Everyone is looking at the right part now, so your words match what they see."},
      {t:"Remove it or move on", why:"If you leave the picture up, people will keep looking at it."}]},
    {id:"a1u9-l7-x5", after:2, type:"mcq", q:"While explaining a chart on a big screen, where should Joaquín mostly look?", options:[
      {t:"At the screen, so he can read the numbers aloud correctly", why:"If Joaquín reads from the screen, he has to turn away from the people."},
      {t:"At the people, glancing at the screen only to point", ok:true, why:"Joaquín should face the people, and look at the screen only when he points to something."},
      {t:"At his notes the whole time, to stay on track", why:"If Joaquín only looks at his notes, he can’t see the people and they can’t see his face."},
      {t:"At the floor, to avoid distracting the audience from the chart", why:"If Joaquín looks at the floor, he loses contact with his listeners."}]},
    {id:"a1u9-l7-x6", after:3, type:"mcq", q:"Ewa will explain a form that people need to fill in during her talk. When should she hand it out?", options:[
      {t:"At the end, so it doesn’t distract them", why:"People need the form during the talk, because they have to fill it in."},
      {t:"Before she starts, so they can follow and write on it", ok:true, why:"If people should use a handout during the talk, they need to have it before you start."},
      {t:"In the middle, passed from person to person one copy at a time", why:"If one copy goes around, everyone sees it at a different time."},
      {t:"Never: she should only show it on a screen", why:"People need their own copy, or they can’t fill it in."}]},
    {id:"a1u9-l7-x7", after:6, type:"mcq", q:"On a video call, Tomasz shares a chart. Some people are on phones. What should he do?", options:[
      {t:"Say “As you can all see…” and move on", why:"Some people can’t see the chart well, and Tomasz doesn’t say what it shows."},
      {t:"Say what is on the screen and describe the key point out loud", ok:true, why:"When Tomasz describes the key point, people with small screens or poor eyesight can follow too."},
      {t:"Read every number on the chart, from left to right, so nobody misses anything", why:"Nobody can remember that many numbers. Tomasz should describe the key point instead."},
      {t:"Stop sharing and send the chart by email after the call", why:"People need to understand the chart during the call, not afterward."}]},
    {id:"a1u9-l7-x8", after:1, type:"spot", q:"Tap the parts of this speaker’s plan that go against the principles in this lesson.", ask:"goes against a principle", parts:[
      {t:"Slide 1: a map of the new bus route, with the new stops circled.", flag:false, why:"The map belongs to the topic, and the circles show people where to look."},
      " ",{t:"Slide 2: a cartoon of a bus driver, “just for fun”.", flag:true, why:"The cartoon has nothing to do with the point, so cut it."},
      " ",{t:"Slide 3: the full text of the schedule changes, which I will read aloud.", flag:true, why:"The slide repeats every word that she says, and that’s redundancy."},
      " ",{t:"While slide 1 is up, I’ll point to each new stop as I name it.", flag:false, why:"She shows people where to look and explains the picture while they see it."}]}
   ],
   apply:{intro:"Use one visual in a real explanation this week, even a quick sketch on paper. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Speak with a visual", how:[
       "Choose something you will explain soon that is easier to show than to say: a route, a layout, a trend, how parts fit together.",
       "Make or choose one simple visual: a sketch, a photo, a chart or an object. Cut anything that isn’t needed.",
       "Explain it with the sequence: introduce, show and pause, point, explain, move on. Describe the key point in words too.",
       "Afterward, note whether the listener looked at the right part at the right time."],
      write:"What I explained… My visual… What I cut… My visual description in one sentence… What happened…"}],
    proof:"A fixed slide and script, a talk-through of a floor plan, and a sketch plan for one explanation."},
   read:[{book:"eps", where:"Chapter 9 “Presentation Aids in Speaking”, Sections 9.1 to 9.3 and 9.5", note:"What presentation aids are for, the main types, and low-tech aids such as objects, flip charts and handouts."}]
  },
  /* ===================== LESSON 8 · Demonstrations and how-to ===================== */
  {id:"a1u9-l8", title:"Demonstrations and how-to", minutes:60,
   hook:{q:"Many teachers use a three-step order for teaching a hands-on skill. Which order is it?", options:["You do, we do, I do","I do, we do, you do","We do, I do, you do","I do, you do, we do"], answer:1,
     reveal:"**I do, we do, you do.** First you show it, then the learners do it with you, then they do it on their own while you watch. The idea behind it comes from P. David Pearson and Margaret Gallagher (1983), who described the **gradual release of responsibility** in a paper on teaching reading comprehension: the teacher does less, and the learner does more, step by step. “I do, we do, you do” is the short form teachers use today. This lesson shows how to give a demonstration that people can follow and then repeat themselves."},
   goals:[
     "Decide when to show instead of tell, and set up so everyone can see",
     "Narrate a demonstration: what you do, why, and what to notice",
     "Use “I do, we do, you do” to hand over a skill",
     "Guide someone through a task on the phone or on video"
   ],
   learn:[
    {h:"Show, don’t only tell", body:[
      {lead:"Some things are almost impossible to learn from words alone: folding, knotting, mixing, using a tool, finding a setting on a screen."},
      "A [[demonstration-speech|demonstration]] is an explanation where you show the process with your hands while you explain it. The *Exploring Public Speaking* authors note that process speeches are often called demonstration or “how to” speeches, because showing the process is the clearest way to teach it.",
      "Everything from lesson 4 still applies: an overview, one action per step, warnings before the step, checkpoints. A demonstration adds three things: people must be able to **see**, you must **narrate** what your hands are doing, and the learners must **try it themselves** before they leave."
    ]},
    {h:"Set up so everyone can see", body:[
      {list:["**Show the result first.** “Here’s what we’re making.” People follow the steps better when they know where they lead.","**Prepare everything in order** before you start, so you don’t search for things while people wait.","**Work at the height of their eyes,** or let a small group stand close. With a larger group, a camera on your hands and a screen can help.","**Watch out for the mirror.** When you face a group, your right hand is on their left. For hand movements, turn to face the same way as them, or say “your left” and “your right” clearly."]},
      {fig:'<svg viewBox="0 0 340 236"><rect class="d-gold" x="110" y="10" width="120" height="56" rx="10" stroke-width="2"/><text x="170" y="34" text-anchor="middle">You</text><text class="s" x="170" y="54" text-anchor="middle">facing the group</text><rect class="d-rose" x="10" y="20" width="88" height="40" rx="8" stroke-width="2"/><text class="s" x="54" y="44" text-anchor="middle">your RIGHT</text><rect class="d-soft" x="242" y="20" width="88" height="40" rx="8" stroke-width="2"/><text class="s" x="286" y="44" text-anchor="middle">your left</text><path class="d-ink" d="M54 66 V150 M286 66 V150" stroke-width="2" stroke-dasharray="5 5"/><rect class="d-sage" x="110" y="150" width="120" height="56" rx="10" stroke-width="2"/><text x="170" y="174" text-anchor="middle">The group</text><text class="s" x="170" y="194" text-anchor="middle">facing you</text><rect class="d-rose" x="10" y="158" width="88" height="40" rx="8" stroke-width="2"/><text class="s" x="54" y="182" text-anchor="middle">their LEFT</text><rect class="d-soft" x="242" y="158" width="88" height="40" rx="8" stroke-width="2"/><text class="s" x="286" y="182" text-anchor="middle">their right</text><text class="s" x="170" y="228" text-anchor="middle">Seen from above: same side, opposite names.</text></svg>', alt:"Seen from above: you face the group, and the group faces you. Your right hand is on the same side as the group’s left hand, and your left is on the same side as their right.", cap:"The mirror problem: when you face someone, your right is on the same side as their left."}
    ]},
    {h:"Narrate: what, why and what to notice", body:[
      "During a demonstration, people watch your hands and listen at the same time. Your words should match what your hands are doing at that moment. Three kinds of sentences help most:",
      {list:["**What you are doing:** “I’m folding the edge toward me.”","**Why:** “I press it flat, so the air comes out.” People remember a step better when they know its reason, and they can adapt it when something is different.","**What to notice:** “See how the dough doesn’t stick to my fingers anymore? That’s when it’s ready.” This is a checkpoint they can see."]},
      "Saying your thinking out loud like this is called a [[think-aloud|think-aloud]]. It shows learners the decisions an expert makes without noticing, which is the curse of knowledge from lesson 2, made visible.",
      {list:["**Slow down at the hard step,** and do it twice: “Let me show that again, slower.”","**Leave pauses** while your hands work. Silence is fine when people are watching something happen.","**Don’t fill the time with side stories.** People can’t watch your hands and follow a story at once."]}
    ]},
    {h:"I do, we do, you do", body:[
      "Watching is not the same as being able to do it. The [[gradual-release|gradual release of responsibility]] hands the skill over in three stages:",
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-gold" x="10" y="10" width="100" height="120" rx="10" stroke-width="2"/><text x="60" y="40" text-anchor="middle">I do</text><text class="s" x="60" y="68" text-anchor="middle">you show</text><text class="s" x="60" y="86" text-anchor="middle">and narrate</text><rect class="d-soft" x="120" y="10" width="100" height="120" rx="10" stroke-width="2"/><text x="170" y="40" text-anchor="middle">We do</text><text class="s" x="170" y="68" text-anchor="middle">they do it</text><text class="s" x="170" y="86" text-anchor="middle">with you</text><rect class="d-sage" x="230" y="10" width="100" height="120" rx="10" stroke-width="2"/><text x="280" y="40" text-anchor="middle">You do</text><text class="s" x="280" y="68" text-anchor="middle">they do it,</text><text class="s" x="280" y="86" text-anchor="middle">you watch</text><path class="d-ink" d="M10 160 H330" stroke-width="2"/><path class="d-ink" d="M330 160 L320 154 M330 160 L320 166" stroke-width="2"/><text class="s" x="170" y="184" text-anchor="middle">more and more done by the learner</text></svg>', alt:"Three boxes from left to right: I do, you show and narrate; we do, they do it with you; you do, they do it while you watch. An arrow underneath: more and more done by the learner.", cap:"Gradual release: the learner does more at each stage."},
      {list:["**I do:** you demonstrate the whole process once, narrating.","**We do:** the learners do each step at the same time as you, or right after you, with your help.","**You do:** they do the whole thing on their own. You watch, and step in only when needed."]},
      "In the “you do” stage, give feedback on **one thing at a time**, and make it specific: “Press harder on the edge” helps more than “Not quite.” Say what went well too, so they know what to keep."
    ]},
    {h:"An example: folding dumplings", body:[
      "Mei-Ling shows two neighbors how to fold dumplings at a community cooking evening.",
      {ex:"I do: “Here’s what we’re making: a half-moon with little folds on top. (holds one up) I put a spoonful of filling in the middle. Not more, or it won’t close. I wet the edge with my finger, so it sticks. I fold it in half and pinch the middle. Now I make small folds from the middle to each end. Watch this part again, slower… See how the folds are all on one side? That’s what keeps it closed when it cooks.”\nWe do: “Now you, with me. Filling in the middle… wet the edge… fold and pinch the middle. Good. Now the first fold, with me.”\nYou do: “Now do one on your own. I’ll just watch. … That’s closed well. Next one: make your folds a little smaller, so they stay.”", label:"A demonstration with I do, we do, you do"},
      "Notice the why (“so it sticks”, “or it won’t close”), the notice cue (“See how the folds are all on one side?”), the hard step shown twice, and one specific piece of feedback at the end."
    ]},
    {h:"Your turn 1: add the why and the notice", body:[
      {h:"Your turn 1"},
      "Yaw shows a new café worker how to steam milk. His script has the actions but no reasons and nothing to notice. In your notes, add **one why** to at least two steps and **one notice cue**.",
      {ex:"“Fill the jug to just below the spout. Put the steam wand just under the surface of the milk. Turn the steam on. Raise the jug a little after a few seconds. Turn the steam off. Tap the jug on the counter.”", label:"Yaw’s script"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"“Fill the jug to just below the spout, **because the milk grows as you steam it**. Put the steam wand just under the surface of the milk. Turn the steam on. **Listen: you should hear a soft tearing sound, like paper. That means air is going in.** After a few seconds, raise the jug a little, **so the wand goes deeper and the milk turns smooth**. When the jug is too hot to hold comfortably, turn the steam off. Tap the jug on the counter **to break any big bubbles**.”", label:"Model answer to Your turn 1"},
      "The notice cues here use sound and touch as well as sight. Good demonstrations use every sense that helps."
    ]},
    {h:"On the phone or on video", body:[
      "Sometimes you guide someone who has the task in front of them while you can’t see it: a family member on the phone, a colleague on a video call.",
      {list:["**Ask them to say what they see:** “What’s on the screen now?” Their answer is your checkpoint.","**Give one step, then wait:** “Tell me when you’ve done that.” Don’t give the next step until they are ready.","**Use their landmarks,** not yours: “Do you see a gray button with three dots?”","**On video, show your hands or screen from their angle,** close up, and move slowly."]},
      {tip:"If they get lost, go back to the last checkpoint that worked: “OK, let’s go back to where you saw the green check mark.”"}
    ]},
    {h:"Your turn 2: guide a friend on the phone", body:[
      {h:"Your turn 2"},
      {lab:"speak", task:"a1u9-l8-s1", t:"Your turn 2: re-pot a plant by phone", prompt:"A friend calls you: their plant has outgrown its pot, and they have a bigger pot and some soil ready. In about 90 seconds, guide them through re-potting it, using the card. Say the result first, give one step at a time and wait or ask after each one, give the reason for at least one step, and include at least one thing to notice. Imagine their replies in short pauses.", seconds:90, textLabel:"Your card", text:"**Re-potting a small plant (general steps)**\n\n**Before:** water the plant an hour or two earlier, so the soil holds together.\n\n1. Hold the plant at the base of its stem, between two fingers. Turn the old pot upside down.\n\n2. Tap the edge of the pot on a table until the plant slides out.\n\n3. Gently loosen the roots with your fingers. **Notice:** if the roots go round and round in circles, the pot was too small.\n\n4. Put a layer of soil, about 2 to 3 cm, in the new pot.\n\n5. Put the plant in, so the top of the soil is about 2 cm below the rim. This leaves room for water.\n\n6. Fill soil around the sides and press lightly.\n\n7. Water until a little comes out of the bottom.", rubric:["I said the result first","I gave one step at a time and waited or asked after each step","I gave the reason for at least one step","I included at least one thing for them to notice","I left short pauses for their replies","The guide took about 90 seconds"], model:"OK, let’s move your plant into the bigger pot. Hold the plant at the base of the stem, and turn the old pot upside down. Tell me when you’ve got it."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“OK, let’s move your plant into the bigger pot. At the end, it’ll be a bit lower than the rim, with fresh soil all around. Did you water it earlier? Good, that keeps the soil together. First, hold the plant at the base of the stem, between two fingers, and turn the old pot upside down. Tell me when you’ve got it. (pause) Now tap the edge of the pot on the table until it slides out. (pause) Out? Great. Look at the roots. Are they going round in circles? (pause) Yes? That means the old pot was too small. Loosen them gently with your fingers. (pause) Now put a little soil in the new pot, about two or three centimeters. (pause) Put the plant in. The soil should be about two centimeters below the rim, so there’s room for water. (pause) Fill in around the sides and press lightly. (pause) Last step: water it until a little comes out of the bottom.”", label:"Model answer (about 90 seconds)"},
      "The pauses really matter: on the phone, they are the only way to know your friend is still with you."
    ]},
    {h:"Your turn 3: plan I do, we do, you do", body:[
      {h:"Your turn 3"},
      "Plan how you would teach a teenager to check a car’s tire pressure with a simple tire gauge. In your notes, write what happens in each stage: **I do**, **we do**, **you do**. Include one warning or one why, and one piece of specific feedback you might give.",
      "If you don’t drive, use any hands-on skill you know well instead, such as sewing on a button or making a pot of rice.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Before starting: show where the correct pressure is written, often on a label inside the driver’s door or in the car’s manual. Check when the tires are cold, because driving warms the air and raises the pressure.\nI do: “Watch me on this tire. I unscrew the cap, press the gauge straight onto the valve until the hissing stops, and read the number. 32. The label says 33, so it’s a little low.”\nWe do: “Now this tire, together. You take the cap off; I’ll hold the light. Press it on straight… What does it say?”\nYou do: “Do the last two on your own and tell me the numbers.” Feedback: “Good reading. Press a bit more firmly; the hiss means air is escaping.”", label:"Model plan"},
      "Your plan for another skill will look different. Check that each stage gives the learner a little more to do."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting without showing the result","Show the result first: “Here’s what we’re making”"],["Hands doing one thing, words about another","Narrate what your hands are doing now"],["The hard step at full speed","Slow down and do it twice"],["Only “I do”, then everyone leaves","Use I do, we do, you do"],["“Not quite” as feedback","Suggest one specific change at a time"]]}
    ]},
    {h:"Key words", body:[
      {terms:["demonstration-speech","think-aloud","gradual-release"]}
    ]}
   ],
   try:[
    {id:"a1u9-l8-x1", after:0, type:"mcq", q:"Which of these is best taught by a demonstration?", options:[
      {t:"The history of the company’s logo", why:"You can’t show the history of a logo with your hands."},
      {t:"How to tie a tie", ok:true, why:"People learn a skill like this much more easily when they can watch and try it."},
      {t:"Why the city changed its parking rules last spring", why:"People need to hear the reasons, and you can’t show those with your hands."},
      {t:"The opening hours of the library", why:"People only need the information here. They don’t have to learn a skill."}]},
    {id:"a1u9-l8-x2", after:1, type:"mcq", q:"Zainab faces a group and shows a knot with her right hand. Several people use their left hand. What is the best fix?", options:[
      {t:"Tell them they are doing it wrong and start again", why:"The people copied what they saw. The hands look swapped because Zainab is facing them."},
      {t:"Turn to face the same way as the group, or say “your right hand”", ok:true, why:"When you face each other, left and right are swapped. So turn around, or say which hand you mean."},
      {t:"Use both hands, so it doesn’t matter", why:"With two hands, the movement is even harder to copy."},
      {t:"Speak more slowly", why:"People aren’t confused by the speed, but by left and right."}]},
    {id:"a1u9-l8-x3", after:2, type:"sort", q:"Sort these lines from a demonstration by what they do.", buckets:["What I’m doing","Why","What to notice"], items:[
      {t:"“I’m rolling the dough into a ball.”", b:0, why:"The speaker says what their hands are doing."},
      {t:"“I let it rest, so it’s easier to roll out.”", b:1, why:"The speaker says why this step is needed."},
      {t:"“See how it springs back when I press it? Then it’s ready.”", b:2, why:"People can see for themselves when the dough is ready."},
      {t:"“Now I cut it into four pieces.”", b:0, why:"The speaker only describes the action here."},
      {t:"“I flour the table first, or the dough will stick.”", b:1, why:"The speaker gives the reason before anything can go wrong."},
      {t:"“Listen: when it sizzles, the pan is hot enough.”", b:2, why:"People can hear for themselves when the pan is hot enough."}]},
    {id:"a1u9-l8-x4", after:3, type:"order", q:"Put the stages of the gradual release of responsibility in order.", items:[
      {t:"The teacher shows the whole process and narrates it", why:"This is the “I do” stage, because only the teacher does it."},
      {t:"The learners do each step with the teacher’s help", why:"This is the “we do” stage, because everyone does it together."},
      {t:"The learners do it on their own while the teacher watches", why:"This is the “you do” stage, because the learners work alone."},
      {t:"The teacher gives one specific piece of feedback", why:"The learners have tried it alone now, so the teacher can tell them what to change."}]},
    {id:"a1u9-l8-x5", after:2, type:"mcq", q:"During a demonstration, Ibrahim reaches the hardest step. What should he do?", options:[
      {t:"Go faster, so the group doesn’t get bored", why:"If Ibrahim goes faster, the hard step is even harder to follow."},
      {t:"Tell a short story to relax everyone", why:"People can’t listen to a story and watch his hands at the same time."},
      {t:"Slow down, and do it twice", ok:true, why:"If Ibrahim shows it again slowly, people get a second chance to see how it works."},
      {t:"Skip it and come back to it at the end", why:"The learners need this step before they can continue, so Ibrahim can’t skip it."}]},
    {id:"a1u9-l8-x6", after:3, type:"mcq", q:"In the “you do” stage, a learner’s seam is a little uneven. Which feedback helps most?", options:[
      {t:"“Not quite.”", why:"The learner doesn’t know what to change."},
      {t:"“The stitches are even at the start. Keep them the same size to the end.”", ok:true, why:"The learner hears what went well and gets one clear thing to change."},
      {t:"“Let me just do it for you.”", why:"If you do it yourself, the learner can’t practice anymore."},
      {t:"“Everything is wrong; watch me again from the beginning.”", why:"The learner doesn’t find out what exactly was wrong, and may want to give up."}]},
    {id:"a1u9-l8-x7", after:7, type:"mcq", q:"Ama helps her father change a setting on his phone, by phone call. Which line is the best checkpoint?", options:[
      {t:"“It’s easy, you’ll see.”", why:"After this sentence, Ama still doesn’t know what her father sees."},
      {t:"“What do you see on the screen now?”", ok:true, why:"From his answer, Ama can tell if the last step worked."},
      {t:"“Press all the buttons until it works.”", why:"Ama’s father could change other settings by accident."},
      {t:"“On my phone, it’s the blue icon at the top.”", why:"Ama’s phone may look different, so she needs to know what her father sees on his."}]},
    {id:"a1u9-l8-x8", after:2, type:"mcq", q:"Why does a think-aloud help learners?", options:[
      {t:"It fills silence, so the demonstration never feels slow", why:"It’s fine to be silent during a demonstration, so you don’t need to fill the time."},
      {t:"It shows the small decisions an expert makes without noticing", ok:true, why:"When experts say their reasons aloud, learners hear about decisions that they couldn’t see."},
      {t:"It makes the demonstration shorter", why:"A think-aloud usually takes a little more time, not less."},
      {t:"It means the learner doesn’t need to try it alone", why:"Learners still need to try it themselves, and that happens in the “you do” stage."}]}
   ],
   apply:{intro:"Teach one small, hands-on thing to someone this week. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"A real demonstration", how:[
       "Choose a small skill you can teach in a few minutes: a recipe step, a knot, a phone setting, a tool at work.",
       "Show the result first. Narrate what you are doing, why, and what to notice.",
       "Use I do, we do, you do. Give one specific piece of feedback.",
       "Afterward, note which step needed showing twice."],
      write:"The skill… The result I showed first… My why sentences… My notice cue… The step I showed twice… My feedback…"}],
    proof:"A demonstration script with reasons and notice cues, a phone guide, and an I do, we do, you do plan."},
   read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.2 “Types of Informative Speeches”", note:"Read “Type 3: Processes”, which describes demonstration or “how to” speeches."}]
  },
  /* ===================== LESSON 9 · Checking understanding ===================== */
  {id:"a1u9-l9", title:"Checking understanding", minutes:60,
   hook:{q:"A U.S. government guide for doctors and nurses says that when you ask patients “Do you have any questions?”, most of them answer the same way. How?", options:["“Yes”, and then they ask several questions","“No”, even if they have questions","They ask the doctor to repeat everything","They ask to speak to someone else"], answer:1,
     reveal:"**“No”, even if they have questions.** The Agency for Healthcare Research and Quality (AHRQ) advises asking “What questions do you have?” instead, and checking understanding with **teach-back**: asking people to explain the information in their own words. These tools were made for health care, but they work wherever someone explains and someone else must act on it. This lesson shows how to use them."},
   goals:[
     "Explain why “Any questions?” and “Do you understand?” rarely show understanding",
     "Use teach-back, with the responsibility on the explainer",
     "Chunk an explanation and check each chunk",
     "Re-explain in a different way when a check shows a gap"
   ],
   learn:[
    {h:"Why “Any questions?” fails", body:[
      {lead:"You finish explaining, you ask “OK?”, and everyone nods. Two days later, half of them did it wrong. What happened?"},
      "The Agency for Healthcare Research and Quality (AHRQ), a U.S. government agency, publishes a toolkit to help doctors and nurses explain things clearly. It gives direct advice:",
      {list:["Don’t ask “Do you have any questions?” Most patients answer “no”, even if they have questions.","Ask “**What questions do you have?**” instead. This open wording tells people that you expect questions and have time for them.","“Do you understand?” and “Does that make sense?” don’t check understanding either. People tend to answer “yes” either way."]},
      "Why do people say “no” or “yes” when the honest answer is different? Some don’t want to look slow. Some don’t want to take the speaker’s time. Some don’t yet know what they don’t understand. In many workplaces, asking a senior person a question in front of others can feel rude or risky. The AHRQ guide notes that patients may be afraid of seeming ignorant or difficult, and that in some cultures questioning a doctor is considered rude.",
      "An [[open-invitation|open invitation]] (“What questions do you have?”) is a better start. But the strongest check doesn’t ask about questions at all. It asks people to use what they heard."
    ]},
    {h:"Teach-back", body:[
      "[[teach-back|Teach-back]] means asking the listener to explain the information back to you, in their own words. The AHRQ guide describes the method in a few steps:",
      {ol:["**Put the responsibility on yourself:** “I want to make sure I explained this clearly.” It is a check of your explanation, not a test of the listener.","**Ask them to explain it in their own words,** or to show what they will do.","**If something is missing or wrong, explain it again in a different way,** then ask again.","**Repeat** until they can explain it correctly."]},
      {ex:"Pharmacist: “I’ve given you quite a lot of information, and I want to make sure I explained it clearly. Can you tell me how you’re going to take these?”\nCustomer: “One in the morning with breakfast… for ten days.”\nPharmacist: “Yes, one with breakfast. I don’t think I made the evening part clear: there’s also one with dinner. So that’s two a day. How many a day will you take?”\nCustomer: “Two. Breakfast and dinner, for ten days.”\nPharmacist: “Exactly.”", label:"Example: teach-back at a pharmacy"},
      "Notice how the pharmacist takes the blame for the gap (“I don’t think I made the evening part clear”). The customer doesn’t feel tested, and the mistake is caught before it matters."
    ]},
    {h:"Chunk and check", body:[
      "The AHRQ guide also advises against waiting until the end. Break the information into small parts, check each part, then move on. This is [[chunk-and-check|chunk and check]].",
      {fig:'<svg viewBox="0 0 340 170"><defs><marker id="a9b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-soft" x="10" y="20" width="90" height="44" rx="8" stroke-width="2"/><text x="55" y="47" text-anchor="middle">Chunk 1</text><rect class="d-sage" x="10" y="96" width="90" height="44" rx="8" stroke-width="2"/><text x="55" y="123" text-anchor="middle">Check</text><rect class="d-soft" x="125" y="20" width="90" height="44" rx="8" stroke-width="2"/><text x="170" y="47" text-anchor="middle">Chunk 2</text><rect class="d-sage" x="125" y="96" width="90" height="44" rx="8" stroke-width="2"/><text x="170" y="123" text-anchor="middle">Check</text><rect class="d-soft" x="240" y="20" width="90" height="44" rx="8" stroke-width="2"/><text x="285" y="47" text-anchor="middle">Chunk 3</text><rect class="d-sage" x="240" y="96" width="90" height="44" rx="8" stroke-width="2"/><text x="285" y="123" text-anchor="middle">Teach-back</text><path class="d-ink" d="M55 64 V94 M170 64 V94 M285 64 V94" stroke-width="2" marker-end="url(#a9b)"/><path class="d-ink" d="M100 118 Q 112 90 124 50" stroke-width="2" fill="none" marker-end="url(#a9b)"/><path class="d-ink" d="M215 118 Q 227 90 239 50" stroke-width="2" fill="none" marker-end="url(#a9b)"/></svg>', alt:"Three chunks in a row. After each chunk comes a check, and an arrow leads from the check to the next chunk. The last check is a teach-back.", cap:"Check after each chunk, then move on."},
      "In a talk, a chunk is usually one main point. In a one-to-one explanation, it can be two or three steps. A check after a chunk can be short: one question that asks people to use what you just said."
    ]},
    {h:"Questions that show understanding", body:[
      "A good check question can’t be answered with “yes”. It asks the listener to **do something** with the information:",
      {table:[["Weak check","Strong check"],["“Is that clear?”","“So which bin does a pizza box go in?”"],["“Do you understand the steps?”","“What will you do first when you get home?”"],["“OK?”","“What would you do if the machine shows a red light?”"],["“Any questions?”","“What questions do you have about the payment part?”"]]},
      "The strong checks ask people to **apply** (use it in a situation), **choose** (which one?) or **say what they will do**. The authors of *Exploring Public Speaking* make a similar point about online talks: “What questions do you have?” is better than “Any questions?”, and specific questions about what you covered are better still.",
      {tip:"Ask in a warm, curious tone. The same words can sound like a quiz or like an invitation."}
    ]},
    {h:"Your turn 1: stronger checks", body:[
      {h:"Your turn 1"},
      "Rewrite each weak check as a strong one. The topic is in parentheses.",
      {ol:["“Is that clear?” (how to book a meeting room in the calendar app)","“Any questions?” (the new break schedule at work)","“Do you understand?” (how to use the washing machines, from lesson 4)","“Makes sense?” (why the bus leaves from a different stop this week)","“OK, you got it?” (how to save a file to the shared folder)"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** Other good versions are possible.",
      {ol:["“Which room would you book for our Tuesday meeting, and how?”","“What questions do you have about the new break times?”","“What’s the first thing you’ll do before you put your clothes in?”","“So where will you wait for the bus on Thursday?”","“Can you show me where you’d save the report?”"]},
      "Each version asks the listener to use the information or to say what they want to ask. None can be answered with “yes”."
    ]},
    {h:"Groups, cultures and screens", body:[
      "In a group, one person answering a check doesn’t show what the others understood. And some people won’t speak up in front of a group at all. Try:",
      {list:["**Everyone answers at once:** “Show me with your fingers: which bin, one, two or three?” Or everyone writes the answer on paper or in the chat.","**Thinking time:** ask, then wait at least three seconds, often longer, before taking an answer. Unit 5 called this [[wait-time|wait time]].","**Talk in pairs first:** “Tell the person next to you which step comes first.” Then ask a few pairs.","**Seed the questions:** “A question people often ask is: what if I miss my shift? The answer is…” It shows that questions are welcome.","**Offer a private route:** question cards, an online form, or “Come and find me after.”"]},
      "In many settings, asking a speaker a question in public can feel like challenging them, or like admitting a weakness. That varies by workplace, by person and by culture, so don’t assume. Give several ways to ask, and some people will use the private ones.",
      "On a video call, use the chat or a quick poll for checks, and give people a moment before you call on anyone by name."
    ]},
    {h:"When the check shows a gap", body:[
      "A check is only useful if you act on what it shows.",
      {list:["**Don’t repeat the same words louder or slower.** They didn’t work the first time.","**Try a different way:** an example (lesson 3), an analogy, a picture (lesson 7), or a demonstration (lesson 8).","**Re-explain only the part that was missed,** not everything.","**Take the responsibility:** “I didn’t explain that part well. Let me try again.”","**Check again,** with a new question."]},
      {key:"A wrong answer in a teach-back is good news: you found the gap while you can still fix it."}
    ]},
    {h:"Your turn 2: chunk, check and teach-back", body:[
      {h:"Your turn 2"},
      {lab:"speak", task:"a1u9-l9-s1", t:"Your turn 2: the new pickup plan", prompt:"In about 60 seconds, explain the school’s new afternoon pickup plan to a parent, using the card. Explain it in two chunks. After the first chunk, ask one check question that the parent can’t answer with yes or no. At the end, ask for a teach-back, with the responsibility on you. Don’t use “Do you understand?” or “Any questions?”", seconds:60, textLabel:"Your card", text:"**New afternoon pickup plan (practice case)**\n\n**Chunk 1: where and when**\n\nFrom Monday, pickup moves to the side gate on Elm Street, not the main gate. Pickup time is 3:15, not 3:00. Show your yellow pickup card to the teacher at the gate.\n\n**Chunk 2: if you are late**\n\nChildren who are not picked up by 3:30 wait in the library until 4:00. If you will be later than 4:00, call the school office: 555-0128.", rubric:["I explained the plan in two chunks","After chunk 1, I asked a check question that can’t be answered with yes or no","At the end, I asked for a teach-back and took the responsibility for the explanation","I didn’t say “Do you understand?” or “Any questions?”","The explanation took about 60 seconds"], model:"There are a couple of changes to afternoon pickup. From Monday, pickup moves to the side gate on Elm Street, not the main gate."},
      "Imagine the parent’s answers in short pauses. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“There are a couple of changes to afternoon pickup. From Monday, pickup moves to the side gate on Elm Street, not the main gate. And it’s at three fifteen, not three. You show your yellow card to the teacher at the gate. Just so I know I’ve explained it well: where will you wait on Monday, and at what time? (pause) Great. Now, if you’re late: children who aren’t picked up by three thirty wait in the library until four. If you’ll be later than four, call the office at five five five, oh one two eight. I’ve given you quite a lot there, and I want to be sure it was clear. Could you tell me what you’d do if you were running late?”", label:"Model answer (about 60 seconds)"},
      "Both checks ask the parent to use the information. The phone number is said in groups, as in Unit 4, lesson 10."
    ]},
    {h:"Your turn 3: plan the checks", body:[
      {h:"Your turn 3"},
      "You will give a ten-minute welcome talk to new volunteers at a food bank. It has three chunks: **safety** (closed shoes, how to lift boxes), **sorting** (what goes on which shelf, what to throw away), and **shifts** (how to sign up and what to do if you can’t come). In your notes, write one strong check question for each chunk, one way to get everyone to answer at once, and an open invitation for the end.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Safety: “Imagine a box of cans on the floor. Show me how you’d lift it.”\nSorting: “Here’s a can with a dent on the rim, and one with a small dent in the middle. Which one goes on the shelf?”\nShifts: “You signed up for Saturday, and you wake up sick. What do you do?”\nEveryone at once: for sorting, hold up three cards, shelf A, B or “throw away”, and everyone points.\nAt the end: “What questions do you have, about anything we covered? If you’d rather ask in private, I’ll be by the door.”", label:"Model plan"},
      "The safety check is a demonstration by the volunteers: the strongest kind of teach-back."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“Do you understand?” “OK?”","Ask a question that makes them use it"],["“Any questions?” at the very end","“What questions do you have?”, after each chunk"],["Teach-back that sounds like a test","“I want to make sure I explained it clearly…”"],["Repeating the same words louder","Try a different way: an example, a picture or a demonstration"],["Only the confident people answer","Have everyone answer at once, or in pairs"]]}
    ]},
    {h:"Key words", body:[
      {terms:["open-invitation","teach-back","chunk-and-check"]}
    ]}
   ],
   try:[
    {id:"a1u9-l9-x1", after:0, type:"mcq", q:"According to a guide for doctors from the AHRQ, a US health agency, what happens when you ask patients “Do you have any questions?”", options:[
      {t:"Most of them answer “no”, even if they have questions", ok:true, why:"That’s why the guide recommends “What questions do you have?”"},
      {t:"Most of them ask several questions about the details", why:"The guide says that the opposite happens."},
      {t:"They feel the doctor is rushing them, and so they leave without a word", why:"The guide doesn’t say that patients leave. It’s about how they answer."},
      {t:"It works well if asked at the end of the visit", why:"The guide tells doctors to ask during the visit and not to wait until the end."}]},
    {id:"a1u9-l9-x2", after:0, type:"mcq", q:"Which invitation makes questions most welcome?", options:[
      {t:"“Any questions? No? Great.”", why:"The speaker expects a “no” and goes on before anyone can think."},
      {t:"“What questions do you have?”", ok:true, why:"This sounds as if you expect questions and have time for them."},
      {t:"“I’m sure that was clear, but ask me later.”", why:"It sounds as if a question would mean that something was wrong."},
      {t:"“Does that make sense?”", why:"People usually say “yes” to this, even if they didn’t understand."}]},
    {id:"a1u9-l9-x3", after:1, type:"mcq", q:"Which teach-back request puts the responsibility on the explainer?", options:[
      {t:"“Let’s see whether you were listening to me just now. Tell me all the steps.”", why:"This sounds like a test for the listener."},
      {t:"“You understood, right?”", why:"People only have to answer yes or no, so you don’t hear what they understood."},
      {t:"“I want to be sure I explained it clearly. How will you do it at home?”", ok:true, why:"It sounds as if you want to check your own explanation. Then you ask them to say it in their words."},
      {t:"“Repeat exactly what I said, word for word.”", why:"People can repeat words without understanding them. In a teach-back, they use their own."}]},
    {id:"a1u9-l9-x4", after:7, type:"mcq", q:"In a teach-back, Darnell’s new colleague gets the second step wrong. What should Darnell do next?", options:[
      {t:"Say exactly the same explanation again, but more slowly and a little louder", why:"The same words didn’t work the first time, so they probably won’t help now."},
      {t:"Take the blame, explain that step in a different way, and check again", ok:true, why:"In a teach-back, you explain the step again in another way and then ask again."},
      {t:"Explain everything again from the beginning, to be safe", why:"Darnell’s colleague only missed the second step, so there’s no need to repeat everything."},
      {t:"Move on; she’ll learn it on the job", why:"Darnell found the gap with this check, so now is a good time to close it."}]},
    {id:"a1u9-l9-x5", after:2, type:"order", q:"Put the parts of a chunk-and-check explanation of three main points in order.", items:[
      {t:"Explain the first main point", why:"Start with only one small part."},
      {t:"Ask one check question about it", why:"Check that people have understood the first point before you go on."},
      {t:"Explain the second main point", why:"People have understood the first point now, so you can go on."},
      {t:"Ask one check question about it", why:"After the second point, you need to check again."},
      {t:"Explain the third main point", why:"Now only the last part is left."},
      {t:"Ask for a teach-back of the whole", why:"At the very end, you check if people can put everything together."}]},
    {id:"a1u9-l9-x6", after:3, type:"sort", q:"Is each one a weak check or a strong check?", buckets:["Weak check","Strong check"], items:[
      {t:"“Is that clear?”", b:0, why:"People can say “yes” without understanding anything."},
      {t:"“Which form would you use for a refund?”", b:1, why:"The listener has to use the information to choose the right form."},
      {t:"“OK?”", b:0, why:"Most people will only nod."},
      {t:"“What would you do if your card doesn’t work at the gate?”", b:1, why:"The listener has to use the information in a real situation."},
      {t:"“You get it, don’t you?”", b:0, why:"This pushes people to say “yes.”"},
      {t:"“Show me how you’d log in.”", b:1, why:"The listener has to do it, so you can see if it works."}]},
    {id:"a1u9-l9-x7", after:6, type:"mcq", q:"Keiko trains a team where junior staff rarely ask questions in front of managers. Which approach is most likely to surface their questions?", options:[
      {t:"Ask “Any questions?” louder and wait", why:"The junior staff can hear Keiko well. They don’t want to ask in front of their managers."},
      {t:"Ask the managers to leave the room for every training session from now on", why:"That may not be possible, and people still wouldn’t have another way to ask."},
      {t:"Use pair talk, written or anonymous questions, and a private “find me after”", ok:true, why:"If people don’t like to ask in public, they can choose one of these other ways."},
      {t:"Assume that no questions means everyone understood", why:"People often have questions and don’t say so."}]},
    {id:"a1u9-l9-x8", after:7, type:"spot", q:"A teacher checks understanding of a homework rule. Tap the parts that go against this lesson.", ask:"goes against this lesson", parts:[
      {t:"“So, when is the essay due?”", flag:false, why:"The student can only answer if they’ve understood the rule, so this is a strong check."},
      " ",{t:"(Student: “Thursday?”)", flag:false, why:"The teacher can hear from this answer that something isn’t clear, and that’s useful."},
      " ",{t:"“No! I said Tuesday. Weren’t you listening?”", flag:true, why:"The teacher blames the student. It would be better to take the responsibility and explain it again."},
      " ",{t:"“Tuesday. TUES-DAY.”", flag:true, why:"The teacher only says the same word more loudly. Try another way, such as writing it on the board."},
      " ",{t:"“What questions do you have about the length?”", flag:false, why:"The teacher expects questions and names one part to ask about."}]}
   ],
   apply:{intro:"Use a strong check and a teach-back the next time you explain something that someone must act on. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Check, don’t ask “OK?”", how:[
       "Choose an explanation you will give this week: instructions to a family member, a task for a colleague, directions.",
       "Before you start, write one strong check question and one teach-back request that puts the responsibility on you.",
       "Use them. If the answer shows a gap, explain that part in a different way, and check again.",
       "Afterward, note what the check showed that a nod would have hidden."],
      write:"The explanation (a short label)… My check question… My teach-back request… What the check showed… How I re-explained…"}],
    proof:"Five strong checks, a spoken explanation with a check and a teach-back, and a check plan for a three-part talk."},
   read:[{book:"eps", where:"Appendix C “Public Speaking Online”, Section 18.2 “During the Web Speech”", note:"Short advice on inviting questions in online talks."}]
  },
  /* ===================== LESSON 10 · Handling questions ===================== */
  {id:"a1u9-l10", title:"Handling questions", minutes:60,
   hook:{q:"After your explanation, someone asks a question you can’t answer. What do the authors of *Exploring Public Speaking* advise?", options:["Give your best guess, confidently, so you don’t lose trust","Say honestly that you didn’t find the answer, and offer to find out","Change the subject to something you know well","Say that the question is outside the topic"], answer:1,
     reveal:"**Be honest.** The textbook’s advice is plain: there will be questions you can’t answer, so say something like “I didn’t find that answer in my research.” Then, if you can, offer to find out. A confident guess that turns out wrong costs much more trust than “I don’t know.” This lesson shows how to prepare for questions, answer them briefly, and handle the hard ones calmly."},
   goals:[
     "Predict likely questions and prepare short answers",
     "Listen, restate, answer briefly and check with the person who asked",
     "Say “I don’t know” well, and follow up",
     "Handle multi-part, off-topic and loaded questions, and end the questions with your own summary"
   ],
   learn:[
    {h:"Questions are part of the explanation", body:[
      {lead:"Questions show you which part of your explanation your listeners didn’t understand. They are a second chance to explain it."},
      "Questions come in many places: after a talk at work, at a parents’ meeting, after you give directions, in a job interview. Academic Language, Unit 4 (“Listening and speaking for study”), covers [[q-and-a|Q&A]] after academic presentations. This lesson covers any explanation, and the moments that make people nervous: the question you can’t answer, and the question that sounds like an attack.",
      "The same skills from earlier lessons help here: the point first (lesson 1), the listener’s level (lessons 2 and 6), an example (lesson 3) and a check (lesson 9)."
    ]},
    {h:"Before: predict the questions", body:[
      "Most questions are predictable. Before you explain something important, write down five questions people are likely to ask. These five kinds come up again and again:",
      {list:["**What if…?** “What if I miss the deadline?”","**How much, how long?** “How much does it cost?” “How long does it take?”","**Why?** “Why are we changing this?”","**What about me?** “Does this apply to part-time staff?”","**The hard one:** the question you hope nobody asks. Prepare it most carefully."]},
      "For each one, prepare a short answer: one or two sentences. Keep extra detail ready but out of your talk, for example a number in your notes or a spare slide.",
      {tip:"Ask a friend or colleague: “If you heard this, what would you ask?” They will think of questions that the curse of knowledge hides from you."}
    ]},
    {h:"During: listen, restate, answer, check", body:[
      "When a question comes, use four steps:",
      {ol:["**Listen to the whole question.** Don’t start answering in your head halfway through. Unit 2 (“Listening well”) called this reply rehearsing.","**Restate it briefly.** “So the question is whether part-time staff are included.” This is [[question-restating|restating the question]]. It lets everyone hear it (important in a big room or on a call), checks that you understood, and gives you a few seconds to think.","**Answer briefly, point first.** One sentence that answers, then one reason or example. Then stop.","**Check with the person who asked:** “Did that answer it, or did you mean something else?” Offering a second option makes an honest “no” easier."]},
      {fig:'<svg viewBox="0 0 340 160"><rect class="d-soft" x="6" y="40" width="74" height="60" rx="10" stroke-width="2"/><text x="43" y="75" text-anchor="middle">Listen</text><rect class="d-gold" x="92" y="40" width="74" height="60" rx="10" stroke-width="2"/><text x="129" y="75" text-anchor="middle">Restate</text><rect class="d-sage" x="178" y="40" width="74" height="60" rx="10" stroke-width="2"/><text x="215" y="75" text-anchor="middle">Answer</text><rect class="d-rose" x="264" y="40" width="70" height="60" rx="10" stroke-width="2"/><text x="299" y="75" text-anchor="middle">Check</text><text class="s" x="43" y="122" text-anchor="middle">whole</text><text class="s" x="129" y="122" text-anchor="middle">for all</text><text class="s" x="215" y="122" text-anchor="middle">point first</text><text class="s" x="299" y="122" text-anchor="middle">with asker</text></svg>', alt:"Four boxes in a row: listen to the whole question; restate it for everyone; answer, point first; check with the person who asked.", cap:"Four steps for every question."},
      {ex:"Question: “Um, so with the new pickup plan, if I have two kids at different times, like one finishes at three and the other one has a club, how does that work?”\nSpeaker: “So the question is what to do when two children finish at different times. (pause) You can pick them up separately: the side gate is open from three fifteen to three thirty, and club children come out to the same gate when their club ends. Does that cover your situation, or is it a different club time?”", label:"Example: the four steps"}
    ]},
    {h:"“I don’t know” is an answer", body:[
      "Nobody knows everything. What matters is what you do next. Never invent an answer: a guess that turns out wrong damages trust in everything else you said.",
      {table:[["Weak","Strong"],["A confident guess","“I don’t know. I’ll find out and email you by Friday.”"],["“That’s not my area.” (and nothing more)","“Mira from payroll knows this better. Mira, can you answer that?”"],["Silence, then a change of subject","“I didn’t find that in my research. Here’s what I do know: …”"]]},
      "Two habits make “I don’t know” work:",
      {list:["**Say what you do know,** if it helps: “I don’t know the exact date, but it will be before the end of the month.”","**Follow up when you promised.** Write the question down in front of the person. Then send the answer, even if the answer is “I couldn’t find out.”"]}
    ]},
    {h:"Your turn 1: better answers", body:[
      {h:"Your turn 1"},
      "After explaining a new expense system, Yusuf gets these questions. His answers are below. In your notes, write a better answer for each one, using this lesson.",
      {ol:["Q: “Can I claim for a taxi at night?” Yusuf (who doesn’t know): “Yes, probably, I think so.”","Q: “How long until the money arrives?” Yusuf: “Well, it depends, there are different stages, finance has to look at it, and sometimes managers are away, and last year there was a problem with the system, so… usually about a week.”","Q (in a large room, from the back, hard to hear): “What about receipts in other currencies?” Yusuf: “Good question. Yes, that works.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** Other good versions are possible.",
      {ol:["“I don’t know the rule for night taxis. I’ll check with finance and send everyone the answer by Thursday.” (An honest “don’t know” and a follow-up, instead of a guess.)","“Usually about a week. It can take longer if your manager is away, because they have to approve it first.” (Point first, one reason, then stop.)","“The question is whether receipts in other currencies work. Yes: the app changes them into dollars using that day’s rate.” (Restated so the whole room hears it, then answered.)"]},
      "In 3, the answer is only for practice. In real life, if you don’t know how the app converts currencies, say so."
    ]},
    {h:"Hard moments", body:[
      {list:["**Several questions in one.** “You asked two things: the cost and the start date. First, the cost: …” Answer them one at a time.","**Off topic or too detailed for the group.** Put it in the [[parking-lot|parking lot]]: “That’s a good question, and it needs more time than we have. Can we talk right after?” Write it down so people see you mean it.","**A statement, not a question.** Thank the person, sum up their point in one sentence, and move on: “Thanks. So you’ve found the old system faster. That’s useful to know.”","**One person asks again and again.** “Let’s hear from someone who hasn’t asked yet, and I’ll come back to you.”","**On a call,** read questions from the chat aloud before you answer them."]},
      "A [[loaded-question|loaded question]] has a hidden claim inside it: “Why is the council wasting money on lifeguards nobody needs?” If you answer it directly, you seem to accept “wasting” and “nobody needs”.",
      {ol:["**Stay calm.** Lower your voice, not raise it. Unit 7 (“Difficult conversations”) covered calming a heated moment ({{de-escalation}}).","**Restate it neutrally,** without the loaded words: “So the question is whether an evening lifeguard is worth the cost.”","**Answer the fair part with facts:** “It would cost about ten thousand dollars a summer: about fifty cents a visit.”","**Don’t argue or attack.** If there is a decision to be made, say where and how people can take part."]}
    ]},
    {h:"No questions, and the last word", body:[
      "Sometimes nobody asks anything. That doesn’t mean everyone understood. Ask “What questions do you have?”, then wait in silence for at least three seconds (lesson 9). If nobody speaks, seed a question: “A question I often get is what happens if you lose your card. The answer is…”",
      "Don’t let the last question be the end. The last question may be off topic or negative, and that is what people will remember. Instead, finish with a [[qa-close|closing summary after the questions]]: one or two sentences that bring people back to your main point.",
      {ex:"“We have time for one more question. (answers it) Thank you, everyone. So, to finish: pickup is at the side gate from Monday, at three fifteen, and the office number is on your yellow card.”", label:"A closing summary after the questions"},
      "Unit 8 (“Planning what you say”) showed how to plan the closing of a talk. If there will be questions, plan this short second closing too."
    ]},
    {h:"Your turn 2: three questions", body:[
      {h:"Your turn 2"},
      {lab:"speak", task:"a1u9-l10-s1", t:"Your turn 2: questions about the pool", prompt:"You gave the pool update from lesson 5. Now answer the three questions on the card, in about 90 seconds in total. Restate each question briefly, answer point first, say honestly when you don’t know and offer to find out, restate the loaded question without its loaded words and answer it with facts, and end with a one-sentence closing summary.", seconds:90, textLabel:"Your card", text:"**The facts you have** (from the pool update): about 18,000 visits this summer, up from about 16,000. Busiest: Saturday afternoons, about 25 minutes’ wait. Quietest: weekday mornings, almost no wait. An evening lifeguard next summer: $9,600, about 50 cents a visit. The council decides about evening hours in March.\n\n**Question 1:** “How long do people wait on weekday mornings?”\n\n**Question 2:** “Will the price of a pool pass go up next year?” (Your facts don’t say.)\n\n**Question 3:** “Why is the council wasting money on lifeguards nobody needs?”\n\n**Then:** a one-sentence closing summary.", rubric:["I restated each question briefly before answering","I answered each one point first, then stopped","I said honestly that I don’t know about the price and offered to find out","I restated question 3 without “wasting” or “nobody needs”, and answered with facts","I ended with a one-sentence closing summary","The answers took about 90 seconds"], model:"The first question is how long people wait on weekday mornings. Almost no time at all: you can usually walk straight in."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“The first question is how long people wait on weekday mornings. Almost no time at all: you can usually walk straight in. Compare that with Saturday afternoons, when the wait was about twenty-five minutes.\n\nThe second question is whether the price of a pass will go up next year. I don’t know. That isn’t in the numbers I have. I’ll ask the council office this week and put the answer in the next newsletter, so everyone gets it, including people who aren’t here tonight.\n\nThe third question is whether an evening lifeguard is worth the cost. It would cost about ten thousand dollars for the summer, which is about fifty cents a visit. The council will decide in March, and anyone can tell them what they think before then, at the February meeting or by email.\n\nThanks for the questions. So, to sum up: the pool is busier, weekday mornings are the quietest time, and the decision on evening hours comes in March.”", label:"Model answer (about 90 seconds)"},
      "The answer to question 3 doesn’t argue with the person or defend the council. It gives facts and says how people can take part in the decision."
    ]},
    {h:"Your turn 3: predict the questions", body:[
      {h:"Your turn 3"},
      "Go back to the CityCycle card from your starting recording in lesson 1. Imagine you have just explained CityCycle to a group of new neighbors. In your notes, write **five questions** they are likely to ask, one of each kind from this lesson (what if, how much or how long, why, what about me, the hard one), with a short answer for each. Mark any you can’t answer from the card, and write what you would say.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"What if: “What if the station is full?” Answer: the app shows the nearest station with space.\nHow much: “How much does a one-hour ride cost?” Answer: 45 minutes are included in the pass, so an hour costs two dollars extra.\nWhy: “Why can’t I just leave the bike outside my building?” Answer: the card doesn’t say. I’d say: “I don’t know the reason; I think the bike has to be in a dock for the ride to end. I’ll check the app’s help page.”\nWhat about me: “Can my teenage son use it?” Answer: the card doesn’t say. “I don’t know the age limit. Let’s look at the app together.”\nThe hard one: “What if the bike breaks while I’m riding?” Answer: the card doesn’t say. “I don’t know; I’d expect a number to call in the app. I’ll find out.”", label:"Model questions and answers"},
      "Three of the five are not on the card. That is normal. Predicting them shows you what to find out before you explain."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Answering before the question ends","Listen to the whole question"],["Answering a question half the room didn’t hear","Restate it first"],["A long answer with background","Give the point first and one reason, then stop"],["A confident guess","“I don’t know. I’ll find out by…”"],["Repeating the loaded words","Restate it neutrally and answer with facts"],["Ending on the last question","End with a short closing summary"]]}
    ]},
    {h:"Key words", body:[
      {terms:["question-restating","parking-lot","loaded-question","qa-close"]}
    ]}
   ],
   try:[
    {id:"a1u9-l10-x1", after:1, type:"match", q:"Chiara predicts questions about a new vacation policy. Match each question to its kind.", pairs:[
      ["“What if I’ve already booked a trip for next month?”","What if…?","This person asks about their own special situation."],
      ["“How many days do we get now?”","How much, how long?","This person wants to know a number."],
      ["“Why are we changing the policy at all?”","Why?","This person wants to know the reason for the change."],
      ["“Does this apply to part-time staff?”","What about me?","This person wants to know if the change is also for their group."]]},
    {id:"a1u9-l10-x2", after:2, type:"order", q:"Put the four steps for answering a question in order.", items:[
      {t:"Listen to the whole question", why:"Wait until the person has finished before you start to answer."},
      {t:"Restate it briefly", why:"Now everyone has heard the question, and you can check that you understood it."},
      {t:"Answer, point first, then stop", why:"Give the main point first and keep it short, because everyone’s time matters."},
      {t:"Check with the person who asked", why:"At the end, find out if you answered what the person wanted to know."}]},
    {id:"a1u9-l10-x3", after:2, type:"mcq", q:"Which is NOT a reason to restate a question before answering it?", options:[
      {t:"People at the back may not have heard it", why:"This is a real reason, because now everyone can hear the question."},
      {t:"It checks that you understood the question", why:"This is a real reason, because the person can correct you if you got it wrong."},
      {t:"It shows the asker that their question was unclear", ok:true, why:"You don’t criticize anyone when you restate a question. You do it to help everyone."},
      {t:"It gives you a few seconds to think before you answer the question", why:"This is a real reason, because you get a short pause to plan your answer."}]},
    {id:"a1u9-l10-x4", after:3, type:"mcq", q:"Someone asks Nnamdi for a figure he doesn’t have. What is the best reply?", options:[
      {t:"“About thirty percent, I think. Something like that.”", why:"Nnamdi would only be guessing. That can mislead people, and later they may not trust him."},
      {t:"“I don’t have that figure. I’ll check and send it to you by Friday.”", ok:true, why:"Nnamdi says honestly that he doesn’t know, and promises the answer by a certain day."},
      {t:"“That’s not really relevant to what I’m talking about today.”", why:"The person doesn’t get any help and may feel that the question was silly."},
      {t:"“Let’s move on to the next question.”", why:"The person doesn’t get an answer, and Nnamdi doesn’t say why."}]},
    {id:"a1u9-l10-x5", after:6, type:"match", q:"Match each hard moment to a good response.", pairs:[
      ["A question with three parts","“You asked three things. First, …”","When there are several questions in one, answer them one after the other."],
      ["A very detailed question that only one person needs","“Can we talk right after?”","If you talk about it later, the others don’t have to wait. This is the “parking lot.”"],
      ["A comment, not a question","“Thanks. So you’ve found the old system faster.”","Thank the person, say in a few words what you heard, and go on."],
      ["The same person asks a fourth time","“Let’s hear from someone who hasn’t asked yet.”","In this way, other people get a chance to ask too."]]},
    {id:"a1u9-l10-x6", after:6, type:"mcq", q:"At a neighborhood meeting, someone asks: “Why is the city ruining our street with this useless bike lane?” What is the best first response?", options:[
      {t:"“It isn’t useless at all, and I think you’re wrong about that.”", why:"If you argue, people get even angrier and you’re in the middle of a fight."},
      {t:"“So the question is what the bike lane is for.”", ok:true, why:"This asks the same thing in neutral words, without “ruining” and “useless.”"},
      {t:"“Why is the city ruining the street? Well…”", why:"If you repeat words like “ruining,” it sounds as if you agree with them."},
      {t:"“Next question, please.”", why:"If you ignore the person, they may get angrier. And part of the question is fair."}]},
    {id:"a1u9-l10-x7", after:7, type:"mcq", q:"How should Ritu end the question time after her talk?", options:[
      {t:"With the answer to the last question", why:"The last question may be negative or about something else, and people would remember that."},
      {t:"With a short summary of her main point", ok:true, why:"With a short summary, people go home with the main point in their heads."},
      {t:"By asking “Any more questions? No? OK, bye.”", why:"This doesn’t invite real questions, and it’s a weak way to end a talk."},
      {t:"By apologizing for not knowing every answer", why:"Ritu doesn’t have to apologize. It was enough to say “I don’t know” when a question came up."}]},
    {id:"a1u9-l10-x8", after:2, type:"spot", q:"A speaker answers “How long does the training take?” Tap the parts that should be cut.", ask:"should be cut", parts:[
      {t:"“Great question, and actually it’s one I get a lot, which is interesting,", flag:true, why:"The person has to wait for the answer and doesn’t learn anything here."},
      " ",{t:"because when we first designed this training in 2018, we had a lot of debates.", flag:true, why:"The person didn’t ask about the history of the training."},
      " ",{t:"It takes two half-days.", flag:false, why:"The person wanted to know this, so it should come first."},
      " ",{t:"Most people do them in the same week.”", flag:false, why:"This is one more useful detail, and then the speaker stops."}]}
   ],
   apply:{intro:"Prepare for the questions the next time you explain something important. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Predict, answer, close", how:[
       "Before an explanation at work, at a meeting or in a class, write five likely questions, one of each kind, with short answers.",
       "During the questions, use listen, restate, answer, check. Write down any question you can’t answer, and follow up.",
       "Finish with a one-sentence closing summary.",
       "Afterward, note which questions you predicted and which surprised you."],
      write:"My five predicted questions… Questions I didn’t predict… A question I couldn’t answer and my follow-up… My closing summary…"}],
    proof:"Better answers to three weak replies, a spoken set of three answers with a closing summary, and five predicted questions with answers."},
   read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.5 “Giving Informative Speeches in Groups”", note:"Includes the advice to say honestly when you can’t answer a question."}]
  },
  /* ===================== LESSON 11 · Practice: a 4-minute informative talk ===================== */
  {id:"a1u9-l11", title:"Practice: a 4-minute informative talk", minutes:75,
   hook:{q:"You will give a 4-minute informative talk. Which plan fits the time best?", options:["Seven main points, to cover everything","Two or three main points, each with an example","One main point, repeated four times","No plan: speak freely and see where it goes"], answer:1,
     reveal:"**Two or three main points, each with support.** At a normal speaking pace, four minutes is roughly five or six hundred words: enough for a short opening, two or three points with an example each, a check and a closing, and not much more. In this lesson you plan the talk on one card, record it, answer questions, and then repeat your starting recording from lesson 1."},
   goals:[
     "Plan a 4-minute informative talk on one card",
     "Record the talk with a point, examples, a number for the ear and a check",
     "Answer questions after the talk, including one you can’t answer and one loaded question",
     "Repeat your starting recording and compare the two takes"
   ],
   learn:[
    {h:"Putting it together", body:[
      {lead:"Each lesson gave you one tool. A talk uses most of them, in an order that makes sense."},
      {table:[["Part of the talk","Tools from this unit"],["Before","Self-test your understanding (lesson 1); know your listeners’ level (lessons 2 and 6)"],["Opening","The point first, and why it matters to them (lesson 1)"],["Main points","Steps or parts (lesson 4); an example or analogy with its limit (lesson 3); numbers for the ear (lesson 5)"],["Along the way","A visual, described in words (lesson 7); a short demonstration if it helps (lesson 8); a check after each chunk (lesson 9)"],["End","A closing; questions; a closing summary after them (lesson 10)"]]},
      "Unit 8 (“Planning what you say”) covered the shape of a whole talk: purpose, main points, openings, signposts and closings. Use it for the frame. This lesson fills the frame with explanation."
    ]},
    {h:"Choose a topic", body:[
      "Choose something you can explain accurately, to listeners who don’t know it yet. Good choices:",
      {list:["**A process from your work, studies or home:** how a hospital shift handover works, how to start a vegetable garden, how a small café orders its supplies.","**How something works:** a tool, a system, a natural process you have checked in a good source.","**The card below:** a community tool library, a practice topic with all the facts you need."]},
      {warn:"Keep it informative: explain, don’t argue for one side (lesson 1). Don’t use private details about real people, and don’t share anything confidential from your work."},
      "If you use your own topic, do the self-test from lesson 1 first: explain it to yourself out loud and fill any gaps."
    ]},
    {h:"The planning card", body:[
      "Plan the whole talk on one card or one page, in key words, not full sentences. Unit 8 explained why notes work better than a script.",
      {ex:"Listener: who, and what they already know. Level-check question?\nPoint: the answer in one sentence. Why it matters to them.\nMain point 1: … example or analogy (+ limit)\nMain point 2: … one number, rounded, with unit and comparison\nMain point 3 (optional): …\nCheck: one question after a main point\nVisual (optional): what it shows, in one sentence\nClosing: the point again, and what to do next\nLikely questions: five, with short answers", label:"The planning card"},
      "Four minutes is short. If your card has more than three main points, cut one. A talk that explains two things well is better than one that mentions five."
    ]},
    {h:"A model planning card", body:[
      "Here is a card for the tool library, our practice topic. You can use it, change it, or make your own.",
      {ex:"Listener: new neighbors; most have never heard of a tool library. Level check: “Has anyone ever borrowed a tool from a neighbor?”\nPoint: you can borrow tools like library books, for $20 a year. Why: no need to buy a drill you use twice.\nMain point 1, what it is: 450 tools; analogy: a library for tools. Limit: you get a short safety check for power tools, unlike a book.\nMain point 2, how to use it: join, reserve, pick up, return clean within a week.\nMain point 3, the numbers: 620 members; about 60 loans a week.\nCheck: “So, if you need a ladder next Saturday, what would you do?”\nClosing: $20 a year, one week, return clean. Visit on Saturday.\nLikely questions: breaking a tool; longer loans; children; local stores; opening times.", label:"Model planning card: the Riverside Tool Library"}
    ]},
    {h:"Your turn 1: your planning card", body:[
      {h:"Your turn 1"},
      "Write your own planning card, for your topic or for the tool library. Use key words. Then say the talk once to yourself, softly, without recording, and check the length. Cut if you go over four and a half minutes.",
      "A checklist for your card is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Check your card against this list.**",
      {list:["The point fits in one sentence and comes first.","There are two or three main points, not more.","There is at least one example, and if you use an analogy, its limit.","Any number is rounded (unless it must be exact), with its unit and a comparison.","There is at least one check question that can’t be answered with yes or no.","There is a closing that repeats the point.","There are five likely questions with short answers, including one you might not be able to answer."]},
      "If a line is missing, add it now. If the trial run was much longer than four minutes, cut a main point, not the examples."
    ]},
    {h:"Your turn 2: record the talk", body:[
      {h:"Your turn 2"},
      "Record the talk once, from your card. The tool library facts and the planning card are above the Record button. Speak to imagined listeners: say your check question, then pause as if they answer.",
      {lab:"speak", task:"a1u9-l11-s1", t:"Your turn 2: a 4-minute informative talk", prompt:"Give your informative talk, about 4 minutes, from your planning card: your own topic or the Riverside Tool Library. Start with the point and why it matters, give two or three main points with at least one example and one number said for the ear, ask one check question, and finish with a closing that repeats the point.", seconds:240, textLabel:"Your card", text:"**Option: the Riverside Tool Library (practice facts)**\n\n- A library for tools in the basement of the community center. Open Saturdays 10 a.m. to 2 p.m. and Wednesdays 5 p.m. to 8 p.m.\n\n- About 450 tools: drills, ladders, garden tools, a sewing machine, a carpet cleaner.\n\n- Membership: $20 a year, or free if you volunteer 3 hours a year.\n\n- Borrow up to 3 tools at a time, for one week. Late fee: $1 a day.\n\n- How: join online or at the desk; reserve online or come in; for power tools, staff give a 5-minute safety check; return the tool clean.\n\n- If a tool breaks: tell the staff. Normal wear is free. Damage from misuse may be charged.\n\n- 620 members. Last year, 3,100 loans: about 60 a week.\n\n- The library buys its tools and spare parts from two local hardware stores.\n\n**Your planning card (key words)**\n\nListener and level check · Point + why it matters · Main point 1 + example or analogy (+ limit) · Main point 2 + one number for the ear · Main point 3 (optional) · Check question · Closing", rubric:["I started with the point and why it matters to the listeners","I gave two or three main points, in a clear order","I used at least one example or analogy","I said at least one number for the ear: rounded, with its unit and a comparison","I asked one check question that can’t be answered with yes or no","I finished with a closing that repeated the point","The talk took about 4 minutes (3½ to 4½)"]},
      "Play it back once. Use the rubric. A model talk on the tool library is at the start of the next part."
    ]},
    {h:"Model talk: the opening", body:[
      {ex:"“Has anyone here ever borrowed a tool from a neighbor? (pause) Then you already know the idea behind tonight’s topic. In the basement of this community center, there’s a library for tools. You can borrow a drill or a ladder the way you borrow a book, for twenty dollars a year. So you don’t need to buy a drill you’ll use twice.\n\nI’ll cover three things: what the library has, how to borrow, and how it’s going so far.”", label:"Model talk (practice facts): the opening"},
      "The opening has the level check, the point and why it matters, then a map of the three main points. All of it comes before the first main point."
    ]},
    {h:"Model talk: what the library has", body:[
      {ex:"“First, what it has. There are about four hundred and fifty tools: drills, ladders, garden tools, even a sewing machine and a carpet cleaner. Think of it as a public library, but the shelves hold tools instead of books. There’s one difference. With a power tool, a staff member gives you a five-minute safety check before you take it home. Nobody does that with a novel! It’s short, and it means you go home knowing how to use the tool safely.\n\nHere’s an example. Last spring, Amara, who lives on Hill Street, wanted to put up two shelves. A new drill would have cost her about eighty dollars, for one afternoon of work. Instead, she borrowed one on a Saturday, got the safety check, put up the shelves on Sunday, and brought the drill back on Wednesday evening. Her twenty dollars for the year had already paid for itself.”", label:"Model talk, part 1: the first main point"}
    ]},
    {h:"Model talk: how to borrow", body:[
      {ex:"“Second, how to borrow. There are four steps. Step one, join: online or at the desk, for twenty dollars a year. Or it’s free if you volunteer three hours a year. Step two, reserve the tool online, or just come in. It’s open Saturdays from ten to two, and Wednesday evenings from five to eight. Step three, pick it up, and get the safety check if it’s a power tool. Step four, bring it back clean within a week. If it’s late, it’s a dollar a day, so put the date in your phone. You can borrow up to three tools at a time, so for a weekend project you could take a drill, a ladder and a garden rake together.”", label:"Model talk, part 2"}
    ]},
    {h:"Model talk: the numbers and the closing", body:[
      {ex:"“So, a quick check. Imagine you need a ladder next Saturday. What would you do? (pause) Exactly: join if you haven’t, reserve it online, pick it up on Saturday, and bring it back by the next Saturday.\n\nThird, how it’s going. The library has about six hundred members now. Last year, people borrowed tools about three thousand times. That’s around sixty loans a week, or about one every seven minutes while it’s open. So it’s busy, especially on Saturdays. What does that mean for you? If you want a popular tool, like the carpet cleaner, reserve it a few days ahead, so it’s on the shelf when you arrive. And if twenty dollars is hard for you to pay, remember the other way to join: three hours of volunteering a year, and your membership is free. That’s one Saturday morning at the desk.\n\nSo, to sum up: for twenty dollars a year, you can borrow up to three tools for a week, from a library right here in this building. The next time you need a drill for one afternoon, come on a Saturday and borrow one. Thank you.”", label:"Model talk, part 3 (about 4 minutes in all)"},
      "Notice the tools: a level check, the point and why it matters in the first few sentences, an analogy with its limit, an example from a neighbor’s week, numbered steps, one check, rounded numbers with a comparison, and a closing that repeats the point. Your talk will be different. Compare it with the rubric, not with this model."
    ]},
    {h:"Your turn 3: answer the questions", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u9-l11-s2", t:"Your turn 3: questions after the talk", prompt:"Answer the four questions after the tool library talk, about 2 minutes in total. Restate each question briefly, answer point first, answer both parts of question 1, say honestly what you don’t know and offer to find out, restate the loaded question neutrally and answer with facts, and end with a one-sentence closing summary. If you talked about your own topic, write four similar questions first.", seconds:120, textLabel:"Your card", text:"**Use the tool library facts from Your turn 2.**\n\n**Question 1:** “When is it open, and do I need to book?”\n\n**Question 2:** “Can I borrow the ladder for a whole month?”\n\n**Question 3:** “If my kid breaks something, do I have to pay?”\n\n**Question 4:** “Isn’t this just going to put the hardware store out of business?”\n\n**Then:** a one-sentence closing summary.\n\n**For your own topic:** write four questions of the same kinds: two parts in one, one you can’t answer, a “what if”, and one with a loaded word.", rubric:["I restated each question briefly before answering","I answered both parts of question 1","I said honestly what I don’t know about longer loans and offered to find out","I restated question 4 without the loaded words and answered with facts","I ended with a one-sentence closing summary","The answers took about 2 minutes"], model:"You asked two things: when it’s open and whether you need to book. It’s open Saturdays from ten to two and Wednesdays from five to eight."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“You asked two things: when it’s open and whether you need to book. It’s open Saturdays from ten to two and Wednesdays from five to eight. You don’t have to book. But if you need a popular tool, like the carpet cleaner, reserve it online, so it’s there when you arrive. Otherwise, just come in and see what’s on the shelf.\n\nCan you borrow the ladder for a month? The normal loan is one week. I don’t know whether you can extend it. I’ll ask the staff on Saturday and post the answer in the building group this week.\n\nIf your child breaks something, do you have to pay? Tell the staff first, when you bring it back. Normal wear is free: tools wear out, and the library expects that. If it was damaged by misuse, for example used for a job it isn’t made for, there may be a charge.\n\nAnd the last question is how the library affects local stores. I don’t have figures on that. What I do know is that the library buys its tools and spare parts from two hardware stores here in town.\n\nThanks for the questions. So: borrow up to three tools for a week, for twenty dollars a year, right downstairs.”", label:"Model answers (about 2 minutes)"}
    ]},
    {h:"The same task, again", body:[
      {lead:"Now repeat the starting task from lesson 1."},
      "The card and the task are the same as in lesson 1: explain CityCycle to a new neighbor in about 90 seconds. This time, you may plan for a minute first: the point, the steps, a number for the ear, and a check at the end.",
      {lab:"speak", task:"a1u9-l1-s0-after", t:"Final recording: explain CityCycle", prompt:"Explain CityCycle to a new neighbor who has never used a shared bike, in about 90 seconds, so that they could use it after hearing you once. Say what it is, the pass and its price, how to unlock, ride and return a bike, and how to know the bike is returned. Use the card. This is the same task as your starting recording in lesson 1.", seconds:90, textLabel:"Your card", text:"**CityCycle (an imaginary service)**\n\n**What it is:** shared bikes for short trips around the city center. There are 40 stations and about 300 bikes.\n\n**The pass:** buy a monthly pass in the CityCycle app or at any public library: $10 a month. Every ride up to 45 minutes is included. Longer rides cost $2 for each extra 15 minutes.\n\n**To unlock:** at a station, scan the code on the bike with the app, or tap your pass card on the reader. The lock opens and a small light turns green.\n\n**To return:** ride to any station. Push the bike into an empty dock until you hear a click. The light turns red, and the app says “Ride ended”. If a station is full, the app shows the nearest one with space.\n\n**Your listener:** a new neighbor who has never used a shared bike.\n\n**Your task (about 90 seconds):** explain what CityCycle is and how to use it, from the pass to returning the bike.", compare:"a1u9-l1-s0", rubric:["My first sentence said what CityCycle is","The steps came in order: pass, unlock, ride, return","I said the price and the 45-minute limit clearly","I said how to know the bike is returned: the click, the red light or the app message","A newcomer could use CityCycle after hearing me once","The explanation took about 90 seconds (75 to 105)"], model:"CityCycle is a set of shared bikes you can use for short trips around the city center. You need a pass, ten dollars a month."},
      "Play both takes, the start and this one, one after the other. A model and a model comparison are at the start of the next part."
    ]},
    {h:"Compare the two takes", body:[
      {ex:"“CityCycle is a set of shared bikes for short trips around the city center. You need a pass: ten dollars a month, from the app or at any library. With the pass, every ride up to forty-five minutes is included. Using a bike takes three steps. First, at any station, scan the code on the bike with the app, or tap your card. The light turns green and the lock opens. Second, ride. Third, return it to any station: push the bike into an empty dock until you hear a click. The light turns red, and the app says ‘Ride ended’. That’s how you know you’re done. If the station is full, the app shows the nearest one with space. Just keep an eye on the time: after forty-five minutes, it’s two dollars for every extra fifteen. For most trips in the center, forty-five minutes is plenty. There are forty stations and about three hundred bikes, so there’s usually one near you. So, what will you do if you reach a full station?”", label:"Model final take (about 90 seconds)"},
      {ex:"Start: I began with the app (“So you download this app…”) and never said what CityCycle is. I said “and then it locks somehow”. I forgot the 45-minute limit. No check at the end.\nFinal: the point in my first sentence; three numbered steps; the click and the red light as the checkpoint; the price and the limit, each in its own sentence; a check question at the end.\nImproved: point first, numbered steps, a checkpoint.\nKeep practicing: I still rushed the price part.", label:"Model comparison (example notes)"},
      "Every comparison is different. Small, specific changes are real progress. If something sounds worse, that is useful too: it shows what to practice next."
    ]},
    {h:"Keeping the skill", body:[
      "Explaining is something you do every day, so you can practice without making time for it:",
      {list:["**Self-test before anything important:** say it out loud and listen for “somehow”.","**Start with the point,** in conversation as well as in talks.","**Collect examples and analogies** for the things you explain most often, with their limits.","**Replace “OK?” with a real check,** every time.","**After each explanation, notice one question people asked.** It shows what to explain better next time."]},
      "Unit 10 (“Persuasion and rhetoric”) moves from informing to persuading: claims, reasons, evidence and calls to action. Many tools from this unit, especially examples and numbers for the ear, come back there with a different purpose."
    ]},
    {h:"Key words", body:[
      {terms:["point-first","analogy-limit","checkpoint-cue","teach-back","question-restating"]}
    ]}
   ],
   try:[
    {id:"a1u9-l11-x1", after:0, type:"match", q:"Match each part of a talk to a tool from this unit.", pairs:[
      ["The opening","The point first, and why it matters","In lesson 1, you learned to start with the point, so that listeners know what the rest is for."],
      ["A main point about a process","Numbered steps with checkpoints","In lesson 4, you learned how to give steps that listeners can follow."],
      ["A main point with a big number","Rounded, with a unit and a comparison","In lesson 5, you learned how to make numbers easy to understand when people only hear them."],
      ["After a main point","A question that asks them to use it","In lesson 9, you learned to explain one part and then check it."]]},
    {id:"a1u9-l11-x2", after:2, type:"mcq", q:"Sofía’s planning card for a 4-minute talk has six main points. What should she do?", options:[
      {t:"Speak faster to fit them all in", why:"If Sofía speaks faster, it’s harder to follow her, and listeners will remember less."},
      {t:"Cut to two or three main points, each with an example", ok:true, why:"In four minutes, Sofía has time to explain two or three points well."},
      {t:"Keep all six and cut the examples instead", why:"Listeners need the examples to understand the points, so it’s better to cut some points."},
      {t:"Ask for more time", why:"That works sometimes, but Sofía should learn to plan a talk that fits the time."}]},
    {id:"a1u9-l11-x3", after:2, type:"mcq", q:"Why is a planning card in key words better than a full script for this talk?", options:[
      {t:"Key words let you speak to people and adjust, instead of reading", ok:true, why:"With only a few words on the card, you look at your listeners more and can react to them."},
      {t:"Scripts are not allowed in informative talks", why:"You’re allowed to use a script. But it often sounds as if you’re reading, and it’s hard to change on the spot."},
      {t:"A card is easier to hide from the audience, so they don’t know you prepared", why:"It’s fine if people see that you prepared. How you speak matters more."},
      {t:"Key words make the talk shorter", why:"The length depends on what you plan to say, not on how you write it down."}]},
    {id:"a1u9-l11-x4", after:3, type:"mcq", q:"In the model planning card, the analogy is “a library for tools”. What is its limit?", options:[
      {t:"You get a safety check for power tools, which you don’t get with a book", ok:true, why:"The card names this difference, and people who borrow tools need to know about it."},
      {t:"Tools are heavier than books", why:"It’s true, but it doesn’t help anyone understand how to borrow a tool."},
      {t:"Libraries are much older than tool libraries", why:"The history isn’t important for someone who wants to borrow a tool."},
      {t:"Both lend things", why:"Here the two things are the same. A limit is where they’re different."}]},
    {id:"a1u9-l11-x5", after:10, type:"mcq", q:"In the model talk, why does the speaker say “about six hundred members” instead of “620 members”?", options:[
      {t:"Because the exact figure is private, and members’ details shouldn’t be shared in public", why:"The total number of members isn’t private, and there’s nothing secret on the card."},
      {t:"Because a rounded number is easier to hold, and 620 wouldn’t change the meaning", ok:true, why:"Listeners don’t need the exact number here, and a rounded one is easier to remember."},
      {t:"Because 620 is harder to pronounce clearly than a round number like six hundred", why:"It’s just as easy to say. The speaker rounds because it’s easier to remember."},
      {t:"Because it sounds bigger", why:"Six hundred is actually a little less than 620. The speaker rounds because it’s easier to remember."}]},
    {id:"a1u9-l11-x6", after:12, type:"mcq", q:"Someone asks “Isn’t this going to put the hardware store out of business?” Which answer fits lesson 10?", options:[
      {t:"“No, that’s a silly worry. People will always need to buy their own tools, so the store will be fine.”", why:"This tells the person that their question is silly, and it argues when it should inform."},
      {t:"“The question is how the library affects local stores. I don’t have figures, but it buys from two local stores.”", ok:true, why:"The speaker says the question again in neutral words, admits that they don’t have figures, and adds a fact that helps."},
      {t:"“Yes, probably, but stores have always had to change when new ideas come along.”", why:"This is only a guess and an opinion, but it sounds like a fact."},
      {t:"“Let’s keep this positive tonight. Next question, please.”", why:"The person doesn’t get an answer to their question."}]},
    {id:"a1u9-l11-x7", after:14, type:"mcq", q:"You recorded the same explanation twice and compared the two takes. What is the most useful next step?", options:[
      {t:"Delete the first take, since the second is better", why:"Keep the first take, because it shows you how far you’ve come."},
      {t:"Choose one specific thing to keep practicing", ok:true, why:"You get better when you practice one clear thing at a time."},
      {t:"Record it ten more times today", why:"It rarely helps to record many takes if you don’t know what you want to improve."},
      {t:"Decide that explaining is not your strength and give up", why:"If something specific has changed, you’ve made progress, even if it’s small."}]}
   ],
   apply:{intro:"Give a short informative talk or explanation in real life: at work, at a club, in a class or at a family gathering. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"A real informative talk", how:[
       "Choose a real chance to explain something to a group for a few minutes.",
       "Plan it on one card with the checklist from this lesson, including five likely questions.",
       "Give it. Use one check question and finish the questions with a closing summary.",
       "Afterward, write which tool helped most and which question surprised you."],
      write:"The topic and the group (no names)… My point sentence… The tool that helped most… A question that surprised me… One thing to practice next…"}],
    proof:"A planning card, a recorded 4-minute talk, recorded answers to four questions, and two CityCycle takes compared."},
   read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.8 “Sample Outline: Informative Speech on Haunted Places in Gettysburg”", note:"A full sample outline of an informative speech, to compare with your planning card."}]
  }
  ],
  cpBank:[
   {id:"a1u9-cp01", lesson:"a1u9-l1", level:2, q:"Ravi has used the office printer for years and feels sure he can explain it to a new colleague. According to lesson 1, what should he do first?", options:[
     {t:"Explain it right away, since he uses it every day", why:"Ravi feels sure because he knows the printer so well. That feeling can hide what he doesn’t know."},
     {t:"Explain it to himself out loud and mark any gaps", ok:true, why:"When Ravi tries to explain it, he’ll notice what he doesn’t know."},
     {t:"Read the printer’s manual from cover to cover the evening before", why:"After reading, it can feel as if you understand everything, and you still don’t see what’s missing."},
     {t:"Ask the colleague to read the manual", why:"Then Ravi doesn’t explain anything, and his explanation doesn’t get any better."}]},
   {id:"a1u9-cp02", lesson:"a1u9-l2", level:2, q:"Which line is a sign of the curse of knowledge?", options:[
     {t:"“Have you used a shared calendar before?”", why:"The speaker asks what the listener already knows, so this is the opposite of the curse."},
     {t:"“Obviously, you just sync it with the CRM.”", ok:true, why:"“Obviously” and “just” sound as if everyone knows this, and nobody explains what “CRM” means."},
     {t:"“A deductible is the amount you pay first, before the plan pays.”", why:"This is a plain definition, so someone who doesn’t know the word can follow."},
     {t:"“Most people haven’t used this yet. Have you?”", why:"After this sentence, it’s easy to say honestly that you haven’t used it."}]},
   {id:"a1u9-cp03", lesson:"a1u9-l3", level:2, q:"“Your immune system is like an army.” What should a speaker add to make this analogy most useful?", options:[
     {t:"A second analogy and a third one", why:"Even with three analogies, listeners still don’t hear which parts match."},
     {t:"Which parts match, and where the comparison breaks", ok:true, why:"If the speaker says this, listeners won’t get wrong ideas from the comparison."},
     {t:"A long story about a famous battle", why:"A story about a battle distracts listeners from the idea."},
     {t:"Nothing: analogies explain themselves", why:"Gick and Holyoak found that people often miss the connection."}]},
   {id:"a1u9-cp04", lesson:"a1u9-l4", level:2, q:"Where does “Unplug the machine first, or you could get a shock” belong in spoken instructions for cleaning a coffee grinder?", options:[
     {t:"At the end, as a summary of safety points", why:"At the end it’s too late, because someone may already have touched the blade."},
     {t:"Before the first step that involves the blade", ok:true, why:"People need the warning before the step where they could get hurt."},
     {t:"Only in the printed manual", why:"People who only hear the instructions need the warning too."},
     {t:"After the cleaning step, as a reminder for next time they clean it", why:"The person has already done the step by then, so the warning comes too late."}]},
   {id:"a1u9-cp05", lesson:"a1u9-l5", level:2, q:"Which spoken version of “Our club raised $4,870 from 312 members” is best for an update?", options:[
     {t:"“We raised four thousand eight hundred and seventy dollars from three hundred and twelve members.”", why:"There are two exact numbers in one sentence, and that’s hard to remember."},
     {t:"“We raised almost five thousand dollars: about fifteen dollars per member.”", ok:true, why:"The number is rounded, and “fifteen dollars per member” helps listeners understand what it means."},
     {t:"“We raised a lot of money.”", why:"Listeners don’t hear any number, so they can’t judge how much “a lot” is."},
     {t:"“We raised 4,870 dollars, which is up 18.3 percent.”", why:"The first number is exact and hard to remember, and listeners don’t know what the 18.3 percent is compared with."}]},
   {id:"a1u9-cp06", lesson:"a1u9-l5", level:3, q:"A news report says a risk “went up by 50 percent”. What should a careful speaker add?", options:[
     {t:"Nothing; a percentage already gives the size of the change", why:"A percentage alone isn’t enough. Listeners can’t judge the change if they don’t know how high the risk was before."},
     {t:"The starting point and the new level, such as 2 to 3 in 1,000", ok:true, why:"With the actual numbers, listeners can see how big the change really is."},
     {t:"A stronger word, such as “a huge rise”", why:"It sounds more dramatic, but listeners don’t learn anything new."},
     {t:"The same percentage again, more slowly, so they remember it", why:"Listeners still don’t know how high the risk was before, even if they hear the percentage twice."}]},
   {id:"a1u9-cp07", lesson:"a1u9-l6", level:2, q:"Comfort explains a new process to a mixed team. Which plan fits lesson 6?", options:[
     {t:"The beginner version, slowly, for everyone, with all the exceptions included", why:"The experts lose patience, and the beginners get lost in all the exceptions."},
     {t:"A plain headline, a short core with an example, and more detail offered after", ok:true, why:"In a layered explanation like this, both the beginners and the experts get what they need."},
     {t:"The expert version, and the new people can ask later", why:"The new people need the main part during the explanation, not later."},
     {t:"Say “This part is for the new people” and explain the core only to them, slowly", why:"Everybody would look at the new people, and that can embarrass them."}]},
   {id:"a1u9-cp08", lesson:"a1u9-l7", level:2, q:"Which slide works best with a spoken explanation of three new rules?", options:[
     {t:"The three rules in full sentences, which the speaker reads aloud", why:"People can’t read full sentences and listen well at the same time."},
     {t:"Three short labels, while the speaker explains each one", ok:true, why:"The labels show how the explanation is organized, and people can listen to the speaker for the rest."},
     {t:"A funny photo to keep people awake during the explanation", why:"The photo has nothing to do with the rules, so it only distracts people."},
     {t:"No slide, and the rules sent by email a month later", why:"After a month, the email comes too late to help anyone follow the explanation."}]},
   {id:"a1u9-cp09", lesson:"a1u9-l8", level:2, q:"In a demonstration, what comes after “I do”?", options:[
     {t:"“You do”: the learners do it alone", why:"The learners aren’t ready to work alone yet. First they practice with your help."},
     {t:"“We do”: the learners do it with you, step by step", ok:true, why:"The learners get help first, and later they do it on their own."},
     {t:"A short written test on the steps, before anyone tries it", why:"A test isn’t part of the three stages. The learners need to try it themselves."},
     {t:"“I do” again, three more times, slower each time", why:"Learners can watch many times, but they still need to try it."}]},
   {id:"a1u9-cp10", lesson:"a1u9-l9", level:2, q:"Which check best shows whether a new employee understood the sign-in steps?", options:[
     {t:"“Does that make sense?”", why:"People usually say “yes” to this, even if they didn’t understand."},
     {t:"“Any questions?”", why:"Most people answer “no”, even when they have questions."},
     {t:"“I want to be sure I explained it well. Can you show me how you’d sign in?”", ok:true, why:"This is a teach-back, and it sounds as if you’re checking your own explanation."},
     {t:"“You’re fine with that, right? Great, let’s move on.”", why:"The question pushes the person to say “yes,” and then the speaker goes on at once."}]},
   {id:"a1u9-cp11", lesson:"a1u9-l10", level:2, q:"Why should a speaker restate a question before answering it?", options:[
     {t:"So everyone hears it, and the speaker can check what was meant", ok:true, why:"Everyone in the room can follow, and the speaker gets a moment to think."},
     {t:"To show the person that their question was badly worded", why:"You don’t restate a question to criticize someone."},
     {t:"To use up the remaining time, so that fewer people can ask anything", why:"It would be unfair to the people who still want to ask something."},
     {t:"Because the rules of public speaking require it", why:"There’s no such rule. It’s only a useful habit."}]},
   {id:"a1u9-cp12", lesson:"a1u9-l11", level:3, q:"Ana’s 4-minute talk has seven main points and no examples. What is the best revision?", options:[
     {t:"Keep all seven and speak faster", why:"If Ana speaks faster, all seven points are harder to follow."},
     {t:"Cut to two or three points and add an example to each", ok:true, why:"In four minutes, Ana has time to explain two or three points with examples."},
     {t:"Add more numbers instead of examples", why:"Numbers can’t take the place of examples, and too many of them are hard to remember."},
     {t:"Turn it into a script and read it", why:"Even if Ana reads from a script, there are still too many points."}]}
  ],
  codex:[
   {id:"clear-explanations", title:"Clear explanations", aka:["informative speaking","explaining","illusion of explanatory depth","point first"], tags:["speaking","explaining"], summary:"What makes an explanation clear: understand it yourself first, then give the point, the steps or parts, an example and a check.",
    levels:{
     starter:["An explanation helps someone understand something: how it works, what it means, or how to do it. It is different from persuading: the goal is understanding, not winning.",
      "Clear explanations usually have four parts: **the point** (the answer, in one sentence, first), **the steps or parts**, **an example**, and **a check** that the listener understood.",
      {key:"Before you explain something important, explain it to yourself out loud. Listen for “somehow”: it often hides a gap."}],
     builder:["*Exploring Public Speaking* (Tucker, Barton and co-authors) defines an informative speech as one based on facts, which does not take sides. It still has to answer the listener’s question “What’s in it for me?”, and it should be accurate, clear and interesting.",
      "Leonid Rozenblit and Frank Keil (2002) asked university students to rate how well they understood everyday devices, such as a zipper or a flush toilet, on a 1 to 7 scale. After the students wrote step-by-step explanations, their ratings fell. Rozenblit and Keil called this the **illusion of explanatory depth**: familiarity feels like understanding."],
     pro:["The illusion was strongest for explanations of how things work. It was smaller for simple facts, such as capital cities, and absent for step-by-step procedures and for film plots. So the self-test matters most for “how it works” explanations.",
      "A practical self-test: say the explanation out loud or as numbered steps; mark every “somehow”, “basically” or “it just”; ask a “what if” question (“What happens if…?”); fill the gaps from a good source; explain again.",
      "Point-first openings help listeners because they know from the start what the rest is for. History, background and caveats can follow, if the listener needs them."]},
    related:["curse-of-knowledge-explaining","explaining-processes","checking-understanding"],
    read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Sections 12.1 and 12.4"}],
    sources:[{t:"Rozenblit and Keil (2002), The misunderstood limits of folk science: an illusion of explanatory depth (PubMed Central)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3062901"},{t:"Tucker, Barton and others, Exploring Public Speaking (GALILEO Open Learning Materials)", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}], checked:"2026-12"},

   {id:"curse-of-knowledge-explaining", title:"The curse of knowledge", aka:["tappers and listeners","jargon","level check"], tags:["speaking","explaining","audience"], summary:"Why experts find it hard to imagine not knowing, and how to start from what the listener knows.",
    levels:{
     starter:["Once you know something, it is hard to remember what it was like not to know it. This is called the **curse of knowledge**.",
      "In a Stanford study (Elizabeth Newton, 1990), people tapped the rhythm of well-known songs. They expected listeners to name about half. Listeners named 3 out of 120. The tappers heard the tune in their heads; the listeners heard only knocking.",
      {key:"Don’t guess what listeners know. Ask a short, specific question, and start from there."}],
     builder:["The economists Colin Camerer, George Loewenstein and Martin Weber named the effect in 1989. Chip and Dan Heath made the tapping study widely known in *Made to Stick* (2007).",
      "Signs of the curse in speech: unexplained jargon and abbreviations; skipped steps; judging words such as “obviously”, “just” and “as you know”; rushing the familiar parts; examples from your own world.",
      "A **level check** is one specific question before you explain: “Have you set up two-step login before?” works better than “Do you know about computers?” Make “no” easy: “Most people haven’t. Have you?”"],
     pro:["Build from known to new: start from something familiar, add one new idea at a time, and give a term after the idea it names.",
      "For each term of **jargon**, choose: swap it for an everyday word (if the listener won’t need it again), define it once and keep using the same word (if they will), or skip it. Say abbreviations in full the first time.",
      "Avoid the opposite mistake: talking down. Keep a normal pace and tone, slow down only for new terms and numbers, and remember that a listener who uses English as a second language may know the topic better than you."]},
    related:["clear-explanations","explaining-to-different-levels"],
    read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.4 “Guidelines for Preparing an Informative Speech”"}],
    sources:[{t:"Stanford Magazine: “Getting Attention” (Newton’s tapping study)", url:"https://stanfordmag.org/contents/getting-attention"}], checked:"2026-12"},

   {id:"examples-and-analogies", title:"Examples, analogies and comparisons", aka:["non-example","structure mapping","analogy limit"], tags:["speaking","explaining"], summary:"How to choose examples and analogies that listeners know, say what matches, and say where an analogy breaks.",
    levels:{
     starter:["An **example** is one concrete case the listener can picture. A **non-example** is a near miss that shows where the idea stops: natural gas is natural, but it isn’t renewable.",
      "An **analogy** explains something new through something familiar that works in a similar way: “The heart is a pump.”",
      {key:"Say what matches, and say where the comparison breaks."}],
     builder:["*Exploring Public Speaking* warns that what is an example to you may not be one to your audience, and that one good example is better than several weak ones.",
      "Dedre Gentner’s structure-mapping theory (1983) says a useful analogy carries over **relationships** (what pushes or causes what), not looks. A heart doesn’t look like a pump, but both squeeze liquid through pipes in one direction, with valves.",
      "Mary Gick and Keith Holyoak (1980) found that people often didn’t use a helpful story to solve a new problem unless they were told to. Listeners may miss the link, so say it: “In the same way, …”."],
     pro:["Every analogy breaks somewhere. Name the limit in one sentence (“Unlike a desk, the computer clears memory when it switches off”), or listeners may carry over the wrong parts.",
      "Choose familiar sides that your listeners share. Sports and weather analogies often fail in mixed or international groups; cooking, traffic, waiting in line and water in pipes are safer. When unsure, offer two.",
      "Comparisons of size and time work the same way: “a ten-minute walk”, “about the size of five soccer fields”. Check the arithmetic before you use one."]},
    related:["clear-explanations","numbers-out-loud"],
    read:[{book:"eps", where:"Chapter 7 “Supporting Your Speech Ideas”, Section 7.2 “Types of Supporting Materials”"}],
    sources:[{t:"Gick and Holyoak (1980), Analogical problem solving (University of Michigan Deep Blue)", url:"https://deepblue.lib.umich.edu/items/c0edbf58-93fd-41d4-91d6-22ae89d1adca"},{t:"Tucker, Barton and others, Exploring Public Speaking", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}], checked:"2026-12"},

   {id:"explaining-processes", title:"Explaining a process", aka:["step by step","directions","how to","how it works","warning first","checkpoint"], tags:["speaking","explaining"], summary:"How to explain steps so that people can follow them: an overview, one action per step, warnings before, checkpoints after.",
    levels:{
     starter:["A process is a series of steps in order. Some explanations teach people **how to do it** (renew a card, change a tire). Others explain **how it works** (how a package reaches you).",
      "Start with an overview: the result, how many steps, and how long. Then give one step at a time.",
      {key:"Warnings go before the step. Checkpoints go after it: “You should now see a green light.”"}],
     builder:["For “how to do it”: number the steps aloud; use one action per step; start with the verb; give the reason when a step seems strange; put each warning before its step; add checkpoints so listeners know a step worked.",
      "For “how it works”: describe three to five stages and link them with **once**, **then**, **because** and **so**, so listeners see what makes each stage lead to the next. Say when you describe a general version: “In many cities, …”.",
      "Group many steps into a few stages; listeners hold three stages more easily than twelve steps."],
     pro:["In route directions, Ariane Tom and Michel Denis (2003) found that directions referring to landmarks guided walkers better than directions referring to street names. Give a landmark for each turn, and a checkpoint for going too far.",
      "Say left and right from the listener’s point of view. On the phone, ask the listener what they see, and wait for each step to be done.",
      "*Exploring Public Speaking* notes that “how to” processes rarely have one agreed method, so say “One way is…” or “This recipe says…” where methods differ."]},
    related:["demonstrations-how-to","clear-explanations"],
    read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.2 “Types of Informative Speeches”"}],
    sources:[{t:"Tom and Denis (2003), Referring to landmark or street information in route directions (Springer)", url:"https://www.springerprofessional.de/en/referring-to-landmark-or-street-information-in-route-directions-/14272242"},{t:"Tucker, Barton and others, Exploring Public Speaking", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}], checked:"2026-12"},

   {id:"numbers-out-loud", title:"Numbers and data out loud", aka:["spoken rounding","number anchor","data takeaway","talking about a chart"], tags:["speaking","numbers","explaining"], summary:"How to choose, round and frame numbers so that listeners remember them and know what they mean.",
    levels:{
     starter:["Listeners hear each number once and can’t look back. Use few numbers, one per sentence, and round them when the exact figure doesn’t matter: “almost three thousand”.",
      "Keep exact figures when exactness matters: a medicine dose, a price someone must pay, a deadline.",
      {key:"After a number, say what it means for the listener."}],
     builder:["Give every number its unit and time: “twelve dollars per person, per month”. Say a key number twice in two forms: “seventy-three percent: almost three in four”.",
      "A **number anchor** compares a number to something familiar: per person (“about twenty dollars each”), or everyday time and distance. Simple frequencies like “one in four” are often easier to picture than percentages.",
      "For a change, say where it started, where it is now and the change: “from about 40 late buses a week to about 50: a quarter more”."],
     pro:["Round honestly, with “about”, “almost” or “just over”, and never in a way that changes the story (48 percent is not “about half” in a close vote).",
      "A change given only as a percentage can mislead: “doubled” may mean from 1 in 10,000 to 2 in 10,000. Give the starting point. Data Literacy, Unit 1, explains relative and absolute change.",
      "To talk about a chart: say what it shows, how to read it, the one pattern, and the takeaway. Don’t read every value. *Exploring Public Speaking* warns that audiences can’t remember large amounts of data after listening."]},
    related:["examples-and-analogies","visuals-while-explaining","names-numbers-spelling","absolute-relative-risk"],
    read:[{book:"eps", where:"Chapter 7 “Supporting Your Speech Ideas”, Section 7.2 “Types of Supporting Materials”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking, Chapters 7 and 12", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}], checked:"2026-12"},

   {id:"explaining-to-different-levels", title:"Beginners, experts and mixed groups", aka:["expertise reversal effect","layered explanation","mixed audience"], tags:["speaking","explaining","audience"], summary:"Why one explanation rarely fits everyone, and how to adjust for beginners, experts and mixed groups.",
    levels:{
     starter:["Beginners need more support: definitions, steps, examples and checks. Experts need less: what is new, in their own terms.",
      "In a mixed group, give a plain headline for everyone, a short core at the newest person’s level, and offer more detail afterward.",
      {key:"Adjust the level of the explanation, not your respect for the listener."}],
     builder:["Slava Kalyuga, Paul Ayres, Paul Chandler and John Sweller (2003) reviewed studies showing that teaching methods that help beginners, such as examples and extra explanations, can lose their value or even hurt as learners gain experience. They called this the **expertise reversal effect**.",
      "Their explanation: experienced learners already hold the knowledge, so hearing it again in full is extra work that takes attention from the new part.",
      "For beginners, give the normal case first and the exceptions later. For experts, lead with the change, use their terms, give the evidence, and invite challenge."],
     pro:["A **layered explanation** has three layers: headline, core and an offered deep layer (after the talk, a handout, a link).",
      "Respect experts without singling out beginners: “If you already know this part, here’s a quick reminder.” Invite experts to contribute. Never say “for the beginners in the room”.",
      "Watch small judging words: “just”, “simply”, “obviously”, “it’s easy”. With experts, avoid the opposite mistake of jargon used to impress."]},
    related:["teach-mixed-levels", "curse-of-knowledge-explaining","clear-explanations"],
    read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.4 “Guidelines for Preparing an Informative Speech”"}],
    sources:[{t:"Kalyuga, Ayres, Chandler and Sweller (2003), The expertise reversal effect (University of Wollongong)", url:"https://ro.uow.edu.au/edupapers/136"}], checked:"2026-12"},

   {id:"visuals-while-explaining", title:"Speaking with a visual", aka:["multimedia principle","signaling","redundancy","visual description"], tags:["speaking","visuals","explaining"], summary:"How to use a picture, chart, object or sketch so that it supports your words instead of competing with them.",
    levels:{
     starter:["People often understand better from words plus a picture than from words alone. The picture can be a sketch, a photo, a map, a chart or an object.",
      "Introduce it, show it, pause, point to one part at a time, explain, and move on.",
      {key:"Say the sentences, and show only the picture on the screen."}],
     builder:["Richard Mayer’s research on multimedia learning gives several principles. **Multimedia**: words and graphics together beat words alone. **Coherence**: cut material that isn’t needed. **Signaling**: highlight what matters. **Redundancy**: adding on-screen text that repeats your narration doesn’t help people learn more deeply. Talk about a picture while people can see it.",
      "Face the people, not the screen. Low-tech visuals work well: a sketch drawn step by step, an object held still, a handout given before (if people need it) or after (if it would distract)."],
     pro:["On a video call, say what is on the screen, move the pointer slowly and say where it is, zoom in, and stop sharing when you are done.",
      "Describe the key point of every visual out loud. A **visual description** helps people who are blind or have low vision, people on small screens, and anyone who looked away.",
      "Slide design is covered in Digital Foundations, Unit 10 (“Presentations people remember”)."]},
    related:["teach-words-and-pictures", "slide-visuals","numbers-out-loud","demonstrations-how-to"],
    read:[{book:"eps", where:"Chapter 9 “Presentation Aids in Speaking”"}],
    sources:[{t:"Mayer (2023), Research-based principles for designing multimedia instruction (University of New Hampshire)", url:"https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf"}], checked:"2026-12"},

   {id:"demonstrations-how-to", title:"Demonstrations", aka:["how-to","think-aloud","I do, we do, you do","gradual release of responsibility"], tags:["speaking","explaining","teaching"], summary:"How to show a hands-on skill so that people can follow it and then do it themselves.",
    levels:{
     starter:["A demonstration shows a process with your hands while you explain it. Show the result first, set up so everyone can see, and narrate what you are doing.",
      "Then let people try: first with you, then on their own.",
      {key:"I do, we do, you do."}],
     builder:["Narrate three things: **what** you are doing, **why** (“so the edges line up”), and **what to notice** (“See how it springs back? Then it’s ready.”). Saying your thinking out loud is a **think-aloud**: it shows the decisions experts make without noticing.",
      "Slow down at the hard step and show it twice. Leave pauses while your hands work, and skip side stories.",
      "Watch the mirror: facing a group, your right is on the same side as their left. Turn the same way as them, or name their side."],
     pro:["P. David Pearson and Margaret Gallagher (1983) described the **gradual release of responsibility**: the teacher does less and the learner more, from modeling, to guided practice, to independent practice. Teachers often call it “I do, we do, you do”.",
      "In the “you do” stage, give one specific piece of feedback at a time, and say what went well.",
      "By phone, ask the learner what they see after each step, use their landmarks, and go back to the last checkpoint that worked when they get lost."]},
    related:["teach-fading-support", "explaining-processes","checking-understanding"],
    read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.2 “Types of Informative Speeches”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking, Chapter 12", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}], checked:"2026-12"},

   {id:"checking-understanding", title:"Checking understanding", aka:["teach-back","chunk and check","What questions do you have?"], tags:["speaking","explaining","health communication"], summary:"Why “Any questions?” rarely works, and how teach-back and chunk-and-check show what people understood.",
    levels:{
     starter:["“Do you understand?” and “Any questions?” usually get a “yes” or a “no” that tells you little.",
      "Ask a question that makes people use what they heard: “So which bin does a pizza box go in?”",
      {key:"Ask “What questions do you have?”, not “Do you have any questions?”"}],
     builder:["The U.S. Agency for Healthcare Research and Quality (AHRQ) advises clinicians not to ask “Do you have any questions?”, because most patients answer “no” even when they have questions, and to ask “What questions do you have?” instead. It also notes that “Do you understand?” gets “yes” either way.",
      "**Teach-back**: say “I want to make sure I explained this clearly”, ask the person to explain it in their own words, re-explain any gap in a different way, and ask again.",
      "**Chunk and check**: explain a small part, check it, then move on, instead of waiting until the end."],
     pro:["In groups, get everyone to answer at once (fingers, cards, chat), give wait time, use pair talk, seed a common question, and offer private ways to ask. In some workplaces and cultures, a public question can feel like a challenge to the speaker; give several routes without assuming.",
      "When a check shows a gap, don’t repeat the same words louder. Use an example, an analogy, a picture or a demonstration, and take the responsibility: “I didn’t explain that part well.”"]},
    related:["teach-questions-for-all", "handling-questions","demonstrations-how-to","clear-explanations"],
    read:[{book:"eps", where:"Appendix C “Public Speaking Online”, Section 18.2 “During the Web Speech”"}],
    sources:[{t:"AHRQ Health Literacy Universal Precautions Toolkit: Use the Teach-Back Method (Tool 5)", url:"https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html"},{t:"AHRQ Health Literacy Universal Precautions Toolkit: Encourage Questions (Tool 14)", url:"https://www.ahrq.gov/health-literacy/improve/precautions/tool14.html"}], checked:"2026-12"},

   {id:"handling-questions", title:"Handling questions", aka:["Q&A","loaded question","parking lot","I don’t know"], tags:["speaking","explaining"], summary:"How to predict questions, answer them briefly, say “I don’t know” well, handle hard questions calmly, and end with your own summary.",
    levels:{
     starter:["Questions show which part of an explanation didn’t land. Before you explain, write five likely questions and short answers.",
      "When a question comes: listen to all of it, restate it briefly, answer point first, and check with the person who asked.",
      {key:"If you don’t know, say so, and offer to find out."}],
     builder:["Five common kinds of question: what if; how much or how long; why; what about me; and the hard one you hope nobody asks.",
      "*Exploring Public Speaking* advises honesty: there will be questions you can’t answer, so say something like “I didn’t find that answer in my research.” Say what you do know, and follow up when you promised.",
      "Restating a question lets everyone hear it, checks that you understood, and gives you a moment to think."],
     pro:["With several questions in one, answer them one at a time. For a question that is off topic or too detailed, use the **parking lot** (“Can we talk right after?”). With a comment, thank the person, sum it up and move on.",
      "A **loaded question** hides a claim (“Why are you wasting money on…?”). Stay calm, restate it without the loaded words, answer the fair part with facts, and don’t argue.",
      "If nobody asks, wait, then seed a question. End question time with a short closing summary, not with the last question."]},
    related:["checking-understanding","de-escalation"],
    read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.5 “Giving Informative Speeches in Groups”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking, Chapter 12", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}], checked:"2026-12"}
  ],
  terms:[
   {id:"informative-speech", term:"Informative speech", def:"A talk based on facts that helps people understand something, without trying to convince them or taking sides.", codex:"clear-explanations"},
   {id:"wiifm", term:"WIIFM", def:"“What’s in it for me?”: the question listeners ask about any talk. Answer it early.", codex:"clear-explanations"},
   {id:"illusion-of-explanatory-depth", term:"Illusion of explanatory depth", def:"Feeling that you understand how something works much better than you can explain it. Named by Rozenblit and Keil (2002).", codex:"clear-explanations"},
   {id:"point-first", term:"Point-first", def:"Starting an explanation or answer with the main point, in one sentence, before any background.", codex:"clear-explanations"},
   {id:"curse-of-knowledge", term:"Curse of knowledge", def:"Once you know something, it is hard to imagine not knowing it, so you overestimate what others will understand.", codex:"curse-of-knowledge-explaining"},
   {id:"level-check", term:"Level check", def:"A short, specific question before an explanation to find out what the listener already knows: “Have you used a shared calendar before?”", codex:"curse-of-knowledge-explaining"},
   {id:"jargon", term:"Jargon", def:"Words that a group uses among themselves and outsiders don’t share. Swap, define or skip it when you explain to outsiders.", codex:"curse-of-knowledge-explaining"},
   {id:"non-example", term:"Non-example", def:"Something that looks like an idea but isn’t, used to show where the idea stops: natural gas is natural, but not renewable.", codex:"examples-and-analogies"},
   {id:"analogy", term:"Analogy", def:"Explaining something new by comparing it to something familiar that works in a similar way: “The heart is a pump.”", codex:"examples-and-analogies"},
   {id:"analogy-mapping", term:"Mapping (in an analogy)", def:"The parts of a familiar thing that match parts of the new idea, said out loud: “In the same way, …”.", codex:"examples-and-analogies"},
   {id:"analogy-limit", term:"Limit of an analogy", def:"The place where a comparison stops working. Saying it stops listeners carrying over the wrong parts.", codex:"examples-and-analogies"},
   {id:"process-explanation", term:"Process explanation", def:"An explanation of steps in order: either how to do something, or how something works.", codex:"explaining-processes"},
   {id:"warning-first", term:"Warning first", def:"Giving a warning before the step it belongs to, not after, so it comes in time.", codex:"explaining-processes"},
   {id:"checkpoint-cue", term:"Checkpoint cue", def:"A sentence that tells listeners how to know a step worked: “You should now see a green light.”", codex:"explaining-processes"},
   {id:"spoken-rounding", term:"Spoken rounding", def:"Rounding a number when the exact figure doesn’t change the meaning, and saying so: “almost three thousand”.", codex:"numbers-out-loud"},
   {id:"number-anchor", term:"Number anchor", def:"A comparison to something familiar that gives a number meaning: “about twenty dollars per person”.", codex:"numbers-out-loud"},
   {id:"data-takeaway", term:"Data takeaway", def:"A sentence after a number that says what it means for the listener: “So, come in the middle of the week.”", codex:"numbers-out-loud"},
   {id:"expertise-reversal-effect", term:"Expertise reversal effect", def:"Teaching methods that help beginners can lose their value, or even hurt, for people with more experience.", codex:"explaining-to-different-levels"},
   {id:"layered-explanation", term:"Layered explanation", def:"An explanation in layers: a headline for everyone, a short core, and more detail offered for those who want it.", codex:"explaining-to-different-levels"},
   {id:"mixed-audience", term:"Mixed audience", def:"A group with very different levels of knowledge, such as new and experienced team members.", codex:"explaining-to-different-levels"},
   {id:"multimedia-principle", term:"Multimedia principle", def:"Mayer’s finding that people learn more deeply from words and graphics than from words alone.", codex:"visuals-while-explaining"},
   {id:"signaling-principle", term:"Signaling principle", def:"Cues that highlight the important parts of a visual, such as pointing or circling, help people learn.", codex:"visuals-while-explaining"},
   {id:"redundancy-principle", term:"Redundancy principle", def:"Adding on-screen text that repeats a speaker’s words doesn’t help people learn more deeply.", codex:"visuals-while-explaining"},
   {id:"visual-description", term:"Visual description", def:"Saying the key point of a picture or chart out loud, so that people who can’t see it well still get the meaning.", codex:"visuals-while-explaining"},
   {id:"demonstration-speech", term:"Demonstration", def:"An explanation where you show a process with your hands while you explain it, often called a “how to” talk.", codex:"demonstrations-how-to"},
   {id:"think-aloud", term:"Think-aloud", def:"Saying your thinking out loud while you do something, so learners hear the decisions an expert makes.", codex:"demonstrations-how-to"},
   {id:"gradual-release", term:"Gradual release of responsibility", def:"Handing a skill over in stages: I do (show), we do (together), you do (alone). Described by Pearson and Gallagher (1983).", codex:"demonstrations-how-to"},
   {id:"open-invitation", term:"Open invitation", def:"Inviting questions in a way that expects them: “What questions do you have?” instead of “Any questions?”", codex:"checking-understanding"},
   {id:"teach-back", term:"Teach-back", def:"Asking the listener to explain the information in their own words, with the responsibility on the explainer.", codex:"checking-understanding"},
   {id:"chunk-and-check", term:"Chunk and check", def:"Explaining a small part, checking that it was understood, and only then moving on.", codex:"checking-understanding"},
   {id:"question-restating", term:"Restating a question", def:"Repeating a question briefly in your own words before answering, so everyone hears it and you check what was meant.", codex:"handling-questions"},
   {id:"parking-lot", term:"Parking lot (for questions)", def:"Setting a question aside to answer later, for example right after the talk, when it is off topic or too detailed for the group.", codex:"handling-questions"},
   {id:"loaded-question", term:"Loaded question", def:"A question with a hidden claim inside it, such as “Why are you wasting money on…?”", codex:"handling-questions"},
   {id:"qa-close", term:"Closing summary after questions", def:"One or two sentences after the last question that bring listeners back to the main point.", codex:"handling-questions"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"a1u9-q01", lesson:"a1u9-l1", level:1, q:"According to the textbook *Exploring Public Speaking*, what is an informative speech?", options:[
     {t:"A speech that tries to change the audience’s opinion about a topic", why:"A speech that tries to change opinions is persuasive, not informative."},
     {t:"A speech based on facts that helps people understand, without taking sides", ok:true, why:"The textbook defines it like this."},
     {t:"Any speech that includes numbers, charts or other statistics from published research", why:"You can use numbers in any kind of speech."},
     {t:"A speech given only at work", why:"People inform others everywhere, not only at work."}]},
   {id:"a1u9-q02", lesson:"a1u9-l1", level:2, q:"Why do familiar things often feel better understood than they are?", options:[
     {t:"Because we see and use them often, which feels like understanding", ok:true, why:"When you see something every day, it’s easy to believe that you understand it. This is the illusion of explanatory depth."},
     {t:"Because everyday devices are very simple inside", why:"Many of these devices aren’t simple at all, so people find them hard to explain."},
     {t:"Because people lie about what they know when a researcher asks them", why:"People weren’t lying in the studies. They really believed that they understood."},
     {t:"Because schools teach how everyday devices work", why:"Most people never learn at school how these devices work."}]},
   {id:"a1u9-q03", lesson:"a1u9-l1", level:2, q:"Which word in an explanation most often hides a gap in the speaker’s understanding?", options:[
     {t:"“First”", why:"With “first,” the speaker only shows where the steps begin."},
     {t:"“Somehow”", ok:true, why:"Speakers often say “somehow” when they can’t explain a step."},
     {t:"“For example”", why:"With “for example,” the speaker only introduces an example."},
     {t:"“Because”", why:"After “because,” the speaker gives a reason, so nothing is missing."}]},
   {id:"a1u9-q04", lesson:"a1u9-l1", level:2, q:"A colleague asks Mónica, “How do I book a day off?” Which reply is point-first?", options:[
     {t:"“So, we used to have a paper system, but last year it changed…”", why:"The colleague has to listen to the history before they get an answer."},
     {t:"“You book it in the staff app, under Leave, at least a week ahead.”", ok:true, why:"The colleague gets the answer in the first sentence."},
     {t:"“That’s a good question, and lots of people get confused by it, honestly.”", why:"The colleague still has to wait for the answer after this sentence."},
     {t:"“It depends.”", why:"This only delays the answer, and the colleague doesn’t learn anything yet."}]},
   {id:"a1u9-q05", lesson:"a1u9-l1", level:3, q:"Which explanation has all four parts: the point, steps or parts, an example and a check?", options:[
     {t:"“Recycling is important. Please do it. Thanks.”", why:"Listeners don’t get any steps or an example, and nobody checks what they understood."},
     {t:"“The blue bin is for paper. You flatten boxes first. A cereal box, for example. So where would a pizza box go?”", ok:true, why:"The first sentence gives the point, and then come a step, an example and a question that listeners can only answer if they understood."},
     {t:"“There are many rules about recycling in this city, and they changed several times over the years.”", why:"This is only background. Listeners don’t learn what to do, and all four parts are missing."},
     {t:"“Paper goes in the blue bin. OK?”", why:"There’s a point, but there’s no example, and “OK?” doesn’t really check anything."}]},
   {id:"a1u9-q06", lesson:"a1u9-l1", level:1, q:"What does “WIIFM” stand for?", options:[
     {t:"“What’s in it for me?”", ok:true, why:"Listeners ask themselves this question in every talk."},
     {t:"“Why is information fast to memorize?”", why:"WIIFM isn’t about memorizing. Think of what listeners want to know."},
     {t:"“What if I forget my message?”", why:"WIIFM isn’t about the speaker’s fears. Think of what listeners want to know."},
     {t:"“Words in, facts, meaning”", why:"The letters stand for a question that listeners ask themselves."}]},
   /* ---- Lesson 2 ---- */
   {id:"a1u9-q07", lesson:"a1u9-l2", level:1, q:"What is the curse of knowledge?", options:[
     {t:"Knowing too much to be able to speak about it", why:"Experts can speak about their topic, but it’s hard for them to imagine not knowing it."},
     {t:"Finding it hard to imagine not knowing something you know", ok:true, why:"Camerer, Loewenstein and Weber gave this effect its name."},
     {t:"Forgetting what you learned at school as you get older and stop using it", why:"If you lose what you learned, that’s forgetting, and the curse is something else."},
     {t:"Refusing to share knowledge", why:"People with the curse of knowledge may be very happy to share what they know."}]},
   {id:"a1u9-q08", lesson:"a1u9-l2", level:2, q:"In Newton’s study, people tapped well-known songs for listeners to name. What did the tappers predict, and what happened?", options:[
     {t:"They predicted about half; listeners named 3 of 120 songs", ok:true, why:"The tappers expected far more than the listeners could really do."},
     {t:"They predicted very few; listeners named most songs", why:"It was the other way around."},
     {t:"They predicted about half; listeners named about half", why:"The tappers did predict about half, but listeners named only 3 of 120."},
     {t:"They made no prediction, and listeners named about a quarter of the songs", why:"The tappers did make a prediction, and it was about half."}]},
   {id:"a1u9-q09", lesson:"a1u9-l2", level:2, q:"Gabriel will explain a new phone plan to his grandfather. Which level-check question is most useful?", options:[
     {t:"“Do you know about phones?”", why:"The question is too vague, so Gabriel won’t know where to start."},
     {t:"“Have you ever used mobile data outside your home Wi-Fi?”", ok:true, why:"The question is about one specific thing, so the answer shows Gabriel where to start."},
     {t:"“You know what data is, right?”", why:"The grandfather will probably say “yes,” even if he doesn’t know."},
     {t:"“Are you good with technology, or are you one of those people who isn’t?”", why:"The question is vague, and it may embarrass Gabriel’s grandfather."}]},
   {id:"a1u9-q10", lesson:"a1u9-l2", level:2, q:"When should you define a term instead of swapping it for an everyday word?", options:[
     {t:"Always; definitions are more accurate", why:"If the listener won’t need the term again, an everyday word is better."},
     {t:"When the listener will need the term later, for example on a form", ok:true, why:"The listener will see or hear the term again, so it helps to teach it."},
     {t:"Never; everyday words are always better", why:"If the listener will need the term later, it doesn’t help to hide it."},
     {t:"Only when the listener asks what it means, because asking shows that they want it", why:"Many listeners don’t ask, even when they don’t know the word."}]},
   {id:"a1u9-q11", lesson:"a1u9-l2", level:2, q:"Hye-jin explains her lab’s work and keeps switching between “sample”, “specimen” and “unit”. What is the risk?", options:[
     {t:"Listeners may think these are three different things", ok:true, why:"When a new word appears, listeners wonder if it’s a new thing."},
     {t:"It sounds too informal and casual for a scientific lab setting", why:"The words are formal enough. The problem is that listeners may get confused."},
     {t:"There is no risk; variety keeps listeners interested", why:"With terms, it’s better to use the same word every time, even if that’s less interesting."},
     {t:"The words are too short", why:"Length is not the problem."}]},
   {id:"a1u9-q12", lesson:"a1u9-l2", level:3, q:"Which of these is talking down, not adjusting to the listener?", options:[
     {t:"Defining a medical term the patient will need later", why:"The patient will need the term, so it’s helpful to explain it."},
     {t:"Using childish words with an adult who is learning English", ok:true, why:"The person is an adult. They need clear language, not childish words."},
     {t:"Slowing down when you give a phone number or a date", why:"It’s good to slow down for details like these."},
     {t:"Asking what the listener already knows before you start", why:"If you ask this, you find out where to start."}]},
   /* ---- Lesson 3 ---- */
   {id:"a1u9-q13", lesson:"a1u9-l3", level:1, q:"What is a non-example?", options:[
     {t:"An example that is wrong", why:"A non-example isn’t a mistake. You choose it on purpose, to show where an idea ends."},
     {t:"Something that looks like the idea but isn’t, used to show where the idea stops", ok:true, why:"When something is very similar but doesn’t belong, listeners can see where the idea ends."},
     {t:"An example with no numbers", why:"A non-example has nothing to do with numbers."},
     {t:"A short story that has no clear point, told only to keep listeners interested", why:"A non-example isn’t a story, and it does have a point."}]},
   {id:"a1u9-q14", lesson:"a1u9-l3", level:2, q:"In Gentner’s structure-mapping theory, which analogy works best for explaining electric current to beginners?", options:[
     {t:"Electricity is like lightning, because both are bright", why:"Both are bright, but that doesn’t explain how current behaves."},
     {t:"Current in a wire is like water flowing in a pipe: more push, more flow", ok:true, why:"In both cases, more push means more flow. That helps beginners more than something that only looks similar."},
     {t:"Electricity is like a cat, because both can give you a shock when you touch them", why:"Both can give you a shock, but that doesn’t explain how current behaves."},
     {t:"Electricity is like magic", why:"If electricity is like magic, listeners still don’t know how it works."}]},
   {id:"a1u9-q15", lesson:"a1u9-l3", level:2, q:"Which sentence names the limit of the analogy “A vaccine is like a training exercise for the immune system”?", options:[
     {t:"“Both prepare you for something real.”", why:"Here the two things are the same. A limit is where they’re different."},
     {t:"“Unlike most training, you don’t notice it happening, and protection can fade over time.”", ok:true, why:"Listeners learn where a vaccine is different from training."},
     {t:"“Training is usually done in a gym.”", why:"It may be true, but it doesn’t help anyone understand vaccines."},
     {t:"“Vaccines were invented a long time ago, well before most modern sports training.”", why:"This is about history. It doesn’t show where the comparison stops working."}]},
   {id:"a1u9-q16", lesson:"a1u9-l3", level:2, q:"Mohammed gives a talk to an international group and says a project was “a home run”. What is the problem?", options:[
     {t:"It is too formal", why:"“A home run” isn’t formal at all."},
     {t:"Listeners who don’t follow baseball may not know what it means", ok:true, why:"An analogy only helps when listeners know the thing that you compare with."},
     {t:"It is too long and too formal for an international group of colleagues", why:"The phrase is short and informal."},
     {t:"It is an example, not an analogy", why:"It doesn’t matter what you call it. Listeners need to know what a home run is."}]},
   {id:"a1u9-q17", lesson:"a1u9-l3", level:2, q:"What advice does the textbook *Exploring Public Speaking* give about the number of examples?", options:[
     {t:"Use at least five examples for every point you make", why:"The textbook says the opposite."},
     {t:"One good example is better than several weak ones", ok:true, why:"A good example helps listeners more than a lot of weak ones."},
     {t:"Avoid examples in informative speeches", why:"Examples are one of the main ways to support a point."},
     {t:"Use only examples from your own life", why:"You can use other examples too. Choose ones that the audience knows."}]},
   {id:"a1u9-q18", lesson:"a1u9-l3", level:3, q:"A speaker explains “a fixed expense” and gives rent, a gym membership and a phone contract as examples. What would make the explanation clearer?", options:[
     {t:"Three more examples of fixed expenses", why:"With more examples of the same kind, listeners still don’t see where the idea ends."},
     {t:"A near-miss non-example, such as groceries", ok:true, why:"Groceries cost a different amount each time, so listeners can see where the idea ends."},
     {t:"A short history of how household budgets have changed", why:"Listeners don’t need the history to understand what a fixed expense is."},
     {t:"A chart of the average price of rent in the city", why:"The chart shows what rent costs, but not what a fixed expense is."}]},
   /* ---- Lesson 4 ---- */
   {id:"a1u9-q19", lesson:"a1u9-l4", level:1, q:"What is the main goal of a “how it works” explanation?", options:[
     {t:"That listeners can perform the process themselves", why:"If listeners should do it themselves, you’d give a “how to do it” explanation."},
     {t:"That listeners understand the process", ok:true, why:"Listeners should understand how it happens, even though they won’t do it themselves."},
     {t:"That listeners agree with the process and support it in public", why:"If you want people to agree, that’s persuasion."},
     {t:"That listeners remember every detail", why:"It’s more important that listeners understand the process than that they remember every detail."}]},
   {id:"a1u9-q20", lesson:"a1u9-l4", level:2, q:"Which sentence is a checkpoint cue?", options:[
     {t:"“Now turn the handle to the right.”", why:"This tells listeners what to do, not how they can check it."},
     {t:"“Be careful, the water is hot.”", why:"This is a warning. It doesn’t tell listeners if the step worked."},
     {t:"“You should now see a green light.”", ok:true, why:"If listeners see the green light, they know that the step worked."},
     {t:"“This machine was made in 2015.”", why:"This is only background about the machine, so listeners can’t check anything with it."}]},
   {id:"a1u9-q21", lesson:"a1u9-l4", level:2, q:"Which overview is most helpful before explaining how to apply for a library card?", options:[
     {t:"“First, go to the desk.”", why:"The speaker starts right away with step one, so listeners don’t know what’s coming."},
     {t:"“It takes three steps and about ten minutes, and you’ll leave with your card.”", ok:true, why:"Listeners hear how many steps there are, how long it takes and what they’ll get at the end."},
     {t:"“Libraries have a long history in this town, going back well over a hundred years.”", why:"Listeners hear about history, but not about what they’ll have to do."},
     {t:"“It’s very easy.”", why:"Listeners don’t learn anything about the steps or the time."}]},
   {id:"a1u9-q22", lesson:"a1u9-l4", level:2, q:"“Fill in the form and sign it and take a photo and upload it.” What is wrong with this step?", options:[
     {t:"Nothing; it is a clear, complete step", why:"Listeners have to do four things at once here, so the step isn’t clear."},
     {t:"It has four actions in one step", ok:true, why:"Listeners can follow more easily if each step has only one action."},
     {t:"It uses verbs", why:"It’s good to start a step with a verb."},
     {t:"It is too short", why:"The length is fine, but there are too many actions."}]},
   {id:"a1u9-q23", lesson:"a1u9-l4", level:2, q:"Which directions follow what the researchers Tom and Denis found?", options:[
     {t:"“Take Pine Street, then Rowan Lane, then Ash Road.”", why:"You only hear street names here, and Tom and Denis found that something else helps more."},
     {t:"“Turn right at the gas station, and it’s just past the big school.”", ok:true, why:"You can see a gas station or a school more easily than a street sign."},
     {t:"“Walk 350 meters north, then 120 meters east, then 80 meters north again.”", why:"When you’re walking, it’s hard to measure meters or to know where north is."},
     {t:"“You can’t miss it.”", why:"The person still doesn’t know which way to go."}]},
   {id:"a1u9-q24", lesson:"a1u9-l4", level:3, q:"In a “how it works” explanation of how a letter is delivered, which words do the most to show the process?", options:[
     {t:"Adjectives like “fast” and “modern”", why:"These words describe something, but they don’t show how the stages are linked."},
     {t:"Linking words like “once”, “then” and “so”", ok:true, why:"With these words, listeners hear why one stage leads to the next."},
     {t:"Numbers like “2019”", why:"A date doesn’t show how the stages are linked."},
     {t:"Questions like “Isn’t that amazing?”", why:"A question like this doesn’t explain what happens to the letter."}]},
   /* ---- Lesson 5 ---- */
   {id:"a1u9-q25", lesson:"a1u9-l5", level:1, q:"What is a number anchor?", options:[
     {t:"A comparison to something the listener knows, which gives a number meaning", ok:true, why:"You could say, for example, “about the size of five soccer fields.”"},
     {t:"The first number you say in a talk, which listeners then compare everything to", why:"It doesn’t matter which number comes first. An anchor helps listeners understand a number."},
     {t:"An exact number that must not be rounded", why:"An anchor isn’t about rounding. It helps listeners understand how big a number is."},
     {t:"A chart", why:"You don’t need a chart for an anchor. You can say it in a few words."}]},
   {id:"a1u9-q26", lesson:"a1u9-l5", level:2, q:"Which number should NOT be rounded in a spoken explanation?", options:[
     {t:"The number of people at a festival", why:"You can round this one and say “about twelve thousand.”"},
     {t:"The amount a tenant must pay by Friday", ok:true, why:"The tenant has to pay the right amount, so they need the exact number."},
     {t:"The age of a building", why:"You can round this one and say “about three hundred years.”"},
     {t:"The number of trees in a park", why:"Listeners only need to know roughly how many trees there are."}]},
   {id:"a1u9-q27", lesson:"a1u9-l5", level:2, q:"Which version gives the number its unit and time?", options:[
     {t:"“It costs thirty.”", why:"Listeners don’t know if it’s thirty dollars, or if they pay it once or every month."},
     {t:"“It costs thirty dollars a month.”", ok:true, why:"Listeners know what the number counts and how often they have to pay it."},
     {t:"“It costs about thirty, roughly, more or less, depending on a few things.”", why:"With so many extra words, listeners still don’t know thirty of what, or for how long."},
     {t:"“The cost is reasonable.”", why:"Listeners don’t hear any number, so they can’t judge the cost themselves."}]},
   {id:"a1u9-q28", lesson:"a1u9-l5", level:2, q:"What is a data takeaway?", options:[
     {t:"A handout with all the figures", why:"A takeaway isn’t a handout. You say it in the talk."},
     {t:"A sentence that says what a number means for the listener", ok:true, why:"You could say, for example, “So, come in the middle of the week.”"},
     {t:"Rounding a number down", why:"A takeaway isn’t about rounding. It comes after the number."},
     {t:"Leaving out the numbers that are hard to say, so the talk sounds smoother", why:"A takeaway is something that you say, not something that you leave out."}]},
   {id:"a1u9-q29", lesson:"a1u9-l5", level:3, q:"A town’s budget is $3 million, and 60,000 people live there. Which anchor is accurate?", options:[
     {t:"“About five dollars per person.”", why:"3,000,000 ÷ 60,000 is 50, not 5."},
     {t:"“About fifty dollars per person.”", ok:true, why:"If you divide 3,000,000 by 60,000, you get 50."},
     {t:"“About five hundred dollars per person.”", why:"Five hundred dollars is ten times too high."},
     {t:"“About fifty cents per person.”", why:"Fifty cents is a hundred times too low."}]},
   {id:"a1u9-q30", lesson:"a1u9-l5", level:2, q:"When you describe a chart out loud, what should you say first?", options:[
     {t:"Every value on the chart", why:"If you read out every value, nobody notices the pattern."},
     {t:"What the chart shows and how to read it", ok:true, why:"Listeners need to know what they are looking at first."},
     {t:"The takeaway only", why:"The takeaway is important, but listeners can’t follow it if they don’t know what the chart shows."},
     {t:"Which software you used to make it", why:"Listeners don’t need to know how you made the chart."}]},
   /* ---- Lesson 6 ---- */
   {id:"a1u9-q31", lesson:"a1u9-l6", level:1, q:"Who described the expertise reversal effect in a 2003 review?", options:[
     {t:"Slava Kalyuga, John Sweller and colleagues", ok:true, why:"They described it in the journal *Educational Psychologist*."},
     {t:"Leonid Rozenblit and Frank Keil, at Yale University", why:"Rozenblit and Keil described the illusion of explanatory depth."},
     {t:"Mary Gick and Keith Holyoak", why:"Gick and Holyoak studied how people use analogies to solve problems."},
     {t:"Ariane Tom and Michel Denis", why:"Tom and Denis studied how people give and follow route directions."}]},
   {id:"a1u9-q32", lesson:"a1u9-l6", level:2, q:"Which approach suits beginners best?", options:[
     {t:"All the exceptions first, so they are prepared for everything", why:"If you start with all the exceptions, beginners can’t see what normally happens."},
     {t:"The normal case first, with an example, and exceptions later", ok:true, why:"Beginners need to know what normally happens before they can understand the details."},
     {t:"The expert version, but spoken more slowly", why:"Even if you speak slowly, beginners still need definitions and examples."},
     {t:"Only the history of the topic", why:"Beginners don’t learn how something works if you only tell them its history."}]},
   {id:"a1u9-q33", lesson:"a1u9-l6", level:2, q:"Pedro explains a software update to experienced programmers. Which opening fits?", options:[
     {t:"“Software is a set of instructions for a computer.”", why:"The programmers already know very well what software is."},
     {t:"“Three changes in this version. The biggest is the new login flow.”", ok:true, why:"The programmers hear at once what’s new in this version."},
     {t:"“This might be hard for some of you, so stop me if you get lost.”", why:"The programmers are experts, so this sounds as if Pedro doesn’t take them seriously."},
     {t:"“Computers were invented in the twentieth century, and they have changed a great deal since then.”", why:"The programmers need to know about the update, not about the history of computers."}]},
   {id:"a1u9-q34", lesson:"a1u9-l6", level:2, q:"In a layered explanation, where does the deep detail go?", options:[
     {t:"First, so experts stay interested", why:"If you start with the deep detail, you lose the beginners at once."},
     {t:"It is offered: after the talk, in a handout or a link", ok:true, why:"People who want more detail can get it, and the others don’t have to wait."},
     {t:"In the middle, at full length", why:"If you go into every detail in the middle, you lose the beginners."},
     {t:"Nowhere; deep detail is never needed in a spoken explanation", why:"Experts often need the deep detail, so don’t leave it out completely."}]},
   {id:"a1u9-q35", lesson:"a1u9-l6", level:2, q:"Which phrase respects experts in a mixed group without singling out beginners?", options:[
     {t:"“For the beginners in the room…”", why:"Everybody would know who the beginners are, and that can embarrass them."},
     {t:"“If you already know this part, here’s a quick reminder.”", ok:true, why:"The experts hear that you know they’re experienced, and nobody has to feel like a beginner."},
     {t:"“This is the dumbed-down version.”", why:"It sounds as if you think that your listeners aren’t smart."},
     {t:"“Obviously, all of you already know this, so I won’t spend too long on it.”", why:"Somebody may not know it, and that person feels left out."}]},
   {id:"a1u9-q36", lesson:"a1u9-l6", level:3, q:"Why can explaining a familiar topic in full slow down an expert?", options:[
     {t:"They must process and check information they already know, which takes attention", ok:true, why:"This is how the researchers explain the expertise reversal effect."},
     {t:"Experts dislike being taught", why:"It isn’t about what experts like or dislike."},
     {t:"Full explanations are always wrong", why:"A full explanation can be right and still slow experts down."},
     {t:"Experts have weaker working memory than beginners", why:"Their working memory isn’t weaker. Experts only know more about the topic."}]},
   /* ---- Lesson 7 ---- */
   {id:"a1u9-q37", lesson:"a1u9-l7", level:1, q:"What does the signaling principle recommend?", options:[
     {t:"Adding cues that highlight what matters, such as pointing or circling", ok:true, why:"Signals like these show people which parts are important."},
     {t:"Putting your full script on the slide", why:"If your script is on the slide, people read what they already hear. That’s redundancy."},
     {t:"Using sound effects between slides", why:"Signaling has nothing to do with sound effects. It’s about what people should look at."},
     {t:"Using only pictures", why:"The principle isn’t about using fewer words. It’s about showing people where to look."}]},
   {id:"a1u9-q38", lesson:"a1u9-l7", level:2, q:"You show a visual during a talk. Which order is best?", options:[
     {t:"Show it, read every label aloud, leave it up for the rest of the talk", why:"If you read every label and leave the picture up, people stop listening to you."},
     {t:"Say what it is, show it, pause, point to one part, explain, move on", ok:true, why:"You introduce the visual, show it, point to a part, explain it, and then take it away."},
     {t:"Show it before the talk begins and never mention it", why:"If nobody explains the visual, people wonder what it’s for."},
     {t:"Describe it first, then show it at the very end of the talk", why:"People should hear the words and see the picture at the same time."}]},
   {id:"a1u9-q39", lesson:"a1u9-l7", level:2, q:"Why should a speaker describe the key point of a chart in words, even when everyone can see it?", options:[
     {t:"It helps people who can’t see it well, people on phones, and anyone who looked away", ok:true, why:"If you say the key point aloud, everyone can understand the chart."},
     {t:"Because charts are usually wrong", why:"Most charts are fine. You describe them for another reason."},
     {t:"To make the talk longer", why:"You don’t describe a chart to fill time."},
     {t:"Because the rules of slide design require it", why:"There’s no such rule. You do it so that everyone can understand the chart."}]},
   {id:"a1u9-q40", lesson:"a1u9-l7", level:2, q:"Kwame puts a funny cat photo on a slide about tax deadlines. Which principle does this go against?", options:[
     {t:"Signaling", why:"Signaling means that you highlight something important, and the photo doesn’t do that."},
     {t:"Coherence: cut material that isn’t needed", ok:true, why:"The photo has nothing to do with tax deadlines, so it only distracts people."},
     {t:"Teach-back, the method for checking understanding", why:"With teach-back you find out what people understood. It has nothing to do with photos."},
     {t:"Redundancy", why:"The photo doesn’t repeat what Kwame says. It has nothing to do with it."}]},
   {id:"a1u9-q41", lesson:"a1u9-l7", level:2, q:"Lin draws a sketch of a route on a whiteboard while explaining it. Why does this help?", options:[
     {t:"Each part appears as she says it, so the drawing signals where to look", ok:true, why:"Listeners see each part at the moment when she explains it."},
     {t:"Whiteboards are more modern than slides", why:"It doesn’t matter how modern a whiteboard is."},
     {t:"It gives her time to stop talking", why:"Lin talks while she’s drawing, so she doesn’t stop."},
     {t:"It looks more professional than any slide could, in any situation", why:"It doesn’t matter how professional the sketch looks."}]},
   {id:"a1u9-q42", lesson:"a1u9-l7", level:3, q:"On a video call, Elif shares a detailed map. Some people are on phones. What should she do first?", options:[
     {t:"Say what is on the screen and ask if everyone can see it", ok:true, why:"People need to know what they’re looking at, and Elif needs to know if they can see it."},
     {t:"Start explaining the smallest details right away", why:"People on phones may not even see the map yet."},
     {t:"Read every street name aloud", why:"Nobody can remember every street name, so Elif should describe the key points."},
     {t:"Turn off her camera and microphone while people look at the map on their own", why:"People need Elif’s explanation while they look at the map."}]},
   /* ---- Lesson 8 ---- */
   {id:"a1u9-q43", lesson:"a1u9-l8", level:1, q:"What did Pearson and Gallagher call the idea behind “I do, we do, you do”?", options:[
     {t:"The gradual release of responsibility", ok:true, why:"At first the teacher is responsible for everything, and step by step the learner takes over."},
     {t:"The curse of knowledge", why:"The curse of knowledge means that experts find it hard to imagine not knowing something."},
     {t:"Teach-back, the method from the health-care toolkit", why:"With teach-back, you check if someone has understood."},
     {t:"The expertise reversal effect", why:"The expertise reversal effect is about methods that help beginners but not experts."}]},
   {id:"a1u9-q44", lesson:"a1u9-l8", level:2, q:"Which line from a demonstration gives a reason?", options:[
     {t:"“Now I fold the corner.”", why:"The speaker says what they’re doing, but not why."},
     {t:"“I fold the corner first, so the edges line up.”", ok:true, why:"With “so the edges line up,” the speaker says why this fold comes first."},
     {t:"“See how the corner is sharp now?”", why:"The speaker shows people what they should notice, but doesn’t give a reason."},
     {t:"“Next, the other corner, and then we can move on to the last part.”", why:"The speaker says what comes next, but not why."}]},
   {id:"a1u9-q45", lesson:"a1u9-l8", level:2, q:"Why should a demonstrator show the result first?", options:[
     {t:"People follow the steps better when they know where they lead", ok:true, why:"In a demonstration, the finished result works like an overview."},
     {t:"It saves time", why:"It may not save any time at all. There’s a better reason."},
     {t:"So people can leave early if they don’t like it", why:"You don’t want people to leave. You want them to follow the steps."},
     {t:"Because the steps don’t matter as much as the final result does", why:"In a demonstration, the steps matter most, because people want to learn them."}]},
   {id:"a1u9-q46", lesson:"a1u9-l8", level:2, q:"Facing a group, Owen says “Hold it in your left hand” and raises his own left hand. What may happen?", options:[
     {t:"Some people copy his hand from where they sit and use their right hand", ok:true, why:"When people face each other, his left hand is on the same side as their right hand."},
     {t:"Everyone uses the correct hand", why:"Some people may copy the hand that they see, and then they use the wrong one."},
     {t:"Nothing; hands don’t matter in demonstrations", why:"For many skills, it does matter which hand you use."},
     {t:"People stop listening, because hand movements distract them from the explanation", why:"Hand movements help people follow a demonstration. The problem here is left and right."}]},
   {id:"a1u9-q47", lesson:"a1u9-l8", level:2, q:"Guiding someone by phone, what is the best way to know a step worked?", options:[
     {t:"Assume it worked and continue", why:"If you don’t check, you may be on different screens and not notice it."},
     {t:"Ask them what they see now", ok:true, why:"From their answer, you can tell if the step worked."},
     {t:"Give all the steps at once and hang up", why:"They may get lost after the first step, and then nobody is there to help."},
     {t:"Describe what you see on your own phone", why:"Their screen may look different."}]},
   {id:"a1u9-q48", lesson:"a1u9-l8", level:3, q:"During the “you do” stage, which feedback is best?", options:[
     {t:"“Good job!” and nothing more", why:"It’s friendly, but the learner doesn’t find out what to keep or change."},
     {t:"“Your knot is tight. Next time, leave a longer end before you pull.”", ok:true, why:"The learner hears what went well and gets one clear thing to change."},
     {t:"“Let me do it.”", why:"If you do it yourself, the learner can’t practice anymore."},
     {t:"A list of everything that could be improved, so that they know it all at once", why:"Nobody can change so many things at once."}]},
   /* ---- Lesson 9 ---- */
   {id:"a1u9-q49", lesson:"a1u9-l9", level:1, q:"What is teach-back?", options:[
     {t:"Asking the listener to explain the information in their own words", ok:true, why:"With teach-back, you check your explanation, not the listener."},
     {t:"Repeating your explanation twice", why:"In a teach-back, the listener speaks, not you."},
     {t:"Teaching the same lesson to a different group", why:"Teach-back happens with the same listener, right after you explain something."},
     {t:"A written quiz at the end of a talk, with scores", why:"In a teach-back, nobody writes a test or gets a score."}]},
   {id:"a1u9-q50", lesson:"a1u9-l9", level:2, q:"Which wording does the AHRQ guide recommend for inviting questions?", options:[
     {t:"“Do you have any questions?”", why:"Most people answer “no” to this, even when they have questions."},
     {t:"“What questions do you have?”", ok:true, why:"It sounds as if you expect questions, so it’s easier for people to ask."},
     {t:"“No questions, right?”", why:"It sounds as if you expect a “no,” so people don’t ask."},
     {t:"“Is everything clear?”", why:"People usually say yes, whether it’s clear or not."}]},
   {id:"a1u9-q51", lesson:"a1u9-l9", level:2, q:"In teach-back, who takes the responsibility if the listener can’t explain it?", options:[
     {t:"The listener, for not paying attention", why:"With teach-back, you don’t blame the listener."},
     {t:"The explainer, whose explanation needs another try", ok:true, why:"The explainer can say, for example, “I want to make sure I explained it clearly.”"},
     {t:"Nobody", why:"Something isn’t clear yet, and someone has to do something about it."},
     {t:"The listener’s manager, who should arrange extra training", why:"The manager has no part in this method."}]},
   {id:"a1u9-q52", lesson:"a1u9-l9", level:2, q:"What does “chunk and check” mean?", options:[
     {t:"Explain everything, then check once at the end", why:"It’s better not to wait until the end, so check after each part."},
     {t:"Explain one small part, check it, then move on", ok:true, why:"If you check after each part, you notice early when something isn’t clear."},
     {t:"Cut the explanation short", why:"You don’t have to explain less. You only divide the explanation into parts."},
     {t:"Check your notes before every sentence, so you don’t forget anything", why:"You check what your listener understood, not your notes."}]},
   {id:"a1u9-q53", lesson:"a1u9-l9", level:2, q:"A teach-back shows that Pilar misunderstood step 2. What should the explainer do?", options:[
     {t:"Repeat the whole explanation in the same words", why:"These words didn’t work the first time, so they probably won’t work now."},
     {t:"Explain step 2 in a different way, then check again", ok:true, why:"Pilar only missed one step. Explain it in another way, and then ask again."},
     {t:"Tell her to read the manual", why:"If Pilar reads the manual, the explanation itself doesn’t get any better."},
     {t:"Accept that she understood most of it and move on to the next topic", why:"Step 2 may be important, so the explainer shouldn’t go on while it’s still unclear."}]},
   {id:"a1u9-q54", lesson:"a1u9-l9", level:3, q:"In a large group, how can a speaker see whether everyone understood, not just one confident person?", options:[
     {t:"Ask one person and assume the others agree", why:"One person’s answer doesn’t show what the others understood."},
     {t:"Ask everyone to answer at once, with fingers or in the chat", ok:true, why:"Everyone answers, so the speaker can see what the whole group understood."},
     {t:"Ask “Is everyone OK with that?” and look around the room for nods", why:"People also nod when they haven’t understood."},
     {t:"Watch the faces in the room and slow down if people look confused", why:"You can see some things in people’s faces, but a check question is more reliable."}]},
   /* ---- Lesson 10 ---- */
   {id:"a1u9-q55", lesson:"a1u9-l10", level:1, q:"What is a loaded question?", options:[
     {t:"A question with a hidden claim inside it", ok:true, why:"“Why are you wasting money on…?”, for example, already claims that you’re wasting money."},
     {t:"A very long question", why:"A loaded question can be very short."},
     {t:"A question with several parts", why:"A question with several parts is called a multi-part question."},
     {t:"A question asked at the very end of a talk", why:"A loaded question can come at any time."}]},
   {id:"a1u9-q56", lesson:"a1u9-l10", level:2, q:"What is the best way to end question time?", options:[
     {t:"With the answer to the last question", why:"The last question may be negative or about something else."},
     {t:"With a short closing summary of the main point", ok:true, why:"With a summary, everyone goes home with the main point in their heads."},
     {t:"With “OK, that’s it.”", why:"This is a weak ending, because people don’t hear the main point again."},
     {t:"With an apology for running out of time", why:"You don’t need to apologize, and it isn’t a strong last sentence."}]},
   {id:"a1u9-q57", lesson:"a1u9-l10", level:2, q:"Someone asks a detailed question that only they need. What is a good response?", options:[
     {t:"Answer it fully, for ten minutes", why:"The rest of the group has to wait for ten minutes."},
     {t:"“Good question. It needs more time; can we talk right after?”", ok:true, why:"The person still gets help, and the others can go on. This is the “parking lot.”"},
     {t:"Ignore it and wait for a more useful question from someone else", why:"The person asked a real question, so it’s unkind to ignore them."},
     {t:"“That’s not relevant to anyone else here, so let’s move on.”", why:"It sounds as if the question wasn’t worth asking."}]},
   {id:"a1u9-q58", lesson:"a1u9-l10", level:2, q:"Which type of question is “Does this apply to people who work from home?”", options:[
     {t:"What if…?", why:"That’s close, but the person asks if the change is for their own group."},
     {t:"What about me?", ok:true, why:"The person wants to know if the change is also for them."},
     {t:"Why?", why:"The person doesn’t ask for a reason."},
     {t:"How much, how long?", why:"The person doesn’t ask for a number."}]},
   {id:"a1u9-q59", lesson:"a1u9-l10", level:2, q:"Nobody asks a question. What can the speaker do?", options:[
     {t:"Thank everyone and end, since silence shows the talk was clear", why:"People can be silent and still not understand everything."},
     {t:"Wait, then seed one: “People often ask…”", ok:true, why:"If you wait and then offer a question yourself, people see that questions are welcome."},
     {t:"Pick someone and ask them to think of a question", why:"That person may not have a question, and it can be embarrassing."},
     {t:"Repeat the whole talk again, more slowly, in case people missed something", why:"Nobody asked for that, and everyone would get tired."}]},
   {id:"a1u9-q60", lesson:"a1u9-l10", level:3, q:"Which is the best reply to “Why does the library let kids make so much noise?”", options:[
     {t:"“Kids aren’t that noisy. I think you’re exaggerating a bit, and most people here don’t mind.”", why:"This starts an argument with the person who asked."},
     {t:"“So the question is how the library handles noise. There’s a quiet room upstairs.”", ok:true, why:"The person hears their question in neutral words and then gets facts."},
     {t:"“Why do kids make so much noise? Well, they’re kids.”", why:"This repeats “so much noise,” so it sounds as if you agree."},
     {t:"“That’s really a question for the library board, not for me, so I’ll leave it there.”", why:"Part of the question is fair, and the person doesn’t get an answer to it."}]},
   /* ---- Lesson 11 ---- */
   {id:"a1u9-q61", lesson:"a1u9-l11", level:1, q:"About how many words is a 4-minute talk at a normal speaking pace?", options:[
     {t:"About 150", why:"You’d need only about one minute for 150 words."},
     {t:"About 500 to 600", ok:true, why:"At roughly 130 to 150 words a minute, four minutes gives about 500 to 600 words."},
     {t:"About 2,000", why:"You can’t say nearly that many words in four minutes."},
     {t:"About 50", why:"You’d finish 50 words long before four minutes are over."}]},
   {id:"a1u9-q62", lesson:"a1u9-l11", level:2, q:"Which item does NOT belong on a planning card for a short informative talk?", options:[
     {t:"The point in one sentence", why:"You need the point on your card, because you’ll say it first."},
     {t:"A check question", why:"You need a check question on your card, so that you don’t forget to ask it."},
     {t:"The full text of every sentence you will say", ok:true, why:"On a card, you only write key words. With every sentence on it, it would be a script."},
     {t:"Five likely questions", why:"If you write down likely questions, you can prepare for them."}]},
   {id:"a1u9-q63", lesson:"a1u9-l11", level:2, q:"After recording, Jae-won finds his talk took six minutes instead of four. What should he cut first?", options:[
     {t:"The examples", why:"Listeners need the examples to understand the points, so it’s better to cut something else."},
     {t:"One main point", ok:true, why:"If Jae-won explains two points well, listeners get more from it than from three in a hurry."},
     {t:"The check question", why:"The check question is short and useful, so it should stay."},
     {t:"The closing", why:"At the closing, listeners hear the main point again, so it should stay."}]},
   {id:"a1u9-q64", lesson:"a1u9-l11", level:2, q:"A speaker explains a tool library by comparing it with a book library. Which line names the limit of this analogy?", options:[
     {t:"“A library for tools.”", why:"This is the analogy itself, not its limit."},
     {t:"“With a power tool, a staff member gives you a safety check.”", ok:true, why:"You don’t get a safety check when you borrow a book, so here the two are different."},
     {t:"“About six hundred members.”", why:"This number tells you how big the library is. It has nothing to do with the analogy’s limit."},
     {t:"“Bring it back clean within a week, or you will have to pay a late fee.”", why:"This is a step for people who borrow something. It has nothing to do with the analogy’s limit."}]},
   {id:"a1u9-q65", lesson:"a1u9-l11", level:2, q:"Why does the final recording in this unit use the same task as the starting one?", options:[
     {t:"So you can compare the two takes and hear what changed", ok:true, why:"You can compare the two takes fairly, because the task is the same."},
     {t:"Because there was no time to write a new task", why:"The task is the same on purpose."},
     {t:"So that the second take is easier to memorize word for word", why:"You should learn to explain something, not to memorize it."},
     {t:"Because the first take was wrong", why:"The first take wasn’t a mistake. It shows where you started."}]},
   {id:"a1u9-q66", lesson:"a1u9-l11", level:3, q:"After the talk, someone asks a question you can’t answer from your card. What fits this unit best?", options:[
     {t:"Give your best guess in a confident voice", why:"If your guess is wrong, people won’t trust you as much."},
     {t:"Say you don’t know, say what you do know, and offer to find out", ok:true, why:"You’re honest, you still help a little, and the person will get an answer later."},
     {t:"Say the question is off topic", why:"Maybe the question isn’t off topic at all, and the person feels that you don’t want to answer."},
     {t:"Ask someone else in the audience to answer it for you, whether they know or not", why:"You can ask someone else, but only if you know that they have the answer."}]}
  ],
});
