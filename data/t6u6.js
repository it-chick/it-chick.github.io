/* How Modern IT Works · Unit 6 · How software gets made */
ICA.addUnit({
  id:"t6u6", track:"t6", n:6, title:"How software gets made", icon:"🏗️",
  blurb:"Follow one practice case, a waiting list for full evening classes, from a hurried email to a release, a failure and a way back. On the way you see who does what on a software team, learn to turn a vague request into clear tasks, and see what real cases teach about testing, open source and old systems. No coding needed.",
  goals:[
    "Describe the path of software from an idea to a release, and who does what on the way",
    "Turn a vague request into small, clear tasks that can be checked",
    "Write a useful bug report, and decide what should be fixed first",
    "Explain releases, version numbers and rollbacks, and what can’t be undone",
    "Say who looks after open source software, and what to ask before replacing an old system"
  ],
  read:[
    {book:"ics", where:"Chapter 9, Sections 9.1 “Software Engineering Fundamentals” and 9.2 “Software Engineering Process”", note:"The same subject at college level, with more technical words."},
    {book:"ofis", where:"Chapter 4, Section 4.1 “Systems Analysis and Design for Application Development”", note:"How organizations find out what they need before they build or buy."}
  ],
  checkpoint:["t6u6-q02","t6u6-q03","t6u6-q09","t6u6-q15","t6u6-q17","t6u6-q22","t6u6-q27","t6u6-q30","t6u6-q33","t6u6-q35","t6u6-q39","t6u6-q46"],
  cpBank:[
    {id:"t6u6-cp01", lesson:"t6u6-l1", level:1, q:"A zoo’s app is finished and in use. Which step of the life cycle comes now?", options:[
      {t:"None, because the project has reached its end", why:"Phones, prices and opening hours change. Software needs care for as long as people use it."},
      {t:"Design, because the first colors are usually wrong", why:"Design may come again later, if users have trouble. It isn’t automatic."},
      {t:"Looking after it: watching, repairing and learning", ok:true, why:"Real visitors will show what works and what doesn’t."},
      {t:"Release, because each app needs two of them", why:"The app is already in use, so the release has happened."}]},
    {id:"t6u6-cp02", lesson:"t6u6-l3", level:1, q:"In a sprint review, what should the team show?", options:[
      {t:"Something that works, so that people can try it", ok:true, why:"Feedback on a working part is worth more than feedback on a plan."},
      {t:"A list of the hours that each person has worked", why:"Hours don’t show whether the product helps anyone."},
      {t:"A new plan for the next twelve months", why:"Plans may be discussed, but the review is about what has been finished."},
      {t:"The code, line by line, to all customers", why:"Developers look at code in a code review. Users look at the result."}]},
    {id:"t6u6-cp03", lesson:"t6u6-l7", level:1, q:"A choir member changes a copy of an open source calendar for the choir. What happens to the official version?", options:[
      {t:"It changes at the same moment for all users", why:"The copy and the official version are separate."},
      {t:"It can’t be used by others until the choir member has finished", why:"Many people can work with copies at the same time."},
      {t:"It belongs to the choir member, who made the last change", why:"The project keeps its maintainers and its license."},
      {t:"Nothing, unless a maintainer accepts the change", ok:true, why:"The choir member can offer it. The maintainers decide."}]},
    {id:"t6u6-cp04", lesson:"t6u6-l1", level:2, q:"A hotel manager writes, “We need an app with a map.” On the phone she says, “Guests call the desk 30 times a day to ask where breakfast is.” What should be written down as the need?", options:[
      {t:"Guests want to use more apps while they are on vacation", why:"Nobody said this. They want breakfast."},
      {t:"Guests can’t find the breakfast room by themselves", ok:true, why:"This is the problem behind the calls. A sign near the elevator might solve it by lunchtime."},
      {t:"The hotel must have a map before the next season", why:"The map is a possible solution, and the date is new."},
      {t:"The front desk should answer the phone more quickly", why:"Faster answers would help a little. The question would still be asked 30 times."}]},
    {id:"t6u6-cp05", lesson:"t6u6-l2", level:2, q:"A museum tests its new audio guide. The guide works, but visitors hold the phone upside down and miss the Start button. Who should look at this first?", options:[
      {t:"Operations, because the servers may be too slow", why:"The servers aren’t part of this problem."},
      {t:"The product owner, because the guide should be canceled", why:"One fixable problem is no reason to cancel it."},
      {t:"The designer, because people misunderstand the screen", ok:true, why:"When many people make the same “mistake”, the design is the first place to look."},
      {t:"Nobody, because the visitors should read the instructions", why:"Visitors came for the art. The guide should fit them."}]},
    {id:"t6u6-cp06", lesson:"t6u6-l4", level:2, q:"Which criterion belongs to this story? “As a night nurse, I want the screen to be darker, so that I don’t wake the patients.”", options:[
      {t:"The screen is comfortable and pleasant for all night staff", why:"“Comfortable” can’t be checked with yes or no."},
      {t:"The program has a modern look with dark colors and soft lines", why:"This describes a style. It doesn’t say when the need is met."},
      {t:"Nurses are happy with the change after a few weeks of using it", why:"This would be good to know, but it can’t be checked when the work is finished."},
      {t:"With one tap, the screen changes to a dark background", ok:true, why:"Anyone can try it: one tap, and the background is dark or it isn’t."}]},
    {id:"t6u6-cp07", lesson:"t6u6-l5", level:2, q:"Which report would help a developer most?", options:[
      {t:"“On page 2, I typed 12.50 and pressed Pay. I expected $12.50, but it showed $1,250.”", ok:true, why:"It has the steps, what was expected and what happened. The missing point is easy to find."},
      {t:"“Your payment page has a problem with numbers. Please have a look at it soon.”", why:"It says where, but not what the person typed or saw."},
      {t:"“I nearly lost a lot of money because of you, and I’ll tell all my friends!”", why:"The anger is understandable. The developer still doesn’t know what happened."},
      {t:"“I think your programmer has used the wrong kind of variable on the payment page.”", why:"A guess about the code is less useful than what was seen."}]},
    {id:"t6u6-cp08", lesson:"t6u6-l6", level:2, q:"A train company’s new app version makes the ticket page crash. The same version repaired a small spelling mistake. Nothing else has changed. What should the company do first?", options:[
      {t:"Ask passengers to buy their tickets at another station", why:"This moves the problem to the passengers."},
      {t:"Roll back, so that people can buy tickets again", ok:true, why:"The harm is large, and going back costs only a spelling mistake."},
      {t:"Look for the cause first, however long it takes", why:"The cause matters, but passengers are standing on the platform."},
      {t:"Keep it, because the spelling is now correct", why:"A correct word doesn’t sell a ticket."}]},
    {id:"t6u6-cp09", lesson:"t6u6-l5", level:3, q:"A pay system says that five workers in different towns were paid too much. All five say that this is wrong. Each is told, “You’re the only one.” What should the company do?", options:[
      {t:"Take the money back now, and check the system next year", why:"If the system is wrong, five families pay for its mistake."},
      {t:"Ask each worker to prove that the pay system has a bug", why:"They can’t look inside it. The company can."},
      {t:"Believe the system, because five is a small number of people", why:"Five similar reports are a pattern, and they deserve a serious look."},
      {t:"Tell them about each other, and have the calculation checked", ok:true, why:"The company has the information, so it has the duty to look and to be open."}]},
    {id:"t6u6-cp10", lesson:"t6u6-l6", level:3, q:"A library system’s new version sends a reminder each time a book is returned. In a test with one book, all was well. On Monday, a school returns 900 books. Which question should the team have asked before the release?", options:[
      {t:"What happens when very many books come back at the same time?", ok:true, why:"It is a strange but possible day. One event times 900 can be a different kind of event."},
      {t:"What happens if somebody reads the reminder too late?", why:"This is a fair question, but it has nothing to do with 900 messages."},
      {t:"What happens if we give the new version a higher number?", why:"The number doesn’t change what the program does."},
      {t:"What happens if we use a different color for the reminder?", why:"This is a detail of the design."}]},
    {id:"t6u6-cp11", lesson:"t6u6-l8", level:3, q:"A town wants to replace its old system for water bills. The supplier offers to change everything on December 31. The town clerk suggests one district first, with old and new bills compared for two months. Which reason supports the clerk best?", options:[
      {t:"The supplier will lower its price if the town makes it wait", why:"We don’t know that, and it isn’t the main point."},
      {t:"Old systems should be kept for as long as people can remember them", why:"The clerk doesn’t want to keep it. The clerk wants a careful change."},
      {t:"Unknown rules in the old system will show up while few people are affected", ok:true, why:"Comparing old and new bills finds forgotten rules, and a mistake reaches only one district."},
      {t:"New systems can’t start in winter, because the water may freeze", why:"The season of the pipes doesn’t matter for a billing program."}]},
    {id:"t6u6-cp12", lesson:"t6u6-l7", level:3, q:"A company’s product uses a free package with one maintainer, who writes, “I can’t do this next to my job any more.” The product owner must decide what to do. Which plan is best?", options:[
      {t:"Write a review with one star, so that the maintainer works faster", why:"This is pressure on a person who already has too much to do."},
      {t:"Put the work in the backlog: help or pay the maintainer, or change to another package", ok:true, why:"It treats the risk as real work, with a place in the order, and it offers something useful."},
      {t:"Do nothing, because open source packages always find new maintainers", why:"Many don’t. The company should know before something breaks."},
      {t:"Ask a friendly stranger from the internet to take over at once", why:"Trust needs time. The XZ Utils case shows what can happen."}]}
  ],
  lessons:[
  /* ===================== LESSON 1 · From idea to release ===================== */
  {id:"t6u6-l1", title:"From idea to release", minutes:55,
   hook:{q:"On October 1, 2013, the United States opened HealthCare.gov, a website where people could choose health insurance. Millions of people were expected. According to notes from a team meeting the next morning, how many had managed to enroll so far?", options:["6","About 600","About 6,000","About 60,000"], answer:0,
     reveal:"**Six.** Hundreds of millions of dollars had been committed to the project, and many skilled people had worked on it. The problems began long before that morning, in the steps between an idea and a release. In this lesson you follow those steps with a much smaller project, and you see what each one is for."},
   goals:[
     "Name the steps between an idea and a release, and say what each one is for",
     "Tell a request apart from the need behind it",
     "Ask questions that turn a vague request into something people can build",
     "Explain why a mistake costs more when it is found late"
   ],
   learn:[
    {h:"The morning after", body:[
      {lead:"On the morning of October 2, 2013, a team in the United States government met to talk about a website that had opened the day before."},
      "The site was HealthCare.gov. People in many states needed it to buy health insurance under a new law. Visitors came in large numbers, and most of them met error messages and waiting pages. The meeting notes, published later by a committee of Congress, recorded six enrollments so far.",
      "Two official reviews looked for the causes. The Government Accountability Office (GAO) found that work had been ordered before key facts were known, such as how many states the site would serve. The requirements kept changing. The money committed to building the main system grew from $56 million in September 2011 to more than $209 million in February 2014. An important review of the site’s readiness moved from March to September 2013, only weeks before the opening.",
      "The second review, by the health department’s inspector general, counted 18 written warnings between July 2011 and July 2013. So the problem wasn’t that nobody saw it coming.",
      "The story has a better second half. A changed team repaired the site in about two months. By the end of the first enrollment period, 5.4 million people had chosen a plan through it. Lesson 3 returns to how they did that."
    ]},
    {h:"The path from idea to release", body:[
      "Think of adding a room to a house. You don’t start with bricks. You ask what the room is for, draw a plan, check the ground, build, inspect, and only then move in. After that, you still repair the roof.",
      "Software takes a similar path. Its name is the **[[it-software-life-cycle|software life cycle]]**.",
      {table:[["Step","The question it answers"],["1. Understand","What problem do people have?"],["2. Plan","What will we build first, and what will we leave out?"],["3. Design","How will it look and work?"],["4. Build","How do we write the code?"],["5. Test","Does it do what we meant, also on a bad day?"],["6. Release","How do we give it to people safely?"],["7. Look after it","What breaks, what changes, what do we learn?"]]},
      "A **[[it-release|release]]** is the moment when a new version is given to the people who use it.",
      {fig:'<svg viewBox="0 0 340 372"><defs><marker id="t6u6a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-lup" x="70" y="8" width="200" height="34" rx="8" stroke-width="2"/><text x="170" y="30" text-anchor="middle">1 Understand</text><rect class="d-lup" x="70" y="60" width="200" height="34" rx="8" stroke-width="2"/><text x="170" y="82" text-anchor="middle">2 Plan</text><rect class="d-lup" x="70" y="112" width="200" height="34" rx="8" stroke-width="2"/><text x="170" y="134" text-anchor="middle">3 Design</text><rect class="d-gold" x="70" y="164" width="200" height="34" rx="8" stroke-width="2"/><text x="170" y="186" text-anchor="middle">4 Build</text><rect class="d-gold" x="70" y="216" width="200" height="34" rx="8" stroke-width="2"/><text x="170" y="238" text-anchor="middle">5 Test</text><rect class="d-sage" x="70" y="268" width="200" height="34" rx="8" stroke-width="2"/><text x="170" y="290" text-anchor="middle">6 Release</text><rect class="d-sage" x="70" y="320" width="200" height="34" rx="8" stroke-width="2"/><text x="170" y="342" text-anchor="middle">7 Look after it</text><path class="d-ink" d="M170 42 V58" stroke-width="2" marker-end="url(#t6u6a1)"/><path class="d-ink" d="M170 94 V110" stroke-width="2" marker-end="url(#t6u6a1)"/><path class="d-ink" d="M170 146 V162" stroke-width="2" marker-end="url(#t6u6a1)"/><path class="d-ink" d="M170 198 V214" stroke-width="2" marker-end="url(#t6u6a1)"/><path class="d-ink" d="M170 250 V266" stroke-width="2" marker-end="url(#t6u6a1)"/><path class="d-ink" d="M170 302 V318" stroke-width="2" marker-end="url(#t6u6a1)"/><path class="d-ink" fill="none" d="M270 337 H318 V25 H272" stroke-width="2" marker-end="url(#t6u6a1)"/><path class="d-ink" fill="none" d="M70 233 H26 V181 H68" stroke-width="2" marker-end="url(#t6u6a1)"/><text class="s" x="2" y="256">bug found:</text><text class="s" x="2" y="270">fix it</text><text class="s" x="312" y="172" text-anchor="end">learn</text></svg>', alt:"Seven steps from top to bottom: understand, plan, design, build, test, release, look after it. One arrow goes back from test to build, for bugs that are found. A longer arrow goes back from looking after the software to understanding, because each release teaches the team something.", cap:"The path is drawn as a line, but teams go around it again and again."},
      "Look at the two arrows that go back. Testing sends work back to building. And after a release, people use the software in ways nobody expected, so the team understands the problem better and starts again."
    ]},
    {h:"A request arrives", body:[
      "A **feature** is one thing that software lets you do. In this unit, you follow one small feature from beginning to end.",
      "**Practice case (invented): a waiting list for a class-booking system.** A company of seven people makes an online booking system. About 60 clubs, community centers and small schools pay to use it. One day, a developer there gets this email from a customer, who organizes classes at a community center.",
      {ex:"Hi! Can you make the booking system fairer please? Our cooking class is always full but half empty!! People are upset with me. Maybe a big red button for people who don’t come? Thank you, you are the best!! [name]", label:"Practice case (invented): the request"},
      "Read it again. *Always full but half empty.* The customer isn’t confused. This is a description of something real, written in a hurry.",
      "The email holds three different things, and it helps to separate them."
    ]},
    {h:"Request, need, solution", body:[
      {table:[["","What it is","In this email"],["**Request**","What the person asks for","“Make it fairer”"],["**Need**","The problem in the person’s day","We don’t know yet"],["**Solution**","One possible answer","A big red button"]]},
      "A doctor hears “I need stronger pills” and asks, “Where does it hurt?” Good developers do the same. The person who asks is the expert on the problem. That doesn’t make their first idea the best solution, and it doesn’t make it a silly one.",
      "If the developer builds the red button, it becomes a way to punish people who don’t come. Would the class be fuller? Nobody has checked. If the answer is “Please be more specific”, the customer will probably give up. A better answer is to ask for ten minutes on the phone."
    ]},
    {h:"Your turn 1: ask before you build", body:[
      {h:"Your turn 1"},
      "You are the developer. You have ten minutes on the phone with the customer. Write four questions that would help you find the need. Avoid questions that can be answered with only “yes” or “no”.",
      "Our questions, and the customer’s answers, are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["A useful question","What the customer said"],["What happened the last time the class was “full but half empty”?","“Fourteen people booked. Five canceled that week, so nine were left. And I had twelve names on paper who wanted a place!”"],["What did you do with the twelve names?","“I phoned them at lunch. Most were at work. I filled one place.”"],["Who is upset, and what do they say?","“The people on my paper list. They hear later that there were empty chairs.”"],["How often does it happen?","“Almost every full class. Three or four a week in all.”"]]},
      "Now the need is clear, and it is different from the request. People **do** cancel, as they should. The empty places stay empty because nobody can reach the waiting people in time. A red button would have punished people for doing the right thing.",
      {key:"A good first question is “What happened the last time?” It brings back a real day, with numbers and names. “What do you want?” brings back a wish."},
      "The developer writes one sentence and reads it back, and the customer says “Yes! That!”: *When someone cancels a full class, a person who is waiting should get the place, without anybody having to phone.* That is a waiting list."
    ]},
    {h:"Why late mistakes cost more", body:[
      "Suppose the team had misunderstood the customer. What would it cost to put that right?",
      {table:[["Mistake found while…","What has to change"],["Talking to the customer","One sentence"],["Drawing the screens","A few drawings"],["Building","Drawings, and days of code"],["Testing","Code, tests and the release date"],["After the release","All of that, plus 60 customers’ trust and data"]]},
      "Each step stands on the one before it. This is why the first steps, which look like “only talking”, are real work. It is also why HealthCare.gov’s late changes were so expensive: whole layers had to be built again.",
      "Be careful with one popular claim. You may read that a late mistake costs “exactly 100 times more”. The real figure depends on the project. For small teams that can release a fix in an hour, the difference may be small. The direction is what matters."
    ]},
    {h:"Your turn 2: where did it go wrong?", body:[
      {h:"Your turn 2"},
      "Here are three invented stories. In each, name the step where the trouble **started**, not where people noticed it.",
      {ol:["A bus app shows correct times. But its text is pale gray on white, and drivers can’t read it in sunlight.","A library adds a video chat for readers. Nobody uses it. Readers had asked for longer opening hours.","A shop’s new website works well on Monday. In December, a payment company changes its system, and nobody at the shop notices for a week."]},
      "Our answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ol:["**Design.** The code does what it was told. Nobody asked where drivers would read the screen. A short test outdoors would have shown it.","**Understand.** The library built a good answer to a question that nobody had asked.","**Look after it.** Software that worked yesterday can stop today because something around it changed. Somebody has to watch."]},
      "Notice that none of these is a mistake in the code. When people say “the software is bad”, the cause is often in another step."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**App stores:** “What’s new” notes on an update describe one trip around the path.","**At work:** when your organization buys or builds a tool, somebody will ask what you need. Bring a real day: what happened, how often, and what it cost.","**Feedback forms:** “It’s bad” can’t be used. “I tried to change my booking on my phone, and the button was hidden” can."]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["People think…","In fact…"],["Making software is mostly typing code","Understanding, testing and looking after it take a large part of the time"],["The customer should describe the solution","The customer knows the problem best. The solution is worked out together"],["After the release, the work is finished","Most software is changed for years after its first release"],["More money and more people prevent failure","HealthCare.gov had both. Clear decisions and early testing were missing"]]}
    ]},
    {h:"Key terms", body:[{terms:["it-software-life-cycle","it-release","it-requirement"]}]}
   ],
   try:[
    {id:"t6u6-l1-x1", after:1, type:"order", q:"Put the steps of the software life cycle in order.", items:[
      {t:"Find out what problem people have", why:"Everything else stands on this. If it is wrong, good code solves the wrong problem."},
      {t:"Choose what to build first and what to leave out", why:"There are always more ideas than time, so someone must choose."},
      {t:"Draw how the screens will look and work", why:"A drawing is cheap to change. Code is not."},
      {t:"Write the code", why:"Now the team knows what it is building, and why."},
      {t:"Check it, also with strange and unlucky cases", why:"Problems should meet the team before they meet the public."},
      {t:"Give the new version to the people who use it", why:"This is the release."},
      {t:"Watch it, repair it and learn from it", why:"Real use teaches the team what to do next, and the path starts again."}]},
    {id:"t6u6-l1-x2", after:3, type:"sort", q:"A gym owner writes to a software company. Is each sentence a need or a solution?", buckets:["Need (a problem in someone’s day)","Solution (one possible answer)"], items:[
      {t:"New members can’t find the right room, so they come late to their first class", b:0, why:"It says who has the problem, when, and what happens."},
      {t:"Please add a map with moving arrows", b:1, why:"A map may help. So may a better sign on the wall."},
      {t:"I spend every Sunday evening copying names from one list to another", b:0, why:"This is a real cost in someone’s week."},
      {t:"We should have a button that exports everything to a spreadsheet", b:1, why:"It is one way to stop the copying. There may be better ones."},
      {t:"Parents phone us because they don’t know if a class was canceled", b:0, why:"The problem is clear, and several solutions are possible."},
      {t:"The app needs a chat window", b:1, why:"What would people use it for? We don’t know the need yet."}]},
    {id:"t6u6-l1-x3", after:3, type:"mcq", q:"In the practice case, why was it right not to build the red button at once?", options:[
      {t:"A button is too difficult for a company of seven people", why:"A button is easy to make. The question is whether it would help."},
      {t:"The customer isn’t technical, so the idea can’t be used", why:"The customer is the expert on what happens in the classes. The description was exact: full but half empty."},
      {t:"The developer didn’t know yet which problem it should solve", ok:true, why:"The email had a request and a solution, but no clear need. Ten minutes on the phone showed that the problem was somewhere else."},
      {t:"New features must always wait for the next year’s plan", why:"Small teams often start new work within weeks. The delay here was one phone call."}]},
    {id:"t6u6-l1-x4", after:5, type:"mcq", q:"Which question would teach the developer the most?", options:[
      {t:"“Do you want a waiting list?”", why:"The customer would say yes, and the developer would learn nothing new. The question already contains the answer."},
      {t:"“Can you tell me about the last class that was half empty?”", ok:true, why:"A real event gives facts: how many canceled, who was waiting, and what the customer tried."},
      {t:"“How important is this, from 1 to 10?”", why:"The answer would probably be 10. The number doesn’t describe the problem."},
      {t:"“Which color should the button be?”", why:"This question is about a solution that nobody has chosen."}]},
    {id:"t6u6-l1-x5", after:5, type:"number", q:"Fourteen people booked a class. Five canceled. The organizer filled one of the free places by phone. How many of the 14 chairs were empty?", answer:4, tol:0, unit:"chairs", why:"14 − 5 = 9 people. 9 + 1 = 10 people. 14 − 10 = **4 empty chairs**, while 11 people on the list were still waiting.", wrongs:[{v:5, tol:0, why:"Five canceled, but one place was filled again."},{v:9, tol:0, why:"Nine is the number of people who kept their booking. The question asks about empty chairs."},{v:10, tol:0, why:"Ten people came. Take that from the 14 chairs."}], hint2:"First find how many people came in the end."},
    {id:"t6u6-l1-x6", after:6, type:"mcq", q:"A team notices in the last week that its hospital app must also work offline. Why is this so expensive now?", options:[
      {t:"Programmers charge more money in the last week of a project", why:"The price of an hour may be the same. More hours are needed."},
      {t:"Working offline changes earlier decisions, so finished work must be done again", ok:true, why:"The design, the way data is stored and the tests all depended on a connection. The change goes through every layer."},
      {t:"Offline apps are against the rules in most hospitals", why:"Nothing in the story says this. The need was real, but it was found late."},
      {t:"Testing can’t begin until every feature is finished", why:"Teams can test parts early. The cost comes from the work that must be repeated."}]},
    {id:"t6u6-l1-x7", after:9, type:"explain", q:"A friend says, “HealthCare.gov failed because the programmers were bad.” Use what you read to give a fairer answer.", size:"3–5 sentences", model:"The official reviews describe problems that started before the code. Work was ordered before important facts were known, and the requirements kept changing. A readiness review moved from March to September, so there was little time to fix what it found. There were also 18 written warnings in two years. After the opening, a changed team repaired the site in about two months, so skill wasn’t the main thing that was missing.", points:["Names a cause before the coding step, such as changing requirements","Mentions late checking or warnings","Uses at least one fact from an official review","Avoids blaming one group"]}
   ],
   apply:{intro:"Practice the most useful skill in this lesson: finding the need behind a request. You don’t need any software.",
    tasks:[
     {t:"Turn one complaint into a need", how:[
       "Think of an app, form or machine that annoys you or someone you know. Leave out names and private details.",
       "Write the first complaint, as people really say it: “This ticket machine is terrible.”",
       "Answer four questions: What happened the last time? Who had the problem? How often does it happen? What did it cost (time, money, mood)?",
       "Write the need in one sentence, without naming a solution.",
       "Now write two different solutions. If you can think of only one, your sentence may still contain a solution."],
      write:"Complaint: … Last time: … Who and how often: … Cost: … Need (one sentence): … Solution A: … Solution B: …"}],
    proof:"One need in one sentence, with two different solutions that could answer it."},
   read:[{book:"ofis", where:"Chapter 4, Section 4.1 “Systems Analysis and Design for Application Development”", note:"How organizations study a problem before they build."},{book:"ics", where:"Chapter 9, Section 9.1 “Software Engineering Fundamentals”", note:"A more technical introduction."}],
   sources:[
    {t:"US Government Accountability Office (July 2014), Healthcare.gov: Ineffective Planning and Oversight Practices Underscore the Need for Improved Contract Management, GAO-14-694", url:"https://www.gao.gov/products/gao-14-694"},
    {t:"US Department of Health and Human Services, Office of Inspector General (February 2016), HealthCare.gov: Case Study of CMS Management of the Federal Marketplace, OEI-06-14-00350", url:"https://www.oversight.gov/sites/default/files/documents/reports/2017-09/oei-06-14-00350.pdf"},
    {t:"US House Committee on Oversight, meeting notes of October 2, 2013", url:"https://oversight.house.gov/release/102-healthcare-gov-meeting-notes-6-enrollments-occurred-far/"},
    {t:"NBC News (October 31, 2013), on the first-day enrollments", url:"https://www.nbcnews.com/news/other/only-6-able-sign-healthcare-govs-first-day-documents-show-f8C11509571"}
   ]
  }
  ,
  /* ===================== LESSON 2 · Who does what on a software team ===================== */
  {id:"t6u6-l2", title:"Who does what on a software team", minutes:55,
   hook:{q:"A small software team is planning a waiting list for full classes. Five people look at the same idea. One asks, “What happens if two people cancel in the same second?” Whose question is this most likely to be?", options:["The designer’s","The tester’s","The person who answers support calls","The customer’s"], answer:1,
     reveal:"**The tester’s.** Good testers imagine strange days for a living. The designer asks what people see on a small phone. The support person asks what callers will say. Each role is a different pair of eyes on the same idea, and this lesson shows you what each pair looks for."},
   goals:[
     "Describe the main roles on a software team and what each one worries about",
     "Say who decides what gets built, and who decides how",
     "Send a question to the right person, even when one person has several roles",
     "Be a customer that a software team can work well with"
   ],
   learn:[
    {h:"Five people and one idea", body:[
      {lead:"In 2013, the US health insurance website HealthCare.gov opened, and most visitors met error messages. Official reviewers later named ten lessons from it. Clear leadership comes first."},
      "So people need to know who decides what. They also need colleagues who see different things. Here is what that looks like in a small team.",
      "**Practice case (invented): a waiting list for a class-booking system.** A company of seven people makes an online booking system. One need stands at the top of a shared page: *When someone cancels a full class, a person who is waiting should get the place, without anybody having to phone.* Each role reads the sentence and thinks of something else.",
      {list:["**The product owner:** “Six other customers have asked for something like this. If we do it, the new calendar view waits a month. Is that right?”","**The designer:** “What does a waiting person see? ‘You are number 3’ is friendly. Does it also promise too much?”","**A developer:** “Can we use the part that already sends reminder emails, so that we don’t build a second one?”","**The tester:** “What if two people cancel in the same second? What if someone gets an offer and never answers?”","**Operations and support:** “How many emails will this send on a busy evening? And what do I tell people who phone and say they never got one?”"]},
      "Each question, asked now, saves a bad evening later. These different views are why software is made by teams."
    ]},
    {h:"The roles", body:[
      "Think of a restaurant. Someone decides what is on the menu, someone cooks, someone tastes, and someone makes sure the gas and water work. A guest sees only the plate.",
      {table:[["Role","Main job","Their favorite question"],["**[[it-product-owner|Product owner]]** or product manager","Decides what is built next, and why","“What helps users most?”"],["**Designer**","Shapes how it looks and works for people","“Will they understand this screen?”"],["**Developer** (programmer, engineer)","Writes and changes the code","“How do we build it so that we can change it later?”"],["**Tester** (quality assurance, QA)","Looks for ways it can go wrong","“What if…?”"],["**Operations**","Keeps the servers running and puts out releases","“What happens at 3 a.m.?”"],["**Support**","Helps users, and brings their problems back to the team","“What are people really calling about?”"],["**Project manager**","Keeps plans, dates and people together","“Who is waiting for whom?”"]]},
      "Large companies add more: security specialists, data analysts, writers who make the help pages, and people who check that blind users and others can use the product.",
      "In our practice case, seven people do all of this. One is the product owner and also keeps the plans and dates. A designer comes two days a week. Three people write code, and one tests. The seventh runs the servers **and** answers support. So a role is a job to be done, not always a person."
    ]},
    {h:"Who decides what, and who decides how", body:[
      "Two kinds of decisions cause most of the arguments on a software team. It helps to keep them apart.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="t6u6a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-panel" x="70" y="8" width="200" height="44" rx="8" stroke-width="2"/><text x="170" y="27" text-anchor="middle">Users and customers</text><text class="s" x="170" y="44" text-anchor="middle">know the problem</text><rect class="d-lup" x="4" y="104" width="144" height="82" rx="8" stroke-width="2"/><text x="76" y="126" text-anchor="middle">WHAT and WHY</text><text class="s" x="76" y="146" text-anchor="middle">product owner</text><text class="s" x="76" y="162" text-anchor="middle">decides, after</text><text class="s" x="76" y="178" text-anchor="middle">listening</text><rect class="d-gold" x="192" y="104" width="144" height="82" rx="8" stroke-width="2"/><text x="264" y="126" text-anchor="middle">HOW</text><text class="s" x="264" y="146" text-anchor="middle">developers and</text><text class="s" x="264" y="162" text-anchor="middle">designer decide</text><text class="s" x="264" y="178" text-anchor="middle">together</text><rect class="d-rose" x="70" y="238" width="200" height="82" rx="8" stroke-width="2"/><text x="170" y="260" text-anchor="middle">IS IT READY?</text><text class="s" x="170" y="280" text-anchor="middle">tester and operations</text><text class="s" x="170" y="296" text-anchor="middle">show the risks before</text><text class="s" x="170" y="312" text-anchor="middle">anyone says yes</text><path class="d-ink" d="M130 54 L98 102" stroke-width="2" marker-start="url(#t6u6a2)" marker-end="url(#t6u6a2)"/><path class="d-ink" d="M150 145 H190" stroke-width="2" marker-start="url(#t6u6a2)" marker-end="url(#t6u6a2)"/><path class="d-ink" d="M95 188 L128 236" stroke-width="2" marker-end="url(#t6u6a2)"/><path class="d-ink" d="M245 188 L212 236" stroke-width="2" marker-end="url(#t6u6a2)"/></svg>', alt:"Users and customers know the problem and talk with the product owner, who decides what to build and why. The product owner and the developers and designer talk in both directions; the developers and designer decide how. Both lead to a third box: is it ready? The tester and operations show the risks before anyone says yes.", cap:"Different people decide different things, and they talk before they decide."},
      {list:["**What and why:** Shall we build a waiting list or a calendar view first? The product owner decides, after listening to everyone.","**How:** Shall we use the old reminder emails or write a new part? The developers decide.","**How long:** The people who do the work estimate it. If the product owner needs it sooner, a fair question is what to leave out. Nobody can make the work smaller by naming a date."]},
      "The last point sounds obvious. Much of the bad blood in software comes from forgetting it."
    ]},
    {h:"Your turn 1: who should answer?", body:[
      {h:"Your turn 1"},
      "Imagine that you work at a community center that uses this booking system. You have five questions for the company. Who should answer each one: the product owner, the designer, a developer, the tester, or the person for operations and support?",
      {ol:["“Will there be a phone app next year?”","“The booking system was very slow last night. Did something happen?”","“Some of our older members can’t read the small gray text. Could it be darker?”","“Did anyone try the booking page with 200 people at the same time?”","“Can the system read our members’ list from a file every night?”"]},
      "Our answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Question","Who, and why"],["1. A phone app next year?","**The product owner.** It is about what gets built"],["2. Slow last night?","**Operations and support.** This person watches the servers"],["3. Text too small and pale?","**The designer.** It is about how people read the screen"],["4. Tried with 200 people?","**The tester.** Testing under pressure is part of the job"],["5. Read a file every night?","**A developer** can say how it could work. **The product owner** decides whether it will be built"]]},
      "Question 5 is the interesting one. “Can it?” and “Will you?” are different questions. A developer who says “Yes, that’s possible” has not promised to build it. Many misunderstandings with software companies start exactly there.",
      "In practice, you would send all five to the support address. It is support’s job to know who answers what. If a company gives you one front door, use it."
    ]},
    {h:"The customer has a role too", body:[
      "What if you are the customer? You can make the team’s work much easier, or much harder. Compare these habits.",
      {table:[["Less helpful","More helpful"],["Five people send five different wishes","One person collects them and puts them in order"],["“It’s urgent!” about everything","“This one stops us working. That one can wait until summer.”"],["Silence until the release, then complaints","Someone looks at an early version and answers within a few days"],["“You are the experts, do what you like”","“Here is what a busy Thursday looks like for us”"]]},
      "So choose one contact person, and give that person time. Put two dates in the calendar for looking at early versions, before the work begins. Ask a second colleague to try them too. An hour spent on an early version is cheap. The same comments after the release are expensive."
    ]},
    {h:"Your turn 2: one person, two hats", body:[
      {h:"Your turn 2"},
      "In a very small company, one person writes the code and also tests it. Describe one thing that is good about this, and one risk. Then suggest a cheap way to make the risk smaller, without hiring anyone.",
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"It’s fast, because nobody has to explain the code to anybody. The risk is that people test what they were thinking about when they wrote it. If they forgot a case while writing, they will probably forget it while testing too. A cheap answer: ask a colleague who has never seen the feature to use it for fifteen minutes, and watch without helping.", label:"Model answer"},
      "You may know this from your own writing. You read your own email three times, send it, and then see the mistake. Your eyes read what you meant. A second person reads what is there. Programmers do the same for code; it is called [[code-review|code review]]."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**Job advertisements:** “QA engineer”, “product manager” and “DevOps engineer” are names from the table. (DevOps means that development and operations work as one team.) Unit 7 looks at jobs in IT more closely.","**Credits and “About” pages:** small apps are sometimes made by one person with all seven hats.","**At work:** if your organization asks you to “test the new system”, you have the tester’s role for a day. Try the strange cases, not only the normal ones."]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["People think…","In fact…"],["Everyone on a software team writes code","Several roles need little or no code"],["Testers find bugs because developers are careless","Careful people make mistakes too. A second pair of eyes sees different things"],["The product owner is the developers’ boss","The product owner decides what comes first. How to build it is the developers’ decision"],["The designer makes it pretty at the end","Design is about how it works for people, so it starts early"]]}
    ]},
    {h:"Key terms", body:[{terms:["it-product-owner","it-quality-assurance","code-review"]}]}
   ],
   try:[
    {id:"t6u6-l2-x1", after:1, type:"match", q:"Match each role with the question that person is most likely to ask about a new “delete my account” button.", pairs:[
      ["Product owner","How many people have asked for this?","This is about whether to build it, and when."],
      ["Designer","Could someone press it by mistake?","This is about what people see and do."],
      ["Tester","What happens if they press it twice?","This is a strange but possible case."],
      ["Operations","Can we bring the data back if they regret it?","This is about running the system safely."],
      ["Support","What do I say to people who can’t find it?","This is about the calls that will come."]]},
    {id:"t6u6-l2-x2", after:2, type:"sort", q:"Is each decision about “what and why” or about “how”?", buckets:["What and why (product owner)","How (developers and designer)"], items:[
      {t:"Build the waiting list before the calendar view", b:0, why:"This is about what comes first."},
      {t:"Use the part that already sends reminder emails", b:1, why:"This is a choice about the way it is built."},
      {t:"Leave text messages out of the first version", b:0, why:"It decides how much users get now. The developers can explain the cost."},
      {t:"Store the waiting list in the same database as the bookings", b:1, why:"Users won’t see this. It is a technical choice."},
      {t:"Aim the feature at small clubs, not at large sports arenas", b:0, why:"It decides who the product is for."},
      {t:"Split a long piece of code into three smaller parts", b:1, why:"This makes later changes easier, and developers decide it."}]},
    {id:"t6u6-l2-x3", after:4, type:"mcq", q:"You ask a developer, “Can the booking system send text messages?” The developer says, “Yes, that’s possible.” You tell a colleague, “They’re adding text messages!” What went wrong?", options:[
      {t:"The developer gave a false answer to a simple question", why:"The answer was true. It answered “Can it be done?”"},
      {t:"You should never have spoken to a developer", why:"Talking to developers is fine. You only needed one more question."},
      {t:"Your colleague didn’t ask for text messages", why:"They may be useful or not. The misunderstanding happened before your colleague heard about them."},
      {t:"“It’s possible” was heard as “we will build it”", ok:true, why:"Whether to build it is the product owner’s decision. A good next question is “Is it planned?”"}]},
    {id:"t6u6-l2-x4", after:2, type:"mcq", q:"The developers say the waiting list needs four weeks. A big customer wants it in two. What can the product owner sensibly do?", options:[
      {t:"Ask which smaller part could be ready in two weeks", ok:true, why:"The product owner decides what is built. Making it smaller is a real way to make it sooner."},
      {t:"Tell the team that the estimate is now two weeks", why:"The work stays the same size. Only the number on paper changes."},
      {t:"Ask the tester to skip the tests this time", why:"The date is met, and the customer becomes the tester."},
      {t:"Promise two weeks, and explain the delay to them later", why:"The customer will plan with the wrong date. That costs trust."}]},
    {id:"t6u6-l2-x5", after:5, type:"spot", q:"A community center sends this message to the company that makes its booking system. Tap the parts that make it hard for the team to help.", ask:"makes it hard to help", parts:[
      {t:"I’m the contact person for the waiting list.", flag:false, why:"This is useful. The team knows whom to ask."},
      " ",{t:"Everything on the attached list is equally urgent.", flag:true, why:"If everything is urgent, the team has to guess what matters."},
      " ",{t:"On Thursdays we have six classes that start at 6 p.m.", flag:false, why:"A real picture of a busy day helps designers and testers."},
      " ",{t:"The new screen is strange.", flag:true, why:"Strange in what way? What did the person try to do, and what happened?"},
      " ",{t:"I can look at an early version on Tuesday morning.", flag:false, why:"Early feedback is cheap to act on."},
      " ",{t:"Some of my colleagues will write to you with other wishes.", flag:true, why:"The team may get wishes that contradict each other. One person should collect them."}]},
    {id:"t6u6-l2-x6", after:7, type:"mcq", q:"Why is it risky if the only person who tests a feature is the person who wrote it?", options:[
      {t:"Developers aren’t allowed to see the results of tests", why:"They are. Developers run many tests themselves."},
      {t:"They tend to miss the same cases twice", ok:true, why:"A case they didn’t think of while writing is easy to forget while testing."},
      {t:"They will hide the mistakes that they find", why:"Most people want their work to be good. The problem is blindness, not dishonesty."},
      {t:"Testing takes longer than writing the code", why:"Sometimes it does. That is a cost, not the reason for a second person."}]},
    {id:"t6u6-l2-x7", after:5, type:"explain", q:"Your manager says, “We’re paying for this software, so why should we spend time talking to the people who make it?” What would you answer?", size:"3–4 sentences", model:"They know software, and we know our work. Nobody outside can guess what a busy Thursday looks like here. If one person answers their questions and looks at an early version, mistakes are found while they are cheap to fix. An hour now can save us months with a tool that doesn’t fit.", points:["Says that the customer knows the problem best","Mentions early feedback or cheaper mistakes","Suggests one contact person or a small amount of time"]}
   ],
   apply:{intro:"Look at a team with the eyes of this lesson. It doesn’t have to be a software team.",
    tasks:[
     {t:"Map the hats", how:[
       "Choose a group you know: a workplace, a club, a school play, a family event. Use roles, not real names.",
       "Write who decides **what and why**, who decides **how**, who **checks**, who **keeps it running**, and who **listens to the users** (guests, customers, players).",
       "Mark any job that nobody has, and any person who checks their own work.",
       "Suggest one small change."],
      write:"The group: … What and why: … How: … Checks: … Keeps it running: … Listens to users: … Nobody does: … One small change: …"}],
    proof:"A short map with five jobs, at least one gap or double role, and one realistic change."},
   read:[{book:"ics", where:"Chapter 9, Section 9.2 “Software Engineering Process”", note:"How the steps and the people fit together."},{book:"bcs", where:"Chapter 19, “Business and Professional Meetings”", note:"Useful if you are the contact person."}],
   sources:[
    {t:"Schwaber, K. and Sutherland, J. (2020), The Scrum Guide: who decides the order of the work, and who decides how to do it", url:"https://scrumguides.org/scrum-guide.html"},
    {t:"UK Government, GOV.UK Service Manual: user needs, and learning them from users", url:"https://www.gov.uk/service-manual/user-centred-design/user-needs"},
    {t:"US Department of Health and Human Services, Office of Inspector General (2016), HealthCare.gov case study: why missing leadership and poor communication matter, OEI-06-14-00350", url:"https://www.oversight.gov/sites/default/files/documents/reports/2017-09/oei-06-14-00350.pdf"}
   ]
  }
  ,
  /* ===================== LESSON 3 · Agile, sprints and backlogs in plain words ===================== */
  {id:"t6u6-l3", title:"Agile, sprints and backlogs in plain words", minutes:55,
   hook:{q:"A team has eight weeks to build a feature. Team A shows it to users once, at the end. Team B shows a small working part every two weeks. Both teams misunderstood one thing in week 1. When does Team B probably find out?", options:["In week 1","In week 2","In week 8","After the release"], answer:1,
     reveal:"**In week 2.** Team B isn’t smarter, and it made the same mistake. It has only arranged its work so that mistakes show themselves early. That is the most useful idea behind the word *agile*, and it needs no special vocabulary at all."},
   goals:[
     "Explain agile work and plan-driven work, and say when each one fits",
     "Read a team’s board: backlog, sprint, in progress, done",
     "Put a backlog in order by asking what helps users most",
     "Tell real agile habits from empty agile words"
   ],
   learn:[
    {h:"Seventeen people at a ski resort", body:[
      {lead:"In February 2001, seventeen software people met for three days at a ski resort in Utah, in the United States."},
      "They came from different schools of thought, and some of them were rivals. They shared one frustration. Many projects of the time began with thick documents. The documents described every detail of a system that nobody had tried yet. Months or years later, the software was finished, and the users said, “That’s not what we need.” Or they said, “That’s what we needed two years ago.”",
      "The group didn’t agree on one method. They did agree on a short statement and put it online. It is still there, in dozens of languages. Its title is the Manifesto for Agile Software Development.",
      "In our words, it says that four things deserve more weight than people usually give them: people talking to each other, software that works, cooperation with the customer, and answering to change. It doesn’t say that tools, documents, contracts and plans are useless. The authors wrote clearly that these have value too. Many people forget that part."
    ]},
    {h:"Two ways to travel", body:[
      "Imagine two trips. For the first, you book every hotel and train in advance. For the second, you book only the first two nights, and each evening you decide on the next step.",
      "The first is **plan-driven** work. In software, people often call it *waterfall*, because each step flows down into the next and nothing flows back up. The second is **[[it-agile|agile]]** work: build a small part, show it, learn, and decide again.",
      {table:[["","Plan-driven","Agile"],["The plan","Complete at the beginning","A direction now, details later"],["Users see it","Near the end","Every few weeks"],["A change is…","Expensive, needs approval","Expected"],["Good when…","The goal is clear, changes are dangerous or a contract fixes everything","Nobody is sure yet what will help"],["Weak when…","The first idea was wrong","Many teams must finish on one date, or nobody has time to give feedback"]]},
      "Neither trip is the “modern” one and neither is the “stupid” one. For the software in a heart device, you want careful plans, records and approvals. For a waiting list for evening classes, you want to see it on a customer’s phone as early as possible. Many real teams mix the two."
    ]},
    {h:"The words: backlog, sprint, review", body:[
      "The most common agile method is called **Scrum**. Its official guide is shorter than many user manuals. Here are the words you will hear most.",
      {table:[["Word","In plain words"],["**[[it-backlog|Backlog]]**","One list of everything the team might do, with the most important things at the top"],["**[[it-sprint|Sprint]]**","A fixed period, one month or less, in which the team finishes a few things from the top of the list"],["**Daily Scrum** (or *stand-up*)","At most 15 minutes a day: what did we learn, what is in the way?"],["**Review**","Show what works to the people who need it, and listen"],["**Retrospective**","The team asks itself: how can we work better next time?"]]},
      {fig:'<svg viewBox="0 0 340 392"><defs><marker id="t6u6a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><text x="82" y="18" text-anchor="middle">Backlog</text><text class="s" x="82" y="34" text-anchor="middle">most important on top</text><rect class="d-gold" x="10" y="44" width="144" height="34" rx="6" stroke-width="2"/><text class="s" x="82" y="66" text-anchor="middle">Join a waiting list</text><rect class="d-gold" x="10" y="84" width="144" height="34" rx="6" stroke-width="2"/><text class="s" x="82" y="106" text-anchor="middle">Offer a free place</text><rect class="d-panel" x="10" y="124" width="144" height="34" rx="6" stroke-width="2"/><text class="s" x="82" y="146" text-anchor="middle">List for organizers</text><rect class="d-panel" x="10" y="164" width="144" height="34" rx="6" stroke-width="2"/><text class="s" x="82" y="186" text-anchor="middle">New calendar view</text><rect class="d-panel" x="10" y="204" width="144" height="34" rx="6" stroke-width="2"/><text class="s" x="82" y="226" text-anchor="middle">Text messages</text><rect class="d-lup" x="194" y="44" width="136" height="74" rx="8" stroke-width="2"/><text x="262" y="68" text-anchor="middle">Sprint</text><text class="s" x="262" y="88" text-anchor="middle">two weeks,</text><text class="s" x="262" y="104" text-anchor="middle">a few things</text><rect class="d-sage" x="194" y="166" width="136" height="58" rx="8" stroke-width="2"/><text x="262" y="190" text-anchor="middle">Something</text><text x="262" y="208" text-anchor="middle">that works</text><rect class="d-rose" x="194" y="272" width="136" height="74" rx="8" stroke-width="2"/><text x="262" y="296" text-anchor="middle">Review</text><text class="s" x="262" y="316" text-anchor="middle">a customer tries it</text><text class="s" x="262" y="332" text-anchor="middle">and talks</text><path class="d-ink" d="M156 80 H192" stroke-width="2" marker-end="url(#t6u6a3)"/><path class="d-ink" d="M262 120 V164" stroke-width="2" marker-end="url(#t6u6a3)"/><path class="d-ink" d="M262 226 V270" stroke-width="2" marker-end="url(#t6u6a3)"/><path class="d-ink" fill="none" d="M194 309 H82 V242" stroke-width="2" marker-end="url(#t6u6a3)"/><text class="s" x="82" y="330" text-anchor="middle">change the list:</text><text class="s" x="82" y="346" text-anchor="middle">order, add, remove</text><text class="s" x="170" y="380" text-anchor="middle">Then the next sprint begins.</text></svg>', alt:"A loop. On the left, a backlog with five cards; the two at the top go into a two-week sprint. The sprint produces something that works. A customer tries it in the review. What the team learns goes back to the backlog, where cards change order or are added or removed. Then the next sprint begins.", cap:"The loop matters more than the names."},
      "The rule that makes a sprint work is a simple one: *finish*. Two finished things are worth more than six that are half finished, because you can show finished things to somebody."
    ]},
    {h:"Practice case: two sprints for a waiting list", body:[
      "**Practice case (invented): a waiting list for a class-booking system.** When someone cancels a full class, a waiting person should get the place. The team doesn’t try to build everything. The goal of the first two-week sprint is small: people can join a waiting list, and an offer goes out when a place is free.",
      "At the review, the team shows it to a customer who organizes classes. It isn’t pretty, and it works. The customer plays a waiting person on a phone, and finds a problem.",
      {ex:"Customer: “It says I have 24 hours to answer. But people cancel on the same day! The class is at six. If the first person is asleep, the place is lost again.”\nProduct owner: “How long would be fair?”\nCustomer: “Two hours? Then the next person.”\nDeveloper: “That’s a small change today.”", label:"Practice case (invented): the first review"},
      "No document would have shown this. The team had chosen 24 hours because it sounded polite. The customer saw the mistake in half a minute, with the screen in one hand and a real evening class in mind.",
      "In the second sprint, they change the offer to two hours and add a list for organizers. Text messages go down the backlog: the customer says that email is enough for now."
    ]},
    {h:"Your turn 1: put the backlog in order", body:[
      {h:"Your turn 1"},
      "You are the product owner of the booking system, with five wishes for the next sprint. The team can finish about two of them. Choose the top two and give one reason for each. There is more than one good answer.",
      {ol:["Dark mode, a black background for the screens. Three users have asked for it.","The booking page can’t be used with a screen reader, the software that reads a screen aloud. Two centers have blind members who must phone to book.","Animated confetti after a booking. Everyone in the team loves it.","The yearly summary counts some members twice. Eleven customers correct it by hand before they send it to their city.","A new logo on the sign-in page."]},
      "Our choice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "We would choose **4** and **2**.",
      {list:["**4, the summary,** gives wrong numbers. Eleven customers have noticed. How many have not? Wrong information that looks right is worse than a missing feature.","**2, the screen reader,** affects fewer people, but it stops them completely. In many countries, the law also protects their right to equal access.","**1, dark mode,** is a comfort. It can wait.","**3 and 5** please the team more than the users."]},
      "Did you put 2 above 4? That is a good answer too, if your reason is about what happens to people. The order of a backlog is a judgment. “Who asked most loudly?” isn’t a good reason, and neither is “Which one is fun?”"
    ]},
    {h:"The big rescue used small steps", body:[
      "Remember HealthCare.gov from Lesson 1. The inspector general’s review describes how the repair worked, in October and November 2013.",
      "People from different companies and offices worked as one team. The review calls it a “badgeless” culture: it didn’t matter whose name was on your badge. They wrote one list of problems and put it in strict order. They repaired the most harmful problem first and left other wishes for later. Bad news was now welcome, because it showed what to do next.",
      "Within two months, the site could serve large numbers of people. The team hadn’t suddenly bought an “agile” product. They had one list, a clear order, quick feedback, and people who told each other the truth."
    ]},
    {h:"Your turn 2: real habit or empty word?", body:[
      {h:"Your turn 2"},
      "Three teams say, “We’re agile.” What would you ask each of them?",
      {ol:["Team A has a stand-up meeting every day. It lasts 50 minutes, and the manager asks each person why they are late.","Team B works in two-week sprints. No user has seen the product for seven months.","Team C never makes plans. “We’re agile, so we don’t need them.”"]},
      "Our answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ol:["**“Who is this meeting for?”** A short daily talk helps the team solve problems. This one is a daily exam, and people learn to hide bad news.","**“When will a user try it?”** Sprints without feedback are a long plan cut into slices.","**“What will you do in the next two weeks, and why?”** Agile teams plan often, in small pieces. Having no plan is something else."]},
      {key:"One test works for every team: when did a real user last try your work, and what did you change because of it?"}
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**Boards with cards:** many workplaces use a board with the columns *To do, Doing, Done*, on a wall or in an app. It is useful for a wedding or a move to a new apartment, too.","**Apps that change every two weeks:** short release cycles are one reason.","**Job interviews and meetings:** if somebody says “Let’s put it in the backlog”, ask politely where on the list. It can mean “next week”. It can also mean “never”."]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["People think…","In fact…"],["Agile means working faster","It means finding out sooner. The total work may be the same"],["Agile means no documents and no plans","Teams write what is useful and plan in small steps"],["A sprint is a race","It is a fixed time box. A team should be able to keep the same pace for years"],["Everything in the backlog will be built","It is a list of possibilities. Many cards are deleted, and that is healthy"]]}
    ]},
    {h:"Key terms", body:[{terms:["it-agile","it-backlog","it-sprint"]}]}
   ],
   try:[
    {id:"t6u6-l3-x1", after:0, type:"mcq", q:"Which sentence is fair to the people who met in 2001?", options:[
      {t:"They wanted software teams to stop writing documents", why:"They said that documents have value, and that working software deserves more weight."},
      {t:"They invented one method that every team must follow", why:"They came from different methods and didn’t agree on a single one."},
      {t:"They wanted more weight on people, working software and change", ok:true, why:"This is the heart of the statement, together with cooperation with the customer."},
      {t:"They showed that plans are always wrong in the end", why:"They valued plans. They valued the ability to change them more."}]},
    {id:"t6u6-l3-x2", after:1, type:"sort", q:"Which way of working fits each project better?", buckets:["More plan-driven","More agile"], items:[
      {t:"Software that controls the brakes of a train", b:0, why:"A failure can kill people, so every requirement is written, checked and approved."},
      {t:"A new app that helps neighbors share tools. Nobody knows yet if they want to", b:1, why:"The biggest risk is building the wrong thing. Early versions show it."},
      {t:"Moving all of a hospital’s records on one fixed night", b:0, why:"Many teams must be ready at the same moment, so the plan needs great detail."},
      {t:"A page that explains local bus changes and gets new questions each week", b:1, why:"Small, frequent changes after feedback fit well."},
      {t:"A trial version of a language game for children", b:1, why:"You learn what is fun by watching children play it."},
      {t:"A tax program that must follow a published law on January 1", b:0, why:"The rules and the date are fixed. Parts of the work can still be done in small steps."}]},
    {id:"t6u6-l3-x3", after:2, type:"match", q:"Match each word with what happens.", pairs:[
      ["Backlog","The product owner moves “text messages” from place 2 to place 9","It is an ordered list, and the order can change."],
      ["Sprint","The team plans to finish two things in the next two weeks","It is a fixed period with a small goal."],
      ["Daily Scrum","The designer is still waiting for one answer from operations","A few minutes show what is in the way."],
      ["Review","A customer tries the offer on a phone","Users see something that works."],
      ["Retrospective","The team decides to begin testing two days earlier next time","It is about how the team works, not about the product."]]},
    {id:"t6u6-l3-x4", after:2, type:"number", q:"Three developers have 10 working days each in a sprint. A third of their time goes to meetings, support and small repairs. How many days are left for the backlog, for the whole team?", answer:20, tol:0, unit:"days", why:"3 × 10 = 30 days. A third of 30 is 10. 30 − 10 = **20 days**. Teams that plan with all 30 days are “late” every time.", wrongs:[{v:30, tol:0, why:"This forgets meetings, support and repairs."},{v:10, tol:0, why:"Ten days go to other work. The question asks what is left."},{v:27, tol:0, why:"You may have taken away 3 days. A third of 30 is 10."}], hint2:"Find the total first, then take away a third."},
    {id:"t6u6-l3-x5", after:3, type:"mcq", q:"In the practice case, what made the customer notice the 24-hour problem?", options:[
      {t:"The customer read the technical description more carefully than the developers did", why:"There is no description in the case. The customer tried a working version."},
      {t:"The customer used a working version and thought of a real class", ok:true, why:"The mix of a real screen and a real day made the mistake visible."},
      {t:"The testers had said before the review that 24 hours was wrong", why:"Nobody in the team had noticed. The time sounded polite to them."},
      {t:"The customer had asked for two hours in the first email", why:"The first email had no such detail. The problem became clear on the screen."}]},
    {id:"t6u6-l3-x6", after:8, type:"spot", q:"A team describes how it works. Tap the parts that suggest “agile” is only a word here.", ask:"suggests that agile is only a word", parts:[
      {t:"We work in two-week sprints.", flag:false, why:"This is a normal time box. It tells us little by itself."},
      " ",{t:"We’ll show the product to customers when all 60 features are finished.", flag:true, why:"Then the feedback comes when changes are most expensive."},
      " ",{t:"Our stand-up takes ten minutes.", flag:false, why:"Short is good."},
      " ",{t:"The order of the backlog was fixed last year and can’t be changed.", flag:true, why:"A backlog is useful because the team can change it when it learns something."},
      " ",{t:"We deleted twelve old cards last month.", flag:false, why:"Removing old wishes keeps the list honest."},
      " ",{t:"If something goes wrong, we don’t mention it until the end of the project.", flag:true, why:"Hidden problems grow. Early bad news is useful."}]},
    {id:"t6u6-l3-x7", after:4, type:"explain", q:"Your coworker says, “My wish has been in the backlog for a year. That’s rude!” Explain what a backlog is, and suggest something useful to do.", size:"3–5 sentences", model:"A backlog is a list of things the team might do, in order of importance. Being on the list isn’t a promise. New and more useful things may have gone above your wish. I would write to the product owner and describe what the problem costs you, for example two hours every month. Then I would ask whether it is likely this year, because a clear “no” is also useful.", points:["Says that a backlog is an ordered list","Says that it isn’t a promise","Suggests describing the need or its cost","Suggests asking for a clear answer"]}
   ],
   apply:{intro:"Try a one-week sprint with something from your own life. Paper is enough.",
    tasks:[
     {t:"Make a small board", how:[
       "Choose a project with many parts: sorting a cupboard, planning a party, studying for a test.",
       "Write 6 to 10 cards, one job on each. These are your backlog.",
       "Put them in order. Ask: if I could finish only one, which would help most?",
       "Move two or three to “This week”. Leave free time for surprises: count only two thirds of the time you think you have.",
       "Decide who will see the result at the end of the week, and what you’ll ask them."],
      write:"Project: … Backlog in order: 1… 2… 3… This week: … Why these first: … Who will look at it: … My question for them: …"}],
    proof:"A list in order, a small goal for one week, and the name of a role (friend, teacher, neighbor) who will look at the result."},
   read:[{book:"ics", where:"Chapter 9, Section 9.2 “Software Engineering Process”", note:"It compares plan-driven and agile processes."}],
   sources:[
    {t:"Beck, K. and 16 others (2001), Manifesto for Agile Software Development", url:"https://agilemanifesto.org/"},
    {t:"Highsmith, J. (2001), History: The Agile Manifesto", url:"https://agilemanifesto.org/history.html"},
    {t:"Schwaber, K. and Sutherland, J. (November 2020), The Scrum Guide", url:"https://scrumguides.org/scrum-guide.html"},
    {t:"US Department of Health and Human Services, Office of Inspector General (2016), HealthCare.gov case study, OEI-06-14-00350: how the site was repaired", url:"https://www.oversight.gov/sites/default/files/documents/reports/2017-09/oei-06-14-00350.pdf"}
   ]
  }
  ,
  /* ===================== LESSON 4 · Writing a good user story ===================== */
  {id:"t6u6-l4", title:"Writing a good user story", minutes:60,
   hook:{q:"A note for the developers says, “When a place is free, the first person gets it.” Two developers read it and build two different things. Which word did they understand differently?", options:["When","Place","First","Gets"], answer:2,
     reveal:"**First.** One developer thought of the person who has waited longest. The other sent an email to everybody, and the first person who clicked got the place. Both had followed the note. In this lesson you learn to write so that this happens less often, and you turn a vague request into three clear tasks."},
   goals:[
     "Write a user story that names a person, a goal and a reason",
     "Add acceptance criteria that can be checked with yes or no",
     "Cut a big wish into small pieces that are each useful",
     "Turn a vague request into three clear tasks"
   ],
   learn:[
    {h:"One word, two features", body:[
      {lead:"Read this line: *When a place is free, the first person gets it.* Who is the first person?"},
      "**Practice case (invented): a waiting list for a class-booking system.** Two developers work from that line. One version offers the place to the person who has waited longest. The other writes to all twelve waiting people at the same time, and the fastest one wins.",
      "They ask the customer, who organizes the classes and doesn’t need to think. “The one who has waited longest! Bus drivers and nurses can’t look at a phone at work. The fastest person would always be somebody with a desk.”",
      "One small word decided who gets into a cooking class. Here, the misunderstanding costs a morning. After the release, it would cost people’s trust in the list.",
      "Teams can’t remove every misunderstanding. They can write in a way that makes it show early, while it is still cheap."
    ]},
    {h:"The shape of a user story", body:[
      "A **[[it-user-story|user story]]** is a short description of something a person wants to do with the software, and why. Most teams use this pattern:",
      {ex:"**As a** (who?)\n**I want to** (do what?)\n**so that** (why?)", label:"The pattern"},
      {ex:"**As a** person who wants a class that is full,\n**I want to** put my name on a waiting list,\n**so that** I can get a place if somebody cancels.", label:"Example: the first story"},
      "Each line does a job.",
      {table:[["Line","What it protects you from"],["As a…","Building for “the user”, a person who doesn’t exist. A teacher, a parent and a member need different things"],["I want to…","Naming a button instead of an action"],["So that…","Building something that works and helps nobody. If you can’t finish this line, stop"]]},
      "The last line gives the team freedom, too. When developers know the reason, they can find an easier way to the same goal. A story is the start of a conversation. It isn’t a law."
    ]},
    {h:"How do we know it’s done?", body:[
      "A story says what a person wants. It doesn’t say when the work is good enough. For that, teams add **[[it-acceptance-criteria|acceptance criteria]]**: short statements that anyone can check with *yes* or *no*.",
      "Think of the back of a parcel form. “Handle with care” is a wish. “The box weighs less than 10 kilos” can be checked by anyone with a scale.",
      {ex:"**Story:** As a waiting person, I want to be offered a free place at once, so that I can take it before the class begins.\n\n**Done when:**\n1. When one person cancels, the person who has waited longest gets an email with an offer.\n2. The offer is good for two hours. Then it goes to the next person.\n3. If the person says no, the offer goes to the next person at once.\n4. If the class begins in less than two hours, no offer is sent.\n5. If two people cancel at the same moment, the first two waiting people get one offer each.", label:"Practice case (invented): the second story, with its criteria after the first review"},
      "Look at line 1. The word *first* is gone from it. “The person who has waited longest” can be understood in only one way.",
      "Lines 4 and 5 are about unusual cases. The tester asked for them. Good criteria describe the normal day **and** the strange day.",
      "One strange day is missing from this list. The team read it several times and didn’t notice. Can you think of something that might happen to a class? Write down your idea. You’ll find out in Lesson 6."
    ]},
    {h:"Cut it small, and keep each piece useful", body:[
      "“Build a waiting list” is too big for one card. How would you cut it? Many people cut it like a layer cake, one layer at a time: first the database, then the server code, then the screens. After three weeks, there are three layers and nothing to eat.",
      "Cut slices instead. Each slice goes through all the layers and gives somebody something they can use.",
      {fig:'<svg viewBox="0 0 340 322"><text x="80" y="18" text-anchor="middle">Layers</text><text class="s" x="80" y="35" text-anchor="middle">nothing to try yet</text><rect class="d-lup" x="10" y="46" width="140" height="44" rx="6" stroke-width="2"/><text class="s" x="80" y="72" text-anchor="middle">week 3: screens</text><rect class="d-gold" x="10" y="96" width="140" height="44" rx="6" stroke-width="2"/><text class="s" x="80" y="122" text-anchor="middle">week 2: server code</text><rect class="d-sage" x="10" y="146" width="140" height="44" rx="6" stroke-width="2"/><text class="s" x="80" y="172" text-anchor="middle">week 1: database</text><text x="255" y="18" text-anchor="middle">Slices</text><text class="s" x="255" y="35" text-anchor="middle">each one is useful</text><rect class="d-lup" x="180" y="46" width="46" height="44" stroke-width="2"/><rect class="d-gold" x="180" y="96" width="46" height="44" stroke-width="2"/><rect class="d-sage" x="180" y="146" width="46" height="44" stroke-width="2"/><rect class="d-lup" x="234" y="46" width="46" height="44" stroke-width="2"/><rect class="d-gold" x="234" y="96" width="46" height="44" stroke-width="2"/><rect class="d-sage" x="234" y="146" width="46" height="44" stroke-width="2"/><rect class="d-lup" x="288" y="46" width="46" height="44" stroke-width="2"/><rect class="d-gold" x="288" y="96" width="46" height="44" stroke-width="2"/><rect class="d-sage" x="288" y="146" width="46" height="44" stroke-width="2"/><text x="203" y="212" text-anchor="middle">1</text><text x="257" y="212" text-anchor="middle">2</text><text x="311" y="212" text-anchor="middle">3</text><text class="s" x="170" y="242" text-anchor="middle">1 People can join a waiting list</text><text class="s" x="170" y="262" text-anchor="middle">2 A free place is offered by email</text><text class="s" x="170" y="282" text-anchor="middle">3 Organizers can see who is waiting</text><text class="s" x="170" y="310" text-anchor="middle">Stop after any slice, and it still helps.</text></svg>', alt:"Two ways to cut the same work. On the left, three horizontal layers: database in week 1, server code in week 2, screens in week 3; nothing can be tried until the end. On the right, three vertical slices that each contain screen, code and database: people can join a waiting list, a free place is offered by email, organizers can see who is waiting.", cap:"A good piece of work goes from the screen to the database and back."},
      "After slice 1, the customer’s paper list has moved into the booking system. Somebody must still write the emails by hand, but no name gets lost."
    ]},
    {h:"Your turn 1: repair two stories", body:[
      {h:"Your turn 1"},
      "Both of these are written in the right pattern. They still have problems. Rewrite them.",
      {ol:["*As a user, I want a drop-down menu, so that there is a drop-down menu.*","*As a teacher, I want the class page to be fast and easy, so that it is better.*"]},
      "For the second one, add two criteria that can be checked with yes or no. A possible answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"**1.** As a parent with children in two age groups, I want to see only the classes for the right age, so that I don’t book a class my child can’t join.", label:"Model story 1"},
      "The menu has disappeared. The story now says who needs what, and why.",
      {ex:"**2.** As a teacher who checks names at the door, I want to see today’s list quickly on my phone, so that the class can begin on time.\n\n**Done when:**\n1. The list opens in three seconds or less on a phone with normal mobile data.\n2. I can reach today’s list with two taps or fewer from the first page.", label:"Model story 2"},
      "“Fast” became three seconds, and “easy” became two taps. Your numbers may be different. A number that everybody can discuss is better than a word that everybody agrees with."
    ]},
    {h:"Practice: one vague request, three clear tasks", body:[
      {h:"Your turn 2"},
      "**Practice case (invented): a room rental report.** A community center uses a booking system to rent out its rooms. Its finance officer writes to the company that makes the system.",
      {ex:"Hello, the room rental report is a nightmare every month. Could you please fix it? Kind regards, [name]", label:"Practice case (invented): the request"},
      "The product owner phones and asks what happened the last time. These are the notes from the call.",
      {ex:"– End of every month: finance officer copies about 70 room rentals from the report into the finance program, by hand. Takes half a day.\n– Canceled rentals are still in the report. Has to compare them with emails to find them. In February, a yoga group got a bill for a day they had canceled. Embarrassing.\n– The report doesn’t show who has already paid. Keeps a second list for that.\n– Finance program can read a table file (CSV).\n– “If I could have only one thing? Stop billing people who canceled!”", label:"Practice case (invented): notes from the call"},
      "Write **three tasks**. Give each one a story and two criteria. Then put them in order, and say why. Each task should be useful alone."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"**Task 1.** As a finance officer, I want canceled rentals to be left out of the total and shown separately, so that nobody gets a bill for a room they didn’t use.\nDone when: (a) A rental that was canceled before its date isn’t in the total. (b) It appears in a separate list, with the date it was canceled.\n\n**Task 2.** As a finance officer, I want to download the report as a table file, so that I don’t have to copy 70 lines by hand.\nDone when: (a) The finance program reads the file without changes by hand. (b) The total in the file is the same as the total on the screen.\n\n**Task 3.** As a finance officer, I want to see which rentals are paid, so that I don’t need a second list.\nDone when: (a) Each rental shows “paid” or “not paid”. (b) A person with the finance role can change it; a teacher can’t.", label:"Model answer"},
      "**Why this order?** Task 1 is first because it harms people outside the building, and it is the one thing the finance officer asked for. Task 2 saves the most time. Task 3 is useful, but the second list works for now.",
      "Compare your answer with these questions. Could you check each criterion with yes or no? Would each task help the finance officer if the other two were never built? Did you use the facts from the call, or did you add your own ideas?",
      "There is one more thing to ask about: what if someone cancels **on** the day of the rental? Task 1 says “before its date”. Is a late cancellation free? Software can’t answer that. The center must decide.",
      "You’ll write three tasks of your own in Apply. You can use the Writing Lab for them:",
      {lab:"write", tool:"draft", task:"t6u6-l4-final", words:[150,320], textLabel:"Your brief", t:"Three clear tasks from one vague request", prompt:"Turn one vague request into three small tasks. Give each one a user story and two criteria that can be checked with yes or no. Then explain your order.", text:"**Turn one vague request into three clear tasks.**\n\n**Choose a request**\n\n- “Can’t we do something about the staff room calendar?”\n\n- “The sign-up for the running club is chaos.”\n\n- “The clinic’s reminder calls don’t work.”\n\n**For each task**\n\n1. As a… I want to… so that…\n\n2. Done when: two statements that anyone can check\n\nFinish with the order and one reason. Use roles, not real names.", rubric:["Each story names a real kind of person, not “a user”","Each reason is about that person’s day","Each criterion can be checked with yes or no","At least one criterion is about a strange day","Each task would be useful alone","The order has a reason"]}
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**Buying something for work:** “It must be user-friendly” helps nobody. “A new volunteer can enter one booking without help in five minutes” can be tested before you pay.","**Asking a colleague or an AI assistant for help:** who is it for, what do you need, why, and when is it done? The same four parts improve almost any request.","**At home:** “Clean the kitchen” starts arguments. “Dishes in the dishwasher, table wiped” ends them."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“As a user…”","Name a real kind of person, on a real day"],["The reason repeats the wish","Ask “Why does that help?” until the answer is about the person’s life"],["“Fast”, “modern”, “user-friendly”","A number or an action that can be checked"],["Only the normal day","Add a strange day: two at once, nobody, too late, twice"],["One giant story","Cut slices that each help somebody"]]}
    ]},
    {h:"Key terms", body:[{terms:["it-user-story","it-acceptance-criteria"]}]}
   ],
   try:[
    {id:"t6u6-l4-x1", after:1, type:"match", q:"Match each unfinished or weak story with its problem.", pairs:[
      ["As a user, I want to print my ticket, so that I can show it at the door.","The person is too general","“User” could be anybody. A visitor without a smartphone has a special need for paper."],
      ["As a nurse, I want a blue button, so that I can call for help.","It names a design instead of an action","Calling for help is the goal. The color is a solution."],
      ["As a driver, I want to see my route.","The reason is missing","Is it for planning, for safety, or to show a customer? The answer changes the design."],
      ["As a cook, I want to order, pay, plan menus and hire staff in one app, so that I save time.","It is much too big","These are at least four different pieces of work."]]},
    {id:"t6u6-l4-x2", after:2, type:"sort", q:"Can each criterion be checked with yes or no?", buckets:["Can be checked","Can’t be checked yet"], items:[
      {t:"The email arrives within one minute", b:0, why:"Anyone with a clock can check it."},
      {t:"The page looks professional", b:1, why:"People disagree about this. Say what they should be able to do or see."},
      {t:"A person without an account sees a “Join” button", b:0, why:"You open the page without an account and look."},
      {t:"The system handles mistakes well", b:1, why:"Which mistakes, and what happens then?"},
      {t:"If the date is in the past, the form shows a message and saves nothing", b:0, why:"You type an old date and see what happens."},
      {t:"Older people like it", b:1, why:"Better: “Four of five testers over 70 can book a class without help.”"}]},
    {id:"t6u6-l4-x3", after:2, type:"mcq", q:"Why did the team write “the person who has waited longest” instead of “the first person”?", options:[
      {t:"The longer words sound more polite to the waiting people", why:"The people on the list never see this line. It is for the team."},
      {t:"Only one meaning is possible, so everyone builds the same thing", ok:true, why:"“First” could also mean the first who clicks. The new words close that door."},
      {t:"Computers can’t work with the word “first” in a program", why:"The problem was between two people, not in the computer."},
      {t:"Acceptance criteria must always be full sentences of ten words or more", why:"There is no rule about length. They must be clear and possible to check."}]},
    {id:"t6u6-l4-x4", after:3, type:"mcq", q:"A library wants people to reserve books online. Which piece is a useful first slice?", options:[
      {t:"The complete database for books, readers, fines and events", why:"This is a layer. Nobody can reserve anything with it."},
      {t:"All the screens, with buttons that don’t work yet", why:"This is a layer too. It may help the designers, but no reader can use it."},
      {t:"Readers can reserve a book at one branch and get an email when it’s ready", ok:true, why:"It is small, and it goes all the way from the screen to the reader’s hand."},
      {t:"A new computer for the server room", why:"This may be needed one day. It gives readers nothing by itself."}]},
    {id:"t6u6-l4-x5", after:5, type:"spot", q:"Tap the words in this story and its criteria that two people could easily understand differently.", ask:"can be understood in different ways", parts:[
      "As a ",{t:"parent who picks up a child after work", flag:false, why:"This is a clear person in a clear moment."},
      ", I want to hear ",{t:"soon", flag:true, why:"Five minutes or the next day? Give a time."},
      " if a class ends early, so that ",{t:"my child doesn’t wait alone outside", flag:false, why:"This is a strong, clear reason."},
      ". Done when: ",{t:"the message goes to the phone number in the child’s record", flag:false, why:"This can be checked."},
      "; ",{t:"important changes", flag:true, why:"Is ten minutes important? The team needs a number."},
      " are sent to ",{t:"the family", flag:true, why:"One parent, both, a grandparent? This matters for safety and privacy."},"."]},
    {id:"t6u6-l4-x6", after:6, type:"order", q:"A product owner turns a vague request into work for the team. Put the steps in order.", items:[
      {t:"Ask what happened the last time", why:"Facts come first. Everything later is built from them."},
      {t:"Write the problem in one sentence and read it back to the person", why:"The person can correct you now, for the price of one minute."},
      {t:"Cut the work into pieces that are each useful", why:"You can cut well only when you know the problem."},
      {t:"Add criteria for the normal day and for strange days", why:"Each piece needs its own clear end."},
      {t:"Put the pieces in order, with the person’s help", why:"Now you can compare what each piece gives and what it costs."}]},
    {id:"t6u6-l4-x7", after:7, type:"explain", q:"A colleague says, “User stories are just a silly form. I’d rather write ‘Improve the report’.” Explain what the story adds, using the case of the room rental report.", size:"3–5 sentences", model:"“Improve the report” could mean new colors, a new file type or different numbers. The story says who has the problem, what they want to do, and why. In the rental report case, the reason showed that wrong bills were going to people who had canceled. That made it clear which part should come first. The criteria then tell everybody when the work is finished.", points:["Says that a vague task has several meanings","Mentions who, what or why","Uses a fact from the rental report case","Mentions knowing when it is done, or what comes first"]}
   ],
   apply:{intro:"Now do the whole path with a request of your own, or with one of ours.",
    tasks:[
     {t:"Turn one vague request into three clear tasks", how:[
       "Choose a request. You can use one of these: “Can’t we do something about the staff room calendar?” · “The sign-up for the running club is chaos.” · “The clinic’s reminder calls don’t work.”",
       "Invent or collect four facts from “the last time”: what happened, how often, who was affected, what it cost.",
       "Write three stories with *As a…, I want to…, so that…*.",
       "Add two yes-or-no criteria to each. At least one must be about a strange day.",
       "Put them in order and write one sentence about why."]}
    ,{t:"Write your final version in the Writing Lab", how:["Open the lab, use your notes, and check your text with the list there."]}],
    proof:"Three small tasks, each with a person, a reason and two criteria, in an order that you can defend."},
   read:[{book:"ofis", where:"Chapter 4, Section 4.1 “Systems Analysis and Design for Application Development”", note:"It explains how analysts collect requirements."}],
   sources:[
    {t:"UK Government, GOV.UK Service Manual: Writing user stories", url:"https://www.gov.uk/service-manual/agile/writing-user-stories"},
    {t:"UK Government Digital Service, Technology blog (March 2015): Creating better acceptance criteria for user stories", url:"https://technology.blog.gov.uk/2015/03/04/creating-better-acceptance-criteria-for-user-stories/"},
    {t:"New South Wales Government, Digital Service Toolkit: User stories", url:"https://www.digital.nsw.gov.au/delivery/digital-service-toolkit/resources/user-experience-and-design/user-stories"}
   ]
  }
  ,
  /* ===================== LESSON 5 · Testing, bugs and priorities ===================== */
  {id:"t6u6-l5", title:"Testing, bugs and priorities", minutes:65,
   hook:{q:"You run a small shop counter. In the evening, the computer says that $1,250 should be in the cash box. You count $1,050. What should be checked?", options:["Only the count, because computers don’t make math mistakes","Only the person who worked that day","The count, the day’s records and the computer system","Nothing. The person should pay the difference"], answer:2,
     reveal:"**All three.** Someone may have counted wrong or given too much change. The system may also have recorded something wrong. In the United Kingdom, for more than ten years, people in this situation were told that the system could be trusted, and many were taken to court. This lesson is about finding mistakes in software, and about listening when somebody reports one."},
   goals:[
     "Explain what testing can show, and what it can never show",
     "Write a bug report that lets another person see the problem",
     "Tell severity and priority apart, and order a list of bugs",
     "Explain what the Post Office Horizon case teaches about reports that are not believed"
   ],
   learn:[
    {h:"The computer said that money was missing", body:[
      {lead:"From about 1999, the Post Office in the United Kingdom put a new computer system called Horizon into its branches."},
      "Many of those branches were run by *subpostmasters*: local people who had a contract with the Post Office, often beside their own small shop. Horizon recorded what they sold and how much cash they should have. It was supplied by a company that was part of Fujitsu.",
      "Soon, in branches all over the country, the screen said that money was missing, and people couldn’t explain why. Many phoned for help. They were often made to pay the difference themselves, and some used their savings.",
      "Between 2000 and 2013, the Post Office also took people to court in England and Wales, for theft, fraud or false accounting, with data from Horizon as evidence. In Scotland and Northern Ireland, the public prosecutors did this. The chair of the public inquiry thinks it likely that about 1,000 people were prosecuted and convicted across the United Kingdom with evidence from Horizon.",
      "Courts have since found that Horizon had bugs that could make money seem to be missing when it was not. Keep these people in mind while you read about testing and bug reports. We’ll return to them later in the lesson."
    ]},
    {h:"What testing can do", body:[
      "A [[sw-bug|bug]] is a mistake in a program that makes it do something other than what was meant. **Testing** means running the software to look for bugs before users meet them. The wider work of keeping quality high is called **[[it-quality-assurance|quality assurance]]**, or QA.",
      "Think of a new bridge. You don’t only walk across it on a sunny day. You drive a heavy truck over it.",
      {table:[["Kind of test","The question","For the waiting list"],["Small parts ([[unit-test|unit tests]])","Does this piece do its job?","Does the code find the person who has waited longest?"],["The whole path","Do the pieces work together?","Cancel, get the email, accept, see the booking"],["Strange cases","What if…?","Two people cancel in the same second"],["Many users","Does it work under pressure?","500 people open the page at 6 p.m."],["Real people","Can they use it?","A class organizer tries it on a phone"],["Old bugs ([[regression-test|regression tests]])","Has an old mistake come back?","Last year’s problem with double bookings"]]},
      "Computers can repeat the first and the last kind hundreds of times a day. People are better at thinking of strange cases.",
      {key:"Testing can show that a bug is there. It can never show that no bugs are left. “All tests passed” means “we didn’t find a problem in the places where we looked.”"}
    ]},
    {h:"The path of a bug", body:[
      "**Practice case (invented): a waiting list for a class-booking system.** When someone cancels a full class, the system offers the place to a waiting person, who has two hours to answer. Shortly before the release, the tester finds something. Two waiting people can receive an offer for the **same** place, if one offer runs out at the exact moment when the next one is sent. The tester writes it down, and the bug begins its journey.",
      {fig:'<svg viewBox="0 0 340 380"><defs><marker id="t6u6a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-lup" x="60" y="8" width="220" height="50" rx="8" stroke-width="2"/><text x="170" y="29" text-anchor="middle">Report</text><text class="s" x="170" y="47" text-anchor="middle">someone writes what happened</text><rect class="d-lup" x="60" y="82" width="220" height="50" rx="8" stroke-width="2"/><text x="170" y="103" text-anchor="middle">Repeat</text><text class="s" x="170" y="121" text-anchor="middle">can we make it happen again?</text><rect class="d-gold" x="60" y="156" width="220" height="50" rx="8" stroke-width="2"/><text x="170" y="177" text-anchor="middle">Decide</text><text class="s" x="170" y="195" text-anchor="middle">how bad is it, and how soon?</text><rect class="d-gold" x="60" y="230" width="220" height="50" rx="8" stroke-width="2"/><text x="170" y="251" text-anchor="middle">Fix the cause</text><text class="s" x="170" y="269" text-anchor="middle">and add a test for it</text><rect class="d-sage" x="60" y="304" width="220" height="50" rx="8" stroke-width="2"/><text x="170" y="325" text-anchor="middle">Tell the person</text><text class="s" x="170" y="343" text-anchor="middle">who reported it</text><path class="d-ink" d="M170 58 V80" stroke-width="2" marker-end="url(#t6u6a5)"/><path class="d-ink" d="M170 132 V154" stroke-width="2" marker-end="url(#t6u6a5)"/><path class="d-ink" d="M170 206 V228" stroke-width="2" marker-end="url(#t6u6a5)"/><path class="d-ink" d="M170 280 V302" stroke-width="2" marker-end="url(#t6u6a5)"/><path class="d-ink" fill="none" d="M60 107 H22 V33 H58" stroke-width="2" marker-end="url(#t6u6a5)"/><text class="s" x="10" y="150">no? ask</text><text class="s" x="10" y="166">more</text></svg>', alt:"The path of a bug in five steps: someone writes a report; the team tries to repeat it; they decide how bad it is and how soon to act; they fix the cause and add a test; they tell the person who reported it. If the bug can’t be repeated, an arrow goes back to the report: ask more questions.", cap:"“We can’t repeat it” leads back to more questions. It doesn’t mean “it didn’t happen.”"},
      "Look at the arrow on the left. Some bugs appear only at a certain second, on a certain phone, with a bad connection. When a team can’t repeat a bug, the honest answer is “We haven’t found it yet. What else can you tell us?”"
    ]},
    {h:"A bug report that helps", body:[
      "A **[[it-bug-report|bug report]]** lets another person see what you saw. Think of directions to a place where you once saw a rare bird.",
      {ex:"**Title:** Two people can be offered the same free place\n**Steps:** 1. Fill a class with 14 people. 2. Put Person A and Person B on the waiting list. 3. Cancel one booking. A gets an offer. 4. Wait until A’s two hours are over. 5. In the last second, press “Yes” as A. 6. When B’s offer comes, press “Yes” as B.\n**What I expected:** Only one of them gets the place.\n**What happened:** Both bookings are confirmed. The class shows 15 people.\n**How often:** 3 times out of 20 tries\n**Where:** version 4.6.0 (test copy), Android phone and laptop, February 23, 3:40 p.m.", label:"Practice case (invented): the tester’s bug report"},
      "The two lines in the middle are the heart: **what I expected** and **what happened**. Without the first, a developer may answer, “But it’s supposed to do that.”",
      "You don’t need technical words. “I pressed Save, and then my text was gone” is a good start."
    ]},
    {h:"Your turn 1: help the developer", body:[
      {h:"Your turn 1"},
      "You answer support messages for the booking system. A class organizer writes: “The booking thing ate my list again!!! Please help, I have 20 people coming!” Write five short questions that you should ask, or write the report as you imagine it.",
      "Our answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ol:["What were you doing just before it happened?","What did you expect to see, and what did you see?","Which class, and at about what time?","Which device and browser did you use?","“Again”: when did it happen before, and was anything the same?"]},
      "Before you ask, send what you can already see: “I can see 20 names for tonight in our copy. Here they are.” With 20 guests on the way, the list comes first.",
      "In this invented case, the cause is small. A filter from last week still hides all bookings after 5 p.m. No code was broken, but the design made the list look empty. That is worth fixing too."
    ]},
    {h:"How bad, and how soon?", body:[
      "No team fixes every bug at once. Two words help to choose.",
      {list:["**[[it-severity|Severity]]:** how much harm does it do when it happens?","**Priority:** how soon will we fix it?"]},
      "They often go together, but not always.",
      {table:[["Bug","Severity","Priority"],["Nobody can sign in","High","Now"],["The company’s own name is spelled wrong on the first page","Low","Today. Everyone sees it, and it takes one minute"],["The program crashes for dates after 2099","High, if it happens","Low"]]},
      "For priority, ask: how bad, for how many, how often, and is there another way for now? Then ask: **can the person even see that something is wrong?** A page that crashes tells you so. A wrong total looks exactly like a right one."
    ]},
    {h:"Your turn 2: four bugs, time for two", body:[
      {h:"Your turn 2"},
      "The tester of the booking system has found four bugs, and the team can fix two before the release. Which two, and why?",
      {ol:["Two people can be offered the same place (about 3 in 20 tries, at one exact moment).","The word “canceled” is spelled “cancelled” on one page.","Now and then, the report for organizers leaves out the last person on the list. There is no message.","On very old tablets, the calendar needs ten seconds to open."]},
      "Our choice is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "We would fix **3** and **1**.",
      {list:["**3** is wrong information with no sign that it is wrong. Somebody waits at home for an offer, and nobody knows why it never comes.","**1** is rare, but it breaks a promise to a person. Fifteen people will arrive for 14 chairs.","**4** is annoying, and there is another way: use a phone.","**2** isn’t even wrong everywhere. Both spellings exist. It can wait for a quiet day."]},
      "Did you choose 4, because you know a center where everyone has old tablets? That is a good argument too."
    ]},
    {h:"When reports are not believed", body:[
      "Now back to the Post Office branches. This is how the truth came out.",
      {table:[["When","What happened"],["2009","Subpostmasters who had each been alone form the Justice for Subpostmasters Alliance. Alan Bates is a founder"],["December 2019","After a case brought by about 555 people, the High Court decides that bugs in Horizon could cause false shortfalls, and that this had happened"],["April 2021","The Court of Appeal cancels the convictions of 39 people in one judgment"],["2024","Two new Acts cancel many more convictions at once. The UK Parliament’s Act covers England, Wales and Northern Ireland. The Scottish Parliament’s Act covers Scotland"],["July 2025","The public inquiry publishes Volume 1 of its final report. A year later, the other volumes still need some months"],["November 30, 2026","By this date, about £1,779 million has been paid to more than 14,400 claimants, according to the government"]]},
      "Bugs were only one part of it. The Court of Appeal found that the Post Office knew there were serious issues about Horizon’s reliability. It had a duty to investigate what the accused people said, and to tell them what it knew. It failed in both, and kept saying that Horizon was reliable. In effect, the court said, it tried to make people prove that the computer was wrong. They couldn’t do that, because they had no way to look inside it.",
      "The inquiry’s chair, Sir Wyn Williams, looked at who knew. Some Fujitsu employees knew before the system reached the branches that it could show false losses. At the Post Office, a number of employees, senior ones too, knew this or should have known it. Still, he wrote, the Post Office kept up the “fiction” that its data was always accurate.",
      "His report describes what this did to people. Some went to prison. Many lost their business, their home or their good name. Families broke apart. Some people died before their names were cleared or before they were fully paid.",
      "The report also speaks of suicide. The Post Office gave the inquiry the names of 13 people, six former subpostmasters and seven others. Their families say that they took their own lives because of false shortfalls. The chair could not make a definite finding about the cause. He did not rule it out as a real possibility, and he said that there may be more such deaths. If this touches you closely, please talk to someone you trust or to a helpline in your country.",
      "The Post Office has apologized to those affected and their families. Its chair said that it had not listened to them and had let them down. For many, the apology and the money came very late."
    ]},
    {h:"What this teaches", body:[
      {table:[["A habit to keep","Why"],["Treat a record from a computer as evidence to check, not as proof","Data can be wrong, and it looks just as neat when it is"],["Write down every report, also the ones you can’t explain","One strange case is a mystery. Forty are a pattern"],["Tell people when others have the same problem","Someone who thinks “It’s only me” stops asking"],["Let someone independent look when the stakes are high","People find it hard to judge their own system"],["Never ask a user to prove a fault that only you can see","The one who has the information has the duty to look"]]},
      "One day, a colleague or customer may tell you, “I did it right, and the computer says something else.” The first answer can be, “Tell me exactly what happened. I’ll check.”"
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**“Report a problem” links** in apps: use *expected* and *happened*, and you’ll get better answers.","**Bills, pay slips and online accounts:** if a number looks wrong, save a screenshot with the date, and ask how it was calculated."]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["People think…","In fact…"],["Good developers write code without bugs","Everyone makes mistakes. Good teams find them early and admit them"],["If the computer says so, it’s true","A computer does what its program says, including the mistakes"]]}
    ]},
    {h:"Key terms", body:[{terms:["sw-bug","it-bug-report","it-severity","it-quality-assurance","unit-test","regression-test"]}]}
   ],
   try:[
    {id:"t6u6-l5-x1", after:1, type:"mcq", q:"A team says, “All 800 tests passed.” What does this tell you?", options:[
      {t:"The software has no bugs", why:"Tests can’t show this. They look only where somebody thought of looking."},
      {t:"The 800 cases that were tried gave the expected results", ok:true, why:"That is good news with a limit. An 801st case may still fail."},
      {t:"Users don’t need to report problems with this version", why:"Users will do things that no test tried, so their reports matter."},
      {t:"At least one test must be wrong, because 800 is too many to pass", why:"Large projects have thousands of tests, and it is normal that all of them pass."}]},
    {id:"t6u6-l5-x2", after:3, type:"spot", q:"A passenger reports a bug in a train app. Tap the parts that help the developer to repeat it.", ask:"helps the developer repeat the problem", parts:[
      {t:"Your app is a joke.", flag:false, why:"The passenger is angry, and that is understandable. The sentence doesn’t show what happened."},
      " ",{t:"I chose a ticket for May 31 and pressed “Change date”.", flag:true, why:"These are exact steps. The last day of a month may be important."},
      " ",{t:"Then I picked the next month.", flag:true, why:"June has no 31st. This step may be the cause."},
      " ",{t:"My friend told me not to use it.", flag:false, why:"It tells us about the passenger’s day, not about the bug."},
      " ",{t:"The screen went white, but I expected to see the new date.", flag:true, why:"What happened and what the passenger expected: the heart of the report."},
      " ",{t:"I have version 7.2 on an Android phone.", flag:true, why:"The bug may exist only there."},
      " ",{t:"Fix it immediately!", flag:false, why:"This is about priority, and the team needs facts to decide that."}]},
    {id:"t6u6-l5-x3", after:6, type:"sort", q:"How soon should each bug be fixed?", buckets:["Fix now","Can wait"], items:[
      {t:"A pharmacy app shows the wrong daily dose for one medicine", b:0, why:"It can harm someone, and the user can’t see that it is wrong."},
      {t:"The app’s icon looks a little unclear on one type of phone", b:1, why:"It harms nobody, and everything works."},
      {t:"Some customers are charged twice, without any message", b:0, why:"It costs people money, and they may not notice for weeks."},
      {t:"A game shows last year’s date at the bottom of the help page", b:1, why:"It is untidy, but nobody loses anything."},
      {t:"Nobody can open the emergency contact page of a school", b:0, why:"The page is needed exactly when there is no time."},
      {t:"A report needs 15 seconds to print, and it used to need 10", b:1, why:"It is worth a look, but people can still do their work."}]},
    {id:"t6u6-l5-x4", after:9, type:"mcq", q:"What did the Court of Appeal find about the Post Office’s behavior in 2021?", options:[
      {t:"It had no way to know that Horizon could be wrong", why:"The court found that it knew there were serious issues about Horizon’s reliability."},
      {t:"It made honest mistakes, because the technology was so new", why:"The court’s findings go much further. They are about what was known and not investigated or told."},
      {t:"It was right to trust the data until somebody proved a bug", why:"The court criticized exactly this. It said that the Post Office had, in effect, tried to reverse the burden of proof."},
      {t:"It didn’t properly investigate or share what it knew", ok:true, why:"Accused people said that the figures were wrong. The Post Office had a duty to look, and to tell them about known problems."}]},
    {id:"t6u6-l5-x5", after:9, type:"mcq", q:"In a system used by hundreds of branches, why is it important to tell each person about similar reports?", options:[
      {t:"Alone, people can’t see that their problem is part of a pattern", ok:true, why:"The organization sees all the reports. The person sees only one and may start to doubt themselves."},
      {t:"People enjoy hearing that others have worse problems than they do", why:"This is not about comfort. It is about information that people need to defend themselves."},
      {t:"Then the organization no longer has to look for the cause", why:"The opposite is true. A pattern is a strong reason to look."},
      {t:"It proves that every report is caused by the software", why:"Some may have other causes. A pattern asks for an investigation. It isn’t the result of one."}]},
    {id:"t6u6-l5-x6", after:3, type:"number", q:"In the practice case, the tester saw the double offer in 3 of 20 tries. Imagine that this exact moment happens 40 times a month among all customers. About how many double offers would you expect each month?", answer:6, tol:0, unit:"a month", why:"3 ÷ 20 = 0.15. 0.15 × 40 = **6**. “Rare” in a test can still mean somebody’s bad evening every week. With only 20 tries, this is a rough estimate.", wrongs:[{v:3, tol:0, why:"Three is the number in the tester’s report. The real number of moments is twice as large."},{v:120, tol:0, why:"This is 3 × 40. Divide by the 20 tries as well."},{v:15, tol:0, why:"15 is the percentage. Take 15% of 40."}], hint2:"What part of the tries failed? Take the same part of 40."},
    {id:"t6u6-l5-x7", after:10, type:"explain", q:"A customer says, “I returned the book, but your system says I didn’t.” Your new colleague answers, “The system is always right.” What would you tell your colleague, and what would you do?", size:"4–5 sentences", model:"The system shows what was recorded, and the record can be wrong. Somebody may have forgotten to scan the book, or there may be a bug. I would ask the customer when and where they returned it, and I would look on the shelf. I would also check if other people have reported the same thing this week. Until we know, the customer shouldn’t have to pay.", points:["Says that a record can be wrong","Asks for details, politely","Checks something real, or looks for similar reports","Doesn’t make the customer prove or pay first"]}
   ],
   apply:{intro:"Write one good bug report. You can use something that really happened, or the ready-made case.",
    tasks:[
     {t:"Report a bug so that a stranger could see it", how:[
       "Choose a small problem in an app, a website or a machine. Leave out names, account numbers and passwords.",
       "No idea? Use this one: a cinema app lets you choose two seats, but the ticket shows only one. It happens when you go back one page before you pay.",
       "Write a title, the steps, what you expected, what happened, how often, and where (device, version, date).",
       "Add your view: how bad is it, for how many people, and can they see that something is wrong?",
       "Read it as a stranger. Could you repeat the problem from this text alone?"],
      write:"Title: … Steps: 1… 2… 3… Expected: … Happened: … How often: … Where: … How bad, and for whom: …"}],
    proof:"A report that a person who has never seen the app could follow, with both “expected” and “happened”."},
   read:[{book:"ics", where:"Chapter 9, Section 9.2 “Software Engineering Process”", note:"Testing as one step of the whole process."}],
   sources:[
    {t:"Post Office Horizon IT Inquiry (July 2025), Final Report, Volume 1, by Sir Wyn Williams: history, number of convictions, effects on people", url:"https://www.postofficehorizoninquiry.org.uk/sites/default/files/2025-07/Post%20Office%20Horizon%20IT%20Inquiry%20Final%20Report%20Volume%201%20-%20Accessible%20Version.pdf"},
    {t:"Court of Appeal of England and Wales (April 23, 2021), Hamilton and others v Post Office Limited [2021] EWCA Crim 577: the court’s own summary", url:"https://www.judiciary.uk/wp-content/uploads/2022/07/Hamilton-Others-v-Post-Office-summary-230421.pdf"},
    {t:"High Court of England and Wales (December 16, 2019), Bates and others v Post Office Limited (No 6: Horizon Issues) [2019] EWHC 3408 (QB)", url:"https://caselaw.nationalarchives.gov.uk/ewhc/qb/2019/3408"},
    {t:"Post Office Limited, message from its chair, Nigel Railton: the apology", url:"https://corporate.postoffice.co.uk/en/horizon-scandal-pages/a-message-from-interim-post-office-chair-nigel-railton"},
    {t:"UK Parliament, Post Office (Horizon System) Offences Act 2024: explanatory notes", url:"https://www.legislation.gov.uk/ukpga/2024/14/notes/division/2/index.htm"},
    {t:"Scottish Parliament, Post Office (Horizon System) Offences (Scotland) Act 2024", url:"https://www.legislation.gov.uk/asp/2024/6/section/1/enacted"},
    {t:"UK Government, Post Office Horizon financial redress data as of 30 November 2026", url:"https://www.gov.uk/government/publications/post-office-horizon-financial-redress-and-legal-costs-data-for-2026/post-office-horizon-financial-redress-data-as-of-30-november-2026"}
   ]
  }
  ,
  /* ===================== LESSON 6 · Releases, versions and rollbacks ===================== */
  {id:"t6u6-l6", title:"Releases, versions and rollbacks", minutes:60,
   hook:{q:"In 2012, a trading company installed new software on its eight servers. On seven, everything was right. What did the eighth server cost the company on the first morning?", options:["Nothing, because seven were enough","About $46,000","About $4.6 million","More than $460 million"], answer:3,
     reveal:"**More than $460 million, in about 45 minutes.** One server still had old code, and nobody noticed before the market opened. A release is a short moment with a lot of risk. In this lesson you learn how teams make it smaller, and how they go back when something breaks. You also find out what the team in our practice case forgot."},
   goals:[
     "Read a version number and guess what kind of change it announces",
     "Explain how a release in small steps limits the damage",
     "Say what a rollback can undo, and what it can’t",
     "Write a review of an incident that looks for causes, not for a guilty person"
   ],
   learn:[
    {h:"Seven servers out of eight", body:[
      {lead:"August 1, 2012, was a big day for Knight Capital, one of the largest traders of shares in the United States."},
      "A new trading program was starting at the New York Stock Exchange, and Knight had new code for it. In the days before, a technician copied the code to the company’s servers. There were eight. The code reached seven.",
      "Nobody checked the work, and no written rule asked for a second person. On the eighth server there was still an old function that the company had stopped using in 2003. The new code used a signal, a kind of switch, that had once belonged to the old function. When the market opened at 9:30, orders reached the eighth server, the switch was on, and the old function woke up. It bought and sold, again and again.",
      "In about 45 minutes, 212 customer orders had become more than 4 million trades. The company lost more than $460 million. According to the US Securities and Exchange Commission (SEC), 97 automatic emails had mentioned an error before the market opened. They weren’t designed as alarms, and nobody acted on them.",
      "Then came a detail that every IT person remembers. To stop the problem, the team removed the **new** code from the seven good servers. Now all eight had the old function, and things got worse."
    ]},
    {h:"What a version number tells you", body:[
      "Software changes all the time, so people need to know which one they are talking about. That is the job of a **[[it-version-number|version number]]**. Think of editions of a map: “Which one do you have?” is the first question when two people see different streets.",
      "Many teams use three numbers.",
      {table:[["Part","Example","It usually means"],["First (major)","4 → **5**.0.0","Big change. Something old may stop working"],["Second (minor)","4.5.2 → 4.**6**.0","New features. Old things should work as before"],["Third (patch)","4.6.0 → 4.6.**1**","Repairs only"]]},
      "The points aren’t decimal points. Version 4.10 comes **after** 4.9. A widely used standard, Semantic Versioning, describes this system exactly. Many products use their own style, for example a year and a month, so read the notes too.",
      "If a booking system in version 4.5.2 gets a waiting list, that is a new feature. So the version with it is called 4.6.0."
    ]},
    {h:"Your turn 1: read the numbers", body:[
      {h:"Your turn 1"},
      "A school makes its timetable with a program that follows this system. It has version 3.8.4. What would you do about each of these, and why?",
      {ol:["3.8.5: “Repairs a security problem.”","3.9.0: “New: a view for substitute teachers.”","4.0.0: “New file format. Old files must be converted.” Exams begin on Monday."]},
      "Our answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ol:["**Install it soon.** It is a small repair, and security repairs shouldn’t wait ({{software-updates}}).","**Install it on a quiet day.** Read the notes and try it on one computer first.","**Plan it for after the exams.** The first number has changed, so something old may stop working. Convert copies of a few files first, and keep the originals."]},
      "The number doesn’t decide for you. It tells you how careful to be."
    ]},
    {h:"Small steps, and a way back", body:[
      "A cook who changes a soup for 200 guests doesn’t serve all 200 plates and then taste it. Three ideas make releases safer in the same way.",
      {list:["**[[it-staged-release|Staged release]]:** give the new version to a few users first, watch, then give it to more. If it fails, it fails for a few.","**Switch** (also called a *feature flag*): the new code is there, but a setting turns the feature on or off. Turning it off takes seconds.","**[[it-rollback|Rollback]]:** go back to the last version that worked. This is possible only if you kept it, and if you have practiced."]},
      {fig:'<svg viewBox="0 0 340 358"><defs><marker id="t6u6a6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-sage" x="14" y="10" width="170" height="54" rx="8" stroke-width="2"/><text x="99" y="32" text-anchor="middle">3 customers</text><text class="s" x="99" y="51" text-anchor="middle">people you can phone</text><rect class="d-panel" x="14" y="88" width="170" height="40" rx="8" stroke-width="2"/><text x="99" y="113" text-anchor="middle">Watch. All well?</text><rect class="d-sage" x="14" y="152" width="170" height="54" rx="8" stroke-width="2"/><text x="99" y="174" text-anchor="middle">15 customers</text><text class="s" x="99" y="193" text-anchor="middle">a busy day included</text><rect class="d-panel" x="14" y="230" width="170" height="40" rx="8" stroke-width="2"/><text x="99" y="255" text-anchor="middle">Watch. All well?</text><rect class="d-sage" x="14" y="294" width="170" height="54" rx="8" stroke-width="2"/><text x="99" y="316" text-anchor="middle">All 60 customers</text><text class="s" x="99" y="335" text-anchor="middle">and keep watching</text><path class="d-ink" d="M99 64 V86" stroke-width="2" marker-end="url(#t6u6a6)"/><path class="d-ink" d="M99 128 V150" stroke-width="2" marker-end="url(#t6u6a6)"/><path class="d-ink" d="M99 206 V228" stroke-width="2" marker-end="url(#t6u6a6)"/><path class="d-ink" d="M99 270 V292" stroke-width="2" marker-end="url(#t6u6a6)"/><text class="s" x="107" y="144">yes</text><text class="s" x="107" y="286">yes</text><rect class="d-rose" x="236" y="130" width="94" height="98" rx="8" stroke-width="2"/><text x="283" y="156" text-anchor="middle">Roll back</text><text class="s" x="283" y="178" text-anchor="middle">to the last</text><text class="s" x="283" y="194" text-anchor="middle">version that</text><text class="s" x="283" y="210" text-anchor="middle">worked</text><path class="d-ink" fill="none" d="M184 108 H283 V128" stroke-width="2" marker-end="url(#t6u6a6)"/><path class="d-ink" fill="none" d="M184 250 H283 V230" stroke-width="2" marker-end="url(#t6u6a6)"/><text class="s" x="192" y="102">no</text><text class="s" x="192" y="266">no</text></svg>', alt:"A release in three steps: first 3 customers, then 15, then all 60. After each of the first two steps the team watches. If all is well, it goes on. If not, an arrow leads to a box: roll back to the last version that worked.", cap:"A problem at the first step reaches 3 customers, not 60."},
      "None of this makes the code better. It makes the mistakes smaller."
    ]},
    {h:"Practice case: what the team forgot", body:[
      "**Practice case (invented): a waiting list for a class-booking system.** When someone cancels a full class, the system offers the free place to a waiting person. On Thursday, March 4, at 8:30 a.m., the team releases this as version 4.6.0. All tests have passed, and all 60 customers get it at the same time.",
      {table:[["Time","What happens"],["9:10","At a language school, a teacher is ill. The front desk cancels the whole class. Fourteen bookings disappear in one second"],["9:11","The new code sees 14 free places and offers them to nine waiting people. But the class no longer exists, so each offer is refused. The places count as free again. The code offers them again, and again, and again"],["9:20","This work fills the servers. The booking system stops for all customers. Front desks take out paper and pencils"],["9:30","The support worker, who also runs the servers, thinks the hosting company has a problem and adds more servers. They fill up too"],["10:50","The tester asks, “What did we change today?”"],["11:05","The team rolls back to version 4.5.2. That takes six minutes. The site still doesn’t work"],["1:10","The cleaning up is done. The team opens the old version to customers again"],["1:25","The system works for everyone"]]},
      "In Lesson 4, we asked you to find the missing case. This was it: **What if the center cancels the whole class?** The team had thought about one person who cancels, and even about two at the same moment. All their criteria were about waiting people. Nobody had thought about a class that disappears."
    ]},
    {h:"Why going back took two more hours", body:[
      "The old code was back in six minutes. Then why did the system need until 1:25?",
      "Because a rollback changes the **program**. It doesn’t change what the program has already done. Three things were left over.",
      {list:["**A long queue.** Hundreds of thousands of offers were still waiting to be sent. Somebody had to stop them and clear them away.","**Changed data.** Some bookings had been touched by the new version. The old one didn’t know what an “offer” was. A developer checked them one by one.","**Emails that were gone.** Nine people had received dozens of messages about a class that wasn’t happening. No rollback can bring an email back. The company wrote to each of them and apologized."]},
      {key:"A rollback is not a time machine. Before a release, ask: if we go back, what will stay changed?"},
      "Knight Capital shows the other side. Going back is safe only if you know exactly what you are going back **to**."
    ]},
    {h:"Your turn 2: go back or repair?", body:[
      {h:"Your turn 2"},
      "For each case, decide: roll back at once, turn the feature off, or keep the version and repair it later?",
      {ol:["After an update, a shop’s website can’t take payments. The old version worked an hour ago.","After an update, a new “share a photo” button crashes the app. There is a switch for this feature. The same update also closed a security hole.","After an update, one title is in the wrong font."]},
      "Our answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ol:["**Roll back at once.** The harm is large and grows every minute. You can look for the cause when customers can pay again.","**Turn the feature off.** A rollback would open the security hole again. The switch removes the problem and keeps the repair.","**Keep it, and repair it later.** A rollback has its own risks, and nobody is harmed by a font."]},
      "In a fire, first get people out. Then ask how it started. Many teams have exactly this rule for incidents: **first restore the service, then find the cause.**"
    ]},
    {h:"The review: no guilty person", body:[
      "The next day, the team meets for an **[[it-incident-review|incident review]]**. It opens with a rule: everyone did what made sense with the information they had. So the question isn’t “Who?” It is “What let this happen?”",
      {ex:"**What happened:** Version 4.6.0 tried without end to fill places in a canceled class. All customers were without the booking system from about 9:10 a.m. to 1:25 p.m.\n**Why it wasn’t found before:** We had no criterion and no test for a class canceled by the organizer.\n**Why it reached everyone:** We released to all 60 customers at once.\n**Why it took so long:** We looked at the hosting first. Nobody asked early, “What changed today?”\n**What went well:** The tester’s question. The rollback itself. Customers with a paper plan kept working.\n**What we’ll change:** 1. Add the test. 2. Limit how many offers can be sent in a minute. 3. New features go to three customers first, behind a switch. 4. On an alarm, the first question is “What changed?”", label:"Practice case (invented): the review, on one page"},
      "Nobody’s name is next to a mistake. That isn’t only kindness. If people are punished for honest mistakes, they hide them, and the next team can’t learn from them. For how to write such a report, see [[incident-report]] and {{short-reports}}.",
      "On March 16, version 4.6.1 goes to three customers. One of them cancels a whole practice class, on purpose, twice. Nothing bad happens. A week later, all customers get it. Now a canceled booking is offered to the person who has waited longest, and a canceled class is simply canceled."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**On your phone:** a friend has a new button in an app, and you don’t. You both have the same app. It is probably a staged release.","**In settings, under “About”:** the version number. Support will ask for it.","**At work:** before a big change, ask three questions. Who gets it first? How do we go back? What can’t we take back?"]}
    ]},
    {h:"Key terms", body:[{terms:["it-version-number","it-staged-release","it-rollback","it-incident-review","deploy"]}]}
   ],
   try:[
    {id:"t6u6-l6-x1", after:0, type:"mcq", q:"What made the Knight Capital problem worse during the morning?", options:[
      {t:"The team turned off all eight servers too early", why:"The servers kept trading. That was the problem."},
      {t:"They took the new code off the seven good servers", ok:true, why:"After that, the old function could also run on those seven. They went back without knowing what was in the old state."},
      {t:"They copied the new code to the eighth server", why:"That would probably have helped. The missing copy was the beginning of the problem."},
      {t:"They sent 97 emails to their customers by mistake", why:"The 97 emails were automatic messages inside the company, before the market opened."}]},
    {id:"t6u6-l6-x2", after:1, type:"order", q:"Put these versions of one program in order, from the oldest to the newest.", items:[
      {t:"2.0.9", why:"The first two numbers are the lowest: 2 and 0."},
      {t:"2.1.0", why:"The second number has gone up, so the third starts again at 0."},
      {t:"2.9.0", why:"9 is more than 1, so this is a later version with new features."},
      {t:"2.10.0", why:"The parts are whole numbers. 10 is more than 9."},
      {t:"2.10.1", why:"This is a repair of 2.10.0."},
      {t:"3.0.0", why:"The first number has changed, so this is a big change."}]},
    {id:"t6u6-l6-x3", after:5, type:"order", q:"In the practice case, what happened inside the booking system on the day of the release? Put the steps in order.", items:[
      {t:"A front desk cancels a whole class", why:"This is an ordinary event that nobody had tested."},
      {t:"The code sees 14 free places", why:"It counts places, and it doesn’t ask why they are free."},
      {t:"It sends offers for a class that no longer exists", why:"The mistake begins here."},
      {t:"The offers are refused, and the places count as free again", why:"The program is now back where it started, and that makes a loop."},
      {t:"The repeated work fills the servers", why:"A small mistake that repeats without a limit becomes a big one."},
      {t:"No customer can use the booking system", why:"All customers share the same servers, so all of them feel it."}]},
    {id:"t6u6-l6-x4", after:6, type:"sort", q:"The team goes back to the old version. What does this bring back, and what doesn’t it change?", buckets:["The rollback brings this back","The rollback doesn’t change this"], items:[
      {t:"The old booking page", b:0, why:"The page is part of the program."},
      {t:"Emails that people have already received", b:1, why:"They are in other people’s mailboxes."},
      {t:"The old way of sorting a class list", b:0, why:"This is a rule in the code."},
      {t:"Bookings that the new version saved in a wrong form", b:1, why:"The data stays as it is. Somebody must check and repair it."},
      {t:"Money that was charged twice", b:1, why:"It must be paid back in a separate step."},
      {t:"A menu that the new version had moved", b:0, why:"The menu belongs to the program, so it returns to its old place."}]},
    {id:"t6u6-l6-x5", after:4, type:"number", q:"A new version has a mistake that affects 1 in 5 customers. The team releases it to 15 of its 60 customers first and finds the mistake there. About how many customers were spared, compared with a release to all 60?", answer:9, tol:0, unit:"customers", why:"With all 60: 60 ÷ 5 = 12 customers have the problem. With 15: 15 ÷ 5 = 3. 12 − 3 = **9 customers** never met it.", wrongs:[{v:45, tol:0, why:"45 customers didn’t get the new version, but most of them would not have had the problem."},{v:12, tol:0, why:"12 is the number with a release to all 60. Take away the 3 who met it anyway."},{v:3, tol:0, why:"Three customers did meet the mistake. The question asks who was spared."}], hint2:"Work out one fifth of 60 and one fifth of 15."},
    {id:"t6u6-l6-x6", after:9, type:"spot", q:"Tap the sentences that don’t belong in a good incident review.", ask:"doesn’t belong in a good incident review", parts:[
      {t:"The site was down from 9:10 a.m. to 1:25 p.m.", flag:false, why:"Exact times help everybody to understand the event."},
      " ",{t:"The developer should have been more careful.", flag:true, why:"It blames a person and changes nothing. What would have caught the mistake?"},
      " ",{t:"We had no test for a class canceled by the organizer.", flag:false, why:"This is a cause that the team can remove."},
      " ",{t:"Everyone promises to pay more attention.", flag:true, why:"A promise isn’t a change. Tired people forget. Tests don’t."},
      " ",{t:"New features will go to three customers first.", flag:false, why:"This is a clear change that makes the next mistake smaller."},
      " ",{t:"The language school should have warned us before it canceled the class.", flag:true, why:"Canceling a class is a normal thing to do. The software must be ready for it."}]},
    {id:"t6u6-l6-x7", after:9, type:"explain", q:"You work for one of the 60 customers. Your director asks, “They went back to the old version in six minutes. Why was our booking system down for four hours?” Explain it without technical words.", size:"4–5 sentences", model:"Going back was quick, but it came late. For almost two hours, the team looked in the wrong place. When the old version was back, there was still a mess to clean up. Imagine a machine that has thrown thousands of letters on the floor: a new machine doesn’t pick them up. The team had to clear them away and check that every booking was right before people could use it again.", points:["Says that finding the cause took time","Says that going back doesn’t clean up what was already done","Uses a comparison or plain words","Blames nobody"]}
   ],
   apply:{intro:"Plan a safe change of your own. It can be a new system at work, or a new phone for a grandparent.",
    tasks:[
     {t:"Write a one-page change plan", how:[
       "Choose a change that affects several people. Use roles, not names.",
       "**First step:** who gets it first, and why them? How long will you watch?",
       "**Stop sign:** what exactly would make you stop? Use a number or a clear event.",
       "**Way back:** what do you keep, so that you can return? For how long?",
       "**No way back:** what can’t be undone, such as messages, money or deleted files? How will you handle it?",
       "**Strange day:** name one unusual event, and say what would happen."],
      write:"The change: … First step: … We watch for: … We stop if: … Way back: … Can’t be undone: … Strange day: …"}],
    proof:"A plan with a small first step, a clear stop sign, a way back, and at least one thing that can’t be undone."},
   read:[{book:"ics", where:"Chapter 9, Section 9.2 “Software Engineering Process”", note:"Releasing and maintaining software as part of the process."}],
   sources:[
    {t:"US Securities and Exchange Commission (October 16, 2013), order in the case of Knight Capital Americas LLC (copy of the order)", url:"https://contracts.justia.com/companies/kcg-holdings-inc-18985/contract/555902"},
    {t:"US Securities and Exchange Commission (2013), press release 2013-222: SEC charges Knight Capital with violation of the market access rule", url:"https://www.sec.gov/news/press-release/2013-222"},
    {t:"Semantic Versioning 2.0.0", url:"https://semver.org/"},
    {t:"Google (2016), Site Reliability Engineering, Chapter 15 “Postmortem Culture: Learning from Failure”", url:"https://sre.google/sre-book/postmortem-culture/"},
    {t:"Google (2016), Site Reliability Engineering, Chapter 8 “Release Engineering”", url:"https://sre.google/sre-book/release-engineering/"}
   ]
  }
  ,
  /* ===================== LESSON 7 · Open source ===================== */
  {id:"t6u6-l7", title:"Open source: who maintains the internet?", minutes:55,
   hook:{q:"In March 2024, a programmer noticed that signing in to his test computer took about half a second longer than usual. What had he found?", options:["A dying hard disk","A secret door in software used around the world","A slow internet connection","A mistake in his own password"], answer:1,
     reveal:"**A secret door.** Someone had hidden it in a small free program that many systems depend on. It was found before it reached most of them, because one person was curious about half a second. This lesson is about the free software beneath almost everything you use, and about the people who look after it."},
   goals:[
     "Explain what open source means, and what it doesn’t mean",
     "Describe how one product stands on many small projects",
     "Compare two real cases, Heartbleed and XZ Utils",
     "Name useful ways to support the software that you depend on"
   ],
   learn:[
    {h:"Half a second", body:[
      {lead:"Andres Freund is a software developer. In March 2024, he was testing the speed of a database, and something disturbed his measurements."},
      "Signing in to his test computer over the network used too much of the processor’s time. A failed sign-in had needed about 0.3 seconds. Now it needed about 0.8. Most people would never see this, and most who saw it would shrug.",
      "Freund followed the trail for some time. It led to a small tool called XZ Utils, which makes files smaller. Two new versions, 5.6.0 and 5.6.1, contained hidden code. It could have let an attacker into computers through the front door that administrators use.",
      "On March 29, he wrote to a public security mailing list. Within hours, the makers of Linux systems were warning their users. The US cybersecurity agency CISA told people to go back to an earlier, safe version. You know that word from Lesson 6: a rollback. The bad versions had reached mostly test editions of Linux, and not yet the many servers that use the stable ones.",
      "How did hidden code get into a tool that everyone could read? To answer that, you need to know how such tools are made."
    ]},
    {h:"What open source means", body:[
      "Most cooks keep a famous recipe secret. Others print it: here is the recipe, cook it, change it, sell the cake. The second kind is **[[it-open-source|open source]]**.",
      "Open source software comes with its [[source-code|source code]] and a license. The license allows anyone to use the software, read the code, change it and pass it on. The Open Source Initiative, a nonprofit organization, keeps a definition with ten points.",
      {table:[["Open source means","It doesn’t mean"],["Anyone may read and change the code","Anyone may change the **original**. A few people decide what goes in"],["Free to use, also for a business","Without rules. Every license has conditions, for example that you keep the authors’ names"],["Many people **can** check it","Many people **do** check it"],["You may ask for help","Somebody is paid to answer you"]]},
      "The opposite is *closed* or *proprietary* software: you may use it, but the code is secret. Both kinds can be good or bad, safe or unsafe. For the licenses themselves, see {{software-licenses}}."
    ]},
    {h:"What a product stands on", body:[
      "**Practice case (invented): a class-booking system** made by a company of seven people. How can seven people build all of it? They didn’t. They built the top of it.",
      {fig:'<svg viewBox="0 0 340 350"><rect class="d-rose" x="110" y="8" width="120" height="50" rx="8" stroke-width="2"/><text x="170" y="30" text-anchor="middle">Booking system</text><text class="s" x="170" y="47" text-anchor="middle">7 people</text><rect class="d-gold" x="70" y="70" width="200" height="50" rx="8" stroke-width="2"/><text x="170" y="91" text-anchor="middle">Web tools, calendar, email</text><text class="s" x="170" y="109" text-anchor="middle">many small packages</text><rect class="d-gold" x="50" y="132" width="240" height="50" rx="8" stroke-width="2"/><text x="170" y="153" text-anchor="middle">Programming language</text><text class="s" x="170" y="171" text-anchor="middle">companies and volunteers</text><rect class="d-lup" x="30" y="194" width="280" height="50" rx="8" stroke-width="2"/><text x="170" y="215" text-anchor="middle">Database and web server</text><text class="s" x="170" y="233" text-anchor="middle">companies and volunteers</text><rect class="d-sage" x="10" y="256" width="320" height="58" rx="8" stroke-width="2"/><text x="170" y="277" text-anchor="middle">Linux and small tools</text><text class="s" x="170" y="296" text-anchor="middle">encryption, file compression, clocks…</text><text class="s" x="170" y="338" text-anchor="middle">Some of these have one or two maintainers.</text></svg>', alt:"A pile that gets wider toward the bottom. At the top is a booking system, made by 7 people. Under it are web tools, calendar and email packages; then a programming language; then a database and web server; and at the bottom Linux and small tools for encryption, file compression and clocks. Some of these have only one or two maintainers.", cap:"The part you see is the smallest part."},
      "Every box is a [[dependency]]: something the box above needs in order to work. Each dependency has its own dependencies. In this invented case, the booking system uses 38 packages directly. With everything beneath them, there are more than 600.",
      "Almost all of it is open source, and most business software today is built this way. Without it, each company would have to invent the clock, the lock and the envelope again. In a 2024 working paper from Harvard Business School, researchers estimated that companies would have to spend about 3.5 times as much on software if open source didn’t exist. It is an estimate, and it depends on their assumptions. It shows the scale."
    ]},
    {h:"The maintainers", body:[
      "A **[[it-maintainer|maintainer]]** looks after an open source project. Maintainers read other people’s suggestions, decide what goes in, repair bugs, publish new versions and answer questions, often from people who are angry.",
      "Some are employees of large companies, which pay them because they need the software. Some are supported by foundations. Many do it in the evening, for nothing. A tool may have been written by one person for fun 15 years ago, and now thousands of companies depend on it. That person still has one pair of hands, a job and perhaps a baby."
    ]},
    {h:"Two cases", body:[
      "**Heartbleed, April 2014.** OpenSSL is a tool that keeps connections secret, for example when you type a password on a website. A small mistake had been in it for about two years. A visitor could say, “Please repeat this one word. It has 500 letters.” The program didn’t check the length. It sent back the one word, and then whatever came next in its memory. That could be passwords, or the secret keys of the website. Servers all over the world had to be updated, and many people had to change their passwords.",
      "Then people asked who made OpenSSL. According to *MIT Technology Review*, eleven volunteers did much of the work, and one person was employed full-time. The project had received $2,000 in donations in the year before. Some of the richest companies in the world used it every second. After Heartbleed, a group of them promised more than $3 million for projects like this.",
      "**XZ Utils, 2024.** This was not a mistake. It was patience. The tool had one tired volunteer maintainer. Over more than two years, a stranger under the name “Jia Tan” sent useful improvements and became a trusted helper. Other accounts pressed the maintainer to accept more help. In the end, the stranger had the right to publish new versions, and used it to hide the secret door. Who was behind the name isn’t publicly known.",
      {table:[["","Heartbleed","XZ Utils"],["Cause","An honest mistake","A planned deception"],["Weak point","Too few people to check important code","One tired person, under pressure"],["Found by","Security researchers, two groups at about the same time","One developer who followed a strange delay"],["How open code helped","Everyone could see and check the repair","He could read the code and prove what it did"]]}
    ]},
    {h:"Your turn 1: is open source safe?", body:[
      {h:"Your turn 1"},
      "Two colleagues argue at lunch.",
      {list:["**Colleague A:** “Open source is safe, because everybody can read the code.”","**Colleague B:** “It’s dangerous, because any stranger can change it. We should only buy software.”"]},
      "What is right in each view, and what is missing? Write two or three sentences for each. A possible answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"**To Colleague A:** Yes, anyone can read it, and that helped with XZ. But someone has to do it. With Heartbleed, the mistake was in public for about two years.\n\n**To Colleague B:** A stranger can suggest a change, but a maintainer decides. XZ shows that this trust can be abused. But the software we buy contains open source as well, and we usually can’t see which parts. So we need to ask about it in both cases.", label:"Model answer"},
      "A better question than “open or closed?” is: **who looks after it, and what happens when a problem is found?** Unit 5 continues with this question from the side of security."
    ]},
    {h:"Your turn 2: which package worries you?", body:[
      {h:"Your turn 2"},
      "Here is an invented example. The team behind the booking system wants to know if the packages it depends on are healthy. A developer looks at three. Which one worries you most, and what could the team do?",
      {table:[["Package","What the developer sees"],["A: calendar","Last new version two weeks ago. Nine maintainers. Clear answers to questions"],["B: PDF tickets","Last version four years ago. One maintainer. Last message: “Sorry everyone, no time this year.” 212 open questions"],["C: date names","Last version three years ago. Two maintainers. Six small functions. No open bugs"]]}
    ]},
    {h:"Check Your turn 2", body:[
      "**B.** One person, no time, and many open questions. PDF files are also complicated, and mistakes there can be dangerous.",
      "**C** is old too, but “old” isn’t “sick”. A small tool with nothing left to repair can be finished, like a good hammer.",
      "What can the team do about B? It can look for a healthier package. It can offer time or money: repair two bugs, or pay for a few days of work. What it shouldn’t do is write “When will this finally be fixed???” The maintainer owes them nothing. The license says so, too: such software comes without a guarantee."
    ]},
    {h:"How anyone can help", body:[
      {table:[["You are…","You can…"],["A user","Say thank you. Write a good bug report (Lesson 5). Install updates"],["Someone who speaks another language","Translate a program or its help pages. Many projects ask for this"],["Someone who writes clearly","Improve instructions. This is one of the most wanted kinds of help"],["A company","Know what you use. Pay for some of it. Let employees repair things during working hours"],["A government or foundation","Pay for projects that many people depend on, before the next emergency"]]},
      "You don’t need to write code. Many maintainers say that kind, exact messages are rarer than code."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**On your phone:** in *Settings*, look for “Legal information” or “Open source licenses”. You’ll find a very long list of names.","**In your browser:** Firefox is open source, and Chrome and Edge are built on an open source project called Chromium.","**In the news:** when “a flaw in a widely used component” is reported, you now know why so many companies are affected on the same day."]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["People think…","In fact…"],["Open source is only for hobby programmers","Banks, hospitals, phones and space missions use it"],["Free means that nobody pays for the work","Somebody always pays: with money, or with evenings"],["Anyone can put code into Linux","Anyone can offer it. Maintainers check it and often say no"],["After XZ Utils, open source is finished","The case showed a weak point, and also that open code can be checked by outsiders"]]}
    ]},
    {h:"Key terms", body:[{terms:["it-open-source","it-maintainer","dependency","software-licence"]}]}
   ],
   try:[
    {id:"t6u6-l7-x1", after:1, type:"sort", q:"True or false for open source software?", buckets:["True","False"], items:[
      {t:"A company may use it to earn money", b:0, why:"The licenses allow business use."},
      {t:"There are no rules about what you can do with it", b:1, why:"Each license has conditions, such as keeping the authors’ names."},
      {t:"You can read its source code", b:0, why:"This is part of the definition."},
      {t:"Your changes appear in the original as soon as you save them", b:1, why:"You change your own copy. A maintainer decides about the original."},
      {t:"The maintainer must repair any bug that you report", b:1, why:"Nobody has promised you that. It is a gift, not a service contract."},
      {t:"You may pass on a changed copy, under the license’s conditions", b:0, why:"This is one of the main freedoms."}]},
    {id:"t6u6-l7-x2", after:2, type:"mcq", q:"A flaw is found in a small tool at the bottom of the pile. Why are so many different products affected on one day?", options:[
      {t:"Attackers choose their victims from one long list", why:"Attackers come later. The products are affected because of what they contain."},
      {t:"All these products were written by the same programmers", why:"They were written by different people who used the same ready-made part."},
      {t:"They all contain or use the same small tool", ok:true, why:"One dependency can be beneath thousands of products, often without their owners knowing it."},
      {t:"Open source products must be updated on the same day by law", why:"There is no such general rule."}]},
    {id:"t6u6-l7-x3", after:4, type:"mcq", q:"What is the most important difference between Heartbleed and XZ Utils?", options:[
      {t:"One was an honest mistake, and the other was hidden on purpose", ok:true, why:"So they need different protection: more people who check, and more care about who is trusted."},
      {t:"One was in open source software, and the other was in closed software", why:"Both were in open source projects."},
      {t:"One was dangerous, and the other was only a little slow", why:"Both were very dangerous. The slow sign-in was only the sign of the second one."},
      {t:"One was found by a user, and the other was never found", why:"Both were found. That is why we can tell the stories."}]},
    {id:"t6u6-l7-x4", after:4, type:"match", q:"Match each protection with the danger that it makes smaller.", pairs:[
      ["Two maintainers must agree before a new version is published","One person misuses the right to publish","XZ Utils shows why this matters."],
      ["Money for a few paid, full-time developers","Nobody has time to check important code","OpenSSL had one full-time employee before Heartbleed."],
      ["A list of all the packages inside your product","You don’t know whether a new flaw affects you","With a list, the answer takes minutes."],
      ["Going back to an earlier version","A bad version is already installed","This was the first advice in the XZ case."]]},
    {id:"t6u6-l7-x5", after:3, type:"spot", q:"A user writes to a maintainer. Tap the parts that make the maintainer’s evening worse.", ask:"makes the maintainer’s evening worse", parts:[
      {t:"Thank you for this tool. Our library uses it every day.", flag:false, why:"This is true, short and kind."},
      " ",{t:"Files with Greek names open as an empty page. Steps are below.", flag:false, why:"This is a good beginning for a bug report."},
      " ",{t:"I need this by tomorrow.", flag:true, why:"The maintainer isn’t an employee of the library."},
      " ",{t:"How can such a stupid bug still exist?", flag:true, why:"It hurts, and it adds no information."},
      " ",{t:"I can test a repair on three computers.", flag:false, why:"This is a real offer of help."},
      " ",{t:"If you can’t do it, give the project to someone who can.", flag:true, why:"Pressure of this kind was part of the XZ story. Handing over a project is a serious decision."}]},
    {id:"t6u6-l7-x6", after:7, type:"mcq", q:"A package hasn’t changed for three years. What should you find out before you worry?", options:[
      {t:"Whether its logo looks modern", why:"The logo tells you nothing about the code."},
      {t:"Whether it is small and finished, or needed and abandoned", ok:true, why:"Look at open bugs, unanswered questions and messages from the maintainer."},
      {t:"Whether it was written by a famous company", why:"Companies stop projects too. The state of the project matters."},
      {t:"Whether three years is more than the average age of a package", why:"Age alone doesn’t show whether it is healthy."}]},
    {id:"t6u6-l7-x7", after:8, type:"explain", q:"Your director reads about XZ Utils and says, “From now on, we only buy software from real companies. No open source!” What would you explain?", size:"4–5 sentences", model:"The software we buy also contains open source, so we can’t really avoid it. A good question for a supplier is how they know what is inside their product, and how fast they react to a problem. In the XZ case, the hidden code was found because an outsider could read it. Closed software can have hidden problems too, and then only the maker can look. So I would ask about care and updates, not only about open or closed.", points:["Says that bought software contains open source","Says that open code can be checked by outsiders","Suggests a question for the supplier","Is polite and takes the worry seriously"]}
   ],
   apply:{intro:"Meet the invisible people behind something you use. You don’t need an account.",
    tasks:[
     {t:"Find a project and do something kind", how:[
       "Choose one program: from the license list on your phone (*Settings*, then “About” or “Legal”), or one of these: Firefox, LibreOffice, VLC, Wikipedia’s software MediaWiki.",
       "Look on its official website. Who looks after it: a company, a foundation, volunteers? How does it get money? How can people help?",
       "Write three sentences about what you found.",
       "Write a short, exact thank-you message or an offer of help. Sending it is up to you. Use no private details."],
      write:"The program: … Who looks after it: … Where the money comes from: … How people can help: … My message: …"}],
    proof:"Three facts about one project, and a message that a tired maintainer would be glad to read."},
   read:[{book:"ics", where:"Chapter 9, Section 9.1 “Software Engineering Fundamentals”", note:"Background: how large software is built from parts."}],
   sources:[
    {t:"Freund, A. (March 29, 2024), message to the oss-security mailing list", url:"https://openwall.com/lists/oss-security/2024/03/29/4"},
    {t:"US Cybersecurity and Infrastructure Security Agency (March 29, 2024), Reported Supply Chain Compromise Affecting XZ Utils, CVE-2024-3094", url:"https://www.cisa.gov/news-events/alerts/2024/03/29/reported-supply-chain-compromise-affecting-xz-utils-data-compression-library-cve-2024-3094"},
    {t:"US Cybersecurity and Infrastructure Security Agency (2024), Lessons from XZ Utils: Achieving a More Sustainable Open Source Ecosystem", url:"https://cisa.gov/news-events/news/lessons-xz-utils-achieving-more-sustainable-open-source-ecosystem"},
    {t:"US Cybersecurity and Infrastructure Security Agency, Alert TA14-098A: OpenSSL “Heartbleed” vulnerability", url:"https://www.cisa.gov/ncas/alerts/TA14-098A"},
    {t:"MIT Technology Review (April 29, 2014), on the people and money behind OpenSSL", url:"https://www.technologyreview.com/2014/04/29/172985/wheres-the-next-heartbleed-bug-lurking"},
    {t:"Hoffmann, M., Nagle, F. and Zhou, Y. (2024), The Value of Open Source Software, Harvard Business School Working Paper 24-038 (a working paper, not yet reviewed by a journal)", url:"https://www.hbs.edu/ris/Publication%20Files/24-038_51f8444f-502c-4139-8bf2-56eb4b65c58a.pdf"},
    {t:"Open Source Initiative, The Open Source Definition", url:"https://opensource.org/osd"}
   ]
  }
  ,
  /* ===================== LESSON 8 · Old systems ===================== */
  {id:"t6u6-l8", title:"Old systems, and why nobody replaces them", minutes:55,
   hook:{q:"In April 2020, the governor of a US state asked for volunteers with a rare skill. Hospitals needed help, and so did the state’s computers. Which skill did he ask for?", options:["Building websites","COBOL, a programming language from 1959","Repairing laptops","Artificial intelligence"], answer:1,
     reveal:"**COBOL.** The state’s system for unemployment payments was about 40 years old, and suddenly far more people than ever needed it. Few programmers still learn the language. In this lesson you find out why such systems are still running, why “just replace it” is dangerous advice, and what careful teams do."},
   goals:[
     "Explain what makes a system “legacy”, and why age alone isn’t the problem",
     "Name good and bad reasons for keeping an old system",
     "Compare five ways to deal with an old system",
     "Ask the right questions before anyone switches something off"
   ],
   learn:[
    {h:"A call for a rare skill", body:[
      {lead:"On April 4, 2020, Phil Murphy, the governor of New Jersey in the United States, spoke to the press about the pandemic."},
      "Shops, hotels and restaurants had closed, and millions of people had lost their jobs. In one week, 6.6 million new requests for unemployment payments were made in the country. In New Jersey, the requests went into a computer system that was about 40 years old. The governor asked for volunteers who knew COBOL, the language it was written in.",
      "Nearby Connecticut had a system of about the same age. In three weeks it received more requests than it normally handles in a year and a half, and people had to wait. The state asked retired employees to come back. Some of them were programmers who knew the old code.",
      "Many news reports blamed the old language. That is too simple. *IEEE Spectrum*, a magazine for engineers, described something wider: a sudden flood of requests, steps that people still did by hand, and systems that nobody had updated for years. COBOL itself is still at work in many banks every day.",
      "The programs did what they had been built to do. The world around them had changed, and the people who understood them had gone home."
    ]},
    {h:"What “legacy” means", body:[
      "In everyday English, a legacy is something you receive from people who came before you. In IT, a **[[it-legacy-system|legacy system]]** is an older system that is still needed but has become hard to change.",
      "Think of an old house with thick walls. It is warm, it has stood for a hundred years, and you like it. Then you want a new socket in the kitchen, and nobody knows where the wires are.",
      "Age alone doesn’t make a system “legacy”. Ask these questions instead.",
      {table:[["Question","Healthy","Worrying"],["Who understands it?","Several people, and there are notes","One person, who retires in June"],["Can we still get repairs?","The maker sends updates","The maker stopped ([[end-of-support]])"],["Can we change it safely?","There are tests","“Don’t touch it!”"],["Does it still fit our work?","Yes","People keep second lists beside it"]]},
      "By these questions, a system from 1985 may be healthy, and one from 2021 may already be legacy."
    ]},
    {h:"Why nobody replaces them", body:[
      "From outside, it looks like laziness. From inside, there are good reasons.",
      {list:["**It works.** Every month, the right amounts reach the right people. A new system would have to do this from the first day.","**It knows things that nobody wrote down.** Over the years, hundreds of small rules went into the code.","**A replacement is expensive now, and the benefit comes later.** The budget for this year always has something more urgent in it.","**Everything is connected.** Six other systems read its files at night."]},
      "And there are dangers in waiting: security holes that are no longer closed, spare parts that nobody sells, and fewer people each year who understand it. The US Government Accountability Office regularly reports on this. In 2025, it listed the 11 federal systems that most need to be modernized. The youngest was 23 years old, and the oldest was 60.",
      "People call these growing costs **[[it-technical-debt|technical debt]]**. You save time today, and you pay interest in every later change. A little debt can be sensible. Debt that nobody writes down is the problem."
    ]},
    {h:"Practice case: Rule 7", body:[
      "**Practice case (invented): the price rules of a class-booking system.** The system is modern, and it has an old corner too. The part that calculates prices was written eleven years ago by someone who has since left. It has 14 rules and no notes. A developer wants to replace it, reads the rules one by one, and stops at this one.",
      {ex:"Rule 7: if the day is Tuesday and the room is Hall 2 and the customer is number 11, subtract 4.00", label:"Practice case (invented): a line from the old price rules, in plain words"},
      "It looks like a mistake or a joke. It would be easy to press the Delete key.",
      "Asking is better. The support worker looks through nine years of messages and finds the answer. Customer 11 is a community hall. On Tuesdays, a group next door uses the shared heating, and Hall 2 gets cold. So the company and the customer had agreed on a lower price. The heating is still shared, and the promise is still valid.",
      {key:"Before you remove something strange, find out why it is there. If you can’t find out, you aren’t ready to remove it."},
      "Now the rule has a name, a reason and a note: “Cold-hall price, agreed with customer 11. Ask them before changing.”"
    ]},
    {h:"Five ways to deal with an old system", body:[
      {table:[["Way","Like…","Good when…"],["**Keep and protect**","Repairing the roof, locking the door","It works, few people need it, and it can be kept away from the internet"],["**Put a new front on it**","A new kitchen counter in front of old pipes","The inside is right, but people suffer from the screens"],["**Move it as it is**","The same furniture in a new house","The machine is dying, but the program is fine"],["**Replace piece by piece**","Renovating one room at a time while you live there","It is large and important"],["**Replace all at once**","Tearing the house down over a weekend","It is small, or the parts can’t be separated"]]},
      {fig:'<svg viewBox="0 0 340 330"><text x="62" y="18" text-anchor="middle">April</text><text x="170" y="18" text-anchor="middle">June</text><text x="278" y="18" text-anchor="middle">October</text><rect class="d-lup" x="14" y="30" width="96" height="36" rx="6" stroke-width="2"/><text class="s" x="62" y="53" text-anchor="middle">same door</text><rect class="d-lup" x="122" y="30" width="96" height="36" rx="6" stroke-width="2"/><text class="s" x="170" y="53" text-anchor="middle">same door</text><rect class="d-lup" x="230" y="30" width="96" height="36" rx="6" stroke-width="2"/><text class="s" x="278" y="53" text-anchor="middle">same door</text><rect class="d-gold" x="14" y="82" width="96" height="48" stroke-width="2"/><text class="s" x="62" y="111" text-anchor="middle">old: prices</text><rect class="d-gold" x="14" y="130" width="96" height="48" stroke-width="2"/><text class="s" x="62" y="159" text-anchor="middle">old: discounts</text><rect class="d-gold" x="14" y="178" width="96" height="48" stroke-width="2"/><text class="s" x="62" y="207" text-anchor="middle">old: bills</text><rect class="d-sage" x="122" y="82" width="96" height="48" stroke-width="2"/><text class="s" x="170" y="111" text-anchor="middle">new: prices</text><rect class="d-gold" x="122" y="130" width="96" height="48" stroke-width="2"/><text class="s" x="170" y="159" text-anchor="middle">old: discounts</text><rect class="d-gold" x="122" y="178" width="96" height="48" stroke-width="2"/><text class="s" x="170" y="207" text-anchor="middle">old: bills</text><rect class="d-sage" x="230" y="82" width="96" height="48" stroke-width="2"/><text class="s" x="278" y="111" text-anchor="middle">new: prices</text><rect class="d-sage" x="230" y="130" width="96" height="48" stroke-width="2"/><text class="s" x="278" y="159" text-anchor="middle">new: discounts</text><rect class="d-sage" x="230" y="178" width="96" height="48" stroke-width="2"/><text class="s" x="278" y="207" text-anchor="middle">new: bills</text><path class="d-ink" d="M62 66 V80 M170 66 V80 M278 66 V80" stroke-width="2"/><text class="s" x="170" y="256" text-anchor="middle">Users always come through the same door.</text><text class="s" x="170" y="276" text-anchor="middle">Behind it, one part changes at a time.</text><text class="s" x="170" y="296" text-anchor="middle">If a new part fails, only that part</text><text class="s" x="170" y="314" text-anchor="middle">goes back.</text></svg>', alt:"Replacing an old system piece by piece, shown in three columns. In April, all three parts behind the door are old: prices, discounts, bills. In June, prices are new and the other two are old. In October, all three are new. Users come through the same door all the time.", cap:"Replacing piece by piece takes longer, and each step can be undone."},
      "In our practice case, the developer chooses the fourth way for the price rules. For one month, the old and the new calculator run **side by side**. Customers get the old price. The new one calculates in the background, and a program compares the two. On the first day, they disagree 31 times. Each difference is a rule that the developer had misunderstood. After three weeks, there are no more differences, and the new part takes over."
    ]},
    {h:"When everything moves in one weekend", body:[
      "Sometimes a big move goes badly. In April 2018, TSB, a bank in the United Kingdom, moved the accounts of its customers from an old system to a new one over one weekend. Afterward, many people couldn’t reach their money online or in branches. The bank’s service wasn’t back to normal until December.",
      "In December 2022, two UK regulators fined the bank £48.65 million. They criticized how the bank had planned and managed the move, and how it had controlled the risks from an important supplier.",
      "The lesson is not “never move”. The larger the step, the more you need rehearsals, a clear stop sign and a way back. You know these from Lesson 6."
    ]},
    {h:"Your turn 1: keep, move or replace?", body:[
      {h:"Your turn 1"},
      "Choose one of the five ways for each system, and give a reason.",
      {ol:["A museum’s climate control runs on a computer from 2009. It isn’t connected to the internet. It works, and the maker still sells parts.","A city’s library uses a catalog that is 25 years old. The data is in good order. The screens are so confusing that readers give up.","A small club keeps its 80 members in a program that nobody can update. All the data fits in one table.","A hospital’s patient system is connected to 30 others and must work day and night."]},
      "Our answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ol:["**Keep and protect.** It works, it is separated from attackers, and parts exist. Write down how it works, and plan for the day when the parts are gone.","**Put a new front on it.** The problem is the screens, not the data.","**Replace all at once.** It is small. Export the table, check that all 80 people are there, and keep a copy of the old one.","**Replace piece by piece.** It is too important and too connected for one weekend."]},
      "In each case, the size of the step and the possible harm decide, not the age."
    ]},
    {h:"Your turn 2: questions before the switch", body:[
      {h:"Your turn 2"},
      "Imagine that you find a small gray computer in a cupboard at work. It is on. Nobody knows what it does. A colleague says, “Let’s turn it off and see who shouts.” Write four questions to answer first."
    ]},
    {h:"Check Your turn 2", body:[
      {ol:["What does it send, and to whom? (A look at its network connections may show it.)","Who paid for it, and when? Old bills and emails are good witnesses.","What happens only once a month or once a year? If something needs it in December, nobody will shout in May.","Is there a copy of everything on it, and can we turn it on again?"]},
      "After that, your colleague’s idea is a good last step: turn it off on a quiet morning, with a label and a date on it, and keep it for a year. The answer may be small. Perhaps the gray computer only changes the menu screen in the café. But now you know, and the soup on the screen stays right."
    ]},
    {h:"One feature, eight lessons", body:[
      "You have now followed one invented feature all the way. A customer wrote about a big red button. A developer asked what had happened the last time. The product owner put the need at the top of the list. Two people understood the word *first* differently. A tester looked for strange cases, and one got past everybody. The team went back, told the truth about it, and tried again with three customers.",
      "Most software around you was made like this: by people who talk, guess, check, and repair. When you next meet a bug, you know a better sentence than “This is terrible.” You can say what you expected, and what happened."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**At a counter:** an employee types into a green or black screen with no mouse. It may be older than they are, and very fast.","**In a letter from your bank:** “Our services won’t be available on Sunday from 2 to 6 a.m.” Something old is being moved or repaired.","**At home:** the old laptop that still runs the one program you need. Back it up, and keep it off the internet."]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["People think…","In fact…"],["Old systems are bad systems","Many are reliable. Trouble begins when nobody can change or repair them"],["COBOL caused the delays in 2020","The flood of requests, steps by hand and years without updates all played a part"],["A new system does everything the old one did","Only if someone finds and lists what the old one did, rule by rule"],["If nobody complains when you turn it off, nobody needs it","Some jobs run once a year"]]}
    ]},
    {h:"Key terms", body:[{terms:["it-legacy-system","it-technical-debt","end-of-support"]}]}
   ],
   try:[
    {id:"t6u6-l8-x1", after:0, type:"mcq", q:"What is the fairest summary of the problems in April 2020?", options:[
      {t:"COBOL is too old to calculate payments correctly", why:"COBOL programs calculate payments in many banks every day."},
      {t:"Too many requests met old systems that few people could change", ok:true, why:"The flood, the steps by hand, and the missing knowledge came together."},
      {t:"Volunteers damaged the systems when they tried to help", why:"Nothing in the reports says this."},
      {t:"People filled in their forms wrongly because they were in a hurry", why:"This may have happened sometimes. It wasn’t the main cause."}]},
    {id:"t6u6-l8-x2", after:1, type:"sort", q:"Is each sign healthy or worrying for an old system?", buckets:["Healthy","Worrying"], items:[
      {t:"Three people can explain how it works", b:0, why:"The knowledge doesn’t leave with one person."},
      {t:"The maker stopped sending security updates in 2022", b:1, why:"New holes will stay open."},
      {t:"It is 18 years old", b:0, why:"By itself, this isn’t a problem. The other questions decide."},
      {t:"Staff copy its results into a second list, because it can’t show them", b:1, why:"It no longer fits the work, and copying brings mistakes."},
      {t:"There is a note for each unusual rule", b:0, why:"The next person will know why things are as they are."},
      {t:"The password is known only to someone who left last year", b:1, why:"If it stops tonight, nobody can get in."}]},
    {id:"t6u6-l8-x3", after:3, type:"mcq", q:"The developer in the practice case can’t find any reason for Rule 9. What is the best next step?", options:[
      {t:"Delete it, because a rule without a note can’t be important", why:"Rule 7 had no note either, and it was a promise to a customer."},
      {t:"Copy it into the new system and never look at it again", why:"It is safe today, but the mystery grows older. At the very least, write down that nobody knows why it is there."},
      {t:"Check which bills it has changed, and ask the people behind them", ok:true, why:"The data shows when the rule was used, and for whom. That is the way to the reason."},
      {t:"Stop the project, because the old code is too strange", why:"One open question isn’t a reason to stop. It is a reason to look."}]},
    {id:"t6u6-l8-x4", after:4, type:"match", q:"Match each story with the way that was chosen.", pairs:[
      ["A bakery’s order program moves to a new computer and looks the same","Move it as it is","The machine changed, not the program."],
      ["Drivers get a phone app, which sends its data to the old system","Put a new front on it","The inside stays, and people see something new."],
      ["A university changes its grades system one faculty at a time","Replace piece by piece","A mistake reaches only one faculty."],
      ["An old measuring device stays in use, without an internet connection","Keep and protect","It works, and attackers can’t easily reach it."],
      ["A club imports its members into a new program on one evening","Replace all at once","The task is small enough to check in one evening."]]},
    {id:"t6u6-l8-x5", after:2, type:"number", q:"An old system costs $900 a month. A new one costs $30,000 to build and $300 a month. After how many months has the new system paid for itself?", answer:50, tol:0, unit:"months", why:"The new system saves 900 − 300 = $600 a month. 30,000 ÷ 600 = **50 months**, a little over four years. The money is only one part of the decision. Risk is the other part.", wrongs:[{v:100, tol:0, why:"You divided by 300. The saving is the difference between the two monthly costs."},{v:33.3, tol:0.5, why:"You divided by 900. The new system still costs $300 a month."}], hint2:"How much does the organization save each month?"},
    {id:"t6u6-l8-x6", after:4, type:"order", q:"Put the steps of replacing one old part in a safe order.", items:[
      {t:"List what the old part does, and the strange rules too", why:"You can’t replace what you don’t know."},
      {t:"Build the new part and test it", why:"The list from the first step tells you what to test."},
      {t:"Run old and new side by side and compare the results", why:"Users still get the old results, so differences harm nobody."},
      {t:"Let the new part do the work, and keep the old one ready", why:"There is still a way back."},
      {t:"Turn the old part off, and write down what changed", why:"This comes last, after a full cycle such as a month or a year."}]},
    {id:"t6u6-l8-x7", after:9, type:"explain", q:"A new manager says, “This system is 20 years old. Replace it by summer!” Give a polite answer with questions that should come first.", size:"4–5 sentences", model:"I understand the worry, and some parts may really need to change. Before we decide, I’d like to find out what it does and who depends on it. Does the maker still send updates, and how many people understand it? It may be enough to protect it, or to replace one part first. Could I bring you a one-page list of risks and choices in two weeks?", points:["Takes the worry seriously","Asks what the system does or who needs it","Asks about updates or knowledge","Offers more than one way","Suggests a next step"]}
   ],
   apply:{intro:"Look at one old system near you with calm eyes. It can be a program, a machine or a paper form.",
    tasks:[
     {t:"Write a health check for something old", how:[
       "Choose something old that still works: a cash register, a spreadsheet that everybody uses, a paper form, a program at home. Leave out private details.",
       "Answer four questions: Who understands it? Can it still be repaired? Can it be changed safely? Does it still fit the work?",
       "Find one strange detail, and find out why it is there. Ask someone, if you can.",
       "Choose one of the five ways, and write two sentences for a boss or a family member who isn’t technical."],
      write:"The system: … Who understands it: … Repairs: … Changes: … Fit: … A strange detail and its reason: … My recommendation: …"}],
    proof:"A short health check with four answers, the reason for one strange detail, and a recommendation in plain words."},
   read:[{book:"ofis", where:"Chapter 4, Section 4.1 “Systems Analysis and Design for Application Development”", note:"How organizations study an existing system before they change it."}],
   sources:[
    {t:"IEEE Spectrum (April 10, 2020), COBOL Programmers Answer Call for Unemployment Benefits Systems", url:"https://spectrum.ieee.org/cobol-programmers-answer-call-unemployment-benefits-systems"},
    {t:"CNBC (April 6, 2020), New Jersey needs volunteers who know COBOL", url:"https://www.cnbc.com/2020/04/06/new-jersey-seeks-cobol-programmers-to-fix-unemployment-system.html"},
    {t:"US Government Accountability Office (July 2025), Agencies Need to Plan for Modernizing Critical Decades-Old Legacy Systems, GAO-25-107795", url:"https://www.gao.gov/products/gao-25-107795"},
    {t:"UK Financial Conduct Authority (December 2022), TSB fined £48.65m for operational resilience failings", url:"https://www.fca.org.uk/news/press-releases/tsb-fined-48m-operational-resilience-failings"},
    {t:"Bank of England (December 2022), TSB fined for operational resilience failings", url:"https://www.bankofengland.co.uk/news/2022/december/tsb-fined-for-operational-resilience-failings"}
   ]
  }
  ],
  bank:[
    /* L1 */
    {id:"t6u6-q01", lesson:"t6u6-l1", level:1, q:"What is a release?", options:[
      {t:"The day when a team starts to write the code", why:"That is the build step. A release comes after building and testing."},
      {t:"The moment when a new version is given to users", ok:true, why:"From then on, real people meet the new version."},
      {t:"A document that lists everything a customer wants", why:"That would be a list of requirements."},
      {t:"A meeting where a customer signs the contract", why:"A contract may start a project. It doesn’t put software into people’s hands."}]},
    {id:"t6u6-q02", lesson:"t6u6-l1", level:1, q:"Why does the picture of the life cycle have an arrow from “Look after it” back to “Understand”?", options:[
      {t:"Every project fails the first time and must be repeated", why:"Many releases work well. Even then, the team learns something new."},
      {t:"Teams must ask for permission again after a release", why:"The arrow is about learning, not about permission."},
      {t:"Real use shows the team new things about the problem", ok:true, why:"People use software in ways nobody planned, and that starts the next trip around the path."},
      {t:"The code has to be written again after each release", why:"Most code stays. Teams change parts of it."}]},
    {id:"t6u6-q03", lesson:"t6u6-l1", level:2, q:"A museum guide writes, “Visitors get lost on floor 2 and miss the last tour. Please add a chatbot.” What is the need?", options:[
      {t:"Visitors can’t find their way in time for the tour", ok:true, why:"This is the problem in people’s day. A chatbot is only one possible answer."},
      {t:"The museum should add a chatbot to its website", why:"This is the solution that the guide thought of first."},
      {t:"The guide wants the museum to look more modern", why:"Nothing in the message says so. Guessing at motives doesn’t help."},
      {t:"Floor 2 should have fewer rooms and shorter tours", why:"These are two more solutions, and the need comes first."}]},
    {id:"t6u6-q04", lesson:"t6u6-l1", level:2, q:"Which mistake is the cheapest to put right?", options:[
      {t:"A missing button that users report after the release", why:"Code, tests and a new release are needed, and users have already had trouble."},
      {t:"A wrong price rule that a tester finds in the finished code", why:"This is better than after the release, but code must still be changed."},
      {t:"A slow page that appears when thousands of people arrive", why:"This is one of the most expensive moments to find a problem."},
      {t:"A misunderstood word that comes out in the first call", ok:true, why:"One sentence changes, and nothing has been built on it yet."}]},
    {id:"t6u6-q05", lesson:"t6u6-l1", level:3, q:"A city’s parking app works exactly as planned. Six months later, complaints arrive: a new bridge has changed the parking zones, and the app shows the old ones. Which step was neglected?", options:[
      {t:"Looking after the software", ok:true, why:"The world around the app changed. Somebody has to notice and update it."},
      {t:"Testing before the release", why:"The bridge wasn’t there yet. No test could have found the wrong zones."},
      {t:"Understanding the need", why:"People still need to know where they can park. That was understood correctly."},
      {t:"Writing the code", why:"The code did what it was meant to do. Its information grew old."}]},
    {id:"t6u6-q06", lesson:"t6u6-l1", level:3, q:"GAO found that HealthCare.gov’s final readiness review was moved from March to September 2013. The site opened on October 1. Why did this matter?", options:[
      {t:"Reviews in September are usually less strict than reviews in March", why:"There is no reason to think so. The problem is the time that was left."},
      {t:"The later review made the website itself slower for visitors", why:"A review doesn’t slow a site down. It shows problems that are already there."},
      {t:"The law did not allow any review after the summer", why:"The reports don’t say this."},
      {t:"Problems found then could hardly be fixed before the opening", ok:true, why:"A check is useful only if there is still time to act on it."}]}
    ,
    /* L2 */
    {id:"t6u6-q07", lesson:"t6u6-l2", level:1, q:"What is the main job of a product owner?", options:[
      {t:"To decide what the team builds next, and why", ok:true, why:"The product owner listens to users and the team, and then chooses what comes first."},
      {t:"To write the most difficult parts of the code", why:"That is a developer’s work."},
      {t:"To own the company and pay the salaries of the team", why:"“Owner” here means responsible for the product, not for the company."},
      {t:"To repair the servers when they stop at night", why:"That is operations."}]},
    {id:"t6u6-q08", lesson:"t6u6-l2", level:1, q:"Which question belongs most clearly to operations?", options:[
      {t:"“Which of these two ideas would help more customers?”", why:"This is the product owner’s question."},
      {t:"“Should this button say ‘Send’ or ‘Save’?”", why:"This is the designer’s question."},
      {t:"“What happens to the system at 3 a.m. when nobody is awake?”", ok:true, why:"Operations keeps the system running, also when the office is dark."},
      {t:"“Can this function be split into two smaller ones?”", why:"This is a developer’s question about the code."}]},
    {id:"t6u6-q09", lesson:"t6u6-l2", level:2, q:"A new employee at a company that makes a recipe app wants to know if a “print” button is planned. Whom should the employee ask?", options:[
      {t:"The tester, who knows which parts don’t work", why:"The tester knows the state of today’s app. Plans are decided by someone else."},
      {t:"The product owner, who decides what comes next", ok:true, why:"“Is it planned?” is a question about what will be built."},
      {t:"The developer, who knows if it can be built", why:"“Can it be built?” is a different question from “Will it be?”"},
      {t:"The designer, who would draw the button", why:"The designer can say how it might look, but not whether it is planned."}]},
    {id:"t6u6-q10", lesson:"t6u6-l2", level:2, q:"Three people from the same bakery write to a software company with three different wishes. What should the bakery change?", options:[
      {t:"Send the wishes to three different people in the company", why:"Then the company has three half-stories, and nobody sees the conflict."},
      {t:"Ask the software company to choose the best wish", why:"The company doesn’t know which one matters most in the bakery."},
      {t:"Wait until all the wishes have become urgent", why:"Waiting makes the choices harder, and nothing gets clearer."},
      {t:"Let one person collect the wishes and put them in order", ok:true, why:"Then the software company gets one clear message, with priorities."}]},
    {id:"t6u6-q11", lesson:"t6u6-l2", level:3, q:"A two-person company makes a tax app. One person writes the code, and the other answers customers. They can’t afford a tester. What is the best cheap improvement?", options:[
      {t:"The developer tests each change twice, on two different days", why:"This helps a little. The developer may still miss the same cases both times."},
      {t:"They tell customers that small mistakes are possible", why:"Honest, but in a tax app the mistakes can cost customers money."},
      {t:"The other person tries each change, using cases that customers have called about", ok:true, why:"This is a second pair of eyes, and this person knows which strange cases really happen."},
      {t:"They release changes only once a year, in one large package", why:"Then many changes meet users at once, and causes are harder to find."}]},
    {id:"t6u6-q12", lesson:"t6u6-l2", level:3, q:"A product owner writes, “Use a second database for the photos, and finish by Friday.” The developers are annoyed. Which two decisions did the product owner take from them?", options:[
      {t:"Who the users are, and why they need photos", why:"These are the product owner’s questions."},
      {t:"How to build it, and how long it takes", ok:true, why:"The choice of database is a “how” question, and the people who do the work should estimate it."},
      {t:"Which feature comes first, and which comes later", why:"The order is the product owner’s decision."},
      {t:"What the photos look like, and where they appear", why:"These are design questions. The message doesn’t mention them."}]}
    ,
    /* L3 */
    {id:"t6u6-q13", lesson:"t6u6-l3", level:1, q:"What is a backlog?", options:[
      {t:"A record of mistakes that the team made last year", why:"That may be a bug list or a report. A backlog looks forward."},
      {t:"A list of possible work, with the most important on top", ok:true, why:"The team takes work from the top, and the order can change."},
      {t:"A contract that lists every feature the customer will get", why:"A backlog isn’t a promise. Cards can move or disappear."},
      {t:"The work that is late and must be finished on the weekend", why:"In everyday English, “backlog” can mean late work. In agile teams, it means the ordered list."}]},
    {id:"t6u6-q14", lesson:"t6u6-l3", level:1, q:"How long is a sprint in Scrum?", options:[
      {t:"A fixed period of one month or less", ok:true, why:"Many teams choose two weeks. The length stays the same, so people can plan."},
      {t:"As long as the biggest task needs", why:"The time is fixed. A task that is too big is cut into smaller ones."},
      {t:"One day, with a meeting at the end", why:"The daily meeting is one part of a sprint."},
      {t:"From the first idea to the final release", why:"A project usually has many sprints."}]},
    {id:"t6u6-q15", lesson:"t6u6-l3", level:2, q:"At the end of a sprint, a team has six features. Each is about 80% finished. What is the main problem?", options:[
      {t:"Six features are too few for a period of two weeks", why:"The number depends on their size. One finished feature could be a good result."},
      {t:"Each developer should have worked on all six of them", why:"That would probably leave even more things unfinished."},
      {t:"The team should make its next sprint two weeks longer", why:"A longer sprint delays the feedback. Doing fewer things at a time helps more."},
      {t:"Nothing can be shown to users, so nobody learns anything", ok:true, why:"Finished parts bring feedback. Half-finished parts bring none."}]},
    {id:"t6u6-q16", lesson:"t6u6-l3", level:2, q:"A choir plans its summer concert with a board. Which card should be at the top of the list in March?", options:[
      {t:"Choose the color of the flowers", why:"This can be changed on the last day."},
      {t:"Design a new choir T-shirt", why:"The concert works without it."},
      {t:"Reserve the hall for the evening", ok:true, why:"Without a hall there is no concert, and halls are booked early. Other cards depend on it."},
      {t:"Write thank-you cards for the helpers", why:"This is kind, and it belongs to the week after the concert."}]},
    {id:"t6u6-q17", lesson:"t6u6-l3", level:3, q:"A city builds a system that must switch 40 offices to a new emergency number on one night. A consultant says, “Be agile: no plan, just start.” What is the best answer?", options:[
      {t:"“Agreed. Plans only slow a team down in a case like this.”", why:"Forty offices must act together, so they need a detailed plan. Agile teams plan too."},
      {t:"“We need a firm plan for that night, and we can still test parts early.”", ok:true, why:"The date and the danger ask for a plan. Early tests with one or two offices bring the benefit of feedback."},
      {t:"“Agile work is only for games and small apps, never for a city.”", why:"Public services use small steps and feedback too. It depends on the risk, not on the owner."},
      {t:"“Let’s switch one office each month, so that no plan is needed.”", why:"People would have two emergency numbers for years. That is dangerous."}]},
    {id:"t6u6-q18", lesson:"t6u6-l3", level:3, q:"HealthCare.gov’s repair team kept one list of problems in strict order. Why does one list help more than five lists from five companies?", options:[
      {t:"One list is shorter, so there are fewer problems to repair", why:"The number of problems is the same. The order becomes visible."},
      {t:"A single list can be kept secret more easily", why:"The repair worked because problems were shared openly."},
      {t:"With one list, each company can work on its favorite problem", why:"This is what five lists would lead to."},
      {t:"Everyone sees what matters most, and works on that first", ok:true, why:"With five lists, each group has its own “first”, and the most harmful problem may wait."}]}
    ,
    /* L4 */
    {id:"t6u6-q19", lesson:"t6u6-l4", level:1, q:"Which three things does a user story name?", options:[
      {t:"A price, a date and a developer", why:"These belong to a plan or a contract."},
      {t:"A person, a goal and a reason", ok:true, why:"As a… I want to… so that…"},
      {t:"A screen, a color and a button", why:"These are design details. The story leaves them open."},
      {t:"A bug, a cause and a repair", why:"These belong to a bug report and its solution."}]},
    {id:"t6u6-q20", lesson:"t6u6-l4", level:1, q:"What are acceptance criteria for?", options:[
      {t:"They show when a piece of work is finished", ok:true, why:"Each one can be checked with yes or no, so people don’t have to argue about it."},
      {t:"They decide who is accepted as a new member of the team", why:"The word “acceptance” is about the work, not about people."},
      {t:"They explain how the code should be written", why:"The criteria describe results. The developers choose the way."},
      {t:"They list the reasons why a customer wants a feature", why:"The reason is in the story, after “so that”."}]},
    {id:"t6u6-q21", lesson:"t6u6-l4", level:2, q:"“The ticket page must work for tourists.” Which version can be tested?", options:[
      {t:"The ticket page must be very easy for tourists from all countries", why:"“Very easy” still means something different to each person."},
      {t:"The ticket page must have a modern design that tourists enjoy", why:"“Modern” and “enjoy” can’t be checked with yes or no."},
      {t:"The ticket page must give tourists a good first impression", why:"This is a wish. How would you test it on Monday?"},
      {t:"A visitor can buy a ticket in English or Spanish without an account", ok:true, why:"You try it in both languages, without an account. It works or it doesn’t."}]},
    {id:"t6u6-q22", lesson:"t6u6-l4", level:2, q:"A team must build online ordering for a flower shop. Which first piece is a slice, not a layer?", options:[
      {t:"The full list of 400 flowers in a database", why:"This is one layer. Customers can’t do anything with it."},
      {t:"The drawings for all 25 screens of the shop", why:"Drawings are useful, but nobody can order from them."},
      {t:"Customers can order one bouquet and pay at the shop", ok:true, why:"It is small, and a real customer can use it from beginning to end."},
      {t:"The connection to three payment companies", why:"This is a technical layer, and without orders there is nothing to pay for."}]},
    {id:"t6u6-q23", lesson:"t6u6-l4", level:3, q:"“As a manager, I want a daily report of all staff messages, so that I have a daily report.” What should the team do first?", options:[
      {t:"Build it quickly, because the story follows the pattern", why:"The pattern is there, but the reason only repeats the wish."},
      {t:"Ask what problem the report would solve", ok:true, why:"The missing reason hides the need. Reading everyone’s messages may also be a privacy problem, and there may be a better answer."},
      {t:"Change “daily” to “weekly” to save some work", why:"The team would be changing the size of something that nobody has explained."},
      {t:"Add criteria about the length of the report", why:"Details don’t help while the purpose is unknown."}]},
    {id:"t6u6-q24", lesson:"t6u6-l4", level:3, q:"A story for a hotel says, “Done when: a guest can cancel a booking and gets the money back.” Which question about a strange day is the most useful?", options:[
      {t:"What if the guest cancels after the arrival day?", ok:true, why:"The criterion doesn’t say, and the answer costs money. The hotel must decide before anyone writes code."},
      {t:"What if the guest thinks the button should be green?", why:"This is a design detail. It doesn’t change what happens."},
      {t:"What if the hotel changes its name in ten years?", why:"This is possible, but it isn’t about canceling a booking."},
      {t:"What if the guest books a room and is happy with it?", why:"That is the normal day, and nothing is canceled."}]}
    ,
    /* L5 */
    {id:"t6u6-q25", lesson:"t6u6-l5", level:1, q:"Which two lines are the heart of a bug report?", options:[
      {t:"Who made the mistake, and when they made it", why:"A report describes a problem. It doesn’t look for a guilty person."},
      {t:"How angry the user is, and what they will do next", why:"Feelings are real, but they don’t help anyone repeat the problem."},
      {t:"What you expected, and what happened", ok:true, why:"The difference between the two is the bug."},
      {t:"Which code is wrong, and how to repair it", why:"Finding this is the developer’s work, and the reporter can’t usually see the code."}]},
    {id:"t6u6-q26", lesson:"t6u6-l5", level:1, q:"What is the difference between severity and priority?", options:[
      {t:"Severity is the harm a bug does; priority is how soon it’s fixed", ok:true, why:"A small mistake that everyone sees can be low in severity and high in priority."},
      {t:"Severity is decided by users; priority is decided by the computer", why:"People decide both. Users’ reports help them."},
      {t:"Severity is for large companies; priority is for small teams", why:"Every team can use both questions."},
      {t:"They are two words for exactly the same thing", why:"They often go together, but a severe bug that almost never happens may wait."}]},
    {id:"t6u6-q27", lesson:"t6u6-l5", level:2, q:"A user reports that a form lost a long text. The team tries five times, and nothing goes wrong. What is the best answer to the user?", options:[
      {t:"“It works for us, so we have closed your report.”", why:"Five tries on their own machines say little about the user’s phone and connection."},
      {t:"“We couldn’t repeat it yet. Which phone and connection did you use?”", ok:true, why:"It is honest, and it asks for the details that may explain the difference."},
      {t:"“Please type your text more slowly the next time.”", why:"This puts the fault on the user without any evidence."},
      {t:"“We have repaired it”, because the user will feel better", why:"This is untrue, and the user may trust it and lose more text."}]},
    {id:"t6u6-q28", lesson:"t6u6-l5", level:2, q:"Which bug should a sports club’s booking site fix first?", options:[
      {t:"The photo on the first page loads slowly in the evening", why:"People can still book. This can wait."},
      {t:"One sentence in the rules has a missing comma", why:"It is easy to fix, but it harms nobody."},
      {t:"Players must scroll a little to find the Help page", why:"This is a small design problem."},
      {t:"Some paid bookings aren’t saved, and no message appears", ok:true, why:"People lose money and their place, and they can’t see that something is wrong."}]},
    {id:"t6u6-q29", lesson:"t6u6-l5", level:3, q:"Three nurses in different hospitals report that a pump’s display “sometimes jumps”. The maker tells each one, “Nobody else has this problem.” What is the most serious thing here?", options:[
      {t:"The nurses used the word “jumps”, which isn’t technical", why:"Plain words are fine. The maker can ask for more details."},
      {t:"Three reports are too few to begin to think about the display", why:"For a medical device, even one report is a reason to look."},
      {t:"The maker hides a pattern that only the maker can see", ok:true, why:"Each nurse sees one case. The maker has all three, and gives them false information."},
      {t:"The nurses should have repaired the display themselves", why:"This would be dangerous, and it isn’t their job."}]},
    {id:"t6u6-q30", lesson:"t6u6-l5", level:3, q:"In the Horizon cases, accused people were in effect asked to prove that the system was wrong. Why was this unfair?", options:[
      {t:"They couldn’t look inside the system, and those who could didn’t share what they knew", ok:true, why:"The information was with the Post Office and Fujitsu. The duty to look and to tell was there too."},
      {t:"They had signed a contract, so a court wasn’t allowed to hear them", why:"Courts did hear cases. The problem was the information that was missing."},
      {t:"The system was so new that nobody at all could understand it", why:"The inquiry found that some employees knew about its faults."},
      {t:"Computers can’t be used as evidence in any court", why:"They can. The evidence must be checked, and known problems must be shared."}]}
    ,
    /* L6 */
    {id:"t6u6-q31", lesson:"t6u6-l6", level:1, q:"What is a rollback?", options:[
      {t:"A second try to install the same new version", why:"A second try uses the same code. A rollback uses the older one."},
      {t:"A list of all the changes in a new version", why:"This is a changelog, or release notes."},
      {t:"A copy of the data that is made every night", why:"That is a backup. It protects data. A rollback changes the program."},
      {t:"A return to the last version that worked", ok:true, why:"It is quick, if the old version was kept and the way back was practiced."}]},
    {id:"t6u6-q32", lesson:"t6u6-l6", level:1, q:"A program changes from version 6.2.3 to 6.2.4. In the system from this lesson, what does this usually mean?", options:[
      {t:"Small repairs, with no new features", ok:true, why:"Only the third number changed."},
      {t:"New features that you can start to use", why:"The second number would change, for example to 6.3.0."},
      {t:"A big change that may stop old files from working", why:"The first number would change, to 7.0.0."},
      {t:"The program is now four years old", why:"The numbers count changes, not years."}]},
    {id:"t6u6-q33", lesson:"t6u6-l6", level:2, q:"A bank has a new version of its app. Which release plan limits the damage best?", options:[
      {t:"To everyone on Friday at 6 p.m., because offices are closed", why:"If it fails, all customers have the problem, and few people are there to help."},
      {t:"To everyone at the same time, after twice as many tests", why:"More tests help, but a case that nobody thought of would still reach everyone."},
      {t:"To 1% of customers on Tuesday, then to more after two quiet days", ok:true, why:"A problem reaches few people, and the team is at work to see it."},
      {t:"To the customers with the most money first, as a service to them", why:"The first group takes the highest risk. It should be small and easy to help."}]},
    {id:"t6u6-q34", lesson:"t6u6-l6", level:2, q:"Two hours after an update, a clinic’s system becomes slow. What should the IT person ask first?", options:[
      {t:"“Who installed the update?”", why:"A name doesn’t make the system faster, and it makes people careful with the truth."},
      {t:"“What did we change today?”", ok:true, why:"A recent change is the most likely cause, and it can often be undone."},
      {t:"“Can we buy a faster server?”", why:"If the update makes the system repeat work without end, a faster server fills up too."},
      {t:"“Will it be better tomorrow?”", why:"Perhaps, but the clinic has patients now."}]},
    {id:"t6u6-q35", lesson:"t6u6-l6", level:3, q:"A new version of a shop system sent every customer a discount code by mistake. The team rolls back. Which problem remains?", options:[
      {t:"The new version still runs on the servers", why:"The rollback has replaced it."},
      {t:"New customers still get the code by mistake", why:"The old version doesn’t send it."},
      {t:"The code of the old version has been lost", why:"If it were lost, no rollback would have been possible."},
      {t:"Customers have a code that the shop must decide about", ok:true, why:"Messages can’t be taken back. The shop must accept the code or explain why it isn’t valid."}]},
    {id:"t6u6-q36", lesson:"t6u6-l6", level:3, q:"After an incident, a review says, “The mistake happened because the technician was tired and will be more careful now.” Why is this review weak?", options:[
      {t:"The next tired person can make the same mistake", ok:true, why:"Nothing in the system has changed. What check would have caught it?"},
      {t:"It should say how many hours the technician had slept", why:"More detail about one person doesn’t protect the system."},
      {t:"It isn’t allowed to describe people’s working hours in a review", why:"Long hours may be a real cause. Then the change should be about the hours."},
      {t:"It should first explain what happened to customers’ money", why:"The effects matter, but the weak point here is the cause and the change."}]}
    ,
    /* L7 */
    {id:"t6u6-q37", lesson:"t6u6-l7", level:1, q:"What does a maintainer do?", options:[
      {t:"Looks after a project and decides which changes go in", ok:true, why:"Maintainers also repair bugs, publish versions and answer questions."},
      {t:"Cleans and repairs the computers in a data center", why:"That is work for technicians. A maintainer looks after software."},
      {t:"Sells licenses for a program to companies and schools", why:"Open source licenses are free, although some projects sell help."},
      {t:"Owns every copy of the program that people have installed", why:"The copies belong to their users. The maintainer looks after the original."}]},
    {id:"t6u6-q38", lesson:"t6u6-l7", level:1, q:"Which sentence describes open source software?", options:[
      {t:"The code is secret, but the program costs nothing", why:"That is free closed software."},
      {t:"The program belongs to nobody and has no authors", why:"It has authors, and they give others permission through a license."},
      {t:"Anyone may read, use, change and share the code under a license", ok:true, why:"The license gives these rights and sets a few conditions."},
      {t:"Anyone may change the official version without asking", why:"You can change your copy. Maintainers decide about the official one."}]},
    {id:"t6u6-q39", lesson:"t6u6-l7", level:2, q:"A news site reports a serious flaw in a common open source package. What should a small company do first?", options:[
      {t:"Delete all open source programs from its computers", why:"Almost everything would stop working, and most of it isn’t affected."},
      {t:"Wait until a customer reports that something is wrong", why:"By then, an attacker may already have used the flaw."},
      {t:"Write an angry message to the package’s volunteers", why:"They are probably working on the repair at this moment."},
      {t:"Find out whether its products contain the package", ok:true, why:"Then it can install the repair where it is needed. A list of dependencies makes this quick."}]},
    {id:"t6u6-q40", lesson:"t6u6-l7", level:2, q:"Which offer would help an overloaded volunteer maintainer most?", options:[
      {t:"“I have ten new ideas for your tool. When can you start?”", why:"New ideas are more work for the person who has no time."},
      {t:"“I’ve read your 40 open questions and answered the 15 easy ones.”", ok:true, why:"This takes real work away, and it doesn’t ask for power over the project."},
      {t:"“Give me the right to publish, and I’ll do everything for you.”", why:"Trust should grow slowly. The XZ case shows the danger."},
      {t:"“We use your tool in 300 shops. Please don’t make any mistakes.”", why:"This adds pressure and gives nothing."}]},
    {id:"t6u6-q41", lesson:"t6u6-l7", level:3, q:"Heartbleed was in public code for about two years. What does this say about the idea that “many eyes” find every bug?", options:[
      {t:"The idea is right, because the mistake was found in the end", why:"Two years is a long time for a mistake in such an important tool."},
      {t:"The idea is wrong, so secret code is always safer", why:"Secret code has mistakes too, and outsiders can’t look for them."},
      {t:"Code can be open to all and still be checked by very few", ok:true, why:"Openness makes checking possible. People, time and money make it happen."},
      {t:"Bugs in public code can be seen only by their authors", why:"Heartbleed was found by outside researchers."}]},
    {id:"t6u6-q42", lesson:"t6u6-l7", level:3, q:"After the XZ case, a project makes a new rule: two people must approve every release. A volunteer complains that this is slower. What is the fairest view?", options:[
      {t:"It costs some time, and it makes one false or tired person less dangerous", ok:true, why:"Both parts are true. For a tool that many depend on, the price is usually worth it."},
      {t:"The volunteer is right, because speed is the reason why people use open source", why:"People use it for many reasons, and they also depend on its safety."},
      {t:"The rule is useless, because two people can also be deceived", why:"They can. It is harder than deceiving one, so the danger is smaller, not zero."},
      {t:"The volunteer’s complaint shows that this person plans an attack", why:"Honest people dislike slow rules too. Suspicion without evidence harms a project."}]}
    ,
    /* L8 */
    {id:"t6u6-q43", lesson:"t6u6-l8", level:1, q:"What is a legacy system?", options:[
      {t:"Any computer program that is more than ten years old", why:"Age alone doesn’t decide. Some old systems are easy to look after."},
      {t:"An older system that is still needed but hard to change", ok:true, why:"The mix of the two makes it difficult: you can’t do without it, and you can’t easily improve it."},
      {t:"A system that has been replaced and is kept in a museum", why:"A legacy system is still at work."},
      {t:"A backup system that starts when the main system fails", why:"That is a reserve system. It may be brand-new."}]},
    {id:"t6u6-q44", lesson:"t6u6-l8", level:1, q:"What does “technical debt” mean?", options:[
      {t:"Money that an IT department owes to its suppliers", why:"This is ordinary debt. Technical debt is a comparison."},
      {t:"The price of the computers that a company still has to buy", why:"This belongs in a budget. It isn’t about shortcuts in software."},
      {t:"A fine that a company pays after a long outage", why:"Regulators may fine companies, but that isn’t what the word means."},
      {t:"Later costs of shortcuts that saved time earlier", ok:true, why:"Each later change takes longer, like interest on a loan."}]},
    {id:"t6u6-q45", lesson:"t6u6-l8", level:2, q:"A theater’s old ticket program works well, but only one person, who retires in May, understands it. What should happen first?", options:[
      {t:"That person explains it to colleagues and writes notes", ok:true, why:"The knowledge leaves in May. It is needed for keeping the program and for replacing it."},
      {t:"The theater buys a new program before the person retires", why:"Without knowing what the old one does, the new one will miss something."},
      {t:"Nothing, because the program works well today", why:"In June, a small problem could close the ticket office."},
      {t:"The program is turned off to see whether it is needed", why:"It sells the tickets, so we know that it is needed."}]},
    {id:"t6u6-q46", lesson:"t6u6-l8", level:2, q:"A developer lets an old and a new price calculator run side by side for a month. Customers get the old price. Why is this useful?", options:[
      {t:"Two calculators together are faster than one", why:"Doing the work twice isn’t faster."},
      {t:"Customers can choose the lower of the two prices", why:"Customers see only the old price during that month."},
      {t:"Differences show which old rules were misunderstood", ok:true, why:"Each difference is a question to answer, before any customer is affected."},
      {t:"The law asks for two calculators in every booking system", why:"There is no such general rule."}]},
    {id:"t6u6-q47", lesson:"t6u6-l8", level:3, q:"A factory’s 1998 control program has no updates, but it isn’t connected to any network. A new manager wants to connect it, to see its numbers from home. What is the best advice?", options:[
      {t:"Connect it, because it has run for so many years without a problem", why:"It was safe because nobody could reach it. A connection changes that."},
      {t:"Keep it apart, and find another way to send out the numbers", ok:true, why:"Being separate is its protection. For example, a second device could read the numbers and pass them on."},
      {t:"Replace the whole factory system this weekend, to be on the safe side", why:"A sudden big step brings more danger than the wish is worth."},
      {t:"Connect it only on weekends, when nobody is at work", why:"An attacker can reach it on weekends too, and nobody would notice."}]},
    {id:"t6u6-q48", lesson:"t6u6-l8", level:3, q:"A company turns off an old server in May. Nobody complains. In January, the yearly tax report fails. Which question would have helped most?", options:[
      {t:"“How old is this server?”", why:"The age doesn’t show what it does."},
      {t:"“Who will complain if it’s off?”", why:"Nobody complained for eight months. The people who needed it didn’t know it yet."},
      {t:"“How much electricity does it use?”", why:"This is a reason for turning it off, not a way to find out what depends on it."},
      {t:"“What does it do only once a year?”", ok:true, why:"Rare jobs are easy to miss. The answer would have pointed to the tax report."}]}
  ],
  codex:[
    {id:"it-software-making", title:"How software gets made", aka:["software life cycle","software development life cycle","SDLC","software team","software testing"], tags:["it","software","work"],
     summary:"The steps from an idea to a release, the people involved, and how teams find mistakes on the way.",
     levels:{
      starter:[
        "Making software is like adding a room to a house. Before the bricks come questions and a drawing. After the last brick, somebody still repairs the roof.",
        {ol:["**Understand:** what problem do people have?","**Plan:** what comes first, and what do we leave out?","**Design:** how will it look and work?","**Build:** write the code.","**Test:** does it work, also on a strange day?","**Release:** give it to people.","**Look after it:** repair, change and learn."]},
        "Different people look at the same idea with different eyes. A product owner decides what comes next. A designer thinks about the screen. Developers write the code. Testers ask “What if…?” Others run the servers and answer users.",
        {tip:"If you ask for software, don’t begin with a button. Tell the team what happened the last time, how often it happens, and what it costs you."},
        "A mistake found in the first conversation costs one sentence. The same mistake found after the release costs code, tests and trust."
      ],
      builder:[
        {h:"Request, need, solution"},
        "A **request** is what someone asks for: “Make it fairer.” A **need** is the problem in their day: “Empty places stay empty, because I can’t reach the waiting people.” A **solution** is one answer: a waiting list. Good teams find the need before they choose a solution.",
        {h:"Who decides what"},
        {table:[["Question","Usually decided by"],["What do we build next, and why?","Product owner, after listening"],["How do we build it?","Developers and designer"],["How long will it take?","The people who do the work"],["Is it ready?","The team, when testers and operations have shown the risks"]]},
        {h:"Testing, in layers"},
        {list:["Small parts: [[unit-test|unit tests]], run by a computer many times a day","The whole path, from the first screen to the saved result","Strange cases: twice, too late, nobody, two at once, everything canceled","Many users at the same time","Real people on real devices","Old bugs: [[regression-test|regression tests]]"]},
        {h:"A good bug report"},
        "Title · steps · **what I expected** · **what happened** · how often · version, device, date. Then the team decides on *severity* (how much harm) and *priority* (how soon). Give a high place to errors that people can’t see, such as a wrong total.",
        "See {{testing-basics}} for tests in code and {{small-budget-testing}} for tests with people."
      ],
      pro:[
        {h:"The steps overlap"},
        "Drawings of the life cycle look like a staircase. In practice, a team may do all seven steps in one week for a small change. The steps are best read as questions that someone must answer, not as phases that must be closed one by one.",
        {h:"The cost of late change"},
        "It is often claimed that a defect costs 10 or 100 times more to repair after a release. The size of the effect varies a great deal between projects, and some of the famous figures have weak evidence. The direction is plausible when decisions are built on each other. Fast releases, automatic tests and small changes make the curve flatter.",
        {h:"What official reviews found: HealthCare.gov"},
        {list:["Orders were placed before key requirements were known, and requirements kept changing (GAO, 2014).","The amount committed for the main system grew from $56 million (September 2011) to more than $209 million (February 2014).","The readiness review moved from March to September 2013, and the site opened without proof that it met its performance requirements.","The inspector general (2016) counted 18 written warnings between July 2011 and July 2013, and named ten lessons. Clear leadership comes first."]},
        {h:"Limits of testing"},
        "Tests can show that a fault is present. They can’t show that none is left. The number of possible inputs, orders and moments is far too large. So teams add other protection: review by a second person, small releases, limits on what a program may do in a minute, and monitoring.",
        {h:"When a system’s data is used against a person"},
        "The Post Office Horizon cases in the United Kingdom show the greatest possible cost of ignoring reports. In 2021, the Court of Appeal found that the Post Office had failed to investigate properly and to disclose what it knew about the system’s reliability. It had in effect tried to reverse the burden of proof. Treat system records as evidence with a possible error, keep all fault reports, and share known problems with anyone whose rights depend on the data."
      ]},
     related:["it-agile-work","it-releases-rollbacks","testing-basics","small-budget-testing","debugging-strategies"],
     read:[{book:"ics", where:"Chapter 9, Section 9.2 “Software Engineering Process”"},{book:"ofis", where:"Chapter 4, Section 4.1 “Systems Analysis and Design for Application Development”"}],
     sources:[
      {t:"US Government Accountability Office (2014), GAO-14-694", url:"https://www.gao.gov/products/gao-14-694"},
      {t:"US Department of Health and Human Services, Office of Inspector General (2016), OEI-06-14-00350", url:"https://www.oversight.gov/sites/default/files/documents/reports/2017-09/oei-06-14-00350.pdf"},
      {t:"Court of Appeal of England and Wales (2021), Hamilton and others v Post Office Limited: summary", url:"https://www.judiciary.uk/wp-content/uploads/2022/07/Hamilton-Others-v-Post-Office-summary-230421.pdf"}],
     checked:"2026-12"},
    {id:"it-agile-work", title:"Agile work and user stories", aka:["agile","Scrum","sprint","backlog","user story","acceptance criteria"], tags:["it","software","work","planning"],
     summary:"Working in small steps with frequent feedback, and writing tasks that everyone understands in the same way.",
     levels:{
      starter:[
        "**Agile** means building a small part, showing it to people, learning, and deciding again. It is like a trip on which you book two nights and then choose the next step.",
        "Four words help you to follow a team:",
        {list:["**Backlog:** one list of possible work, with the most important on top","**Sprint:** a fixed period, often two weeks, for finishing a few things","**Review:** people try what was finished","**User story:** a short description of what someone wants, and why"]},
        {ex:"As a person who wants a class that is full, I want to put my name on a waiting list, so that I can get a place if somebody cancels.", label:"Example: a user story"},
        "Agile isn’t a race, and it isn’t “no plan”. It helps you find out early that you were wrong, while it is still cheap."
      ],
      builder:[
        {h:"When it fits"},
        {table:[["More agile","More plan-driven"],["Nobody is sure yet what will help","The goal is known exactly"],["Users can give feedback often","A law or a contract fixes the details"],["Mistakes are easy to correct","Mistakes are dangerous or can’t be undone"]]},
        "Many projects mix them: a firm plan for the night of the move, and small steps before it.",
        {h:"From a vague request to clear tasks"},
        {ol:["Ask what happened the last time.","Write the need in one sentence, and read it back.","Cut it into slices. Each slice helps someone, even if the others are never built.","Write a story for each: *As a… I want to… so that…*","Add two or more criteria that can be checked with yes or no. Include a strange day.","Put them in order, by what people gain and what could go wrong."]},
        {ex:"Weak: “The list opens fast.”\nBetter: “The list opens in three seconds or less on a phone with normal mobile data.”", label:"Example: a criterion"},
        {h:"Signs of empty “agile”"},
        "Sprints that no user ever sees. A backlog whose order can’t change. A daily meeting where people must explain why they are late."
      ],
      pro:[
        {h:"Where the word comes from"},
        "Seventeen software people met in Utah in February 2001 and published the Manifesto for Agile Software Development. It weighs pairs of things against each other, such as working software and complete documents. It says that both sides have value, and that the authors value one side more. The short text is often quoted without this second half.",
        {h:"Scrum in one paragraph"},
        "The Scrum Guide (2020) describes one team with three responsibilities: a Product Owner, a Scrum Master and Developers. Work happens in sprints of one month or less. The events are sprint planning, the Daily Scrum (at most 15 minutes), the sprint review and the retrospective. A “definition of done” says what “finished” means for all work. Acceptance criteria say it for one story. They aren’t part of Scrum itself, and neither are user stories, although many Scrum teams use both.",
        {h:"Estimates"},
        "Teams often measure work in points instead of days, because people compare sizes better than they predict hours. Points from two teams can’t be compared. When a manager uses them to rank teams, the numbers grow and their meaning disappears.",
        {h:"Slices and layers"},
        "A vertical slice goes through every layer, from the screen to the database. It can be shown and released. A horizontal layer can’t. The first slice is often ugly and very useful, because it shows whether the parts fit together.",
        {h:"What criteria can’t do"},
        "They cover only the cases that somebody thought of. Ask a tester, a support person and a real user to read them. For every action that a person can do, ask also what happens if it is done twice, too late, by nobody, or to everything at the same time."
      ]},
     related:["it-software-making","it-releases-rollbacks","clients-and-briefs"],
     sources:[
      {t:"Manifesto for Agile Software Development (2001)", url:"https://agilemanifesto.org/"},
      {t:"Schwaber, K. and Sutherland, J. (2020), The Scrum Guide", url:"https://scrumguides.org/scrum-guide.html"},
      {t:"GOV.UK Service Manual, Writing user stories", url:"https://www.gov.uk/service-manual/agile/writing-user-stories"}],
     checked:"2026-12"},
    {id:"it-releases-rollbacks", title:"Releases, versions and rollbacks", aka:["release","version number","rollback","staged rollout","canary release","feature flag","postmortem","incident review"], tags:["it","software","incidents"],
     summary:"How a new version reaches people in small steps, how to go back, and how to learn from what went wrong.",
     levels:{
      starter:[
        "A **release** gives a new version of software to its users. It is a short moment with a lot of risk, because real people do things that no test tried.",
        "A cook tastes the soup before 200 plates go out. Careful teams do the same:",
        {list:["Give the new version to a few users first. This is a **staged release**.","Watch what happens.","If something breaks, go back to the last version that worked. This is a **rollback**."]},
        "A **version number** such as 4.6.1 tells you which one you have. If the first number changes, expect a big change. If only the last one changes, it is probably a repair.",
        {warn:"A rollback changes the program back. It can’t bring back an email that was sent, or money that was paid."},
        "Before a big change, ask: who gets it first, how do we go back, and what can’t we take back?"
      ],
      builder:[
        {h:"Reading version numbers"},
        {table:[["Change","Meaning in Semantic Versioning"],["4.5.2 → 5.0.0 (major)","Something old may stop working"],["4.5.2 → 4.6.0 (minor)","New features, old things still work"],["4.5.2 → 4.5.3 (patch)","Repairs only"]]},
        "4.10 is newer than 4.9: the parts are whole numbers. Not every product follows this system.",
        {h:"Three ways to limit damage"},
        {table:[["Way","What it does"],["Staged release","A few users first, then more"],["Feature switch (flag)","The code is there; a setting turns the feature on or off"],["Rollback","The last good version returns"]]},
        {h:"During a problem"},
        {ol:["Ask, “What changed today?”","Restore the service first. Look for the full cause later.","Tell users what you know, and when they will hear from you again.","Clean up: queues, wrong data, messages that went out."]},
        {h:"After it"},
        "Hold a review without blame. Write down what happened, why it wasn’t found, why it reached so many people, what went well, and what will change. “Be more careful” isn’t a change. A new test, a limit or a smaller first step is. See {{short-reports}}."
      ],
      pro:[
        {h:"Knight Capital, August 1, 2012"},
        "According to the SEC’s order of October 2013, new code was copied correctly to seven of eight servers. The eighth kept an old function, unused since 2003, and the new code reused the signal that had once started it. In about 45 minutes, 212 parent orders led to more than 4 million executions in 154 stocks, and a loss of more than $460 million. No written procedure asked for a second person to check. The system had sent 97 internal emails that mentioned an error before the market opened. They weren’t designed as alerts. Removing the new code from the seven good servers made things worse, because the old function could then run there too. Knight paid a $12 million penalty, and neither admitted nor denied the findings.",
        {h:"What the case teaches"},
        {list:["Delete code that is no longer used. It can wake up.","Check that every server really has the same version, by machine.","Know the state that you go back to. Practice the way back.","An alarm that nobody is expected to read isn’t an alarm.","Put a limit in the program: so many orders, emails or payments in a minute, and then it stops and calls a person."]},
        {h:"Why some releases can’t be rolled back"},
        "If the new version changes the form of the stored data, the old one may be unable to read it. Teams often split such a change into several releases. First the database accepts both forms. Then the program changes. The old form is removed only when nobody needs to go back.",
        {h:"Blameless doesn’t mean careless"},
        "Google’s book on site reliability describes reviews that assume good intentions and look for causes in the system. People remain responsible for their work. The aim is to make it safe to say, “I did this, and here is what I saw,” because without that sentence the cause stays hidden."
      ]},
     related:["it-when-a-system-stops", "it-software-making","it-agile-work","software-updates","short-reports","version-control-design"],
     sources:[
      {t:"US Securities and Exchange Commission (2013), order in the case of Knight Capital Americas LLC (copy)", url:"https://contracts.justia.com/companies/kcg-holdings-inc-18985/contract/555902"},
      {t:"Semantic Versioning 2.0.0", url:"https://semver.org/"},
      {t:"Google, Site Reliability Engineering, Chapter 15 “Postmortem Culture”", url:"https://sre.google/sre-book/postmortem-culture/"}],
     checked:"2026-12"},
    {id:"it-open-source-care", title:"Open source and its maintainers", aka:["open source","open-source software","maintainer","Heartbleed","XZ Utils"], tags:["it","software","security"],
     summary:"Software that anyone may read, use and change, why almost everything depends on it, and who looks after it.",
     levels:{
      starter:[
        "**Open source** software is like a recipe that is printed for everyone. You may cook it, change it and share it. A license says under which conditions.",
        "You use it every day. It is in phones, websites, banks and TVs. A company that makes a booking system writes only the top part itself. Beneath it are hundreds of open source pieces.",
        "A **maintainer** looks after a project: decides on changes, repairs bugs and publishes new versions. Some are paid by companies. Many do it for free, in the evening.",
        {table:[["It’s true that…","It isn’t true that…"],["Anyone can read the code","Everyone checks it"],["Anyone can offer a change","Anyone can change the original"],["You may use it for free","Nobody pays for the work"]]},
        "You can help without code: thank people, write clear bug reports, translate, and install updates."
      ],
      builder:[
        {h:"Is this project healthy?"},
        {list:["How many maintainers are there, and do they answer?","Are security problems repaired quickly?","Is it old and finished, or old and abandoned? Look at open bugs and the last messages.","Who pays: a company, a foundation, or one person’s free time?"]},
        {h:"Questions for a supplier"},
        "Software that you buy contains open source too. Ask: Do you have a list of the parts in your product? How do you hear about new flaws in them? How fast do you repair them? Such a list is often called a *software bill of materials*, or SBOM.",
        {h:"Two cases to remember"},
        {table:[["Heartbleed (2014)","XZ Utils (2024)"],["An honest mistake in OpenSSL let strangers read parts of a server’s memory","A trusted helper hid a secret door in a small tool"],["Too few people had time to check","One tired maintainer was under pressure"],["Repair: update, and change keys and passwords","Repair: go back to an earlier version"]]},
        "For the license side, see {{software-licenses}}. For packages in your own code, see {{packages-venv}}."
      ],
      pro:[
        {h:"The facts, more exactly"},
        "**Heartbleed** (CVE-2014-0160) affected OpenSSL 1.0.1 to 1.0.1f and a test version of 1.0.2. The program trusted a length that the other side had sent, and could return up to 64 kilobytes of memory for each request. CISA’s alert says that keys made with an affected version should be treated as known to others, and replaced after the update. According to *MIT Technology Review* (April 2014), OpenSSL had eleven volunteer developers, one full-time employee, and $2,000 in donations in the year before.",
        "**XZ Utils** (CVE-2024-3094): versions 5.6.0 and 5.6.1. Andres Freund reported it on March 29, 2024, after he had noticed sign-ins that took about 0.8 seconds instead of 0.3, and errors in a checking tool. The affected versions had not yet spread widely in stable Linux editions. The first small, harmless change under the name “Jia Tan” came in October 2021. The attack used patience and social pressure for more than two years before it used code.",
        {h:"An economic view"},
        "A Harvard Business School working paper (Hoffmann, Nagle and Zhou, 2024) estimates that firms would have to spend about 3.5 times as much on software without open source. It also estimates that about 5% of the developers created about 96% of the value for users. These are model results with strong assumptions, from a paper that wasn’t yet peer-reviewed. They fit what practitioners report: a few people carry a lot.",
        {h:"What reduces the risk"},
        {list:["Money and paid time for projects that many depend on","Two people for each release, and strong sign-in for maintainers","Comparing the published package with the public code. In the XZ case, part of the hidden material was only in the published package","A list of parts for each product, checked automatically against known flaws","Respect. Pressure on a tired volunteer is a security problem, too"]}
      ]},
     related:["it-supplier-risk", "it-software-making","software-licenses","packages-venv","software-updates"],
     sources:[
      {t:"Freund, A. (2024), message to oss-security", url:"https://openwall.com/lists/oss-security/2024/03/29/4"},
      {t:"CISA, Alert TA14-098A", url:"https://www.cisa.gov/ncas/alerts/TA14-098A"},
      {t:"Hoffmann, M., Nagle, F. and Zhou, Y. (2024), The Value of Open Source Software, working paper", url:"https://www.hbs.edu/ris/Publication%20Files/24-038_51f8444f-502c-4139-8bf2-56eb4b65c58a.pdf"}],
     checked:"2026-12"},
    {id:"it-legacy-systems", title:"Legacy systems", aka:["old systems","legacy software","COBOL","technical debt","modernization"], tags:["it","software","planning"],
     summary:"Older systems that are still needed but hard to change: why they stay, and how to deal with them safely.",
     levels:{
      starter:[
        "A **legacy system** is an older system that people still need, but that has become hard to change. It is like an old house: warm, strong, and nobody knows where the wires are.",
        "Being old isn’t the problem. Ask four questions:",
        {ol:["Does more than one person understand it?","Can it still get repairs and security updates?","Can it be changed safely?","Does it still fit the work?"]},
        "Old systems stay because they work, because they contain rules that nobody wrote down, and because a replacement costs a lot now and helps later.",
        {tip:"Before you switch off or remove something strange, find out why it is there. Some jobs run only once a year."}
      ],
      builder:[
        {h:"Five ways to deal with one"},
        {table:[["Way","Good when…"],["Keep and protect","It works and can be kept apart from the internet"],["Put a new front on it","The inside is right, and the screens are the problem"],["Move it as it is","The machine is dying, and the program is fine"],["Replace piece by piece","It is large and important"],["Replace all at once","It is small, or the parts can’t be separated"]]},
        {h:"Replacing one piece safely"},
        {ol:["List what the old part does, with its strange rules.","Build and test the new part.","Run both side by side, and compare the results. Users still get the old ones.","Let the new part take over, and keep the old one ready.","After a full cycle (a month, a year), turn the old part off."]},
        {h:"Explaining it to a boss"},
        "Avoid “It’s ancient.” Say what could happen, how likely it is, and what it would cost: “If this program stops, we can’t sell tickets. One person can repair it, and she retires in May.” Then offer two or three ways, with prices."
      ],
      pro:[
        {h:"Technical debt"},
        "The comparison with debt was made popular by the programmer Ward Cunningham. A shortcut today is a loan. The interest is the extra time in every later change. Some debt is sensible, for example to test an idea quickly. The danger is debt that isn’t written down, so that nobody plans to pay it back.",
        {h:"COBOL in 2020, without the myth"},
        "In April 2020, New Jersey asked for COBOL volunteers, and Connecticut brought back retired staff. *IEEE Spectrum* reported that Connecticut received more claims in three weeks than it normally handles in 18 months. Its system was not fully automatic. The report describes a flood of claims and years without updates. It doesn’t show that the COBOL code itself was the narrow point. New rules, web forms, steps by hand and the number of staff matter as well.",
        {h:"All at once: TSB, 2018"},
        "TSB moved its customers to a new platform in April 2018. Many lost access to their accounts, and service wasn’t back to normal until December 2018. In December 2022, the Financial Conduct Authority and the Prudential Regulation Authority fined the bank £48.65 million in total. Their criticism was about the planning and control of the move, including the supplier.",
        {h:"Risks that are easy to miss"},
        {list:["**Data.** Old records break today’s rules: empty fields, two meanings for one code, impossible dates. Moving them is often the hardest part.","**Unofficial users.** Other systems may read files that nobody has listed. Look at network traffic and logs for a whole year if you can.","**The people.** The staff who use the old system are fast in it. Plan time and training, and listen to them. They know the strange rules.","**The half-finished move.** If money stops in the middle, the organization has two systems to look after. Each step should leave a state in which you can stay."]}
      ]},
     related:["it-software-making","it-releases-rollbacks","software-updates"],
     sources:[
      {t:"IEEE Spectrum (2020), COBOL Programmers Answer Call for Unemployment Benefits Systems", url:"https://spectrum.ieee.org/cobol-programmers-answer-call-unemployment-benefits-systems"},
      {t:"US Government Accountability Office (2025), GAO-25-107795", url:"https://www.gao.gov/products/gao-25-107795"},
      {t:"UK Financial Conduct Authority (2022), TSB fined £48.65m", url:"https://www.fca.org.uk/news/press-releases/tsb-fined-48m-operational-resilience-failings"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"it-software-life-cycle", term:"Software life cycle", def:"The steps that software goes through: understand, plan, design, build, test, release, and look after it. Teams go around it again and again.", codex:"it-software-making"},
    {id:"it-release", term:"Release", def:"The moment when a new version of software is given to its users. The new version itself is also called a release.", codex:"it-releases-rollbacks"},
    {id:"it-requirement", term:"Requirement", def:"Something that the software must do or be, such as “A member can cancel a booking.” If requirements change late, finished work must often be done again.", codex:"it-software-making"},
    {id:"it-product-owner", term:"Product owner", def:"The person who decides what a software team builds next, and why, after listening to users and the team. Some companies say “product manager”.", codex:"it-software-making"},
    {id:"it-quality-assurance", term:"Quality assurance (QA)", def:"All the work that keeps the quality of software high, such as testing, checking requirements and learning from mistakes.", codex:"it-software-making"},
    {id:"it-agile", term:"Agile", def:"A way of working in small steps: build a part, show it to users, learn, and decide what comes next.", codex:"it-agile-work"},
    {id:"it-backlog", term:"Backlog", def:"One ordered list of everything a team might do, with the most important things at the top. Being on the list isn’t a promise.", codex:"it-agile-work"},
    {id:"it-sprint", term:"Sprint", def:"A fixed period, one month or less and often two weeks, in which a team finishes a few things from its backlog.", codex:"it-agile-work"},
    {id:"it-user-story", term:"User story", def:"A short description of what a person wants to do with the software, and why: As a… I want to… so that…", codex:"it-agile-work"},
    {id:"it-acceptance-criteria", term:"Acceptance criteria", def:"Short statements that show when a piece of work is finished. Anyone can check each one with yes or no.", codex:"it-agile-work"},
    {id:"it-bug-report", term:"Bug report", def:"A description of a software problem that lets another person see it: the steps, what you expected, what happened, how often and where.", codex:"it-software-making"},
    {id:"it-severity", term:"Severity", def:"How much harm a bug does when it happens. Priority is a different question: how soon it will be fixed.", codex:"it-software-making"},
    {id:"it-version-number", term:"Version number", def:"A number such as 4.6.1 that shows which version of a program you have. Often the parts mean: big change, new features, repairs.", codex:"it-releases-rollbacks"},
    {id:"it-staged-release", term:"Staged release", def:"Giving a new version to a few users first, watching, and then giving it to more. A mistake then reaches fewer people.", codex:"it-releases-rollbacks"},
    {id:"it-rollback", term:"Rollback", def:"Going back to the last version that worked. It changes the program back, but not messages, payments or data that have already changed.", codex:"it-releases-rollbacks"},
    {id:"it-incident-review", term:"Incident review", def:"A meeting and a short report after something went wrong. It looks for causes and changes, not for a guilty person. Also called a postmortem.", codex:"it-releases-rollbacks"},
    {id:"it-open-source", term:"Open source", def:"Software whose code anyone may read, use, change and share under the conditions of a license.", codex:"it-open-source-care"},
    {id:"it-maintainer", term:"Maintainer", def:"A person who looks after an open source project: decides which changes go in, repairs bugs and publishes new versions.", codex:"it-open-source-care"},
    {id:"it-legacy-system", term:"Legacy system", def:"An older system that is still needed but has become hard to change, repair or understand.", codex:"it-legacy-systems"},
    {id:"it-technical-debt", term:"Technical debt", def:"The later cost of shortcuts in software. Time saved today is paid back, with interest, in every later change.", codex:"it-legacy-systems"}
  ]
});
