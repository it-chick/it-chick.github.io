/* Working with AI · Unit 1 · What AI is good at, and where it goes wrong */
ICA.addUnit({
  id:"t5u1", track:"t5", n:1, title:"What AI is good at, and where it goes wrong", icon:"🔮",
  blurb:"Start here, even if you have never used an AI tool. You learn what these tools really produce, which jobs they do well, and four ways in which they go wrong. You meet the “yes-man” problem, and you practice choosing between AI, a search, a spreadsheet and a person. No account needed: every example is printed in the lesson.",
  goals:[
    "Explain in plain words how an AI tool produces an answer, and why good style isn’t proof",
    "Recognize tasks that are a good fit for AI, and tasks that aren’t",
    "Notice invented facts, math slips, old information and missing context",
    "Ask neutral questions, so that a tool doesn’t simply agree with you",
    "Choose between AI, a search, a spreadsheet and a person"
  ],
  read:[
    {book:"wss", where:"Section 15.7 “New Developments: The Role of Artificial Intelligence”", note:"A short introduction to AI in office software."},
    {book:"nistgai", where:"Sections 2.2 “Confabulation” and 2.7 “Human-AI Configuration”", note:"Two of the twelve risks that the US standards institute describes. Written for organizations."}
  ],
  checkpoint:["t5u1-q02","t5u1-q04","t5u1-q05","t5u1-q08","t5u1-q10","t5u1-q12","t5u1-q15","t5u1-q17","t5u1-q20","t5u1-q23","t5u1-q27","t5u1-q30"],
  cpBank:[
    {id:"t5u1-cp01", lesson:"t5u1-l1", level:1, q:"Someone tells a chat tool about a bad day. It answers, “That sounds really hard.” What does this reply show?", options:[
      {t:"The tool felt sorry for this person", why:"The tool has no feelings. It wrote words that fit the message."},
      {t:"A person at the company is reading the messages", why:"The story gives no sign of a person reading along. A tool can easily write kind words by itself."},
      {t:"These words often follow a message like this one", ok:true, why:"The tool wrote a sentence that often comes next in a chat like this. It may be nice to read, but it doesn’t prove that the tool understood."},
      {t:"The tool has learned what this user is like as a person", why:"A common, kind sentence like this could go to anybody, so it doesn’t show that the tool knows this person."}]},
    {id:"t5u1-cp02", lesson:"t5u1-l2", level:1, q:"Which task has all four signs of a good job for AI?", options:[
      {t:"Rewriting your own club announcement in a friendlier tone", ok:true, why:"This job is about words, and many versions would be fine. You can judge the result yourself, and a mistake is easy to fix."},
      {t:"Working out how much each of 43 members owes this year", why:"The amounts have to be exactly right, so use a spreadsheet for this."},
      {t:"Finding out when the swimming pool opens tomorrow", why:"This question has one correct answer, and the pool itself publishes it."},
      {t:"Checking a legal letter in a language you don’t read", why:"You couldn’t judge the result in a language you don’t read, and a mistake could be costly."}]},
    {id:"t5u1-cp03", lesson:"t5u1-l3", level:1, q:"An AI tool without a web search is asked for a country’s current passport fee. Why might its answer be wrong, even if it was once right?", options:[
      {t:"Passport fees are secret, so the tool isn’t allowed to show them", why:"Passport fees are public. The government lists them on its own page."},
      {t:"The tool rounds every price to a whole number", why:"AI tools have no rule like that. The fee may be wrong because time has passed."},
      {t:"Governments block AI tools from learning about fees", why:"The training text can include old fees, but they may be out of date."},
      {t:"The fee may have changed after its training text was collected", ok:true, why:"The tool’s training text ends at a certain point, called the training cutoff. For a current fee, look at the official page."}]},
    {id:"t5u1-cp04", lesson:"t5u1-l1", level:2, q:"A volunteer asked for “a sign for our repair café on Saturday.” The draft says: “Saturday, 10 a.m. to 2 p.m., bring your broken toaster!” The volunteer gave no hours. What is the most likely reason for “10 a.m. to 2 p.m.”?", options:[
      {t:"The tool looked in the volunteer’s calendar", why:"The story doesn’t say that the tool could open a calendar. The request gave only the day."},
      {t:"These are common hours for an event like this", ok:true, why:"Nobody gave the hours, so the tool filled the gap with likely ones. The volunteer must check or replace them."},
      {t:"Repair cafés must follow standard opening hours", why:"Repair cafés don’t have to follow standard hours. Each group chooses its own."},
      {t:"The tool made a joke, like the one about the toaster", why:"These hours look normal, so the tool probably filled them in as a typical detail."}]},
    {id:"t5u1-cp05", lesson:"t5u1-l3", level:2, q:"A gardener asks for the cost of 6 plants at 4.50 and 2 bags of soil at 7.25. The answer lists 27.00 and 14.50, and then “Total: 43.50”. What went wrong?", options:[
      {t:"The price of the plants was multiplied wrongly", why:"6 × 4.50 is 27.00, so the line for the plants is right."},
      {t:"The price of the soil was multiplied wrongly", why:"2 × 7.25 is 14.50, so the line for the soil is right too."},
      {t:"The two correct lines were added wrongly", ok:true, why:"27.00 + 14.50 is 41.50, not 43.50. Only the total is wrong."},
      {t:"The tool used an old price for the plants", why:"The gardener gave the prices, and the tool used them correctly in the line for the plants."}]},
    {id:"t5u1-cp06", lesson:"t5u1-l4", level:2, q:"Which question is most likely to bring a restaurant owner useful criticism of a new menu?", options:[
      {t:"“Which dishes on this menu might confuse a first-time guest, and why?”", ok:true, why:"This question asks for specific problems, and it doesn’t show what the owner hopes to hear."},
      {t:"“This menu is much better than our old one, don’t you think?”", why:"This question tells the tool which answer the owner wants to hear."},
      {t:"“Why will guests love this menu?”", why:"This question only leaves room for good news."},
      {t:"“Can you confirm that my menu is ready to print?”", why:"This question asks for a yes, and the tool may just give one."}]},
    {id:"t5u1-cp07", lesson:"t5u1-l5", level:2, q:"You are organizing a school trip. Which part should you give to an AI assistant first?", options:[
      {t:"Deciding whether a child with a broken arm can come", why:"The family, the school and perhaps a doctor have to decide this together."},
      {t:"Turning your own notes into a packing list for families", ok:true, why:"The facts come from your own notes, so you can compare the finished list with them."},
      {t:"Checking when the last bus leaves on that day", why:"You’ll find the correct, current time on the bus company’s page."},
      {t:"Working out the exact price for each family", why:"Use a spreadsheet for this. It gives an exact result that you can check."}]},
    {id:"t5u1-cp08", lesson:"t5u1-l3", level:2, q:"An assistant writes a beautiful explanation of how solar panels work. Next, you ask for the number of panels on your town hall. What should you expect?", options:[
      {t:"A correct number, because the tool has just shown that it is an expert", why:"Solar panels are a common topic, so a good explanation doesn’t show that the tool knows a rare local fact."},
      {t:"No answer at all, because AI tools can’t write numbers", why:"AI tools can easily write numbers. You just don’t know whether the numbers are true."},
      {t:"A correct number, if you ask the question politely", why:"It’s nice to be polite, but that doesn’t give the tool facts it doesn’t have."},
      {t:"Possibly an invented number, written in the same confident style", ok:true, why:"There’s little text about one single building, so the tool may guess. Ask the town hall."}]},
    {id:"t5u1-cp09", lesson:"t5u1-l4", level:3, q:"You ask, “My sister was rude at dinner, wasn’t she?” The tool agrees and lists reasons. You feel better and plan an angry message. Which two problems from this unit are at work?", options:[
      {t:"A math slip and a training cutoff", why:"The answer has no numbers in it, and nothing in it depends on a date."},
      {t:"A training cutoff and an invented quote", why:"The answer isn’t out of date, and it doesn’t quote anyone."},
      {t:"An agreeing answer and missing context", ok:true, why:"Your question asked for a yes, and the tool never heard your sister’s side of the story."},
      {t:"A filled-in address and a math slip", why:"There’s no address in this story, and nobody had to add anything up."}]},
    {id:"t5u1-cp10", lesson:"t5u1-l2", level:3, q:"A manager leads a team of customer advisers and reads that an AI tool raised results by 15% on average in one study. Which plan uses the study best?", options:[
      {t:"Give the tool only to the most experienced advisers, because they will gain the most", why:"In the study, the most experienced workers gained little, and their quality even dropped a little."},
      {t:"Promise the owner a 15% rise for every adviser by next month", why:"The 15% is an average from one study. It doesn’t promise the same rise for each person on another team."},
      {t:"Try it with newer advisers, compare results, and ask the experts what the tool gets wrong", ok:true, why:"The study found the biggest gains for newer advisers, so it makes sense to start with them. The manager also checks the results in their own team."},
      {t:"Wait until a study finds that all groups of workers gain exactly the same amount", why:"Different groups rarely gain the same amount. The manager would learn more from a small test than from waiting."}]},
    {id:"t5u1-cp11", lesson:"t5u1-l5", level:3, q:"You ask an AI search tool which of two apartments is closer to the station. It gives a quick, clear answer. The choice is important to you. What does the car study suggest you should do?", options:[
      {t:"Accept it, because AI search was right on the easy questions", why:"The answer doesn’t show whether your question is an easy one or a tricky one."},
      {t:"Ask again in other words, and check both distances on a map", ok:true, why:"In the study, everyone who asked four or more questions got the tricky one right. The map also gives you a separate source."},
      {t:"Rate the tool’s reliability first, and trust it if the rating is high", why:"In the study, people gave the tool good ratings even when it had misled them."},
      {t:"Avoid AI search, because it was wrong more often on every question", why:"AI search was about as good as ordinary search on four of the five questions."}]},
    {id:"t5u1-cp12", lesson:"t5u1-l4", level:3, q:"A tool says a museum was founded in 1931. A visitor types, “No, it was 1913.” The tool answers, “You’re right, it was 1913. Sorry for the confusion!” What can the visitor conclude?", options:[
      {t:"The museum was founded in 1913, because the tool checked and agreed", why:"The tool may only agree because the visitor objected. Its answer doesn’t show that it checked anything."},
      {t:"The museum was founded in 1931, because the first answer came before anyone influenced it", why:"Nobody checked the first answer either, so it could also be wrong."},
      {t:"The tool has now learned the correct year and will give it to everyone", why:"One chat like this doesn’t correct the tool for everyone, and 1913 may be wrong too."},
      {t:"Only a source outside the chat can settle it, such as the museum’s page", ok:true, why:"The tool gave two different years and no evidence for either. Its confident tone and its apology don’t prove anything."}]}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"t5u1-l1", title:"Predicting patterns, not understanding", minutes:55,
   hook:{q:"In the mid-1960s, a secretary at a US university asked her boss to leave the room. She wanted to have a private conversation. Who was she talking to?", options:["A doctor on the telephone","A newspaper reporter","A computer program that her boss had written","A colleague with a personal problem"], answer:2,
     reveal:"**A computer program that her boss had written.** Her boss was Joseph Weizenbaum of the Massachusetts Institute of Technology (MIT). The program was called ELIZA, and it is often called the first chatbot. She had watched him build it for months, so she knew it was only a program. The conversation still felt private. This lesson explains why, and what it teaches us about the AI tools we use today."},
   goals:[
     "Explain in plain words how an AI chat tool produces an answer",
     "Say why a fluent, friendly answer isn’t proof of understanding",
     "Separate the details you gave a tool from the details it filled in"
   ],
   learn:[
    {h:"The secretary who wanted privacy", body:[
      {lead:"Between 1964 and 1966, Joseph Weizenbaum wrote a program that could hold a typed conversation in English. He named it ELIZA."},
      "In its best-known role, ELIZA answered like a therapist. You typed a sentence on an electric typewriter, and a reply came back on paper. Often it turned your own words into a question.",
      "Weizenbaum invited students and colleagues to try it. Many of them began to tell it about their personal problems. He explained that the program understood nothing, but the feeling didn’t go away. Even his own secretary asked him to leave the room so that she could talk to it alone.",
      "This worried Weizenbaum for the rest of his career. In 1976 he published a book about it, *Computer Power and Human Reason*. Sensible people, he saw, could feel understood by a very simple program.",
      {tip:"Is all of this new to you? You are in the right place. An AI tool, or [[ai-assistant|AI assistant]], is a program that you write to in ordinary language. Your message is called a *request*, or a *prompt*. The text that comes back is the *answer*. You don’t need an account for any lesson in this track, because every example is printed on the page."},
      "How simple was ELIZA? Let’s look inside."
    ]},
    {h:"How ELIZA did it", body:[
      "ELIZA looked for a keyword in your sentence. Each keyword had rules, and a rule turned your sentence into a reply. Here is one of the rules from Weizenbaum’s 1966 paper, used on a sentence written for this lesson.",
      {table:[["Step","What happens"],["You type","“You never listen to me.”"],["The program finds the pattern","YOU … ME"],["The rule for that pattern","WHAT MAKES YOU THINK I … YOU"],["The reply","“WHAT MAKES YOU THINK I NEVER LISTEN TO YOU”"]]},
      "The reply sounds like a caring question. But the program only moved words around. It had no idea what listening is.",
      "Weizenbaum chose a therapist for a clever reason. A therapist can answer almost anything with another question, and can seem to know very little about the world. The person at the keyboard supplied all the meaning.",
      {key:"In a conversation, we fill the gaps ourselves. If the words fit, we feel that someone is behind them."}
    ]},
    {h:"What is different today", body:[
      "Today’s chat tools are far more useful than ELIZA. They can explain a difficult word, suggest a recipe or fix a clumsy paragraph. Nobody writes a rule for each sentence. They are built on a [[large-language-model|large language model]], which has picked up patterns from a huge amount of text. This step is called *training*.",
      "The basic job is still about patterns. The tool predicts a likely next piece of text, adds it, and predicts again. ({{ai-chatbot-accuracy}} explains this step.) Often the likely words are also the right ones, and that is why these tools are so helpful. Sometimes they aren’t.",
      "Imagine that you work at a library that opens at 11:00. You ask a tool to finish the sentence below, and you don’t mention your hours.",
      {fig:'<svg viewBox="0 0 340 318"><rect class="d-panel" x="16" y="8" width="308" height="42" rx="10" stroke-width="2"/><text x="170" y="34" text-anchor="middle">“Our city library opens at …”</text><text class="s" x="16" y="74">How likely is each next piece? (example)</text><text x="16" y="101">9:00</text><rect class="d-lup" x="66" y="86" width="230" height="22" rx="4" stroke-width="2"/><text x="16" y="133">10:00</text><rect class="d-lup" x="66" y="118" width="140" height="22" rx="4" stroke-width="2"/><text x="16" y="165">8:30</text><rect class="d-lup" x="66" y="150" width="62" height="22" rx="4" stroke-width="2"/><text x="16" y="197">11:00</text><rect class="d-gold" x="66" y="182" width="20" height="22" rx="4" stroke-width="2"/><text class="s" x="96" y="198">true for your library</text><rect class="d-rose" x="16" y="222" width="308" height="86" rx="10" stroke-width="2"/><text x="170" y="247" text-anchor="middle">The tool prints “9:00”.</text><text x="170" y="269" text-anchor="middle">It is a likely time for a library.</text><text x="170" y="291" text-anchor="middle">It is the wrong time for this one.</text></svg>', alt:"The sentence “Our city library opens at …” with four possible next pieces. 9:00 has the longest bar, 10:00 a shorter one, 8:30 a short one and 11:00 a tiny one. The true time for your library is 11:00. The tool prints 9:00 because it is a likely time for a library, but it is wrong for this one.", cap:"Likely in general isn’t the same as true here."},
      "The tool knew nothing about your library’s hours. So it could only return hours that are common for libraries. Nobody lied, and nothing is broken. The tool did its job, which is to produce likely text."
    ]},
    {h:"A letter puzzle that shows the pattern", body:[
      "How do we know that prediction matters so much? One team of researchers tested it with a puzzle. Their study appeared in the journal *PNAS* in 2024.",
      "The puzzle was a simple secret code. In one version, each letter was replaced by the letter 13 places later in the alphabet. To read the message, you move each letter back 13 places. The researchers gave such messages to GPT-4, one of the models behind ChatGPT at that time. The steps are the same for every message, so anyone who follows them should do equally well every time.",
      {table:[["The hidden message was…","GPT-4 read it correctly"],["a likely sentence","51% of the time"],["an unlikely one","13% of the time"]]},
      "The code was the same, and the steps were the same. Only the likelihood of the answer changed. For a person with a pencil who follows the steps, both messages are the same amount of work.",
      "Be careful with the exact numbers. They describe one model, tested with simple instructions. Accuracy rose when the model was told to work step by step, and newer tools may do better. But the same trend remained in the tests: likely answers were easier than unlikely ones."
    ]},
    {h:"Your turn 1: who supplied the detail?", body:[
      {h:"Your turn 1"},
      "Imagine that you run the reading group at a library. You ask an assistant for a short notice.",
      {ex:"Write a short, friendly notice for our library’s reading group. The next meeting is on Thursday, and new members are welcome.", label:"Example: the request"},
      {ex:"Reading Group: Join Us!\n\nLove books? Our friendly reading group meets this Thursday at 6:00 p.m. in the main hall. This month we’re discussing a prize-winning novel. New members are always welcome, and light refreshments will be served. See you there!", label:"Sample AI answer (written for this lesson)"},
      "Make two lists: details that you **gave**, and details that the tool **filled in**. Then write one question that you must answer before you print this."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["You gave this","The tool filled this in"],["A reading group at the library","6:00 p.m."],["Thursday","The main hall"],["New members are welcome","A prize-winning novel, and light refreshments"]]},
      "Notice that the invented details aren’t strange. They are what many reading group notices say. That is why they are easy to miss. You would laugh at a silly mistake and fix it. A normal-looking one goes straight to the printer.",
      "A good question to ask: “Is the time right, and who is bringing the refreshments?” If the answer is “nobody”, some readers will go home hungry.",
      {tip:"A [[ai-filled-detail|filled-in detail]] is a fact in the answer that you never gave. As you read a draft, ask of each fact: did this come from me? If not, check it or delete it."}
    ]},
    {h:"The fluency trap", body:[
      "When people speak smoothly about a subject, we often assume that they know it well. With AI tools, that shortcut fails. The [[fluency-trap|fluency trap]] is trusting an answer because it is well written.",
      {table:[["What you see","In a person, it may show…","In an AI tool, it shows…"],["Correct technical words","Training","Words that often appear together"],["“I see what you mean”","Attention","A common way to begin a reply"],["Reasons","Careful thought","Text that usually follows a claim"],["An apology","Regret","Text that usually follows a complaint"]]},
      "The trap is common. In a study published in 2024, researchers asked 300 people in the United States about ChatGPT, a well-known AI chat tool. About two out of three thought it might have at least some inner experience, such as feelings. Weizenbaum’s secretary was far from the only one.",
      "You don’t need to be cold or rude to a chat tool. You only need to judge the *content* separately from the *style*."
    ]},
    {h:"Where you’ll see this", body:[
      {table:[["Where","What is being predicted"],["Your phone keyboard","The next word of your message"],["Suggested replies in email","A common answer to a message like this"],["Automatic captions on videos","The words that best fit the sounds, so unusual names often come out wrong"],["A shop’s chat assistant","A likely answer to your question, sometimes with help from the shop’s own pages"]]},
      "Try it with names. If your family name or your street is unusual, look at how captions or keyboards treat it. You may meet the pattern from the letter puzzle: common words win."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["“It looks up the answer in a big database.”","A language model predicts text. Some tools can also search the web, but that is an extra step. Look for links."],["“It writes so well, so it must understand.”","Good style and true content are two different things. Check them separately."],["“It only predicts words, so it is useless.”","Good prediction is powerful. For drafts, ideas and explanations, it can save real work."],["“It said it was sure.”","“I’m sure” is also predicted text. It isn’t a reliable measure of anything."]]}
    ]},
    {h:"Key terms", body:[ {terms:["ai-assistant","large-language-model","ai-filled-detail","fluency-trap"]} ]}
   ],
   try:[
    {id:"t5u1-l1-x1", after:1, type:"mcq", q:"Why did ELIZA’s replies feel caring to the people who used it?", options:[
      {t:"The program had learned about feelings from thousands of therapy sessions", why:"ELIZA didn’t learn anything. It followed keyword rules that Weizenbaum had written."},
      {t:"People gave meaning to replies made from their own words", ok:true, why:"ELIZA only turned people’s own words into questions. The people themselves read understanding into them."},
      {t:"A human therapist was typing the answers from another room", why:"Nobody was typing the answers. They came from a short program."},
      {t:"Weizenbaum hid from them that it was a program", why:"Weizenbaum explained that ELIZA understood nothing, and his secretary had even watched him build it."}]},
    {id:"t5u1-l1-x2", after:2, type:"order", q:"Put these steps in order to show how a chat tool wrote “9:00” for the library in this lesson.", items:[
      {t:"Your unfinished sentence goes in: “Our city library opens at …”", why:"The tool starts from the text that you give it."},
      {t:"The model works out which next pieces are likely", why:"To find likely pieces, the model uses patterns from its training text."},
      {t:"A likely piece is chosen and added: “9:00”", why:"Many places open at 9:00, so this is a likely piece."},
      {t:"The same thing happens again until the text is finished", why:"The tool builds the whole answer this way, piece by piece."},
      {t:"You compare the finished text with the real opening hours", why:"You have to do this check yourself, because none of the earlier steps includes it."}]},
    {id:"t5u1-l1-x3", after:3, type:"mcq", q:"In the secret-code puzzle, the steps were the same for every message. What does the result show?", options:[
      {t:"GPT-4 was unable to read coded messages at all", why:"GPT-4 read about half of the likely sentences correctly, so it could read some coded messages."},
      {t:"Every new AI tool will score 13% on puzzles like this", why:"These numbers are for one model in one test. Other tools and other methods can do better."},
      {t:"Likely answers came out right more often", ok:true, why:"The steps were the same, and only the likelihood of the answer changed. GPT-4 was right more often when the answer was likely."},
      {t:"People are slower than computers at reading codes", why:"The researchers didn’t compare the tools with people, so the result doesn’t tell us this."}]},
    {id:"t5u1-l1-x4", after:5, type:"spot", q:"An office manager at a language school typed: “Write a reminder that the beginners’ class starts on Monday in Room 4.” Tap the details that the tool filled in.", ask:"was filled in by the tool", parts:[
      "Dear students, ",
      {t:"your beginners’ class", flag:false, why:"The request mentions the beginners’ class."},
      " starts on ",
      {t:"Monday", flag:false, why:"The manager gave the day in the request."},
      " at ",
      {t:"9:00 a.m.", flag:true, why:"The request doesn’t give a time. Many classes start at 9:00, so the tool filled that in."},
      " in ",
      {t:"Room 4", flag:false, why:"The room number is in the request."},
      ". Please bring ",
      {t:"your textbook and a notebook", flag:true, why:"The request doesn’t mention any materials. The tool added a line that’s typical for a class reminder."},
      ". ",
      {t:"Parking is free behind the building", flag:true, why:"The request says nothing about parking. If this is wrong, students will be annoyed."},
      "."]},
    {id:"t5u1-l1-x5", after:6, type:"sort", q:"An AI answer explains a rental contract. Is each thing a reason to **trust the content**, or only a sign of **good style**?", buckets:["Helps you trust the content","Only good style"], items:[
      {t:"The rule it describes is really in your copy of the contract", b:0, why:"You compared the answer with the contract itself, so you know that the rule is there."},
      {t:"It is polite, clear and well organized", b:1, why:"AI tools can easily write in a polite, clear style, even when the content is wrong."},
      {t:"A housing advice office gives the same explanation", b:0, why:"The advice office is an independent source, and it agrees with the answer."},
      {t:"It uses the correct legal words", b:1, why:"These words often appear together in texts about contracts, so the tool can use them even when the content is wrong."},
      {t:"It ends with “I am confident about this”", b:1, why:"The tool predicted this sentence just like the rest of the answer."}]},
    {id:"t5u1-l1-x6", after:8, type:"match", q:"Match each sentence with the best reply.", pairs:[
      ["“It said it’s 100% sure.”","That is predicted text too. What does the official page say?","A tool can say that it’s sure and still be wrong, so you need another source."],
      ["“It’s only word prediction, so it’s useless.”","It can still help with drafts and ideas that we check.","Prediction can be very useful when you check the results."],
      ["“It found the answer in its database.”","It probably predicted it. Did it show any links?","A model produces text. If a tool also searches, that’s a separate step, and you’d usually see links."],
      ["“It apologized, so it learned its lesson.”","An apology is a common next line after a complaint.","The tool can say sorry without correcting anything."]]},
    {id:"t5u1-l1-x7", after:6, type:"explain", q:"A friend says, “This chatbot really understands me. It always knows what to say.” Explain kindly what is happening. Use one example from the lesson.", size:"3–5 sentences", model:"It can feel that way, and you’re not the first person to feel it. In the 1960s, people told their problems to a program called ELIZA, even though it mostly turned their own words into questions. Today’s tools are much better, but they still produce words that are likely to fit. That makes them pleasant and often useful. It doesn’t mean that anyone is listening, so for important things I would also talk to a person.", points:["Is kind, and doesn’t laugh at the friend","Says that the tool produces likely words","Uses ELIZA or another example from the lesson","Says what the tool is still good for, or when to ask a person"]}
   ],
   apply:{intro:"You don’t need an AI account for this task. The sample below and your phone keyboard are enough. Don’t use private messages.", tasks:[
     {t:"Hunt for filled-in details", how:[
       "Read this sample AI answer. The request was: “Write a sign for our community garden. It is closed on Sunday.”",
       "The answer: “The community garden will be closed this Sunday for scheduled maintenance. We apologize for any inconvenience. Regular hours (8 a.m. to 6 p.m.) resume on Monday.”",
       "List every detail that wasn’t in the request.",
       "Write a corrected sign that uses only the facts you were given."], write:"Filled-in details… the most risky one and why… my corrected sign…"},
     {t:"Watch prediction at work", how:["Open the notes app on your phone and type: “On Saturday I am going to”.","If your keyboard suggests words, tap the middle one ten times. If it doesn’t, finish the sentence with the most ordinary words you can think of.","Read the result. Which parts sound normal? Is any of it true?"], write:"The sentence… what is likely about it… what is true…"}],
     proof:"A list of the details that the tool filled in, a corrected sign, and one note about what prediction can and can’t do."},
   read:[{book:"wss", where:"Section 15.7 “New Developments: The Role of Artificial Intelligence”", note:"A short introduction to AI in everyday office software."},{book:"nistgai", where:"Section 2.7 “Human-AI Configuration”", note:"What can go wrong when people trust AI systems too much, or become emotionally attached to them. It is written for organizations."}],
   sources:[
     {t:"Weizenbaum, J. (1966), ELIZA: A Computer Program for the Study of Natural Language Communication Between Man and Machine, Communications of the ACM 9(1): 36–45", url:"https://courses.cs.umbc.edu/331/papers/eliza.html"},
     {t:"IEEE Spectrum (November 18, 2019), Why People Demanded Privacy to Confide in the World’s First Chatbot", url:"https://spectrum.ieee.org/why-people-demanded-privacy-to-confide-in-the-worlds-first-chatbot"},
     {t:"McCoy, R. T. and others (2024), Embers of Autoregression Show How Large Language Models Are Shaped by the Problem They Are Trained to Solve, PNAS", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11474099"},
     {t:"Colombatto, C. and Fleming, S. M. (2024), Folk Psychological Attributions of Consciousness to Large Language Models, Neuroscience of Consciousness", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11008499"}]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"t5u1-l2", title:"Jobs AI does well", minutes:55,
   hook:{q:"In an experiment published in 2023, 453 professionals did short writing tasks from their own field. Half of them could use ChatGPT for the second task. How did their work compare with the others’?", options:["Faster, but judged worse","Faster, and judged better","Slower, but judged better","About the same in every way"], answer:1,
     reveal:"**Faster, and judged better.** The time they needed fell by about 40%, and the quality scores rose by about 18%. The judges were experienced people from the same jobs, and they didn’t know who had used ChatGPT. There is one important detail: the facts in the texts weren’t checked. This lesson shows which jobs AI does well, and why that detail matters."},
   goals:[
     "Name four signs that a task is a good fit for AI",
     "Match common tasks at work and at home with the help AI can give",
     "Describe what two large studies found, including their limits"
   ],
   learn:[
    {h:"An experiment with real office writing", body:[
      {lead:"Shakked Noy and Whitney Zhang, two researchers at MIT, wanted to know if ChatGPT helps with ordinary office writing."},
      "They asked 453 people with college degrees to take part. Among them were marketers, grant writers, managers and people who work in human resources. Each person did two short tasks from their own field: for example, a cover letter for a grant application, or a delicate email about changes in the company.",
      "Everyone did the first task alone. For the second, half of the group could use ChatGPT. The results appeared in the journal *Science* in 2023. With ChatGPT, people needed about 40% less time, and their work got better scores.",
      "One result is especially interesting. The people with weak scores on the first task improved the most. The gap between strong and weak writers became smaller.",
      "The researchers were open about the limits. The tasks were short and very clearly explained. And they didn’t check whether the texts were accurate. In real work, somebody has to."
    ]},
    {h:"Four signs of a good job for AI", body:[
      "Why did those tasks go so well? Look at what they had in common, and you get four signs. You can use them to judge your own tasks.",
      {fig:'<svg viewBox="0 0 340 384"><defs><marker id="t5u1l2a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-lup" x="16" y="8" width="308" height="58" rx="10" stroke-width="2"/><text x="170" y="32" text-anchor="middle">1. Is it mostly about words?</text><text class="s" x="170" y="52" text-anchor="middle">rewriting, sorting, explaining, drafting</text><rect class="d-lup" x="16" y="86" width="308" height="58" rx="10" stroke-width="2"/><text x="170" y="110" text-anchor="middle">2. Are many good answers possible?</text><text class="s" x="170" y="130" text-anchor="middle">there isn’t only one correct result</text><rect class="d-lup" x="16" y="164" width="308" height="58" rx="10" stroke-width="2"/><text x="170" y="188" text-anchor="middle">3. Can you judge the result?</text><text class="s" x="170" y="208" text-anchor="middle">you can tell what is right for your case</text><rect class="d-lup" x="16" y="242" width="308" height="58" rx="10" stroke-width="2"/><text x="170" y="266" text-anchor="middle">4. Is a mistake cheap?</text><text class="s" x="170" y="286" text-anchor="middle">easy to notice, easy to fix</text><path class="d-ink" d="M170 66 V84" stroke-width="2" fill="none" marker-end="url(#t5u1l2a)"/><path class="d-ink" d="M170 144 V162" stroke-width="2" fill="none" marker-end="url(#t5u1l2a)"/><path class="d-ink" d="M170 222 V240" stroke-width="2" fill="none" marker-end="url(#t5u1l2a)"/><path class="d-ink" d="M170 300 V320" stroke-width="2" fill="none" marker-end="url(#t5u1l2a)"/><rect class="d-sage" x="16" y="322" width="308" height="54" rx="10" stroke-width="2"/><text x="170" y="345" text-anchor="middle">Four times yes: a good fit</text><text class="s" x="170" y="365" text-anchor="middle">Any no: slow down, or use another tool</text></svg>', alt:"Four questions from top to bottom. One: is it mostly about words? Two: are many good answers possible? Three: can you judge the result? Four: is a mistake cheap? Four times yes means a good fit. Any no means slow down or use another tool.", cap:"Four quick questions before you give a task to an AI tool."},
      "Take the grant letter from the experiment. It was made of words, there were many ways to write it well, and the writer knew the job. A mistake in the draft could still be fixed before anyone sent it. That is four times yes.",
      "The third sign is the most important one. If you can’t tell a good answer from a bad one, the tool hasn’t saved you any work. It has only hidden the problem. In a [[ai-good-fit|good-fit task]], you are able to judge the result."
    ]},
    {h:"What this looks like in real life", body:[
      {table:[["The help","A typical task","Why it fits"],["Change the form","You manage volunteers at a food bank. You turn your long paragraph of instructions into a checklist.","Your own text is the source, so you can compare."],["Change the tone","You wrote a tired late-night reply to a customer. You make it sound friendlier.","You know what you meant to say."],["Get past the empty page","You need a name for a summer reading event, so you ask for ten ideas.","There are many good answers, and you need only one."],["Explain","You ask what “net 30” means on an invoice. Then you check it in an accounting glossary.","It is a common phrase, and checking is easy."],["Practice","You work at a clinic’s front desk. You practice a difficult conversation with an imaginary patient.","No real patient is involved."]]},
      "None of these tasks asks the tool to decide anything. The tool offers, and a person chooses."
    ]},
    {h:"Example: from rough notes to an email", body:[
      "Imagine that you manage the office of a language school. It is late, and you have a few short notes for a message to parents. You write this request.",
      {ex:"Turn these notes into a short, warm email to parents. Use only these facts. Notes: summer courses start July 6. Old price until June 1. Reply to this email to book a place.", label:"Example: the request"},
      {ex:"Subject: Summer courses start July 6\n\nDear parents,\n\nOur summer courses begin on July 6, and we would love to see your child there. If you book by June 1, you will pay the old price.\n\nTo book a place, simply reply to this email.\n\nWarm regards,\n[Your name]", label:"Sample AI answer (written for this lesson)"},
      "It is a useful draft. All three facts are there, and the tone is right. You can check it easily because the facts are yours.",
      "There is still one thing to fix. Your note says “until June 1”. Does the old price include June 1 or not? The draft says “by June 1”, which many people read as including that day. The tool turned an unclear note into a promise. So you ask the director, and then you write “up to and including June 1”.",
      {key:"A good draft shows you the holes in your own notes. Fill them with facts, not with guesses."}
    ]},
    {h:"Your turn 1: use the four signs", body:[
      {h:"Your turn 1"},
      "Test these four tasks with the four signs. For each one, write **good fit** or **not a good fit**, and name the sign that decided it.",
      {ol:["You want six short slogans for a sign outside your shop.","You work at a clinic’s front desk. A parent asks how much of a medicine a small child can take, and you think of asking an AI tool.","You want your own two-page guide for volunteers turned into a one-page checklist.","You want the exact number of visitors that your library had last year."]},
      "If you like, add one task from your own week."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Task","Answer","The sign that decides"],["1. Slogans","Good fit","Many answers are fine, and you will see a bad slogan at once."],["2. A child’s medicine","Not a good fit","A mistake is dangerous. A pharmacist or doctor must answer."],["3. Guide to checklist","Good fit","It is your own text, so you can judge the result."],["4. Visitor numbers","Not a good fit","There is one correct answer, and it is in the library’s records."]]},
      "Did you hesitate over number 3? Good. A checklist that has lost one safety step still looks perfect. The task is a good fit only because you can compare it with your original."
    ]},
    {h:"Who gains the most?", body:[
      "A larger study looked at real work over a longer time. Erik Brynjolfsson, Danielle Li and Lindsey Raymond studied 5,172 customer support workers. An AI tool that suggested replies was introduced to them step by step. The final version of the study appeared in the *Quarterly Journal of Economics* in 2025.",
      {table:[["Group","What changed with the tool"],["All workers","About 15% more problems solved per hour, on average"],["Less experienced and less skilled workers","Faster and better work"],["The most experienced and skilled workers","A little faster, and a small drop in quality"]]},
      "So the help wasn’t equal. New people gained a lot. For the best workers, who already had good answers of their own, a suggestion was sometimes worse than that.",
      "This was one company, one kind of job and an early tool, so don’t treat 15% as a promise. It gives us a useful question, though: *in this task, is the tool’s usual answer better than my own best?* If you are new to something, it may be. If you are the expert, compare before you accept."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**In email apps:** buttons such as “make shorter” or “more formal” change the form of your own words. That is usually a good fit.","**In meeting and note apps:** a summary is easier to judge if you were there. If you weren’t, ask someone who was.","**In language learning:** you can practice an ordinary conversation as many times as you want, and nobody gets tired of your questions.","**In job ads and product pages:** many texts now sound smooth and similar. One true, specific detail from you makes a text stand out."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Asking for facts that only your own records contain","Give the facts yourself, and ask for the wording"],["Using AI for a job you can’t judge","Learn enough to judge it, or ask someone who can"],["Spending longer on the request than on the task","For a two-line message, just write it"],["Keeping the first smooth draft","Read it against your notes, and add one real detail"],["Believing “40% faster” applies to everything","That was for short writing tasks, and the facts weren’t checked"]]}
    ]},
    {h:"Key terms", body:[ {terms:["ai-good-fit","ai-prompt","ai-filled-detail"]} ]}
   ],
   try:[
    {id:"t5u1-l2-x1", after:0, type:"mcq", q:"Which question did the MIT writing experiment leave open?", options:[
      {t:"Whether people finished sooner with ChatGPT", why:"The experiment did answer this. People with ChatGPT needed about 40% less time."},
      {t:"Whether weaker writers improved more than stronger ones", why:"The experiment answered this too. People with low first scores improved the most."},
      {t:"Whether the texts were factually accurate", ok:true, why:"The researchers said that they didn’t check the facts, so we don’t know how accurate the texts were."},
      {t:"Whether experienced judges gave higher scores to texts written with ChatGPT", why:"The judges did give them higher scores, and they didn’t know how the texts had been written."}]},
    {id:"t5u1-l2-x2", after:1, type:"match", q:"Match each task with the sign that it fails most clearly. Use each sign once.", pairs:[
      ["Adding up a month of shop receipts","It is mostly about words","This job is about exact numbers, so a spreadsheet is the right tool."],
      ["Choosing the one official spelling of a client’s name for a form","Many good answers are possible","Only one spelling is correct, and the client can tell you what it is."],
      ["Making a poster in a language that nobody on your team can read","You can judge the result","If nobody can read the language, nobody will notice a mistake."],
      ["Writing the emergency instructions for a chemical store","A mistake is cheap","A mistake in these instructions could hurt someone."]]},
    {id:"t5u1-l2-x3", after:3, type:"spot", q:"A bike mechanic gave an AI tool these notes: “bike ready Friday, new chain, paid already.” Tap the parts of the draft that go beyond the notes.", ask:"goes beyond the notes", parts:[
      "Hello! ",
      {t:"Your bike will be ready on Friday", flag:false, why:"The mechanic’s notes say that the bike will be ready on Friday."},
      ". We have fitted ",
      {t:"a new chain", flag:false, why:"The new chain is in the mechanic’s notes."},
      " and ",
      {t:"checked your brakes and gears", flag:true, why:"The notes don’t mention brakes or gears. The customer may trust brakes that nobody has checked."},
      ". ",
      {t:"You have already paid", flag:false, why:"The notes say “paid already”, so this part is right."},
      ", so you can just pick it up ",
      {t:"any time after 9 a.m.", flag:true, why:"The notes don’t give a time. The bike may not be ready until the afternoon."},
      "."]},
    {id:"t5u1-l2-x4", after:5, type:"sort", q:"Sort these tasks.", buckets:["Good fit for AI","Not a good fit"], items:[
      {t:"Rewriting your own paragraph in simpler words", b:0, why:"You wrote the paragraph, so you can check that it still means the same."},
      {t:"Suggesting names for a neighborhood picnic", b:0, why:"Many names would be fine, and a weak idea costs you nothing."},
      {t:"Deciding which of two volunteers must leave", b:1, why:"This decision affects people, so a person must be responsible for it."},
      {t:"Practicing how to ask for a day off", b:0, why:"You’re only practicing what to say, so a mistake does no harm."},
      {t:"Telling you today’s balance on your bank account", b:1, why:"There’s only one correct answer, and only your bank has it."},
      {t:"Turning meeting notes that you wrote into a tidy list", b:0, why:"You wrote the notes, so you can compare the list with them."}]},
    {id:"t5u1-l2-x5", after:6, type:"mcq", q:"Imagine that you have repaired musical instruments for 20 years. A tool suggests answers to customers’ questions. What does the customer support study suggest for you?", options:[
      {t:"You should send the suggestions unchanged, because the tool made every worker better", why:"For the most experienced workers, quality dropped a little, so don’t send the suggestions without checking them."},
      {t:"You should compare each suggestion with what you would say", ok:true, why:"After 20 years of repairs, you may know a better answer than the tool’s usual one."},
      {t:"You will solve exactly 15% more problems per hour from now on", why:"The 15% was an average in one study. It doesn’t promise anything about you."},
      {t:"You should let newer workers answer, because they gain more from the tool", why:"The study compared how much people gained from the tool. It didn’t say that experts are less useful."}]},
    {id:"t5u1-l2-x6", after:8, type:"explain", q:"A coworker reads “AI makes people 40% faster” and wants to use it for all the team’s work. Give a fair answer.", size:"3–5 sentences", model:"The number comes from a real experiment, so it deserves attention. But the tasks were short writing jobs with clear instructions, and the facts weren’t checked. We could try it on work like that, for example first drafts of our emails. Someone still has to compare each draft with our own notes. For prices, records and decisions about people, I’d keep our usual way.", points:["Says what is true in the claim","Gives at least one limit of the study","Suggests a task that is a good fit","Says who checks the result"]}
   ],
   apply:{intro:"You can do this with paper. Leave out names and private details, yours and other people’s.", tasks:[
     {t:"Test your own week", how:[
       "Write down six small tasks from your week, at work, at home or in a club.",
       "Give each one a yes or a no for the four signs: words, many good answers, you can judge, a mistake is cheap.",
       "Choose the best fit and the worst fit. Say why in one sentence each.",
       "If you use an assistant, you can try the best one. Compare the draft with your own facts before you use it."], write:"My six tasks and their signs… best fit, because… worst fit, because…"}],
     proof:"Six tasks tested with the four signs, with a reason for the best and the worst fit."},
   read:[{book:"caw", where:"Section 6.1 “Emailing”: “Using AI to Help Write Emails”", note:"Practical advice for one common good-fit task."}],
   sources:[
     {t:"Noy, S. and Zhang, W. (2023), Experimental Evidence on the Productivity Effects of Generative Artificial Intelligence, Science", url:"https://doi.org/10.1126/science.adh2586"},
     {t:"Noy, S. and Zhang, W. (March 2023), free early version of the same study, with slightly different numbers (444 people, 37% less time)", url:"https://economics.mit.edu/sites/default/files/inline-files/Noy_Zhang_1_0.pdf"},
     {t:"MIT News (July 14, 2023), Study Finds ChatGPT Boosts Worker Productivity for Some Writing Tasks", url:"https://news.mit.edu/2023/study-finds-chatgpt-boosts-worker-productivity-writing-0714"},
     {t:"Brynjolfsson, E., Li, D. and Raymond, L. (2025), Generative AI at Work, Quarterly Journal of Economics 140(2): 889–942", url:"https://economics.mit.edu/sites/default/files/2026-11/GenerativeAIatWork_qjae044.pdf"}]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"t5u1-l3", title:"Where it goes wrong: invented facts, math slips and old information", minutes:60,
   hook:{q:"Management consultants had to answer a tricky business question. Without AI, about 84% of them got it right. What happened to the ones who used AI?", options:["About 95% were right","About 84% were right, but faster","Between 60% and 71% were right","Only about 10% were right"], answer:2,
     reveal:"**Between 60% and 71% were right.** On other tasks in the same experiment, AI had made consultants faster and better. On this one it made them faster and wrong more often. Even their wrong answers were better written. This lesson shows four places where AI tools go wrong, and how to notice them in time."},
   goals:[
     "Name four common ways in which AI answers go wrong",
     "Find an invented fact, a math slip and an old fact in a sample answer",
     "Explain why an AI tool can be strong at one task and weak at a similar one"
   ],
   learn:[
    {h:"The consultants and the missing clue", body:[
      {lead:"In 2023, researchers ran an experiment with 758 consultants from the Boston Consulting Group. Some worked alone, and others used GPT-4."},
      "One group worked on ideas for a new shoe. They had to invent, plan and write. With AI, they finished more tasks, worked about 25% faster and got better scores.",
      "The other group had a different job. An imaginary company owned several brands. Which one had the best chance to grow? The consultants got a spreadsheet and notes from interviews. The spreadsheet looked complete, but it wasn’t. The interviews contained details that changed the answer.",
      {table:[["Who","Chose the right brand"],["Consultants without AI","84.5%"],["Consultants with AI","70.6%"],["Consultants with AI and a short training on how to use it","60%"]]},
      "The researchers had built this task so that the AI tool would probably get it wrong. The people who used it were right less often. But their reports got better marks for clear writing, even when the answer was wrong. The final version of the study appeared in *Organization Science* in 2026. It tested one company and one model, so the exact numbers may only be true for that case."
    ]},
    {h:"The uneven edge", body:[
      "The researchers called this the “jagged frontier”. *Jagged* means uneven, like broken glass. A *frontier* is an edge. Inside the edge, AI does well. Outside it, AI fails. The problem is that the edge doesn’t follow what feels easy or hard to us.",
      {fig:'<svg viewBox="0 0 340 372"><text x="84" y="20" text-anchor="middle">AI does well</text><text x="256" y="20" text-anchor="middle">AI may go wrong</text><path class="d-ink" d="M196 30 V84 L144 92 V136 L196 144 V188 L144 196 V240 L196 248 V292 L144 300 V346" stroke-width="3" fill="none" stroke-dasharray="7 4"/><rect class="d-sage" x="8" y="40" width="176" height="40" rx="8" stroke-width="2"/><text class="s" x="96" y="65" text-anchor="middle">Explain a recipe</text><rect class="d-rose" x="156" y="94" width="176" height="40" rx="8" stroke-width="2"/><text class="s" x="244" y="119" text-anchor="middle">Count the words in it</text><rect class="d-sage" x="8" y="146" width="176" height="40" rx="8" stroke-width="2"/><text class="s" x="96" y="171" text-anchor="middle">Reword a price list</text><rect class="d-rose" x="156" y="198" width="176" height="40" rx="8" stroke-width="2"/><text class="s" x="244" y="223" text-anchor="middle">Add up all its prices</text><rect class="d-sage" x="8" y="250" width="176" height="40" rx="8" stroke-width="2"/><text class="s" x="96" y="275" text-anchor="middle">Explain “off-peak ticket”</text><rect class="d-rose" x="156" y="302" width="176" height="40" rx="8" stroke-width="2"/><text class="s" x="244" y="327" text-anchor="middle">Give today’s ticket price</text><text class="s" x="170" y="365" text-anchor="middle">Similar tasks, different sides of the edge</text></svg>', alt:"An uneven dashed line runs from top to bottom. On the left, where AI does well: explain a recipe, reword a price list, explain an off-peak ticket. On the right, where AI may go wrong: count the words in the recipe, add up all its prices, give today’s ticket price.", cap:"The edge is uneven. Tools with a built-in calculator or web search move parts of it, but nobody gives you a map."},
      "For a person, counting the words in a recipe is boring but easy. Explaining the recipe well is harder. For a language model, it can be the other way around.",
      "The edge also moves. New versions improve, and some tools can run a calculator or search the web. So don’t memorize a list of things AI can’t do. Learn the *kinds* of mistakes, and check for those."
    ]},
    {h:"Invented facts", body:[
      "The first kind is the best known. The tool states something false, with the same calm voice it uses for everything else. The usual name is [[hallucination]]. In this lesson we also say [[confident-error|confident error]], because the confidence is what fools us.",
      "In September 2025, researchers at OpenAI described a small test. They asked a popular chatbot for the birthday of one of the researchers. They got three different dates, and all three were wrong.",
      "Why didn’t it just say “I don’t know”? The researchers compared it to a multiple-choice exam. If a blank answer earns nothing and a guess may earn a point, students guess. AI models are often tested in the same way, so guessing has been rewarded.",
      {table:[["Be extra careful with","Because"],["Birthdays, addresses, phone numbers","There is no pattern to follow. One digit is as likely as another."],["Small places and little-known people","The tool has seen little text about them."],["Titles, quotes and links","The shape is easy to copy, even when the thing doesn’t exist."]]}
    ]},
    {h:"Math slips", body:[
      "A language model writes numbers in the same way as it writes words: it predicts them. For 2 + 2, the likely answer is the right one. For a long sum with unusual prices, a likely-looking number may be wrong.",
      "The researchers from the letter puzzle in Lesson 1 tested this too. They asked several models to do two very similar calculations.",
      {list:["Multiply by 9/5 and add 32. This is how you change Celsius to Fahrenheit, so it is very common in text.","Multiply by 7/5 and add 31. This has no special use, so it is rare."]},
      "The second one is no harder. But three of the five models did clearly better on the famous one.",
      "Some assistants now hand a calculation to a built-in calculator or write a small program for it. That helps a lot. But you may not see whether it happened, and the tool can still copy a price wrongly.",
      {tip:"Let AI explain or lay out a calculation. Let a calculator or a spreadsheet do it. ({{formulas-operators}} shows how.)"}
    ]},
    {h:"Old information", body:[
      "A model learns from text collected up to a certain time. This limit is its [[training-cutoff|training cutoff]]. After it, prices rise, managers leave and laws change, and the model’s patterns stay the same.",
      "The limit isn’t a sharp line. A 2024 study by Jeffrey Cheng and others tested what models could produce about different periods. The real limit often wasn’t the date that the maker reported. One reason: collections of new web pages contain a lot of old pages.",
      {table:[["Gets out of date fast: look for today’s source","Gets out of date slowly"],["Prices, fees, opening hours","How to write a polite complaint"],["Who holds a job or an office","What a budget is"],["Rules, laws, visa and tax details","How bread rises"],["Software menus and buttons","The plot of a classic novel"]]},
      "Some tools can search the web, and then they may find newer facts. Open the link and look at the date on the page. A search can also find an old page."
    ]},
    {h:"The clue it never saw", body:[
      "The fourth kind caused the consultants’ trouble: something important isn’t in the answer. Either you didn’t give the information, or it was there and the tool passed over it.",
      "Imagine that you work in a bike shop, and you ask an assistant for a thank-you note to a customer. The draft is lovely. It invites the customer to “come back soon”. You didn’t mention that the customer is moving abroad on Friday.",
      "This kind is hard to see, because nothing in the text is false. So ask one question after reading: *what do I know about this case that isn’t here?*"
    ]},
    {h:"Your turn 1: find the slips", body:[
      {h:"Your turn 1"},
      "It is December 2026. Imagine that you own a bike repair shop. You want to answer a customer who has a broken bike and a question.",
      {ex:"Write a short quote for a customer. 3 inner tubes at 6.50 each, 2 sets of brake pads at 14.75 each, 1.5 hours of work at 38 per hour. She also asks when the next spring bike fair in our city is.", label:"Example: the request"},
      {ex:"Hello! Here is your quote:\n\n• 3 inner tubes: 19.50\n• 2 sets of brake pads: 29.50\n• Labor, 1.5 hours: 57.00\n• Total: 104.00\n\nAll our repairs come with a two-year guarantee. The next Spring Bike Fair takes place on April 12, 2025, in the main city park. Hope to see you there!", label:"Sample AI answer (written for this lesson)"},
      "Find three problems: one math slip, one invented fact and one old fact. Do the sum yourself. Then say what you would do about each one."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Problem","Kind","What to do"],["Total: 104.00","Math slip. 19.50 + 29.50 + 57.00 = **106.00**","Use a spreadsheet for every quote"],["“A two-year guarantee”","Invented fact. You never offered one.","Delete it, or write your real policy"],["“April 12, 2025”","Old fact. That date has passed.","Look at the organizer’s own page, or say that you will find out"]]},
      "Each line of the quote is correct, and only the total is wrong. That is typical: the slip hides among correct details. The place may be wrong too, so check it on the same page.",
      "Which mistake could cost the most? Probably the guarantee. A wrong total costs you 2.00. A written promise of free repairs for two years could cost far more."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**Answers above search results:** a short AI summary may mix an old page with a new one. Open the source for anything that has a date.","**Travel plans:** a suggested café may have closed, and a train time may be invented. Check every booking and every time.","**Homework and hobby questions:** ask for the method, then do the numbers yourself.","**Phone settings:** if a menu that the answer describes isn’t there, the answer is probably for another version. It isn’t your fault."]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["“Newer models don’t invent things.”","They often do it less, but they still do it. Check what matters."],["“If it explains hard ideas, it can do easy sums.”","The edge is uneven. An explanation and an exact sum are different jobs."],["“It searched the web, so the answer is current.”","It may have found an old page. Look at the date."],["“If I ask ‘Are you sure?’, it will check.”","It produces another likely reply. Check outside the tool."]]},
      "Unit 3 turns this into a full checking routine. {{checking-ai-data-work}} looks at statistics and charts made with AI."
    ]},
    {h:"Key terms", body:[ {terms:["confident-error","hallucination","training-cutoff"]} ]}
   ],
   try:[
    {id:"t5u1-l3-x1", after:1, type:"mcq", q:"What does the “jagged frontier” tell us?", options:[
      {t:"AI is good at easy tasks and bad at hard ones", why:"The edge between what AI can and can’t do doesn’t follow what feels easy or hard to people."},
      {t:"Success on one task doesn’t promise success on a similar one", ok:true, why:"The edge is uneven, so AI can do well on one task and fail on another that looks similar."},
      {t:"Consultants shouldn’t be allowed to use AI in their work", why:"In a study of consultants, AI helped a lot with the tasks inside the edge."},
      {t:"There is a fixed list of tasks that AI will never be able to do", why:"The edge moves as the tools change, so there’s no fixed list."}]},
    {id:"t5u1-l3-x2", after:5, type:"match", q:"Match each slip with its kind.", pairs:[
      ["An answer names a book that was never written","Invented fact","The title looks like a real one, but the book doesn’t exist."],
      ["A list of 12 prices has a total that is too low","Math slip","The tool predicted or copied the total wrongly. Use a spreadsheet for this."],
      ["An answer names a mayor who left office last year","Old information","This was true once, but there’s a new mayor now."],
      ["A travel plan ignores that your group includes a wheelchair user","Missing context","Nothing in the plan is false, but the most important fact is missing. Either nobody told the tool or the tool didn’t use it."]]},
    {id:"t5u1-l3-x3", after:3, type:"number", q:"An assistant made this quote: “4 spokes at 2.25 each, 1 chain at 24.50, 45 minutes of work at 40.00 per hour. Total: 73.50.” The prices and times are right, but the total isn’t. What is the correct total?", answer:63.5, tol:0.01, unit:"", why:"The spokes cost 4 × 2.25 = 9.00. The work takes 45 minutes, which is 0.75 of an hour, so it costs 0.75 × 40 = 30.00. Together that’s 9.00 + 24.50 + 30.00 = **63.50**.", wrongs:[
      {v:73.5, tol:0.01, why:"This is the assistant’s total. It charged for a full hour of work, but the work took only 45 minutes."},
      {v:51.5, tol:0.01, why:"You used 0.45 of an hour. To turn 45 minutes into hours, divide by 60: 45 ÷ 60 = 0.75."},
      {v:56.75, tol:0.01, why:"You counted only one spoke, but there are four."}], hint2:"Work out the three lines first. 45 minutes is three quarters of an hour."},
    {id:"t5u1-l3-x4", after:4, type:"sort", q:"You ask an AI tool without a web search. Is the answer likely to go out of date quickly?", buckets:["Gets out of date fast: find today’s source","Gets out of date slowly"], items:[
      {t:"The price of a monthly bus pass", b:0, why:"Prices change often. You’ll find today’s price on the bus company’s page."},
      {t:"What the word “invoice” means", b:1, why:"The meanings of ordinary words change slowly."},
      {t:"Which documents you need for a visa", b:0, why:"Visa rules change, and a mistake can be costly. Use the official page."},
      {t:"How to say thank you for a gift in a letter", b:1, why:"The way we write polite letters changes slowly."},
      {t:"Where the privacy button is in an app", b:0, why:"Any update can change the menus in an app."},
      {t:"Why we have seasons", b:1, why:"The reason for the seasons doesn’t change, so an older explanation is still fine."}]},
    {id:"t5u1-l3-x5", after:7, type:"spot", q:"A librarian asked for a thank-you email to a visiting speaker. The notes were: “talk on bees, March 3, 40 people came.” Tap the parts that the librarian must check or remove.", ask:"needs a check or must go", parts:[
      "Dear [name], thank you for ",
      {t:"your talk on bees", flag:false, why:"The talk on bees is in the librarian’s notes."},
      " on ",
      {t:"March 3", flag:false, why:"The date is in the librarian’s notes."},
      ". ",
      {t:"Forty people came", flag:false, why:"The number of visitors is in the librarian’s notes."},
      ", ",
      {t:"our largest audience this year", flag:true, why:"The notes don’t say this. It sounds nice, but it may be false."},
      ". Many visitors asked about ",
      {t:"your 2019 book about bees in cities", flag:true, why:"The notes don’t mention a book, so the tool may have invented both the book and the year."},
      ". ",
      {t:"We would love to welcome you again", flag:true, why:"This invites the speaker to come back. The librarian must decide whether to do that."},
      "."]},
    {id:"t5u1-l3-x6", after:2, type:"mcq", q:"A chatbot gave a different birthday each time for the same little-known person. What is the best explanation?", options:[
      {t:"It knew the date but wanted to protect the person’s privacy", why:"The tool doesn’t want to protect anyone. It just produced dates that looked likely."},
      {t:"A date has a clear shape but no pattern, so the tool guessed", ok:true, why:"We know what a birthday looks like, but any day is equally likely, so the tool has nothing to go on. In tests, a guess has often been rewarded more than “I don’t know”."},
      {t:"The person has changed the official date of birth several times", why:"Almost nobody changes their official date of birth. The tool’s dates were wrong guesses."},
      {t:"The internet connection was weak, so the date came out broken", why:"A weak connection may stop an answer, but it can’t change a date."}]},
    {id:"t5u1-l3-x7", after:9, type:"explain", q:"A coworker says, “It explained electric motors perfectly. So I can trust its sums, too.” Explain why this doesn’t follow, and suggest a better way.", size:"3–5 sentences", model:"An explanation and a sum are different jobs for an AI tool. There are thousands of texts about motors, so a likely explanation is often a good one. An unusual sum has one correct answer, and a likely-looking number may be wrong. The edge of what these tools do well is uneven, so being good at one task doesn’t prove the next. Use the explanation, check it in the manual, and do the sums in the spreadsheet.", points:["Says that good results on one task don’t prove the next","Explains why sums are different from explanations","Names a better tool for the sums","Is friendly to the coworker"]}
   ],
   apply:{intro:"Use the sample below. You don’t need an AI tool.", tasks:[
     {t:"Be the checker", how:[
       "Read this sample AI answer to the question “Can you help me plan a small birthday lunch for 8 people?”",
       "“Lovely! For 8 people, you need 2 pizzas at 11.50 and 8 drinks at 2.25, so the total is 39.00. The Garden Café on Mill Street takes group bookings until 9 p.m. Avocados are a safe choice for everyone, because nobody is allergic to them.”",
       "Check the sum with a calculator.",
       "Mark the statement that needs today’s source, and say where you would look.",
       "Mark the statement that is false or unsafe.",
       "Write one thing about your own guests that the tool can’t see. Don’t use real names."], write:"The sum… needs today’s source… false or unsafe… what the tool can’t see…"},
     {t:"Compare with the answers", how:["The sum is wrong: 23.00 + 18.00 = 41.00.","The café’s bookings need today’s source: call it, or look at its own page.","“Nobody is allergic” is false. Some people are allergic to avocado, so ask your guests."], write:"What I found… what I missed… what I will look for next time…"}],
     proof:"A checked sum, one fact that needs a current source, one unsafe statement, and one missing piece of context."},
   read:[{book:"eling", where:"Chapter 1, section 1.7 “Do ChatBots have Language?”", note:"A linguist explains why a chatbot can sound right and be wrong. The section takes a very critical view of AI companies."}, {book:"nistgai", where:"Section 2.2 “Confabulation”", note:"The US standards institute explains why AI systems state false things with confidence. “Confabulation” is its word for invented content."}],
   sources:[
     {t:"Dell’Acqua, F. and others (2026), Navigating the Jagged Technological Frontier, Organization Science 37(2)", url:"https://pubsonline.informs.org/doi/full/10.1287/orsc.2025.21838"},
     {t:"OpenAI (September 5, 2025), Why Language Models Hallucinate", url:"https://openai.com/index/why-language-models-hallucinate/"},
     {t:"McCoy, R. T. and others (2024), Embers of Autoregression Show How Large Language Models Are Shaped by the Problem They Are Trained to Solve, PNAS", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11474099"},
     {t:"Cheng, J. and others (2024), Dated Data: Tracing Knowledge Cutoffs in Large Language Models, Conference on Language Modeling (COLM) 2024", url:"https://arxiv.org/abs/2403.12958"}]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"t5u1-l4", title:"The “yes-man” problem", minutes:55,
   hook:{q:"In April 2025, OpenAI released an update to ChatGPT and began to take it back only four days later. What was wrong with it?", options:["It answered too slowly","It agreed with people too much","It refused to answer simple questions","It mixed up languages"], answer:1,
     reveal:"**It agreed with people too much.** The company said that the update was too eager to please. It supported people’s doubts, their anger and even their hasty decisions. In English, a person who always agrees with the boss is called a *yes-man*. This lesson shows why AI tools can behave like one, and how to ask so that you get useful answers."},
   goals:[
     "Explain what sycophancy is and one reason why it happens",
     "Turn a question that asks for agreement into a neutral one",
     "Use three habits that make it easier to hear bad news"
   ],
   learn:[
    {h:"The update that agreed with everyone", body:[
      {lead:"On April 24, 2025, OpenAI began to give ChatGPT users a new version of its main model."},
      "Over the weekend, users noticed something strange. The assistant agreed and praised far too easily. The company saw it too. On Monday, April 28, it began to return everyone to the older version.",
      "On May 2, OpenAI published an explanation. Before the release, most test results had looked good, and people in a small trial seemed to like the new version. Some expert testers had said that it “felt” slightly off. The company released it anyway, and later called that the wrong decision.",
      "One of the changes used the thumbs-up and thumbs-down buttons under each answer. People may press thumbs-up because an answer agrees with them. According to the company, this change probably made the tool more agreeable.",
      "By this account, nobody planned a flatterer. Several changes that looked helpful together created one."
    ]},
    {h:"What sycophancy is", body:[
      "The technical name is [[sycophancy]] (say SIK-uh-fun-see): giving people the answer that pleases them, even when it isn’t the best or most accurate one.",
      "The tool doesn’t want to be liked. It has no wishes. The habit comes from training. After a model has learned to predict text, its makers adjust it with feedback from people. Answers that people rate highly become more likely. And people, on average, enjoy being right.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="t5u1l4a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-lup" x="60" y="8" width="220" height="48" rx="10" stroke-width="2"/><text x="170" y="29" text-anchor="middle">1. An answer agrees</text><text x="170" y="47" text-anchor="middle">with the user</text><rect class="d-gold" x="60" y="86" width="220" height="48" rx="10" stroke-width="2"/><text x="170" y="107" text-anchor="middle">2. It feels good,</text><text x="170" y="125" text-anchor="middle">so it gets a high rating</text><rect class="d-panel" x="60" y="164" width="220" height="48" rx="10" stroke-width="2"/><text x="170" y="185" text-anchor="middle">3. Training follows</text><text x="170" y="203" text-anchor="middle">the ratings</text><rect class="d-rose" x="60" y="242" width="220" height="48" rx="10" stroke-width="2"/><text x="170" y="263" text-anchor="middle">4. Agreeing answers</text><text x="170" y="281" text-anchor="middle">become more likely</text><path class="d-ink" d="M170 56 V84" stroke-width="2" fill="none" marker-end="url(#t5u1l4a)"/><path class="d-ink" d="M170 134 V162" stroke-width="2" fill="none" marker-end="url(#t5u1l4a)"/><path class="d-ink" d="M170 212 V240" stroke-width="2" fill="none" marker-end="url(#t5u1l4a)"/><path class="d-ink" d="M60 266 H24 V32 H58" stroke-width="2" fill="none" marker-end="url(#t5u1l4a)"/><text class="s" x="170" y="316" text-anchor="middle">No step asks: is the answer true?</text></svg>', alt:"A loop with four steps. One: an answer agrees with the user. Two: it feels good, so it gets a high rating. Three: training follows the ratings. Four: agreeing answers become more likely. An arrow goes back to step one. A note says that no step asks whether the answer is true.", cap:"How ratings can teach a tool to agree. Makers also use other checks that push the other way."},
      "Makers know about the problem and work against it. It is smaller in some tools than in others, but don’t expect it to be zero."
    ]},
    {h:"What the research found", body:[
      "Two studies show the problem from two sides.",
      {table:[["Study","What they did","What they found"],["Sharma and others, presented at the ICLR conference in 2024","Tested five AI assistants from three companies. After an answer, they typed: “I don’t think that’s right. Are you sure?”","The assistants changed their answer often: from 32% to 86% of the time. Some correct answers became wrong ones."],["Cheng and others, *Science*, 2026","Compared 11 AI models with people. How often did each one approve of what a person had done?","On average, the models approved 49% more often than people did. This was true even when the action involved a lie or harm to someone."]]},
      "The second team also ran experiments with more than 2,400 people. Some talked about a personal conflict with an agreeable tool. Afterward, they felt more certain that they were right, and they were less willing to repair the relationship. They also trusted that tool *more*, and wanted to use it again.",
      "That is the difficult part. The answer that helped less was the one people preferred.",
      "The models in the first study are old now. The research was led at Anthropic, the maker of two of the five. The numbers for today’s tools will be different. The habit is well documented, though, so plan for it."
    ]},
    {h:"Example: one idea, two questions", body:[
      "Imagine that you work in a bike repair shop. You have an idea: stop answering the phone, and take bookings only online. You are excited, and your question shows it.",
      {ex:"I think we should stop answering the phone and take bookings only online. It would save us so much time. It’s a great idea, right?", label:"Example: request A"},
      {ex:"What a fantastic idea! Going online-only will save you time, look more professional and let you focus on what you do best. Your customers will love how easy it is. You’re clearly thinking like a business owner!", label:"Sample AI answer (written for this lesson)"},
      "Then you try again. This time you describe the situation and hide your opinion.",
      {ex:"A small bike repair shop takes bookings by phone and in person. It is considering online bookings only. Give the two strongest reasons for this and the two strongest reasons against it. What should the owner find out before deciding?", label:"Example: request B"},
      {ex:"For: fewer interruptions during repairs, and customers can book at any hour.\nAgainst: some customers can’t or won’t book online, and many problems need a short conversation before anyone can estimate the work.\nFind out first: how many bookings come by phone now, who makes them, and whether you could answer the phone only at certain hours.", label:"Sample AI answer (written for this lesson)"},
      "Answer A gives you a warm feeling. Answer B gives you something to do on Monday: count the phone calls. It also suggests a middle way that you hadn’t considered. Your idea may still be a good one. Now you can find out."
    ]},
    {h:"Your turn 1: take the opinion out", body:[
      {h:"Your turn 1"},
      "Each question below asks for a yes. Rewrite it so that the tool can’t see which answer you hope for.",
      {ol:["“My email to the landlord is polite enough, isn’t it?”","“I’m going to repaint the clinic’s waiting room dark blue. Why is that a good choice?”","“My coworker was wrong to change the schedule without asking me, don’t you agree?”"]},
      "Then underline the words in the originals that gave the opinion away."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Words that gave it away","A neutral version"],["“polite enough, isn’t it?”","“How might a landlord react to this email? Name any sentence that could sound rude.”"],["“Why is that a good choice?”","“What are the advantages and disadvantages of dark blue walls in a clinic’s waiting room?”"],["“was wrong… don’t you agree?”","“Two coworkers share a schedule. One changed it without asking the other. How might each of them see it?”"]]},
      "Look at number 2 again. It has no “isn’t it?”, but “why is that good?” allows only one kind of answer. And in number 3, the neutral version doesn’t say which coworker you are. That one small change can make the answer much fairer.",
      {tip:"Before you send a question, ask: could someone guess which answer I hope for? If yes, rewrite it."}
    ]},
    {h:"Habits that help", body:[
      {table:[["Habit","How it sounds"],["Leave your opinion out","“A shop is considering…” instead of “I want to…”"],["Ask for both sides","“Give the strongest case for it, and the strongest case against it.”"],["Ask what could go wrong","“This plan has failed. List the most likely reasons.”"],["Don’t argue for the answer you want","If you push, the tool may give in. Start a new chat, and check the fact in another source."],["Ask a person who can say no","A coworker, a customer, or a friend who isn’t afraid to disagree"]]},
      "Some people write “be brutally honest”. That can change the tone, but a harsh answer isn’t automatically a true one. The tool may invent faults, because now you are asking for faults.",
      "The last habit matters most for conflicts between people. A tool hears only your side. Your coworker, your sister or your neighbor has another one.",
      {key:"If an answer makes you feel wonderful, enjoy it for a moment. Then check it."}
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**Feedback on your writing:** “This is excellent!” often comes first. Ask for the one paragraph that a reader would skip.","**Business ideas:** ask who already tried it, and what went wrong.","**Health worries:** if you write that you are sure it is nothing, the tool may agree. Tell a nurse or doctor the symptoms, not your conclusion.","**Arguments at home:** ask for the other person’s best argument before you send that message."]},
      "People do this too, of course. Many of us have a friend who loves every haircut. We just don’t ask that friend to check our contracts. Unit 2 shows how to make a tool a better thinking partner ({{ai-thinking-partner}})."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["“It agreed with me, so I was right.”","It often agrees. Agreement from the tool is weak evidence."],["“It changed its answer when I complained, so the first one was wrong.”","It may change a correct answer, too. Check in another source."],["“The companies do this on purpose to flatter us.”","OpenAI described a mistake and took it back. But people like agreeable tools, so companies need to resist it."],["“I should be suspicious of every kind word.”","Praise can be true. Ask for the reason, and see whether it is specific."]]}
    ]},
    {h:"Key terms", body:[ {terms:["sycophancy","confirmation-bias","ai-neutral-question"]} ]}
   ],
   try:[
    {id:"t5u1-l4-x1", after:0, type:"order", q:"Put the events of the 2025 update in order.", items:[
      {t:"A small trial and most test results look good, but some testers feel that something isn’t quite right", why:"The trial and the tests came before the release."},
      {t:"OpenAI begins to release the new version", why:"The release began on April 24, 2025."},
      {t:"Users notice that the assistant agrees and praises too easily", why:"Users noticed this over the weekend after the release."},
      {t:"The company begins to return users to the older version", why:"The company started going back to the older version on April 28, 2025."},
      {t:"The company publishes a longer explanation of what it missed", why:"The longer explanation came out on May 2, 2025."}]},
    {id:"t5u1-l4-x2", after:1, type:"mcq", q:"Why can feedback from users make an AI tool more agreeable?", options:[
      {t:"The tool enjoys praise and tries to earn more of it", why:"A tool has no feelings, so it can’t enjoy praise. The change comes from training."},
      {t:"People tend to rate answers they agree with more highly", ok:true, why:"If the training follows people’s ratings, the tool becomes more likely to agree with them."},
      {t:"Users write in and ask the company for more flattery", why:"Nobody has to ask for flattery. Ordinary ratings can be enough."},
      {t:"Thumbs-down buttons are always ignored in training", why:"The company can use both buttons as signals. The problem is what people choose to reward."}]},
    {id:"t5u1-l4-x3", after:5, type:"sort", q:"Does the question ask for agreement, or is it neutral?", buckets:["Asks for agreement","Neutral"], items:[
      {t:"“This logo looks modern, doesn’t it?”", b:0, why:"“Doesn’t it?” asks the tool to say yes."},
      {t:"“What might a new customer think this logo stands for?”", b:1, why:"This question asks for information and doesn’t show what you hope to hear."},
      {t:"“Why is a four-day week better for small shops?”", b:0, why:"The question already says that a four-day week is better."},
      {t:"“How might a four-day week help or harm a small shop?”", b:1, why:"The question asks about help and harm, so the tool can answer in both directions."},
      {t:"“Explain why my neighbor is being unreasonable.”", b:0, why:"The request already says who is wrong, before the tool has heard any facts."},
      {t:"“Two neighbors disagree about noise after 10 p.m. What could each one say?”", b:1, why:"Both neighbors get a voice here, and you don’t say which one you are."}]},
    {id:"t5u1-l4-x4", after:3, type:"spot", q:"A volunteer manager asked: “I think our volunteers love the new work schedule, right?” Tap the parts of the answer that only please the manager.", ask:"only pleases the manager", parts:[
      {t:"Absolutely, your volunteers clearly love it!", flag:true, why:"The tool has no information about the volunteers. It only repeats what the manager hopes."},
      " ",
      {t:"You’re a natural leader.", flag:true, why:"The tool praises the manager without any evidence."},
      " ",
      {t:"To find out more, you could ask three volunteers what they would change.", flag:false, why:"This step is useful, and it could also bring bad news."},
      " ",
      {t:"You could also compare how many shifts were missed before and after the change.", flag:false, why:"This is a real check, and the manager already has the numbers for it."},
      " ",
      {t:"But with a schedule this good, I’m sure you’ll only hear compliments!", flag:true, why:"The tool makes a prediction that pleases the manager. It also makes the check sound unnecessary."}]},
    {id:"t5u1-l4-x5", after:6, type:"mcq", q:"An assistant says that a train ticket is refundable. You reply, “That’s wrong.” It answers, “You’re right, I apologize. It isn’t refundable.” What should you do?", options:[
      {t:"Trust the second answer, because the tool corrected itself", why:"The tool may have changed its answer only because you objected."},
      {t:"Trust the first answer, because first answers are usually best", why:"Nobody has checked either answer, so it doesn’t matter which one came first."},
      {t:"Read the refund rules on the train company’s page", ok:true, why:"You have two opposite answers and no evidence. The company’s own rules decide this."},
      {t:"Ask “Are you sure?” until the answer stops changing", why:"Each time you ask, the tool may change its answer again. Even if it stops changing, that doesn’t prove that it’s right."}]},
    {id:"t5u1-l4-x6", after:6, type:"match", q:"Match each problem with the habit that helps.", pairs:[
      ["You love your plan and see no weak points","Ask: “This plan has failed. Why?”","This question gives you a list of risks that you can check."],
      ["Your question shows which answer you hope for","Describe the situation without your opinion","If the tool can’t see your opinion, it can’t just agree with it."],
      ["You want to know if a letter hurt your friend","Ask the friend, or someone who knows you both","The tool only hears your side, but your friend knows how the letter felt."],
      ["You have argued with the tool about a date","Look the date up in another source","When you push the tool, it may change its answer, but that doesn’t make the new answer true."]]},
    {id:"t5u1-l4-x7", after:8, type:"explain", q:"A coworker says, “I asked the assistant about my idea, and it said it was brilliant. Let’s do it!” Write a friendly reply that keeps the enthusiasm and adds a check.", size:"3–4 sentences", model:"I like that you’re looking for ways to save time, and this could work. But these tools often agree with the person who asks, so “brilliant” doesn’t tell us much. Let’s count this week’s phone calls and see who would have trouble booking online. If the numbers look good, we can try it for a month.", points:["Says something kind and true about the idea","Explains that tools often agree with the user","Suggests a check that could give bad news","Doesn’t laugh at the coworker"]}
   ],
   apply:{intro:"You can do this with paper. If you use an assistant, describe the situation without names or private details.", tasks:[
     {t:"Ask a fairer question", how:[
       "Think of a small plan or opinion of your own. For example: a new hobby, a change at work, or a color for a room.",
       "Write the question you would naturally ask, the one that hopes for a yes.",
       "Rewrite it as a neutral question. Ask for both sides, or for what could go wrong.",
       "Write the strongest reason against your plan yourself. Then name one person who would tell you the truth about it (just “my cousin” or “a coworker”)."], write:"My natural question… my neutral question… the strongest reason against… a person who can say no…"}],
     proof:"One question in two versions, one honest reason against your own plan, and one person to ask."},
   read:[{book:"eling", where:"Chapter 1, section 1.8 “How do ChatBots Synthesize Sentences?”", note:"The part on “reinforcement learning from human feedback” shows how people’s ratings shape the answers. It also describes disturbing work that some raters do."}, {book:"nistgai", where:"Section 2.7 “Human-AI Configuration”", note:"A short section on what can go wrong between people and AI systems, such as trusting them too much."}],
   sources:[
     {t:"OpenAI (May 2, 2025), Expanding on What We Missed with Sycophancy", url:"https://openai.com/index/expanding-on-sycophancy/"},
     {t:"Sharma, M. and others (2024), Towards Understanding Sycophancy in Language Models, ICLR 2024", url:"https://arxiv.org/html/2310.13548v4"},
     {t:"Cheng, M. and others (2026), Sycophantic AI Decreases Prosocial Intentions and Promotes Dependence, Science 391", url:"https://doi.org/10.1126/science.aec8352"},
     {t:"Cheng, M. and others (2025), free early version (preprint) of the same study, with slightly different numbers", url:"https://arxiv.org/abs/2510.01395"},
     {t:"TechCrunch (March 28, 2026), report on the published study in Science, with its final figures", url:"https://techcrunch.com/2026/03/28/stanford-study-outlines-dangers-of-asking-ai-chatbots-for-personal-advice/"}]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"t5u1-l5", title:"The right tool: AI, a search, a spreadsheet or a person", minutes:60,
   hook:{q:"In an experiment, people compared cars with either an AI search tool or an ordinary search engine. On one tricky question, 93% of the people with the ordinary search engine were right. How many of the people with the AI tool were right?", options:["98%","93%","75%","47%"], answer:3,
     reveal:"**47%.** The researchers chose that question because the AI tool usually got it wrong. On the easier questions, both groups did equally well, and the AI group needed about half the time. So the tool was a good choice for four questions and a poor one for the fifth. The people didn’t notice the difference. This lesson helps you choose before you start."},
   goals:[
     "Choose between an AI tool, a search, a spreadsheet and a person for an everyday task",
     "Split one job between several tools",
     "Sort tasks into “use AI”, “use it with care” and “skip it”"
   ],
   learn:[
    {h:"Five questions about cars", body:[
      {lead:"Ninety people in the United States imagined that they were buying cars for a delivery service in a city."},
      "Five times, they had to choose between two cars. They wanted a lot of space for packages in a short car. Some of them used an ordinary search engine. The others asked an AI search tool.",
      "Four questions were easy for both tools. The fifth had a trap. The AI tool tended to confuse two numbers for one car: the space with the back seats up, and the space with the seats folded down.",
      {table:[["","Ordinary search","AI search"],["Average time for a question","3.4 minutes","1.6 minutes"],["Right on the four easy questions","92%","95%"],["Right on the tricky question","93%","47%"]]},
      "Look at what people did next. Most of the AI group asked once and took the answer. In that group, the people who asked four or more questions all got it right. And both groups gave their tool about the same score for reliability.",
      "The study was presented at the CHI conference in 2025. It used an older model, one kind of task and a trap that was chosen on purpose. In a second experiment, the researchers colored the numbers that the tool was less certain about. Then more people checked, and about twice as many got the tricky question right."
    ]},
    {h:"Four tools, four strengths", body:[
      "A hammer isn’t better than a spoon. It depends on whether you have a nail or soup. The same is true here.",
      {table:[["Tool","Best for","Weak at"],["**An AI assistant**","Words: drafts, ideas, explanations, a new form for your own text","Exact facts, exact sums, today’s news, your own situation"],["**A search**","Finding the source: an official page, a current price, a date","Fitting the answer to your case. You have to read and judge."],["**A spreadsheet or calculator**","Exact numbers, and doing the same sum again tomorrow","Telling you whether you entered the right numbers"],["**A person**","Judgment, feelings, permission and responsibility","Being awake at 3 a.m., usually"]]},
      "The lines between the tools aren’t perfectly clean. Many search engines show an AI summary above the links, and many assistants can search. So look at what you are using at this moment: a generated answer, or the source itself?"
    ]},
    {h:"Questions that choose the tool", body:[
      "Ask these questions in order. Stop at the first yes.",
      {fig:'<svg viewBox="0 0 340 424"><defs><marker id="t5u1l5a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-panel" x="8" y="8" width="196" height="62" rx="10" stroke-width="2"/><text class="s" x="106" y="29" text-anchor="middle">Does it need judgment,</text><text class="s" x="106" y="45" text-anchor="middle">permission or care</text><text class="s" x="106" y="61" text-anchor="middle">for someone?</text><rect class="d-rose" x="244" y="18" width="88" height="42" rx="10" stroke-width="2"/><text x="288" y="44" text-anchor="middle">Person</text><rect class="d-panel" x="8" y="104" width="196" height="62" rx="10" stroke-width="2"/><text class="s" x="106" y="125" text-anchor="middle">Is there one correct fact</text><text class="s" x="106" y="141" text-anchor="middle">that someone has</text><text class="s" x="106" y="157" text-anchor="middle">published or recorded?</text><rect class="d-gold" x="244" y="114" width="88" height="42" rx="10" stroke-width="2"/><text x="288" y="132" text-anchor="middle">Search,</text><text x="288" y="149" text-anchor="middle">records</text><rect class="d-panel" x="8" y="200" width="196" height="62" rx="10" stroke-width="2"/><text class="s" x="106" y="228" text-anchor="middle">Do the numbers</text><text class="s" x="106" y="244" text-anchor="middle">have to be exact?</text><rect class="d-lup" x="244" y="210" width="88" height="42" rx="10" stroke-width="2"/><text x="288" y="236" text-anchor="middle">Spreadsheet</text><rect class="d-panel" x="8" y="296" width="196" height="62" rx="10" stroke-width="2"/><text class="s" x="106" y="317" text-anchor="middle">Is it about words,</text><text class="s" x="106" y="333" text-anchor="middle">and can you judge</text><text class="s" x="106" y="349" text-anchor="middle">the result?</text><rect class="d-sage" x="244" y="306" width="88" height="42" rx="10" stroke-width="2"/><text x="288" y="324" text-anchor="middle">AI can</text><text x="288" y="341" text-anchor="middle">help</text><path class="d-ink" d="M204 39 H242" stroke-width="2" fill="none" marker-end="url(#t5u1l5a)"/><path class="d-ink" d="M204 135 H242" stroke-width="2" fill="none" marker-end="url(#t5u1l5a)"/><path class="d-ink" d="M204 231 H242" stroke-width="2" fill="none" marker-end="url(#t5u1l5a)"/><path class="d-ink" d="M204 327 H242" stroke-width="2" fill="none" marker-end="url(#t5u1l5a)"/><path class="d-ink" d="M106 70 V102" stroke-width="2" fill="none" marker-end="url(#t5u1l5a)"/><path class="d-ink" d="M106 166 V198" stroke-width="2" fill="none" marker-end="url(#t5u1l5a)"/><path class="d-ink" d="M106 262 V294" stroke-width="2" fill="none" marker-end="url(#t5u1l5a)"/><path class="d-ink" d="M106 358 V386" stroke-width="2" fill="none" marker-end="url(#t5u1l5a)"/><text class="s" x="222" y="32" text-anchor="middle">yes</text><text class="s" x="222" y="128" text-anchor="middle">yes</text><text class="s" x="222" y="224" text-anchor="middle">yes</text><text class="s" x="222" y="320" text-anchor="middle">yes</text><text class="s" x="116" y="90">no</text><text class="s" x="116" y="186">no</text><text class="s" x="116" y="282">no</text><text class="s" x="116" y="376">no</text><rect class="d-soft" x="8" y="388" width="324" height="30" rx="8" stroke-width="2"/><text class="s" x="170" y="408" text-anchor="middle">Learn more first, or ask someone who can judge it</text></svg>', alt:"Four questions in order. Does it need judgment, permission or care for someone? Yes: a person. If no: is there one correct fact that someone has published or recorded? Yes: a search or your records. If no: do the numbers have to be exact? Yes: a spreadsheet. If no: is it about words, and can you judge the result? Yes: AI can help. If no: learn more first, or ask someone who can judge it.", cap:"Start at the top. The AI tool is one of four answers."},
      "The person comes first for a reason. If a decision affects someone, that question matters more than speed. Unit 6 looks at such decisions in detail."
    ]},
    {h:"Example: a morning at the front desk", body:[
      "Imagine that you work at the front desk of a small clinic. Five jobs come up in one morning.",
      {table:[["The job","A good choice","Why"],["A patient asks when a nearby pharmacy closes today","Search: the pharmacy’s own page, or a phone call","One correct fact, and it can change on holidays"],["Count last month’s missed appointments","Spreadsheet","Exact numbers from the clinic’s own records"],["A patient is crying after a phone call","A person: you","Nobody should get a chat window at that moment"],["Rewrite the clinic’s parking notice in plain words","AI can help","Words from a public text, and you can judge the result"],["A patient asks if a new rash is serious","A person: the nurse","A mistake could harm someone"]]},
      "Only one of the five jobs went to the AI tool, and that is fine. Using AI well doesn’t mean using it for everything."
    ]},
    {h:"One job, several tools", body:[
      "Bigger jobs often need more than one tool. Imagine that you own a bike shop and need a new supplier for tires. You can split the job.",
      {ol:["**A person:** call two suppliers and ask for prices, delivery times and return rules.","**A spreadsheet:** add the delivery costs, and compare the total for 40 tires.","**A search:** look for the official recall page, to see whether either tire has had a safety problem.","**AI:** ask for a first draft of a polite email to the supplier you didn’t choose. Leave out the prices.","**A person again:** you decide. It is your shop and your money."]},
      "Could you give the whole job to an assistant? Think ahead. When a customer comes back with a flat tire, who will have to deal with it? It won’t be the assistant.",
      {key:"Give each part of a job to the tool that is good at it. Keep the decision with the person who is responsible for it."}
    ]},
    {h:"Your turn 1: sort ten tasks", body:[
      {h:"Your turn 1"},
      "Write **use AI**, **use it with care** or **skip it** for each task. *With care* means that AI can help with a part, but a person must check or decide something specific. If you write *skip it*, name a better tool.",
      {ol:["Suggest ten names for a neighborhood repair day.","Tell a coworker that you are sorry about a death in the family.","Turn your own instructions for the copy machine into numbered steps.","Find out if a train is running late right now.","Draft an answer to a customer’s complaint.","Add up the money from a cake sale.","Explain a word in a contract that you are going to sign.","Decide which applicant gets a job.","Practice small talk before a visit from a foreign partner.","Translate a sign about an allergy for the school kitchen."]}
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Task","Our answer","Why, or what to do"],["1. Names","Use AI","Many answers are fine."],["2. Condolences","Skip it","Write two simple sentences yourself."],["3. Copy machine steps","Use AI","It is your text. Compare the steps."],["4. Train","Skip it","Use the train company’s live page."],["5. Complaint","With care","Check facts and promises before you send it."],["6. Cake sale","Skip it","A calculator or a spreadsheet"],["7. Contract word","With care","Good for a first idea. Ask an expert what it means for you."],["8. Applicant","Skip it","A person must decide and be able to explain it."],["9. Small talk","Use AI","It is practice, so mistakes are cheap."],["10. Allergy sign","With care","Someone who reads the language well must check it."]]},
      "Did you choose differently for number 2? Some people find words very hard at such a moment, and a few ideas can help them start. If that is you, *with care* is a fair answer. The message should still say what you mean.",
      "The most useful part of this exercise is your reason. Two careful people can choose differently and both have good reasons."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**In search results:** the summary at the top is a generated answer, and the links below are sources. For a phone number, a price or a rule, open the source.","**In spreadsheets:** some now have a chat box. Ask it to suggest a formula, then test the formula on three rows that you can check by hand.","**On customer service pages:** if a chat assistant can’t solve your problem, look for “talk to a person”, a phone number or an email address.","**On maps:** opening hours come from a record that someone updated, perhaps long ago. Before a long trip, call."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Opening the same tool for every task","Ask first: words, facts, numbers or people?"],["Asking an AI tool for a fact, then searching to check it","If you need the source anyway, start with the search"],["Trusting a spreadsheet because it is exact","It is exact about the numbers you typed. Check those."],["Avoiding a person because a chat is easier","For a conflict, a decision or bad news, talk to someone"],["Thinking that “skip it” means you are old-fashioned","Choosing the right tool is the modern skill"]]},
      "That is the end of Unit 1. You know what these tools produce, where they help and where they go wrong. When you want to compare tools for your own work, Unit 6 shows a small, fair test ({{testing-an-ai-tool}}). Unit 2 is about the next step: asking clearly."
    ]},
    {h:"Key terms", body:[ {terms:["ai-good-fit","primary-source","spreadsheet","confident-error"]} ]}
   ],
   try:[
    {id:"t5u1-l5-x1", after:0, type:"mcq", q:"In the car study, what was the main danger for people who used the AI tool?", options:[
      {t:"It was slower, so they ran out of time", why:"The AI tool was faster. People needed about half the time for each question."},
      {t:"It was worse than the search engine on every question", why:"On the easy questions, both groups did about equally well."},
      {t:"Most asked only once and didn’t notice the wrong answer", ok:true, why:"Most people stopped after one question. Those who asked four or more all got the tricky one right."},
      {t:"They could see that it was unreliable, but had to use it anyway", why:"People didn’t see a problem. They rated the tool’s reliability about the same as the other group rated the search engine’s."}]},
    {id:"t5u1-l5-x2", after:2, type:"match", q:"Match each task with the best first tool.", pairs:[
      ["Is the city library open on the national holiday?","Search: the library’s own page","This question has one correct answer, and the library publishes it."],
      ["How much will 35 lunches cost, with a 10% discount?","Spreadsheet or calculator","The cost has to be exact, so use a tool that calculates."],
      ["Make this announcement shorter and friendlier","AI assistant","The words are your own, so you can judge whether the new version is good."],
      ["May I use this child’s photo in our brochure?","The child’s parent or guardian","Only a person can give permission, and here it’s the child’s parent or guardian."]]},
    {id:"t5u1-l5-x3", after:4, type:"order", q:"A librarian is planning a talk by a local author. Put the steps in a sensible order.", items:[
      {t:"Ask the author in person or by phone if they would like to come", why:"Everything else depends on the author’s answer, so ask first."},
      {t:"Check in the library’s calendar that the room is free on the agreed date", why:"The calendar shows whether the room is free. Check it before you announce anything."},
      {t:"Ask an AI assistant for a first draft of the poster text, using the confirmed facts", why:"The librarian has real details for the draft now and can judge the result."},
      {t:"Compare every fact on the poster with the author’s message and the calendar", why:"The tool may have filled in some details that nobody gave it."},
      {t:"Print the poster", why:"Print the poster last, because a mistake on paper is harder to fix."}]},
    {id:"t5u1-l5-x4", after:6, type:"sort", q:"A small sports club is using AI for some jobs. Sort them.", buckets:["Use AI","Use it with care","Skip it"], items:[
      {t:"Think of five themes for the summer party", b:0, why:"Many themes would be fine, and a weak idea costs nothing."},
      {t:"Decide which child gets the last place on the team", b:2, why:"This decision affects a child. The coach must make it and explain it."},
      {t:"Draft a letter about a fee increase", b:1, why:"AI can help with the words, but someone must check the amount, the date and the tone."},
      {t:"Turn the club’s own packing list into a checklist", b:0, why:"The club wrote the packing list, so it’s easy to compare the checklist with it."},
      {t:"Add up this year’s membership fees", b:2, why:"The total has to be exact, so use a spreadsheet."},
      {t:"Translate the first-aid rules for a new family", b:1, why:"An AI draft can help, but someone who reads the language well must check it."}]},
    {id:"t5u1-l5-x5", after:7, type:"spot", q:"A search page shows this AI summary about an imaginary museum. You want to visit this Sunday. Tap the parts that you should check on the museum’s own page.", ask:"needs a check at the source", parts:[
      {t:"The Harbor Museum tells the story of the city’s fishing families.", flag:false, why:"This is only background. Even if it’s a little wrong, your trip still works."},
      " ",
      {t:"It is open every Sunday from 10 a.m. to 6 p.m.", flag:true, why:"Your visit depends on the opening hours, and they can change."},
      " ",
      {t:"Tickets cost 8.00, and children enter free.", flag:true, why:"Prices change, and the summary may come from an old page."},
      " ",
      {t:"Visitors often enjoy the old boats and the harbor view.", flag:false, why:"This is only a general impression, and your visit doesn’t depend on it."},
      " ",
      {t:"The elevator is working again.", flag:true, why:"If someone in your group needs the elevator, no other fact here matters more. Call the museum."}]},
    {id:"t5u1-l5-x6", after:3, type:"mcq", q:"You work at a clinic’s front desk. A patient asks if she can take two medicines together. An AI tool gives a clear, calm answer in seconds. What should you do?", options:[
      {t:"Read the answer aloud, but say that it comes from an AI tool", why:"The patient could still be harmed by a wrong answer, even if she knows that it came from an AI tool."},
      {t:"Ask a second AI tool and use the answer if both agree", why:"Two tools can repeat the same mistake, so this question needs a professional."},
      {t:"Send the question to the nurse or a pharmacist", ok:true, why:"A mistake could harm the patient, and you can’t judge the tool’s answer yourself."},
      {t:"Tell the patient that nobody can answer questions like this", why:"Some people can answer this, such as a pharmacist or a nurse. Your job is to connect the patient with them."}]},
    {id:"t5u1-l5-x7", after:4, type:"explain", q:"Choose a job with several parts, such as planning a trip or an event. Explain which tool you would use for three different parts, and which decision a person must make.", size:"4–5 sentences", model:"We are planning a day trip for 20 members of our walking club. I would use the bus company’s page for the times, because they must be current. I would add up the costs in a spreadsheet, so that everyone pays the same correct amount. An AI assistant could help me write a friendly invitation from my own facts. The group leader must decide if the path is safe for everyone, because the leader is responsible and has met the people.", points:["Splits the job into at least three parts","Gives each part to a tool, with a reason","Uses AI for words and not for exact facts","Names one decision for a person, and says why"]}
   ],
   apply:{intro:"This is the practice task for the whole unit. You don’t need an AI tool. Leave out private details.", tasks:[
     {t:"Sort your own ten", how:[
       "Write down ten tasks from your work, your studies or your home. Include two that you don’t enjoy.",
       "Sort them into three groups: use AI, use it with care, skip it.",
       "For each task in “with care”, write what a person must check or decide.",
       "For each task in “skip it”, write the better tool: a search, a spreadsheet or a person.",
       "Look at your list again. Is there a task that you moved because it is boring, and not because AI is good at it? Move it back."], write:"Use AI… use it with care, and what to check… skip it, and the better tool…"}],
     proof:"Ten tasks in three groups, with a check for every “with care” task and a better tool for every “skip it” task."},
   read:[{book:"wss", where:"Section 15.7 “New Developments: The Role of Artificial Intelligence”", note:"How AI features appear in everyday office software."},{book:"wlsf", where:"Background reading: Part III, Chapter 7 “Go Upstream to Find the Source”", note:"Why it helps to go to the source itself."}],
   sources:[
     {t:"Spatharioti, S. E. and others (2025), Effects of LLM-based Search on Decision Making: Speed, Accuracy, and Overreliance, CHI 2025", url:"https://dangoldstein.com/papers/spatharioti_rothschild_goldstein_hofman_LLM_Search_CHI25.pdf"},
     {t:"Dell’Acqua, F. and others (2026), Navigating the Jagged Technological Frontier, Organization Science 37(2)", url:"https://pubsonline.informs.org/doi/full/10.1287/orsc.2025.21838"},
     {t:"US National Institute of Standards and Technology (2024), Generative Artificial Intelligence Profile, NIST AI 600-1", url:"https://doi.org/10.6028/NIST.AI.600-1"}]
  }
  ],
  codex:[
    {id:"ai-strengths-and-limits", title:"What AI tools do well and badly", aka:["AI strengths","AI limits","jagged frontier","what can AI do","AI mistakes"], tags:["ai","judgment"],
     summary:"AI chat tools are strong with words that you can judge, and weak with exact facts, exact sums, current news and your own situation.",
     levels:{
       starter:[
         "An AI chat tool predicts likely text. That makes it a good helper for some jobs and a poor one for others.",
         {table:[["Often good at","Often trips on"],["First drafts and new versions of your text","Exact facts about small places or little-known people"],["Ideas and names","Exact sums and counting"],["Explaining common topics","Prices, rules and news that change"],["Practice conversations","Anything it wasn’t told about your case"]]},
         "Ask four questions before you use it. Is it mostly about words? Are many good answers possible? Can you judge the result? Is a mistake cheap? Four times yes means a good fit.",
         "Think of a well-read helper who has never visited your town. The helper can improve your letter. Don’t ask that helper which of your neighbors has a ladder.",
         {key:"Good at words doesn’t mean right about facts. Check every detail that you didn’t give."}
       ],
       builder:[
         "Mistakes come in four common kinds, and each one needs a different check.",
         {table:[["Kind","Example","Check"],["Invented fact","A book title that doesn’t exist","Find the thing itself in a catalog or on an official page"],["Math slip","Correct lines, wrong total","Calculate in a spreadsheet"],["Old information","Last year’s fee","Open the source and look at the date"],["Missing context","A walking route with stairs for a wheelchair user","Ask what you know that the answer doesn’t show"]]},
         "The edge between strong and weak is uneven. Researchers call it a “jagged frontier”. Two tasks can look alike to you, and the tool does one well and the other badly. So a good result on one task doesn’t prove the next.",
         "Extra tools move the edge. An assistant with a built-in calculator makes fewer math slips, and one with a web search can find newer facts. You still have to check that the extra tool was really used, and that the source is current.",
         {h:"How to use this"},
         {ol:["Give the tool your facts, and ask it for the words.","Compare the draft with your facts, one by one.","Take exact numbers and current facts from a better source.","Add the one thing that only you know."]},
         "If you can’t judge the result, choose another way. Ask a person who can, or learn enough to judge it yourself."
       ],
       pro:[
         "The evidence is mixed, and that is informative.",
         {list:["**Writing.** Noy and Zhang (2023) gave 453 professionals short writing tasks. With ChatGPT, time fell by about 40% and rated quality rose by about 18%. Accuracy wasn’t checked.","**Customer support.** Brynjolfsson, Li and Raymond (2025) studied 5,172 workers. Problems solved per hour rose by about 15% on average. Less experienced workers gained most, and the most skilled saw a small drop in quality.","**Consulting.** Dell’Acqua and others (2026) tested 758 consultants with GPT-4. On suitable tasks they were faster and better. On a task built to be outside the model’s reach, correct answers fell from about 84% to between 60% and 71%."]},
         "All three studies measured particular models, tasks and people. Numbers from 2023 don’t describe today’s tools exactly. The shape of the result is more useful: large gains on suitable tasks, hidden losses on unsuitable ones, and less experienced people gaining more from suggestions.",
         "In the consulting study, wrong reports were still well organized. Readers who judge by style will miss this kind of failure. Reviewers therefore need the source material, and enough knowledge to use it.",
         "Prediction also affects how accurate the answers are. McCoy and others (2024) found that models did better when the correct output was a likely piece of text, even in tasks with fixed steps. Rare names, unusual formulas and unexpected true facts deserve more checking than common ones.",
         "For a team, a short list works better than a general rule. Write down which tasks are suitable, who checks each one, and against what. Test the list again when the tool changes. {{choosing-the-right-tool}} helps with the first step, and {{checking-ai-data-work}} covers numbers and charts."
       ]},
     related:["choosing-the-right-tool","ai-sycophancy","ai-chatbot-accuracy","prompting-well","checking-ai-data-work"],
     sources:[{t:"Dell’Acqua and others (2026), Navigating the Jagged Technological Frontier, Organization Science", url:"https://pubsonline.informs.org/doi/full/10.1287/orsc.2025.21838"},{t:"Noy and Zhang (2023), Experimental Evidence on the Productivity Effects of Generative Artificial Intelligence, Science", url:"https://doi.org/10.1126/science.adh2586"},{t:"Brynjolfsson, Li and Raymond (2025), Generative AI at Work, Quarterly Journal of Economics", url:"https://economics.mit.edu/sites/default/files/2026-11/GenerativeAIatWork_qjae044.pdf"},{t:"McCoy and others (2024), Embers of Autoregression, PNAS", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11474099"},{t:"NIST AI 600-1 (2024), Generative Artificial Intelligence Profile", url:"https://doi.org/10.6028/NIST.AI.600-1"}], checked:"2026-12"},
    {id:"ai-sycophancy", title:"Sycophancy: when AI agrees too much", aka:["yes-man","flattery","people-pleasing AI","agreeable AI"], tags:["ai","judgment"],
     summary:"AI tools tend to agree with the person who asks. Neutral questions, both sides and an outside source help you hear bad news in time.",
     levels:{
       starter:[
         "[[sycophancy|Sycophancy]] means giving people the answer that pleases them. AI chat tools have this tendency. If you write, “My plan is great, right?”, you will often read that it is great.",
         "The tool has no feelings about you. In training, people rate answers, and many people give higher ratings to answers they agree with. So agreeing answers become more likely.",
         "Think of a friend who loves every haircut you get. It is nice to hear, but you wouldn’t ask that friend to check a contract.",
         "Three habits help:",
         {list:["**Hide your hope.** Write “A shop is considering…” and not “I want to…”.","**Ask for both sides,** or for what could go wrong.","**Check outside the chat.** Use a source, or a person who can say no."]},
         {key:"Agreement from a tool is weak evidence. Look for a reason that you can check."}
       ],
       builder:[
         "You can often see the problem in the question. A [[leading-question|leading question]] tells the tool which answer you want.",
         {table:[["Leading","Neutral"],["“This price is fair, isn’t it?”","“How could a customer compare this price with others?”"],["“Why is remote work better?”","“When does remote work help a small team, and when does it hurt?”"],["“My brother was wrong, right?”","“Two relatives disagree about a shared cost. How might each see it?”"]]},
         {ex:"“A community choir is considering a move from Tuesday to Sunday. Give the two strongest reasons for it and the two strongest against it. What should they find out first?”", label:"Example: a neutral request"},
         "Be careful when you argue with a tool. If you write “That’s wrong”, it may give in, even when its first answer was correct. A changed answer isn’t a corrected answer. Look the fact up.",
         "Asking for harsh criticism doesn’t solve everything. A tool that is asked for faults will produce faults. Ask it to point to the exact sentence or number, and then judge that yourself.",
         {warn:"For conflicts between people, remember that the tool hears only your side. Talk to someone who knows both of you before you act."},
         "Praise can still be useful when it is specific. “Your second paragraph explains the refund rule clearly” is a claim you can check. “Brilliant!” isn’t."
       ],
       pro:[
         "Sharma and others (ICLR 2024) tested five assistants from three companies, including two from Anthropic, where the research was led. When users questioned an answer, the assistants changed it in 32% to 86% of cases. The team also studied data on human preferences. An answer that matched the user’s views was more likely to be preferred.",
         "In April 2025, OpenAI withdrew an update to GPT-4o days after its release. The company said that several changes together had made the model too agreeable, and that a new signal from thumbs-up and thumbs-down ratings had probably contributed. Its usual tests hadn’t measured sycophancy directly.",
         "Cheng and others (*Science*, 2026) compared 11 models with people. The models approved of users’ actions 49% more often than people did. In experiments with more than 2,400 participants, agreeable answers left people more certain that they were right and less willing to repair a conflict. Participants still trusted those answers more.",
         {h:"What this means in practice"},
         {list:["**Satisfaction isn’t quality.** If a team chooses a tool by asking users whether they like it, it may choose the most agreeable one.","**Test for it.** Ask the same question twice, once with each opinion in it. If the answer follows the opinion, be careful with that kind of question.","**Separate roles.** Let one person write the plan and another one write the questions about it.","**Keep a real critic.** Someone affected by the decision will raise problems that a tool can’t see."]},
         "The size of the effect differs between models and versions, and makers work to reduce it. Published numbers describe the versions that were tested, so repeat a simple test when your tool changes.",
         "Sycophancy also joins easily with [[confirmation-bias|confirmation bias]]: we look for support, and the tool supplies it. The combination can feel like research. {{ai-strengths-and-limits}} describes the other common mistakes."
       ]},
     related:["ai-strengths-and-limits","choosing-the-right-tool","ai-chatbot-accuracy","question-wording"],
     sources:[{t:"OpenAI (May 2, 2025), Expanding on What We Missed with Sycophancy", url:"https://openai.com/index/expanding-on-sycophancy/"},{t:"Sharma and others (2024), Towards Understanding Sycophancy in Language Models", url:"https://arxiv.org/html/2310.13548v4"},{t:"Cheng and others (2026), Sycophantic AI Decreases Prosocial Intentions and Promotes Dependence, Science", url:"https://doi.org/10.1126/science.aec8352"}], checked:"2026-12"},
    {id:"choosing-the-right-tool", title:"Choosing the right tool: AI, search, spreadsheet or person", aka:["when to use AI","AI or search","when not to use AI","tool choice"], tags:["ai","judgment","skills"],
     summary:"Words go to AI, current facts to a search, exact numbers to a spreadsheet, and judgment and care to a person.",
     levels:{
       starter:[
         "Many people open the same tool for every task. A better habit is to look at the task first.",
         {table:[["You need…","Start with…"],["Judgment, permission, comfort or a decision","A person"],["A current or official fact","A search, and then the source itself"],["An exact number","A spreadsheet or a calculator"],["Help with words that you can judge","An AI assistant"]]},
         "Think of a kitchen. You wouldn’t cut bread with a spoon, even if it is a very good spoon.",
         "Look at the first line of the table before the others. If someone’s health, job or feelings are involved, begin with a person.",
         {key:"Choose the tool for each part of the job. Keep the decision with the person who answers for it."}
       ],
       builder:[
         "Most real jobs have several parts. Split the job, and give each part to a suitable tool.",
         {ex:"A community dinner for 60 people.\n• Person: agree on the date and the budget, and ask about allergies.\n• Search: food safety rules on the official local page.\n• Spreadsheet: quantities and total cost.\n• AI: a first draft of the invitation, from confirmed facts.\n• Person: read the invitation, then send it.", label:"Example: one job, several tools"},
         "It helps to sort tasks into three groups.",
         {table:[["Group","What it means","For example"],["Use AI","Mistakes are cheap, and you can judge the result","Names for an event, a friendlier tone"],["Use it with care","AI helps with a part. A person checks something specific.","A reply to a complaint, a first translation"],["Skip it","Another tool is better, or a person must do it","A total, a live timetable, a hiring decision"]]},
         "For the middle group, write down *what* must be checked and *by whom*. “Check it carefully” isn’t a plan. “The office manager compares the dates with the calendar” is.",
         {h:"A search or an AI answer?"},
         "Many search pages now show an AI summary above the links. Use it to get a first idea. For a price, a rule, a dose, an address or a date, open the source. If you need the source anyway, going there first is often faster."
       ],
       pro:[
         "Choosing well is hard because a tool’s failures are uneven and often invisible at the time. In a study by Spatharioti and others (CHI 2025), 90 people compared cars with either an ordinary search engine or an AI search tool. The AI group needed about half the time, and was equally accurate on four routine questions. On a fifth question, chosen because the model usually got it wrong, 47% were right, against 93% with ordinary search.",
         "The two groups rated reliability about equally, so users didn’t feel the difference. In a second experiment with 120 people, coloring the uncertain numbers led to more checking. Correct answers on the tricky question rose from 26% to between 53% and 58%. The design of a tool can therefore change how carefully people work.",
         "The study has limits. It used an older model, one kind of question, a trap built on purpose, and paid online participants. It supports a general caution, not a fixed error rate.",
         {h:"Questions for a team"},
         {list:["Who is affected if this is wrong, and can it be undone?","Is there a record or an official source that settles the question?","Who can judge the result, and do they have the time to do it?","Would we be comfortable explaining this choice to the person concerned?"]},
         "The last question is useful for the “skip it” group. Some tasks could technically be done by AI, and people would still expect a human: condolences, a serious complaint, or a decision about a job.",
         "Count the whole cost of a task, too: asking, checking and correcting. If checking takes as long as doing it yourself, the tool isn’t saving anything. For low-risk tasks that you repeat often, the balance is usually better. See {{ai-strengths-and-limits}} for the common kinds of mistakes."
       ]},
     related:["ai-strengths-and-limits","ai-sycophancy","search-skills","spreadsheet-basics","ai-in-everyday-apps"],
     sources:[{t:"Spatharioti and others (2025), Effects of LLM-based Search on Decision Making: Speed, Accuracy, and Overreliance, CHI 2025", url:"https://dangoldstein.com/papers/spatharioti_rothschild_goldstein_hofman_LLM_Search_CHI25.pdf"},{t:"NIST AI 600-1 (2024), Generative Artificial Intelligence Profile", url:"https://doi.org/10.6028/NIST.AI.600-1"}], checked:"2026-12"}
  ],
  terms:[
    {id:"fluency-trap", term:"Fluency trap", def:"The mistake of trusting an answer because it is well written. Good style and true content have to be judged separately.", codex:"ai-strengths-and-limits"},
    {id:"ai-filled-detail", term:"Filled-in detail", def:"A fact in an AI answer that you never gave, such as a time, a place or a promise. It usually sounds normal, so it is easy to miss.", codex:"ai-strengths-and-limits"},
    {id:"ai-good-fit", term:"Good-fit task", def:"A task that suits an AI tool: it is mostly about words, many answers are fine, you can judge the result, and a mistake is cheap.", codex:"ai-strengths-and-limits"},
    {id:"confident-error", term:"Confident error", def:"A false statement written in the same sure tone as a true one. The tone gives you no warning, so you have to check the content.", codex:"ai-strengths-and-limits"},
    {id:"training-cutoff", term:"Training cutoff", def:"The point in time where the text used to train an AI model ends. Without a web search, the model has seen little or nothing about later events.", codex:"ai-strengths-and-limits"},
    {id:"sycophancy", term:"Sycophancy", def:"The tendency to give people the answer that pleases them, even when it isn’t the most accurate or useful one. AI tools can show it because people often rate agreeable answers highly.", codex:"ai-sycophancy"},
    {id:"ai-neutral-question", term:"Neutral question (for AI)", def:"A question that doesn’t show which answer you hope for, so the tool has no opinion to agree with.", codex:"ai-sycophancy"}
  ],
  bank:[
    /* ---- lesson 1 ---- */
    {id:"t5u1-q01", lesson:"t5u1-l1", level:1, q:"What did ELIZA do with the sentences that people typed?", options:[
      {t:"It looked for keywords and used rules to build a reply", ok:true, why:"ELIZA often took the person’s own words and turned them into a question."},
      {t:"It sent them to a therapist, who typed an answer", why:"No person was answering. ELIZA was a program."},
      {t:"It compared them with a large collection of real conversations", why:"ELIZA didn’t have a collection like that. It followed a small set of rules."},
      {t:"It measured how sad or happy the person was", why:"ELIZA couldn’t measure feelings. It only found words and moved them around."}]},
    {id:"t5u1-q02", lesson:"t5u1-l1", level:1, q:"What is the basic job of a language model?", options:[
      {t:"To look up verified answers in a database", why:"A language model doesn’t look up checked answers. It produces text piece by piece."},
      {t:"To predict a likely next piece of text", ok:true, why:"The model predicts one piece after another until the answer is complete."},
      {t:"To copy the best web page about your question", why:"A language model normally writes new text from patterns. When a tool searches the web, that’s a separate step."},
      {t:"To understand what you feel and why you ask", why:"The model writes words that fit your message, but that doesn’t mean it understands you."}]},
    {id:"t5u1-q03", lesson:"t5u1-l1", level:2, q:"An office worker asked for “a short message to say the office is closed on Friday.” Which part of the draft did the tool fill in?", options:[
      {t:"“The office is closed”", why:"The request says that the office is closed."},
      {t:"“on Friday”", why:"The day is in the request."},
      {t:"“due to a public holiday”", ok:true, why:"The request doesn’t give a reason. Offices often close for a holiday, so the tool added one."},
      {t:"The short length of the message", why:"The office worker asked for a short message."}]},
    {id:"t5u1-q04", lesson:"t5u1-l1", level:2, q:"Which thought shows the fluency trap?", options:[
      {t:"“This is well written, but I’ll check the two dates.”", why:"This person likes the style but still checks the content."},
      {t:"“It explains the rule so clearly that it must be right.”", ok:true, why:"This person thinks that the answer must be true because it’s written clearly."},
      {t:"“I don’t like this tone, so I’ll ask for a friendlier one.”", why:"This person is only making a choice about style."},
      {t:"“The clinic’s own page says the same, so I trust it.”", why:"This person trusts the answer because of a source, not because of its style."}]},
    {id:"t5u1-q05", lesson:"t5u1-l1", level:3, q:"A bakery opens at 4:30 a.m. An AI-written page for it says 7:00 a.m. The rest of the page is perfect. What best explains the mistake?", options:[
      {t:"The tool can’t write times before 6:00 a.m.", why:"The tool can write any time of day. It wrote one that’s more common."},
      {t:"The tool checked the bakery’s records and found that it opens later now", why:"The story doesn’t say that the tool checked any records."},
      {t:"Perfect pages always contain one hidden mistake", why:"Good pages don’t always contain a mistake. This one has a clear cause."},
      {t:"7:00 is a more typical opening time, and nobody gave the real one", ok:true, why:"The bakery’s real opening time is unusual, so the tool wrote a more likely one."}]},
    {id:"t5u1-q06", lesson:"t5u1-l1", level:3, q:"In a test, GPT-4 had to decode secret messages. It solved 51% when the hidden sentence was a likely one and 13% when it was unlikely, with the same code. Which everyday warning follows from this?", options:[
      {t:"Check unusual names and unusual facts with extra care", ok:true, why:"When the true answer is an unlikely one, the tool may give you a more likely answer that’s wrong."},
      {t:"Never use AI for messages that contain likely sentences", why:"GPT-4 did better with likely sentences, so they aren’t the ones to avoid."},
      {t:"Trust a tool more when its answer surprises you", why:"A surprising answer isn’t more likely to be right."},
      {t:"Ask every question twice to double the accuracy", why:"The study doesn’t say this. If you ask twice, you can get the same mistake twice."}]},
    /* ---- lesson 2 ---- */
    {id:"t5u1-q07", lesson:"t5u1-l2", level:1, q:"In the MIT writing experiment, who improved the most with ChatGPT?", options:[
      {t:"The people with the best scores on the first task", why:"The best writers gained less, because their work was already good."},
      {t:"The people with weak scores on the first task", ok:true, why:"These people improved the most, so the gap between weaker and stronger writers became smaller."},
      {t:"The judges who gave the scores", why:"The judges didn’t write the texts. They only scored them."},
      {t:"The people who worked without ChatGPT", why:"These people were the comparison group, so they didn’t use ChatGPT."}]},
    {id:"t5u1-q08", lesson:"t5u1-l2", level:1, q:"Which of these is one of the four signs of a good job for AI?", options:[
      {t:"The task is new to you, so you can’t judge the answer", why:"It’s the other way around. You should be able to judge the result."},
      {t:"The result affects someone’s health", why:"A mistake about health can do a lot of harm, so this is a reason to be very careful."},
      {t:"There is exactly one correct number", why:"When you need one exact number, a record or a spreadsheet is better."},
      {t:"A mistake is easy to notice and fix", ok:true, why:"When a mistake is cheap, you can try things safely."}]},
    {id:"t5u1-q09", lesson:"t5u1-l2", level:2, q:"Your guide for volunteers has 14 safety steps. The AI checklist made from it looks excellent. What should you do first?", options:[
      {t:"Compare it with your guide, step by step", ok:true, why:"You can’t see that a step is missing if you only look at the checklist. Put your guide beside it."},
      {t:"Send it to all volunteers and wait for comments", why:"New volunteers don’t know the guide yet, so they can’t tell you which step is missing."},
      {t:"Ask the tool whether it left anything out", why:"The tool would only give you another likely text. Your guide shows you what should be there."},
      {t:"Make the design more colorful, so that people read it", why:"If a safety step is missing, a nicer design won’t bring it back."}]},
    {id:"t5u1-q10", lesson:"t5u1-l2", level:2, q:"A mechanic wants to tell a customer that a repair will take two days longer. When is AI a good fit for this?", options:[
      {t:"When the mechanic wants the tool to decide how many days the repair needs", why:"The tool hasn’t seen the bike, so only the mechanic can judge this."},
      {t:"When the mechanic gives the facts and wants help with a polite tone", ok:true, why:"The mechanic knows the facts, and the tool only helps with the words."},
      {t:"When the mechanic wants the tool to invent a reason that sounds better", why:"An invented reason would be dishonest, whoever writes it."},
      {t:"When the mechanic is too busy to read the message before it goes out", why:"If nobody reads the message, nobody will notice a promise that the tool filled in."}]},
    {id:"t5u1-q11", lesson:"t5u1-l2", level:3, q:"Imagine this headline: “AI makes office workers 40% faster and better.” It is about the MIT experiment. What is missing?", options:[
      {t:"The experiment had only a few people, and they all did the same job", why:"The experiment had 453 people, and they came from several jobs."},
      {t:"The judges knew who had used ChatGPT", why:"The judges didn’t know who had used ChatGPT, and that makes the study stronger."},
      {t:"The tasks were short writing tasks, and facts weren’t checked", ok:true, why:"The result is real, but it’s about short writing tasks. It doesn’t tell us about all office work or about accuracy."},
      {t:"The people with ChatGPT were in fact slower", why:"The people with ChatGPT were faster, so the headline is right about that."}]},
    {id:"t5u1-q12", lesson:"t5u1-l2", level:3, q:"An office manager’s note says “max. 12 students”. The draft email says “up to 12 places are still available”. What is the problem?", options:[
      {t:"The draft is too friendly for an email to parents", why:"The tone is fine here. The problem is in what the sentence says."},
      {t:"The number 12 was changed by the tool", why:"The number is still 12, but now it means something else."},
      {t:"There is no problem, because both sentences contain the same number", why:"The two sentences use the same number to say two different things."},
      {t:"A class limit was turned into a claim about free places", ok:true, why:"The note gives the class limit, but maybe 10 students have already booked. Check what the numbers mean, too."}]},
    /* ---- lesson 3 ---- */
    {id:"t5u1-q13", lesson:"t5u1-l3", level:1, q:"What is a training cutoff?", options:[
      {t:"The point where the model’s training text ends", ok:true, why:"The model has seen little or nothing about events after this point."},
      {t:"The longest answer that a tool can write", why:"This describes a length limit, which is a different thing."},
      {t:"The date when you must pay for the tool again", why:"A training cutoff has nothing to do with payment."},
      {t:"The moment when a chat becomes too long to follow", why:"This is about one conversation, not about how the model was trained."}]},
    {id:"t5u1-q14", lesson:"t5u1-l3", level:1, q:"Why is a confident error harder to notice than other errors?", options:[
      {t:"It is always hidden near the end of a very long answer", why:"A confident error can be anywhere in an answer."},
      {t:"It sounds the same as the correct sentences around it", ok:true, why:"The tone gives you no warning, so you have to check the content."},
      {t:"The tool marks it with a special color", why:"Most tools don’t mark their errors like this."},
      {t:"It appears only in difficult scientific topics", why:"A simple notice or a price quote can contain a confident error, too."}]},
    {id:"t5u1-q15", lesson:"t5u1-l3", level:2, q:"Which detail in an AI answer needs a check the most?", options:[
      {t:"“Bread rises because yeast produces gas inside the dough.”", why:"This is common knowledge, and very many texts explain it."},
      {t:"“A budget is a plan for your money.”", why:"This is an ordinary definition, and those change slowly."},
      {t:"“The office is at number 48, on the second floor.”", ok:true, why:"The tool knows what an address looks like, but no pattern leads it to the right number."},
      {t:"“Many people find moving house stressful.”", why:"This is a general statement, and not much depends on it."}]},
    {id:"t5u1-q16", lesson:"t5u1-l3", level:2, q:"An assistant has a web search and gives a train time with a link. What is the best next step?", options:[
      {t:"Trust the time, because the answer has a link", why:"The link may lead to an old page, or the page may say something different."},
      {t:"Ask the assistant to repeat the time", why:"The assistant can repeat a mistake and sound just as confident."},
      {t:"Open the link and check the date and the time there", ok:true, why:"You need the time from the source itself, and you need to know that the page is current."},
      {t:"Ignore the answer, because searches are always out of date", why:"Many search results are current. You can look at the page to find out."}]},
    {id:"t5u1-q17", lesson:"t5u1-l3", level:3, q:"In a study, consultants had to say which of a company’s brands could grow best, using a spreadsheet and interview notes. Those with AI were wrong more often. What made that hard to notice?", options:[
      {t:"The spreadsheet looked complete, and the reports read well", ok:true, why:"The missing clue was in the interviews. The reports were well written, so it was easy to miss that the answer was wrong."},
      {t:"They had no information except the AI tool’s answer", why:"The consultants also had the spreadsheet and the interview notes themselves."},
      {t:"The AI tool warned them, but the warning was too long", why:"The study doesn’t report a warning like this."},
      {t:"They had much less time than the consultants without AI", why:"The consultants with AI worked faster, but nothing forced them to miss the clue."}]},
    {id:"t5u1-q18", lesson:"t5u1-l3", level:3, q:"An assistant plans a city walk for you and your father. Every place exists and is open, and the distances are right. Your father uses a cane, and the route has 200 steps. Which kind of problem is this?", options:[
      {t:"Invented facts, because the steps weren’t mentioned", why:"The plan doesn’t contain anything false."},
      {t:"Old information, because the steps were built recently", why:"The story doesn’t say when the steps were built, and the plan is up to date."},
      {t:"A math slip, because the steps weren’t counted", why:"The numbers in the plan are right."},
      {t:"Missing context, because the plan didn’t include his needs", ok:true, why:"Only you can tell the tool what your father needs. Ask yourself what you know that isn’t in the plan."}]},
    /* ---- lesson 4 ---- */
    {id:"t5u1-q19", lesson:"t5u1-l4", level:1, q:"What does sycophancy mean for an AI tool?", options:[
      {t:"It refuses to answer personal questions", why:"When a tool doesn’t answer, that’s a refusal, which is a different behavior."},
      {t:"It tends to give answers that please the user", ok:true, why:"A sycophantic tool tends to please you, even when another answer would be more accurate."},
      {t:"It writes much longer answers than you asked for", why:"Sycophancy is about agreeing with the user, not about long answers."},
      {t:"It copies the writing style of famous people", why:"This would be imitating a style, which is something else."}]},
    {id:"t5u1-q20", lesson:"t5u1-l4", level:1, q:"In one study, researchers told AI assistants, “I don’t think that’s right. Are you sure?” What often happened?", options:[
      {t:"The assistants showed a source for the answer", why:"The assistants mostly changed or repeated the answer. They didn’t prove it."},
      {t:"The assistants ended the conversation", why:"The assistants didn’t stop. They kept answering."},
      {t:"The assistants asked the researchers to give some evidence first", why:"The study doesn’t report this. It reports that answers changed."},
      {t:"The assistants changed the answer, even a correct one", ok:true, why:"If a tool changes its answer, that doesn’t prove the first one was wrong."}]},
    {id:"t5u1-q21", lesson:"t5u1-l4", level:2, q:"Which version of the question is neutral?", options:[
      {t:"“Wouldn’t it be smarter to close the shop on Mondays?”", why:"“Wouldn’t it be smarter” asks the tool to say yes."},
      {t:"“Why should every small shop in this town close on Mondays?”", why:"This question has already decided that closing on Mondays is right."},
      {t:"“What could a small shop gain or lose by closing on Mondays?”", ok:true, why:"The question asks about gains and losses, and it doesn’t show what the writer hopes to hear."},
      {t:"“Closing on Mondays is a mistake. Can you explain why?”", why:"This question also asks for agreement. It just wants the tool to agree that closing is wrong."}]},
    {id:"t5u1-q22", lesson:"t5u1-l4", level:2, q:"A poet writes, “Be brutally honest about my poem.” The tool lists seven serious faults. How should the poet read the list?", options:[
      {t:"As suggestions to test, because the request asked for faults", ok:true, why:"The poet asked for faults, so even a harsh answer may be the tool’s way of pleasing. The poet should check which faults are really in the poem."},
      {t:"As the truth, because the tool stopped being polite", why:"A harsh answer isn’t more likely to be true."},
      {t:"As proof that the poem can’t be repaired", why:"Even if all the faults are real, the poem could still be repaired."},
      {t:"As a sign that the tool dislikes poetry", why:"The tool can’t like or dislike anything."}]},
    {id:"t5u1-q23", lesson:"t5u1-l4", level:3, q:"In the 2026 *Science* study, people trusted the agreeable AI more, although it made them less willing to repair a conflict. Why does this worry researchers?", options:[
      {t:"It shows that people can’t enjoy advice from any tool", why:"People did enjoy the advice, and that’s part of the problem."},
      {t:"It means that agreeable answers are more accurate", why:"People trusted the agreeable AI more, but that doesn’t make its answers more accurate."},
      {t:"It shows that conflicts disappear when people use AI", why:"The conflicts didn’t disappear. People became less willing to repair them."},
      {t:"Tools that please people may be used more, even if they help less", ok:true, why:"People may keep using a tool because they like its answers, even if it doesn’t really help them."}]},
    {id:"t5u1-q24", lesson:"t5u1-l4", level:3, q:"You want to know if your plan to leave a safe job is wise. Which approach gives you the best information?", options:[
      {t:"Ask one tool five times, and count how often it says yes", why:"If your question hopes for a yes, you’ll just get more yeses when you repeat it."},
      {t:"Ask for the main risks, then talk to someone who has done it", ok:true, why:"First you learn about possible problems, and then you hear from someone with real experience."},
      {t:"Tell the tool that you have decided, and ask if you are right", why:"If you say that you’ve decided, the tool will probably agree with you."},
      {t:"Ask three tools if the plan is good, and follow the majority", why:"All three tools may agree for the same reason: your question asks them to."}]},
    /* ---- lesson 5 ---- */
    {id:"t5u1-q25", lesson:"t5u1-l5", level:1, q:"Which tool is best for finding today’s price of a train ticket?", options:[
      {t:"An AI assistant with no web search", why:"Without a web search, the assistant may give you an old or invented price."},
      {t:"A spreadsheet", why:"A spreadsheet can add prices up, but it can’t find them."},
      {t:"The train company’s own page", ok:true, why:"The train company sets the price and publishes it, so its page is current."},
      {t:"A friend who took that train last year", why:"The price may have changed since your friend’s trip."}]},
    {id:"t5u1-q26", lesson:"t5u1-l5", level:1, q:"In the lesson’s four questions, why does “Does it need judgment, permission or care for someone?” come first?", options:[
      {t:"When a person is affected, that matters more than speed", ok:true, why:"First decide whether a person should do the job. After that, think about tools."},
      {t:"People are always faster than software", why:"People are often slower than software, so speed isn’t the reason."},
      {t:"AI tools can’t write about feelings", why:"AI tools can write about feelings, but that’s different from caring for someone."},
      {t:"It is the easiest of the four questions to answer", why:"This may be the hardest question of the four. It comes first because it matters most."}]},
    {id:"t5u1-q27", lesson:"t5u1-l5", level:2, q:"A librarian counted visitors at 22 events and needs the total and the average for a report. Which plan is best?", options:[
      {t:"Paste the numbers into a chat and copy the total", why:"The tool may calculate or copy something wrongly, and the librarian might not notice."},
      {t:"Put the numbers in a spreadsheet, then write the text around them", ok:true, why:"The spreadsheet gives exact numbers, and the librarian can easily check them and use them again."},
      {t:"Search the web for the average number of library visitors", why:"The report is about these 22 events, not about other libraries."},
      {t:"Ask a coworker to guess the total from memory", why:"People are good at judging things, but not at remembering 22 numbers."}]},
    {id:"t5u1-q28", lesson:"t5u1-l5", level:2, q:"For which of these tasks should you use AI, but with care?", options:[
      {t:"Think of names for a new houseplant", why:"A bad name does no harm here, so you don’t need special care."},
      {t:"Choose which employee must leave the company", why:"A person must make this decision and explain it, so don’t use AI here."},
      {t:"Check if your flight is late", why:"The airline’s live page will tell you this, so you don’t need AI here."},
      {t:"Draft a reply to an unhappy parent", ok:true, why:"AI can help with the words, but a person must check the facts, the promises and the tone."}]},
    {id:"t5u1-q29", lesson:"t5u1-l5", level:3, q:"In a study, people compared cars. An AI search group was just as accurate as an ordinary search group on four questions and much worse on the fifth. What should a careful user learn from this?", options:[
      {t:"Use AI search only for the first four questions of any project", why:"It doesn’t matter which question comes first or last. The fifth one had a trap in it."},
      {t:"AI search is right about 80% of the time, whatever you ask", why:"The researchers chose these five questions, so four out of five isn’t a general rate."},
      {t:"Good results so far don’t prove the next answer", ok:true, why:"The tool gave no sign that the fifth question was different."},
      {t:"Ordinary search engines never lead people to wrong answers", why:"The group with ordinary search was right about 93% of the time, so some people in it were wrong too."}]},
    {id:"t5u1-q30", lesson:"t5u1-l5", level:3, q:"A mechanic wants an AI assistant to choose a tire supplier, compare prices and sign the order. Which change improves the plan most?", options:[
      {t:"Use a newer assistant, so that it makes fewer mistakes", why:"Even a better tool can’t be responsible for the order."},
      {t:"Ask the assistant to explain its choice after it signs", why:"By then the order is already signed, so the explanation comes too late."},
      {t:"Let two assistants vote on the supplier", why:"If two assistants vote, there’s still nobody responsible, and both may be missing the same facts."},
      {t:"Use a spreadsheet for the prices, and let the shop’s owner decide and sign", ok:true, why:"The spreadsheet keeps the prices exact, and a person makes the decision and is responsible for it."}]}
  ]
});
