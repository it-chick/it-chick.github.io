/* Working with AI · Unit 7 · Final project: a responsible workflow */
ICA.addUnit({
  id:"t5u7", track:"t5", n:7, title:"Final project: a responsible workflow", icon:"🛠️",
  blurb:"Bring the whole track together in one small, useful project. You choose a real task, map which steps stay human, write privacy and checking rules, test the plan on old work, and finish with a one-page guide that a coworker could follow. A complete model, a library’s events bulletin, is built next to yours, lesson by lesson. You don’t need an AI account, and ready-made settings are included.",
  goals:[
    "Choose a small, repeated task where AI help makes sense, and explain why",
    "Map a task step by step, and mark what a person must do or decide",
    "Write privacy, checking and stop rules that another person can follow",
    "Test a workflow on old work, find causes of mistakes, and plan for failure",
    "Write a one-page guide for a coworker, and test it with a reader"
  ],
  read:[
    {book:"ofis", where:"Chapter 12, Section 12.3 “Ethics of Artificial Intelligence Development and Machine Learning”", note:"Background for the whole unit, from a college textbook on information systems."},
    {book:"nistgai", where:"Section 2.7 “Human-AI Configuration”", note:"A short official description of what can go wrong between people and AI systems, such as trusting them too much."}
  ],
  checkpoint:["t5u7-q02","t5u7-q04","t5u7-q06","t5u7-q08","t5u7-q10","t5u7-q14","t5u7-q16","t5u7-q17","t5u7-q21","t5u7-q23","t5u7-q26","t5u7-q29"],
  cpBank:[
    {id:"t5u7-cp01", lesson:"t5u7-l1", level:1, q:"A theater wants to try AI for the first time. Which idea passes all four questions?", options:[
      {t:"Choose which actors are invited to try out for the new play", why:"Choosing who gets an audition is a decision about people. A mistake may be unfair to somebody and hard to undo."},
      {t:"Write the sign for the 100th anniversary, which is next Saturday", why:"The theater needs this sign only once, so planning a whole workflow for it isn’t worth the effort."},
      {t:"Draft each month’s program note from the approved schedule", ok:true, why:"The note comes back every month, you can check it against the schedule, and mistakes can be fixed. There’s nothing private in it either."},
      {t:"Answer emails from members who can’t pay their fee", why:"These emails contain private details about money, and the members need an answer from a kind person."}]},
    {id:"t5u7-cp02", lesson:"t5u7-l2", level:1, q:"In a map, a step says: “Work out the total cost of the order.” Which label fits best?", options:[
      {t:"Plain tool: use a spreadsheet formula", ok:true, why:"You add up an order the same way every time, so a formula gives you the right total every time."},
      {t:"AI drafts, and a person checks the sum", why:"A chatbot can make mistakes in math. A spreadsheet formula is simpler and more reliable."},
      {t:"Person: add the numbers up by hand each time", why:"Adding by hand is slow, and people make mistakes with long lists."},
      {t:"No label, because the total isn’t important", why:"Someone will pay this amount, so the total does matter."}]},
    {id:"t5u7-cp03", lesson:"t5u7-l3", level:1, q:"Why does a stop rule need a second half, after “Stop if…”?", options:[
      {t:"To name the person who made the mistake", why:"A stop rule helps people get the work done safely. It isn’t there to blame anyone."},
      {t:"To explain to readers how AI tools produce text", why:"Someone who’s in a hurry can’t do much with background information like this."},
      {t:"To give the AI tool one more chance to get it right", why:"When the stop rule applies, the tool has already failed often enough."},
      {t:"To say how the job gets done without the tool", ok:true, why:"The work still has to be finished, so the second half of the rule names another way to do it."}]},
    {id:"t5u7-cp04", lesson:"t5u7-l1", level:2, q:"You want to use AI for a cooking club’s shopping list. The dishes change each week, and the recipes are on a shared page. What could you check the list against?", options:[
      {t:"Your own feeling for what a dish needs", why:"You can’t rely on a feeling here. You may miss a small amount or an unusual ingredient."},
      {t:"The recipes on the shared page", ok:true, why:"The recipes show each ingredient and amount, so you can compare them with the list line by line."},
      {t:"The same AI tool, with the question “Is this right?”", why:"The tool can repeat its own mistake, so you need to check the list against a source outside the tool."},
      {t:"Last week’s shopping list for the club", why:"The dishes have changed since then, so last week’s list is for different food."}]},
    {id:"t5u7-cp05", lesson:"t5u7-l2", level:2, q:"A travel office uses an assistant that can draft **and** send emails. The office is new to this. What is the best setting for its first month?", options:[
      {t:"It sends emails by itself, and a person reads them all on Friday", why:"An email that’s been sent can’t be taken back, so a check on Friday comes too late."},
      {t:"It sends short emails by itself, because short texts have fewer mistakes", why:"A short email can still have a wrong date or price."},
      {t:"It drafts, and a person compares and presses “Send”", ok:true, why:"It’s hard to undo an email once it’s sent, so the person should check it before that."},
      {t:"It sends emails by itself, with a line that says “Written by AI”", why:"It’s good to tell people about the AI, but this line doesn’t correct a wrong date."}]},
    {id:"t5u7-cp06", lesson:"t5u7-l3", level:2, q:"An animal shelter turns notes into adoption posts with AI. One note says: “Brown dog, 4 years, friendly. **Not** with cats. [Owner’s name and address] gave him to us because she is ill.” What should go into the tool?", options:[
      {t:"The whole note, because the shelter can remove private parts from the post later", why:"By then, the tool would already have received a private person’s name, address and health news."},
      {t:"“Brown dog, 4 years, friendly.”", why:"The private details are gone, but so is the important condition about cats."},
      {t:"“Brown dog, 4 years, friendly. Given to us by a woman who is ill.”", why:"This version still includes news about a person’s health, and the condition about cats is missing."},
      {t:"“Brown dog, 4 years, friendly. Not with cats.”", ok:true, why:"This version leaves out the private details and keeps the condition that families need to know."}]},
    {id:"t5u7-cp07", lesson:"t5u7-l4", level:2, q:"A hotel tests AI-drafted replies on 50 old guest questions. Its pass bar says “no more than 2 corrections”. The result is 6. The manager says, “6 is close. Let’s start.” What is the best answer?", options:[
      {t:"“Let’s look for the cause, change one thing, and test again.”", ok:true, why:"The hotel set the bar to protect its guests. The six corrections show the team where to look for the cause."},
      {t:"“Let’s change the bar to 6, because it was only a first guess.”", why:"If you move the bar to fit the result, any result would pass, and the bar wouldn’t tell you anything."},
      {t:"“Let’s start, and ask guests to tell us about mistakes.”", why:"The guests would be testing the replies for the hotel, on their real trips."},
      {t:"“Let’s test the same questions until the result is 2 or less.”", why:"If nothing changes between the tests, you’re only waiting for a lucky result."}]},
    {id:"t5u7-cp08", lesson:"t5u7-l5", level:2, q:"You ask a new coworker to read your guide. She says, “First I’d paste the customer’s email.” The guide says “Remove personal details” in step 4, after pasting. What should you do?", options:[
      {t:"Tell her that she should read all the steps before she begins", why:"Most people follow the steps in order as they read them, so the order on the page has to be right."},
      {t:"Add a sentence in bold letters about how important privacy is", why:"Even in bold letters, the step would still come too late."},
      {t:"Move that step before the pasting step", ok:true, why:"The details have to come out before the tool sees them. Your coworker has found a real mistake in the guide."},
      {t:"Nothing, because she would have found step 4 in the end", why:"By the time she reached step 4, the private details would already be in the tool."}]},
    {id:"t5u7-cp09", lesson:"t5u7-l2", level:3, q:"A clinic’s guide says, “The assistant compares the leaflet with the approved text. The assistant also confirms that the medicine advice is correct.” The assistant has no medical training. What should change?", options:[
      {t:"The assistant should get more time for both of the checks", why:"The assistant has no medical training, and more time doesn’t change that."},
      {t:"A nurse or doctor should do the second check", ok:true, why:"Anyone careful can compare two texts, but you need training to judge medical advice. So two different people should do these checks."},
      {t:"The first check should be removed, because the second one covers it", why:"The comparison finds numbers and “do not” sentences that got lost, so the clinic still needs it."},
      {t:"The AI tool should confirm the medicine advice, and the assistant should sign", why:"In that case, nobody with medical training has checked the advice."}]},
    {id:"t5u7-cp10", lesson:"t5u7-l3", level:3, q:"During a dry run, a club sees that two entries lost the words “members only”. Which pair of changes answers the problem best?", options:[
      {t:"The request says “Keep every condition”, and the checker looks for “only” and “not”", ok:true, why:"The new request makes the mistake rarer, and the checker catches it when it still happens."},
      {t:"The request says “Be more careful”, and the checker reads more slowly", why:"Both of these are only wishes. They don’t say what to keep or what to look for."},
      {t:"The tool is replaced, and the checker is no longer needed", why:"A different tool can lose conditions too, so someone still has to check."},
      {t:"The entries become longer, and readers are asked to phone if unsure", why:"A longer entry may still leave out the condition, and readers won’t know that they should ask."}]},
    {id:"t5u7-cp11", lesson:"t5u7-l4", level:3, q:"A choir’s AI-drafted email gave the wrong concert date to 200 people. Its guide says, “Send a correction the same day, and write in the log.” It is the third wrong date this season. What else should the choir do?", options:[
      {t:"Tell readers that the AI tool, not the choir, chose the wrong date", why:"The choir sent the email, so the choir is responsible for it."},
      {t:"Send every email twice from now on, in case one has a mistake", why:"If the date is wrong in the first email, it’s wrong in the second one too."},
      {t:"Stop writing in the log, because three entries look bad", why:"The log shows the choir that the same mistake keeps coming back, so they need it."},
      {t:"Look for the cause, and test before the next email", ok:true, why:"When the same mistake happens three times, something in the workflow is letting it through."}]},
    {id:"t5u7-cp12", lesson:"t5u7-l5", level:3, q:"Two guides describe the same task. Guide A has three pages about how AI works and ends with “Always check!” Guide B has one page: seven steps, a source for each check, and a stop rule. A new worker is alone today. Which is better, and why?", options:[
      {t:"Guide A, because people work more safely when they understand the technology first", why:"Background can help on another day. Today, the worker needs to know what to do."},
      {t:"Guide A, because “Always check!” reminds people that they are responsible", why:"“Always check!” is only a wish. It doesn’t tell the worker what to compare, or with what."},
      {t:"Guide B, because the worker can act on each line", ok:true, why:"Someone who works alone can’t ask anyone. The steps, the sources and the stop rule answer the questions they’ll have."},
      {t:"Guide B, because a shorter guide is always better than a longer one", why:"A guide isn’t better just because it’s short. One page without sources or a stop rule would be weak too."}]}
  ],
  lessons:[
  /* ===================== LESSON 1 · Choose a real setting ===================== */
  {id:"t5u7-l1", title:"Choose a real setting", minutes:55,
   hook:{q:"In 2021, researchers in Sweden began a large test of AI in breast cancer screening. Radiologists, the doctors who read the images, were in short supply. What job did the AI get?", options:["Deciding which women had cancer","Sorting the images by risk and marking suspicious areas","Telling the women their results","Reading all the images alone at night"], answer:1,
     reveal:"**Sorting and marking.** The software gave each set of images a risk score and marked areas to look at. Radiologists still read the images and decided whom to call back. The job was narrow, and people could check it. That is how a good AI project starts: with one small, clear job. In this lesson you choose yours."},
   goals:[
     "Tell a setting, a task and a workflow apart",
     "Use four questions to choose a good first task",
     "Say when a simpler tool, or no tool, is the better choice",
     "Write a task card, the first part of your final guide"
   ],
   learn:[
    {h:"One narrow job", body:[
      {lead:"In April 2021, a large medical trial started in southwest Sweden. Its name was MASAI, short for Mammography Screening with Artificial Intelligence."},
      "A mammogram is an X-ray image of the breast. In standard screening there, two radiologists read every exam. That is careful work, and there are too few radiologists to do it.",
      "The team was led by Kristina Lång of Lund University. Notice where the plan starts: with a clear problem, not with a tool. There was a lot of reading, and there were few readers. In the trial, the software had one narrow job. It scored each exam from 1 to 10 for risk and marked suspicious areas. The scores decided how many radiologists would read the exam. The radiologists decided everything else.",
      "By December 2022, more than 105,000 women had joined the trial. You will follow this story through the unit, because the team did each thing that you are about to do: choose, map, set rules, test and explain.",
      "One difference matters. This was not a chatbot. It was software built for one kind of image, tested by doctors under strict research rules. Your project will be much smaller and much safer. The habits are the same."
    ]},
    {h:"Setting, task, workflow", body:[
      "Three words will help you plan.",
      {table:[["Word","Meaning","Example"],["Setting","The place and the people","A public library and its readers"],["Task","One job with a clear result","Write this week’s events bulletin"],["Workflow","The steps of the task, in order, with a person for each step","Collect messages, clean them, draft, check, approve, send"]]},
      "An **[[ai-workflow|AI workflow]]** is a workflow in which an AI tool does one or more of the steps. People do the rest, and one person is responsible for the result.",
      "At the end of this unit, you will have a one-page guide to one workflow. Each lesson adds a part: a task card, a map, rules, a test with a plan for failure, and then the finished page."
    ]},
    {h:"Four questions for a first task", body:[
      "“Use AI at work” is too big to plan. One task is not. Before you choose, ask four questions about the task.",
      {fig:'<svg viewBox="0 0 340 398"><defs><marker id="t5u7a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-lup" x="12" y="8" width="196" height="50" rx="8" stroke-width="2"/><text x="110" y="30" text-anchor="middle">1 Does it come back</text><text x="110" y="47" text-anchor="middle">again and again?</text><rect class="d-lup" x="12" y="82" width="196" height="50" rx="8" stroke-width="2"/><text x="110" y="104" text-anchor="middle">2 Can you check it against</text><text x="110" y="121" text-anchor="middle">something reliable?</text><rect class="d-lup" x="12" y="156" width="196" height="50" rx="8" stroke-width="2"/><text x="110" y="178" text-anchor="middle">3 Would a mistake be</text><text x="110" y="195" text-anchor="middle">small and easy to fix?</text><rect class="d-lup" x="12" y="230" width="196" height="50" rx="8" stroke-width="2"/><text x="110" y="252" text-anchor="middle">4 Can you do it without</text><text x="110" y="269" text-anchor="middle">private details?</text><rect class="d-sage" x="12" y="304" width="196" height="50" rx="8" stroke-width="2"/><text x="110" y="326" text-anchor="middle">Four times yes:</text><text x="110" y="343" text-anchor="middle">a good first task</text><path class="d-ink" d="M110 58 V80" stroke-width="2" marker-end="url(#t5u7a1)"/><path class="d-ink" d="M110 132 V154" stroke-width="2" marker-end="url(#t5u7a1)"/><path class="d-ink" d="M110 206 V228" stroke-width="2" marker-end="url(#t5u7a1)"/><path class="d-ink" d="M110 280 V302" stroke-width="2" marker-end="url(#t5u7a1)"/><path class="d-ink" d="M208 33 H232" stroke-width="2" marker-end="url(#t5u7a1)"/><path class="d-ink" d="M208 107 H232" stroke-width="2" marker-end="url(#t5u7a1)"/><path class="d-ink" d="M208 181 H232" stroke-width="2" marker-end="url(#t5u7a1)"/><path class="d-ink" d="M208 255 H232" stroke-width="2" marker-end="url(#t5u7a1)"/><rect class="d-rose" x="234" y="8" width="96" height="272" rx="8" stroke-width="2"/><text x="282" y="118" text-anchor="middle">Any no:</text><text x="282" y="138" text-anchor="middle">make the</text><text x="282" y="156" text-anchor="middle">task smaller,</text><text x="282" y="174" text-anchor="middle">or choose</text><text x="282" y="192" text-anchor="middle">another</text><text class="s" x="170" y="382" text-anchor="middle">Then ask: would a template do it?</text></svg>', alt:"A decision path with four questions: does the task come back, can you check it against something reliable, would a mistake be small and easy to fix, and can you do it without private details. Four yes answers lead to a good first task. Any no answer leads to a smaller task or another one. At the end, ask if a template would do it.", cap:"One “no” is enough to stop and think again."},
      "The questions come from earlier units. A job that you do again and again is worth the time you spend on planning. A reliable source makes checking possible (Unit 3). Small mistakes keep people safe while you learn (Unit 3, Lesson 6). Leaving out private details protects them (Unit 4).",
      "Then ask one more question: **would something simpler do the job?** If the text is almost the same every time, a template may be enough ({{ai-reusable-templates}}). Unit 1, Lesson 5 compares the choices ({{choosing-the-right-tool}})."
    ]},
    {h:"Model project: three ideas", body:[
      "**Model project: a library’s weekly events bulletin.** One complete project is built next to yours through this unit. Imagine a public library where an events organizer wants help from AI every week. There are three ideas on the list. Here is what the four questions say about each one.",
      {table:[["Idea","Answers","Decision"],["Write the weekly events bulletin from group leaders’ messages","Every week: yes. Check against the booking calendar: yes. Mistakes can be fixed before Friday: yes. Names and numbers can come out: yes","**Good first task**"],["Answer readers’ emails about fines and accounts","Every day: yes. But each answer needs the reader’s private record","**No.** A clear page with common answers may help more"],["Decide which groups get the free rooms","A mistake could treat a group unfairly, and it is hard to undo","**No.** People decide about people (Unit 6, Lesson 4)"]]},
      "Notice the second idea. It isn’t a bad wish: readers do want faster answers. It needs a different solution."
    ]},
    {h:"Your turn 1: a bike shop’s three ideas", body:[
      {h:"Your turn 1"},
      "**Practice case:** a small bicycle repair shop has three ideas for using AI. For each one, answer the four questions. Then decide: good first task, or not?",
      {ol:["Turn the mechanics’ short notes into clear messages that tell customers what was done to their bike.","Let customers send a photo of their brakes, and let an AI tool tell them if the bike is safe to ride.","Ask an AI tool for name ideas for the shop’s tenth birthday party."]},
      "Our answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Idea","Our answer"],["1. Repair messages","**Good first task.** It comes back every day, and the job sheet shows what was really done. A wrong message can be corrected, and the customer’s name can stay out."],["2. Brake photos","**No.** A mistake could injure someone, and a photo can’t show how a brake feels. Nobody can check the answer without the bike."],["3. Party names","**Fine to try, but not a project.** It happens once, and a bad name hurts nobody. It doesn’t need a workflow."]]},
      "The brake photos start from a real worry: customers want to know that their bike is safe. A better answer is a free brake check at the shop, by a mechanic."
    ]},
    {h:"The task card", body:[
      "Once you have a task, describe it on a small card. The card says what happens **today**, before any AI. You need that later: without it, you can’t tell if the new way is better.",
      {ex:"**Setting:** a public library; about 400 people get the bulletin by email\n**Task:** turn group leaders’ messages into short event entries\n**How often, and time now:** every Thursday; about 2 hours for 8 events\n**Checked against:** the room booking calendar and the original messages\n**Private details in it:** leaders’ names and phone numbers, sometimes health news\n**Likely mistake:** a wrong date, or a lost condition such as “under-8s need an adult”\n**The AI’s job, in one sentence:** draft the entries in our usual format\n**Responsible person:** the events organizer", label:"Model project: the library’s task card"},
      "Look at the line about the AI’s job. It is one sentence with one verb: *draft*. If your sentence needs “and then it also…”, the job is too big."
    ]},
    {h:"Your turn 2: write your task card", body:[
      {h:"Your turn 2"},
      "Choose a task for your own project. It can come from your work, your studies, a club or your home. Use no private details. Would you like a ready-made setting? Take one of these three practice cases. Each one gives you enough facts for the whole unit.",
      {table:[["","A. Bike shop","B. Language school","C. Neighbors’ group"],["Task","Repair notes into customer messages","The week’s calendar into one reminder for parents","Members’ messages into one notice for clean-up day"],["Now","5 a day, 10 minutes each","Mondays, 40 minutes","Once a month, 1 hour"],["Check against","The job sheet","The school calendar","The organizer’s plan"],["Private","Customers’ names, phones","Children’s names, parents’ phones","Phones, reasons for not coming"],["Likely mistake","Says a job was done when the customer refused it","Wrong room or date","Missing meeting place or tools"]]},
      "Write the eight lines of the card in your notes. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"**Setting:** a neighbors’ group of about 40 homes\n**Task:** turn members’ messages into one notice for clean-up day\n**How often, and time now:** once a month; about 1 hour\n**Checked against:** the organizer’s plan\n**Private details in it:** phone numbers; reasons why people can’t come\n**Likely mistake:** the notice leaves out the meeting place or the tools to bring\n**The AI’s job, in one sentence:** draft one short notice from the cleaned messages\n**Responsible person:** the organizer this month", label:"Model task card (setting C)"},
      "Check your own card with three questions. Is there something reliable to check against? Is the AI’s job one sentence? Is one person responsible? If any answer is no, make the task smaller."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**At work:** a manager says, “We should use AI more.” You can answer with a task: “Could we try it for one job first?”","**In apps:** many programs now offer to write, sum up or sort for you. The four questions help you decide which offers to accept.","**In the news:** when a report says that a hospital or a city “uses AI”, look for the narrow job. What does it do, and who decides?"]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting with the tool: “What can we do with it?”","Start with a job that takes too long or goes wrong"],["Choosing the most important task first","Start where a mistake is small"],["Choosing a task nobody can check","Find the source you would check against, or choose another task"],["Not writing down how long it takes now","Note the time before you change anything"]]}
    ]},
    {h:"Key terms", body:[{terms:["ai-workflow","ai-task-card"]}]}
   ],
   try:[
    {id:"t5u7-l1-x1", after:0, type:"mcq", q:"In a large Swedish trial of AI in breast screening, what made the AI’s job “narrow”?", options:[
      {t:"It was used in one part of one country, with a small group of women", why:"More than 105,000 women joined the trial. The word “narrow” describes the AI’s job, not the number of people."},
      {t:"It scored and marked images, and radiologists made the decisions", ok:true, why:"The software did one clear part of the work. Doctors still read the images and decided which women to call back."},
      {t:"It worked only when no radiologist was free to read the images", why:"Radiologists read the images in both groups. The AI’s scores decided how many of them would read each exam."},
      {t:"It answered questions about screening in a chat window", why:"The trial didn’t use a chatbot. It used software built for one kind of image."}]},
    {id:"t5u7-l1-x2", after:3, type:"sort", q:"Is each task a good first AI project, or not?", buckets:["Good first task","Not a good first task"], items:[
      {t:"Each week, turn a sports club’s match results into a short news item", b:0, why:"The club needs this every week, and the score sheet is a reliable check. If there’s a mistake, it’s easy to correct."},
      {t:"Decide which job applicants get an interview", b:1, why:"This is a decision about people. A mistake can harm an applicant who never hears about it."},
      {t:"Draft a monthly notice from a building’s repair calendar", b:0, why:"The notice comes back every month, and the repair calendar shows whether the dates are right."},
      {t:"Tell callers how much of a medicine to give a child", b:1, why:"A wrong amount could be dangerous for the child, so callers should talk to a pharmacist, a nurse or a doctor."},
      {t:"Turn a museum’s own opening hours into a post for each holiday", b:0, why:"The post contains no private information, and you can check it against the official hours."},
      {t:"Write replies from customers’ full bank records", b:1, why:"You can’t write these replies without very private details."}]},
    {id:"t5u7-l1-x3", after:2, type:"match", q:"You’re choosing a first task for AI. Match each warning sign with the problem behind it.", pairs:[
      ["You only do the task once","You spend more time planning than you save","Planning a workflow takes time, and you only get that time back when you use it often."],
      ["You can’t check it","A wrong answer looks the same as a right one","Without a reliable source, all you can judge is how the text sounds."],
      ["A mistake is big or hard to undo","Someone may be hurt while you are still learning","You’ll make mistakes while you learn, so start with a task where they don’t do much harm."],
      ["It needs private details","Other people’s information goes into the tool","Those people didn’t agree to that, so choose a task that doesn’t need their details."]]},
    {id:"t5u7-l1-x4", after:3, type:"mcq", q:"Every month, a school office sends parents the same payment reminder. Only the month and the date change. What should the office try first?", options:[
      {t:"An AI tool, because the task comes back every month", why:"It does come back, but that isn’t enough. The text hardly changes, so there’s nothing new to draft."},
      {t:"An AI tool, but with a person who checks each reminder", why:"The text is already right. With AI, somebody would have to check new wording every month for no reason."},
      {t:"A template with two blanks", ok:true, why:"The wording is already good. With a template it stays the same, and you only have to check the month and the date."},
      {t:"Nothing, because reminders to parents are always private", why:"Only the month and the date change in this reminder, and neither of them is private."}]},
    {id:"t5u7-l1-x5", after:6, type:"spot", q:"A mechanic wrote this task card. Tap the parts that make the task hard to plan or check.", ask:"makes the task hard to plan or check", parts:[
      "**Setting:** ",{t:"a bicycle repair shop with three people", flag:false, why:"The card says clearly who will do the work: a bicycle repair shop with three people."},
      ". **Task:** ",{t:"improve our communication", flag:true, why:"This is a wish, and nobody can tell when it’s done. “Turn repair notes into customer messages” would have a clear result."},
      ". **Time now:** ",{t:"about 50 minutes a day", flag:false, why:"This is a useful number, because the shop can compare the new way with it later."},
      ". **Checked against:** ",{t:"it will be obvious if something is wrong", flag:true, why:"Mistakes are often hard to see in a text that reads well. The card needs a source to check against, such as the job sheet."},
      ". **Private details:** ",{t:"customers’ names and phone numbers", flag:false, why:"It helps to see on the card which details must stay out of the tool."},
      ". **The AI’s job:** ",{t:"write messages, answer calls and order parts", flag:true, why:"These are three jobs, and a first project should have only one."}]},
    {id:"t5u7-l1-x6", after:6, type:"number", q:"A language school’s Monday reminder takes 40 minutes to write. The office writes one in each of 38 school weeks. How many hours is that in a school year? Round to the nearest hour.", answer:25, tol:0.5, unit:"hours", why:"40 × 38 = 1,520 minutes, and 1,520 ÷ 60 ≈ **25 hours**. Now the office knows how much time it could be worth spending on planning and testing.", wrongs:[{v:1520, tol:1, why:"1,520 is the number of minutes. Divide it by 60 to get hours."},{v:15, tol:0.4, why:"You may have divided 1,520 by 100. An hour has 60 minutes, so divide by 60."}], hint2:"Multiply the minutes by the weeks, then divide by 60."},
    {id:"t5u7-l1-x7", after:8, type:"explain", q:"A friend says, “Choose the biggest problem at work for your first AI project. That’s where it helps most.” What would you answer?", size:"3–4 sentences", model:"The biggest problem is often the one where a mistake hurts most, so it is a bad place to learn. I would start with a small job that comes back often, such as a weekly notice. I can check that against a calendar and fix mistakes before anyone reads them. When the workflow is tested and the team trusts it, we can look at something bigger.", points:["Says that big problems often have costly mistakes","Suggests a small task that comes back","Mentions something reliable to check against"]}
   ],
   apply:{intro:"Decide which task you will use for the rest of the unit. A ready-made setting is just as good as your own.",
    tasks:[
     {t:"Choose, and write the card", how:[
       "List three tasks that come back in your work, studies, club or home.",
       "Ask the four questions about each one. Cross out any task with a “no”.",
       "Ask if a template would do the job.",
       "Write the task card for the one you choose. Don’t write anyone’s name or private details."],
      write:"Setting… Task… How often, and time now… Checked against… Private details in it… Likely mistake… The AI’s job, in one sentence… Responsible person (a role)…"}],
    proof:"A task card with eight lines, for a task that passes the four questions."},
   read:[{book:"ofis", where:"Chapter 4, Section 4.1 “Systems Analysis and Design for Application Development”: “Understanding the Current Business Problem”", note:"How professionals study the way a job is done now before they change it."}],
   sources:[
    {t:"Lång, K. and others (2023), AI-supported screen reading versus standard double reading in the MASAI trial: a clinical safety analysis (The Lancet Oncology; copy in the open archive of UiT The Arctic University of Norway)", url:"https://munin.uit.no/bitstream/handle/10037/32977/article.pdf?sequence=2"},
    {t:"Gommers, J. and others (2026), Interval cancer, sensitivity, and specificity comparing AI-supported mammography screening with standard double reading without AI in the MASAI study, The Lancet 407(10527): 505–514 (abstract, Lund University)", url:"https://lup.lub.lu.se/record/7851a699-d9c4-4263-93dc-b29779d5b8d4"},
    {t:"Lund University (January 30, 2026), report on the final MASAI results", url:"https://www.lunduniversity.lu.se/article/ai-support-breast-cancer-screening-fewer-missed-cancer-cases"}
   ]
  },
  /* ===================== LESSON 2 · Map the task: what stays human ===================== */
  {id:"t5u7-l2", title:"Map the task: what stays human", minutes:60,
   hook:{q:"In the Swedish screening trial, the AI gave most exams a score below 10, out of 10. What happened to those exams?", options:["Nobody looked at them, because the risk was low","One radiologist read each of them","Two radiologists read each of them","A second AI system checked them"], answer:1,
     reveal:"**One radiologist read each of them.** Exams with the top score got two radiologists. So the AI changed how much human reading an exam received. It never took the reading down to zero. In this lesson you draw a map of your own task and decide, step by step, where the people are."},
   goals:[
     "Break a task into steps, and give each step to a person, a plain tool or an AI tool",
     "Explain which kinds of steps should stay human",
     "Tell a real human checkpoint from a weak one",
     "Place a checkpoint before the step you can’t undo"
   ],
   learn:[
    {h:"Follow one exam", body:[
      {lead:"Imagine one woman’s mammogram in the AI group of the MASAI trial."},
      "First, a person takes the images. Then the software gives them a score. In the trial’s first report, 36,815 exams scored 1 to 9, and each went to one radiologist. Another 2,875 exams scored 10. Those went to two radiologists.",
      "The radiologist sees the score. On exams with higher scores, there are also marks on suspicious areas. Then the radiologist reads the images. If something looks wrong, the woman is called back for more tests. A radiologist makes that decision, not the software.",
      "The team also chose *who* could read alone. Only radiologists with more than two years of screening experience read exams without a second reader.",
      "All of this was decided and written down in advance. It is a map: each step, in order, with someone responsible for it."
    ]},
    {h:"Three kinds of steps", body:[
      "Unit 2, Lesson 3 showed how to break a big task into steps. Now give each step one of three labels.",
      {table:[["Label","Use it when","Example"],["**Person**","The step needs judgment, contact with people, or responsibility","Phone a group leader about a missing time"],["**Plain tool**","The step is the same every time","A template, a formula, an email that sends itself on Friday"],["**AI drafts, person checks**","The step makes new text from material you already have, and you can check it","Turn a message into a bulletin entry"]]},
      "There is no label “AI” alone. When AI produces something in your workflow, a person checks it before anyone depends on it."
    ]},
    {h:"Model project: the bulletin map", body:[
      "**Model project: a library’s weekly events bulletin.** Imagine that every week, an events organizer turns group leaders’ messages into short event entries for about 400 readers. The task has eight steps. Only one of them is a job for AI.",
      {fig:'<svg viewBox="0 0 340 416"><defs><marker id="t5u7a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-rose" x="10" y="6" width="320" height="34" rx="8" stroke-width="2"/><text x="24" y="28">1 Collect the leaders’ messages</text><rect class="d-rose" x="10" y="52" width="320" height="34" rx="8" stroke-width="2"/><text x="24" y="74">2 Take out names and numbers</text><rect class="d-panel" x="10" y="98" width="320" height="34" rx="8" stroke-width="2"/><text x="24" y="120">3 Paste into the saved request</text><rect class="d-gold" x="10" y="144" width="320" height="34" rx="8" stroke-width="2"/><text x="24" y="166">4 Draft the entries</text><rect class="d-rose" x="10" y="190" width="320" height="34" rx="8" stroke-width="4"/><text x="24" y="212">5 ✋ Check with the calendar</text><rect class="d-rose" x="10" y="236" width="320" height="34" rx="8" stroke-width="2"/><text x="24" y="258">6 Phone leaders about gaps</text><rect class="d-rose" x="10" y="282" width="320" height="34" rx="8" stroke-width="4"/><text x="24" y="304">7 ✋ Read it all and approve</text><rect class="d-panel" x="10" y="328" width="320" height="34" rx="8" stroke-width="2"/><text x="24" y="350">8 Send on Friday at noon</text><path class="d-ink" d="M170 40 V50" stroke-width="2" marker-end="url(#t5u7a2)"/><path class="d-ink" d="M170 86 V96" stroke-width="2" marker-end="url(#t5u7a2)"/><path class="d-ink" d="M170 132 V142" stroke-width="2" marker-end="url(#t5u7a2)"/><path class="d-ink" d="M170 178 V188" stroke-width="2" marker-end="url(#t5u7a2)"/><path class="d-ink" d="M170 224 V234" stroke-width="2" marker-end="url(#t5u7a2)"/><path class="d-ink" d="M170 270 V280" stroke-width="2" marker-end="url(#t5u7a2)"/><path class="d-ink" d="M170 316 V326" stroke-width="2" marker-end="url(#t5u7a2)"/><rect class="d-rose" x="10" y="382" width="18" height="18" rx="4" stroke-width="2"/><text x="34" y="396">Person</text><rect class="d-panel" x="108" y="382" width="18" height="18" rx="4" stroke-width="2"/><text x="132" y="396">Plain tool</text><rect class="d-gold" x="220" y="382" width="18" height="18" rx="4" stroke-width="2"/><text x="244" y="396">AI drafts</text></svg>', alt:"A map of the library bulletin with eight steps. Person: collect messages, take out names and numbers, check with the calendar, phone leaders about gaps, read it all and approve. Plain tool: paste into the saved request, send on Friday at noon. AI drafts: draft the entries. Steps 5 and 7 are human checkpoints.", cap:"Five steps for a person, two for plain tools, one for AI. The hands show the checkpoints."},
      "The raised hands are **[[human-checkpoint|human checkpoints]]**: points where the work stops until a person has checked it and said yes. Nothing goes to 400 readers before step 7."
    ]},
    {h:"What stays human", body:[
      "Which steps should you keep, even if a tool offers to do them? These four kinds are a good start.",
      {table:[["Keep it human when the step…","Because","In the bulletin map"],["decides something about a person","The person may need a reason, and a way to object","Which groups get a room (not in this workflow at all)"],["needs contact or care","People notice who took the time to call","Phoning a leader whose event is unclear"],["handles private details","You must see them to take them out","Cleaning the messages"],["puts your name on the result","Someone must answer for it (Unit 3, Lesson 1)","Approving the bulletin"]]},
      "Sometimes a tool *could* do the step, but you want to keep it. A step can also be good practice for your own skills (Unit 6, Lesson 5, {{keeping-skills-with-ai}})."
    ]},
    {h:"Your turn 1: map a clinic leaflet", body:[
      {h:"Your turn 1"},
      "**Practice case:** a small clinic has a leaflet about preparing for a blood test. The clinic’s nurse has approved it, but patients say that it is hard to read. The front-desk coordinator wants a version in plainer words. The leaflet contains no patient details.",
      "Label each step: **Person**, **Plain tool**, or **AI drafts, person checks**. Then mark the checkpoints.",
      {ol:["Find the latest approved leaflet.","Rewrite it in plainer words.","Compare every number and every “do not” with the approved leaflet.","Confirm that the new version is medically correct.","Print 100 copies.","Answer a patient who asks, “Should I stop taking my own tablets before the test?”"]},
      "Our map is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Step","Label","Why"],["1. Find the leaflet","Person","An old version would spoil everything after it"],["2. Rewrite","AI drafts, person checks","It makes new text from approved text"],["3. Compare","Person ✋","The coordinator can do this: it needs care, not medical training"],["4. Confirm","Person ✋","Only the nurse can do this"],["5. Print","Plain tool","The same every time"],["6. Answer the patient","Person","It is about one person’s health, so it goes to the nurse"]]},
      "Steps 3 and 4 are both checks, but they need different people. The coordinator can see that “8 hours” has become “a few hours”. The nurse can see that a sentence is medically wrong."
    ]},
    {h:"A checkpoint that works", body:[
      "“A human checks it” sounds safe. But remember Unit 3, Lesson 5: in one experiment, even very experienced radiologists often followed wrong suggestions on a screen. This is called {{automation-bias-explained|automation bias}}. A person in the process is not enough. The checkpoint has to help that person see a mistake.",
      "A real checkpoint has four parts. Ask about each one.",
      {table:[["Part","Weak","Real"],["The right person","“Someone in the office”","“The events organizer. If away: the front-desk lead”"],["Something to compare with","“See if it looks OK”","“Compare each entry with the calendar”"],["Time, and the power to say no","“Quick look before it goes out at noon”","“30 minutes on Thursday. If it isn’t right, it doesn’t go out”"],["A mark that it was done","Nothing","Initials next to each entry"]]},
      {key:"If the checker has nothing to compare with, or can’t say no, there is no checkpoint."}
    ]},
    {h:"Before the step you can’t undo", body:[
      "Where does the checkpoint go? Look along the map for the first step that is hard to undo: sending, publishing, printing, paying, deleting. Put the checkpoint **before** it.",
      "Be extra careful with tools that can act for you, such as an assistant that can send email. Unit 4, Lesson 5 covers these permissions ({{ai-agents-and-permissions}}). In a first project, let the tool draft. Let a person press the button."
    ]},
    {h:"Your turn 2: map your own task", body:[
      {h:"Your turn 2"},
      "Take your task card from Lesson 1. Write 5 to 9 steps, in order. Start each one with a verb. Give each step a label, and mark at least one checkpoint with ✋. For each checkpoint, write who checks, and what they compare the text with.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Finish the repair and fill in the job sheet. **Person** (mechanic)\n2. Copy the notes without the customer’s name or phone number. **Person**\n3. Paste them into the saved request. **Plain tool**\n4. Draft the message. **AI drafts, person checks**\n5. ✋ Compare the message with the job sheet: work done, work refused, price. **Person** (the mechanic who did the repair)\n6. Add the customer’s name and send. **Person**\n7. If the customer has a question, phone them. **Person**", label:"Model map: a bike shop’s repair messages (setting A)"},
      "The mechanic who did the repair does the check. Why not the owner? The owner hasn’t worked on the bike, and would have nothing to compare with except the sheet. The mechanic also remembers the job.",
      "Now look at your map. Is there a checkpoint before the first step you can’t undo? Does the checker have a source, and the power to stop?"
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**At the pharmacy:** in many places, one person prepares a medicine and another checks it before you get it.","**In your phone:** many apps ask “Delete this?” before they delete. It is a small checkpoint, and a weak one if you always tap yes.","**In news and shops online:** “Reviewed by an editor” is a claim about a checkpoint. Ask what the editor compared the text with."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A map with one big step: “AI writes the bulletin”","Split it until each step has one verb"],["One checkpoint, after sending","Check before the step you can’t undo"],["The busiest person checks everything","Choose the person who can see a mistake"],["Giving a step to AI because you can","Ask first if a plain tool does it"]]}
    ]},
    {h:"Key terms", body:[{terms:["human-checkpoint","ai-workflow","automation-bias"]}]}
   ],
   try:[
    {id:"t5u7-l2-x1", after:1, type:"sort", q:"Who or what should do each step of a museum’s work?", buckets:["Person","Plain tool","AI drafts, person checks"], items:[
      {t:"Tell a school that its visit must be canceled", b:0, why:"The teacher may be upset or need another date, so a person should talk to them."},
      {t:"Add up the number of visitors for the month", b:1, why:"A formula adds up the numbers and gets the same right answer every time."},
      {t:"Turn an expert’s long text into a short label for visitors", b:2, why:"The AI makes a new, shorter text from the expert’s text, and the expert can check it."},
      {t:"Send the opening hours to every new member", b:1, why:"The text is the same for every new member, so an automatic email with fixed wording is enough."},
      {t:"Choose which volunteer leads the new tour", b:0, why:"This is a decision about people, and the volunteers may want to know the reason."},
      {t:"Draft a summary of 60 visitor comments that contain no names", b:2, why:"AI is useful for a first draft here, and a person can compare the summary with the comments."}]},
    {id:"t5u7-l2-x2", after:2, type:"order", q:"Put these steps of the library’s bulletin map in order.", items:[
      {t:"Take out names and phone numbers", why:"Private details have to come out before the tool sees anything."},
      {t:"Paste the messages into the saved request", why:"The names and phone numbers are gone now, so you can paste the messages in."},
      {t:"Draft the entries", why:"Now the AI tool does the one job it has in this workflow."},
      {t:"Check each entry with the booking calendar", why:"As soon as there’s a draft, a person checks it. This is the first checkpoint."},
      {t:"Phone the leaders about gaps", why:"The check has shown what’s missing or unclear, so now you know what to ask the leaders."},
      {t:"Read the whole bulletin and approve it", why:"The last checkpoint comes after all the changes, just before the bulletin is sent."}]},
    {id:"t5u7-l2-x3", after:3, type:"mcq", q:"A community center wants AI to write to people whose application for a free course was refused. Which part should stay human?", options:[
      {t:"The spelling check of each letter before it goes out to the person", why:"A spelling checker does this well, and spelling isn’t the part that affects someone’s life."},
      {t:"The decision, its reason, and the reply if someone objects", ok:true, why:"The decision affects a person’s life. They may need a reason, and a way to object."},
      {t:"Nothing, if the letters are polite and all of them have the same wording", why:"If someone was refused by mistake, polite wording doesn’t help them."},
      {t:"Putting the center’s address and logo at the top of every letter", why:"The address and logo are the same on every letter, so a template can add them."}]},
    {id:"t5u7-l2-x4", after:6, type:"spot", q:"A hotel describes its checkpoint for AI-drafted replies to guest reviews. Tap the weak parts.", ask:"is weak", parts:[
      {t:"The guest relations manager checks each reply", flag:false, why:"It’s good that one named role is responsible for the check."},
      ". ",{t:"She reads the draft next to the guest’s review and the booking notes", flag:false, why:"She has two sources next to the draft, so she can really compare."},
      ". ",{t:"Replies are posted automatically after five minutes, even if she hasn’t opened them", flag:true, why:"The replies go out whether she has read them or not, so she can’t say no anymore."},
      ". ",{t:"On her days off, whoever is free has a quick look", flag:true, why:"On those days, nobody is really responsible. “A quick look” also doesn’t say what to compare."},
      ". ",{t:"She adds her initials to the log when a reply is approved", flag:false, why:"Her initials show that the check was done, and who did it."},"."]},
    {id:"t5u7-l2-x5", after:7, type:"mcq", q:"A charity’s newsletter goes through these steps: draft, design, print 2,000 copies, mail, read through for mistakes. What is the most useful change?", options:[
      {t:"Add a second reader at the end of the process", why:"The two readers would still find the mistakes only after 2,000 copies have been mailed."},
      {t:"Use AI for the design step as well as the draft step", why:"This might save some time, but the check still comes too late."},
      {t:"Move the reading to before printing", ok:true, why:"Printing is the first step that’s hard to undo, so somebody should read the newsletter before it."},
      {t:"Print fewer copies, so that there are fewer mistakes to correct", why:"If there’s a mistake in the newsletter, it’s in every copy, even if you print fewer."}]},
    {id:"t5u7-l2-x6", after:5, type:"mcq", q:"A clinic’s front-desk coordinator compares a new, plainer leaflet with the approved one and finds no lost numbers. Why does a nurse still need to read it?", options:[
      {t:"Two checks are always better than one check", why:"A second check that looks for the same thing doesn’t add much. The nurse looks for something different."},
      {t:"The nurse writes better plain English than the coordinator", why:"That may be true or not, but the nurse’s check is about medicine, not style."},
      {t:"The coordinator may have been too busy to compare well", why:"If that were the problem, the clinic should give the coordinator more time."},
      {t:"A sentence can keep every number and still be medically wrong", ok:true, why:"Comparing numbers can’t show whether the advice is medically right. The nurse can judge what the sentences mean."}]},
    {id:"t5u7-l2-x7", after:6, type:"explain", q:"Your manager says, “Don’t worry, there’s a human in the process.” Which questions would you ask to find out if the checkpoint is real? Explain why.", size:"3–5 sentences", model:"I would ask who the person is and what they compare the text with. If they only see the AI’s text, they can’t find a wrong date. I would also ask how much time they have, and whether they can stop the work if something is wrong. Finally, I would ask how we know that the check was done. Without these things, the person is there, but isn’t really checking.", points:["Asks who checks","Asks what they compare it with","Asks about time or the power to say no","Explains why at least one of these matters"]}
   ],
   apply:{intro:"Add the second part of your guide: the map.",
    tasks:[
     {t:"Draw your map", how:[
       "Write 5 to 9 steps for your task, one verb each. You can use paper.",
       "Label each step: person, plain tool, or AI drafts and a person checks.",
       "Find the first step that is hard to undo. Put a checkpoint before it.",
       "For each checkpoint, write the role, the source to compare with, the time, and the mark that shows it was done."],
      write:"Step 1 (label)… Step 2 (label)… … ✋ Checkpoint: who, compares with what, how long, how we know it was done…"}],
    proof:"A map of 5 to 9 labeled steps, with at least one real checkpoint before the first step you can’t undo."},
   read:[{book:"nistgai", where:"Section 2.7 “Human-AI Configuration”", note:"Short and formal. It names automation bias and over-reliance as risks."}],
   sources:[
    {t:"Lång, K. and others (2023), clinical safety analysis of the MASAI trial (The Lancet Oncology; copy in the open archive of UiT The Arctic University of Norway): who read what, and the readers’ experience", url:"https://munin.uit.no/bitstream/handle/10037/32977/article.pdf?sequence=2"},
    {t:"The Lancet Oncology news release (August 2023), on EurekAlert: risk scores, marks and who made the final decision", url:"https://www.eurekalert.org/news-releases/997332"},
    {t:"US National Institute of Standards and Technology (2024), Generative Artificial Intelligence Profile, NIST AI 600-1, Section 2.7", url:"https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"}
   ]
  },
  /* ===================== LESSON 3 · Set your privacy and checking rules ===================== */
  {id:"t5u7-l3", title:"Set your privacy and checking rules", minutes:60,
   hook:{q:"In the first report from the Swedish screening trial, the AI software failed to give any score for 306 of 39,996 exams. What happened to those exams?", options:["The women had to come back for new images","The software tried again until it gave a score","Two radiologists read them, as in normal screening","They were left out of the trial"], answer:2,
     reveal:"**Two radiologists read them, as in normal screening.** The failures were few, fewer than 1 in 100. Nobody had to invent a solution on a busy morning: exams without a score were simply read the usual way. In this lesson you write rules like that for your own task, before you need them."},
   goals:[
     "Turn a wish such as “be careful” into a rule that someone can follow",
     "Write rules for what goes in, what comes back and when to stop",
     "Decide how much to check, based on the harm a mistake could do",
     "Put your rules on one short card"
   ],
   learn:[
    {h:"The exams without a score", body:[
      {lead:"Between April 2021 and July 2022, almost 40,000 women in the MASAI trial had their exams scored by AI. For 306 of them, the software gave no score."},
      "A failure like this is ordinary. Files are damaged, connections drop, programs meet an image they can’t handle. What matters is the next step.",
      "The researchers had one: an exam without a score was read by two radiologists, just like an exam in standard screening. The women’s care didn’t depend on the software working.",
      "The team had other rules too. For example, exams in the top 1% for risk were to be called back, unless the radiologist could see that it was clearly a false alarm. That rule gives a strong instruction, and it also leaves room for a person’s judgment."
    ]},
    {h:"From a wish to a rule", body:[
      "A **[[guardrail]]** is a limit that you set before the work starts. On a mountain road, a guardrail doesn’t drive the car. It stops a small mistake from becoming a fall.",
      "Many workplace “rules” about AI are only wishes. Compare them.",
      {table:[["Wish","Rule"],["“Be careful with personal data.”","“Before you paste a message, delete every name, phone number and email address.”"],["“Always check the output.”","“Compare the date, time and place of every entry with the booking calendar.”"],["“Use common sense if it goes wrong.”","“If 3 or more of the 8 entries are wrong, write the bulletin by hand.”"]]},
      "Here is a quick test. Could a coworker tell, by looking, whether the rule was followed? You can see that a phone number is gone. You can’t see that someone was “careful”."
    ]},
    {h:"Three places for rules", body:[
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="t5u7a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-panel" x="100" y="6" width="140" height="32" rx="8" stroke-width="2"/><text x="170" y="27" text-anchor="middle">Your material</text><rect class="d-rose" x="30" y="60" width="280" height="50" rx="8" stroke-width="2"/><text x="170" y="82" text-anchor="middle">IN: what may the tool see?</text><text class="s" x="170" y="100" text-anchor="middle">Take out private details first</text><rect class="d-gold" x="100" y="132" width="140" height="32" rx="8" stroke-width="2"/><text x="170" y="153" text-anchor="middle">AI drafts</text><rect class="d-sage" x="30" y="186" width="280" height="50" rx="8" stroke-width="2"/><text x="170" y="208" text-anchor="middle">BACK: what must be true?</text><text class="s" x="170" y="226" text-anchor="middle">Compare with the source</text><rect class="d-lup" x="6" y="272" width="156" height="50" rx="8" stroke-width="2"/><text x="84" y="294" text-anchor="middle">Passes:</text><text x="84" y="312" text-anchor="middle">approve and use it</text><rect class="d-rose" x="178" y="272" width="156" height="50" rx="8" stroke-width="2"/><text x="256" y="294" text-anchor="middle">STOP rule:</text><text x="256" y="312" text-anchor="middle">do it the old way</text><path class="d-ink" d="M170 38 V58" stroke-width="2" marker-end="url(#t5u7a3)"/><path class="d-ink" d="M170 110 V130" stroke-width="2" marker-end="url(#t5u7a3)"/><path class="d-ink" d="M170 164 V184" stroke-width="2" marker-end="url(#t5u7a3)"/><path class="d-ink" d="M110 236 L88 270" stroke-width="2" marker-end="url(#t5u7a3)"/><path class="d-ink" d="M230 236 L252 270" stroke-width="2" marker-end="url(#t5u7a3)"/></svg>', alt:"Material passes an IN rule, where private details are taken out, before the AI drafts. The draft then passes a BACK rule, where it is compared with the source. If it passes, it is approved and used. If a stop rule applies, the job is done the old way.", cap:"Rules belong at three points: before the tool, after the tool, and at the exit."},
      "If your workplace has an AI policy, start there. Your rules can be stricter than the policy, never looser. Unit 4, Lesson 4 shows how to read one ({{reading-an-ai-policy}})."
    ]},
    {h:"Rules for what goes in", body:[
      "Unit 4 explained what never to paste ({{what-not-to-paste}}). For a workflow, you decide it once and write it down. Look at the **model project: a library’s weekly events bulletin**. Imagine an events organizer who uses AI to draft entries from group leaders’ messages. Here is one message, before and after the rule.",
      {ex:"Hi! This is [full name], [phone number]. Chess evening is on again next Friday at 6:30, Room 2. Under-8s need an adult with them. My hip operation is on the 20th, so [first name] will open the room that week.", label:"Example: the message"},
      {ex:"Chess evening is on again next Friday at 6:30, Room 2. Under-8s need an adult with them.", label:"Example: what the tool sees"},
      "The names, the phone number and the news about the leader’s health are gone. The entry doesn’t need them. The condition about young children stays, because readers need it.",
      "One more rule belongs here: use only the tool and the account that your workplace has approved (Unit 4, Lesson 3)."
    ]},
    {h:"Your turn 1: from wishes to rules", body:[
      {h:"Your turn 1"},
      "**Practice case:** a language school sends parents a reminder every Monday, made from the week’s calendar (setting B). The office manager’s notes contain three wishes. Turn each one into a rule that a coworker could follow, and that you could see was followed.",
      {ol:["“Protect the children’s privacy.”","“Check the reminder carefully.”","“Stop if the tool acts strangely.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ol:["“Copy only the class, the day, the time and the room from the calendar. Never copy the column with children’s names.”","“Put the reminder next to the school calendar. Tick each day, time and room.”","“If the draft has a class that isn’t in the calendar, or if two tries fail, use last week’s reminder and change it by hand.”"]},
      "Rule 1 says what may go **in**. That is often safer than a list of things to leave out, because nobody can list everything. Rule 3 says what “strangely” means."
    ]},
    {h:"Rules for what comes back", body:[
      "You can’t check everything with the same care. If you try, you get tired and check nothing well. Unit 3 gave you the three-minute check ({{three-minute-ai-check}}). Now decide which parts of *your* text need the most care. Ask: what happens if this is wrong?",
      {table:[["If it is wrong…","How much to check","In the library’s bulletin"],["Someone loses time or money, or could be hurt","Every one, against the source","Dates, times, places, prices, conditions"],["Someone is confused, but can ask","Every one, with a quick read","Order of events, who to contact"],["It only sounds a little odd","One read at the end","Tone, word choice"]]},
      "Give conditions special attention. Look for small words in the original: *not, only, except, must, unless, until*. Summaries often lose them (Unit 5, Lesson 3, {{ai-summaries-exceptions}}). Then look the other way: is there anything in the draft that is **not** in the original?"
    ]},
    {h:"Rules for stopping", body:[
      "A stop rule says when to put the tool away and do the job the old way. It is hard to decide this at 11:50 with a deadline at noon. So decide now. A good stop rule has a number or a clear event in it.",
      {list:["**Too many mistakes:** “3 or more of the 8 entries are wrong.”","**Not enough time to check:** “It’s Thursday, 4 p.m., and I haven’t started the check.”","**The wrong kind of material:** “The message is a complaint, or it is about someone’s health.”","**The tool changes or fails:** “No answer after two tries.”"]},
      "Every stop rule needs the other half: what to do instead. In MASAI, it was “two radiologists read it”. In the model project, it is “write the entries by hand from last week’s bulletin”."
    ]},
    {h:"Model project: the rule card", body:[
      {ex:"**Going in**\n1. Delete every name, phone number and email address.\n2. Delete anything about a person’s health, family or money.\n3. Use only the library’s approved tool and account.\n\n**Coming back**\n4. Compare every date, time and place with the booking calendar.\n5. Compare every entry with the original message: all conditions are there, and nothing was added.\n6. Put your initials next to each entry.\n\n**Stop, and write by hand, if**\n7. three or more entries are wrong, or the check hasn’t started by Thursday at 4 p.m.\n8. the message is a complaint or is about a person. The events organizer answers those.\n\n**Tell readers**\n“An AI tool helped to draft these entries. Library staff checked each one.”", label:"Model project: the library’s rule card, first version"},
      "The last line is an AI use note (Unit 4, Lesson 6, {{ai-at-work-disclosure}}). It may be printed only if the second sentence is true.",
      "Eight rules are enough. A long card is read once and then forgotten."
    ]},
    {h:"Your turn 2: write your rule card", body:[
      {h:"Your turn 2"},
      "Write a rule card for your own task: two or three rules for what goes in, two or three for what comes back, and one or two stop rules with a number or a clear event. Add one sentence for readers, if they should know about the AI.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"**Going in**\n1. Copy only what each person can do or bring. No names, no phone numbers.\n2. Leave out all reasons for not coming.\n\n**Coming back**\n3. Compare the date, time, meeting place and tools with the organizer’s plan.\n4. Check that nobody has been promised anything new, such as lunch.\n\n**Stop, and write by hand, if**\n5. the notice still has a mistake after two tries.\n\n**Tell readers**\nNo note needed: the group agreed that the organizer may use AI for drafts.", label:"Model rule card (setting C, neighbors’ group)"},
      "Test your own card. For each rule, ask: could another person see whether I followed it? Does each stop rule say what to do instead?"
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**In kitchens:** “Be clean” is a wish. “Wash your hands after touching raw meat” is a rule.","**In your bank’s app:** a daily limit on transfers is a guardrail. It doesn’t stop you from paying, but it makes a mistake or a theft smaller.","**In workplace AI policies:** look for the wishes. If a policy says “use responsibly”, ask what that means for your task."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Twenty rules that nobody can remember","Eight or fewer, about the real risks"],["Rules about checking, none about stopping","Add a number or an event, and what to do instead"],["Asking the AI tool if the text is correct, and calling that the check","Compare it with a source outside the tool"],["Printing “checked by our staff” out of habit","Print it only when the check was done"]]}
    ]},
    {h:"Key terms", body:[{terms:["guardrail","human-checkpoint","ai-use-note"]}]}
   ],
   try:[
    {id:"t5u7-l3-x1", after:1, type:"sort", q:"Is each line a wish, or a rule that someone can follow and see?", buckets:["Wish","Rule"], items:[
      {t:"“Use AI responsibly at all times.”", b:0, why:"It sounds good, but nobody could tell whether you followed it."},
      {t:"“Compare each price with the supplier’s quote.”", b:1, why:"The sentence tells you what to check and what to compare it with."},
      {t:"“Never paste a customer’s address.”", b:1, why:"The instruction is clear, and anyone can look at the text and see whether an address is in it."},
      {t:"“Make sure that the quality is high.”", b:0, why:"The sentence doesn’t say what quality means or how to check it."},
      {t:"“If the tool gives no answer twice, use the paper form.”", b:1, why:"The rule names a clear event, and it says what to do instead."},
      {t:"“Respect people’s data.”", b:0, why:"It’s a good value to have, but a coworker still doesn’t know what to delete."}]},
    {id:"t5u7-l3-x2", after:3, type:"spot", q:"A library’s events organizer gets this message for the bulletin. The words in brackets stand for real details. Tap everything that must come out before the message goes into an AI tool.", ask:"must come out", parts:[
      "Hello, this is ",{t:"[full name]", flag:true, why:"The bulletin entry doesn’t need this person’s name."},
      " from the ",{t:"reading group", flag:false, why:"Readers need to know which group the entry is about."},
      " (",{t:"[phone number]", flag:true, why:"A phone number can show who someone is, and readers of the bulletin don’t need it."},
      "). We’re moving to ",{t:"Thursday, March 19, at 5 p.m., Room 1", flag:false, why:"The day, time and room are the main facts of the entry."},
      ", because ",{t:"my son has an exam on Wednesday", flag:true, why:"This is private news about the family. Rule 2 on the library’s card covers it."},
      ". ",{t:"New readers are welcome", flag:false, why:"This line is useful, because it tells readers that they can join."},
      ", but ",{t:"please read chapter 1 first", flag:false, why:"Readers have to do this before they come, so the entry must not lose this condition."},"."]},
    {id:"t5u7-l3-x3", after:6, type:"match", q:"Match each part of a restaurant’s AI-drafted menu with the check it needs.", pairs:[
      ["The list of allergens, such as nuts","Compare every line with the recipe, and ask the cook to confirm","A guest with an allergy could get seriously ill if this list is wrong."],
      ["The prices","Compare every one with the price list","If a price is wrong, it costs someone money."],
      ["Which dish comes first","A quick read is enough","An odd order may confuse people for a moment, but it doesn’t harm anyone."],
      ["The words “tasty” and “delicious”","One read at the end","The choice between these words is only a question of style."]]},
    {id:"t5u7-l3-x4", after:7, type:"mcq", q:"Which stop rule would be the most useful for a busy team?", options:[
      {t:"“Stop using the tool if the results are not good enough for us.”", why:"“Good enough” means something different to each person, so the team will argue about it at the worst moment."},
      {t:"“Stop whenever you feel unsure, and talk about it at the next team meeting.”", why:"People feel unsure at different points. The work also has to go out before the next meeting."},
      {t:"“If 2 of the 10 replies have a wrong price, answer all 10 by hand.”", ok:true, why:"The rule gives a clear number, and it tells the team what to do instead."},
      {t:"“Never stop halfway, because then two different styles would be mixed.”", why:"It’s worse to send customers wrong facts than to mix two styles."}]},
    {id:"t5u7-l3-x5", after:8, type:"mcq", q:"It’s Friday morning at the library. The events organizer was ill, and nobody compared the entries with the calendar. What should happen to the note “Library staff checked each one”?", options:[
      {t:"Keep it, since staff normally check the entries every week", why:"Readers will think that the entries were checked this week, and that’s false."},
      {t:"Take it out and send the bulletin on time, without any note", why:"Now readers get a text that nobody has checked, and they don’t know it."},
      {t:"Change it to “Some mistakes are possible” and send it", why:"A warning doesn’t replace the check. People may still come on the wrong day."},
      {t:"Do the check first, or use the stop rule and write by hand", ok:true, why:"The library can print the note only when it’s true. The team wrote the stop rule for a day like this."}]},
    {id:"t5u7-l3-x6", after:5, type:"mcq", q:"A language school’s rule says, “Copy only the class, day, time and room.” Why is this safer than a list of things to leave out?", options:[
      {t:"Anything new or unexpected stays out automatically", ok:true, why:"If you list what’s forbidden, you’ll always forget something. With a short list of what’s allowed, everything else stays out."},
      {t:"It is shorter, and AI tools give better answers to short texts", why:"The length doesn’t matter here. The rule is there to protect the children’s information."},
      {t:"Parents can read the rule and agree to it more easily", why:"Parents may well find it easier, but that isn’t what makes the rule safer."},
      {t:"The law in every country asks for this kind of rule", why:"Laws differ from country to country, so you can’t say that they all ask for this."}]},
    {id:"t5u7-l3-x7", after:7, type:"explain", q:"Why should you write a stop rule before you start, and not when a problem appears?", size:"3–4 sentences", model:"When a problem appears, I am usually in a hurry, and I want the work to be finished. Then it is easy to tell myself that the text is probably fine. If the rule already says “three wrong entries means we write by hand”, there is nothing to discuss. The rule also helps a coworker who is new and doesn’t know what is normal.", points:["Mentions pressure or lack of time when problems appear","Says that a clear rule makes the decision for you","Adds that others can use the rule too, or gives an example"]}
   ],
   apply:{intro:"Add the third part of your guide: the rule card.",
    tasks:[
     {t:"Write and test your rules", how:[
       "Look for an AI policy at your work or school. If there is one, write down one rule that your card must respect.",
       "Write your card: going in, coming back, stop, and tell readers. Use eight rules or fewer.",
       "Give each rule the “can I see it?” test. Rewrite any wish.",
       "Say one of your rules to a friend. Ask them what they would do. If they are unsure, make the rule clearer."],
      write:"Going in… Coming back… Stop if… and then… What we tell readers… The rule I had to rewrite…"}],
    proof:"A rule card with eight rules or fewer. Each one can be seen, and each stop rule says what to do instead."},
   read:[{book:"nistgai", where:"Section 2.4 “Data Privacy”", note:"Why private details can be at risk in generative AI systems."},{book:"wss", where:"Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”: “Ensuring Privacy”", note:"Privacy at work in plain terms."}],
   sources:[
    {t:"The Lancet Oncology news release (August 2023), on EurekAlert: exams without a score, and the rule for the highest-risk 1%", url:"https://www.eurekalert.org/news-releases/997332"},
    {t:"Lång, K. and others (2023), clinical safety analysis of the MASAI trial (The Lancet Oncology; copy in the open archive of UiT The Arctic University of Norway)", url:"https://munin.uit.no/bitstream/handle/10037/32977/article.pdf?sequence=2"},
    {t:"US National Institute of Standards and Technology (2024), Generative Artificial Intelligence Profile, NIST AI 600-1, Sections 2.4 and 2.7", url:"https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"}
   ]
  },
  /* ===================== LESSON 4 · Test it, and fix what breaks ===================== */
  {id:"t5u7-l4", title:"Test it, and fix what breaks", minutes:65,
   hook:{q:"Before the Swedish trial, researchers tested an idea on 9,581 old exams: let the software remove the lowest-risk half, so that no radiologist reads them. Reading would fall by 53%. What else did they find?", options:["No cancers would have been missed","About 1 in 10 cancers would have been missed","The software was too slow to use","Radiologists would have needed more time"], answer:1,
     reveal:"**About 1 in 10 cancers would have been missed:** 7 of 68. The researchers could see this because the exams were old, and the correct answers were already known. Nobody was harmed by the test. That is the main idea of this lesson: try your workflow on old work first, where mistakes cost nothing."},
   goals:[
     "Run a dry run on old work whose right answers you already know",
     "Write a pass bar before you see any results",
     "Find the cause of a mistake, and change one thing at a time",
     "Write a failure plan for the day when something goes wrong"
   ],
   learn:[
    {h:"Tested on yesterday’s work", body:[
      {lead:"In 2020, Kristina Lång and her colleagues published a study of 9,581 mammograms. The images were several years old, from 2012 to 2015."},
      "The idea was attractive. If the software could safely remove the lowest-risk exams, radiologists would have much less to read. With the lowest five of the ten scores removed, reading would fall by 53%. But 7 of the 68 cancers in the group would have gone too. With only the lowest two scores removed, no cancer was missed, but reading fell by only 19%. The exams came from one screening center, and 68 is a small number, so these are rough figures.",
      "The trial that began in 2021 used a different plan. As you saw, at least one radiologist read every exam.",
      "The team also set a limit before they saw the results. The AI group had to find **more than 3 cancers per 1,000 women**. After the first 80,000 women, they checked: 6 per 1,000 with AI, and 5 without. Even then, Lång said that these first results were not enough on their own to show that AI was ready for everyday use. The trial went on.",
      "Old work first, a limit set in advance, and no hurry when the first news is good: you can copy all three."
    ]},
    {h:"The dry run", body:[
      "A **[[ai-dry-run|dry run]]** is a full practice of the workflow in which nothing is sent, published or used. Take old work that is already finished. You know the right answers, so you can see each mistake.",
      {fig:'<svg viewBox="0 0 340 372"><defs><marker id="t5u7a4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-lup" x="60" y="6" width="220" height="36" rx="8" stroke-width="2"/><text x="170" y="29" text-anchor="middle">1 Write the pass bar</text><rect class="d-panel" x="60" y="62" width="220" height="36" rx="8" stroke-width="2"/><text x="170" y="85" text-anchor="middle">2 Run it on old work</text><rect class="d-panel" x="60" y="118" width="220" height="36" rx="8" stroke-width="2"/><text x="170" y="141" text-anchor="middle">3 Compare and count</text><rect class="d-gold" x="60" y="174" width="220" height="36" rx="8" stroke-width="2"/><text x="170" y="197" text-anchor="middle">4 Find the cause</text><rect class="d-gold" x="60" y="230" width="220" height="36" rx="8" stroke-width="2"/><text x="170" y="253" text-anchor="middle">5 Change one thing</text><rect class="d-lup" x="60" y="286" width="220" height="36" rx="8" stroke-width="2"/><text x="170" y="309" text-anchor="middle">6 Final test: new old work</text><path class="d-ink" d="M170 42 V60" stroke-width="2" marker-end="url(#t5u7a4)"/><path class="d-ink" d="M170 98 V116" stroke-width="2" marker-end="url(#t5u7a4)"/><path class="d-ink" d="M170 154 V172" stroke-width="2" marker-end="url(#t5u7a4)"/><path class="d-ink" d="M170 210 V228" stroke-width="2" marker-end="url(#t5u7a4)"/><path class="d-ink" d="M170 266 V284" stroke-width="2" marker-end="url(#t5u7a4)"/><path class="d-ink" d="M60 248 H28 V80 H58" stroke-width="2" marker-end="url(#t5u7a4)"/><text class="s" x="170" y="346" text-anchor="middle">Passes: start small, keep checking</text><text class="s" x="170" y="364" text-anchor="middle">Fails: don’t use AI for this job</text></svg>', alt:"A test loop. Write the pass bar, run the workflow on old work, compare and count, find the cause, change one thing, and run again. Then do a final test on old work you haven’t used yet. If it passes, start small and keep checking. If it fails, don’t use AI for this job.", cap:"Steps 2 to 5 can repeat. Step 6 uses examples that the workflow has never met."},
      "Choose old work with some difficult cases: a missing time, an exception, a canceled event. If you test only easy cases, you learn only that easy cases are easy. Unit 6, Lesson 1 explains fair tests in more detail ({{testing-an-ai-tool}})."
    ]},
    {h:"The pass bar", body:[
      "A [[ai-pass-bar|pass bar]] says what “good enough” means. Write it before the first test. If you wait, you will be tempted to say that whatever you got is fine.",
      "Here is the bar for the **model project: a library’s weekly events bulletin**. In this example, AI drafts entries from group leaders’ messages, and the events organizer checks them against the booking calendar.",
      {ex:"1. After my check, the final bulletin has **no** wrong or missing facts.\n2. In the final test, no more than **2 of 24** drafts need a correction.\n3. The whole job, with cleaning and checking, takes **less than 2 hours**.", label:"Model project: the pass bar"},
      "Line 3 includes cleaning and checking. A draft that appears in ten seconds is not a job done in ten seconds (Unit 6, Lesson 2, {{hidden-costs-of-ai}})."
    ]},
    {h:"Your turn 1: the first round", body:[
      {h:"Your turn 1"},
      "The library’s first round uses three old weeks, with 24 entries. Here are three of the cleaned messages. They arrived on Thursday, March 5.",
      {ex:"A. Chess evening is on again next Friday at 6:30, Room 2. Under-8s need an adult with them.\nB. Story time is Tuesdays at 10, as always, but no session on the 17th.\nC. Repair afternoon, Saturday the 14th, 1 to 4, main hall. Bring small electrical things, but no microwaves.", label:"Example: three messages"},
      {ex:"Write bulletin entries from these messages. Make them friendly.", label:"Example: the request"},
      {ex:"**Chess Evening:** Join us on Friday, March 6, at 6:30 p.m. in Room 2! Players of all ages are welcome.\n**Story Time:** Come and enjoy a story every Tuesday at 10 a.m.!\n**Repair Afternoon:** Saturday, March 14, 1–4 p.m., main hall. Bring your small electrical items. The hall is fully wheelchair accessible.", label:"Sample AI answer (written for this lesson)"},
      "The booking calendar says that chess is on Friday, **March 13**. Find five problems in the draft. For each one, write: wrong, lost or invented."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Entry","Problem","Kind"],["Chess","March 6 should be March 13","Wrong"],["Chess","“Under-8s need an adult” became “all ages are welcome”","Lost"],["Story time","No session on March 17 is missing","Lost"],["Repair afternoon","“No microwaves” is missing","Lost"],["Repair afternoon","Nobody mentioned wheelchair access","Invented"]]},
      "Every sentence is friendly and clear. That is why the mistakes are easy to miss. The last one could be the worst. Imagine that a person in a wheelchair comes to an event because of a sentence that nobody checked."
    ]},
    {h:"Find the cause, change one thing", body:[
      "In the first round, 6 of the 24 entries needed a correction. At this point, “Is this tool good or bad?” is not a useful question. Ask where each problem started.",
      {table:[["What you see","Likely cause","What to change"],["Conditions are lost, details are added","The request says “friendly” and nothing about facts","The request: “Keep every condition. Add nothing.” (Unit 2, {{clear-ai-requests}})"],["Wrong date from “next Friday”","The material is unclear, even for people","The cleaning step: write full dates"],["Mistakes in the draft are not noticed","The check is too fast or has no source","The checkpoint (Lesson 2)"],["The same mistake after three changes","The tool isn’t good at this job","The plan: a template, or a person"]]},
      "Change **one thing** at a time. If you change three things and the result is better, you don’t know which one helped. Here are the library’s three rounds.",
      {table:[["Round","What changed","Needed a correction"],["1","Nothing yet","6 of 24"],["2","The request: “Use only the facts in the message. Keep every condition. If something is missing, write [ASK].”","2 of 24, both with wrong dates"],["3, final test","The cleaning step: full dates only. **Three new old weeks**","1 of 24"]]},
      "In round 3, one entry lost “bring your own cup”. The organizer found it by comparing the entry with the message. The job took 80 minutes: 25 to collect and clean, 5 for the draft, 35 to check, and 15 to phone leaders and finish. The workflow passes all three lines."
    ]},
    {h:"When the answer is “don’t use it”", body:[
      "Sometimes the final test fails. Then you have learned something useful for the price of a few hours. Write down the reason, so that nobody has to repeat the test next month. “We tried it, and the template is better” is a good result.",
      "If the test passes, start small. The UK government’s digital team did this with GOV.UK Chat, a chatbot that answers questions from official web pages. It first went through five test phases, each about two weeks long. Only colleagues used it at first, then about a dozen people, then 1,000 invited users. In January 2024, the team reported that its answers were not yet accurate enough for an official site, and they kept working. In March 2026, after two larger pilots, they reported 90% accuracy. Their earliest figure had been 76%.",
      "These are the team’s own figures, based on checks by experts and by automated tools. The standard was strict: an answer that covered only part of a question usually counted as wrong. Notice also what 90% means. About 1 answer in 10 still did not meet that standard."
    ]},
    {h:"The failure plan", body:[
      "A test makes mistakes less likely. It doesn’t remove them. A **[[failure-plan|failure plan]]** says what you will do when one gets through. It answers four questions.",
      {table:[["Question","Model project: the library’s answer"],["How will we notice?","A reader or a leader tells us. The front desk knows to pass it on at once"],["Who can stop it?","The events organizer or the front-desk lead. They don’t need to ask anyone"],["How do we do the job without AI?","From last week’s bulletin, by hand. A copy of the blank form is in the shared folder"],["How do we put it right?","Send a short correction the same day, phone the leader, write one line in the log"]]},
      "The log is important. One wrong date is a mistake. Three wrong dates in a month is a cause that you haven’t found yet."
    ]},
    {h:"Your turn 2: a failure plan", body:[
      {h:"Your turn 2"},
      "**Practice case:** a language school’s office manager uses AI to draft a Monday reminder from the school calendar. Today it has gone to 60 parents. At 9:15, a father phones. The reminder says Room 4 for the 4 p.m. class, but the class is in Room 14. Write the school’s failure plan as answers to the four questions. Then write the correction message in two or three sentences.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {list:["**Notice:** parents phone or write to the office. Whoever answers tells the office manager at once.","**Stop:** the office manager or the school’s director can stop the AI drafts.","**Without AI:** the office manager changes last week’s reminder by hand, next to the calendar.","**Put it right:** a correction to all 60 parents, a sign on the door of Room 4, one line in the log."]},
      {ex:"Correction: today’s 4 p.m. class is in **Room 14**, not Room 4. We made a mistake in this morning’s reminder, and we are sorry. Everything else in it is correct.", label:"Model correction"},
      "The message gives the right fact first and says “we made a mistake”. It doesn’t say “the AI made a mistake”. The school sent the reminder, so the school answers for it. The last sentence may be sent only after someone has checked the rest again."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**In software:** a “beta” version is a test with real users who know that it is a test.","**At home:** you try a new recipe on an ordinary evening, not on the day of the wedding.","**In news reports:** “The system was 95% accurate.” Ask: on which cases, who counted, and what happened to the other 5%?"]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Testing with real customers first","Test on old work, where you know the answers"],["Testing only easy cases","Add exceptions, gaps and changes"],["Final test on the examples you used for fixing","Use examples that the workflow has never met"],["Setting the pass bar after the results","Write it first, and keep it"],["Blaming the tool in the correction","Say “we made a mistake”, and put it right"]]}
    ]},
    {h:"Key terms", body:[{terms:["ai-dry-run","failure-plan"]}]}
   ],
   try:[
    {id:"t5u7-l4-x1", after:1, type:"order", q:"Put the steps of a careful test in order.", items:[
      {t:"Write down what “good enough” means", why:"You decide this first, so that the results can’t change your standard."},
      {t:"Run the workflow on old work, and send nothing", why:"Old work gives you results to look at, and mistakes don’t cost anything because nothing is sent."},
      {t:"Compare the results with the known answers, and count", why:"You need to count the mistakes before you can look for their causes."},
      {t:"Find the cause, and change one thing", why:"If you change one thing at a time, you can see what helped."},
      {t:"Run a final test on old work you haven’t used yet", why:"With examples you haven’t used yet, you see whether the change works in general."},
      {t:"Start with real work, in a small way", why:"You start with real work only after the workflow has passed its tests."}]},
    {id:"t5u7-l4-x2", after:4, type:"spot", q:"A leader wrote: “Garden club, Wednesday, March 11, 3 p.m., back garden. Members only this time, because we have just 12 pairs of gloves.” Tap the problems in this sample AI answer, written for this exercise.", ask:"is wrong, lost or invented", parts:[
      "**Garden Club:** ",{t:"Wednesday, March 11, at 3 p.m.", flag:false, why:"The day, date and time are the same as in the message."},
      " in the ",{t:"back garden", flag:false, why:"The leader’s message says “back garden” too, so the place is right."},
      ". ",{t:"Everyone is welcome!", flag:true, why:"The message says “Members only this time”. The AI lost this condition and wrote the opposite."},
      " ",{t:"We provide gloves for 12 people", flag:false, why:"The leader has 12 pairs of gloves, so this matches the message."},
      ", and ",{t:"tea will be served afterward", flag:true, why:"The leader didn’t write anything about tea. The AI made it up."},"."]},
    {id:"t5u7-l4-x3", after:5, type:"match", q:"Match each test result with the first thing to change.", pairs:[
      ["Notes say “the usual price”, and the draft invents a price","The material: write the real price before pasting","The tool can’t know a price that isn’t in the notes."],
      ["Drafts are three paragraphs long, but you need two lines","The request: say how long, and show one example","The request didn’t say how long the text should be, so the tool couldn’t know."],
      ["The draft was wrong, and the checker approved it","The checkpoint: give the checker a source and time","The mistake was there to see, but the checker needs a source to compare with and enough time to do it."],
      ["Four different changes haven’t helped","The plan: use a template or a person","After four changes without success, this job may not be right for the tool."]]},
    {id:"t5u7-l4-x4", after:5, type:"number", q:"A bike shop tests its workflow on 40 old repair notes. Seven of the messages need a correction. What percentage is that?", answer:17.5, tol:0.6, unit:"%", why:"7 ÷ 40 × 100 = **17.5%**. If the shop’s pass bar is 5%, which is 2 of 40, the workflow isn’t ready yet.", wrongs:[{v:82.5, tol:0.6, why:"82.5% is the share of messages that were correct. The question asks about the ones that need a correction."},{v:7, tol:0.1, why:"7 is the number of messages, not the percentage. Divide it by 40."},{v:5.7, tol:0.1, why:"You divided 40 by 7. Turn it around and divide the part by the total."}], hint2:"Divide the messages with a mistake by all the messages, then multiply by 100."},
    {id:"t5u7-l4-x5", after:5, type:"mcq", q:"After two rounds of changes, your request works perfectly on the ten old notes you have been using. What should you do next?", options:[
      {t:"Start using it for all customers, because ten out of ten is a perfect score", why:"You changed the request until it fit these ten notes. You don’t know yet how well it works on others."},
      {t:"Run it on the same ten notes again to be sure that the result is stable", why:"Another run shows whether the answers change, but it tells you nothing about new notes."},
      {t:"Make the request longer, so that it covers more cases", why:"You’d only be guessing which cases to add. A test shows you which ones need work."},
      {t:"Try it on old notes that you haven’t used yet", ok:true, why:"The request was made to fit the ten old notes. Notes you haven’t used show whether it works in general."}]},
    {id:"t5u7-l4-x6", after:7, type:"mcq", q:"A library finds a wrong start time in its bulletin an hour after sending. What belongs in the correction to readers?", options:[
      {t:"The right time first, then a short apology", ok:true, why:"Readers need the right time quickly. With a short apology, the library takes responsibility."},
      {t:"An explanation of how the AI tool produced the mistake", why:"Readers don’t need this, and it sounds as if nobody at the library is responsible."},
      {t:"A request to check all dates and times themselves in the future", why:"Checking the times is the library’s job, and this passes it on to the readers."},
      {t:"Nothing yet: wait until Friday and correct it in the next bulletin", why:"By Friday, people may already have come at the wrong time."}]},
    {id:"t5u7-l4-x7", after:6, type:"explain", q:"Your team spent a day on testing, and the workflow failed. A coworker says, “What a waste of time.” What would you answer?", size:"3–4 sentences", model:"I don’t think it was wasted. We learned that the tool loses conditions, and we learned it from old messages, before any customer was affected. Now we can write down the reason and use a template. If we had started without a test, our customers would have found the mistakes for us.", points:["Says what the test showed","Points out that nobody was harmed","Names a next step, such as a template or a note for the team"]}
   ],
   apply:{intro:"Add the fourth part of your guide: a test and a failure plan. You can do this without an AI account.",
    tasks:[
     {t:"Test your workflow", how:[
       "Write your pass bar in two or three lines, with numbers.",
       "No AI account? Use the messages and the sample answer in this lesson. Check them with **your** rule card. Use the booking calendar in place of your own source. Which mistakes do your rules catch, and which do they miss?",
       "If you use an assistant, make up three short examples or use old, public material. Put in nothing private.",
       "Find one cause, and change one thing in your map or your rules.",
       "Answer the four questions of the failure plan."],
      write:"Pass bar… What I tested… Mistakes found (wrong, lost, invented)… Cause… The one thing I changed… Failure plan: notice, stop, do it without AI, put it right…"}],
    proof:"A pass bar with numbers, a short test log with one change, and a failure plan with four answers."},
   read:[{book:"nistgai", where:"Appendix A, Section A.1.4 “Pre-Deployment Testing”", note:"Formal, but short. It explains why tests in a lab may not show what happens in real use."}],
   sources:[
    {t:"Lång, K. and others (2020), Identifying normal mammograms in a large screening population using artificial intelligence (European Radiology, open access)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7880910"},
    {t:"The Lancet Oncology news release (August 2023), on EurekAlert: the safety limit, the first results and Lång’s caution", url:"https://www.eurekalert.org/news-releases/997332"},
    {t:"UK Government Digital Service (January 18, 2024), The findings of our first generative AI experiment: GOV.UK Chat", url:"https://insidegovuk.blog.gov.uk/2024/01/18/the-findings-of-our-first-generative-ai-experiment-gov-uk-chat/"},
    {t:"UK Government Digital Service (March 16, 2026), 5 things we learned testing GOV.UK Chat", url:"https://insidegovuk.blog.gov.uk/2026/03/16/5-things-we-learned-testing-gov-uk-chat-an-ai-assistant-for-government"},
    {t:"US National Institute of Standards and Technology (2024), Generative Artificial Intelligence Profile, NIST AI 600-1, Appendix A.1.4", url:"https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"}
   ]
  },
  /* ===================== LESSON 5 · Write a one-page guide for a coworker ===================== */
  {id:"t5u7-l5", title:"Write a one-page guide for a coworker", minutes:70,
   hook:{q:"In January 2026, the final results of the Swedish screening trial were published. The results with AI support were good. What did the study’s first author say about replacing radiologists?", options:["Radiologists are no longer needed","The study does not support replacing them","Only new radiologists should be replaced","The question needs no answer yet"], answer:1,
     reveal:"**The study does not support replacing them.** In the trial, at least one radiologist read every exam. The authors also named the limits of their study, and the lead researcher asked for continuous checks wherever AI is introduced. A good guide does the same: it says what works, who is responsible, and when to look again. In this lesson you write yours, on one page."},
   goals:[
     "Put your task card, map, rules and failure plan on one page",
     "Write steps that a coworker can follow without asking you",
     "Test the guide with a reader, and fix what they misunderstand",
     "Set a date to review the guide, and say who does it"
   ],
   learn:[
    {h:"A short list in an operating room", body:[
      {lead:"In Unit 5, Lesson 5, you met a famous checklist for surgery. Teams in eight hospitals used it, and fewer patients died. Later, a study of 101 hospitals in Ontario, Canada, found no significant change. Experts have argued about the reasons."},
      "The checklist has 19 items. The World Health Organization also published a manual for hospitals. Four pieces of its advice fit an office too.",
      {list:["**One person leads.** A single person goes through the list, and can stop the team until a step is done.","**Keep it short.** It advises five to nine items for each part.","**Fit it to your place.** Hospitals may change the list, but they shouldn’t remove a safety step because it is difficult.","**Start in one room.** Try it with one team, and fix the problems before others use it."]},
      "An expert who commented on the Ontario study made a similar point: a list needs training, local changes and the whole team. So you will write a good page, and you will also test it on a reader."
    ]},
    {h:"What goes on the page", body:[
      "You have already written most of your guide. Now you collect the parts.",
      {fig:'<svg viewBox="0 0 340 372"><rect class="d-panel" x="6" y="4" width="328" height="364" rx="12" stroke-width="2"/><rect class="d-lup" x="20" y="18" width="300" height="42" rx="8" stroke-width="2"/><text x="32" y="36">1 Purpose, owner, dates</text><text class="s" x="32" y="53">Lesson 1: task card</text><rect class="d-lup" x="20" y="68" width="300" height="42" rx="8" stroke-width="2"/><text x="32" y="86">2 Use it for / not for</text><text class="s" x="32" y="103">Lesson 1: four questions</text><rect class="d-gold" x="20" y="118" width="300" height="42" rx="8" stroke-width="2"/><text x="32" y="136">3 Steps, with ✋ checkpoints</text><text class="s" x="32" y="153">Lesson 2: map</text><rect class="d-rose" x="20" y="168" width="300" height="42" rx="8" stroke-width="2"/><text x="32" y="186">4 Never put in</text><text class="s" x="32" y="203">Lesson 3: rules going in</text><rect class="d-sage" x="20" y="218" width="300" height="42" rx="8" stroke-width="2"/><text x="32" y="236">5 Check, and stop if…</text><text class="s" x="32" y="253">Lesson 3: rules coming back, stop rules</text><rect class="d-sage" x="20" y="268" width="300" height="42" rx="8" stroke-width="2"/><text x="32" y="286">6 If something goes wrong</text><text class="s" x="32" y="303">Lesson 4: failure plan</text><rect class="d-soft" x="20" y="318" width="300" height="42" rx="8" stroke-width="2"/><text x="32" y="336">7 What we tell people</text><text class="s" x="32" y="353">Lesson 3: AI use note</text></svg>', alt:"A page with seven parts: purpose, owner and dates; use it for and not for; steps with checkpoints; never put in; check, and stop if; if something goes wrong; what we tell people. Each part comes from an earlier lesson in this unit.", cap:"Seven parts, one page. Each one comes from work you have done."},
      "Write for a coworker who is new, busy and alone. You are on vacation, and it is Thursday."
    ]},
    {h:"Model project: the finished guide", body:[
      "This is the page that our practice library’s task card, map, rules and test lead to. Its reader is the front-desk lead, on a week when the events organizer is away.",
      {ex:"**Weekly events bulletin, with AI drafts**\n**Purpose:** turn group leaders’ messages into short, correct event entries.\n**Owner:** the events organizer. **If away:** the front-desk lead.\n**Last tested:** November 2026. **Next review:** February 2027, or sooner if the tool changes.\n\n**Use it for** regular group events.\n**Don’t use it for** complaints, room decisions, or news that the library is closing.\n\n**Every Thursday**\n1. Collect the messages. Delete everything on the “Never put in” list.\n2. Change dates like “next Friday” to full dates. Check the calendar.\n3. Paste the messages into the saved request (it’s in the shared folder). Use only the library’s approved tool and account.\n4. ✋ Compare each entry with the booking calendar **and** the message: date, time, place, every “not”, “only” and “must”. Nothing added? Write your initials.\n5. Phone the leader about anything marked [ASK].\n6. ✋ Read the whole bulletin next to the calendar, and approve it. Only the owner, or the person who takes over, does this.\n7. Set it to go out on Friday at noon.\n\n**Never put in** names, phone numbers, email addresses, or anything about a person’s health, family or money.\n\n**Stop, and write by hand from last week’s bulletin, if** 3 or more entries are wrong, the tool fails twice, or the check hasn’t started by 4 p.m.\n\n**If a mistake goes out:** send a correction the same day, phone the group leader, and write one line in the log.\n\n**We tell readers:** “An AI tool helped to draft these entries. Library staff checked each one.”", label:"Model project: a library’s weekly events bulletin"},
      "All seven parts are here. The checkpoints say what to compare with. The guide names roles, not people, so it still works when someone changes jobs. Step 2 is there because of the test in Lesson 4."
    ]},
    {h:"Your turn 1: repair a guide", body:[
      {h:"Your turn 1"},
      "**Practice case:** a bike shop uses AI to turn repair notes into customer messages. A mechanic has written a guide, and it is certainly short. Find four problems for a new coworker. Then rewrite steps 2 and 3.",
      {ex:"**AI messages: how to**\n1. Take the repair notes and put them in the AI.\n2. Check that it’s good.\n3. Send it. If there’s a problem, ask me.\n4. It’s really fast, so you can do lots!", label:"Example: the mechanic’s first guide"},
      "Our answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**Private details:** step 1 doesn’t say to take out the customer’s name and phone number.","**No source:** “Check that it’s good” doesn’t say what to compare with.","**One person knows everything:** what happens when the mechanic is out on a test ride?","**No limits:** nothing says when to stop, or which messages need a phone call."]},
      {ex:"2. ✋ Compare the draft with the job sheet: work done, work refused, price. Correct it, or write it yourself.\n3. Add the customer’s name and send it. If a customer is upset or asks about safety, don’t use AI: phone them.", label:"Model steps 2 and 3"}
    ]},
    {h:"Try it on a reader", body:[
      "You know what your guide means, so you can’t see its gaps. Ask someone who hasn’t read it. Unit 8 of Writing Craft teaches this in full ({{testing-with-readers}}). The US government’s plain language guide describes a simple method called [[paraphrase-testing|paraphrase testing]]: people read a part, and then say in their own words what it means. If they get it wrong, you change the text.",
      "That guide suggests 6 to 9 readers, for texts that many people will use. For one office page, borrow the idea in a small way: ask one or two people.",
      {ol:["Give them the page. Don’t explain anything.","Ask: “What would you do first? What next?”","Ask: “When would you stop?”","Don’t correct them. Write down where they hesitate or guess.","Fix the page, not the reader."]},
      {ex:"A group leader reads the library’s guide and asks, “What if the calendar is wrong? We moved our event by phone last month.” The guide has no answer. So step 5 gets a second sentence: “If a leader changes a date, correct the calendar first.”", label:"Model project: what one reader found"}
    ]},
    {h:"A shorter model: a clinic leaflet", body:[
      "A guide can be shorter when the task is small. Imagine a clinic that puts an approved leaflet into plainer words only a few times a year.",
      {ex:"**Plain-language leaflets, with AI drafts**\n**Purpose:** put an approved leaflet into plainer words.\n**Owner:** the front-desk coordinator. **If away:** wait, or use the approved leaflet. **Medical approval:** the clinic’s nurse, always.\n**Use it for** leaflets that the clinic has already approved. **Never for** a patient’s own question, results or letter.\n**Never put in** anything about a patient.\n1. Take the latest approved leaflet from the shared folder.\n2. Ask for a version in plainer words. Say: “Keep every number and every ‘do not’.”\n3. ✋ Mark every number, time and “do not” in both versions (coordinator). They must match.\n4. ✋ Read the new version next to the approved one, and sign it (nurse). No signature, no printing.\n**Stop if** the nurse finds a medical mistake. Go back to the approved leaflet.\n**If a wrong leaflet goes out:** collect the copies, tell the nurse at once, and phone the patients who took one, if the clinic knows who they are.\n**We tell patients:** “An AI tool helped to write this version. Our nurse checked it.”\n**Last tested:** November 2026. **Next review:** June 2027, or sooner if the tool or the approved leaflet changes.", label:"Model guide: a clinic leaflet"},
      "The library accepts one or two mistakes in the drafts, because the organizer can correct them. The clinic’s page has a rule with no exceptions: the nurse *always* signs. More risk means stricter rules."
    ]},
    {h:"Your final guide", body:[
      "Now write your own page. Use your notes from Lessons 1 to 4, or a ready-made setting. The Writing Lab keeps your text on this device.",
      {lab:"write", tool:"draft", task:"t5u7-l5-final", words:[180,380], textLabel:"Your brief", t:"Final project: a one-page guide for a coworker", prompt:"Write a one-page guide to your workflow for a coworker who is new, busy and alone. Use all seven parts. Use roles, not real names, and include no private details.", text:"**Write a one-page guide to one workflow with AI help.**\n\nYour reader is a coworker who has never done this task. You are away and can’t answer questions.\n\n**The seven parts**\n\n1. Purpose, owner, who takes over, last test (or “not tested yet”), next review\n\n2. Use it for… / Don’t use it for…\n\n3. Steps, each starting with a verb, with ✋ at each checkpoint\n\n4. What never goes in\n\n5. What to check, against which source, and when to stop\n\n6. What to do if something goes wrong\n\n7. What you tell people about the AI\n\n**No task of your own?** Use one of these practice cases:\n\n- **Bike shop:** repair notes into customer messages. Check against the job sheet. Private: names, phone numbers. Likely mistake: says a job was done when the customer refused it.\n\n- **Language school:** the week’s calendar into a reminder for parents. Check against the school calendar. Private: children’s names, parents’ phone numbers. Likely mistake: wrong room or date.\n\n- **Neighbors’ group:** members’ messages into a notice for clean-up day. Check against the organizer’s plan. Private: phone numbers, reasons for not coming. Likely mistake: missing meeting place or tools.", rubric:["The purpose is one sentence, and the AI has one clear job","It says what the guide is for, and what it is not for","One role owns the result, and it says what happens when they are away","Each step starts with a verb, and a new coworker could follow it alone","A checkpoint comes before the first step that is hard to undo","Each checkpoint says what to compare the text with","It says exactly what must never go in","A stop rule has a number or a clear event, and says what to do instead","It says what to do when a mistake gets through","It has a review date, and says what you tell people about the AI (or why no note is needed)"]},
      "Write first, and then use the checklist in the lab. Fix one thing for each “no”. The library’s guide and the clinic’s guide are your models.",
      "Then ask one last question: would the job still get done if the tool disappeared tomorrow? Tools change their names, prices and behavior. If the answer is no, write down the way without AI, and keep the form."
    ]},
    {h:"Keep it up to date", body:[
      "A guide gets old. Put a review date on it, and give someone the job. Review it sooner if the tool changes, if the policy changes, or if the log shows the same mistake twice.",
      "The Swedish story shows the same patience. In January 2026, almost five years after the first women joined, the final results appeared in *The Lancet*. An earlier report had already shown that screening with AI support found more cancers: 338, against 262 in the other group of about the same size. False alarms were about equal, and radiologists had 44% fewer readings to do.",
      "The final question was about cancers found **between** two screenings, which screening may have missed. There were 1.55 per 1,000 women in the AI group and 1.76 in the other group. A difference this small could be due to chance. The careful conclusion is that AI support was **not worse**.",
      "The authors also named the limits: one country, one type of X-ray machine, one AI system, and moderately to highly experienced radiologists. Lång said that places that introduce AI should keep watching the results. In your guide, the review date does that job."
    ]},
    {h:"The whole track on one page", body:[
      {table:[["Unit","The habit","Where it is in your guide"],["1. What AI is good at, and where it goes wrong","Choose the right tool for the job","Use it for / not for"],["2. Asking clearly, and working in rounds","Say what must stay, and give your own material","The saved request"],["3. Checking what comes back","Compare with a source, and own the result","The ✋ checkpoints"],["4. Privacy, rules and honesty","Take private details out, and say how you used AI","Never put in / What we tell people"],["5. Everyday work with AI","Protect the exceptions, and reuse what works","The check for “not”, “only”, “must”"],["6. Choosing tools, and talking about AI at work","Test fairly, count all the costs, listen to doubts","Last tested, next review, your reader’s questions"]]},
      "None of these habits depends on one product. They will still be useful when today’s tools have new names.",
      "Would you like to make a small app with an AI tool? Making with Code, Unit 13, shows you how to stay in charge of the code. Start with {{app-ai-brief}}. If you’re new to code, do the first units of that course before it."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**On the wall:** instructions next to a fire extinguisher are a guide for a person in a hurry.","**On your first day in a job:** the best page you get is often the one that a former beginner wrote.","**Online:** help pages often end with “Last updated”. Check that date before you follow the steps."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Writing for yourself","Write for someone who is new and alone"],["Explaining how AI works","Say what to do. Put background somewhere else"],["Writing it once","Test it with a reader, and set a review date"]]}
    ]},
    {h:"Key terms", body:[{terms:["ai-workflow","guardrail","human-checkpoint","failure-plan","paraphrase-testing"]}]}
   ],
   try:[
    {id:"t5u7-l5-x1", after:1, type:"match", q:"A team writes a one-page guide for an AI task. Match each sentence with the part where it belongs.", pairs:[
      ["“If away: the assistant manager.”","Purpose, owner, dates","This line says who takes over when the owner isn’t there."],
      ["“Delete the guest’s name and room number.”","Never put in","This step protects private details, because they’re gone before the tool sees the text."],
      ["“Two wrong prices? Write all the replies by hand.”","Check, and stop if…","The rule has a clear number, and it says what to do instead."],
      ["“Phone the guest the same day and correct the bill.”","If something goes wrong","These are the steps for putting a mistake right after it has reached the guest."],
      ["“A member of our team reads every reply.”","What we tell people","This sentence is a promise to readers, so it has to be true."]]},
    {id:"t5u7-l5-x2", after:2, type:"mcq", q:"Why does the library’s model guide say “the front-desk lead” and not that person’s name?", options:[
      {t:"The guide still works when someone else has that job", ok:true, why:"People change jobs. If the guide names the role, a new person can see that the task is now theirs."},
      {t:"A name in an office guide is always against privacy rules", why:"It’s often fine to use coworkers’ names inside an office. The library has a practical reason."},
      {t:"Roles sound more formal, so people take the guide more seriously", why:"The guide is written in plain words, so it isn’t trying to sound formal."},
      {t:"It hides who made a mistake, so nobody feels embarrassed", why:"A role makes it clear who is responsible, so it doesn’t hide anyone."}]},
    {id:"t5u7-l5-x3", after:4, type:"spot", q:"A gym wrote this guide for AI-drafted class notices. Tap the parts that a new coworker could not follow.", ask:"could not be followed by a new coworker", parts:[
      {t:"Copy the week’s classes from the timetable", flag:false, why:"A new coworker can follow this step. It says what to do, with what, and where to find it."},
      ". ",{t:"Clean up the data in the usual way", flag:true, why:"A new coworker doesn’t know what “the usual way” is. The guide should say what to delete."},
      ". ",{t:"Compare each class, time and trainer with the timetable", flag:false, why:"This step says what to check and what to compare it with."},
      ". ",{t:"If it looks strange, use your judgment", flag:true, why:"“Strange” means something different to everyone. The guide needs a number or a clear event, and what to do then."},
      ". ",{t:"Post the notice on the board by 5 p.m. on Friday", flag:false, why:"This step tells the coworker where to post the notice and by when."},
      ". ",{t:"For questions, ask [name], who knows how it works", flag:true, why:"If that person is away, nobody can help. The guide should contain what they know."},"."]},
    {id:"t5u7-l5-x4", after:5, type:"mcq", q:"You ask a coworker to read your guide and say what they would do. They skip the second checkpoint. What should you do?", options:[
      {t:"Explain why the checkpoint is important, and ask them to read it again", why:"Now this one reader understands, but the next reader will skip the checkpoint too."},
      {t:"Look for a coworker who reads more carefully", why:"The people who’ll really use your guide will be busy, like this coworker."},
      {t:"Write down what happened, and make the step easier to see", ok:true, why:"This reader has shown you a weak place in your guide, so you can fix it there."},
      {t:"Remove the checkpoint, because people won’t do it", why:"The checkpoint protects your readers, so it has to stay. The problem is how the page shows it."}]},
    {id:"t5u7-l5-x5", after:8, type:"mcq", q:"The final MASAI report counted cancers found between two screenings: 1.55 per 1,000 women in the AI group and 1.76 in the other group. Which sentence about the trial is fair?", options:[
      {t:"“AI is better than radiologists at finding breast cancer.”", why:"Radiologists read the images in both groups. The study compared two ways of working, so it wasn’t a contest between AI and doctors."},
      {t:"“Screening with AI support was not worse, with much less reading.”", ok:true, why:"The difference could be due to chance, so “not worse” is the careful thing to say. The reading work did fall."},
      {t:"“With AI support, fewer women became ill with breast cancer.”", why:"Screening finds cancers that are already there. These numbers show how many it may have missed, not how many women became ill."},
      {t:"“The results show that any hospital can now use any AI tool.”", why:"The study tested one system in one country, and its radiologists were moderately to highly experienced. Other hospitals and tools may be different."}]},
    {id:"t5u7-l5-x6", after:8, type:"sort", q:"A team’s guide for an AI task says “Next review: June”. Which events are a reason to review it sooner?", buckets:["Review it now","It can wait until June"], items:[
      {t:"The AI tool has a new version, and the drafts look different", b:0, why:"You did your test with the old version, so you don’t know how well the new one works."},
      {t:"The log shows the same mistake twice this month", b:0, why:"When a mistake comes back, it has a cause that you haven’t found yet."},
      {t:"A coworker prefers a different font", b:1, why:"A new font doesn’t change the work or its risks."},
      {t:"Your workplace has a new rule about customer data", b:0, why:"The guide says what may go into the tool, and after the new rule it may allow too much."},
      {t:"The bulletin went out on time again, with no corrections", b:1, why:"The workflow is doing what it should, so the normal date is fine."}]},
    {id:"t5u7-l5-x7", after:9, type:"explain", q:"A friend is about to start using AI for a task at work. You have two minutes. Which three habits from this track would you pass on, and why?", size:"4–6 sentences", model:"First, start with one small task that you can check, because you will learn with cheap mistakes. Second, take out names and private details before you paste anything, because you can’t take them back. Third, compare the result with a real source, such as a calendar or a price list. A text can sound perfect and still have a wrong date in it. Your name is on the result, not the tool’s.", points:["Names three clear habits","Gives a reason for each habit","Uses at least one concrete example","Says that the person stays responsible"]}
   ],
   apply:{intro:"Finish your project. You will have a guide that you can keep and use.",
    tasks:[
     {t:"Test, fix and keep your guide", how:[
       "Finish your guide in the Writing Lab, and go through its checklist.",
       "Ask one person to read it and to say what they would do first, next, and when they would stop. No reader today? Read it aloud tomorrow, and pretend that you are new.",
       "Write down each place where they hesitate. Fix the page.",
       "Add the date of the next review, and put a reminder in your calendar.",
       "Look back at your task card from Lesson 1. Is AI still the right choice for this job?"],
      write:"Where my reader hesitated… What I changed… Next review… Is AI still the right choice, and why…"}],
    proof:"A one-page guide with seven parts, tested with a reader or read aloud, with a review date."},
   read:[{book:"dgpl", where:"Guide 4: “Test for understanding”", note:"How to find out whether readers understand your text."},{book:"wss", where:"Section 5.1 “Creating Different Document Types in Microsoft Word” (templates) and Section 5.4 “Creating Different Document Types in Google Docs”", note:"Optional. For turning your guide into a template."}],
   sources:[
    {t:"World Health Organization (2009), Implementation Manual: WHO Surgical Safety Checklist (copy kept by the Leapfrog Group)", url:"https://www.leapfroggroup.org/sites/default/files/Files/WHO_SafeSurgeryChecklistImplementationManual.pdf"},
    {t:"Haynes, A. B. and others (2009), A Surgical Safety Checklist to Reduce Morbidity and Mortality in a Global Population, New England Journal of Medicine 360(5): 491–499 (copy in Harvard’s open archive)", url:"https://dash.harvard.edu/server/api/core/bitstreams/c5287a52-75bc-4131-9262-4c598fcde8cc/content"},
    {t:"US Agency for Healthcare Research and Quality, PSNet: summary of Urbach, D. R. and others (2014), Introduction of Surgical Safety Checklists in Ontario, Canada, New England Journal of Medicine 370(11): 1029–1038", url:"https://psnet.ahrq.gov/issue/introduction-surgical-safety-checklists-ontario-canada"},
    {t:"Digital.gov, Plain language guide series: Paraphrase testing", url:"https://digital.gov/guides/plain-language/test/paraphrase-testing"},
    {t:"Gommers, J. and others (2026), Interval cancer, sensitivity, and specificity … in the MASAI study, The Lancet 407(10527): 505–514 (abstract, Lund University)", url:"https://lup.lub.lu.se/record/7851a699-d9c4-4263-93dc-b29779d5b8d4"},
    {t:"Hernström, V. and others (2025), Screening performance and characteristics of breast cancer detected in the Mammography Screening with Artificial Intelligence trial (MASAI), The Lancet Digital Health 7(3): 175–183 (abstract, Lund University)", url:"https://lup.lub.lu.se/record/b86e819c-27f5-4865-a125-5d6fa8214156"},
    {t:"The Lancet news release (January 29, 2026), on EurekAlert: results, limits and the authors’ advice", url:"https://www.eurekalert.org/news-releases/1114399"}
   ]
  }
  ],
  bank:[
    /* L1 */
    {id:"t5u7-q01", lesson:"t5u7-l1", level:1, q:"What is an AI workflow, as this unit uses the word?", options:[
      {t:"A program that does a whole job from start to finish without people", why:"In this unit, people do most of the steps, and a person is responsible for the result."},
      {t:"The steps of a task, in order, where an AI tool does at least one", ok:true, why:"A workflow covers the whole task from start to finish. The AI’s part may be only one step of it."},
      {t:"A long and detailed request that you type into an AI tool", why:"A request that you type into an AI tool is called a prompt. It can be one part of a workflow."},
      {t:"A list of all the AI tools that a workplace has approved", why:"A list like this is useful, but it doesn’t describe how a task is done."}]},
    {id:"t5u7-q02", lesson:"t5u7-l1", level:1, q:"Which question helps you choose a good first task for AI?", options:[
      {t:"Can we check the result against something reliable?", ok:true, why:"If you have no reliable source, you can’t tell a right answer from a wrong one."},
      {t:"Which AI tool is the most popular with other companies this year?", why:"Start with the task when you choose. If the task is a bad one for AI, a popular tool won’t change that."},
      {t:"Can we finish the whole project within a single week?", why:"Speed isn’t the point here. A small task usually gets done quickly anyway."},
      {t:"Will the results impress our customers and our manager?", why:"People may be impressed by a task that isn’t safe or useful."}]},
    {id:"t5u7-q03", lesson:"t5u7-l1", level:2, q:"A swimming school wants to try AI. Which task is the best first project?", options:[
      {t:"Decide which children move up to the deep pool", why:"A mistake here could be dangerous. The decision needs a teacher who has seen the child swim."},
      {t:"Write to one family about their unpaid bill", why:"You’d need private details for this letter, and the school writes it only once."},
      {t:"Turn the monthly pool timetable into a notice", ok:true, why:"The school needs this notice every month and can check it against the timetable. The notice contains nothing private."},
      {t:"Answer parents’ questions about ear infections", why:"These questions are about health, so parents need a nurse, a pharmacist or a doctor."}]},
    {id:"t5u7-q04", lesson:"t5u7-l1", level:2, q:"A community center plans an AI project and writes, “The AI’s job: write the event notice, and it also answers questions and updates the website.” What is the best advice?", options:[
      {t:"Keep all three jobs, but choose a more advanced tool that can handle them", why:"A better tool doesn’t solve the problem. For three jobs, the center needs three plans and three sets of checks."},
      {t:"Keep one job, such as drafting the notice", ok:true, why:"One job is easier to check and to fix. The center can add the others later."},
      {t:"Take the line out, because a project plan is only about people", why:"The plan needs a line about the AI’s job, but the line should say one clear thing."},
      {t:"Add more detail about how the website is built", why:"The task is too big already, and more detail doesn’t make it any smaller."}]},
    {id:"t5u7-q05", lesson:"t5u7-l1", level:3, q:"A team tried AI for its monthly report. Afterward, the manager asks, “Did it save time?” Nobody can say. What was missing at the start?", options:[
      {t:"A second AI tool for the same report, so that the two could be compared", why:"If you compare two tools, you find out which one is faster. You still don’t know whether either beats the old way."},
      {t:"A longer training course for the whole team", why:"Training may help the team, but it wouldn’t answer the manager’s question."},
      {t:"A clear rule about private details", why:"The team needs this rule too, but it has nothing to do with time."},
      {t:"A note of how long the report took before", ok:true, why:"If nobody wrote down the old time, there’s nothing to compare the new time with."}]},
    {id:"t5u7-q06", lesson:"t5u7-l1", level:3, q:"A housing office wants AI to summarize the complaints it receives. Each complaint contains names, addresses and health problems. What is the best next step?", options:[
      {t:"Go ahead, because a summary doesn’t show the names", why:"The tool would still get all the private details before it writes the summary."},
      {t:"Look for a smaller task, such as counting complaints by type without any details", ok:true, why:"The private details are the problem, so make the task smaller. You can count types of complaints without any private text."},
      {t:"Ask the tool to forget the private details after it has read them", why:"A request like this doesn’t control what gets stored, so the details shouldn’t go in at all."},
      {t:"Start with a few complaints, and add the rest if nothing goes wrong", why:"Even a single complaint contains someone’s private details."}]},
    /* L2 */
    {id:"t5u7-q07", lesson:"t5u7-l2", level:1, q:"What is a human checkpoint?", options:[
      {t:"A point where work stops until a person checks it and says yes", ok:true, why:"The work has to stop there. If it goes on without the person’s yes, there’s no checkpoint."},
      {t:"A place where a person can watch what the AI tool is doing", why:"Watching isn’t enough, because the person needs to be able to stop the work."},
      {t:"A message that tells users that a tool can make mistakes", why:"A warning tells users something, but nobody checks the work because of it."},
      {t:"A meeting where the team talks about the AI tools it uses", why:"Such a meeting can be useful, but it doesn’t check a piece of work."}]},
    {id:"t5u7-q08", lesson:"t5u7-l2", level:1, q:"Which step is a good job for a plain tool, not AI?", options:[
      {t:"Explain a technical note in words that a customer understands", why:"The tool has to write a new text here. AI could draft it, and a person could check it."},
      {t:"Tell a volunteer that her tour has been canceled", why:"The volunteer may be disappointed, so a person should tell her."},
      {t:"Choose the winner of a photo competition", why:"People may ask why someone won, so judges should make this decision."},
      {t:"Send the same confirmation to each person who signs up", ok:true, why:"The text never changes, so an automatic email with fixed wording is enough."}]},
    {id:"t5u7-q09", lesson:"t5u7-l2", level:2, q:"A shop’s plan for its price list says: 1. AI drafts it. 2. Post it online. 3. The owner checks it. What should change?", options:[
      {t:"The owner should check the list twice after it has been posted", why:"By then, customers may already have seen a wrong price."},
      {t:"The check should come before posting", ok:true, why:"Posting is the step that’s hard to undo, so the owner should check the list before it."},
      {t:"AI should post the list too, so that the owner has more time", why:"With this change, a wrong price could go online even more easily."},
      {t:"The owner should write the list, and AI should check it", why:"With this change, nobody reliable makes the final check. An AI tool can’t take responsibility for the prices."}]},
    {id:"t5u7-q10", lesson:"t5u7-l2", level:2, q:"A checker sees only the AI’s text, “The museum opens at 10 on Sundays.” What does she need to do her job?", options:[
      {t:"A second AI tool that reads the sentence and gives its opinion", why:"Another AI tool can repeat the mistake. She needs the real opening hours."},
      {t:"More experience with AI tools and their usual mistakes", why:"However much she knows about AI tools, she still can’t know when this museum opens."},
      {t:"The museum’s official opening hours", ok:true, why:"To check a text, you compare it with a reliable source. Without one, she can only judge how it sounds."},
      {t:"A quiet room and a longer break before each check", why:"A quiet room is nice, but she still has nothing to compare the sentence with."}]},
    {id:"t5u7-q11", lesson:"t5u7-l2", level:3, q:"In the MASAI trial, only radiologists with more than two years of screening experience read exams alone. Which part of a real checkpoint does this show?", options:[
      {t:"The right person for the check", ok:true, why:"When only one person reads an exam, it matters even more who that person is."},
      {t:"A mark that shows the check was done", why:"The rule says who may read, but nothing about how the reading is recorded."},
      {t:"A source to compare the result with", why:"The rule doesn’t say anything about what the images are compared with."},
      {t:"Enough time to do the check properly", why:"Radiologists do need enough time, but this rule is about their experience."}]},
    {id:"t5u7-q12", lesson:"t5u7-l2", level:3, q:"A tool drafts replies, and an office worker approves them. He gets 300 an hour, and he has never rejected one. What does this suggest?", options:[
      {t:"The tool is now so good that the checkpoint can be removed", why:"We can’t know that. He has 12 seconds for each reply, so he may not see the mistakes."},
      {t:"The worker is careless and should be replaced by a more careful person", why:"Anyone would struggle with 300 replies an hour. The problem is how the checkpoint was planned."},
      {t:"The checkpoint may exist only on paper", ok:true, why:"He has no real time to compare. The office could slip in a few known mistakes to see if the check works."},
      {t:"The replies should be longer, so that he reads them more slowly", why:"With longer replies, he’d have even less time for each fact."}]},
    /* L3 */
    {id:"t5u7-q13", lesson:"t5u7-l3", level:1, q:"What is a guardrail in an AI workflow?", options:[
      {t:"A setting that makes the AI tool’s answers always correct", why:"No setting can make every answer correct. A guardrail limits the harm when an answer is wrong."},
      {t:"A limit that is set before the work starts", ok:true, why:"One example is “Never paste a phone number.” The rule already exists when the work starts, so nobody has to decide in a hurry."},
      {t:"A person who watches the AI tool all day", why:"A guardrail is a limit or a rule, so it isn’t a person."},
      {t:"A report about mistakes that were made last month", why:"A report like this is a log. It can help you write better guardrails."}]},
    {id:"t5u7-q14", lesson:"t5u7-l3", level:1, q:"Which of these is a rule, and not only a wish?", options:[
      {t:"“Be sensible about what you share with the tool.”", why:"Each person has a different idea of what’s “sensible”."},
      {t:"“Quality comes first in everything we send out.”", why:"It sounds good, but it doesn’t tell anyone what to do."},
      {t:"“Handle customers’ data with respect and care.”", why:"You couldn’t tell by looking at the work whether someone followed this."},
      {t:"“Delete the customer’s name before you paste the text.”", ok:true, why:"The sentence asks for one clear action, and you can see whether it was done."}]},
    {id:"t5u7-q15", lesson:"t5u7-l3", level:2, q:"A cooking teacher uses AI to draft a recipe card for a class. Which part needs the most careful check?", options:[
      {t:"The friendly sentence at the top of the card", why:"If this sentence sounds a little odd, nobody gets hurt."},
      {t:"The order in which the tools are listed", why:"An odd order may confuse people for a moment, but they can ask."},
      {t:"The line that says which foods contain nuts", ok:true, why:"A mistake here could make someone seriously ill, so compare every line with the source."},
      {t:"The choice between “tasty” and “delicious” in the title", why:"The choice between these two words is only a question of style."}]},
    {id:"t5u7-q16", lesson:"t5u7-l3", level:2, q:"Which stop rule is complete?", options:[
      {t:"“If the draft has two wrong dates, use last month’s form and write by hand.”", ok:true, why:"The rule names a clear event, and it says what to do instead."},
      {t:"“If the draft has two wrong dates, stop using the tool at once.”", why:"The event is clear, but the coworker doesn’t know how to finish the job."},
      {t:"“If the draft is bad, use last month’s form and write by hand.”", why:"The rule says what to do instead, but “bad” isn’t a clear event."},
      {t:"“If you are worried about the draft, talk to someone about it soon.”", why:"The rule has no clear event. It also doesn’t say who to talk to or how else to do the job."}]},
    {id:"t5u7-q17", lesson:"t5u7-l3", level:3, q:"A newsletter always ends with, “Written with AI help and checked by our editors.” This week the editors were away, and nobody checked it. What is the main problem?", options:[
      {t:"Readers don’t like to read that AI was used", why:"Some readers may not like it, but it’s good to tell them about AI. The problem here is a different one."},
      {t:"The sentence is too short to explain how the AI was used", why:"A short note can be enough, as long as it’s true."},
      {t:"The newsletter now says something false", ok:true, why:"The note says that the editors checked the text, and readers trust it more because of that. This week it wasn’t true."},
      {t:"The editors should have written the newsletter without AI", why:"It’s fine to use AI if someone really checks the text. This week, nobody did."}]},
    {id:"t5u7-q18", lesson:"t5u7-l3", level:3, q:"A school’s rule is, “Don’t paste names, phone numbers or addresses.” A coworker pastes: “The only student in class 3B who uses a wheelchair missed the trip.” What does this show?", options:[
      {t:"The coworker broke the rule, because the text includes an address", why:"There’s no address in the text. The coworker did follow the rule, and that shows that the rule needs work."},
      {t:"The rule is fine, because the text has no name in it", why:"Even without a name, many people could tell who this student is."},
      {t:"AI tools should never be used by schools for any kind of task", why:"This goes too far. A calendar, for example, may contain nothing private."},
      {t:"A list of forbidden details can miss something, so say what may go in", ok:true, why:"Only one student fits this description. A rule such as “only the class, day and time” would have kept it out."}]},
    /* L4 */
    {id:"t5u7-q19", lesson:"t5u7-l4", level:1, q:"What is a dry run?", options:[
      {t:"A first week of real work, with extra care", why:"In a dry run, you don’t send or use anything for real."},
      {t:"A practice of the whole workflow, with nothing sent or used", ok:true, why:"Nothing is sent, so mistakes cost nothing and you can learn from them."},
      {t:"A quick look at what other companies have done with the tool", why:"This may give you ideas, but it doesn’t test your own workflow."},
      {t:"A test in which only the AI step is tried, many times", why:"In a dry run you practice every step, including cleaning and checking."}]},
    {id:"t5u7-q20", lesson:"t5u7-l4", level:1, q:"When should you write the pass bar?", options:[
      {t:"Before the first test", ok:true, why:"If you write the bar first, the results can’t change your idea of “good enough”."},
      {t:"After the first test, when you know what the tool can do", why:"Once you’ve seen the result, it’s tempting to call it good enough, whatever it is."},
      {t:"After the final test, together with the report", why:"If you write the bar at the end, it only describes what already happened."},
      {t:"Only if the first test goes badly", why:"Even when the first result looks good, you need a standard to compare it with."}]},
    {id:"t5u7-q21", lesson:"t5u7-l4", level:2, q:"In a test, all drafts have the right facts, but each one is a full page. You need three lines. What should you change first?", options:[
      {t:"The checkpoint, so that a person shortens each draft by hand", why:"This works, but you’d have to do the same work again for every draft."},
      {t:"The tool, because it clearly can’t write short texts", why:"You can’t say that yet, because you haven’t asked the tool for short texts."},
      {t:"The request: say “three lines”, and show an example", ok:true, why:"The facts are right, and only the length is wrong. Your request never said how long the text should be."},
      {t:"The material: use shorter messages from now on", why:"With shorter messages, you may lose facts that readers need."}]},
    {id:"t5u7-q22", lesson:"t5u7-l4", level:2, q:"You change your request, your cleaning step and your tool on the same day. The next test is much better. What is the problem?", options:[
      {t:"You can’t tell which change helped", ok:true, why:"One of the three changes may even have made things worse. Change one thing at a time."},
      {t:"You should have tested on the same day of the week as before", why:"For this kind of test, it doesn’t matter which day of the week it is."},
      {t:"A better result after changes is always a matter of luck", why:"It doesn’t have to be luck. The changes may really have helped."},
      {t:"You have used up all your old examples by now", why:"The question doesn’t say anything about running out of examples. Look at how many things changed at once."}]},
    {id:"t5u7-q23", lesson:"t5u7-l4", level:3, q:"With AI, your drafts take 1 minute instead of 20. Cleaning the material takes 8 minutes, and checking takes 14. What should you tell your manager?", options:[
      {t:"“We save 19 minutes on each text, because the draft takes only one.”", why:"This leaves out 22 minutes of cleaning and checking."},
      {t:"“We save time, if we do the check more quickly from now on.”", why:"The check is part of the job, and you may miss mistakes if you do it faster."},
      {t:"“It takes 23 minutes in all, so it’s slower than before.”", ok:true, why:"1 + 8 + 14 = 23. You have to count the whole job, not only the draft."},
      {t:"“The time is the same, so we should decide by the quality.”", why:"Quality matters, but 23 minutes isn’t the same as 20."}]},
    {id:"t5u7-q24", lesson:"t5u7-l4", level:3, q:"Suppose a city tests a chatbot on questions that its own staff wrote. It answers 95% correctly. Why might it do worse with the public?", options:[
      {t:"The public will ask fewer questions than the staff did", why:"It doesn’t matter how many questions people ask. It matters what kind of questions they are."},
      {t:"Real questions may be unclear or have facts missing", ok:true, why:"The staff know the right words and write clear questions. A test needs difficult, real cases too."},
      {t:"Chatbots become less accurate when more people use them", why:"The number of users doesn’t by itself change how correct the answers are."},
      {t:"The staff probably changed the results to please the city", why:"The question doesn’t say anything like that. A test can be too easy even if nobody cheats."}]},
    /* L5 */
    {id:"t5u7-q25", lesson:"t5u7-l5", level:1, q:"Who is the best reader to imagine when you write the guide?", options:[
      {t:"An expert who already knows the task very well", why:"Experts already know what’s missing and fill it in from memory, so they need less from the page."},
      {t:"Your manager, who wants to see that the project was a success", why:"Your manager might like a report, but a guide has to help someone do the job."},
      {t:"A coworker who is new and busy, and alone on the day of the task", ok:true, why:"If this person can follow the page, almost anyone can."},
      {t:"A programmer who may build a similar tool one day", why:"A programmer would need different information."}]},
    {id:"t5u7-q26", lesson:"t5u7-l5", level:1, q:"In paraphrase testing, what do you ask a reader to do?", options:[
      {t:"Correct your spelling and grammar", why:"Correcting spelling and grammar is called proofreading. You don’t learn from it whether the reader understood."},
      {t:"Give your text a grade from 1 to 10", why:"A grade doesn’t tell you which part was unclear."},
      {t:"Learn the text and repeat it word for word", why:"People can repeat words that they don’t understand."},
      {t:"Say in their own words what the text means", ok:true, why:"If a reader’s version means something different from yours, you know where the text needs work."}]},
    {id:"t5u7-q27", lesson:"t5u7-l5", level:2, q:"Which step is ready for a one-page guide?", options:[
      {t:"“Compare each price with the supplier’s quote. ✋”", ok:true, why:"The step starts with a verb, and it says what to check and what to compare it with."},
      {t:"“Prices are very important to our customers, so be careful here.”", why:"This sentence gives a reason to be careful, but it doesn’t say what to do."},
      {t:"“The prices should then be checked by someone in the team.”", why:"The sentence doesn’t say who checks the prices, or what they compare them with."},
      {t:"“Large language models sometimes produce prices that are wrong.”", why:"This is background information. The coworker needs to know what to do."}]},
    {id:"t5u7-q28", lesson:"t5u7-l5", level:2, q:"A guide for an AI task was written in March, with a review planned for September. In May, the AI tool gets a new version. What should the owner do?", options:[
      {t:"Wait for the review in September, because the date is on the page", why:"The guide has to be reviewed by September at the latest, but the owner can do it earlier."},
      {t:"Run a short test with old examples, and update the guide if needed", ok:true, why:"The March test was done with the old version, and the new one may behave differently."},
      {t:"Go back to doing the task by hand from now on, to be safe", why:"The owner may not have to give up the tool. A short test will show."},
      {t:"Change the date on the guide, so that readers trust it", why:"If you change the date without a new test, you mislead people."}]},
    {id:"t5u7-q29", lesson:"t5u7-l5", level:3, q:"One study found fewer deaths after hospitals started a surgery checklist. Another found no significant change in 101 hospitals. What is a fair conclusion?", options:[
      {t:"Checklists don’t work, because the second study was much larger", why:"This conclusion is too strong. The size of a study matters, but the hospitals may also have used the page differently."},
      {t:"Checklists always work, because the first study was published first", why:"It doesn’t matter which study was published first. That doesn’t show which result is right."},
      {t:"One of the two studies must contain a mistake", why:"Two studies in different places can find different results, even if both were done well."},
      {t:"A page can help, but it depends on how people use it", ok:true, why:"This conclusion fits both results. An expert pointed to training, local fit and the whole team."}]},
    {id:"t5u7-q30", lesson:"t5u7-l5", level:3, q:"A guide is clear, and the whole team follows it. Then the AI tool stops working for a day, and nobody knows how to write the notice. What was missing?", options:[
      {t:"A second AI tool that starts when the first one stops", why:"The second tool could fail as well, and nobody has tested it for this task."},
      {t:"A way to do the job without AI", ok:true, why:"The guide should say how to write the notice by hand and where to find the form."},
      {t:"A stricter rule about private details", why:"A rule like this is important, but it wouldn’t help on a day without the tool."},
      {t:"A longer explanation of how the tool works", why:"You can know how the tool works and still not know how to write the notice."}]}
  ],
  codex:[
    {id:"responsible-ai-workflow", title:"A responsible AI workflow", aka:["AI workflow","human in the loop","AI guide for a team","AI standard operating procedure"], tags:["ai","work","checking","privacy"],
     summary:"How to plan, test and write down one task with AI help, so that people stay responsible for the result.",
     levels:{
      starter:[
        "A **workflow** is the path of a task from start to finish. In an AI workflow, an AI tool does at least one step, and people do the rest.",
        "Think of a kitchen. A machine may cut the vegetables. A cook still chooses the recipe, tastes the soup and decides if it goes to the table.",
        "Five questions are enough to start:",
        {ol:["**Which task?** Choose one that comes back, that you can check, and where a mistake is small.","**Who does each step?** A person, a plain tool, or AI with a person who checks.","**What must never go in?** Names, phone numbers and other private details.","**When do we stop?** Choose a number or a clear event.","**What if it goes wrong?** Decide how to correct it, and how to do the job without AI."]},
        {ex:"A library uses AI to draft event entries. A librarian takes out names first, compares each entry with the booking calendar, and approves the bulletin before it goes out.", label:"Example: one workflow"},
        "Write the answers on one page. Then a coworker can do the job when you are away."
      ],
      builder:[
        {h:"The seven parts of a one-page guide"},
        {table:[["Part","What it says"],["Purpose, owner, dates","One sentence; one role; who takes over; last test; next review"],["Use it for / not for","The limits of the job"],["Steps","5 to 9 steps, one verb each, with ✋ checkpoints"],["Never put in","The private or secret details for this task"],["Check, and stop if…","What to compare with which source; a number or event for stopping"],["If something goes wrong","Who stops it, how to correct it, how to work without AI"],["What we tell people","A short, true note about the AI"]]},
        {h:"A checkpoint that works"},
        "A human checkpoint needs four things: the right person, a source to compare with, time and the power to say no, and a mark that the check was done. Put it before the first step that is hard to undo, such as sending or printing.",
        {h:"Test before use"},
        {ol:["Write the pass bar: how good is good enough?","Do a dry run on old work. Send nothing.","Compare with the known answers. Count what is wrong, lost or invented.","Find the cause: the material, the request, the check or the tool. Change one thing.","Do a final test on old work that you haven’t used yet."]},
        "If it doesn’t pass, don’t use AI for this job. That is a useful result. If it passes, start small and keep a log.",
        "See also {{testing-an-ai-tool}} for fair tests and {{what-not-to-paste}} for private details."
      ],
      pro:[
        {h:"What a well-documented case shows"},
        "The MASAI trial in Sweden tested AI support in breast cancer screening with 105,934 randomized women. Software scored each exam from 1 to 10. Exams with scores 1 to 9 had one radiologist, and score 10 had two. Exams without a score (0.8% in the safety analysis) went to the standard two readers. The safety limit, more than 3 cancers found per 1,000 women, was set in advance.",
        "The final result was non-inferiority: 1.55 cancers found between screenings per 1,000 women with AI support, and 1.76 without (ratio 0.88, 95% confidence interval 0.65 to 1.18). Screening with AI support found 6.4 cancers per 1,000 women, against 5.0 without, with a similar rate of false alarms and 44% fewer screen readings. The authors named limits: one country, one device type, one AI system, and moderately to highly experienced readers. This was specialized image software, not a chatbot, so the numbers don’t transfer to office tasks. The structure does.",
        {h:"Risks that a map alone doesn’t remove"},
        {list:["**Automation bias.** People check less when a tool is usually right ({{automation-bias-explained}}). Put a few known mistakes into the material now and then, and see if the check finds them.","**Rare errors.** If a tool is wrong once in 200 times, a test with 24 examples will probably show no error. A clean test means “no common problem found”.","**Change.** A new version of a tool can behave differently. Keep your old examples, and use them again after each update.","**Hidden extra jobs.** A workflow often grows: first drafts, then sending, then replies. Treat each new job as a new task with its own map."]},
        {h:"Where official guidance points"},
        "NIST’s Generative AI Profile (2024) lists “Human-AI Configuration” as a risk of its own and includes over-reliance and automation bias. Its appendix says that tests before use may not match real conditions, and it discusses field testing and the recording of incidents. For a small team, this means a real pilot with a few users, a log, and someone who reads the log.",
        {h:"Words that need care"},
        "“Human in the loop” describes a design, not a result. Ask what the human sees, how long they have, and what happens when they say no."
      ]},
     related:["testing-an-ai-tool","checking-ai-output","automation-bias-explained","what-not-to-paste","ai-at-work-disclosure","testing-with-readers"],
     read:[{book:"nistgai", where:"Section 2.7 “Human-AI Configuration” and Appendix A, Section A.1.4 “Pre-Deployment Testing”"},{book:"ofis", where:"Section 12.3 “Ethics of Artificial Intelligence Development and Machine Learning”"}],
     sources:[
      {t:"NIST (2024), Generative Artificial Intelligence Profile, NIST AI 600-1", url:"https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"},
      {t:"Gommers, J. and others (2026), MASAI final results, The Lancet (abstract, Lund University)", url:"https://lup.lub.lu.se/record/7851a699-d9c4-4263-93dc-b29779d5b8d4"},
      {t:"Hernström, V. and others (2025), Screening performance and characteristics of breast cancer detected in the Mammography Screening with Artificial Intelligence trial (MASAI), The Lancet Digital Health 7(3): 175–183 (abstract, Lund University)", url:"https://lup.lub.lu.se/record/b86e819c-27f5-4865-a125-5d6fa8214156"},
      {t:"Lång, K. and others (2023), MASAI clinical safety analysis (open archive copy)", url:"https://munin.uit.no/bitstream/handle/10037/32977/article.pdf?sequence=2"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"ai-workflow", term:"AI workflow", def:"The steps of a task, in order, in which an AI tool does one or more steps and people do the rest. One person is responsible for the result.", codex:"responsible-ai-workflow"},
    {id:"guardrail", term:"Guardrail", def:"A limit set before the work starts, so that a small mistake can’t become a big one. “Never paste a phone number” is a guardrail.", codex:"responsible-ai-workflow"},
    {id:"human-checkpoint", term:"Human checkpoint", def:"A point where the work stops until a person has compared it with a source and said yes.", codex:"responsible-ai-workflow"},
    {id:"failure-plan", term:"Failure plan", def:"A short plan for a mistake that gets through: how you notice it, who stops the work, how you do the job without the tool, and how you put things right.", codex:"responsible-ai-workflow"},
    {id:"ai-task-card", term:"Task card", def:"A short description of a task before you add AI: how it is done now, how long it takes, what you check it against, and who is responsible.", codex:"responsible-ai-workflow"},
    {id:"ai-dry-run", term:"Dry run", def:"A full practice of a workflow on old work. Nothing is sent, published or used, so mistakes cost nothing.", codex:"responsible-ai-workflow"}
  ]
});
