/* Writing Craft (w1) · Unit 1 · How writing works */
ICA.addUnit({
  id:"w1u1", track:"w1", n:1, title:"How writing works", icon:"✍️",
  blurb:"Every piece of writing has a reader, a purpose and a context. In this unit you learn to write for someone who is not in the room, see how writing differs from talk, use the stages of the writing process, and find ways to start and keep going. You begin and end with the same short piece about a place you know, so you can see what changed.",
  goals:[
    "Name the reader, purpose and context of a piece of writing, and write a one-sentence purpose",
    "Explain what a reader loses when the writer is not there, and write messages that stand alone",
    "Use the stages of the writing process (plan, draft, revise, edit, share) and move between them",
    "Tell revising (the whole text) from editing and proofreading (sentences, words and errors)",
    "Use freewriting, lists and questions to start, and simple fixes to get unstuck",
    "Plan a small, regular writing routine"
  ],
  read:[
    {book:"wfs", where:"Chapter 6, Section 6.1 “Purpose, Audience, Tone, and Content”", note:"A clear, short chapter on reader and purpose, with examples from college and work."},
    {book:"wordcrw", where:"Part 2, “Prewriting—Generating Ideas” and “Dealing with Obstacles and Developing Good Habits”", note:"Friendly chapters on freewriting, lists and questions, and on getting past the blank page."}
  ],
  sources:[
    {t:"Federal Plain Language Guidelines (2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/wp-content/uploads/2025/12/FederalPLGuidelines.pdf"},
    {t:"Digital.gov: Principles of plain language", url:"https://digital.gov/guides/plain-language/principles"},
    {t:"The Word on College Reading and Writing: Prewriting—Generating Ideas", url:"https://openoregon.pressbooks.pub/wrd/?p=154"}
  ],
  checkpoint:[ "w1u1-q02","w1u1-q10","w1u1-q19","w1u1-q27","w1u1-q35" ],
  lessons:[
  {
    id:"w1u1-l1", title:"Reader, purpose and context", minutes:75,
    goals:["Write a short starting piece to compare with later","Name the reader, purpose and context of a text","Write one sentence that says what a text is for","Change a text so it fits its reader and purpose"],
    hook:{q:"Fatima writes, “The meeting is moved to Thursday.” Which reader will find this message clearest?", options:["A coworker who was in the room when the change was made","A new coworker who started today and hasn’t met the team yet","Her manager, who is on vacation this week"], answer:0,
      reveal:"**The coworker who was in the room.** That reader already knows which meeting, what time and why. The new coworker doesn’t know which meeting. The manager may want the reason. The same sentence is clear for one reader and unclear for another. Clear writing starts with the reader, not with the sentence."},
    learn:[
      {h:"Writing for someone who isn’t there", body:[
        {lead:"When you talk, you can see the person in front of you. When you write, you have to imagine them."},
        "Every piece of writing has a **[[writing-situation|writing situation]]**: three things that shape it before you choose a single word.",
        {list:["**Reader:** who will read it, what they already know, and what they need.","**Purpose:** what you want the text to do: inform, ask, persuade, record, connect or entertain.","**Context:** where, when and how it will be read: on a phone on a bus, on a notice board, at a desk."]},
        {fig:'<svg viewBox="0 0 340 230"><path class="d-soft" d="M118 40 L66 176 M222 40 L274 176 M128 200 H212" stroke-width="2" stroke-dasharray="5 5" fill="none"/><path class="d-ink" d="M170 56 V92 M96 176 L140 142 M244 176 L200 142" stroke-width="2" fill="none"/><rect class="d-sage" x="110" y="8" width="120" height="48" rx="8" stroke-width="2"/><text x="170" y="28" text-anchor="middle" font-weight="bold">Reader</text><text class="s" x="170" y="46" text-anchor="middle">who reads it</text><rect class="d-lup" x="100" y="92" width="140" height="50" rx="10" stroke-width="2"/><text x="170" y="122" text-anchor="middle" font-weight="bold">Your text</text><rect class="d-gold" x="6" y="176" width="122" height="48" rx="8" stroke-width="2"/><text x="67" y="196" text-anchor="middle" font-weight="bold">Purpose</text><text class="s" x="67" y="214" text-anchor="middle">what it should do</text><rect class="d-rose" x="212" y="176" width="122" height="48" rx="8" stroke-width="2"/><text x="273" y="196" text-anchor="middle" font-weight="bold">Context</text><text class="s" x="273" y="214" text-anchor="middle">where and how</text></svg>', alt:"A triangle. At the top is Reader (who reads it); at the bottom left, Purpose (what it should do); at the bottom right, Context (where and how). All three point to Your text in the middle.", cap:"The writing situation: reader, purpose and context shape every text."},
        "Plain-language guides put the reader first. The US *Federal Plain Language Guidelines* (2011) begin with the section “Think about your audience.” Digital.gov’s plain language guide (2025) calls writing for your audience the first rule of plain language.",
        "The rest of the Writing Craft track builds on this unit. You will learn who you write for and how writing differs from talk. Then you will learn the stages of the writing process, and how to start and keep going."
      ]},
      {h:"Your starting piece", body:[
        "Before you learn anything new, write one short piece. In lesson 5 you will write it again, and the Writing Lab will show the two versions side by side. Don’t prepare. Write the way you write today.",
        {lab:"write", tool:"draft", task:"w1u1-l1-s0", textLabel:"Your brief", words:[150,250], t:"Starting task: a place you know", prompt:"Write about 200 words about a place you know well, for a reader who has never been there. Take about 15 minutes. Don’t polish or check. The lab saves automatically as you type. When you finish, tap ☆ Save a version, so lesson 5 can compare with it.", text:"**Starting task: a place you know.**\n\nChoose a place you know well: a market, a park, a street, a café, a library, a bus station, a beach, a room in your home or a place from your childhood.\n\nWrite about **200 words** for a reader who has never been there. Help them see the place and understand what it is like.\n\n**Privacy:** don’t give an exact address or the full names of real people. A general description is enough.\n\nThere is no wrong answer. In lesson 5 you will write about the same place again and compare.", rubric:["I wrote between 150 and 250 words","I wrote about one real place I know well","A reader who has never been there could picture something about it","I gave no address and no full names of real people","I tapped ☆ Save a version when I finished"]},
        "In the lab, type or paste in the big box. Your writing stays on your device, and the lab saves automatically. When you finish, tap ☆ Save a version, then check only the rubric points that are true. Remember which place you chose: you will use it again in lessons 2, 4 and 5."
      ]},
      {h:"Who is your reader?", body:[
        "Start with three questions about your **[[primary-reader|main reader]]**:",
        {ol:["**What do they already know?** About the topic, about you, and about the words you use.","**What do they need?** An answer, a date, a decision, a reason or a feeling.","**How will they read?** Quickly or slowly, in a hurry or with care, in their first language or not."]},
        "Many texts also have a **[[secondary-reader|second reader]]**: someone who reads it later. An email to a coworker may be forwarded to a manager. A note to a landlord may later be read by a lawyer. The *Federal Plain Language Guidelines* advise writers to address separate audiences separately when their needs differ (Section I.b).",
        "The hardest reader to imagine is the one who knows less than you. Once you know something, it is hard to remember not knowing it. Psychologists call this the **[[curse-of-knowledge|curse of knowledge]]**.",
        {ex:"Hi, the thing is fixed, you can use it again from tomorrow. Same as before.", label:"Before: written for the writer"},
        {ex:"Hi everyone, the washing machine in the basement laundry room is fixed. You can use it again from tomorrow, Wednesday, at 8 a.m. The hours are the same as before: 8 a.m. to 9 p.m.", label:"After: written for the reader"},
        "The first version works for someone who knows which “thing” broke and what the hours were. The second works for everyone in the building, including someone who moved in yesterday."
      ]},
      {h:"One piece of news, three readers", body:[
        {h:"Your turn 1"},
        "Write the same news for three different readers. Use paper, a notes app or the Writing Lab.",
        {ex:"The community garden’s spring planting day moves from Saturday, April 11 to Sunday, April 12, because rain is forecast. It still starts at 10 a.m. at the garden gate on Elm Street.", label:"The news"},
        {ol:["Write one or two sentences for **a friend** who helps at the garden every week (a chat message).","Write one or two sentences for **a new member** who has never been to a planting day (an email).","Write one or two sentences for **a local radio station** to read out in its community notices."]},
        "Change only what each reader needs. Models are at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"Friend: “Planting day moved to Sunday because of the rain. Same time, 10 at the gate. See you there!”\n\nNew member: “Hello Joon-ho, our spring planting day has moved to Sunday, April 12, because rain is forecast for Saturday. It starts at 10 a.m. at the garden gate on Elm Street. We hope to see you there!”\n\nRadio: “The Elm Street Community Garden’s spring planting day is now on Sunday, April 12, at 10 a.m. Everyone is welcome. Meet at the garden gate on Elm Street.”", label:"Model answers to Your turn 1"},
        "The friend already knows the place and the time, so a short message is enough. The new member needs the full date, the time, the place and the reason. The model adds no facts that aren’t in the news: a friendly closing line is enough. Radio listeners can’t reread, so the most important facts come first, and the old date isn’t mentioned at all: it would only confuse someone who hears it once.",
        "Your sentences will be different. Check one thing: did each version give that reader what they need, and nothing they don’t?"
      ]},
      {h:"What is the text for?", body:[
        "The **[[writing-purpose|purpose]]** is what you want the text to do. Most texts have one main purpose:",
        {table:[["Purpose","Example"],["Inform","A notice about the water being off"],["Ask","An email asking for a refund"],["Persuade","A review of a café"],["Record","Meeting notes"],["Connect","A thank-you card"],["Entertain","A funny story in a group chat"]]},
        "Try finishing this sentence before you write: **“After reading this, my reader will…”** For example: “After reading this, residents will store water before 9 a.m. on the 14th.” If you can’t finish the sentence, you aren’t ready to write the final text yet. You are still thinking, which is normal. Lesson 4 shows ways to think on paper.",
        "A purpose sentence also tells you what to put first. If you want residents to store water, the date and time come before the history of the pipes.",
        {tip:"You may have met purpose for speaking in {{purpose-and-audience}}. Writing adds one problem: your reader can’t stop you to ask what you mean. Lesson 2 is about that."}
      ]},
      {h:"Shapes readers expect", body:[
        "Readers also expect certain shapes. A **[[text-genre|genre]]** is a kind of text with a familiar purpose and form: a recipe, a notice, a job ad, a review, a text message, an invitation.",
        {list:["A recipe lists the ingredients before the steps.","A notice puts what, when and where near the top.","An invitation says who is invited, to what, when, where, and how to reply."]},
        "Following the expected shape helps readers find things fast, because they know where to look. You can break the shape, but do it on purpose: a funny recipe still lists the ingredients.",
        {key:"Before you write, ask: Who will read this? What should it do? Where and how will they read it?"}
      ]},
      {h:"A notice for its readers", body:[
        {h:"Your turn 2"},
        "Open the Writing Lab. The starting text is a building notice that hides the one thing residents need to know.",
        {lab:"write", tool:"draft", task:"w1u1-l1-s2", start:"notice-unclear", textLabel:"Your brief", words:[40,120], t:"Your turn 2: a notice for its readers", prompt:"Rewrite the building notice so residents can see in a few seconds what will happen, when, and what they should do. Type your purpose sentence on the first line (“After reading this, residents will…”). Then replace the old notice with your version below it. When you finish, delete the purpose sentence.", text:"**A notice for its readers.**\n\n**The readers:** everyone who lives in a building with 40 apartments. Some read English as a second language. Most will see the notice on the board by the elevator, or as a photo in the building’s group chat.\n\n**The facts:** the main water pipe is being replaced. The water will be off on the 14th from 9 a.m., for about six hours. It may take longer. Residents should store water before 9 a.m. Questions go to the building office.\n\n**Keep** every fact. **Change** the order, the title and the sentences.", rubric:["My title says what will happen","The date, the start time and the length are in the first two lines","The notice says clearly what residents should do","Every fact from the brief is still there","A resident could read it in under 30 seconds"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"WATER OFF ON THE 14TH, FROM 9 A.M.\n\nWe are replacing the main water pipe. There will be no water in any apartment from 9 a.m. on the 14th, for about six hours. It may take longer.\n\nPlease store water before 9 a.m. for drinking, cooking and flushing.\n\nQuestions? Ask the building office.", label:"Model answer to Your turn 2"},
        "The model starts with what residents need: what, when and how long. The action (store water) has its own line. The reason (the pipe) is one short sentence, because some residents will want to know it. The original spent its whole first paragraph on the background, so a hurried reader learned nothing from it.",
        "Your version may have a different title or order. Compare it with the rubric: could a resident who reads only the first two lines still be ready on the 14th?"
      ]},
      {h:"Context: where and how it is read", body:[
        "**[[writing-context|Context]]** is everything around the reading: the place, the time, the device, the reader’s mood and the channel (email, chat, paper, a sign).",
        {list:["A message read on a phone while walking needs the point in the first line.","A sign read from across the street needs very few words.","A complaint read by someone who is already upset needs calm, exact facts.","A report read in a meeting next month needs dates and names, because nobody will remember the details."]},
        "Context also includes the relationship. You write differently to a close friend, a teacher and a company you have never contacted. That choice of formal or casual language is **[[speech-register|register]]**. Unit 3 covers tone and register in writing.",
        {ex:"Before (a long post in a neighborhood chat): “Hello all, I hope everyone is well. I wanted to let you know about something I noticed this morning when I was walking my dog near the corner of Lime Street, which is that the traffic light there seems to be broken.”\n\nAfter: “Heads up: the traffic light at Lime Street and 2nd Avenue is out this morning. Drive carefully. I’ve reported it to the city.”", label:"Before and after: same facts, new context"},
        "In a busy chat, people read the first line and scroll on. The second version gives them the place and the danger first."
      ]},
      {h:"Your own writing situation", body:[
        {h:"Your turn 3"},
        "Think of one thing you need to write this week: a message, an email, a form, a post or a note. Don’t write it yet. On paper or in a notes app, fill out this card:",
        {ex:"Reader:\nWhat they already know:\nWhat they need:\nPurpose sentence: After reading this, my reader will…\nGenre:\nContext (where, when, on what device):", label:"Situation card", mono:true},
        "Leave out private details such as full names, addresses and account numbers. A model card is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Reader: the office that manages my building (I have emailed them once).\nWhat they already know: my apartment number; nothing about the problem.\nWhat they need: what is wrong, since when, and when someone can come in.\nPurpose sentence: After reading this, the office will send someone to fix the bathroom fan this week.\nGenre: a short request email.\nContext: read at a desk by someone who handles many requests a day.", label:"A model situation card"},
        "Look at the purpose sentence: it names one action. A card like this is quick to write and can save a second email.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Writing with words only you understand","Imagine a reader who knows less than you"],["“My reader is everyone”","Name the main reader, then check that a second reader can follow"],["Starting with the background","Start with what the reader needs, then explain"],["No clear purpose","Finish “After reading this, my reader will…” first"],["Ignoring the genre","Use the shape readers expect, or break it on purpose"]]}
      ]},
      {h:"Key words", body:[
        {terms:["writing-situation","primary-reader","secondary-reader","writing-purpose","writing-context","text-genre"]}
      ]}
    ],
    try:[
      {id:"w1u1-l1-x1", after:0, type:"mcq", q:"Which three things make up the **writing situation**?", options:[
        {t:"Grammar, spelling and punctuation", why:"Grammar, spelling and punctuation matter, but they’re about the sentences, not the situation around the text."},
        {t:"Opening, middle and ending", why:"The opening, middle and ending are parts of a text’s structure."},
        {t:"Reader, purpose and context", ok:true, why:"Before you write a word, think about who will read the text, what it should do, and where and how people will read it. The answers shape everything you write."},
        {t:"Topic, length and deadline", why:"The topic, length and deadline come from the task. The writing situation is about the reader, the purpose and the context."}]},
      {id:"w1u1-l1-x2", after:2, type:"mcq", q:"Rahul writes to two new team members: “Put the Q3 stuff in the usual folder.” What is the most likely problem?", options:[
        {t:"The tone is too formal for coworkers", why:"Rahul’s message sounds casual, not formal."},
        {t:"He should have written it as a numbered list with one step on each line", why:"A list wouldn’t help, because the important information would still be missing."},
        {t:"He assumes the readers know which folder and what “Q3 stuff” means", ok:true, why:"New team members can’t know which folder is “the usual folder.” Rahul forgot that they don’t know what he knows. This is called the curse of knowledge."},
        {t:"The sentence is too long", why:"The sentence is only eight words long."}]},
      {id:"w1u1-l1-x3", after:2, type:"sort", q:"Is each person the **main reader** or a **second reader** of the text?", buckets:["Main reader","Second reader"], items:[
        {t:"The coworker you email a question to", b:0, why:"You wrote the email for this person."},
        {t:"The manager your coworker forwards the email to", b:1, why:"The manager reads the email later, when your coworker forwards it."},
        {t:"The building office that gets your repair request", b:0, why:"You wrote the request for the building office."},
        {t:"A lawyer who reads the repair request a year later", b:1, why:"The lawyer reads it later, for a different reason."},
        {t:"The friend you text a recipe to", b:0, why:"You sent it to this friend."},
        {t:"The friend’s roommate, who cooks from a screenshot of it", b:1, why:"The roommate only gets the recipe through your friend."}]},
      {id:"w1u1-l1-x4", after:5, type:"match", q:"Match each text to its main purpose.", pairs:[
        ["A notice that the water will be off","Inform","The residents need to know when they won’t have water."],
        ["An email asking a store for a refund","Ask","The writer wants the store to do something."],
        ["A review of a new café","Persuade","The writer wants readers to believe something about the café or to choose it."],
        ["Notes from a club meeting","Record","Members can check later what was decided."],
        ["A thank-you card to a neighbor","Connect","A thank-you card is good for your relationship with the neighbor."]]},
      {id:"w1u1-l1-x5", after:5, type:"mcq", q:"Priya was charged twice by her gym. Which is the most useful purpose sentence for her email?", options:[
        {t:"After reading this, the gym will know I am unhappy", why:"Priya’s feelings aren’t the goal of the email. What should the gym do?"},
        {t:"After reading this, the gym will understand the whole history of my membership and all my payments", why:"The gym only needs to know what went wrong and how to fix it."},
        {t:"After reading this, the gym will refund the second $45 payment", ok:true, why:"The sentence names one clear action, so Priya knows what to put first."},
        {t:"After reading this, the gym will know I have been a member for six years", why:"Her six years as a member may help a little, but they aren’t what she wants the gym to act on."}]},
      {id:"w1u1-l1-x6", after:8, type:"order", q:"Put the lines of an elevator notice in a reader-first order, from top to bottom.", items:[
        {t:"ELEVATOR CLOSED ON MAY 3, 8 A.M. TO NOON", why:"The title comes first, because it tells residents what is happening and when."},
        {t:"Technicians are repairing the doors. Nobody can use the elevator during these hours.", why:"The details come next: why the elevator is closed and who is affected."},
        {t:"Please use the stairs, or plan heavy deliveries for another day.", why:"Once residents know about the problem, they need to know what to do."},
        {t:"Questions? Ask the building office.", why:"Contact details come last, because only a few people need them."}]},
      {id:"w1u1-l1-x7", after:9, type:"mcq", q:"Ingrid is writing a sign for a bakery window. People read it while they walk past. Which version fits the context best?", options:[
        {t:"We are pleased to let our valued customers know that all of our bread is baked fresh here every morning from 7 a.m.", why:"People are walking past, and this sign is too long to read on the way."},
        {t:"Fresh bread every day from 7 a.m.", ok:true, why:"People can read this sign as they walk past, and it has the one fact they need."},
        {t:"Bread", why:"This sign is too short. People already expect a bakery to have bread."},
        {t:"Ask inside about our bread, cakes, coffee, opening hours and catering for events", why:"This sign has too many items for a quick look."}]},
      {id:"w1u1-l1-x8", after:11, type:"spot", q:"Mateus sends this message to Nadia, who has never visited his repair shop. Tap the parts that assume she already knows something.", ask:"assumes the reader already knows", parts:[
        "Hi Nadia, ",
        {t:"the thing from last time", flag:true, why:"Nadia can’t know which thing Mateus means, or what “last time” refers to."},
        " is ready. ",
        {t:"You can pick it up", flag:false, why:"This part is clear, because it says what Nadia can do."},
        " ",
        {t:"at the usual place", flag:true, why:"Nadia has never been to the shop, so she doesn’t know a “usual place.”"},
        " ",
        {t:"on Friday after 5 p.m.", flag:false, why:"The day and the time are clear and exact."},
        ". ",
        {t:"Bring the form.", flag:true, why:"Nadia may not know which form Mateus means. He should name it."},
        " ",
        {t:"Thanks, Mateus", flag:false, why:"Mateus ends the message in a normal way."}]}
    ],
    apply:{intro:"Use this lesson in your own writing this week. You can do it at any time and come back to the lesson later.", tasks:[
      {t:"Write the message from your situation card", how:["Use the card from Your turn 3.","Put what your reader needs most in the first two lines.","Before you send it, read it once as the reader: what would they ask you?"]},
      {t:"Fix one notice or message around you", how:["Find a sign, notice or group message that is hard to understand (at home, at work, in your area).","Write its purpose sentence: “After reading this, readers will…”","Rewrite it on paper so the most important thing comes first. You don’t need to post it."]},
      {t:"Reflect", how:["Who was your reader, and what did they already know?","What did you move to the top, and why?","Don’t paste private or work-confidential text into online tools while you practice."]}
    ], proof:"A starting piece about a place you know, saved in the Writing Lab; three versions of one piece of news; a rewritten notice; and a situation card for a real text."},
    read:[{book:"wfs", where:"Chapter 6, Section 6.1 “Purpose, Audience, Tone, and Content”", note:"Read the parts on purpose and audience."},{book:"wordcrw", where:"Part 2, “Determining Your Audience and Purpose”"}],
    sources:[{t:"Digital.gov: Write for your reader", url:"https://digital.gov/guides/plain-language/principles/write-for-reader"},{t:"Federal Plain Language Guidelines, Section I “Think about your audience”", url:"https://centerforplainlanguage.org/wp-content/uploads/2025/12/FederalPLGuidelines.pdf"}]
  },
  {
    id:"w1u1-l2", title:"Writing is not talk on paper", minutes:60,
    goals:["Explain what a reader loses when the writer is not there, and what the reader gains","Turn spoken-style messages into texts that stand alone","Show tone in writing without a voice","Use a read-aloud check to find gaps in your own text"],
    hook:{q:"Mei texts her friend one word: “Fine.” What can her friend be sure of?", options:["That Mei is happy with the plan","That Mei is annoyed","Only that Mei agrees, or seems to"], answer:2,
      reveal:"**Only that Mei agrees, or seems to.** Said aloud, “fine” can sound warm, tired or angry, and the voice tells you which. In writing, the voice is gone, so the reader guesses. This lesson is about what writing loses when the speaker disappears, what it gains, and how to make up the difference."},
    learn:[
      {h:"What the reader is missing", body:[
        {lead:"A listener has you in front of them. A reader has only the words."},
        "When you talk, the other person sees your face and hears your voice. If they don’t understand, they ask “Which one?” and you explain again. You see their confusion and repair it before it grows.",
        "When you write, all of that is gone. The reader can’t ask, and you can’t see their face. Your words also stay: they can be forwarded, kept and read weeks later by someone you never imagined.",
        {fig:'<svg viewBox="0 0 340 214"><rect class="d-sage" x="6" y="8" width="160" height="198" rx="10" stroke-width="2"/><rect class="d-gold" x="174" y="8" width="160" height="198" rx="10" stroke-width="2"/><text x="86" y="34" text-anchor="middle" font-weight="bold">Talking</text><text x="254" y="34" text-anchor="middle" font-weight="bold">Writing</text><text class="s" x="18" y="66">They see your face</text><text class="s" x="18" y="94">They hear your voice</text><text class="s" x="18" y="122">They can ask “Which?”</text><text class="s" x="18" y="150">You see confusion</text><text class="s" x="18" y="178">Words disappear</text><text class="s" x="186" y="66">Only the words</text><text class="s" x="186" y="94">No voice, no face</text><text class="s" x="186" y="122">No questions</text><text class="s" x="186" y="150">Reread, skim, keep</text><text class="s" x="186" y="178">Read later, anywhere</text></svg>', alt:"Two panels. Talking: they see your face, they hear your voice, they can ask which one, you see confusion, words disappear. Writing: only the words, no voice and no face, no questions, the reader can reread, skim and keep the text, and read it later anywhere.", cap:"What changes when talk becomes writing."},
        "Writing gains something too. A reader can go back, check a number and read at their own speed. A writer can plan, delete and try again. Lesson 3 is about using that time well."
      ]},
      {h:"Texts that stand alone", body:[
        "Because the reader can’t ask, a good text is a **[[stand-alone-text|stand-alone text]]**: it makes sense without the writer there to explain. A useful test is the **cold reader**. Imagine someone opening your message next week with no other information. Do they know who, what, when, where, and what to do?",
        {ex:"Hey, so, um, about tomorrow, yeah, it’s the same as last time but a bit later, because of the, you know, the thing with the room, so just come then, and bring the stuff if you still have it. OK, bye!", label:"Before: a voice message typed out word for word"},
        {ex:"Hi Sione, tomorrow’s choir practice starts at 7:30 p.m. instead of 7, because the hall is busy until then. Same place: the community hall on Bay Road. If you still have last week’s song sheets, please bring them. Thanks! Amara", label:"After: written for a reader"},
        "In the room, the voice message works: the friend knows which practice and which “stuff.” Written down, it answers none of a cold reader’s questions. The written version adds the facts that the shared situation used to give, and drops the sounds that only make sense out loud (“so, um, yeah”)."
      ]},
      {h:"From voice message to text", body:[
        {h:"Your turn 1"},
        "In the Writing Lab, turn a voice message into a written message that a cold reader can understand.",
        {lab:"write", tool:"draft", task:"w1u1-l2-s1", textLabel:"Your brief", words:[30,100], t:"Your turn 1: from voice message to text", prompt:"Read the voice message in the brief. Write it as a short written message that makes sense to someone who reads it next week with no other information. Keep it friendly. Use only facts from the brief.", text:"**From voice message to text.**\n\nYou are Kenji. You recorded this voice message for your coworker Lucía, then decided to send a written message instead:\n\n“Hi, it’s me. So, the thing on Saturday, it’s still on, but not at the place, we’re doing it at mine instead, because theirs is closed for painting. Same time, more or less, maybe a bit earlier if you can, to help. And don’t bring food, we’ve got loads, just maybe drinks. OK, see you!”\n\n**What you know:** the event is a farewell lunch for Ana, a coworker who is moving away. It is on Saturday, May 9. It was planned at Olive Tree Café at 1 p.m., but the café is closed for painting. It is now at your apartment, still at 1 p.m. Lucía can come at 12:30 to help if she is free. Guests should bring drinks, not food. You will send your address separately.", rubric:["The message says which event, which day and what time","It says where the event is now, and why it moved","It says what Lucía should and shouldn’t bring","It has no spoken fillers such as “so” or “um”","A reader with no other information could act on it"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"Hi Lucía, Ana’s farewell lunch is still on this Saturday, May 9, at 1 p.m. It has moved from Olive Tree Café to my apartment, because the café is closed for painting. I’ll send you my address. If you can come at 12:30 to help, that would be great. Please don’t bring food, as we have plenty, but drinks are welcome. Kenji", label:"Model answer to Your turn 1"},
        "The model names the event (“Ana’s farewell lunch”), not “the thing.” It gives the full date, the time and the new place, with the reason in one short clause. The request to come early is polite and optional, as in the voice message. The fillers are gone, but the friendly tone stays."
      ]},
      {h:"Tone without a voice", body:[
        "In speech, your voice carries the feeling. In writing, the reader supplies a tone, and a short or flat message often sounds colder than you meant. In a 2005 study, the psychologist Justin Kruger and his colleagues found that people who wrote emails expected readers to recognize their tone (for example, a joke or sarcasm) much more often than the readers did.",
        {table:[["Before","After"],["No.","Sorry, I can’t make Thursday. Could we try Friday?"],["Noted.","Thanks, got it. I’ll send the file by noon."],["Why did you change the date?","Could you tell me why the date changed? I want to update the calendar."]]},
        "The “after” versions are longer, but each extra word does a job: a reason, a next step, or a polite word such as “please” or “thanks.” You don’t need emoji or exclamation marks to sound warm, though in casual chat many people use them, and they can help.",
        {tip:"Before you send a short reply, read it in the coldest voice you can imagine. If it could sound rude, add a reason or a next step."}
      ]},
      {h:"Warmer, not longer", body:[
        {h:"Your turn 2"},
        "Rewrite each message in one or two sentences. Keep the meaning, but make it clear and friendly. Use paper or a notes app.",
        {ol:["To a coworker who said they had sent a file: “Didn’t get your file.”","To a book club group, about tonight’s meeting: “Meeting’s canceled. Again.” (The host is sick. The next meeting is on the 20th.)","To a friend who wrote, “Can you look after my cat on Sunday? I know it’s short notice!”: “Ok.”"]},
        "Models are at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"1. “Hi Hana, I don’t think your file came through. Could you send it again? Thanks!”\n\n2. “Sorry, everyone: tonight’s meeting is canceled because Rosa is sick. See you on the 20th.”\n\n3. “Yes, happy to! What time should I come by on Sunday?”", label:"Model answers to Your turn 2"},
        "In message 1, “I don’t think it came through” blames the technology, not the person. In message 2, the reason and the next date replace the annoyed “Again.” In message 3, “Ok” is replaced by a warm yes and a practical question, so the friend knows you are really helping."
      ]},
      {h:"Chat, email and everything between", body:[
        "Not all writing is far from talk. Chat messages are **[[written-conversation|written conversation]]**: typed, but quick and back-and-forth. Short lines, half sentences and emoji are normal there. The more your reader shares your situation, the more you can leave out. The less they share, the more the text must stand alone.",
        {fig:'<svg viewBox="0 0 340 120"><defs><marker id="w1u1a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><text class="s" x="10" y="20">shared situation</text><text class="s" x="330" y="20" text-anchor="end">stands alone</text><path class="d-ink" d="M14 44 H326" stroke-width="2" marker-end="url(#w1u1a2)"/><circle class="d-sage" cx="34" cy="44" r="7" stroke-width="2"/><circle class="d-sage" cx="102" cy="44" r="7" stroke-width="2"/><circle class="d-gold" cx="170" cy="44" r="7" stroke-width="2"/><circle class="d-rose" cx="238" cy="44" r="7" stroke-width="2"/><circle class="d-rose" cx="304" cy="44" r="7" stroke-width="2"/><text x="34" y="78" text-anchor="middle">Talk</text><text x="102" y="78" text-anchor="middle">Chat</text><text x="170" y="78" text-anchor="middle">Email</text><text x="238" y="78" text-anchor="middle">Notice</text><text x="304" y="78" text-anchor="middle">Report</text><text class="s" x="170" y="108" text-anchor="middle">The further right, the more the text must explain.</text></svg>', alt:"A line from “shared situation” on the left to “stands alone” on the right, with five points: talk, chat, email, notice and report.", cap:"From talk to a formal report: how much the text must explain by itself."},
        "Written English also tends to pack more meaning into each sentence than speech. The linguist Michael Halliday described this as higher **[[lexical-density|lexical density]]**: more content words (such as nouns, main verbs and adjectives) in each clause. “Rising fuel costs caused delivery price increases” is dense. “Fuel cost more, so deliveries got more expensive” says the same with more verbs. Dense text saves space, but too much packing is hard to follow. Units 2 and 3 show how to make heavy sentences easier to read.",
        "To go further, {{spoken-and-written-english}} compares spoken and written grammar, and {{writing-for-the-ear}} covers the opposite job: writing words that people will hear."
      ]},
      {h:"Listen to your own writing", body:[
        {h:"Your turn 3"},
        "When you read your own text silently, your brain fills the gaps with what you meant. Hearing it read in a flat voice helps you listen like a stranger. The computer voice reads every word smoothly and can’t tell you what is unclear, but when you hear only the words, you notice where a stranger would need to ask a question.",
        {lab:"write", tool:"aloud", task:"w1u1-l2-s3", textLabel:"Your brief", t:"Your turn 3: listen to your starting piece", prompt:"Tap Bring in a draft and choose Unit 1 · Lesson 1, “Starting task: a place you know.” Listen to it read aloud. Each time you hear a place where a stranger would need to ask a question, type [?] there. Then fix one or two of them.", text:"**Listen to your own writing.**\n\n1. Tap **Bring in a draft** and choose Unit 1 · Lesson 1, “Starting task: a place you know” (or paste another short text you wrote).\n2. Listen once at normal speed, without stopping.\n3. Listen again. Type [?] where a reader who has never been there would need to ask a question, or where a sentence sounds wrong to you.\n4. Fix one or two of the places you marked. Leave the others: they stay saved in this task, and lesson 5 asks you to look at them again.", rubric:["I listened to my whole text at least once","I marked at least two places with [?]","For each mark, I can say what a reader would ask","I fixed at least one place and listened again"]},
        "If your device has no read-aloud voice, read the text aloud yourself, slowly, as if to a stranger. A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"“In the evening we always met friends near the big tree [?], and it was so nice [?].”\n\nWhich tree? A reader who has never been there can’t see it.\nNice how? One exact detail would help: the cool shade, the smell of grilled corn.\n\nFixed: “In the evening we met friends under the old fig tree by the fountain, where the air smelled of grilled corn.”", label:"A model: two marks and one fix"},
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Writing a message exactly as you would say it","Add the who, what, when and where that your voice and face used to give"],["Replying with one word","Add a short reason or a next step"],["Writing “this,” “the thing” or “the usual” for a new reader","Name the thing"],["Making a casual chat as formal as a report","Match the channel: chats can be short and friendly"],["Packing a sentence with nouns","Use verbs, and split long sentences"]]}
      ]},
      {h:"Key words", body:[
        {terms:["stand-alone-text","written-conversation","lexical-density"]}
      ]}
    ],
    try:[
      {id:"w1u1-l2-x1", after:0, type:"sort", q:"Is each point an advantage of **talking** or of **writing**?", buckets:["Talking","Writing"], items:[
        {t:"The other person can ask “Which one?” right away", b:0, why:"A listener can ask right away, but a reader can’t."},
        {t:"The reader can go back and check a number", b:1, why:"Written words stay on the page, so the reader can reread them."},
        {t:"Your face shows that you are joking", b:0, why:"When you talk, people can see your face and hear your voice, so they notice that you’re joking."},
        {t:"You can delete a sentence and try again", b:1, why:"Writers can plan and change their words before anyone reads them."},
        {t:"The words can be kept and read a year later", b:1, why:"Writing lasts, but talk disappears unless someone records it."},
        {t:"You can see confusion and explain again", b:0, why:"A speaker sees the listener’s face and can explain again right away."}]},
      {id:"w1u1-l2-x2", after:1, type:"mcq", q:"What does the **cold reader** test ask?", options:[
        {t:"Is every sentence grammatically correct and spelled the right way?", why:"A text with correct grammar can still leave out who, what, when and where."},
        {t:"Could a stranger act on it without asking you anything?", ok:true, why:"A cold reader has only your words, so the text must make sense without you."},
        {t:"Would an expert on the topic find any mistakes in the facts?", why:"An expert would check the facts. The cold reader test asks whether the text stands alone."},
        {t:"Does the text sound friendly enough for the person reading it?", why:"Tone matters, but this test is about missing information."}]},
      {id:"w1u1-l2-x3", after:1, type:"spot", q:"Dmitri posts this in his club’s group chat. Tap the parts that a cold reader couldn’t understand.", ask:"a cold reader couldn’t understand", parts:[
        "Reminder: ",
        {t:"it’s on Thursday", flag:true, why:"A cold reader can’t tell what’s on Thursday, because the message never says what “it” is."},
        " ",
        {t:"at 6 p.m.", flag:false, why:"An exact time is clear."},
        " in ",
        {t:"the same room as before", flag:true, why:"A new member doesn’t know which room the club used before."},
        ". ",
        {t:"Please bring", flag:false, why:"“Please bring” is a clear request."},
        " ",
        {t:"those things we discussed", flag:true, why:"A cold reader wasn’t there for the discussion. Dmitri should name the things."},
        ". ",
        {t:"Thanks, Dmitri", flag:false, why:"Dmitri ends the message in a normal way."}]},
      {id:"w1u1-l2-x4", after:4, type:"mcq", q:"Tariq’s coworker writes, “Could you check my slides before Friday?” Which reply is clear and friendly without being too long?", options:[
        {t:"Ok.", why:"“Ok” is an answer, but it can sound cold, and it gives no next step."},
        {t:"Of course!!! I would absolutely love to help you with your slides, no problem at all, anything for you!!", why:"This reply is friendly but too much, and it still doesn’t say when."},
        {t:"Noted.", why:"“Noted” can sound cold. It says that you’ve seen the message, but not that you’ll help."},
        {t:"Yes, happy to. I’ll send comments by Thursday noon.", ok:true, why:"The reply starts with a warm yes and then gives a clear next step."}]},
      {id:"w1u1-l2-x5", after:4, type:"mcq", q:"Why can a one-word text such as “Fine.” sound cold?", options:[
        {t:"With no voice, the reader guesses the tone", ok:true, why:"Readers can’t hear a voice in a text, so they fill in the feeling themselves."},
        {t:"One-word sentences break a grammar rule", why:"One-word replies are normal in chat, so grammar isn’t the problem. Think about the tone."},
        {t:"A period at the end shows the writer is angry", why:"A period doesn’t show anger by itself. The reply is so short that the reader can’t tell the tone."},
        {t:"A text message must be at least two sentences long", why:"There’s no such rule, and short replies can be warm."}]},
      {id:"w1u1-l2-x6", after:7, type:"order", q:"Put these from **most like talk** to **most like a formal document**.", items:[
        {t:"A voice call with a friend", why:"On a call, you talk in real time. Your friend can hear your voice, you can both ask questions, and you share the situation."},
        {t:"A chat with a group of friends", why:"A group chat is a written conversation. The messages are quick and short, and they go back and forth."},
        {t:"An email to a company you have never contacted", why:"The company doesn’t know you, so the email must explain itself. It’s also more formal than a chat."},
        {t:"A printed yearly report", why:"Many people read the report long after it was written, so it must stand alone completely."}]},
      {id:"w1u1-l2-x7", after:7, type:"mcq", q:"Which sentence has the **highest lexical density** (the most content words packed into one clause)?", options:[
        {t:"It rained very hard, so a lot of the roads were closed.", why:"This sentence has two clauses with verbs and small words, so it’s less dense."},
        {t:"Heavy rainfall caused widespread road closures.", ok:true, why:"This sentence has six content words in one clause, mostly nouns and adjectives. Dense written style often looks like this."},
        {t:"When it rains hard, the roads near the river close.", why:"This sentence has two clauses, and many small words between the content words."},
        {t:"The roads were closed because there was a lot of rain.", why:"This sentence has two clauses and many small words, so it’s less dense."}]},
      {id:"w1u1-l2-x8", after:9, type:"match", q:"Match each mistake to a better choice.", pairs:[
        ["Replying “No.” to an invitation","Add a reason or another time","If you give a reason and a next step, your answer doesn’t sound cold."],
        ["Writing “the usual place” to a new member","Name the place","A new member doesn’t know which place is “usual.”"],
        ["Typing a voice message word for word","Add the facts and cut the fillers","In talk, you share the situation, so you can leave facts out. A reader needs them in the text."],
        ["Writing a group chat like a formal report","Make it short and friendly","A report style doesn’t fit a chat with people you know. Think about the channel and the relationship."]]}
    ],
    apply:{intro:"Try this with messages you really send this week. You can come back to the lesson later.", tasks:[
      {t:"The cold reader check", how:["Before you send three messages this week, read each one as a cold reader.","Ask: who, what, when, where, and what should I do?","Add what is missing. Note how many messages needed a change."]},
      {t:"The cold voice check", how:["Find one short reply you sent recently that could sound cold.","Write a better version with a reason or a next step. You don’t need to send it."]},
      {t:"Reflect", how:["Which is harder for you: leaving out facts, or sounding cold?","Which channel (chat, email, notes) do you find hardest to write in, and why?"]}
    ], proof:"A voice message rewritten as a text in the Writing Lab, three warmer replies, and your starting piece with at least two [?] marks."},
    read:[{book:"bcs", where:"Chapter 4, “Oral versus Written Communication”", note:"A short comparison of speaking and writing at work."}],
    sources:[{t:"Federal Plain Language Guidelines, Section II.b “Address one person, not a group”", url:"https://centerforplainlanguage.org/wp-content/uploads/2025/12/FederalPLGuidelines.pdf"},{t:"APA Monitor (2006): Kruger and Epley on email tone (JPSP, 2005)", url:"https://www.apa.org/monitor/feb06/egos"}]
  },
  {
    id:"w1u1-l3", title:"The writing process", minutes:65,
    goals:["Name the stages of the writing process and the question each one asks","Move back and forth between stages when you need to","Tell revising (the whole text) from editing and proofreading","Match the amount of process to the job"],
    hook:{q:"What do studies of experienced writers show about how they work?", options:["They usually write a good text in one go","They go back and forth, changing the plan as they write","They always make a detailed outline before writing a word"], answer:1,
      reveal:"**They go back and forth.** In a well-known 1981 article, Linda Flower and John Hayes described writing as a set of thinking processes (planning, putting ideas into words, and reviewing) that writers move between again and again. They are not fixed steps done once, in order. Some writers outline in detail and many don’t, but almost nobody gets it right in one go."},
    learn:[
      {h:"Five stages, used in a loop", body:[
        {lead:"Most writing goes through the same stages, whether it is a text message or a report."},
        {list:["**Plan:** know your reader and purpose, find ideas, choose an order.","**Draft:** put the ideas into sentences.","**Revise:** look again at the whole text. Does it do its job?","**Edit and proofread:** improve sentences and words, then fix errors.","**Share:** send, post or print it, or show it to a reader for feedback."]},
        {fig:'<svg viewBox="0 0 340 272"><defs><marker id="w1u1a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-sage" x="70" y="8" width="170" height="38" rx="8" stroke-width="2"/><text x="155" y="32" text-anchor="middle" font-weight="bold">Plan</text><rect class="d-sage" x="70" y="56" width="170" height="38" rx="8" stroke-width="2"/><text x="155" y="80" text-anchor="middle" font-weight="bold">Draft</text><rect class="d-gold" x="70" y="104" width="170" height="38" rx="8" stroke-width="2"/><text x="155" y="128" text-anchor="middle" font-weight="bold">Revise</text><rect class="d-gold" x="70" y="152" width="170" height="38" rx="8" stroke-width="2"/><text x="155" y="176" text-anchor="middle" font-weight="bold">Edit, proofread</text><rect class="d-rose" x="70" y="200" width="170" height="38" rx="8" stroke-width="2"/><text x="155" y="224" text-anchor="middle" font-weight="bold">Share</text><path class="d-ink" d="M155 46 V54 M155 94 V102 M155 142 V150 M155 190 V198" stroke-width="2" marker-end="url(#w1u1a3)" fill="none"/><path class="d-ink" d="M240 123 C300 123 300 27 242 27" stroke-width="2" stroke-dasharray="5 4" fill="none" marker-end="url(#w1u1a3)"/><path class="d-ink" d="M240 171 C282 171 282 75 242 75" stroke-width="2" stroke-dasharray="5 4" fill="none" marker-end="url(#w1u1a3)"/><path class="d-ink" d="M70 219 C18 219 18 123 68 123" stroke-width="2" stroke-dasharray="5 4" fill="none" marker-end="url(#w1u1a3)"/><text class="s" x="170" y="262" text-anchor="middle">Dashed arrows: going back is normal.</text></svg>', alt:"Five boxes from top to bottom: Plan, Draft, Revise, Edit and proofread, Share, joined by arrows. Dashed arrows go back from Revise to Plan, from Edit to Draft, and from Share (feedback) to Revise.", cap:"The writing process is a loop: writers go back to earlier stages when they need to."},
        "Textbooks often show these stages in a line, but real writers loop. While drafting, you notice a gap and go back to planning. While editing, you see that a paragraph is in the wrong place and go back to revising. Feedback after sharing can send you back too. This back-and-forth is called a **[[recursive-writing|recursive process]]**. Flower and Hayes’s 1981 article in the journal *College Composition and Communication* is the best-known description of it.",
        "The stages still help, because each one asks a different question. Mixing them up makes writing slow. If you fix commas while you are still finding ideas, you polish sentences that you may later delete."
      ]},
      {h:"Plan", body:[
        "**[[prewriting|Prewriting]]** means planning. It is everything you do before the first sentence: thinking about the writing situation (lesson 1), gathering ideas (lesson 4) and choosing an order.",
        "For a short message, planning takes ten seconds in your head. For a report, it can take an hour on paper. Either way, a few lines are often enough:",
        {ex:"Reader: Ms. Osei, my son’s teacher (we have met once).\nPurpose: she agrees to a short meeting next week.\nPoints: 1) the request, 2) the reason (he finds the new math homework very hard), 3) two times I can come.\nOrder: request first, then reason, then times, then thanks.", label:"A plan in four lines", mono:true},
        "Plans change. If you find a better order while drafting, use it. The plan is there to help you start, not to control you."
      ]},
      {h:"Plan an email", body:[
        {h:"Your turn 1"},
        "Write a four-line plan like the one above, on paper or in a notes app. Don’t write the email yet: that is Your turn 2.",
        {ex:"Your volleyball club has moved its training from Tuesday evenings to Wednesday evenings. This month you have evening classes on Wednesdays, until the 28th. You want to ask the coach, Ms. Haddad, if you can train with the Saturday morning group for the next four weeks, then come back to Wednesdays. You have played in the club for two years. The club has a tournament next month.", label:"The situation"},
        {ol:["**Reader:** who is she, and what does she already know?","**Purpose:** “After reading this, Ms. Haddad will…”","**Points:** the three or four things the email must say.","**Order:** what comes first?"]},
        "A model plan is at the start of the next part."
      ]},
      {h:"Check Your turn 1, then draft", body:[
        {ex:"Reader: Ms. Haddad, the coach. She knows me and the new schedule, but not about my classes.\nPurpose: she agrees that I can train with the Saturday group for four weeks.\nPoints: 1) the request, 2) the reason (evening classes on Wednesdays until the 28th), 3) I’ll come back to Wednesdays after that, 4) I want to stay fit for the tournament.\nOrder: request, reason, return date, thanks.", label:"Model answer to Your turn 1", mono:true},
        "Now the next stage. **[[drafting|Drafting]]** means turning the plan into sentences. Your **[[first-draft|first draft]]** is allowed to be rough. Its job is to exist, so you have something to improve.",
        {list:["Write quickly. Don’t stop to fix spelling or find the perfect word.","Leave a note in square brackets where you are unsure, such as [check date], and keep going.","Start with any part. You don’t have to start at the beginning."]},
        {key:"Myth: good writers get it right the first time. Most texts that read easily were rewritten, often several times. A rough first draft is a normal stage, not a sign that you are bad at writing."}
      ]},
      {h:"Draft the email", body:[
        {h:"Your turn 2"},
        {lab:"write", tool:"draft", task:"w1u1-l3-s2", textLabel:"Your brief", words:[50,150], t:"Your turn 2: a first draft, fast", prompt:"Use your plan from Your turn 1 to write the email to Ms. Haddad in one go, in about ten minutes. Don’t stop to fix words or commas. Where you are unsure, type a note in square brackets and keep going. When you finish, tap ☆ Save a version to keep this as your first draft.", text:"**A first draft, fast.**\n\nYour volleyball club has moved training from Tuesday evenings to Wednesday evenings. This month you have evening classes on Wednesdays, until the 28th. Ask the coach, Ms. Haddad, if you can train with the Saturday morning group for the next four weeks, then come back to Wednesdays. You have played in the club for two years. The club has a tournament next month.\n\nInclude a subject line. Write from your plan, and don’t polish: you will revise a different email in Your turn 3.", rubric:["I followed my plan from Your turn 1","The request is in the first two sentences","I wrote without stopping to fix small things","I marked unsure places with square brackets instead of stopping","I tapped ☆ Save a version to keep this first draft"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2", body:[
        {ex:"Subject: Saturday training for four weeks?\n\nHi Ms. Haddad,\n\nCould I train with the Saturday group for the next four weeks? I have evening classes on Wednesdays this month [until the 28th, check]. I don’t want to lose fitness before the tournament. I’ll be back on Wednesdays from [date].\n\nThank you,\nTomás", label:"Model answer to Your turn 2: a rough first draft"},
        "It is rough, and that is fine. The request comes first, and the square brackets show what to check later."
      ]},
      {h:"Revise", body:[
        "**[[revising|Revising]]** means looking again at the whole text. Does it do its job for its reader? Is anything missing, extra, or in the wrong order? Writing centers often call these **[[higher-order-concerns|higher-order concerns]]**: the big things that decide whether a text works at all.",
        "Revising is where experienced writers spend much of their effort. In a 1980 study of revision, Nancy Sommers reported that the student writers she studied mostly changed single words. In her study, the experienced adult writers made changes at every level: they also added, cut and moved whole ideas.",
        {tip:"Take a break between drafting and revising, even ten minutes. A little distance helps you read the text as a stranger would."}
      ]},
      {h:"Edit, proofread and share", body:[
        "**[[editing|Editing]]** improves sentences and words: clarity, length, tone and word choice. **[[proofreading|Proofreading]]** is the last check for surface errors: typos, names, numbers, dates and missing attachments. These are **[[lower-order-concerns|lower-order concerns]]**. They matter, because errors distract readers, but fix them last. There is more in {{editing-proofreading}}.",
        "**Sharing** is the last stage: you send, post or print the text. Before you do, read it once more as the reader, and check names, dates and attachments. Sharing with a trusted reader before the final version is also feedback, and it may send you back to revise.",
        "How much process you need depends on the job:",
        {table:[["The job","How much process"],["A chat message to a friend","A few seconds, mostly in your head"],["An email to a company","Plan in your head, reread once before sending"],["A notice for your building","Plan on paper, draft, ask one person to read it"],["A report or an application","Every stage, with breaks between drafts"]]}
      ]},
      {h:"Revise, then edit", body:[
        {h:"Your turn 3"},
        "Now practice the two passes on someone else’s text. Revise first (the whole email), then edit (the sentences).",
        {lab:"write", tool:"check", task:"w1u1-l3-s3", start:"email-wordy", textLabel:"Your brief", words:[50,130], t:"Your turn 3: revise, then edit", prompt:"Improve Dana’s email in two passes. Pass 1, revise: put the new day, time and place first, and cut what the team doesn’t need. Then tap ☆ Save a version (above your text). Pass 2, edit: look at the marks in the Check panel, then shorten long sentences and cut filler words. Tap ☆ Save a version again.", text:"**Revise, then edit.**\n\n**The readers:** a team of eight people who get many emails a day.\n\n**The purpose:** after reading, everyone goes to the right room at the right time, and replies to say whether they can come.\n\n**The facts:** next week only, the team meeting moves from Tuesday at 10 a.m. to Thursday at 2 p.m., because the conference room is booked for a training session. The meeting will be in the small room on the third floor, at the end of the hallway next to the kitchen. Everyone should reply to say if they can come.\n\nKeep every fact. Keep Dana’s friendly tone.", rubric:["The new day, time and place are in the first two lines","The subject line says what changed","I kept every fact the team needs","After pass 2, no sentence is longer than 25 words","I tapped ☆ Save a version after each pass"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Subject: Next week’s team meeting moves to Thursday, 2 p.m.\n\nHi everyone,\n\nNext week only, our team meeting moves from Tuesday at 10 a.m. to Thursday at 2 p.m. We’ll meet in the small room on the third floor, at the end of the hallway next to the kitchen.\n\nThe conference room is booked for a training session that day.\n\nPlease reply to let me know if you can come.\n\nThanks,\nDana", label:"Model answer to Your turn 3"},
        "The original had about 220 words; the model has about 70, with every fact kept. Pass 1 moved the new day, time and place to the subject line and the first two sentences. It put the reason after them and cut lines like “after careful consideration of the various options.” Pass 2 replaced phrases such as “due to the fact that” and “in order to” and split the long sentences.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Fixing commas while you are still finding ideas","Get the ideas down first; fix small things last"],["Treating the first draft as the final text","Plan time to revise, even for short texts"],["Revising only words, never the order or content","Ask first: does the whole text do its job?"],["Skipping the final check","Read once as the reader; check names, dates and attachments"]]}
      ]},
      {h:"Key words", body:[
        {terms:["prewriting","drafting","first-draft","revising","recursive-writing","higher-order-concerns","lower-order-concerns"]},
        "Also useful: [[editing]] and [[proofreading]]."
      ]}
    ],
    try:[
      {id:"w1u1-l3-x1", after:0, type:"order", q:"Put the stages of the writing process in their usual order.", items:[
        {t:"Plan", why:"When you plan, you think about your reader and purpose, find ideas and choose an order."},
        {t:"Draft", why:"When you draft, you turn the plan into sentences."},
        {t:"Revise", why:"When you revise, you look at the whole text again and ask whether it works for the reader."},
        {t:"Edit and proofread", why:"First you improve sentences and words, and then you fix the errors."},
        {t:"Share", why:"Now the text is ready, so you can send, post or print it."}]},
      {id:"w1u1-l3-x2", after:0, type:"mcq", q:"What does it mean to say the writing process is **recursive**?", options:[
        {t:"Writers must finish each stage before they start the next", why:"If writers did this, the process would be a straight line. Real writers go back."},
        {t:"Writers repeat the same sentence for emphasis", why:"Repeating a sentence is a choice about style. It isn’t part of the process."},
        {t:"Writers go back to earlier stages when they need to", ok:true, why:"For example, writers return to planning when a draft shows that something is missing."},
        {t:"Writers always write the ending first", why:"Some writers do start with the ending, but “recursive” doesn’t mean that."}]},
      {id:"w1u1-l3-x3", after:3, type:"mcq", q:"Bilal’s first draft of a cover letter is messy and too long. What does this most likely mean?", options:[
        {t:"He should throw it away and start again from a blank page", why:"Bilal’s messy draft has material he can use. It’s faster to revise it than to start again."},
        {t:"He should fix every comma before he reads it again", why:"Commas come last. Bilal should check the whole letter first."},
        {t:"He spent too much time planning", why:"Rough drafts are normal, so a messy one doesn’t show that he spent too much time planning."},
        {t:"It is a normal first draft, and now he can revise it", ok:true, why:"First drafts are meant to be rough. Now Bilal has something on the page that he can improve."}]},
      {id:"w1u1-l3-x4", after:7, type:"sort", q:"Is each problem a **higher-order** concern (fix while revising) or a **lower-order** concern (fix while editing and proofreading)?", buckets:["Higher-order","Lower-order"], items:[
        {t:"The main request is hidden in the last paragraph", b:0, why:"The order and purpose of a text are big things, so you fix them while revising."},
        {t:"One paragraph repeats the one before it", b:0, why:"If you cut a whole paragraph because it repeats another one, you’re revising."},
        {t:"The reader’s question is never answered", b:0, why:"If the reader’s question isn’t answered, the text is missing something important."},
        {t:"“Recieve” is misspelled", b:1, why:"A spelling error is small, so you fix it while proofreading."},
        {t:"A comma is missing after the greeting", b:1, why:"You check punctuation at the end, while proofreading."},
        {t:"One sentence is 40 words long", b:1, why:"You look at the length of sentences while editing."}]},
      {id:"w1u1-l3-x5", after:6, type:"mcq", q:"In Nancy Sommers’s 1980 study, how did the experienced adult writers revise, compared with the students?", options:[
        {t:"They mostly changed single words", why:"In the study, it was mostly the students who changed single words."},
        {t:"They changed every level, including whole ideas", ok:true, why:"Sommers reported that experienced writers made changes at every level, and also added, cut and moved ideas."},
        {t:"They did very little revising, because their first drafts were good", why:"The experienced writers in the study revised a lot."},
        {t:"They mainly checked spelling and punctuation", why:"Checking spelling and punctuation is proofreading. Sommers described a larger kind of revision."}]},
      {id:"w1u1-l3-x6", after:7, type:"mcq", q:"Amara’s report is due tomorrow. It has some typos, and its conclusion doesn’t answer the question her manager asked. What should she fix first?", options:[
        {t:"The conclusion, then the typos", ok:true, why:"The report has to answer the manager’s question, so Amara should revise it first and then proofread."},
        {t:"The typos, because readers notice them first", why:"Typos matter, but Amara may waste time on sentences that will change later."},
        {t:"The font and layout", why:"A better layout doesn’t help if the answer is missing."},
        {t:"The length of every sentence", why:"Working on sentence length is editing. It comes after the big problem is solved."}]},
      {id:"w1u1-l3-x7", after:7, type:"match", q:"Match each writing job to how much of the writing process it needs.", pairs:[
        ["A chat message to a friend","A few seconds, mostly in your head","Not much can go wrong, and your friend shares your situation."],
        ["An email to a company","Plan in your head, reread once","The reader is a stranger, so it helps to read the email carefully once."],
        ["A notice for 40 apartments","Draft, then ask one person to read it","Many people will read the notice, so a mistake could cause a lot of trouble."],
        ["A job application","Every stage, with breaks between drafts","A lot depends on a job application, so take the time for every stage."]]},
      {id:"w1u1-l3-x8", after:9, type:"spot", q:"Which parts of this sentence from an email could you cut or shorten without losing a fact?", ask:"can be cut or shortened", parts:[
        {t:"I am writing this email in order to inform you all that", flag:true, why:"The reader can see that it’s an email, so start with the news."},
        " ",
        {t:"due to the fact that", flag:true, why:"You can say “because” and lose nothing."},
        " ",
        {t:"the conference room is booked", flag:false, why:"This part gives the reason. It’s a fact, so keep it."},
        ", ",
        {t:"the meeting will be on Thursday at 2 p.m.", flag:false, why:"This is the main fact, so keep it and move it to the start."},
        " ",
        {t:"instead of on Tuesday at 10 a.m.", flag:false, why:"Readers need the old time to understand what changed."}]}
    ],
    apply:{intro:"Use the stages on something you need to write this week. You can come back to the lesson later.", tasks:[
      {t:"One text, two passes", how:["Choose an email or message that matters a little (not a quick chat).","Write a four-line plan, then a fast first draft.","Wait at least ten minutes. Revise the whole text first, then edit sentences and proofread."]},
      {t:"Notice your own process", how:["For one day, notice what you do before you send each message: do you plan, reread, or neither?","Write down one stage you usually skip."]},
      {t:"Reflect", how:["Which stage takes you the longest? Which do you skip?","Remember: don’t paste private or work-confidential text into online writing tools."]}
    ], proof:"A four-line plan, a fast first draft of the email to the coach, and two saved versions of Dana’s email (revised, then edited)."},
    read:[{book:"wfs", where:"Chapter 8, Sections 8.1–8.4 (“Apply Prewriting Models,” “Outlining,” “Drafting,” “Revising and Editing”)", note:"The writing process step by step, with a student example."},{book:"twe2", where:"Section 1.3 “Technical Writing Moves and Processes”", note:"Optional: the same process for workplace writing."}],
    sources:[{t:"Writing for Success (University of Minnesota Libraries, 2015)", url:"https://open.lib.umn.edu/writingforsuccess/"},{t:"Nancy Sommers, “Revision Strategies of Student Writers and Experienced Adult Writers,” College Composition and Communication 31(4), 1980", url:"https://www.jstor.org/stable/356588"}]
  },
  {
    id:"w1u1-l4", title:"Getting started and keeping going", minutes:60,
    goals:["Find the cause when you are stuck, and choose a fix that matches it","Use freewriting, lists and the journalists’ questions to find ideas","Plan a small, regular writing routine"],
    hook:{q:"Oluwaseun needs to write a 300-word post for his running club’s newsletter. He has looked at the empty screen for 20 minutes. What is most likely to help first?", options:["Waiting until he feels inspired and the words come easily","Writing about the topic for five minutes without stopping","Reading ten other club newsletters first for ideas"], answer:1,
      reveal:"**Writing about the topic for five minutes without stopping.** This is called freewriting. It helps because it separates finding ideas from judging them. Reading a few examples can help too, but reading ten can become a way to put off starting. Waiting for inspiration usually means more waiting."},
    learn:[
      {h:"Why the blank page is hard", body:[
        {lead:"Every writer gets stuck sometimes, even people who write for a living. There is usually a simple reason."},
        {list:["**The bar is too high.** You want the first sentence to be perfect, so you write nothing.","**The purpose isn’t clear.** You don’t yet know what the text should do (lesson 1).","**The task feels too big.** “Write the report” is hard to start; “list the three findings” is easy.","**You don’t have enough material.** You need facts, examples or ideas first.","**You are tired or distracted.** Energy matters too."]},
        "When someone wants to write but can’t for a long time, people call it **[[writers-block|writer’s block]]**. Most everyday stuck moments are shorter than that, and the fix depends on the cause. This lesson gives you ways to start, ways to get unstuck, and habits that make starting easier."
      ]},
      {h:"Freewriting", body:[
        "**[[freewriting|Freewriting]]** means writing without stopping for a set time, often five or ten minutes. You don’t fix, delete or judge. If you get stuck, you write “I don’t know what to say” until something comes. The writing teacher Peter Elbow made the method popular in the 1970s.",
        "In **[[focused-freewriting|focused freewriting]]**, you stay on one topic or question. Afterwards, you read what you wrote, mark the best sentence or idea, and start your real draft from there.",
        {ex:"bus station. noisy. what else. the smell of diesel and fried dough, there’s a man who sells fried dough by gate 4 every morning, he shouts the price in two languages. the clock is always five minutes fast and everyone knows it. I don’t know what else. people sleep on their bags. the announcements echo so you can’t hear the platform number, you have to watch the board. Best line: the clock is always five minutes fast and everyone knows it.", label:"A five-minute freewrite (messy on purpose)"},
        "Most of this freewrite won’t go into the final text, and that is fine. It found three exact details (the fried dough, the fast clock, the echo) that a first draft written from a blank page might never find.",
        {fig:'<svg viewBox="0 0 340 196"><rect class="d-sage" x="6" y="8" width="160" height="86" rx="10" stroke-width="2"/><text x="86" y="36" text-anchor="middle" font-weight="bold">Freewrite</text><text class="s" x="86" y="58" text-anchor="middle">write without</text><text class="s" x="86" y="76" text-anchor="middle">stopping</text><rect class="d-gold" x="174" y="8" width="160" height="86" rx="10" stroke-width="2"/><text x="254" y="36" text-anchor="middle" font-weight="bold">List</text><text class="s" x="254" y="58" text-anchor="middle">every idea,</text><text class="s" x="254" y="76" text-anchor="middle">one per line</text><rect class="d-rose" x="6" y="102" width="160" height="86" rx="10" stroke-width="2"/><text x="86" y="130" text-anchor="middle" font-weight="bold">Ask</text><text class="s" x="86" y="152" text-anchor="middle">who, what, when,</text><text class="s" x="86" y="170" text-anchor="middle">where, why, how</text><rect class="d-lup" x="174" y="102" width="160" height="86" rx="10" stroke-width="2"/><text x="254" y="130" text-anchor="middle" font-weight="bold">Map</text><text class="s" x="254" y="152" text-anchor="middle">topic in the middle,</text><text class="s" x="254" y="170" text-anchor="middle">ideas on branches</text></svg>', alt:"Four boxes: Freewrite (write without stopping), List (every idea, one per line), Ask (who, what, when, where, why, how), Map (topic in the middle, ideas on branches).", cap:"Four ways to find ideas before you draft."}
      ]},
      {h:"Five minutes, no stopping", body:[
        {h:"Your turn 1"},
        "Freewrite about the place you chose for your starting piece in lesson 1. You will use what you find in lesson 5.",
        {lab:"write", tool:"free", task:"w1u1-l4-s1", seconds:300, textLabel:"Your brief", t:"Your turn 1: five minutes about your place", prompt:"Freewrite for five minutes about the place from your starting piece. Don’t stop, delete or fix. If you get stuck, write “What I notice is…” or “I remember…” and keep going. When the timer ends, type >> in front of the one sentence you like best.", text:"**Five minutes, no stopping.**\n\nWrite about your place from lesson 1: what you see, hear and smell there, who goes there, what happens at different times of day, and why it matters to you.\n\nNobody else will read this. Spelling, grammar and order don’t matter. You can mix languages if that helps.\n\nAt the end, mark your best sentence by typing >> in front of it.", rubric:["I wrote for the full five minutes","I kept going instead of deleting","I found at least three details that are not in my starting piece","I marked the one sentence I like best"]},
        "What you might notice is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        "**What you might notice in Your turn 1:** the first minute can be the hardest. After that, details may appear that you had forgotten: a sound, a smell, a person who is always there. Your best sentence may come in the last two minutes. If you wrote less than you hoped, that is normal too; the habit gets easier with practice. To compare, look again at the bus-station freewrite earlier in this lesson: it is messy, but it found three exact details."
      ]},
      {h:"More ways to start", body:[
        "Freewriting is one way to start. Here are others:",
        {table:[["Method","How","Good for"],["**[[listing-ideas|Listing]]**","Write every idea, one per line, as fast as you can","Practical texts: notices, reports, emails"],["**[[journalists-questions|Journalists’ questions]]**","Answer who, what, when, where, why and how","Finding what a reader needs to know"],["**[[mind-map|Mind map]]**","Put the topic in the middle and add ideas on branches","Seeing how ideas connect"],["Talking it out","Explain the topic aloud to a friend or a voice recorder","When you know more than you can write"],["Starting in the middle","Write the part you know best first","When the opening is blocking you"]]},
        {tip:"Writing in a second language? You can plan, list or freewrite in your first language, then write the text in English with your notes beside you. Many writers do this. Mixing languages in notes is fine."}
      ]},
      {h:"Ask the six questions", body:[
        {h:"Your turn 2"},
        "Use the journalists’ questions to plan a short post. On paper or in a notes app, write each question and answer it from the facts below. Where the facts don’t give an answer, write “?” so you know what to find out.",
        {ex:"Your neighborhood group is starting a free book exchange: a shelf where people leave books they have finished and take books they want. It will be in the laundromat on Pine Street, which is open every day from 7 a.m. to 10 p.m. It starts on the first of next month. The laundromat owner agreed. Any books in good condition are welcome.", label:"The facts"},
        {ol:["Who is it for, and who is running it?","What is it?","When does it start, and when can people use it?","Where is it?","Why is the group doing it?","How does it work?"]},
        "A model is at the start of the next part."
      ]},
      {h:"Check Your turn 2, then getting unstuck", body:[
        {ex:"Who: anyone in the neighborhood; run by the neighborhood group (with the laundromat owner’s OK).\nWhat: a free book exchange shelf.\nWhen: from the 1st of next month; every day, 7 a.m. to 10 p.m.\nWhere: the laundromat on Pine Street.\nWhy: ? (to share books, meet neighbors? ask the group)\nHow: leave a book you’ve finished, take one you want. Books in good condition only. ? (Are there limits? Children’s books?)", label:"Model answer to Your turn 2", mono:true},
        "The “?” marks are useful: they show what to ask before you write. Notice that “why” is missing from the facts. Readers often want a reason, so try to find it.",
        "When you are stuck in the middle of a text, match the fix to the cause:",
        {table:[["If…","Try…"],["The first sentence must be perfect","Write a bad first sentence on purpose. Fix it later."],["You don’t know what you think","Freewrite, or explain it aloud."],["The task is too big","Write one small part, such as one paragraph, or write for 15 minutes."],["You don’t have enough material","Stop and gather notes and examples, and check the facts."],["You keep rewriting the opening","Type [opening here] and start with the part you know best."],["You are tired","Stop. Write the next step as a note for tomorrow."]]}
      ]},
      {h:"Habits and routines", body:[
        "Starting is easier when it is a habit. A **[[writing-routine|writing routine]]** is a plan for when, where and how long you write.",
        "The psychologist Robert Boice studied new university teachers in the 1980s and 1990s. Some of them wrote in brief, regular sessions. Others waited for big blocks of free time, then wrote for many hours at once. Boice called those long sessions **[[binge-writing|binge writing]]**. He reported that the teachers who wrote in brief, regular sessions produced more writing and felt less depressed. Later studies of academic writers, such as Helen Sword’s interviews and surveys, suggest that successful writers use many different routines, and not all write every day. A regular habit seems to matter more than one exact schedule.",
        {list:["**Choose a time you can protect,** even a short one.","**Set a small goal:** 15 minutes, or 100 words.","**Stop where the next step is easy,** and note that step for next time.","**Keep a simple record** of the date and how many minutes or words you wrote."]},
        {ex:"When I finish breakfast on weekdays, I will write for 15 minutes at the kitchen table before I look at my phone.", label:"A routine in one sentence"},
        "A sentence like this names a trigger (“when I finish breakfast”), a place, a length and a rule. It is easier to keep than “I will write more.”"
      ]},
      {h:"Plan your routine", body:[
        {h:"Your turn 3"},
        "On paper or in a notes app, write your own routine in one sentence, like the example: **When [trigger], I will write for [time] at [place].** Then add two lines:",
        {ol:["**My first task:** what you will write in the first session (for example, a freewrite about a topic, or the email from your situation card).","**My stopping rule:** how you will end each session so the next one is easy to start."]},
        "Choose something small enough to do on a bad day. A model is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"Routine: When I get on the train home on Mondays, Wednesdays and Fridays, I will write for 10 minutes in the notes app on my phone.\nFirst task: a freewrite about the street market near my old school.\nStopping rule: I stop in the middle of an idea and type “Next:” with the next thing to write.", label:"A model routine"},
        "This routine fits a real day: it uses time that already exists (the train) and a tool that is always there (the phone). Ten minutes three times a week is 30 minutes. That is small, and that is why it can last.",
        {h:"Common mistakes"},
        {table:[["Mistake","Better"],["Waiting to feel inspired","Start with a short freewrite; ideas often come once you begin"],["Fixing every word while finding ideas","Separate finding ideas from judging them"],["Planning a huge routine (“two hours every day”)","Start small enough to do on a bad day"],["Stopping at a hard point","Stop where the next step is easy, and note it"]]}
      ]},
      {h:"Key words", body:[
        {terms:["writers-block","freewriting","focused-freewriting","listing-ideas","journalists-questions","writing-routine","binge-writing"]}
      ]}
    ],
    try:[
      {id:"w1u1-l4-x1", after:0, type:"match", q:"Match each reason for being stuck to what it sounds like.", pairs:[
        ["The bar is too high","“My first sentence has to be perfect.”","If your first sentence has to be perfect, you may never write the first word."],
        ["The purpose isn’t clear","“I don’t know what this text is for.”","If you don’t know what the text is for, you don’t know what to write first."],
        ["The task feels too big","“I have to write the whole report.”","It’s hard to start a big task, but a small part of it is easy."],
        ["Not enough material","“I don’t have any examples yet.”","You need ideas or facts before you can draft."]]},
      {id:"w1u1-l4-x2", after:1, type:"mcq", q:"During a five-minute freewrite, Chloé notices a spelling mistake. What should she do?", options:[
        {t:"Stop and fix it, so the freewrite is correct", why:"If Chloé stops to fix things, she breaks the flow. In a freewrite you find ideas first and judge them later."},
        {t:"Start the freewrite again", why:"Mistakes don’t matter in a freewrite, so there’s no reason to start again."},
        {t:"Keep writing and leave the mistake", ok:true, why:"In a freewrite you don’t fix or delete anything. If you keep a part of it, you can fix that part later."},
        {t:"Delete the whole sentence", why:"If Chloé deletes a sentence, she’s judging it. In a freewrite, she should keep going."}]},
      {id:"w1u1-l4-x3", after:4, type:"sort", q:"Is each activity for **finding ideas** or for **checking and fixing**?", buckets:["Finding ideas","Checking and fixing"], items:[
        {t:"A five-minute freewrite", b:0, why:"In a freewrite, you write without stopping so that ideas come."},
        {t:"A mind map with branches", b:0, why:"A mind map helps you find ideas and connect them."},
        {t:"Answering who, what, when, where, why and how", b:0, why:"These questions help you find the information that a reader needs."},
        {t:"Checking names and dates", b:1, why:"Checking names and dates is part of proofreading, which comes near the end."},
        {t:"Shortening a 40-word sentence", b:1, why:"When you shorten a sentence, you’re editing."},
        {t:"Correcting typos", b:1, why:"When you correct typos, you’re proofreading."}]},
      {id:"w1u1-l4-x4", after:6, type:"mcq", q:"Yusuf’s draft post says: “Book swap starts this weekend, come along!” Which journalists’ question does a reader most need answered next?", options:[
        {t:"Who started the idea?", why:"It’s nice to know who had the idea, but readers can join without it."},
        {t:"Why do people like books?", why:"People can take part without knowing this."},
        {t:"Where is it?", ok:true, why:"The post doesn’t say where the book swap is, so nobody can come along."},
        {t:"How old are the books?", why:"Readers don’t need the age of the books to join a book swap."}]},
      {id:"w1u1-l4-x5", after:6, type:"mcq", q:"Lucía keeps rewriting the first paragraph of a report and never gets past it. What would help most?", options:[
        {t:"Read three more reports on the topic before she writes again", why:"Lucía has enough material. She’s stuck on the opening, so more reading won’t help."},
        {t:"Wait until she feels inspired", why:"Lucía may wait for a long time, and the report still won’t be written."},
        {t:"Change the font of the report", why:"A new font doesn’t change what she writes."},
        {t:"Type [opening here] and start with the part she knows best", ok:true, why:"Lucía can leave the opening for now and move on. Openings are often easier to write last."}]},
      {id:"w1u1-l4-x6", after:7, type:"mcq", q:"What did Robert Boice report about writing by the new university teachers he studied?", options:[
        {t:"Brief, regular sessions produced more than long ones", ok:true, why:"Boice found that brief, regular sessions worked better than long “binges.”"},
        {t:"Those who waited for big blocks of free time produced the most", why:"Boice reported the opposite."},
        {t:"Writing only when inspired gave the best results", why:"Boice didn’t find that inspiration gave the best results."},
        {t:"Writing at night was more productive than writing in the morning", why:"Boice wrote about regular, brief sessions, not about the time of day."}]},
      {id:"w1u1-l4-x7", after:7, type:"mcq", q:"Which routine is most likely to last?", options:[
        {t:"I will become a better writer this year.", why:"This is a wish. A plan needs a time, a place and a length."},
        {t:"I will write for two hours every single day, starting from tomorrow.", why:"On a bad day, two hours are too much, so this routine is hard to keep."},
        {t:"I will write more when I have free time.", why:"Most people don’t suddenly have free time, so this writer may never start."},
        {t:"After lunch on Saturdays, I will write for 20 minutes at my desk.", ok:true, why:"This routine has a trigger, a time, a length and a place. It’s also small enough to keep."}]}
    ],
    apply:{intro:"Try your routine this week. You can come back to the lesson later.", tasks:[
      {t:"Three sessions", how:["Do your routine three times this week.","Each time, note the date and how many minutes you wrote.","Use one session for the task from your situation card in lesson 1, if you still need to write it."]},
      {t:"One stuck moment", how:["The next time you get stuck, name the cause from the list in this lesson.","Try the matching fix. Did it help?"]},
      {t:"Reflect", how:["Which way of starting worked best for you: freewriting, a list, the six questions or talking it out?","What will you change in your routine next week?"]}
    ], proof:"A five-minute freewrite about your place, saved in the Writing Lab; answers to the six questions for the book exchange post; and a routine in one sentence."},
    read:[{book:"wfs", where:"Chapter 8, section 8.1 “Apply Prewriting Models”", note:"Freewriting, questions, mapping and other ways to start."}, {book:"wordcrw", where:"Part 2, “Prewriting—Generating Ideas”", note:"Freewriting, listing, clustering and questions, with examples."},{book:"wordcrw", where:"Part 2, “Dealing with Obstacles and Developing Good Habits”", note:"Getting past blocks and building a writing habit."}],
    sources:[{t:"The Word on College Reading and Writing: Prewriting—Generating Ideas", url:"https://openoregon.pressbooks.pub/wrd/?p=154"},{t:"UMass Amherst: In memoriam, Peter Elbow", url:"https://www.umass.edu/news/article/memoriam-peter-elbow"},{t:"Helen Sword, “‘Write every day!’: a mantra dismantled,” International Journal for Academic Development 21(4), 2016", url:"https://www.research.ucsb.edu/sites/default/files/RD/docs/Write-every-day-a-mantra-dismantled.pdf"}]
  },
  {
    id:"w1u1-l5", title:"Practice: a place you know, again", minutes:70,
    goals:["Plan a short description for a named reader and purpose","Write, revise and edit it, using the whole process","Compare it with your starting piece and name what changed"],
    hook:{q:"Before you write again: which change usually improves a short description of a place the most?", options:["Using longer, rarer words so the piece sounds more educated","Adding an adjective to every noun to make it more colorful","A few exact details a stranger could see, hear or smell"], answer:2,
      reveal:"**A few exact details.** “A busy market” could be anywhere. “A man selling ten kinds of chili, each in its own basket” could only be one place. Rare words and extra adjectives often make a text slower to read without showing the reader anything new. Unit 3 is about choosing words; for now, choose details."},
    learn:[
      {h:"What you know now", body:[
        {lead:"In this lesson you write your starting piece again, using everything from this unit."},
        {list:["**Lesson 1:** every text has a reader, a purpose and a context. Name them first.","**Lesson 2:** your reader can’t ask you questions. The text must stand alone.","**Lesson 3:** plan, draft, revise, edit and share, going back when you need to. Revise the whole text before you polish sentences.","**Lesson 4:** freewriting, lists and questions help you find material. A small routine helps you start."]},
        "Don’t reread your starting piece yet. You will compare the two versions at the end."
      ]},
      {h:"A model: before and after", body:[
        "Imagine that Aroha wrote her piece about a weekend market. Here is how she changed it. These are short extracts, not the full 200 words.",
        {ex:"The market near my house is a very nice place. There are a lot of things there and many people go there. It is very busy and noisy but I like it. You can buy many things like food and clothes. It is open on weekends. It is my favorite place in the city because it is very special for me.", label:"Before (extract)"},
        {ex:"Every Saturday from 6 a.m., the parking lot behind the train station turns into a market. By eight, you have to turn sideways to pass between the stalls. On the left, an older man sells ten kinds of chili, each in its own basket. On the right, a family fries banana fritters and sells them in paper cones. Under all the voices, you can still hear the trains. Go early, bring cash, and eat a fritter while it is hot.", label:"After (extract)"},
        {list:["**Reader:** Aroha named one, a friend visiting the city for the first time. So the after version ends with advice.","**Details:** “a lot of things” became chili in baskets and fritters in paper cones. The reader can see them.","**Order:** she leads the reader into the market. First comes the time, then the place, then the stalls on the left and right, and last a sound.","**Length:** the after version is only a little longer. It uses its words better."]},
        "The before version is not wrong. Its sentences are clear. But it tells the reader that the place is “nice” and “special” without showing why, so a stranger can’t picture it."
      ]},
      {h:"Plan your piece", body:[
        {h:"Your turn 1"},
        "Plan your new version on paper or in a notes app. Use the same place as in lesson 1. For details, open two earlier tasks from the Writing Lab’s list of lesson tasks: your freewrite (Unit 1 · Lesson 4, “Your turn 1: five minutes about your place”) and the [?] marks you left (Unit 1 · Lesson 2, “Your turn 3: listen to your starting piece”).",
        {ol:["**Reader:** choose one person who has never been there, for example a visitor, a new neighbor or a friend in another country.","**Purpose sentence:** “After reading this, my reader will…” (for example, know what to expect, want to visit, or understand why the place matters to you).","**Details:** list six to eight exact things a reader could see, hear, smell, taste or do there.","**Order:** choose one way to move through the place (see the figure in the next part).","**Ending:** one sentence that fits your purpose: advice, a feeling or a picture."]},
        "A model plan is at the start of the next part."
      ]},
      {h:"Check Your turn 1", body:[
        {ex:"Reader: a friend from another city who will visit for the first time next month.\nPurpose: after reading, she will know what to expect and want to go early.\nDetails: chili in baskets; banana fritters in paper cones; turning sideways between stalls; trains under the noise; cash only; plastic bags you can reuse; the fish stalls at the far end smell strong by noon.\nOrder: time of day, then a walk from the entrance.\nEnding: advice (go early, bring cash, eat a fritter hot).", label:"A model plan (Aroha’s)", mono:true},
        "Here are three common ways to order a description of a place:",
        {fig:'<svg viewBox="0 0 340 196"><defs><marker id="w1u1a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-sage" x="4" y="8" width="106" height="140" rx="8" stroke-width="2"/><rect class="d-gold" x="117" y="8" width="106" height="140" rx="8" stroke-width="2"/><rect class="d-rose" x="230" y="8" width="106" height="140" rx="8" stroke-width="2"/><path class="d-ink" d="M22 128 V96 H90 V60 H40 V30" stroke-width="2" fill="none" marker-end="url(#w1u1a5)"/><circle class="d-inkf" cx="22" cy="128" r="4"/><text class="s" x="140" y="40">6 a.m.</text><text class="s" x="140" y="80">noon</text><text class="s" x="140" y="120">night</text><path class="d-ink" d="M130 46 V66 M130 86 V106" stroke-width="2" marker-end="url(#w1u1a5)" fill="none"/><rect class="d-ink" x="242" y="22" width="82" height="112" rx="4" stroke-width="2" fill="none"/><rect class="d-ink" x="260" y="48" width="46" height="60" rx="4" stroke-width="2" fill="none"/><circle class="d-inkf" cx="283" cy="78" r="5"/><text x="57" y="172" text-anchor="middle">Walk through</text><text x="170" y="172" text-anchor="middle">Time of day</text><text x="283" y="172" text-anchor="middle">Wide to close</text><text class="s" x="57" y="190" text-anchor="middle">gate to back</text><text class="s" x="170" y="190" text-anchor="middle">morning to night</text><text class="s" x="283" y="190" text-anchor="middle">whole to detail</text></svg>', alt:"Three panels. Walk through: a path from a start point that turns through the place. Time of day: 6 a.m., noon, night, with arrows down. Wide to close: a large frame with a smaller frame inside and a dot in the center.", cap:"Three ways to order a description: walk through, time of day, wide to close."},
        "Any of these works. Choose one and keep it, so the reader always knows where they are."
      ]},
      {h:"Write it again", body:[
        {h:"Your turn 2"},
        "Now write the piece, using the whole process: draft fast from your plan, take a short break, revise the whole piece, then edit sentences and proofread.",
        {lab:"write", tool:"draft", task:"w1u1-l1-s0-after", textLabel:"Your brief", words:[150,250], t:"Final task: a place you know", prompt:"Write about 200 words about the same place as in lesson 1, for a reader who has never been there. Use your plan: draft fast, take a short break, revise the whole piece, then edit and proofread. When you finish, tap ☆ Save a version, then tap ⇄ Before and after at the top of the task to compare it with your starting piece.", text:"**Final task: a place you know.**\n\nWrite about the same place as in your starting piece. Write about **200 words** for a reader who has never been there. Help them see the place and understand what it is like.\n\n**Privacy:** don’t give an exact address or the full names of real people.\n\n**This time:** name your reader and purpose in your plan. Use details from your freewrite and your [?] marks. Choose one order (walk through, time of day, or wide to close). Revise the whole piece before you edit sentences.\n\nWhen you finish, tap **☆ Save a version**. Then tap **⇄ Before and after** at the top of the task: it shows “Both texts” (your starting piece beside this one), then “Changes marked.”", rubric:["I wrote between 150 and 250 words","I wrote for one reader who has never been there, and I know who","My first two sentences tell the reader what kind of place it is","I used at least four exact details a reader could see, hear, smell or do","I revised the whole piece before I edited sentences","I gave no address and no full names of real people"]},
        "Try not to look at your starting piece until you have saved this one."
      ]},
      {h:"Compare your two versions", body:[
        "Your piece is your own, so there is no single model answer. Use the rubric to check it, then compare it with your starting piece in the lab.",
        {h:"Your turn 3"},
        "Tap **⇄ Before and after** at the top of the task to see the two versions. If you can, listen to both with the read-aloud tool. Then write three sentences on paper or in a notes app:",
        {ol:["“In my first version, I…”","“In my new version, I…”","“Next time I write, I will…”"]},
        "Notice the numbers in the lab too: the word counts and the text checks. (Ignore the Passive row for now: Unit 2 explains it.) They can show changes in length and sentence style, but they can’t tell you whether the piece works for its reader. Only reading it as the reader can do that.",
        {tip:"The lab’s readability estimate uses a formula (Flesch–Kincaid, 1975). It counts sentence length and syllables per word, so it can’t see meaning, order or details. A lower grade is not proof of a clearer text."},
        "A model reflection is at the start of the next part."
      ]},
      {h:"Check Your turn 3", body:[
        {ex:"In my first version, I said the park was “beautiful” and “relaxing” four times, and I wrote it for nobody in particular.\nIn my new version, I wrote for a cousin who is visiting, and I walked her from the gate to the lake, with the ducks and the old man who feeds them every morning.\nNext time I write, I will freewrite before I draft, because that is where my best details came from.", label:"A model reflection"},
        "A useful reflection names one specific thing in each version and one thing to keep doing. “It’s better now” is true, but it doesn’t help you next time.",
        "Keep your routine from lesson 4 going. Unit 2 moves to the sentence: how to write sentences that a reader can follow the first time."
      ]},
      {h:"Key words from this unit", body:[
        {terms:["writing-situation","stand-alone-text","writing-process","freewriting"]}
      ]}
    ],
    try:[
      {id:"w1u1-l5-x1", after:1, type:"mcq", q:"Which sentence gives a reader the most exact picture of a place?", options:[
        {t:"The café is a lovely, cozy place where lots of people like to go and relax.", why:"“Lovely” and “cozy” are opinions, so the reader still can’t see anything."},
        {t:"The café has six tables and a window seat where a gray cat sleeps.", ok:true, why:"A stranger can picture six tables, a window seat and a sleeping cat."},
        {t:"The café is one of the most popular places in the whole area.", why:"The writer claims that the café is popular, but the reader can’t see any detail."},
        {t:"The café is a really special place that is important to me.", why:"The writer tells the reader how to feel but doesn’t show why."}]},
      {id:"w1u1-l5-x2", after:1, type:"spot", q:"Tap the parts of this “before” text that tell the reader something without showing it.", ask:"tells without showing", parts:[
        "The market is ",
        {t:"a very nice place", flag:true, why:"The reader can’t picture “nice.” What does the place look like?"},
        ". ",
        {t:"Many people go there", flag:true, why:"This part is vague. What do the people do there, and how crowded is it?"},
        ". ",
        {t:"It is open on weekends", flag:false, why:"Readers can use this plain fact when they plan a visit."},
        ". You can buy ",
        {t:"food and clothes", flag:false, why:"“Food and clothes” is fairly general, but these are real facts that the reader can use."},
        ". It is ",
        {t:"very special for me", flag:true, why:"The reader doesn’t learn why the place is special. Show the reason with a detail."},
        "."]},
      {id:"w1u1-l5-x3", after:3, type:"order", q:"Put the steps for writing a description of a place in order.", items:[
        {t:"Name your reader and write a purpose sentence", why:"Start with the writing situation, because it helps you with all the other steps."},
        {t:"Find details with a freewrite or a list", why:"Collect your material before you choose an order for it."},
        {t:"Choose an order: walk through, time of day, or wide to close", why:"Now you have your details, and you can put them in order."},
        {t:"Draft fast from your plan", why:"Follow your plan and write everything down without stopping."},
        {t:"Revise the whole piece, then edit and proofread", why:"Make the big changes first and the small fixes last."}]},
      {id:"w1u1-l5-x4", after:3, type:"match", q:"Match each opening to the order it uses.", pairs:[
        ["“From the gate, the path turns left past the pond…”","Walk through","The text moves through the place in the same way as a visitor."],
        ["“At 6 a.m. the first vans arrive. By noon…”","Time of day","The text moves from hour to hour."],
        ["“The whole bay is a curve of white sand. Near the rocks, one boat…”","Wide to close","The text starts with the big picture and then moves to one detail."]]},
      {id:"w1u1-l5-x5", after:5, type:"mcq", q:"What is the best way to judge whether your second version of a text is better than your first?", options:[
        {t:"Choose the one with more words", why:"A longer text isn’t always better. Extra words can hide what matters."},
        {t:"Read both as the person you wrote for, and check your list of goals one by one", ok:true, why:"A text works if it reaches its purpose with its reader, so read it with that reader’s eyes."},
        {t:"Choose the one with the lower readability grade, because a lower grade is clearer", why:"A formula counts sentence and word length. It can’t see details or order."},
        {t:"Choose the one that took longer to write", why:"The time you spent doesn’t show how well the text works."}]},
      {id:"w1u1-l5-x6", after:6, type:"mcq", q:"Which reflection sentence will help a writer most next time?", options:[
        {t:"My second version is better than my first one.", why:"This may be true, but it doesn’t say what the writer should do again."},
        {t:"I liked writing the second version much more than I liked writing the first.", why:"This sentence is about a feeling. It doesn’t help the writer next time."},
        {t:"I will freewrite before I draft, because my best details came from it.", ok:true, why:"The writer names one specific action and the reason for it."},
        {t:"I think I need to practice writing a lot more often.", why:"This is too general, so the writer won’t know what to do next time."}]}
    ],
    apply:{intro:"Use the whole process on a real piece this week. You can come back to the lesson later.", tasks:[
      {t:"Describe a place for a real reader", how:["Is there someone who needs to find or picture a place you know: a visitor, a new coworker, a relative?","Write them a short description or directions, using one order: walk through, time of day, or wide to close.","Check: could they find it or picture it without asking you?"]},
      {t:"Your writing file", how:["Keep your starting piece, your freewrite and your final piece together in the lab or in a folder.","You will look at them again in Unit 15, at the end of the track."]},
      {t:"Reflect", how:["Which stage of the process made the biggest difference this time?","What will you keep doing in Unit 2?"]}
    ], proof:"Your final piece about a place, saved in the Writing Lab beside your starting piece, and three reflection sentences."},
    read:[{book:"wfs", where:"Chapter 8, Section 8.4 “Revising and Editing”", note:"Optional: more ways to revise a whole draft."}]
  }
  ],
  bank:[
    {id:"w1u1-q01", lesson:"w1u1-l1", level:1, q:"What is a **writing situation**?", options:[
      {t:"Its reader, purpose and context", ok:true, why:"The reader, the purpose and the context shape a text before you choose any words."},
      {t:"The room where the writer works", why:"The room where you write isn’t part of the writing situation, but the reader’s context is."},
      {t:"A difficult moment when you can’t write", why:"That is being stuck, which is a different thing from the writing situation."},
      {t:"The grammar rules for a type of text", why:"Grammar rules are about sentences, not about the situation."}]},
    {id:"w1u1-q02", lesson:"w1u1-l1", level:2, q:"Kofi writes to his whole apartment building: “The thing in the yard is fixed now.” What should he change first?", options:[
      {t:"Make the message more formal", why:"The message isn’t too casual. Some information is missing."},
      {t:"Add an exclamation mark", why:"An exclamation mark won’t tell readers what was fixed."},
      {t:"Make the message longer with background", why:"Readers first need the main fact. Background can come after it."},
      {t:"Name the thing that was fixed", ok:true, why:"Many readers don’t know which “thing” he means. Kofi should write for the person who knows least."}]},
    {id:"w1u1-q03", lesson:"w1u1-l1", level:1, q:"What is the **curse of knowledge**?", options:[
      {t:"Knowing too many words to choose the right one", why:"The curse of knowledge isn’t about choosing words."},
      {t:"Forgetting what you once knew", why:"The problem is the opposite. When you imagine a reader, you can’t forget what you know."},
      {t:"Finding it hard to imagine not knowing something you know", ok:true, why:"When you have this problem, you expect readers to understand more than they do."},
      {t:"Being blamed for knowing a secret", why:"The term has nothing to do with secrets."}]},
    {id:"w1u1-q04", lesson:"w1u1-l1", level:2, q:"Which purpose sentence will help a writer most?", options:[
      {t:"After reading this, my landlord will know about the problems with my apartment", why:"This sentence is too vague. Which problem is it, and what should the landlord do?"},
      {t:"After reading this, my landlord will send someone to fix the heater by Friday", ok:true, why:"There’s one clear action and a deadline, so the writer knows what to put first."},
      {t:"After reading this, my landlord will understand me", why:"The sentence names no action. What should the landlord understand, and what should happen then?"},
      {t:"After reading this, my landlord will read my whole email", why:"It isn’t enough if the landlord reads the email. The landlord should also do something."}]},
    {id:"w1u1-q05", lesson:"w1u1-l1", level:1, q:"What is a **genre**, in writing?", options:[
      {t:"A kind of text with a familiar shape, like a recipe", ok:true, why:"Readers know what a recipe usually looks like. They expect a certain shape from each genre."},
      {t:"A type of handwriting", why:"Handwriting is about how the letters look, not about the kind of text."},
      {t:"The age group and background of the people who will read a text", why:"Age and background describe the reader, not the genre."},
      {t:"A grammar mistake", why:"Genre has nothing to do with mistakes."}]},
    {id:"w1u1-q06", lesson:"w1u1-l1", level:3, q:"Lin writes a report for her manager. The manager will forward it to the finance team, who don’t know the project. What should Lin do?", options:[
      {t:"Write only for her manager, who knows the project", why:"The finance team will read the report too, and they need to follow it."},
      {t:"Send two completely different reports without telling her manager", why:"Two different reports would cause confusion. Lin can write one report that both readers can follow."},
      {t:"Use more technical words to look expert", why:"More technical words would make the report harder for the finance team."},
      {t:"Explain project names so the finance team can follow too", ok:true, why:"The finance team doesn’t know the project. Lin should plan for this second reader as well as the main one."}]},
    {id:"w1u1-q07", lesson:"w1u1-l1", level:2, q:"A notice will be read by people walking past a store window. Which context problem matters most?", options:[
      {t:"Readers have only a few seconds", ok:true, why:"People see the notice only as they walk past. It needs very few words, with the main fact first."},
      {t:"Readers will want to print it", why:"People are unlikely to print a notice in a store window."},
      {t:"Readers will read it many times slowly", why:"People who walk past read the notice quickly, and only once."},
      {t:"Readers will reply by email", why:"Most people won’t reply to a window notice, so this isn’t the main problem."}]},
    {id:"w1u1-q08", lesson:"w1u1-l1", level:3, q:"A building notice starts with three sentences about the history of the plumbing. The water stop date is in the last line. What is the main problem?", options:[
      {t:"The notice is too short", why:"The notice is long enough. Look at the order of the information."},
      {t:"The notice uses the wrong genre for a building with many residents", why:"A notice is the right genre for this. The problem is what comes first."},
      {t:"The most important fact for readers comes last", ok:true, why:"Busy readers may stop before they reach the date. Put what they need first."},
      {t:"The notice mentions plumbing", why:"It’s fine to mention the reason, if it’s brief and comes after the main facts."}]},

    {id:"w1u1-q09", lesson:"w1u1-l2", level:1, q:"Which is something a **listener** has but a **reader** doesn’t?", options:[
      {t:"The chance to go back and check a number", why:"A reader can go back and check, but a listener can’t."},
      {t:"Time to read at their own speed", why:"Readers can choose their own speed, but listeners can’t."},
      {t:"The speaker’s voice and face, which show feeling", ok:true, why:"A reader can’t see or hear the writer, so the words alone must show the feeling."},
      {t:"A copy they can keep", why:"Readers get a copy they can keep. Listeners don’t, unless somebody records the talk."}]},
    {id:"w1u1-q10", lesson:"w1u1-l2", level:2, q:"Which message passes the cold reader test?", options:[
      {t:"“Hi all, just a quick reminder that it’s on again tomorrow, at the same place as always.”", why:"A cold reader can’t know what is on or which place is meant."},
      {t:"“Don’t forget about tomorrow!”", why:"The message gives no facts. A cold reader doesn’t know what to remember."},
      {t:"“See you there at the usual time.”", why:"Only people who already know the plan understand “there” and “the usual time.”"},
      {t:"“Yoga class is back tomorrow, Tuesday, at 7 p.m. in Room 2 of the community center.”", ok:true, why:"The message says what, when and where, so a stranger can understand it."}]},
    {id:"w1u1-q11", lesson:"w1u1-l2", level:1, q:"What is a **stand-alone text**?", options:[
      {t:"A text with no title", why:"A text can stand alone with or without a title."},
      {t:"A text that only one person is allowed to read, such as a private letter", why:"Many people can read a stand-alone text."},
      {t:"A text written without a plan", why:"The term doesn’t tell you whether the writer had a plan."},
      {t:"A text that makes sense without the writer there to explain", ok:true, why:"The text itself gives the reader everything they need."}]},
    {id:"w1u1-q12", lesson:"w1u1-l2", level:2, q:"Pablo replies “Noted.” to his manager’s request. Why might this cause a problem?", options:[
      {t:"It is grammatically incorrect", why:"“Noted” is correct English. The problem is the tone and the missing information."},
      {t:"It is too long for a reply", why:"Pablo’s reply is only one word, so it isn’t too long."},
      {t:"Managers expect every reply to be written in full, formal sentences", why:"Many managers are happy with short replies. The problem is the tone, and Pablo’s next step is missing."},
      {t:"It can sound cold, and it doesn’t say what he will do", ok:true, why:"If Pablo adds a next step (“Thanks, I’ll send it by noon”), the reply is clearer and warmer."}]},
    {id:"w1u1-q13", lesson:"w1u1-l2", level:1, q:"What does higher **lexical density** mean?", options:[
      {t:"More content words (such as nouns and main verbs) in each clause", ok:true, why:"When a clause has many content words, it’s dense. Written English is often denser than speech."},
      {t:"More pages in a document", why:"Density doesn’t depend on how long a document is."},
      {t:"More spelling mistakes", why:"Lexical density isn’t about errors."},
      {t:"More pauses when you read it aloud", why:"Lexical density is about the kinds of words in a clause, not about pauses."}]},
    {id:"w1u1-q14", lesson:"w1u1-l2", level:2, q:"Which sentence is easier to follow because it is less dense?", options:[
      {t:"Staff shortage-related service delays increased complaint numbers.", why:"This sentence packs six nouns into one clause."},
      {t:"Complaint increases resulted from staff shortage service delays.", why:"This sentence is still packed with nouns."},
      {t:"Service delay complaint increases followed staff shortages.", why:"This sentence has a long chain of nouns, and that’s hard to follow."},
      {t:"We had fewer staff, so service slowed and complaints rose.", ok:true, why:"The verbs and short clauses spread the meaning out, so the sentence is easy to follow."}]},
    {id:"w1u1-q15", lesson:"w1u1-l2", level:3, q:"Wen listens to her text read aloud. When she hears “I met them at the place after the thing,” she realizes a stranger couldn’t follow it. What does this show?", options:[
      {t:"The sentence needs more commas", why:"Commas won’t help. A stranger doesn’t know what the words refer to."},
      {t:"The sentence relies on knowledge the reader doesn’t have", ok:true, why:"Only someone who was there knows which place and which thing Wen means."},
      {t:"The sentence is too long", why:"The sentence is short. The problem is that its words are vague."},
      {t:"She should use more formal words", why:"Formal words can be vague too. The sentence needs more exact words."}]},
    {id:"w1u1-q16", lesson:"w1u1-l2", level:2, q:"Which message is best for a busy group chat of neighbors?", options:[
      {t:"“Good morning, everyone. I hope you are all well. I am writing to let you know that I noticed something this morning that may affect some of you.”", why:"The writer never says what the problem is, so many people will scroll past."},
      {t:"“Gate.”", why:"This message is too short. Which gate is it, and what’s wrong with it?"},
      {t:"“Please see the attached report about the gate.”", why:"People in a quick chat don’t want to open a report."},
      {t:"“Heads up: the gate on Oak Lane is stuck open this morning. I’ve called the repair line.”", ok:true, why:"The message starts with the point, and it’s short enough for a chat."}]},

    {id:"w1u1-q17", lesson:"w1u1-l3", level:1, q:"Which stage of the writing process asks “Does the whole text do its job for its reader?”", options:[
      {t:"Proofreading", why:"When you proofread, you only check errors on the surface."},
      {t:"Drafting", why:"When you draft, you put your ideas into sentences."},
      {t:"Sharing", why:"When you share a text, you send it out."},
      {t:"Revising", ok:true, why:"When you revise, you look at the whole text: its purpose, content and order."}]},
    {id:"w1u1-q18", lesson:"w1u1-l3", level:1, q:"Which is a **lower-order concern**?", options:[
      {t:"A typo in a name", ok:true, why:"A typo is an error on the surface, so you fix it while proofreading."},
      {t:"The main point is missing", why:"Without its main point, the text can’t reach its purpose. This is a higher-order concern."},
      {t:"The paragraphs are in a confusing order", why:"The order of the paragraphs affects the whole text, so it’s a higher-order concern."},
      {t:"The text answers the wrong question", why:"If the text answers the wrong question, nothing else can save it. This is the biggest higher-order problem."}]},
    {id:"w1u1-q19", lesson:"w1u1-l3", level:2, q:"Sara spends an hour fixing commas in her first draft. Then she realizes that half of it is off topic. What should she have done?", options:[
      {t:"Fixed the commas faster", why:"Speed isn’t the problem. Sara polished sentences that she now has to delete."},
      {t:"Asked a friend to check the commas a second time", why:"If a friend checks the commas again, half of the draft is still off topic."},
      {t:"Revised the whole text before editing small things", ok:true, why:"Sara should look at the big problems first. Then she won’t polish text that she cuts later."},
      {t:"Fixed commas and content together, line by line", why:"Sara lost the hour because she mixed the stages."}]},
    {id:"w1u1-q20", lesson:"w1u1-l3", level:1, q:"What does it mean that writing is a **recursive** process?", options:[
      {t:"Writers move back to earlier stages when they need to", ok:true, why:"For example, writers go back to planning when a draft shows that something is missing."},
      {t:"Every text must be written twice", why:"Some texts need more drafts than others, and there’s no rule like this."},
      {t:"Writers copy their earlier texts", why:"“Recursive” doesn’t mean that writers copy themselves."},
      {t:"The stages always happen once each, in one fixed order", why:"“Recursive” means the opposite of this."}]},
    {id:"w1u1-q21", lesson:"w1u1-l3", level:2, q:"Which job most needs the full process, with breaks between drafts?", options:[
      {t:"A thank-you text to a friend", why:"A thank-you text is quick, and not much can go wrong."},
      {t:"A reply of “See you at 6” in a chat", why:"A reply like this needs only a few seconds of thought."},
      {t:"An application for a job you want", ok:true, why:"A lot depends on this text, and a stranger will read it. Use every stage."},
      {t:"A shopping list", why:"Only you will read your shopping list."}]},
    {id:"w1u1-q22", lesson:"w1u1-l3", level:2, q:"While drafting, Malik types [check price] and keeps going. Why is this a good idea?", options:[
      {t:"He can keep drafting and check the price later", ok:true, why:"While Malik drafts, he should get his ideas down. He can check the facts later."},
      {t:"Readers like to see notes in square brackets", why:"The note is only for Malik. He must remove it before he shares the text."},
      {t:"Prices don’t matter in a draft or in the final text", why:"Prices do matter, and Malik will check this one later."},
      {t:"It means he won’t need to proofread", why:"Malik still needs to proofread, and he also has to deal with that note."}]},
    {id:"w1u1-q23", lesson:"w1u1-l3", level:1, q:"What is **prewriting**?", options:[
      {t:"Copying a text out by hand", why:"In prewriting, you work on your own ideas. You don’t copy a text."},
      {t:"Writing the title last", why:"You can write the title whenever you like. This isn’t called prewriting."},
      {t:"Planning: reader, purpose, ideas and order", ok:true, why:"Prewriting is everything you do before you write the first sentence of the draft."},
      {t:"Proofreading before you send", why:"Proofreading comes at the end of the process, not at the start."}]},
    {id:"w1u1-q24", lesson:"w1u1-l3", level:3, q:"A coworker gives Keiko feedback: “I don’t understand what you want me to do.” Which stage should Keiko go back to?", options:[
      {t:"Proofreading, to fix the typos and the punctuation", why:"The coworker isn’t confused because of typos."},
      {t:"Sharing: send it again to the same coworker without changes", why:"The coworker didn’t understand the text, so it won’t help to send the same one again."},
      {t:"Revising: make the purpose clear and put the request first", ok:true, why:"The coworker doesn’t know what Keiko wants. An unclear purpose is a higher-order problem."},
      {t:"Editing: make each sentence shorter and simpler to read", why:"If the purpose is unclear, shorter sentences won’t make it clear."}]},

    {id:"w1u1-q25", lesson:"w1u1-l4", level:1, q:"What is **freewriting**?", options:[
      {t:"Writing for free, without pay", why:"The “free” in freewriting isn’t about money."},
      {t:"Writing with no topic, ever", why:"You can choose a topic for a freewrite. This is called focused freewriting."},
      {t:"Copying a text you like", why:"In a freewrite, you write your own words."},
      {t:"Writing without stopping for a set time, without fixing or judging", ok:true, why:"A freewrite helps you find ideas first. You judge them later."}]},
    {id:"w1u1-q26", lesson:"w1u1-l4", level:1, q:"Which list gives the **journalists’ questions**?", options:[
      {t:"Who, what, when, where, why, how", ok:true, why:"These six questions help you find what a reader needs to know."},
      {t:"Plan, draft, revise, edit, share", why:"These are the stages of the writing process."},
      {t:"Reader, purpose, context", why:"These three make up the writing situation."},
      {t:"Title, body, ending", why:"These are the parts of a text."}]},
    {id:"w1u1-q27", lesson:"w1u1-l4", level:2, q:"Ji-woo has a report due, and the task feels too big to start. What would help most?", options:[
      {t:"Wait for a free weekend, then write the whole report in one go", why:"People who wait for a big block of time often start even later."},
      {t:"Write one small part, such as a list of the three findings", ok:true, why:"It’s easy to start a small part, and then the report is on its way."},
      {t:"Read more about report writing first", why:"Reading can become a way to avoid starting."},
      {t:"Reread the task several times until it feels smaller", why:"The task stays the same size, however often Ji-woo reads it. Breaking it into parts makes it smaller."}]},
    {id:"w1u1-q28", lesson:"w1u1-l4", level:2, q:"Which writing routine is most likely to last?", options:[
      {t:"I will write a lot more this year.", why:"This routine has no time, place or length, so it’s hard to follow."},
      {t:"I will write for three hours every evening, starting tonight.", why:"Three hours every evening is too much to keep up for long."},
      {t:"I will write when I feel inspired.", why:"You can’t plan when you’ll feel inspired."},
      {t:"On the bus home, I will write for 10 minutes on my phone.", ok:true, why:"This routine has a trigger, a length and a tool. It’s small enough even for a bad day."}]},
    {id:"w1u1-q29", lesson:"w1u1-l4", level:1, q:"What did Robert Boice call long sessions of writing for many hours at once, after waiting for big blocks of time?", options:[
      {t:"Freewriting", why:"Freewriting is short, and you write without stopping until the time is up."},
      {t:"Binge writing", ok:true, why:"Boice compared these long sessions with brief, regular ones."},
      {t:"Recursive writing", why:"“Recursive” means that writers move back and forth between stages."},
      {t:"Prewriting", why:"Prewriting is the planning you do before a draft."}]},
    {id:"w1u1-q30", lesson:"w1u1-l4", level:2, q:"Esi always stops her writing session at the end of a finished section. Starting the next day is hard. What could help?", options:[
      {t:"Stop where the next step is easy, and note that step", ok:true, why:"If Esi notes an easy next step, she’ll have something clear to do when she starts again."},
      {t:"Write only on days when she has the whole day free", why:"After a long break, it’s even harder to start."},
      {t:"Reread everything she has written before each new session", why:"Rereading everything can take the whole session."},
      {t:"Change her topic every day", why:"With a new topic every day, it’s harder to continue."}]},
    {id:"w1u1-q31", lesson:"w1u1-l4", level:3, q:"Arjun knows his topic well, but when he tries to write, nothing comes. Talking about it with a friend is easy. Which method fits him best?", options:[
      {t:"Writing a detailed outline with numbered points first", why:"An outline is a fine method, but Arjun gets stuck when he writes. Talking is easier for him."},
      {t:"Talking it out into a voice recorder, then writing from it", ok:true, why:"Arjun can already explain his topic to a friend. If he records himself, he has ideas to work with when he writes."},
      {t:"Looking up better words for his topic in a dictionary", why:"Arjun knows his topic well, and he isn’t short of words when he talks."},
      {t:"Waiting until the deadline is very close, so the pressure helps him", why:"Pressure doesn’t help when nothing comes."}]},
    {id:"w1u1-q32", lesson:"w1u1-l4", level:2, q:"Amina writes her first notes in her first language, then writes the final text in English. Is this a reasonable method?", options:[
      {t:"No: notes must always be in the final language", why:"There’s no such rule. Your notes are for you."},
      {t:"Yes: many second-language writers plan this way", ok:true, why:"You can use any language to find ideas and put them in order."},
      {t:"No: it means her English is not good enough yet", why:"Many people plan like this because it’s practical. It doesn’t mean that Amina’s English is bad."},
      {t:"Yes, but only for creative texts such as poems", why:"You can plan any kind of text in this way."}]},

    {id:"w1u1-q33", lesson:"w1u1-l5", level:2, q:"Which detail would help a stranger picture a park most?", options:[
      {t:"It is a peaceful and beautiful place", why:"“Peaceful” and “beautiful” are opinions. The reader can’t see them."},
      {t:"Many people really like going there", why:"This detail is vague. Who likes the park, and why?"},
      {t:"It is one of my favorite places of all, and I go there very often", why:"This tells the stranger how you feel, not what’s in the park."},
      {t:"An old man feeds the ducks by the lake every morning", ok:true, why:"A stranger can picture this, because it names a specific person, an action and a place."}]},
    {id:"w1u1-q34", lesson:"w1u1-l5", level:1, q:"Which is a way to order a description of a place?", options:[
      {t:"Alphabetical order of the details", why:"Alphabetical order doesn’t help a reader move through a place."},
      {t:"Walk through, from the entrance to the back", ok:true, why:"The reader moves through the place in the same way as a visitor."},
      {t:"The order you remembered things in, without a plan", why:"Your memories may jump around, and that can confuse a reader."},
      {t:"Longest sentences first", why:"The length of your sentences has nothing to do with the place."}]},
    {id:"w1u1-q35", lesson:"w1u1-l5", level:3, q:"Rosa’s new text gets a lower grade from a readability formula than the old one did. What can Rosa conclude?", options:[
      {t:"Her new piece is clearer, because the number dropped", why:"The formula counts sentence and word length. It can’t see meaning or details."},
      {t:"Her sentences or words are shorter; she must still judge it as a reader", ok:true, why:"The number only gives Rosa a rough idea. It doesn’t tell her how good the piece is."},
      {t:"Her new piece is worse", why:"A lower readability grade doesn’t mean that a text is worse."},
      {t:"The formula checked her grammar", why:"Readability formulas don’t check grammar."}]},
    {id:"w1u1-q36", lesson:"w1u1-l5", level:2, q:"Nour’s plan says: “Reader: my aunt, who has never been to the lake. Purpose: she will know what to bring for a day there.” Which detail should go into her piece?", options:[
      {t:"The lake is the most beautiful place in the region", why:"This is an opinion, and it doesn’t help the aunt plan her day."},
      {t:"Nour first went there with her class years ago", why:"This is a memory. It doesn’t tell the aunt what to bring."},
      {t:"Many people like to go there in the summer", why:"This detail is vague, and it doesn’t tell the aunt what to bring."},
      {t:"There is no shade on the beach after 11 a.m.", ok:true, why:"This detail is exact and fits the purpose. Now the aunt knows that she needs a hat or an umbrella."}]},
    {id:"w1u1-q37", lesson:"w1u1-l5", level:2, q:"Which ending fits a description whose purpose is “my reader will know what to expect and want to visit”?", options:[
      {t:"“That is all I have to say about the place, so I will stop here.”", why:"This sentence ends the text, but it doesn’t make anyone want to visit."},
      {t:"“In conclusion, the place is nice.”", why:"This ending only repeats a vague opinion."},
      {t:"“Go on a weekday morning, before the tour buses arrive.”", ok:true, why:"A visitor can use this practical advice, so it fits the purpose."},
      {t:"“I hope you liked my text.”", why:"This sentence is about the writer, but the ending should help the reader."}]},
    {id:"w1u1-q38", lesson:"w1u1-l5", level:3, q:"Theo’s new piece is full of exact details, but they jump from the kitchen to the garden to the kitchen again. What should he do while revising?", options:[
      {t:"Choose one order and move the details to fit it", ok:true, why:"With a clear order, the reader always knows where they are."},
      {t:"Cut most of the details so that the piece is shorter", why:"The exact details are the best thing about Theo’s piece."},
      {t:"Fix the spelling and punctuation first", why:"The order is a higher-order concern, so Theo should fix it before spelling and punctuation."},
      {t:"Add more adjectives to the kitchen parts", why:"With more adjectives, the text would still jump between the kitchen and the garden."}]},
    {id:"w1u1-q39", lesson:"w1u1-l5", level:1, q:"After a writing task, you note what you learned. Which sentence is most useful for next time?", options:[
      {t:"“My writing is much better now than it was a month ago.”", why:"This may be true, but it doesn’t say what you should do again."},
      {t:"“I will name my reader before I draft, because it changed my ending.”", ok:true, why:"The writer names a specific action and gives the reason for it."},
      {t:"“Writing is hard.”", why:"This sentence is about a feeling. It isn’t a plan."},
      {t:"“I did the task.”", why:"This sentence doesn’t say what you learned."}]},
    {id:"w1u1-q40", lesson:"w1u1-l5", level:2, q:"Your description is 320 words, but the task asks for 150 to 250. What is the best way to shorten it?", options:[
      {t:"Cut the details that don’t serve your reader and purpose", ok:true, why:"Keep what matters for your reader, and cut the rest."},
      {t:"Shorten every sentence by a word or two", why:"You’d lose a few words but keep everything that doesn’t help the reader."},
      {t:"Delete the whole last paragraph, whatever it happens to say", why:"The last paragraph may be your ending, so don’t cut it without looking."},
      {t:"Leave it long: the word limit is only a guide", why:"The task asks for 150 to 250 words, and you have 320. Choose what matters most."}]}
  ],
  cpBank:[
    {id:"w1u1-cp01", lesson:"w1u1-l1", level:2, q:"Sofia’s message says, “The class is moved.” Her reader joined the class yesterday. What is missing?", options:[
      {t:"Which class, and when and where it is now", ok:true, why:"Regular members may know these facts already, but a new reader doesn’t."},
      {t:"A more formal greeting and a polite closing line", why:"The reader can manage without a formal greeting. Something more important is missing."},
      {t:"An apology for the trouble the change may cause", why:"An apology is nice, but the reader needs the facts first."},
      {t:"Her full name and her job title at the school", why:"The reader needs the details of the class more than Sofia’s job title."}]},
    {id:"w1u1-cp02", lesson:"w1u1-l1", level:2, q:"Which sentence is a purpose sentence?", options:[
      {t:"This email is about the order I placed with your store last week.", why:"This sentence names the topic. It doesn’t say what the reader should do."},
      {t:"After reading this, the store will replace my broken lamp.", ok:true, why:"This sentence says what the reader will do."},
      {t:"I am writing because I have a problem with something I bought.", why:"This sentence doesn’t say what should happen."},
      {t:"My order number is 4471, and it arrived on Monday.", why:"These facts are useful, but they don’t say what the store should do."}]},
    {id:"w1u1-cp03", lesson:"w1u1-l1", level:3, q:"A sign at a busy bus stop says: “Please be advised that due to ongoing road maintenance activities, this stop has been temporarily relocated.” What fits the context better?", options:[
      {t:"The same sentence, printed in much bigger letters", why:"With bigger letters, the sign still doesn’t say where the stop is now."},
      {t:"A longer explanation of why the road work is needed", why:"Readers don’t need more background. They need to know where to go."},
      {t:"“Sorry for any trouble!” added at the end", why:"An apology doesn’t help people who still don’t know where the bus stops."},
      {t:"“Stop moved to Market Street until June 30.”", ok:true, why:"People can read this sign in seconds. It tells them where the stop is and until when."}]},
    {id:"w1u1-cp04", lesson:"w1u1-l2", level:1, q:"Which is an advantage that a **reader** has over a **listener**?", options:[
      {t:"They can reread at their own speed", ok:true, why:"Written words stay on the page, so a reader can go back to them."},
      {t:"They can see the writer’s face and gestures", why:"Readers don’t see the writer."},
      {t:"They can ask the writer questions at once", why:"Listeners can ask questions right away, but readers can’t."},
      {t:"They can hear the writer’s tone of voice", why:"A reader can’t hear the writer’s voice."}]},
    {id:"w1u1-cp05", lesson:"w1u1-l2", level:2, q:"Which reply is warmest without being long? (The friend asked, “Can you help me move a sofa on Saturday?”)", options:[
      {t:"“I suppose so, if nobody else can do it.”", why:"This reply sounds unwilling."},
      {t:"“Yes.”", why:"“Yes” is clear, but it may sound cold, and it gives no next step."},
      {t:"“Sure! What time do you need me?”", ok:true, why:"The reply gives a warm yes and asks a practical question."},
      {t:"“OK, I have received your message about Saturday.”", why:"This sounds like a reply from an office, and it doesn’t say yes."}]},
    {id:"w1u1-cp06", lesson:"w1u1-l2", level:2, q:"Which text must stand alone the most?", options:[
      {t:"A chat with your sister while you are both at home", why:"You and your sister share the situation, so you can leave things out."},
      {t:"A note you leave on the fridge for your roommate", why:"Your roommate already knows a lot about the situation."},
      {t:"A printed report that people will read next year", ok:true, why:"People who read the report next year can’t ask you, so they need everything in the text."},
      {t:"A voice call with a coworker about today’s plan", why:"On a call, you can explain things as you go."}]},
    {id:"w1u1-cp07", lesson:"w1u1-l3", level:1, q:"Which pair is in the right order for most texts?", options:[
      {t:"Proofread, then revise", why:"If you proofread first, you may waste time on text that you cut later."},
      {t:"Share, then draft", why:"You need a draft before you can share it."},
      {t:"Edit, then plan", why:"You plan before you draft and edit."},
      {t:"Revise, then edit", ok:true, why:"Make the big changes to the whole text first. After that, work on the sentences and words."}]},
    {id:"w1u1-cp08", lesson:"w1u1-l3", level:2, q:"Which problem should you fix while **revising**?", options:[
      {t:"The request comes last instead of first", ok:true, why:"Moving the request changes the order of the text, and this is a higher-order concern."},
      {t:"Two names in the email are misspelled", why:"You fix misspelled names while proofreading."},
      {t:"A date is written in the wrong format", why:"You fix the format of a date while proofreading or editing."},
      {t:"There is an extra space after one period", why:"You fix extra spaces while proofreading."}]},
    {id:"w1u1-cp09", lesson:"w1u1-l3", level:3, q:"After sharing a draft, Oskar hears: “Your second section says the opposite of your first.” What should he do?", options:[
      {t:"Proofread the second section for typos", why:"Even without typos, the two sections would still say opposite things."},
      {t:"Go back and revise the content and order", ok:true, why:"A contradiction is a higher-order problem, so Oskar needs to go back to an earlier stage."},
      {t:"Send the same draft to another reader for a second opinion", why:"Oskar already knows what the problem is, so a second opinion isn’t needed now."},
      {t:"Edit the sentences in the second section to be shorter", why:"Shorter sentences can still say the opposite of the first section."}]},
    {id:"w1u1-cp10", lesson:"w1u1-l4", level:2, q:"Talia wants to write a notice but doesn’t know what readers need. Which method fits best?", options:[
      {t:"Editing her first sentence until it is perfect", why:"If Talia polishes one sentence, she still won’t know what readers need."},
      {t:"Waiting until the notice feels easier to write", why:"If Talia waits, she won’t find the facts."},
      {t:"Planning a writing routine for next week", why:"A routine helps her start, but it doesn’t tell her what to put in this notice."},
      {t:"Answering who, what, when, where, why and how", ok:true, why:"The journalists’ questions help Talia find what readers need to know."}]},
    {id:"w1u1-cp11", lesson:"w1u1-l4", level:2, q:"Which rule belongs to **freewriting**?", options:[
      {t:"Fix every mistake as soon as you notice it", why:"In a freewrite, you don’t fix mistakes as you go."},
      {t:"Write only complete sentences with correct grammar", why:"A freewrite can be messy, so your sentences don’t have to be complete."},
      {t:"Keep going without stopping until time is up", ok:true, why:"You keep going so that you find ideas first. You can judge them later."},
      {t:"Show it to a reader right away for feedback", why:"A freewrite is usually only for you."}]},
    {id:"w1u1-cp12", lesson:"w1u1-l5", level:2, q:"What does a readability formula such as Flesch–Kincaid measure?", options:[
      {t:"Whether the facts in the text are correct", why:"The formula can’t check whether facts are right."},
      {t:"Sentence length and syllables per word", ok:true, why:"The formula counts only these two things. It gives you a rough idea, not a quality score."},
      {t:"Whether the reader will like the text", why:"The formula knows nothing about the reader."},
      {t:"Whether the order of ideas is clear", why:"The formula can’t see the order of your ideas."}]}
  ],
  codex:[
    {id:"writing-situation", title:"The writing situation: reader, purpose and context", aka:["audience and purpose","rhetorical situation","who am I writing for"], tags:["writing","planning","reader"], summary:"Who reads a text, what it should do and where it is read: the three things to decide before you write.",
      levels:{
        starter:["Every text is written for someone, to do something, in some place and time. These three things are the **writing situation**: the **reader**, the **purpose** and the **context**.","When you talk, you can see your listener and change what you say. When you write, you have to imagine the reader. Ask: What do they already know? What do they need? How will they read: quickly on a phone, or carefully at a desk?","Then finish this sentence: “After reading this, my reader will…” The answer tells you what to put first. If you want neighbors to store water before the water goes off, the date and time go at the top, before any background.",{key:"Before you write: Who reads it? What should it do? Where and how will they read it?"}],
        builder:["**Main and second readers.** Many texts have a main reader and a second reader who reads it later or second-hand: a manager who gets a forwarded email, or a lawyer who reads a complaint a year later. Write so the second reader can follow too: explain project names, give full dates, and say who “we” are. The US *Federal Plain Language Guidelines* advise addressing separate audiences separately when their needs differ (Section I.b).","**Purposes.** Most texts have one main purpose: to inform, ask, persuade, record, connect or entertain. A text with two purposes (for example, a notice that is also an advertisement) often does both badly. Choose the main one and put it first.","**Context.** Context includes the place, the time, the device, the reader’s mood, the channel and the relationship. The same facts need a different shape in a chat, a sign and a report.","**Genre.** Readers expect familiar shapes: a recipe lists ingredients first; a notice gives what, when and where near the top. Using the expected shape helps readers find things."],
        pro:["**The curse of knowledge.** Writers know their own topic, so they find it hard to imagine a reader who doesn’t. The result is missing steps, undefined names and words such as “the usual” or “the thing.” A practical fix is to imagine a specific reader who knows less than you, or to ask a real person from the audience to read the draft.","**Plain-language guidance.** The *Federal Plain Language Guidelines* (2011) open with “Think about your audience,” and Digital.gov’s plain language guide (2025) calls writing for your audience the first rule of plain language. The UK government’s “Writing to GOV.UK standards” makes the same point and gives literacy figures: for example, it reports that 1 in 6 adults in England have very poor literacy skills. Many readers are in a hurry, stressed or reading in a second language.","**A situation card.** For texts that matter, write a short card before you draft: reader, what they know, what they need, purpose sentence, genre, context. It is quick to write and often prevents a second round of emails."]},
      related:["writing-vs-speaking","writing-process","purpose-and-audience","curse-of-knowledge-explaining"],
      read:[{book:"wfs", where:"Chapter 6, Section 6.1 “Purpose, Audience, Tone, and Content”"},{book:"fplg", where:"Section I “Think about your audience”"}],
      sources:[{t:"Digital.gov: Principles of plain language", url:"https://digital.gov/guides/plain-language/principles"},{t:"Federal Plain Language Guidelines (2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/wp-content/uploads/2025/12/FederalPLGuidelines.pdf"},{t:"Writing to GOV.UK standards: Use clear language", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"}],
      checked:"2026-12"},
    {id:"writing-vs-speaking", title:"How writing differs from speaking", aka:["written vs spoken","cold reader test","tone in writing"], tags:["writing","speaking","tone"], summary:"What a reader loses when the writer is not there, what the reader gains, and how to write texts that stand alone.",
      levels:{
        starter:["When you talk, the listener sees your face, hears your voice and can ask “Which one?” When you write, the reader has only your words. They can’t ask, and you can’t see their confusion.","So a written text should **stand alone**: it should make sense without you there to explain. Try the **cold reader test**: imagine someone reading your message next week with no other information. Do they know who, what, when, where and what to do?","Writing also gains something. Readers can reread, skim and read at their own speed. Writers can plan, delete and try again."],
        builder:["**Tone without a voice.** In speech, the voice carries feeling. In writing, readers supply a tone, and short messages such as “Fine.” or “Noted.” can sound colder than intended. In a 2005 study, Justin Kruger and colleagues found that email writers expected readers to recognize their tone much more often than readers did. Add a reason, a next step, and “please” or “thanks” where they fit.","**From talk to text.** A typed-out voice message keeps the fillers (“so, um”) and loses the shared situation (“the thing,” “the usual place”). To turn talk into text, name things, add dates, times and places, and cut the fillers.","**A scale, not two boxes.** Chat is written conversation, close to talk: short lines and emoji are normal. Emails, notices and reports must explain more and more by themselves."],
        pro:["**Density.** Written English often packs more content words into each clause than speech. The linguist Michael Halliday described this as higher lexical density (*Spoken and Written Language*, 1985). Dense noun phrases (“staff shortage-related service delays”) save space but slow readers down; rewriting them with verbs and clauses (“we had fewer staff, so service was slower”) usually helps.","**Reading aloud as a check.** Listening to your text, read by you or by a computer voice, helps you hear it as a stranger would. A computer voice reads vague words as smoothly as exact ones, so it won’t find them for you, but hearing only the words makes you notice where a stranger would need to ask a question. It also catches missing words that the eye skips.","**Not “write as you speak.”** Advice to write as you speak is half true. Use everyday words and a natural tone, but add what your voice and the shared situation would have given, and cut what only works out loud."]},
      related:["writing-situation","spoken-and-written-english","writing-for-the-ear","channels-and-register"],
      read:[{book:"bcs", where:"Chapter 4, “Oral versus Written Communication”"}],
      sources:[{t:"Federal Plain Language Guidelines (2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/wp-content/uploads/2025/12/FederalPLGuidelines.pdf"},{t:"APA Monitor (2006): Kruger and Epley on email tone (JPSP, 2005)", url:"https://www.apa.org/monitor/feb06/egos"}],
      checked:"2026-12"},
    {id:"writing-process", title:"The writing process: plan, draft, revise, edit, share", aka:["stages of writing","revising vs editing","higher-order concerns"], tags:["writing","process","revision"], summary:"The stages most texts go through, why writers loop back between them, and how much process each job needs.",
      levels:{
        starter:["Most writing goes through five stages: **plan** (reader, purpose, ideas, order), **draft** (get it into sentences), **revise** (does the whole text work?), **edit and proofread** (sentences, words, errors) and **share** (send, post or print).","Writers don’t move through the stages once, in a line. They go back: a draft shows a gap, so they plan again; feedback shows a problem, so they revise. This is normal.","Each stage asks a different question, so don’t mix them up. If you fix commas while you are still finding ideas, you may polish sentences you later delete."],
        builder:["**Revise before you edit.** Revising deals with **higher-order concerns**: purpose, content and order. Editing and proofreading deal with **lower-order concerns**: sentence length, word choice, typos, names, dates. Fix the big things first.","**First drafts are rough.** Write fast; put notes in square brackets ([check date]) instead of stopping. The myth that good writers get it right the first time makes many people afraid to start.","**Match the process to the job.** A chat message needs seconds. An email to a stranger needs one careful reread. A job application or report needs every stage, with breaks between drafts so you can read as a stranger."],
        pro:["**Research.** Linda Flower and John Hayes’s 1981 article “A Cognitive Process Theory of Writing” (*College Composition and Communication*) described writing as planning, translating ideas into words and reviewing, processes that writers move between again and again, rather than fixed stages. Nancy Sommers’s 1980 study of revision reported that the student writers she studied mostly changed words, while experienced adult writers made changes at every level, including adding, cutting and moving ideas.","**Feedback.** Sharing a draft with a trusted reader before the final version is part of the process. Ask a specific question (“Is the request clear?”) rather than “Is it good?” Feedback often sends you back to revise.","**Tools.** Spell checkers and text checks help with lower-order concerns. They can’t tell whether a text does its job for its reader. Unit 6 covers revising, editing and writing tools in more depth."]},
      related:["writing-situation","getting-started-writing","editing-proofreading","revision-feedback"],
      read:[{book:"wfs", where:"Chapter 8, Sections 8.1–8.4"},{book:"twe2", where:"Section 1.3 “Technical Writing Moves and Processes”"}],
      sources:[{t:"Writing for Success (University of Minnesota Libraries, 2015)", url:"https://open.lib.umn.edu/writingforsuccess/"},{t:"Technical Writing Essentials, expanded 2nd edition (2026)", url:"https://pressbooks.bccampus.ca/technicalwriting2ed/"},{t:"Nancy Sommers, “Revision Strategies of Student Writers and Experienced Adult Writers,” College Composition and Communication 31(4), 1980", url:"https://www.jstor.org/stable/356588"}],
      checked:"2026-12"},
    {id:"getting-started-writing", title:"Getting started: freewriting, lists and questions", aka:["prewriting methods","writer’s block","blank page"], tags:["writing","ideas","prewriting"], summary:"Ways to find ideas before you draft, and how to match a fix to the reason you are stuck.",
      levels:{
        starter:["A blank page is hard because finding ideas and judging them happen at the same time. The methods below separate the two.","**Freewriting:** write without stopping for a set time, often five or ten minutes. Don’t fix or delete. Then mark the best sentence and start from there.","**Listing:** write every idea, one per line. **Journalists’ questions:** answer who, what, when, where, why and how. **Mind map:** put the topic in the middle and ideas on branches. **Talking it out:** explain the topic aloud, then write down what you said."],
        builder:["**Match the fix to the cause.** If the first sentence must be perfect, write a bad one on purpose. If you don’t know what you think, freewrite. If the task is too big, write one small part. If you lack material, stop and gather it. If you keep rewriting the opening, type [opening here] and move on.","**Focused freewriting** stays on one question, such as “What do I notice at the bus station?” It often finds exact details that a careful first draft misses.","**Second-language writers** can plan, list or freewrite in any language, then write the text in English with the notes beside them."],
        pro:["**Origins.** The writing teacher Peter Elbow made freewriting popular in the 1970s, mainly through his book *Writing Without Teachers* (1973). Listing, questioning and mapping appear in most writing textbooks as “prewriting” methods.","**Writer’s block.** People use the term when someone wants to write but can’t, for a long time. Everyday stuck moments are usually shorter and have ordinary causes: perfectionism, an unclear purpose, a task that is too big, missing material or tiredness.","**Questions find gaps.** Answering the journalists’ questions from your facts shows what is missing. Mark the gaps with “?” and find the answers before you draft."]},
      related:["writing-process","writing-habits","writing-situation"],
      read:[{book:"wordcrw", where:"Part 2, “Prewriting—Generating Ideas”"}],
      sources:[{t:"The Word on College Reading and Writing: Prewriting—Generating Ideas", url:"https://openoregon.pressbooks.pub/wrd/?p=154"},{t:"UMass Amherst: In memoriam, Peter Elbow", url:"https://www.umass.edu/news/article/memoriam-peter-elbow"}],
      checked:"2026-12"},
    {id:"writing-habits", title:"Writing habits and routines", aka:["writing routine","binge writing","daily writing"], tags:["writing","habits"], summary:"How small, regular writing sessions make starting easier, and how to plan a routine you can keep.",
      levels:{
        starter:["Starting is easier when writing is a habit. A **writing routine** says when, where and how long you write.","Keep it small enough to do on a bad day: 10 or 15 minutes, or 100 words. Write it as one sentence: “When I finish breakfast on weekdays, I will write for 15 minutes at the kitchen table.”","Stop where the next step is easy, and write that step as a note. Tomorrow you start with it."],
        builder:["**Brief and regular.** The psychologist Robert Boice studied new university teachers in the 1980s and 1990s. He reported that those who wrote in brief, regular sessions produced more and felt less depressed than those who waited for big blocks of time and then wrote in long sessions, which he called **binge writing**.","**A trigger.** Linking writing to something you already do (breakfast, the train home) makes the habit easier to keep than a plan to “write more.”","**A record.** Note the date and how many minutes or words you wrote. A growing record is encouraging, and it shows you what really happens."],
        pro:["**Not one right schedule.** Later studies of academic writers, such as Helen Sword’s (2016, 2017), suggest that successful writers use many different routines, and not all of them write every day. What helps most seems to be regular contact with the work and a routine that fits your life.","**Protecting the time.** Choose a time when interruptions are rare. Turn off notifications for the session. A short session that happens is worth more than a long one that doesn’t.","**Stopping rules.** Many writers stop in the middle of an idea and leave a note such as “Next: describe the fish stalls.” Starting the next session is then a small step, not a blank page."]},
      related:["getting-started-writing","writing-process"],
      read:[{book:"wordcrw", where:"Part 2, “Dealing with Obstacles and Developing Good Habits”"}],
      sources:[{t:"The Word on College Reading and Writing (Open Oregon Educational Resources)", url:"https://openoregon.pressbooks.pub/wrd/"},{t:"Helen Sword, “‘Write every day!’: a mantra dismantled,” International Journal for Academic Development 21(4), 2016", url:"https://www.research.ucsb.edu/sites/default/files/RD/docs/Write-every-day-a-mantra-dismantled.pdf"}],
      checked:"2026-12"}
  ],
  terms:[
    {id:"writing-situation", term:"Writing situation", def:"The reader, the purpose and the context of a text: the three things that shape it before you choose any words.", codex:"writing-situation"},
    {id:"primary-reader", term:"Main reader", def:"The person or group a text is written for first. Name them before you write.", codex:"writing-situation"},
    {id:"secondary-reader", term:"Second reader", def:"Someone who reads a text later or second-hand, such as a manager who gets a forwarded email.", codex:"writing-situation"},
    {id:"writing-purpose", term:"Purpose (of a text)", def:"What a text should do: inform, ask, persuade, record, connect or entertain. Test it with “After reading this, my reader will…”", codex:"writing-situation"},
    {id:"writing-context", term:"Context (of a text)", def:"Everything around the reading: place, time, device, the reader’s mood, the channel and the relationship.", codex:"writing-situation"},
    {id:"text-genre", term:"Genre", def:"A kind of text with a familiar purpose and shape, such as a recipe, a notice or a review. Readers know where to look in it.", codex:"writing-situation"},
    {id:"stand-alone-text", term:"Stand-alone text", def:"A text that makes sense without the writer there to explain. It answers who, what, when, where and what to do.", codex:"writing-vs-speaking"},
    {id:"written-conversation", term:"Written conversation", def:"Quick, back-and-forth writing such as chat, which is close to talk. Short lines and half sentences are normal there.", codex:"writing-vs-speaking"},
    {id:"lexical-density", term:"Lexical density", def:"How many content words (such as nouns, main verbs and adjectives) a text packs into each clause. Writing is usually denser than speech.", codex:"writing-vs-speaking"},
    {id:"writing-process", term:"Writing process", def:"The stages most texts go through: plan, draft, revise, edit and proofread, and share. Writers move back and forth between them.", codex:"writing-process"},
    {id:"prewriting", term:"Prewriting", def:"Everything before the first draft: thinking about the reader and purpose, finding ideas and choosing an order.", codex:"writing-process"},
    {id:"drafting", term:"Drafting", def:"Turning a plan into sentences, quickly, without stopping to fix small things.", codex:"writing-process"},
    {id:"first-draft", term:"First draft", def:"The first full version of a text. It is meant to be rough; its job is to give you something to improve.", codex:"writing-process"},
    {id:"revising", term:"Revising", def:"Looking again at a whole text: does it do its job for its reader? It deals with purpose, content and order.", codex:"writing-process"},
    {id:"recursive-writing", term:"Recursive process", def:"A process in which you go back to earlier stages when you need to, instead of doing each stage once, in order.", codex:"writing-process"},
    {id:"higher-order-concerns", term:"Higher-order concerns", def:"The big things that decide whether a text works: purpose, content and order. Fix them while revising, before small things.", codex:"writing-process"},
    {id:"lower-order-concerns", term:"Lower-order concerns", def:"Sentence-level and surface matters: word choice, sentence length, spelling, punctuation, names and dates. Fix them last.", codex:"writing-process"},
    {id:"freewriting", term:"Freewriting", def:"Writing without stopping for a set time, without fixing or judging, to find ideas.", codex:"getting-started-writing"},
    {id:"focused-freewriting", term:"Focused freewriting", def:"Freewriting that stays on one topic or question, such as one place or one problem.", codex:"getting-started-writing"},
    {id:"listing-ideas", term:"Listing", def:"Writing every idea about a topic, one per line, as fast as you can, before you choose and order them.", codex:"getting-started-writing"},
    {id:"journalists-questions", term:"Journalists’ questions", def:"Who, what, when, where, why and how: six questions that find what a reader needs to know.", codex:"getting-started-writing"},
    {id:"writers-block", term:"Writer’s block", def:"A long period when a person wants to write but can’t. Everyday stuck moments are usually shorter and have ordinary causes.", codex:"getting-started-writing"},
    {id:"writing-routine", term:"Writing routine", def:"A plan for when, where and how long you write, small enough to keep on a bad day.", codex:"writing-habits"},
    {id:"binge-writing", term:"Binge writing", def:"Waiting for a big block of time and then writing for many hours at once. Robert Boice compared it with brief, regular sessions.", codex:"writing-habits"}
  ]
});
