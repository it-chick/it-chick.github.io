/* How Modern IT Works · Unit 8 · Final project: look after a small organization */
ICA.addUnit({
  id:"t6u8", track:"t6", n:8, title:"Final project: look after a small organization", icon:"🧰",
  blurb:"You make a plan for a practice case: a food co-op with two shops. You read notes from the staff, map the systems, plan accounts, security and backups on a real-sized budget, and then explain it all to a manager who doesn’t speak IT. A complete model grows beside your own plan, one part in each lesson.",
  goals:[
    "Find out what a small organization depends on by asking good questions",
    "Plan systems, accounts and networks that fit a budget",
    "Plan protection, backups and one page for a bad morning",
    "Explain a technical plan to someone who decides about money",
    "Change a plan when the budget changes, and say what is lost"
  ],
  read:[
    {book:"ofis", where:"Section 5.3 “Information Security and Risk Management Strategies”", note:"How larger organizations find, rank and reduce their risks."},
    {book:"ofis", where:"Section 9.2 “Setting Up and Managing Projects for Success”", note:"How a plan becomes work with dates and people."}
  ],
  checkpoint:["t6u8-q02","t6u8-q04","t6u8-q06","t6u8-q08","t6u8-q10","t6u8-q11","t6u8-q14","t6u8-q16","t6u8-q17","t6u8-q20","t6u8-q22","t6u8-q24"],
  cpBank:[
    {id:"t6u8-cp01", lesson:"t6u8-l1", level:1, q:"A dance school’s system map has a line “If it stops”. What belongs on that line for the booking page?", options:[
      {t:"The price that the school pays for it each month", why:"You’d want the price in the budget, but it doesn’t help anyone on the day when the booking page stops."},
      {t:"The name of the company that wrote the software", why:"The company’s name helps when you call for support. This line asks what people do in the meantime."},
      {t:"“Take bookings by phone, and write them in the red notebook”", ok:true, why:"With this note, the staff know how to carry on without the booking page."},
      {t:"“This has never happened, so no answer is needed”", why:"Nobody knows when it will happen. You write this line on a calm day, so it’s ready when you need it."}]},
    {id:"t6u8-cp02", lesson:"t6u8-l2", level:1, q:"A bakery has one good oven-planning program that everyone likes. The maker still supports it. What is the best choice for the first year?", options:[
      {t:"Keep it", ok:true, why:"The program works, it’s supported, and people know how to use it. The bakery can spend its time on something else."},
      {t:"Build a newer one", why:"Building a program is expensive, and the old one already does everything the bakery needs."},
      {t:"Stop it", why:"The program is useful and it isn’t a danger, so there’s no reason to stop it."},
      {t:"Replace it with the most popular program", why:"A program can be popular with others and still not be worth the cost of a change."}]},
    {id:"t6u8-cp03", lesson:"t6u8-l3", level:1, q:"A tailor copies her customer files to a drive every evening and leaves the drive plugged in. What is the main weakness?", options:[
      {t:"Every evening is too often, so the drive will soon be full", why:"It’s good that she copies the files every evening. If the drive fills up, she can remove old versions."},
      {t:"A drive can’t hold the files of a real business", why:"A normal drive has much more space than a tailor’s files need."},
      {t:"The copy should be made in the morning", why:"The time of day hardly matters. Think about where she keeps the copy."},
      {t:"One attack or one theft could reach both copies", ok:true, why:"The drive is connected to the computer and in the same room, so she could lose both together."}]},
    {id:"t6u8-cp04", lesson:"t6u8-l1", level:2, q:"Two workers at a garden center tell you different things. One says that the watering system stops when the internet fails. The other says that it doesn’t. What do you write in your notes?", options:[
      {t:"The answer of the person who has worked there longer", why:"Long experience helps, but people can believe something wrong for years."},
      {t:"Both answers, and “test on a quiet day”", ok:true, why:"A test will show who is right. Until then, you know that at least one person may do the wrong thing in an emergency."},
      {t:"The safer answer, that it stops, so that nobody is disappointed", why:"The “safe” answer can be costly too if it’s wrong. People may stop work that could have gone on."},
      {t:"Nothing, because the workers should agree first", why:"The workers can’t find out how the system behaves by talking about it."}]},
    {id:"t6u8-cp05", lesson:"t6u8-l2", level:2, q:"A small hotel pays $6 a month for each of 10 accounts, and $30 a month for backups. Setup costs $400 once. The first-year limit is $1,500. Does the plan fit?", options:[
      {t:"Yes: it costs $490", why:"You counted only one month: 60 + 30 + 400. A year has 12 months."},
      {t:"Yes, with $20 left over", ok:true, why:"The monthly costs are 60 + 30 = 90. For the year that’s 90 × 12 = 1,080, and with the setup it’s 1,080 + 400 = 1,480."},
      {t:"No: it costs $1,840", why:"You counted the backups twice. They cost $30 a month for the whole hotel."},
      {t:"No: it costs $5,880", why:"You multiplied the setup cost by 12 as well, but the hotel pays it only once."}]},
    {id:"t6u8-cp06", lesson:"t6u8-l3", level:2, q:"A worker at a travel agency clicked a link in a strange email ten minutes ago, and is worried about telling anyone. Which sentence in the agency’s plan would help most?", options:[
      {t:"“Staff who click on dangerous links must take a test.”", why:"If workers expect a test as a punishment, they’ll wait even longer before they say something."},
      {t:"“All emails are the responsibility of the person who opens them.”", why:"A worker who reads this feels alone with the problem, and may not tell anyone."},
      {t:"“Report it at once. We thank people who call quickly.”", ok:true, why:"The first minutes matter, and people call sooner when they aren’t afraid of being blamed."},
      {t:"“Our software stops all dangerous emails before they arrive.”", why:"No software stops every dangerous email. After reading this, the worker would doubt that the email was dangerous."}]},
    {id:"t6u8-cp07", lesson:"t6u8-l4", level:2, q:"Which sentence would help a school principal decide about a new Wi-Fi network?", options:[
      {t:"“Our access points don’t support the current standard.”", why:"The principal may not know what this means for a lesson."},
      {t:"“Every school in the region has better Wi-Fi than we do.”", why:"She learns how other schools are doing, but she gets no fact about her own school."},
      {t:"“If we don’t act now, the whole network will collapse.”", why:"The sentence tries to scare her without evidence. If the network doesn’t collapse, she’ll trust you less."},
      {t:"“In nine classrooms, a class of 30 can’t open a video together.”", ok:true, why:"The principal can picture this problem, count the classrooms and compare it with the price."}]},
    {id:"t6u8-cp08", lesson:"t6u8-l4", level:2, q:"A youth hostel has two houses. It wants to change its booking system. When should the plan say “the small house first”?", options:[
      {t:"When the small house complains the most about the old system", why:"Complaints don’t decide this. Think about how big a problem could get if the change goes wrong."},
      {t:"When the change is new to them, and something could go wrong", ok:true, why:"If you try the change in one small place, you find the problems while they affect only a few people."},
      {t:"When the budget is too small to change both houses this year", why:"A small budget can be a reason to wait, but it doesn’t explain why a first test is useful."},
      {t:"When the staff of the big house are better with computers", why:"The staff’s skill matters less than the number of guests who would have a problem."}]},
    {id:"t6u8-cp09", lesson:"t6u8-l2", level:3, q:"A small museum’s volunteer coordinator left in June. In September, someone sends an insulting email from the shared address “info@”. Eleven people know its password. Which change would solve **both** problems that this shows?", options:[
      {t:"A new password for info@, given to the eleven people in person", why:"A new password would keep the former coordinator out, but you still couldn’t see who sent an email."},
      {t:"A rule that only polite messages may be sent from info@", why:"A rule doesn’t show who wrote the message, and it doesn’t end anyone’s access."},
      {t:"Own accounts that open info@, each closed when a person leaves", ok:true, why:"Now you can see who did what, and you can end one person’s access without changing anything for the others."},
      {t:"Closing info@, so that visitors must write to one person’s address", why:"If that person is ill or leaves, nobody sees the visitors’ messages."}]},
    {id:"t6u8-cp10", lesson:"t6u8-l3", level:3, q:"A dentist’s office can work for one day without its appointment list, but not longer. The list changes all day. The nightly backup is good, but restoring it takes three days, because the IT company is busy. What does the office need?", options:[
      {t:"A faster way to get the list back, agreed and tested", ok:true, why:"The copy is fresh enough, but restoring it takes longer than the office can wait."},
      {t:"A backup every hour, so that the list is always up to date", why:"Hourly copies would save some typing, but the office would still wait three days."},
      {t:"A second nightly backup with a different company", why:"The second copy would take three days to restore too, so the office would still be stuck."},
      {t:"Nothing, because the list is copied every night", why:"The office does have a copy, but it can’t work with it until the list is restored."}]},
    {id:"t6u8-cp11", lesson:"t6u8-l4", level:3, q:"A sports club’s president cuts your budget by a third. You decide to drop the spare laptop. What should your new plan say about it?", options:[
      {t:"Nothing, because the president already knows that the budget is smaller", why:"The president knows how much money you have, but not what the cut means on a bad day."},
      {t:"“The spare laptop was the president’s decision, so we aren’t responsible.”", why:"The sentence sounds like blame, and it doesn’t say what will happen."},
      {t:"“Without a spare, a broken laptop stops the office for about three days.”", ok:true, why:"The president now knows what could happen, and can accept it or find the money."},
      {t:"“We removed one item to improve the efficiency of the plan.”", why:"“Efficiency” is a nice word, but it hides the fact that something is missing now."}]},
    {id:"t6u8-cp12", lesson:"t6u8-l1", level:3, q:"A community theater’s ticket system may stop for a day in a normal week. Tonight at 8 p.m. is the first show of the year, and at 5 p.m. both the ticket system and the newsletter tool fail. What does a good recovery order say?", options:[
      {t:"Newsletter first, because all 900 readers are waiting for it", why:"The newsletter can arrive tomorrow, but the show is tonight."},
      {t:"Tickets first: the limit is shorter on show days", ok:true, why:"How long a system can stop depends on the date. Three hours before a full house, the limit is almost zero."},
      {t:"Neither, because the ticket system may stop for a day", why:"That limit was written for a normal week. Tonight, the tickets have to work by 8 p.m."},
      {t:"Both at once, because they failed at the same time", why:"If there’s only one helper, both systems may be half repaired at 8 p.m. It’s better to have one that works."}]}
  ],
  lessons:[
  /* ===================== LESSON 1 · Meet the organization ===================== */
  {id:"t6u8-l1", title:"Meet the organization", minutes:60,
   hook:{q:"One Friday evening in July 2021, the cash registers at most of Coop Sweden’s 800 or so food stores locked. Criminals had attacked a company. Which one?", options:["Coop itself, through a stolen staff password","A company in the chain of suppliers for its payment systems","The power company that serves the stores","The bank that owns the card readers"], answer:1,
     reveal:"**A supplier.** Coop used a payment systems company. That company used software from another firm, and the attack came through that software. The food was on the shelves and the staff were at work, but nobody could pay. To look after an organization, you first need to know what it depends on. In this lesson you find that out for a practice case, a small food co-op."},
   goals:[
     "Ask staff questions that show how work is really done",
     "Draw up a system map: what each system does, who uses it and who looks after it",
     "Decide which systems must come back first, and how long each one can stop",
     "Write the first two parts of your plan"
   ],
   learn:[
    {h:"The evening the cash registers locked", body:[
      "**Practice case:** in this unit, you plan for a food co-op with two shops. First comes a real case: the attack on Coop’s stores in Sweden.",
      {lead:"On Friday, July 2, 2021, at about seven in the evening, messages from criminals appeared on cash registers in Coop’s food stores across Sweden. The cash registers locked. So did the self-checkouts."},
      "Coop closed most of its stores at once: about 700 of 800, according to Truesec, the security company that helped. The attack took a long path to get in. Coop’s cash registers depended on a supplier of payment systems, Visma EssCom. That supplier used a tool from a US company, Kaseya, to look after computers from a distance. The attackers had found a weak place in that tool, and they used it to spread ransomware.",
      "Truesec says that more than 300 people worked on the recovery at its busiest point, and over 700 store servers were reinstalled. Stores began to open again two days later. After six days, all of them were open. No customer data was affected.",
      "Your final project is about a much smaller food business, with no IT department. The first question is the same: **what do we depend on, and what happens if it stops?**"
    ]},
    {h:"Practice case: a food co-op with two shops", body:[
      "A **food co-op** is a shop that belongs to its members. This one is our practice case, and its numbers are practice figures. Your job is to plan how to look after its technology for one year. Keep this fact sheet open: you will need it in all four lessons.",
      {table:[["","Facts"],["Shops","**The main shop**: 3 cash registers and a small office, open every day from 8 to 8. **The small shop**: 2 cash registers, 6 km away. A van goes between them every Friday"],["People","14 staff and 634 members. Each member has paid for one $25 share"],["Devices","15 in all: 5 cash registers, 3 stock tablets, 2 office computers, 2 routers, 2 cold-room sensors, and the treasurer’s own laptop"],["Money","$4,500 for the first year. New monthly costs: $150 at most. At least $400 must stay unspent, for surprises"],["Already paid","The cash register system, the card readers and the internet. They are not part of your budget"],["Time","One assistant, the shift leader, has 3 hours a week for IT"],["Dates","Work starts on Monday, February 1. Payday is the 28th. The members’ meeting is on May 20"]]},
      "These are the roles in the case.",
      {list:["**The general manager** isn’t technical, and will decide about your plan.","**The main shop’s manager** has 7 assistants.","**The small shop’s manager** has 3 assistants. One of them is **the shift leader**.","**The treasurer** works part-time, and pays staff and suppliers.","**A former volunteer** set up everything years ago, and has moved to another city. Messages get an answer in a day or two."]}
    ]},
    {h:"Ask about the work, not about the technology", body:[
      "Ask people about their day, not about “IT systems”. Unit 7 used the same kind of questions to find a cause: open ones first, then exact ones ({{it-diagnostic-questions}}).",
      {table:[["Question","What it finds"],["“What do you do first when you arrive?”","The systems people use every day"],["“What do you do when it doesn’t work?”","The way around it, or the fact that there isn’t one"],["“Who do you call?”","The person who really looks after it"],["“Who else can do this?”","Jobs that only one person knows"],["“When did it last go wrong?”","Real events, with times and costs"]]},
      "Imagine that you spent a day at the co-op and wrote these notes.",
      {ex:"**Main shop’s manager:** “The cash registers are fine. The internet is the problem. One Saturday last spring it went down at one o’clock and came back at six. Without internet the cash registers don’t work, so I closed the shop. We took $2,400 that day. A normal Saturday is about $6,000.”\n\n**Small shop’s manager:** “We had the same thing last year. The card readers stopped, but the cash registers still worked. We sold for cash all afternoon. The sales went into the system later, when the internet came back.”\n\n**Treasurer:** “The accounts are on my own laptop. I copy them to a USB stick every Friday. It’s safe: I keep it in the laptop bag, so I always have it with me.”\n\n**Shift leader:** “Everybody knows the password for the hello@ mailbox. Suppliers write there, and members too. It’s the same password as when our old volunteer was here. Our Wi-Fi password is on a sign by the door, for customers. Our own things use the same Wi-Fi.”\n\n**Main shop’s manager again:** “The cold room sends me a text message if it gets too warm. I’m not sure how. The volunteer did that.”\n\n**General manager:** “The member list? It’s a spreadsheet on the office computer at the main shop. That computer is nine years old, and it says it can’t get updates any more. The small shop has a copy on its computer, which is only three years old. Oh, and our website’s name is paid from the volunteer’s credit card. We pay the money back.”", label:"Example: your notes from one day at the co-op"},
      "Nobody here is careless. Each person solved a problem on a busy day, and it worked."
    ]},
    {h:"Your turn 1: read the notes like a detective", body:[
      {h:"Your turn 1"},
      "Read the notes again and answer four questions.",
      {ol:["Which two people disagree about a fact? How could you find out who is right?","Which systems depend on the former volunteer?","The treasurer has a copy of the accounts. Why isn’t it a safe backup?","The small shop’s copy of the member list has 612 rows. The main shop’s list has 634. What probably happened, and why does it matter before May 20?"]},
      "Our answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ol:["**The two shop managers** disagree about the cash registers. The small shop’s manager saw them work, so that answer is probably right. Ask the supplier, and then try it: unplug the internet at one cash register on a quiet evening.","**Four things:** the mailbox password, the cold-room messages, the website’s name and the setup of the Wi-Fi. The co-op never gave these jobs to anyone else.","**The stick travels with the laptop.** A thief or a wet bag would take both. A backup belongs in a separate place ({{backup}}).","**22 members are missing** from the small shop’s copy. New members were probably added to only one list. Someone could be refused a vote at the members’ meeting."]},
      "Look at the first answer again. The main shop sold $3,600 less than on a normal Saturday, because of something that nobody there had tested. Its manager made a sensible decision with the wrong information. Your plan may begin with one printed page: “Internet down? The cash registers still work. Take cash.”"
    ]},
    {h:"Put it on a map", body:[
      "A **[[it-system-map|system map]]** is a list with one row for each system. It says what the system does, what it needs, who looks after it, and what people do when it stops. You made one in Unit 1. Now it becomes the base of a plan.",
      {fig:'<svg viewBox="0 0 340 392"><rect class="d-lup" x="90" y="8" width="160" height="40" rx="8" stroke-width="2"/><text x="170" y="33" text-anchor="middle">Internet line</text><path class="d-ink" d="M170 48 V74" stroke-width="2"/><path class="d-ink" d="M150 56 L190 68 M190 56 L150 68" stroke-width="2.5"/><text class="s" x="200" y="66">the line fails</text><rect class="d-rose" x="10" y="76" width="320" height="148" rx="10" stroke-width="2"/><text x="24" y="98">Stops at once</text><rect class="d-panel" x="22" y="108" width="142" height="48" rx="8" stroke-width="1.5"/><text x="93" y="129" text-anchor="middle">Card readers</text><text class="s" x="93" y="146" text-anchor="middle">bank can’t answer</text><rect class="d-panel" x="176" y="108" width="142" height="48" rx="8" stroke-width="1.5"/><text x="247" y="129" text-anchor="middle">Shared mailbox</text><text class="s" x="247" y="146" text-anchor="middle">no orders by email</text><rect class="d-panel" x="22" y="166" width="296" height="48" rx="8" stroke-width="1.5"/><text x="170" y="187" text-anchor="middle">Cold-room text message</text><text class="s" x="170" y="204" text-anchor="middle">nobody is told, so it is easy to miss</text><rect class="d-sage" x="10" y="238" width="320" height="146" rx="10" stroke-width="2"/><text x="24" y="260">Still works</text><rect class="d-panel" x="22" y="270" width="296" height="48" rx="8" stroke-width="1.5"/><text x="170" y="291" text-anchor="middle">Registers, for cash sales</text><text class="s" x="170" y="308" text-anchor="middle">they send the sales later</text><rect class="d-panel" x="22" y="328" width="142" height="48" rx="8" stroke-width="1.5"/><text x="93" y="349" text-anchor="middle">Accounts</text><text class="s" x="93" y="366" text-anchor="middle">on one laptop</text><rect class="d-panel" x="176" y="328" width="142" height="48" rx="8" stroke-width="1.5"/><text x="247" y="349" text-anchor="middle">Member list</text><text class="s" x="247" y="366" text-anchor="middle">on one computer</text></svg>', alt:"What happens in a shop when the internet line fails. The card readers, the shared mailbox and the cold-room text message stop at once. The cash registers still work for cash sales, and the accounts and the member list still open, because they are stored on one laptop and one computer.", cap:"One broken line, two groups. The cold-room message is the quietest failure: a message that doesn’t arrive looks the same as good news."},
      {ex:"**System:** card readers\n**Does:** takes card payments at 5 cash registers\n**Needs:** the internet and the payment company\n**Looked after by:** nobody at the co-op; the payment company has a help line\n**If it stops:** take cash", label:"Practice case: one row of the map"},
      "The line “Looked after by” is the one that people leave empty. Every system needs a **[[it-system-owner|system owner]]**: one role at the co-op that answers for it. The owner doesn’t have to repair anything. The owner knows whom to call, who has access, and when the bill comes."
    ]},
    {h:"What must come back first?", body:[
      "You can’t repair everything at the same moment. So decide the order before anything stops (see also {{it-when-a-system-stops}}). Ask two questions about each system.",
      {ol:["**How long can we manage without it?** Think of food, wages and safety, not of how modern the system is.","**How much work can we afford to do again?** If the accounts go back to last Friday, can the treasurer type in the missing days?"]},
      "The first answer gives you a **[[it-recovery-order|recovery order]]**. The second tells you how often to make a backup. You will use it in Lesson 3.",
      "The answer can depend on the date. Accounts can wait for two days in the middle of the month. On the 27th, they can’t."
    ]},
    {h:"Your turn 2: how long can it stop?", body:[
      {h:"Your turn 2"},
      "Write a time limit for each system: **an hour**, **a day**, **a few days** or **a week**. Then write what people do while it is down.",
      {list:["Cash registers and prices","Card readers","Cold-room message","Shared mailbox (orders to suppliers leave by Tuesday at noon)","Accounts and wages","Member list","Website"]},
      "What counts is the reason. Our version is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "This is also the start of our model plan. It has seven parts, and here are the first two.",
      {ex:"**Part 1: What matters most**\nThe co-op sells fresh food in two shops, and it belongs to 634 members. In this order, we protect: selling food, keeping it cold, paying people on time, and our members’ trust.", label:"Model plan, Part 1"},
      {table:[["System","Can stop for","Until then","Owner"],["Cash registers and prices","An hour","Printed price list and a receipt book","Shop managers"],["Card readers","An hour","Cash only, with a sign at the door","Shop managers"],["Cold-room message","An hour","Read the thermometer every 2 hours and write it down","Shop managers"],["Shared mailbox","A day","Phone the suppliers; the numbers are on paper","General manager"],["Accounts and wages","2 days","Wait; before payday, call the bank","Treasurer"],["Member list","A week","Write changes on paper","General manager"],["Website","A week","A sign at each shop","Shift leader"]]},
      "Our full map also has a column “Needs”, as in the card-reader row above. Yours should have one too.",
      "If you gave the cold room more time, think about it again: warm food can make people ill, and it can’t be repaired."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**At work:** ask, “What do we do if this is down?” If three people give three answers, you have found something to fix.","**In a club or a family:** one person often holds every password. A short list of systems and owners helps when that person is away.","**In the news:** after a big failure, look for the chain. The company in the headline is often a customer of the company that was attacked."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Listing devices only","List what people do with them"],["Writing down the official way of working","Write what people really do, with thanks for telling you"],["Giving everything the highest priority","Put the systems in order. If all are first, none is"],["Writing the former volunteer as the owner","Name a role inside the organization"]]}
    ]},
    {h:"Key terms", body:[{terms:["it-system-map","it-system-owner","it-recovery-order"]}]}
   ],
   try:[
    {id:"t6u8-l1-x1", after:0, type:"order", q:"In 2021, Coop food stores in Sweden had to close after an attack that began far away from them. Put the chain in order, from the start to the end.", items:[
      {t:"Attackers use a weak place in a tool made by Kaseya", why:"The attack started with this tool, far away from any food store."},
      {t:"Ransomware travels through the payment supplier that uses the tool", why:"The supplier, Visma EssCom, used the tool to look after computers from a distance."},
      {t:"Cash registers in Coop’s stores lock", why:"Coop’s stores depended on that supplier’s systems, so their cash registers stopped working."},
      {t:"A customer can’t pay for bread", why:"The customer is the last person in the chain. The problem began with a company they’ve never heard of."}]},
    {id:"t6u8-l1-x2", after:2, type:"mcq", q:"You have five minutes with a busy shop assistant. Which question will probably tell you the most?", options:[
      {t:"“Can you list all the IT systems that you use?”", why:"The list will be short. Many people don’t think of a cold-room sensor or a shared mailbox as an IT system."},
      {t:"“Tell me about the last time something didn’t work. What did you do?”", ok:true, why:"When people describe a real event, you hear about the system, the effect, the way around it and the person they called."},
      {t:"“Do you think the systems here are good enough?”", why:"You’d get an opinion. A yes or a no gives you nothing to put on the map."},
      {t:"“Is your password strong, and do you share it with anyone?”", why:"The question sounds like a test, so people may protect themselves and not tell you how things work."}]},
    {id:"t6u8-l1-x3", after:4, type:"number", q:"A food co-op’s small shop has a member list with 612 rows. Another list has 634. Each member paid $25 for a share. How many dollars of shares are missing from the small shop’s list?", answer:550, tol:0, unit:"dollars", why:"The small shop’s copy is missing 634 − 612 = 22 members, and 22 × 25 = **$550**. The money isn’t lost, but one of the two lists gives a wrong picture.", wrongs:[{v:22, tol:0, why:"You found the number of missing members. Now multiply it by the price of a share."},{v:15850, tol:0, why:"You multiplied 634 × 25, which gives the shares of all the members. You need only the missing ones."}], hint2:"Find the missing members first, then multiply by 25."},
    {id:"t6u8-l1-x4", after:5, type:"match", q:"Match each line of a system map for a shop’s cold-room sensor with its answer.", pairs:[
      ["Does","Tells the manager if the cold room is too warm","“Does” says what the system is for, in words that anyone understands."],
      ["Needs","The shop’s Wi-Fi and the internet","“Needs” lists the things the system can’t work without. If one of them stops, the system stops too."],
      ["Looked after by","The shop manager","This line names one role inside the shop that is responsible for the system."],
      ["If it stops","Read the thermometer every two hours","This line tells people how to keep the food safe without the system."]]},
    {id:"t6u8-l1-x5", after:5, type:"sort", q:"The internet at one shop fails. What happens to each thing?", buckets:["Stops at once","Still works"], items:[
      {t:"Paying by card", b:0, why:"The card reader has to ask the bank, and it can’t do that without the internet."},
      {t:"Paying in cash at a cash register", b:1, why:"The cash register saves the sale and sends it later. The co-op’s small shop worked like this for a whole afternoon."},
      {t:"A text message about a warm cold room", b:0, why:"The sensor sends its message through the shop’s Wi-Fi and the internet."},
      {t:"Opening the member list on the old office computer", b:1, why:"The spreadsheet is stored on that computer, so it doesn’t need the internet."},
      {t:"Reading new emails from suppliers", b:0, why:"New messages come through the internet."},
      {t:"Reading the thermometer on the cold-room wall", b:1, why:"A person only has to walk over and look, so this is a good plan B."}]},
    {id:"t6u8-l1-x6", after:8, type:"mcq", q:"On the 26th, a co-op’s website stops, and so does the treasurer’s laptop with the accounts. Wages are due on the 28th. The shift leader has two hours. What comes first?", options:[
      {t:"The website, because everybody in the city can see that it is down", why:"Everybody can see that the website is down, but a sign at the door can replace it for a few days."},
      {t:"Both, with one hour for each, so that nobody feels forgotten", why:"Sharing the time equally treats the systems fairly, but not the people who are paid on the 28th."},
      {t:"The website, because the accounts can stop for two days", why:"The accounts can stop for two days in a normal week, but two days from now is payday."},
      {t:"The laptop, because wages are due in two days", ok:true, why:"The right order depends on the date. A late wage hurts people more than a missing web page does."}]},
    {id:"t6u8-l1-x7", after:8, type:"explain", q:"The co-op’s general manager asks, “Why did you spend a whole day talking to people? I could have sent you a list of our computers.” What would you answer?", size:"3–4 sentences", model:"A list of computers shows what you own. It doesn’t show what you depend on. By talking to both shop managers, I learned that the cash registers work without the internet, and that one shop didn’t know. That one fact could save you an afternoon’s sales, and it costs a sheet of paper.", points:["Says the difference between devices and what the work depends on","Uses one finding from the notes","Is polite and has no jargon"]}
   ],
   apply:{intro:"Start your own plan for the practice case, the food co-op with two shops. Keep it in one document: you will add to it in each lesson.",
    tasks:[
     {t:"Write Parts 1 and 2", how:[
       "**Part 1: What matters most.** Two or three sentences: what the co-op does, and what you protect first, second and third.",
       "**Part 2: System map.** One row for each of the seven systems from Your turn 2: what it needs, how long it can stop, what people do then, and which role owns it.",
       "Mark the row that worries you most, and write one sentence that says why.",
       "Write down two questions that you would still like to ask the co-op."],
      write:"Part 1: What matters most…\nPart 2: System | Needs | Can stop for | Until then | Owner\nThe row that worries me most, and why…\nTwo open questions…"}],
    proof:"Parts 1 and 2 of your plan: a short statement of what matters most, and a map with seven rows, each with an owner."},
   read:[{book:"ofis", where:"Section 5.3 “Information Security and Risk Management Strategies”: “Phase 1: Risk Identification”", note:"How larger organizations begin the same kind of work."}],
   sources:[
    {t:"The Record (July 3, 2021), Supermarket chain Coop closes 800 stores following Kaseya ransomware attack", url:"https://therecord.media/supermarket-chain-coop-closes-800-stores-following-kaseya-ransomware-attack/"},
    {t:"Truesec, Coop’s business restored within 6 days after Kaseya attack (the response company’s own account)", url:"https://www.truesec.com/hub/blog/back-in-business-after-the-largest-ransomware-attack-of-all-time"},
    {t:"NIST (2024), Cybersecurity Framework 2.0: Small Business Quick-Start Guide, NIST SP 1300 (Identify)", url:"https://csrc.nist.gov/pubs/sp/1300/final"}
   ]
  },
  /* ===================== LESSON 2 · Plan its systems and accounts ===================== */
  {id:"t6u8-l2", title:"Plan its systems and accounts", minutes:65,
   hook:{q:"In April 2018, the US delivery company Drizly gave one executive access to its program code for a one-day event. How long did that access stay open?", options:["Until midnight on the same day","For about a week","For more than two years","It was never opened by mistake"], answer:2,
     reveal:"**For more than two years.** The event was over in a day, but nobody closed the access. In July 2020, an intruder used it. According to the US Federal Trade Commission, data about 2.5 million customers was taken. In this lesson you decide which systems the co-op needs, who may use them, and who closes the doors."},
   goals:[
     "Decide for each system: keep it, set it up better, subscribe, build or stop",
     "Plan accounts by role, so that people can do their job and no more",
     "Separate the shop’s own network from the guests’ network",
     "Add up the cost for a year, and check it against three limits"
   ],
   learn:[
    {h:"One day of access", body:[
      "**Practice case:** you go on planning for the food co-op with two shops. Its fact sheet is in Lesson 1. First comes a real case: the delivery company Drizly.",
      {lead:"Drizly was a company that delivered beer, wine and spirits from local stores. In April 2018, it held a one-day event for programmers. One executive got access to the place where the company kept its program code."},
      "The executive never used that access again. Later, the executive moved to a different company in the same group. Nobody checked the access, and nobody ended it.",
      "According to the Federal Trade Commission (FTC), three small facts then came together. The executive’s account had a seven-character password. The same password protected other accounts, and it had been exposed in another company’s data breach. A second sign-in step was available, but Drizly didn’t require it.",
      "In July 2020, an intruder signed in. The code contained further passwords, and those opened the customer database. Drizly didn’t notice. It learned about the theft from the media and from social media.",
      "In 2023 the FTC made its order final. Drizly had to delete data it didn’t need, collect less, and require a second sign-in step for employees. The co-op in our practice case has the same open door: the former volunteer moved away, and the old password still works."
    ]},
    {h:"Five choices for every system", body:[
      "For each row of your map, you have five choices.",
      {table:[["Choice","When it fits","At the co-op"],["**Keep** it","It works, and someone looks after it","The cash register system"],["**Set it up better**","The tool is fine, but the settings or habits aren’t","The Wi-Fi at the main shop"],["**Subscribe**","Many organizations need the same thing","Email and shared files, with an account for each person"],["**Build** it","Nobody sells what you need, and you can pay for years of care","Nothing"],["**Stop** it","The risk is bigger than the use","The nine-year-old computer; one Wi-Fi password for customers and cash registers"]]},
      "“Keep” is a real decision. A plan that replaces everything is expensive, and it makes 14 people learn everything again in the same month.",
      "These are the practice prices for your plan.",
      {table:[["Item","Price"],["Online office service: full account (email, shared files, all settings)","$7 a month for each person"],["The same service: light account (email and schedule on a phone)","$3 a month for each person"],["Separate backup service for the online files","$25 a month"],["Password manager","$4 a month for each person"],["Mobile internet for one shop, used when the line fails","$120, then $15 a month"],["New computer","$650"],["New router with a guest network","$140"],["External drive with encryption","$80"],["Help from an IT company","$60 an hour, or $220 a month for a contract"],["The website’s name","$20 a year"]]}
    ]},
    {h:"Your turn 1: where should the member list be?", body:[
      {h:"Your turn 1"},
      "The list holds names, emails, phone numbers and shares for 634 people. There are two copies, and they disagree. The co-op has three offers.",
      {table:[["","A. Shared file","B. Cash register system’s member module","C. Built for the co-op"],["What it is","One spreadsheet in the online office service","An extra part of the system they already have","New software from a local developer"],["Cost","Nothing extra","$30 a month","$7,500, and later changes cost more"],["Good","Ready in a day; everybody knows spreadsheets","Members are linked to sales; fewer typing mistakes","Does exactly what they ask for"],["Less good","People must type carefully","Uses 1/5 of the monthly limit","Only one developer understands it"]]},
      "Choose one for the first year. Give a reason, and say what would change your mind. Our answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**We chose A for the first year.** The real problem is that there are two lists, and one shared file solves it. The co-op can change its mind later.",
      "**B is a good answer too,** if you make room for $30 a month somewhere else. We would look at it again after the members’ meeting, or if typing mistakes continue.",
      "**C doesn’t fit.** It costs more than the whole budget. Building also means years of repairs after the first bill ({{it-buy-build-subscribe}}).",
      "Before the two lists become one, someone has to compare them. Which 22 people are missing? Did anyone’s phone number change in only one copy? That is an afternoon’s work for a person."
    ]},
    {h:"An offer with AI in it", body:[
      "The cash register company also offers “smart ordering”. It predicts how much bread, milk and fruit each shop will sell. It is free for three months, and then it costs $40 a month.",
      "You know from Unit 4 what to ask: **what did it learn from?** The company says, “From sales in large city stores.” The co-op’s small shop is very different. People there may buy other things, and none of the examples came from a shop like it.",
      "Test it on weeks that are already over, before anyone orders by it.",
      {table:[["Week","Loaves sold a day","The AI said","The manager’s order"],["1","38","60","40"],["2","41","60","40"],["3","35","60","40"],["4","42","60","40"]]},
      "On average, the orders of the small shop’s manager are off by 2 or 3 loaves a day. The prediction is off by about 21. The offer may work better at the main shop, or after it has learned from the co-op’s own sales. For now the answer is “not this year”."
    ]},
    {h:"One person, one account, one role", body:[
      "Today, 14 people and the former volunteer know the password for one mailbox. If a strange email goes out, nobody can say who sent it. If one person leaves, everybody needs a new password, so nobody changes it.",
      "Unit 1 gave you the better way: every person has an account, and the account has a **role** ({{it-accounts-and-roles}}). A new assistant gets the assistant role, and nobody has to think about each permission.",
      "A shared address such as hello@ can stay. In most office services, a shared mailbox has no password of its own. Five people open it, each from their own account.",
      "Two accounts need extra care: the **admin** accounts, which can create and delete all the others. The shift leader should have a normal account for daily work and a separate one for admin work. An admin account has no mailbox, so in this office service it costs nothing extra. A second admin account is for the day when the shift leader is ill. Its sign-in details go into a sealed envelope in the safe."
    ]},
    {h:"Your turn 2: who may do what?", body:[
      {h:"Your turn 2"},
      "For each role, write what the person needs and one thing that they don’t need.",
      {list:["Shop assistant","Shop manager","Treasurer","General manager","Shift leader (3 hours a week for IT)"]},
      "Then answer one more question: who gets a full account at $7, and who gets a light one at $3?"
    ]},
    {h:"Check Your turn 2", body:[
      {table:[["Role","Needs","Doesn’t need"],["Shop assistant","Schedule, own email, selling at the cash register","Members’ phone numbers; changing prices"],["Shop manager","Prices, refunds, orders, member list","The wages folder"],["Treasurer","Accounts, wages, who has paid a share","Changing prices"],["General manager","All shared folders, reports","An admin account for daily work"],["Shift leader","A normal account, plus a separate admin account","Opening the wages folder “to check”"]]},
      {ex:"**Part 3: Systems and accounts**\n**Keep** the cash registers and card readers. **Subscribe** to one online office service for email, files, the accounts and the member list. **Stop** using the nine-year-old computer and the treasurer’s own laptop for co-op work: both get new co-op computers. **Set up better** the cold-room messages: they go to two people, and we send a test message on the first Tuesday of each month.\n**Accounts:** 5 full (three managers, the treasurer, the shift leader) and 9 light (the other assistants). A second sign-in step for everyone.\n**Starting:** the shop manager writes to the shift leader three days before.\n**Leaving:** the account is closed at the end of the last working day. The shift leader writes the date in the staff list.\n**Twice a year:** the shift leader and the general manager read the list of accounts together, and close what nobody needs.\n**The former volunteer:** we say thank you, move the website’s name to the co-op, and change every old password.", label:"Model plan, Part 3"},
      "The last line is good for the volunteer as well. If something goes wrong next year, nobody will need to ask whether an old password was the cause.",
      "An admin could open almost anything. So the shift leader opens other people’s files only when they ask, and writes it down. Unit 7 explains why it also protects people who do nothing wrong ({{it-support-privacy}})."
    ]},
    {h:"Two networks in each shop", body:[
      "Customers, cash registers, tablets and cold-room sensors all use the same Wi-Fi now, with a password on the wall. Unit 2 showed the problem ({{it-subnets}}): on a [[it-flat-network|flat network]], one infected phone can try to reach everything else.",
      {fig:'<svg viewBox="0 0 340 372"><defs><marker id="t6u8a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-lup" x="110" y="8" width="120" height="38" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Internet</text><path class="d-ink" d="M170 46 V74" stroke-width="2"/><rect class="d-gold" x="50" y="76" width="240" height="52" rx="8" stroke-width="2"/><text x="170" y="98" text-anchor="middle">Router with two networks</text><text class="s" x="170" y="116" text-anchor="middle">and a rule between them</text><path class="d-ink" d="M90 128 V160" stroke-width="2" marker-end="url(#t6u8a1)"/><path class="d-ink" d="M250 128 V160" stroke-width="2" marker-end="url(#t6u8a1)"/><rect class="d-sage" x="10" y="162" width="152" height="176" rx="10" stroke-width="2"/><text x="86" y="184" text-anchor="middle">Shop network</text><text class="s" x="86" y="201" text-anchor="middle">password for staff only</text><text x="26" y="230">Cash registers</text><text x="26" y="252">Card readers</text><text x="26" y="274">Office computer</text><text x="26" y="296">Stock tablets</text><text x="26" y="318">Cold-room sensor</text><rect class="d-soft" x="178" y="162" width="152" height="176" rx="10" stroke-width="2"/><text x="254" y="184" text-anchor="middle">Guest network</text><text class="s" x="254" y="201" text-anchor="middle">password on the wall</text><text x="194" y="230">Customers</text><text x="194" y="252">Staff’s own phones</text><path class="d-ink" d="M164 285 H176" stroke-width="2"/><path class="d-ink" d="M163 276 L177 294 M177 276 L163 294" stroke-width="2.5"/><text class="s" x="170" y="360" text-anchor="middle">Guests reach the internet, not the registers.</text></svg>', alt:"One router makes two networks in a shop. The shop network has a password for staff only and contains the cash registers, card readers, office computer, stock tablets and cold-room sensor. The guest network has its password on the wall and is for customers and staff’s own phones. Both reach the internet, but the way between the two networks is blocked.", cap:"The sign on the wall can stay. It now opens only the guest network."},
      "The router at the main shop can already do this, so it needs only new settings. The one at the small shop can’t, so it needs a new router for $140. Both get a new admin password, because the volunteer knows the old one.",
      {ex:"**Networks:** two in each shop. One is for the co-op’s own devices, and the other is for customers and staff’s own phones.", label:"Model plan, Part 3 (the last line)"}
    ]},
    {h:"Add it up", body:[
      "A plan that costs too much is only a wish. As with a cloud bill ({{it-cloud-costs}}), multiply, add, and look at the whole year. The model plan uses these items. Some of them are for Lesson 3.",
      {table:[["Paid once","","Paid every month",""],["2 computers","$1,300","5 full accounts","$35"],["1 router","$140","9 light accounts","$27"],["1 mobile internet set","$120","Backup service","$25"],["2 external drives","$160","Password manager, 5 people","$20"],["8 hours of help","$480","Mobile internet","$15"],["**Together**","**$2,200**","**Together**","**$122**"]]},
      {ex:"$122 × 12 months = $1,464\n$2,200 + $1,464 + $20 for the website’s name = **$3,684**\n\nLimit 1: first year at most $4,500 ✓\nLimit 2: at most $150 a month ✓\nLimit 3: at least $400 unspent ✓ ($816 is left)", label:"Practice case: the year in five lines"},
      "With the member module, the plan would need $152 a month: $2 too much. With the help contract, it would need $342. We take eight hours of help for the difficult days, and no contract."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**On your last day in a job:** good workplaces have a list of what to give back and what to close. If yours doesn’t, offer to write one.","**In your own subscriptions:** a free trial is a monthly cost with a delay. Put the end date in your calendar.","**In a café or a hotel:** a separate guest network protects their cash registers from you. It doesn’t promise to protect you from the other guests, so keep your device up to date on [[public-wifi|public Wi-Fi]]."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Replacing everything at the same time","Keep what works, and change one thing at a time"],["Giving everyone full access, “to be nice”","Give what the role needs, and answer requests quickly"],["Planning how people start, but not how they leave","Write both on the same page"]]}
    ]},
    {h:"Key terms", body:[{terms:["it-system-owner","it-role","it-offboarding","admin-account"]}]}
   ],
   try:[
    {id:"t6u8-l2-x1", after:0, type:"mcq", q:"Which habit would have closed Drizly’s open door before 2020?", options:[
      {t:"A faster internet connection for the programmers", why:"A faster connection doesn’t change who is allowed to sign in."},
      {t:"A list of accounts that someone reads twice a year", ok:true, why:"Nobody had used the access for two years. A person reading the list would ask, “Does anyone still need this?”"},
      {t:"A rule that executives may never join events for programmers", why:"It was fine to join the event, but the access stayed open afterwards."},
      {t:"A larger database, so that customer data is harder to find", why:"A large database doesn’t protect the data. The intruder found passwords that led straight to it."}]},
    {id:"t6u8-l2-x2", after:1, type:"sort", q:"A small theater is planning its systems. Which choice fits each one?", buckets:["Keep","Set it up better","Subscribe","Stop"], items:[
      {t:"The ticket printer is six years old, works every night, and the maker still supports it", b:0, why:"The printer works and is still supported, so its age alone is no reason to replace it."},
      {t:"The shared calendar is good, but anyone on the internet can see it", b:1, why:"The calendar itself is fine. It has one wrong setting, which you can change."},
      {t:"They need to send a newsletter to 900 people each month, and have no tool", b:2, why:"Thousands of organizations need the same thing, so a ready-made service is cheaper and safer than building one."},
      {t:"An old server still runs, but nobody has used its files for three years", b:3, why:"The server costs power and care, and attackers could use it. Copy the files that must be kept, and then stop it."},
      {t:"The office door code hasn’t changed since the theater opened", b:1, why:"The lock works, but nobody ever changes the code, so many former staff still know it."}]},
    {id:"t6u8-l2-x3", after:4, type:"number", q:"Use the table with four weeks of bread sales. On average, how many loaves a day is the AI’s prediction wrong?", answer:21, tol:0, unit:"loaves", why:"The AI’s predictions are wrong by 22, 19, 25 and 18. Together that makes 84, and 84 ÷ 4 = **21**. The manager’s differences are 2, 1, 5 and 2, which is 2.5 on average.", wrongs:[{v:84, tol:0, why:"You added up all four weeks. Now divide the sum by 4."},{v:2.5, tol:0, why:"You found the average for the manager’s orders. Use the column with the AI’s prediction."},{v:39, tol:0, why:"You found the average number of loaves sold. Compare each week with 60."}], hint2:"Subtract the loaves sold from 60 for each week, then find the average of the four results."},
    {id:"t6u8-l2-x4", after:7, type:"spot", q:"An IT helper wrote this account plan for a pet store. Tap the parts that open a door too wide or leave it open.", ask:"opens a door too wide or leaves it open", parts:[
      {t:"Each of the six workers gets an account with their own name", flag:false, why:"When each person has an account, you can see who did what. You can also close one account without touching the others."},
      ". ",{t:"All six are admins, so that nobody has to wait for help", flag:true, why:"If all six are admins, one stolen password gives control over everything. One or two admin accounts are enough."},
      ". ",{t:"The bookkeeper can open the wages folder", flag:false, why:"The bookkeeper needs the wages folder to pay people, so this access is fine."},
      ". ",{t:"When someone leaves, we will close the account when we have time", flag:true, why:"“When we have time” often means never. Write down a day and the name of the person who’ll do it."},
      ". ",{t:"The holiday helper uses the account of a worker who left", flag:true, why:"The records would show the wrong name, and the old worker may still know the password."},
      ". ",{t:"Everyone uses a second sign-in step", flag:false, why:"If someone steals a password, they still can’t get in with the password alone."},"."]},
    {id:"t6u8-l2-x5", after:8, type:"mcq", q:"A shop has a network for its cash registers, office computer and cold-room sensor, and another for guests. A customer’s phone with harmful software joins the guest one. What can it most likely reach?", options:[
      {t:"The cash registers, because all the traffic still goes through one router", why:"One router can keep networks apart. It has a rule that blocks the way from the guests to the shop network."},
      {t:"Nothing at all, because a guest network checks phones for harmful software", why:"A guest network doesn’t examine phones. It only limits where they can go."},
      {t:"The internet, but not the cash registers or the office computer", ok:true, why:"The guest network leads out to the internet, but the way to the shop network is closed."},
      {t:"The cold-room sensor, because it uses Wi-Fi and not a cable", why:"The sensor uses Wi-Fi too, but it is on the shop network, which has its own password."}]},
    {id:"t6u8-l2-x6", after:9, type:"number", q:"The co-op thinks about mobile internet for the small shop as well: $120, then $15 a month. What would the whole first year cost? The model plan costs $3,684.", answer:3984, tol:0, unit:"dollars", why:"The first year of mobile internet costs 15 × 12 = 180, and 180 + 120 = 300. With the plan, that’s $3,684 + $300 = **$3,984**. You’d have $516 of the $4,500 left and still meet all three limits, so you could defend this choice.", wrongs:[{v:3819, tol:0, why:"You added only one month: 120 + 15. The first year has 12 months."},{v:3864, tol:0, why:"You added the 12 monthly payments but not the $120 for the equipment."},{v:300, tol:0, why:"You found the extra cost. Now add it to the plan’s $3,684."}], hint2:"Work out 15 × 12, add 120, and then add the result to 3,684."},
    {id:"t6u8-l2-x7", after:7, type:"explain", q:"An assistant at the co-op says, “My own account, a second sign-in step… Don’t you trust us?” Write a friendly answer.", size:"3–4 sentences", model:"We trust you, and this protects you too. With one shared password, everyone is a suspect if something goes wrong. With your own account, nobody can send a message in your name. The second step takes a few seconds, and it stops a stranger who has found your password.", points:["Takes the worry seriously","Shows how the change helps the assistant","Explains the second step in plain words"]}
   ],
   apply:{intro:"Now add Part 3 to your plan. Your choices can be different from ours, if you can give reasons and the sums are right.",
    tasks:[
     {t:"Write Part 3 and a first budget", how:[
       "For each system on your map, write one of the five choices and a short reason.",
       "Make a role table: what each role needs, and one thing it doesn’t need.",
       "Write one line for people who start, one for people who leave, one for the former volunteer, and one for the networks.",
       "Use the price list to add up your costs: paid once, paid each month, and the whole year. Check the three limits: $4,500, $150 a month, and $400 unspent."],
      write:"Part 3: Systems and accounts\nSystem | Choice | Reason\nRole | Needs | Doesn’t need\nStarting… Leaving… Former volunteer… Networks…\nPaid once… Paid each month… First year… Left over…"}],
    proof:"Part 3 of your plan: a choice for each system, a role table with five roles, and a budget that meets all three limits."},
   read:[{book:"ofis", where:"Section 5.2 “Security Technologies and Solutions”", note:"More about the tools behind accounts and networks, at college level."}],
   sources:[
    {t:"US Federal Trade Commission, In the Matter of Drizly, LLC, and James Cory Rellas: complaint and consent agreement (paragraphs 17–24)", url:"https://www.ftc.gov/system/files/ftc_gov/pdf/2023185-drizly-combined-consent.pdf"},
    {t:"US Federal Trade Commission, In the Matter of Drizly, LLC: Decision and Order (delete data, collect less, second sign-in step)", url:"https://www.ftc.gov/system/files/ftc_gov/pdf/202-3185-Drizly-Decision-and-Order.pdf"},
    {t:"US Federal Trade Commission, Drizly: Analysis of Proposed Consent Order to Aid Public Comment", url:"https://www.ftc.gov/system/files/ftc_gov/pdf/202-3185-Drizly-AAPC.pdf"},
    {t:"NIST (2024), Cybersecurity Framework 2.0: Small Business Quick-Start Guide, NIST SP 1300 (Protect)", url:"https://csrc.nist.gov/pubs/sp/1300/final"},
    {t:"PCI Security Standards Council (April 2024), Data Security Essentials for Small Merchants: Guide to Safe Payments, version 3.0", url:"https://listings.pcisecuritystandards.org/pdfs/Small_Merchant_Guide_to_Safe_Payments.pdf"}
   ]
  },
  /* ===================== LESSON 3 · Plan its security and backups ===================== */
  {id:"t6u8-l3", title:"Plan its security and backups", minutes:65,
   hook:{q:"In April 2025, attackers got into the computer systems of the Co-op, a large British food store group. What did its IT team do on April 30?", options:["Shut down some of its own systems","Paid the attackers","Changed the prices in every store","Asked customers to stop using cards"], answer:0,
     reveal:"**It shut down some of its own systems.** That hurt sales. But according to the chief executive at the time, the attackers were removed before they could start ransomware. A small organization can prepare for such a decision with one page of paper. In this lesson you plan the protection, the backups and that page."},
   goals:[
     "Use the six jobs of security to find what is missing",
     "Choose a few protections that fit the money and the time",
     "Plan backups that survive a mistake, a theft and an attack",
     "Write a one-page emergency plan that a tired person can follow"
   ],
   learn:[
    {h:"Turning the systems off", body:[
      "**Practice case:** you go on planning for the small food co-op with two shops. Its fact sheet is in Lesson 1. First comes a real case: the big Co-op in the United Kingdom.",
      {lead:"The Co-op in the United Kingdom is a company with about 2,300 food stores. In April 2025, attackers got into its systems."},
      "On April 30, the company shut down some of its systems to contain the threat. Deliveries were disrupted, and shelves were empty for weeks. The company later said that, in the first half of 2025, the attack cut its sales by £206 million and its profit by £80 million.",
      "The attackers had already copied the names and contact details of all 6.5 million members. The chief executive at the time, Shirine Khoury-Haq, apologized on television. She also said that the attackers were removed before they could use ransomware.",
      "Two lessons fit our small practice co-op. First, **stopping early can limit the damage**, and someone must be allowed to do it. Second, **data that was copied can’t be brought back**. Backups repair lost files, not lost privacy. So the plan needs protection before, and recovery after."
    ]},
    {h:"Six jobs, one team", body:[
      "Unit 5 described six jobs of security ({{it-six-security-jobs}}), from a framework by the US standards institute NIST. Use them as a checklist. An empty row shows you what is missing.",
      {table:[["Job","At the co-op today","In the plan"],["**Govern**: who decides?","Nobody has this job","The general manager decides, and gets a report from the shift leader each month"],["**Identify**: what do we have?","Your map from Lesson 1","Read the map again twice a year"],["**Protect**: make it harder","One shared password","Own accounts, a second sign-in step, updates, two networks"],["**Detect**: notice it","Luck","Alerts go to two people; staff report strange things"],["**Respond**: act","“Ask the old volunteer”","One emergency page at each cash register"],["**Recover**: come back","A USB stick in a bag","Backups, and a test every three months"]]},
      "Most of the right side costs no money. It costs a decision, and an hour of someone’s week."
    ]},
    {h:"Which dangers come first?", body:[
      "Ask two questions about each danger: how likely is it here, and how much would it hurt?",
      {table:[["Danger","How likely?","How bad?"],["A false email: “We are your supplier, and we have a new bank account”","Likely. Every shop pays invoices","A month’s payment may be gone"],["A stolen or guessed password","Likely, with one shared password","Someone reads the mailbox and writes in our name"],["A broken, lost or stolen laptop","Likely over a few years","The accounts and wages are gone"],["Ransomware","Less likely, but possible","Everything stops, and data may be copied"],["Someone breaks into the office at night","Less likely","Two computers; the shop opens the next day"]]},
      "Notice the first row. The danger is a person who writes a good story, and no program will catch every one. The protection is a habit: **when bank details change, call the supplier on the number you already have**, never the number in the email. A second person then approves the change."
    ]},
    {h:"Your turn 1: five protections", body:[
      {h:"Your turn 1"},
      "The shift leader has 3 hours a week for IT. Choose **five** of these nine ideas for the first year. Put them in order, and say which danger each one helps against.",
      {ol:["A second sign-in step for all accounts","A camera system for $2,000","Automatic updates on every device","The two-person rule for new bank details","New, difficult passwords for everybody every month","A password manager for the five people with many passwords","A 60-page security policy","A ten-minute talk about strange emails at a staff meeting, twice a year","Screen locks and encryption on computers and tablets"]}
    ]},
    {h:"Check Your turn 1", body:[
      "Our five are 1, 4, 3, 6 and 8. You could defend 9 instead of 6, and it is often free. We added it as a setting on the new computers.",
      {list:["**The cameras** cost almost half of the budget. They help with the break-in, which came last on our list.","**New passwords every month** sound strict. In practice, people choose weak ones or write them on the cash register. Current NIST guidance says that services must not demand regular changes. A password must change when there is evidence that someone else has it.","**The 60-page policy** will be read once, by the person who wrote it."]},
      {ex:"**Part 4: Protection**\n1. **Stolen passwords:** a second sign-in step for all 14 people. Managers and the treasurer first.\n2. **False bills:** when bank details change, call the known number. A second person approves.\n3. **Ransomware:** automatic updates on all devices. The shift leader checks them on the first Tuesday of the month.\n4. **Guessed or shared passwords:** a password manager for five people. No passwords on paper at the cash registers.\n5. **Strange emails:** ten minutes at a staff meeting, twice a year. **Anyone who reports a mistake quickly is thanked, not blamed.**\n**We also:** lock screens, encrypt computers and tablets, never write down card numbers, and keep only the member data that we use.", label:"Model plan, Part 4"},
      "The sentence about blame is a security tool. A person who fears trouble waits until tomorrow."
    ]},
    {h:"Backups: how much work can we do again?", body:[
      "In Lesson 1 you asked how much work people can afford to do again. Now the answer becomes a timetable. If the treasurer can repeat one day of typing, the accounts need a backup every night.",
      "Each copy fails in its own way, so one isn’t enough. Unit 3 used the 3-2-1 rule: three copies, on two kinds of storage, with one somewhere else ({{it-backup-plan}}).",
      {fig:'<svg viewBox="0 0 340 404"><defs><marker id="t6u8a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10z"/></marker></defs><rect class="d-lup" x="10" y="8" width="320" height="66" rx="10" stroke-width="2"/><text x="24" y="30">1 Working files, online</text><text class="s" x="24" y="48">accounts, member list, order sheets</text><text class="s" x="24" y="65">change all day</text><path class="d-ink" d="M170 74 V116" stroke-width="2" marker-end="url(#t6u8a2)"/><text class="s" x="182" y="99">every night at 2 a.m.</text><rect class="d-gold" x="10" y="118" width="320" height="84" rx="10" stroke-width="2"/><text x="24" y="136">2 Backup service, another company</text><text class="s" x="24" y="153">its own sign-in; keeps 30 days</text><text x="24" y="175">Helps if a file is deleted or an</text><text x="24" y="191">account is stolen</text><path class="d-ink" d="M170 202 V244" stroke-width="2" marker-end="url(#t6u8a2)"/><text class="s" x="182" y="227">every Friday, by hand</text><rect class="d-sage" x="10" y="246" width="320" height="84" rx="10" stroke-width="2"/><text x="24" y="264">3 External drive, unplugged</text><text class="s" x="24" y="281">goes to the other shop in the van</text><text x="24" y="303">Helps if everything online is lost</text><text x="24" y="319">or locked</text><path class="d-ink" d="M170 330 V356" stroke-width="2" marker-end="url(#t6u8a2)"/><rect class="d-rose" x="10" y="358" width="320" height="38" rx="10" stroke-width="2"/><text x="170" y="382" text-anchor="middle">Test: open a file from 2 and from 3</text></svg>', alt:"Three copies of the co-op’s files. Copy 1 is the working files online, which change all day. Every night at 2 a.m. a backup service from another company makes copy 2, with its own sign-in, and keeps 30 days of versions. It helps if a file is deleted or an account is stolen. Every Friday someone makes copy 3 on an external drive, which is unplugged and goes to the other shop. It helps if everything online is lost or locked. At the end, a test opens a file from copy 2 and from copy 3.", cap:"Each copy protects against a failure that the one above it can’t survive."},
      "Two drives take turns. On Friday, the treasurer copies the files to the drive at the main shop. The van takes it to the safe at the small shop and brings the other one back.",
      "Shared online files are **not** a backup of themselves. If someone deletes a row in the member list, it disappears for everybody at the same moment. The backup is the version from last night."
    ]},
    {h:"Your turn 2: test this backup plan", body:[
      {h:"Your turn 2"},
      "Imagine that the treasurer likes the idea and sends you a simpler version. Find three weak places, and repair each one.",
      {ex:"“I’ll buy one external drive and leave it plugged into my computer, so it copies all day. I’m sure it works, because the light on it is green. I’ll keep only the newest copy, to save space. If anything happens, I know how to get the files back.”", label:"Practice case: the treasurer’s version"},
      "Our answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {table:[["Weak place","What could happen","Repair"],["The drive is always plugged in","Ransomware or a power surge reaches both copies","Unplug it, and keep it in the other shop"],["Only the newest copy","A damaged file replaces the good one, and nobody notices for a week","Keep versions for 30 days"],["Nobody has tested it","The green light shows that the drive has power, not that the files open","Open real files from it every three months"]]},
      "There is a fourth one too: only the treasurer knows how to get the files back. The steps belong on paper, where the shift leader can find them.",
      {ex:"**Part 5: Backups**\n**What:** accounts and wages, the member list, order sheets, the staff schedule.\n**How often:** every night to a backup service; every Friday to an external drive.\n**We can lose at most:** one day of work.\n**Where:** the service has its own sign-in, which only the shift leader and the treasurer use. The drives are encrypted, and one is always at the other shop.\n**Test:** on the second Tuesday of March, June, September and December. The treasurer opens last week’s accounts and the shift leader opens the member list, on a **different** computer. They compare the last ten lines, and write down the date and how long it took.\n**Cash registers:** the supplier keeps this data. We ask in writing how often it makes backups, and we print the price list every Monday.", label:"Model plan, Part 5"},
      "When you rent a system, the supplier does part of the work, and you should know which part ([[shared-responsibility-model]])."
    ]},
    {h:"One page for a bad morning", body:[
      "In an emergency, people need the first five steps and the phone numbers. Print the page, because the computer may be the thing that is broken ({{it-incident-planning}}).",
      {ex:"**Part 6: If something goes wrong**\n**A screen shows a strange message, or files won’t open:**\n1. Disconnect that device from the network: pull out the cable or turn off its Wi-Fi. Leave it switched on. Delete nothing.\n2. Write down the time and what you see. Take a photo of the screen.\n3. Call the shift leader. No answer in 10 minutes? Call the IT company, and then the general manager.\n4. **Any shop manager may disconnect the whole shop from the internet.** You don’t have to ask first.\n5. Keep selling: open the blue box. It holds the price list, a receipt book, a sign that says “Cash only today”, and the thermometer sheet.\n\n**Money sent to the wrong account?** Call the bank first, in the same minute.\n**Someone may have seen members’ data?** The general manager calls the data protection office. The number and the time limit are written here: ______\n**Only the general manager** speaks to members and the press. We say what we know, what we don’t know, and when we will say more.\n**Never** answer the attackers or pay them on your own.", label:"Model plan, Part 6"},
      "The blue box is a **[[it-paper-day-kit|paper day kit]]**: what a shop needs to work for one day without computers. Step 4 is the small version of the decision on April 30. Without that sentence, a careful manager would lose half an hour looking for permission.",
      "The rules about reporting stolen data differ between countries, and the time limits can be short. Look them up before you need them, with the official office or a lawyer, and write the answer on the page."
    ]},
    {h:"Practice it in twenty minutes", body:[
      "A plan that nobody has practiced is a guess. The co-op can do a small version of Unit 5’s practice emergency, with coffee, before the shop opens.",
      {ol:["The shift leader reads a card: “It’s Saturday, 11 a.m. A cash register shows a message that you can’t close.”","A shop manager takes the page and says each step aloud. Nobody helps.","Someone writes down each place where the manager stops or guesses.","They open the blue box. Is everything in it? Is the price list from this week?","They change the page the same day."]},
      "A practice like this finds gaps that nobody sees on paper. Suppose the manager disconnects the whole shop first, as step 4 allows. Now the shop’s phone is dead, because it works through the internet. So step 3 needs one more sentence: “Use your own mobile phone.”"
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**At work:** find the emergency page. If it is only on a computer, ask for a printed copy.","**At home:** you have photos and documents on one phone. Ask the co-op’s question: how much could I afford to lose? ({{restore-test}} shows how to test your own copy.)","**In messages from companies:** after a theft of data, look for three things: what was taken, what wasn’t, and what you should do now."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Buying a product for each danger","Start with habits and settings that are free"],["Writing the emergency plan only for IT people","Write it for the person who is at the cash register on Saturday"],["Keeping data “because we might need it”","Delete what you don’t use. Nobody can steal it then"]]}
    ]},
    {h:"Key terms", body:[{terms:["it-recovery-order","it-paper-day-kit","ransomware","backup","shared-responsibility-model"]}]}
   ],
   try:[
    {id:"t6u8-l3-x1", after:1, type:"match", q:"Match each action with the job of security that it belongs to.", pairs:[
      ["Reading the list of devices again in August","Identify","You find out what you have. You can’t protect a tablet that you’ve forgotten about."],
      ["Turning on a second sign-in step","Protect","The second step makes a stolen password much less useful."],
      ["Sending sign-in alerts to two people","Detect","With alerts, you notice a strange sign-in, even when one of the two people is on vacation."],
      ["Disconnecting a cash register that shows a strange message","Respond","When you disconnect the cash register, you limit the damage while you find out what happened."],
      ["Opening the accounts from last night’s copy","Recover","With last night’s copy, people can get back to work."]]},
    {id:"t6u8-l3-x2", after:2, type:"mcq", q:"An email from the milk supplier says, “We have changed our bank. Please pay to this new account from today. Questions? Call the number below.” The logo looks right. What should the co-op’s treasurer do?", options:[
      {t:"Call the number in the email, and ask if the change is real", why:"If the email is false, the number belongs to the same people, and they’ll say yes."},
      {t:"Pay a small amount first, to see if it arrives", why:"The small payment will arrive, but at the wrong place. It proves nothing about who owns the account."},
      {t:"Answer the email, and ask for a letter with a signature", why:"Your answer goes to the person who wrote the email, and it’s easy to fake a letter."},
      {t:"Call the supplier on the number from an old invoice", ok:true, why:"The co-op had this number before the email came, so it reaches the real supplier. Then a second person approves the change."}]},
    {id:"t6u8-l3-x3", after:4, type:"sort", q:"A village sports club has a small budget and one helper. Which ideas should it do first?", buckets:["Do it first","Later, or not at all"], items:[
      {t:"Turn on automatic updates on the club’s two computers", b:0, why:"Automatic updates are free, take a few minutes to turn on, and close known weak places."},
      {t:"Buy a program that costs $900 a year and sends 200 alerts a day", b:1, why:"One helper can’t read 200 alerts a day, and an alert doesn’t protect anybody if nobody reads it."},
      {t:"Turn on a second sign-in step for the email account", b:0, why:"A stranger with access to the mailbox could reset other passwords. The second step protects it at no cost."},
      {t:"Write a policy as long as a big company’s", b:1, why:"People will follow one page of rules, but they won’t read a whole book."},
      {t:"Copy the member list to a drive that is kept in another building", b:0, why:"The member list is hard to replace, and a copy costs very little."},
      {t:"Make members change their password on the first day of each month", b:1, why:"People who must change passwords every month choose weak ones. A change makes sense when someone else may know the password."}]},
    {id:"t6u8-l3-x4", after:5, type:"mcq", q:"On Wednesday at 10 a.m., a program damages a co-op’s accounts file. The treasurer notices on Friday at 9 a.m. The backup service copies the files every night at 2 a.m. and keeps 30 days. Which copy is the right one?", options:[
      {t:"The one from Friday at 2 a.m., because it is the newest", why:"The file was damaged on Wednesday, so Friday’s copy has the damage in it too."},
      {t:"The one from Wednesday at 2 a.m.", ok:true, why:"Wednesday’s copy is the last one from before the damage. The treasurer only has to type in the work from Wednesday on again."},
      {t:"The one from Thursday at 2 a.m., because it is in the middle", why:"The damage happened on Wednesday morning, so Thursday’s copy has it too."},
      {t:"The oldest one, because it is certainly safe", why:"The oldest copy is safe, but the treasurer would lose about four weeks of work for no reason."}]},
    {id:"t6u8-l3-x5", after:5, type:"number", q:"Imagine that everything the co-op has online is lost on a Thursday evening. The last external drive was made the Friday before, in the evening. How many days of work must be done again from that drive?", answer:6, tol:0, unit:"days", why:"From Friday evening to Thursday evening is **6 days**: Saturday, Sunday, Monday, Tuesday, Wednesday and Thursday. You’d lose so much work that you use the nightly copy first and the drive only as a last choice.", wrongs:[{v:1, tol:0, why:"You’d lose one day with the nightly service, but in this question that copy is lost too."},{v:7, tol:0, why:"A full week would end on Friday evening, but the files were lost one day earlier."},{v:5, tol:0, why:"The shops are open every day, so count Saturday and Sunday too."}], hint2:"Count the days after Friday evening, up to Thursday evening."},
    {id:"t6u8-l3-x6", after:9, type:"order", q:"A tablet at the co-op’s small shop shows, “Your files are locked.” Put the first steps in order.", items:[
      {t:"Turn off the tablet’s Wi-Fi, and leave it switched on", why:"First, stop the problem from spreading. Don’t switch the tablet off, because that could destroy information that experts need."},
      {t:"Write down the time, and take a photo of the screen", why:"A photo and the time take only a few seconds, and people forget details quickly."},
      {t:"Call the shift leader on your own mobile phone", why:"Now you can tell the shift leader exactly what you see and what you have done."},
      {t:"Open the blue box, and sell for cash", why:"The person who can help knows about the problem, so now you can serve the customers."},
      {t:"Improve the emergency page together, a few days later", why:"Put what you learned on the page, so that it’s there before the next bad morning."}]},
    {id:"t6u8-l3-x7", after:8, type:"explain", q:"A shop manager at the co-op says, “I would never disconnect the whole shop. What if I’m wrong? I’d lose an hour of card sales.” What would you answer?", size:"3–5 sentences", model:"You might be wrong, and that would be all right. An hour with cash only costs us some sales, and we can plug the cable in again. If you are right and wait, the problem may reach every cash register and the office. So we would like you to disconnect first and ask second. The page says that you are allowed to, so nobody will blame you.", points:["Compares the cost of a false alarm with the cost of waiting","Says that the action can be undone","Makes it clear that the manager has permission and won’t be blamed"]}
   ],
   apply:{intro:"Add Parts 4, 5 and 6 to your plan. These are the pages that people will need on a bad day, so keep them short.",
    tasks:[
     {t:"Write Parts 4, 5 and 6", how:[
       "**Part 4: Protection.** Five protections in order, with the danger that each one helps against.",
       "**Part 5: Backups.** What you copy, how often, where the copies are, and how much work you can lose at most. Add a date and a name for the test.",
       "**Part 6: If something goes wrong.** At most half a page: the first steps, whom to call, how to keep selling, and who speaks to members.",
       "Read Part 6 aloud and imagine that you are the newest assistant, alone on a Saturday. Mark every word that you would have to ask about, and change it."],
      write:"Part 4: Protection\n1… against…\nPart 5: Backups\nWhat… How often… Where… Test: who and when…\nPart 6: If something goes wrong\n1… 2… 3…"}],
    proof:"Parts 4, 5 and 6 of your plan: five protections, a backup timetable with a test, and an emergency page of half a page or less."},
   read:[{book:"ofis", where:"Section 5.3 “Information Security and Risk Management Strategies”", note:"See “Phase 3: Risk Mitigation Strategies” and “Response and Recovery”."},{book:"ncsc", where:"The whole page", note:"A short official list for the people behind the accounts."}],
   sources:[
    {t:"Computer Weekly (July 2025), Co-op chief “incredibly sorry” for theft of 6.5m members’ data", url:"https://www.computerweekly.com/news/366627833/Co-op-chief-incredibly-sorry-for-theft-of-65m-members-data"},
    {t:"Co-operative Group (September 25, 2025), Half-year Report (effect on sales and profit)", url:"https://www.investegate.co.uk/announcement/rns/co-operative-group-limited--42tf/half-year-report/9130184"},
    {t:"Computer Weekly (September 25, 2025), Co-op declares cyber attack damage cost it £206m (it says “costs”; the company’s figure is about sales)", url:"https://www.computerweekly.com/news/366632018/Co-op-declares-cyber-attack-damage-cost-it-206m"},
    {t:"Infosecurity Magazine (September 2025), Co-op Records £206m Revenue Loss Following Cyber-Attack", url:"https://www.infosecurity-magazine.com/news/co-op-206m-revenue-loss-cyber/"},
    {t:"UK National Cyber Security Centre, Small organisations guide to cyber security: Backing up your data", url:"https://www.ncsc.gov.uk/collection/small-organisations-guide-to-cyber-security/backing-up-your-data"},
    {t:"NIST (2024), Cybersecurity Framework 2.0: Small Business Quick-Start Guide, NIST SP 1300", url:"https://csrc.nist.gov/pubs/sp/1300/final"},
    {t:"NIST (2025), Digital Identity Guidelines: Authentication and Authenticator Management, SP 800-63B-4 (passwords)", url:"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf"},
    {t:"PCI Security Standards Council (April 2024), Data Security Essentials for Small Merchants: Guide to Safe Payments, version 3.0", url:"https://listings.pcisecuritystandards.org/pdfs/Small_Merchant_Guide_to_Safe_Payments.pdf"}
   ]
  },
  /* ===================== LESSON 4 · Present your plan to a non-technical boss ===================== */
  {id:"t6u8-l4", title:"Present your plan to a non-technical boss", minutes:90,
   hook:{q:"In October 2023, ransomware stopped many of the British Library’s services. In March 2024, the library did something unusual. What was it?", options:["It bought the company that made the software","It closed its website for good","It published a detailed report on its own weaknesses","It moved all its books to another city"], answer:2,
     reveal:"**It published a detailed report on its own weaknesses,** so that others could learn. One of its 16 lessons is about people at the top: they need a clear picture of the risks, because they decide about money and priorities. That picture has to come from someone. This time it is you. In this lesson you finish your plan, and explain it to someone who doesn’t speak IT."},
   goals:[
     "Plan the order of work, with a way back for each change",
     "Turn technical points into effects, costs and decisions",
     "Change the plan when the budget changes, and say what the cut costs",
     "Write the finished plan, and give a two-minute talk about it"
   ],
   learn:[
    {h:"A risk on a list", body:[
      "**Practice case:** you finish your plan for the food co-op with two shops. Its fact sheet is in Lesson 1. First comes a real case: the British Library.",
      {lead:"On the morning of Saturday, October 28, 2023, a member of the British Library’s technology team couldn’t get onto the network. The first signs of the attackers were more than two days old. They had copied about 600 gigabytes of files and damaged many servers."},
      "The library’s own report, published in March 2024, looks for the way in. It can’t be certain. The most likely place was a server for remote access that had no second sign-in step. In 2020, the library had left such servers out of its new sign-in rules, for reasons of cost and practical work.",
      "But **the gap was known.** It was written down as a risk at the time. The report says that its possible effects were perhaps judged too lightly.",
      "A line on a list doesn’t make anyone act. Somebody has to explain it, in words that the people with the budget understand."
    ]},
    {h:"What a boss needs from you", body:[
      "In 2024, the UK’s National Cyber Security Centre published research with board members and security leaders in medium and large organizations. Board members said that technical language was a barrier. Four in five people weren’t sure who was responsible.",
      "The co-op’s general manager decides about your plan, and needs answers to five questions.",
      {ol:["**What do you want from me?** Say it first: a sum, some time, a yes.","**Why now?** One real event is better than ten warnings.","**What will change** for customers, members and staff?","**What does it cost,** this year and each month?","**What can still go wrong?** A true answer makes the other four easier to believe."]},
      "None of these is about technology. That is in the written plan, for the day when someone asks."
    ]},
    {h:"The last part: the order of work", body:[
      "The shift leader has three hours a week, so Part 7 says what happens first, and what waits. Use three habits from Unit 6: small steps, one place first, and a way back ({{it-releases-rollbacks}}).",
      {ex:"**Part 7: Order of work and costs**\n**Week 1, from February 1:** the free things, and one drive. Change every password that the former volunteer knew. Turn on a second sign-in step for the mailbox. Put up the page “Internet down? The cash registers still work.” Make a first safe copy of the accounts.\n**Weeks 2–4:** accounts for all 14 people. The small shop and the treasurer first, then the main shop.\n**Weeks 5–6:** two new computers. The accounts and one member list move online. Nightly backups begin on the same day. First test.\n**Weeks 7–8:** two networks. The small shop first, on a quiet Tuesday evening.\n**Weeks 9–10:** mobile internet at the main shop. The blue boxes. A practice morning.\n**Weeks 11–12:** read the list of accounts, correct the plan, report to the general manager. Everything is ready before the members’ meeting on May 20.\n**Way back:** the old files stay unchanged for a month, and the old router waits in the cupboard.\n**Quiet days:** we change nothing from the 25th to the 28th, because of payday.\n**Cost:** $2,200 once, $122 a month, $20 a year. First year: **$3,684**. Left for surprises: $816.\n**Not this year:** cameras, the member module, smart ordering, a help contract.", label:"Model plan, Part 7"},
      "“Not this year” shows that you thought about these things, and it stops the same question from coming back every month.",
      "The small shop goes first because the shift leader works there, and because a problem would affect fewer people. A test like this is called a *pilot*."
    ]},
    {h:"From IT words to effects", body:[
      "Unit 7 showed how to explain without talking down. Say what a thing **does for people**, and use the technical word only if your listener will meet it on a bill.",
      {table:[["IT words","What the general manager needs to hear"],["We need multi-factor authentication","If someone steals a password, it won’t be enough to get in"],["The network isn’t segmented","A customer’s phone can reach our cash registers. After this change, it can’t"],["We have no offsite backup","If the laptop bag is stolen, our accounts are gone, and so is the copy"],["The old computer is end of life","The maker no longer repairs its weak places, and our member list is on it"]]},
      "If someone can still ask “So what?”, the sentence isn’t finished."
    ]},
    {h:"Your turn 1: repair a first draft", body:[
      {h:"Your turn 1"},
      "Imagine that the shift leader knows the work well, and wants to begin the talk like this.",
      {ex:"“Hi [name]. So, I’ve done an audit, and there are a lot of issues. We have to implement MFA, segment the network, and migrate the legacy files to SaaS with offsite backups. If we don’t, there’s a serious risk of a breach, and then we’re finished, basically. It’s around 3.7K. Is that OK?”", label:"Practice case: the first draft"},
      "Rewrite it in 70 words or fewer. Put the request first, use exact facts from the co-op, and take out the fear. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"“I’m asking for $3,684 this year to look after our technology. Here is why. Fourteen people share one password, and a volunteer who moved away still knows it. Our accounts are on one laptop, and the only copy is in the same bag. With this money, everyone gets their own account, and the accounts are copied every night. May I show you the first month?”", label:"Model opening"},
      "The sum is exact, and the listener can picture the problems. “We’re finished” is gone. Fear can get a quick yes, but it also makes people stop listening. And it wasn’t true: the co-op has had these problems for years.",
      "After a few weeks of this work, the IT words sound normal to you. That happens to everyone who learns a subject ({{curse-of-knowledge-explaining}})."
    ]},
    {h:"A two-minute talk", body:[
      {fig:'<svg viewBox="0 0 340 404"><text x="82" y="20" text-anchor="middle">Written plan</text><text x="258" y="20" text-anchor="middle">Two-minute talk</text><rect class="d-soft" x="8" y="32" width="148" height="360" rx="10" stroke-width="2"/><text x="20" y="62">1 What matters most</text><text x="20" y="110">2 System map</text><text x="20" y="158">3 Systems, accounts</text><text x="20" y="206">4 Protection</text><text x="20" y="254">5 Backups</text><text x="20" y="302">6 If things go wrong</text><text x="20" y="350">7 Order, costs</text><rect class="d-rose" x="186" y="32" width="146" height="50" rx="8" stroke-width="2"/><text x="259" y="54" text-anchor="middle">The request</text><text class="s" x="259" y="71" text-anchor="middle">from Part 7</text><rect class="d-gold" x="186" y="96" width="146" height="50" rx="8" stroke-width="2"/><text x="259" y="118" text-anchor="middle">One story</text><text class="s" x="259" y="135" text-anchor="middle">from Part 2</text><rect class="d-lup" x="186" y="160" width="146" height="82" rx="8" stroke-width="2"/><text x="259" y="184" text-anchor="middle">Three actions</text><text class="s" x="259" y="203" text-anchor="middle">own accounts (3)</text><text class="s" x="259" y="218" text-anchor="middle">copies every night (5)</text><text class="s" x="259" y="233" text-anchor="middle">a page and a box (6)</text><rect class="d-sage" x="186" y="256" width="146" height="50" rx="8" stroke-width="2"/><text x="259" y="278" text-anchor="middle">What it can’t do</text><text class="s" x="259" y="295" text-anchor="middle">from Part 4</text><rect class="d-rose" x="186" y="320" width="146" height="66" rx="8" stroke-width="2"/><text x="259" y="342" text-anchor="middle">First date,</text><text x="259" y="359" text-anchor="middle">and the request</text><text class="s" x="259" y="377" text-anchor="middle">from Part 7</text></svg>', alt:"Two columns. On the left are the seven parts of the written plan. On the right are the five steps of a two-minute talk: the request, one story, three actions, what the plan can’t do, and the first date with the request again. Labels show where each step comes from: the request from Part 7, the story from Part 2, the three actions from Parts 3, 5 and 6, the limit from Part 4, and the first date from Part 7.", cap:"The plan is complete. The talk uses only a few parts of it, and it begins with the last part. The numbers show where each step comes from."},
      {ex:"“Thank you for your time. I have a plan to look after our technology this year. I’m asking for two things: $3,684 from the $4,500 budget, and three hours a week of our shift leader’s time.\n\nLet me begin with one Saturday. Last spring, the internet failed at our main shop, and we closed it. We sold $3,600 less than on a normal Saturday. But the cash registers still worked. Our small shop knew that, and the main shop didn’t, because nobody had written it down.\n\nI found the same pattern in other places. Most of our systems are fine. What’s missing is someone who looks after them. Fourteen people share one password. A volunteer who moved away still knows it. Our accounts are on one laptop, and the only copy is in the same bag.\n\nThe plan does three things. First, everyone gets their own account, and it closes on the day they leave. Second, the accounts and the member list are copied every night, and we test the copies. Third, each shop gets one page and one box, so it can keep selling on a bad day.\n\nI can’t promise that nothing will go wrong. I can promise that we’ll know what to do.\n\nWe start on February 1, at the small shop, where a problem would affect fewer people. After four weeks, everyone will have their own account, and I’ll show you how it went. For that, I need your yes to the budget today. What would you like to ask?”", label:"Practice case: a two-minute talk to the general manager"},
      "Count the technical words: *internet*, *password*, *account*. The general manager uses them every day. This talk uses the first budget. Yours will use the new one, which comes in Your turn 2.",
      "When you give a talk like this in real life, use a true story: something that really happened there, with its date and its cost. Your listener may remember the day, and can check the numbers."
    ]},
    {h:"The questions you will be asked", body:[
      "A good manager will find the weak place in a plan in a minute, so prepare.",
      {table:[["The question","A good answer"],["“Will this stop us from being attacked?”","“No plan can. It makes an attack less likely, and it means that we lose one day of work instead of a year.”"],["“What if I give you half?”","“Then we do the free things, the accounts and the backups. The nine-year-old computer would stay another year, and you should know that before you decide.”"],["“Is the cash register company safe?”","“I don’t know yet. I’ve asked them in writing about their backups, and I’ll tell you by Friday.”"]]},
      "“I don’t know yet”, with a date, is worth more than a guess ({{handling-questions}})."
    ]},
    {h:"Your turn 2: the budget changes", body:[
      {h:"Your turn 2"},
      "Imagine that the general manager calls two days later. “I like the plan. But the cold room at the small shop needs a repair, and it costs $1,000. So you have **$3,500** for the first year, and at most **$110 a month**. Please keep at least **$200** for surprises.”",
      "The model plan doesn’t fit any more. Use the price list in Lesson 2. What do you cut or change? For each cut, write one sentence: “Without this, …”",
      "Two possible answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {table:[["","Answer A","Answer B"],["Cut","No mobile internet at the main shop; 6 hours of help, not 8","No password manager; 5 hours of help, not 8"],["Once","$1,960","$2,020"],["Each month","$107","$102"],["First year","$3,264","$3,264"],["Left over","$236","$236"],["The sentence about what the plan can’t do","Without it, we take only cash when the line fails, as we do now","Without it, five people must use the free password manager in their browser, and the shift leader has more setup work"]]},
      "Both meet the new limits. We prefer A, because the page and the blue box already help on such a day. If most customers at the main shop pay by card, B may be better: ask its manager. If you chose the member module in Lesson 2, it no longer fits. The accounts, the backup service and the module alone come to $117 a month.",
      "**What we wouldn’t cut** is the backup service. Nobody would miss it until the day they need it. And the plan would still cost $3,384 and leave only $116.",
      "When you present a cut, say what is lost, and let the person with the budget decide. Then the risk isn’t only a line on a list."
    ]},
    {h:"A shorter example: a radio station", body:[
      "The same seven parts work elsewhere. **Practice case:** a community radio station with 4 employees, 12 volunteer presenters and one studio.",
      {ex:"**1 What matters most:** being on the air. Then the archive of 9,000 recordings, and our volunteers’ trust.\n**2 Map:** the studio computer can stop for one minute, the internet for a day, the archive for a week. Owner of all three: the program manager.\n**3 Systems and accounts:** 4 full accounts, 12 light ones. The shared studio sign-in can play music, and nothing else. When a presenter leaves, the account closes that evening.\n**4 Protection:** a second sign-in step; updates on Monday mornings, never before a live show; no visitors’ devices on the studio network.\n**5 Backups:** every night online. Every Friday to a drive, which goes to the library across the street. Test: play one old recording from each copy, four times a year.\n**6 If something goes wrong:** press the green button. A small player, not connected to anything, plays six hours of music. Then call the program manager.\n**7 Order and costs:** the player is already there, so test it first. One computer $650, two drives $160, accounts and backups $89 a month, name $20. First year: **$1,898** of $2,000.", label:"Example: a one-page plan for a radio station"},
      "A shop can manage for an hour with cash. A radio station can’t be silent for more than a minute, so its plan B starts with one button. The questions stay the same, and the answers come from the work."
    ]},
    {h:"Write your final plan", body:[
      "Now finish your own plan, with the **new** budget. Collect Parts 1 to 6 from your notes, correct them, and add Part 7. Put a short summary first. Ours uses Answer A:",
      {ex:"“I’m asking for $3,264 for the first year, and for our shift leader’s three hours a week. Today, 14 people share one password, and the only copy of our accounts travels in the same bag as the laptop. With this plan, everyone gets their own account, our files are copied every night, and both shops can keep selling on a bad day.”", label:"Model plan, summary for the new budget"},
      "The Writing Lab keeps your text on this device.",
      {lab:"write", tool:"draft", task:"t6u8-l4-plan", words:[400,900], textLabel:"Your brief", t:"Final project: a plan for a food co-op with two shops", prompt:"Write a one-year plan to look after the technology of our practice case, a food co-op with two shops. Your reader is the general manager, who isn’t technical and will decide about it. Begin with a summary of three sentences: what you ask for, why, and what will change. Then write the seven parts. Use the new budget.", text:"**Practice case: a food co-op with two shops. Write a one-year plan for it.**\n\n**Reader:** the general manager, who isn’t technical, and who decides.\n\n**The co-op**\n\n- Main shop: 3 cash registers, an office. Small shop: 2 cash registers, 6 km away. A van goes between them every Friday.\n\n- 14 staff: general manager, 2 shop managers, a treasurer, 10 assistants (one is the shift leader, who has 3 hours a week for IT). 634 members.\n\n- Today: one mailbox password for everyone; accounts on the treasurer’s laptop, with a USB copy in the same bag; two member lists that don’t agree; one Wi-Fi network for cash registers and customers; a nine-year-old office computer without updates; a former volunteer, who moved away, still has passwords and pays for the website’s name by credit card.\n\n- The cold rooms send a text message when they get too warm, but nobody checks that the messages work.\n\n- The router at the main shop can make a guest network. The one at the small shop can’t.\n\n- The cash registers work without the internet. The card readers don’t.\n\n**New limits**\n\n- First year: $3,500 at most, with at least $200 left unspent.\n\n- New monthly costs: $110 at most.\n\n- Cash registers, card readers and internet are already paid.\n\n- Work starts on February 1. Payday is the 28th. Members’ meeting: May 20.\n\n**Prices**\n\n- Full account $7, light account $3, password manager $4 (each person, each month)\n\n- Backup service $25 a month\n\n- Mobile internet $120, then $15 a month (each shop)\n\n- Computer $650, router $140, encrypted drive $80, help $60 an hour, website’s name $20 a year\n\n**Your text:** a summary of three sentences, and then\n\n1. What matters most\n\n2. System map\n\n3. Systems and accounts\n\n4. Protection\n\n5. Backups\n\n6. If something goes wrong\n\n7. Order of work and costs, with “Not this year”", rubric:["The first three sentences say what I ask for, why, and what will change","Every system has an owner, a time limit and a way to work without it","Accounts follow roles, and I say what happens when someone leaves","Each protection answers a danger that I name","Backups are in more than one place, with a date and a name for the test","The newest assistant could follow Part 6 alone on a Saturday","My sums are right and meet all three new limits","I say what I left out, and what that means","The general manager could read it without asking what a word means"]},
      "Write first, and then use the checklist in the lab. A different plan with good reasons is a good plan."
    ]},
    {h:"Give the talk", body:[
      "Use the five steps from the diagram, and your own numbers. Speak from a few notes.",
      {lab:"speak", task:"t6u8-l4-talk", t:"Final project: two minutes with the general manager", prompt:"In about two minutes, present your plan to the general manager of our practice case, the food co-op. This listener isn’t technical. Begin with your request, tell one story from the notes about the co-op, name three actions, say what the plan can’t do, and end with the first date and your request.", seconds:120, textLabel:"Your card", text:"**Practice case: a food co-op with two shops**\n\n**Your listener:** the general manager, who isn’t technical, and who decides.\n\n**Facts you can use**\n\n- Budget: $3,500 for the first year, $110 a month at most.\n\n- Last spring, the internet failed on a Saturday. The main shop closed, and took $2,400 instead of about $6,000. The cash registers would have worked.\n\n- 14 people share one mailbox password. A volunteer who moved away knows it.\n\n- The accounts are on one laptop. The copy is in the same bag.\n\n- Two member lists: 634 people in one, 612 in the other.\n\n- Work can start on February 1.\n\n**Five steps:** request · one story · three actions · what it can’t do · first date and request", rubric:["I said what I wanted in the first 20 seconds, with an exact sum","I told one story from the notes, with a number","I named three actions and what each one changes for people","I explained or avoided every technical word","I said what the plan can’t do","I ended with a date and a clear request","It took about two minutes (100 to 140 seconds)"]},
      "Listen to your recording once for content and once for words. If you prefer not to record, give the talk to a friend, and ask what they would say yes or no to."
    ]},
    {h:"The whole track in one plan", body:[
      {table:[["Unit","The question it taught you","Where it is in your plan"],["1. IT in a real organization","Who depends on this, and who looks after it?","Parts 2 and 3"],["2. Networks beyond home","What can reach what?","Part 3: two networks"],["3. Servers and the cloud","Who runs it, what does it cost, and where is the copy?","Parts 5 and 7"],["4. How AI works","What did it learn from, and does it work here?","“Not this year”"],["5. Keeping an organization safe","What could happen, and what do we do first?","Parts 4 and 6"],["6. How software gets made","What is the smallest step, and what is the way back?","Part 7"],["7. IT support, and working in IT","What do people really need, and do they understand me?","Your notes, your talk"]]},
      "You can now read a map of who depends on what, find the row without an owner, and explain to the person with the budget why it matters. Every organization in this unit needed someone who could do that."
    ]},
    {h:"Where you’ll see this", body:[
      {list:["**At work:** the next time you need money or time for something technical, begin with the request and one true event.","**In a club or a school:** offer the seven parts on one page. Most small groups have never had one.","**In a job interview:** if someone asks how you would look after a small office, you have an answer, and you wrote it yourself."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Saying that everything is urgent","Say what comes first, and what can wait a year"],["Promising safety","Promise a tested way to recover"]]}
    ]},
    {h:"Key terms", body:[{terms:["it-system-map","it-recovery-order","it-paper-day-kit","executive-summary","jargon"]}]}
   ],
   try:[
    {id:"t6u8-l4-x1", after:0, type:"mcq", q:"The British Library reported that a 2023 attack used a weak sign-in, a risk it had noted in 2020. What does this teach someone who writes a plan?", options:[
      {t:"Writing a risk down is enough, because then everyone has been warned", why:"The library had written the gap down in 2020, but nobody saw how much damage it could do."},
      {t:"A known risk must be explained to the people who decide", ok:true, why:"The risk was on a list, but people judged its effects too lightly. Leaders need to understand what a line on a list means."},
      {t:"Libraries shouldn’t use remote access, because it is always dangerous", why:"Many organizations need remote access. The weak place was a server without a second sign-in step."},
      {t:"A report should be kept secret, so that attackers learn nothing", why:"The library published its report to help others. You can explain a weakness without telling people how to use it."}]},
    {id:"t6u8-l4-x2", after:6, type:"order", q:"Put these sentences from a talk in the best order for a busy director of a small museum.", items:[
      {t:"“I’m asking for $1,200 to protect our photo archive.”", why:"When the request comes first, the director knows what to listen for."},
      {t:"“In March, a disk failed, and we lost 300 photos of the old harbor.”", why:"One real event, with a number, shows her why the request matters."},
      {t:"“We will copy the archive every night, and test the copies.”", why:"After hearing about the problem, she hears what will change."},
      {t:"“We can’t get the 300 photos back. We can protect the other 20,000.”", why:"When you say what you can’t do, the plan is easier to believe."},
      {t:"“With your yes today, the first copy will be ready on Monday.”", why:"The talk ends with a date and a clear decision for her."}]},
    {id:"t6u8-l4-x3", after:3, type:"spot", q:"An IT helper writes to a shop assistant who has never worked with IT. Tap the parts that need plainer words.", ask:"needs plainer words", parts:[
      "Hi [name], ",{t:"your new account is ready", flag:false, why:"Every assistant knows what an account is, and the sentence is short, so this part is fine."},
      ". ",{t:"Please enroll in MFA before your first authentication", flag:true, why:"Say what to do: “When you sign in for the first time, the phone app will ask you to confirm that it’s you.”"},
      ". ",{t:"It takes about three minutes", flag:false, why:"This part is fine. The reader can choose a good moment, because they know how long it takes."},
      ". ",{t:"The old mailbox will be deprecated on Friday", flag:true, why:"Most people don’t know “deprecated”. You could write, “We will stop using the old mailbox on Friday.”"},
      ". ",{t:"If something doesn’t work, come and see me on Tuesday", flag:false, why:"This part is fine. The reader knows what to do, whom to ask and when."},
      ". ",{t:"You have read-only permissions on the share", flag:true, why:"Say what it means for the reader: “You can open the shared files, but you can’t change them.”"},"."]},
    {id:"t6u8-l4-x4", after:9, type:"number", q:"Suppose that you cut the mobile internet, one of the two drives and two hours of help from the co-op’s model plan. Now the plan costs $1,880 once, $107 a month and $20 a year for the website’s name. What does the first year cost?", answer:3184, tol:0, unit:"dollars", why:"The monthly costs are 107 × 12 = 1,284. Then 1,880 + 1,284 + 20 = **$3,184**, with $316 left. But with only one drive, there’s no copy at the other shop while the treasurer is using it. Say that openly in the plan.", wrongs:[{v:3164, tol:0, why:"You forgot the $20 for the website’s name."},{v:2007, tol:0, why:"You added only one month, but the first year has 12."},{v:1284, tol:0, why:"You found the monthly costs for a year. Now add the $1,880 and the $20."}], hint2:"Multiply the monthly cost by 12, and then add the other two sums."},
    {id:"t6u8-l4-x5", after:6, type:"sort", q:"You plan IT for a food co-op. You have two minutes to talk to its general manager, and a written plan for later. Where does each thing belong?", buckets:["In the talk","Only in the written plan"], items:[
      {t:"The exact sum that you ask for", b:0, why:"The manager has to decide about this sum, so say it in the talk."},
      {t:"The price of each drive and router", b:1, why:"The manager can look the prices up later. In a talk, a list of prices hides the total."},
      {t:"The day a shop had to close because the internet failed", b:0, why:"Everyone at the co-op remembers that day, so they’ll see why you made the plan."},
      {t:"Which copy is made at 2 a.m., and by which service", b:1, why:"In the talk, it’s enough to say that the files are “copied every night”."},
      {t:"What the plan can’t promise", b:0, why:"The manager should hear the limits from you, before saying yes."},
      {t:"The table that shows what each account may do", b:1, why:"The shift leader needs the table for work, but nobody can follow a table by listening."}]},
    {id:"t6u8-l4-x6", after:7, type:"mcq", q:"You present your IT plan, and the manager asks, “So if I pay for this, we’re safe?” Which answer is best?", options:[
      {t:"“Yes. With this plan, you don’t need to worry about it again.”", why:"The promise isn’t true. After the first problem, the manager would stop believing the rest of the plan too."},
      {t:"“Nobody is ever safe. Even the biggest companies are attacked.”", why:"The answer is true, but it only makes the manager afraid. It gives no reason to choose the plan."},
      {t:"“That depends on multi-factor coverage and how often we patch.”", why:"The answer may be correct, but the manager can’t decide anything with these IT words."},
      {t:"“Safer, not safe. If something happens, we lose a day, not a year.”", ok:true, why:"The answer is short and true, and the manager learns what the money buys."}]},
    {id:"t6u8-l4-x7", after:9, type:"explain", q:"The co-op’s general manager suggests, “Let’s cancel the backup service. It’s $25 a month, and we’ve never needed one.” Answer with respect, and leave the decision to the manager.", size:"4–5 sentences", model:"You’re right that we’ve never needed it, and $25 a month is real money. It pays for the day when the accounts are deleted or locked. Without it, our newest copy could be a week old, and the treasurer would have to do that week’s work again, perhaps just before payday. If we must save, I’d rather start without the mobile internet, because we can sell for cash on such a day. It’s your decision, and I wanted you to have the whole picture.", points:["Agrees with what is true in the manager’s sentence","Says what would happen without the service, for people","Offers another way to save","Leaves the decision to the manager"]}
   ],
   apply:{intro:"Finish the project. At the end you will have a plan that you could show to someone, and a talk that explains it.",
    tasks:[
     {t:"Check, present and improve", how:[
       "Finish the plan in the Writing Lab, and go through its checklist.",
       "Check your sums twice: paid once, each month × 12, and the total. Compare them with the three new limits.",
       "Give the two-minute talk in the Speaking Lab, or to a friend.",
       "Ask your listener three things: What am I asking for? Why? What happens if you say no? If an answer is wrong, change the talk.",
       "Choose one part of the plan, and use it in a real place that you know: a club, a family or a job. Ask first, and write down no private details."],
      write:"My request in one sentence…\nWhat my listener understood, and what they didn’t…\nWhat I changed…\nThe part that I could use in real life, and where…"}],
    proof:"A finished plan with a summary, seven parts and a budget that meets the new limits, and a two-minute talk that a non-technical listener understood."},
   read:[{book:"ofis", where:"Section 9.2 “Setting Up and Managing Projects for Success”", note:"How larger teams plan the order of work."}],
   sources:[
    {t:"British Library (March 8, 2024), Learning Lessons from the Cyber-Attack: British Library cyber incident review", url:"https://www.bl.uk/home/british-library-cyber-incident-review-8-march-2024.pdf"},
    {t:"UK National Cyber Security Centre (October 7, 2024), How to talk to board members about cyber", url:"https://www.ncsc.gov.uk/blog-post/how-to-talk-to-board-members-about-cyber"},
    {t:"NIST (2024), Cybersecurity Framework 2.0: Small Business Quick-Start Guide, NIST SP 1300 (Govern)", url:"https://csrc.nist.gov/pubs/sp/1300/final"}
   ]
  }
  ],
  bank:[
    /* L1 */
    {id:"t6u8-q01", lesson:"t6u8-l1", level:1, q:"In an organization’s IT, what is a system map?", options:[
      {t:"A drawing that shows where each cable runs in a building", why:"A drawing of the cables is called a cable plan. A system map is about what systems do and who depends on them."},
      {t:"A list of systems, with their use, needs, owner and plan B", ok:true, why:"The map has one row for each system. It shows what depends on what, and what to do when a system stops."},
      {t:"A price list of all the devices that an organization has bought", why:"Prices belong in the budget. A system map is about people’s work, not about costs."},
      {t:"A program that finds every device in a network by itself", why:"Such programs exist, but they can’t tell you who needs a device or what people do without it."}]},
    {id:"t6u8-q02", lesson:"t6u8-l1", level:1, q:"What does a system owner do?", options:[
      {t:"Repairs the system personally whenever something breaks", why:"The owner may call a supplier to repair it. Owning a system doesn’t mean repairing it yourself."},
      {t:"Pays for the system with their own money", why:"The organization pays for its systems. Paying with a private card causes trouble later."},
      {t:"Uses the system more often than anyone else", why:"The person who uses it most may be an assistant who can’t decide about access or costs."},
      {t:"Answers for it: help, access and bills", ok:true, why:"The owner knows whom to call, who may use the system and when the bill comes."}]},
    {id:"t6u8-q03", lesson:"t6u8-l1", level:2, q:"An IT helper asks a school secretary, “What do you do when the attendance program is down?” The answer is, “Oh, one of the teachers always fixes it.” What should the helper ask next?", options:[
      {t:"“What do you do on days when that teacher is away?”", ok:true, why:"The secretary’s answer will show whether the school depends on one person, and whether there’s a plan B."},
      {t:"“Why don’t you learn how to fix it yourself?”", why:"The question sounds like blame, and it doesn’t show how people do the work today."},
      {t:"“Which version of the program do you use?”", why:"The version may matter later. First, the helper needs to know what people depend on."},
      {t:"“Would you like a newer program?”", why:"The helper doesn’t understand the situation yet, so it’s too early to talk about solutions."}]},
    {id:"t6u8-q04", lesson:"t6u8-l1", level:2, q:"A shop’s cold-room sensor sends a message only when it gets too warm. The system breaks, and nobody notices for two weeks. Why is this failure so easy to miss?", options:[
      {t:"The sensor is small, and it hangs in a dark corner of the room", why:"The sensor’s size isn’t the reason, because nobody has to look at it in normal use."},
      {t:"Staff don’t think that the temperature is important", why:"The staff do think it’s important. They believe that the system is watching the temperature for them."},
      {t:"No message looks the same as “everything is fine”", ok:true, why:"This system sends a message only when something is wrong, so it’s also silent when it breaks. A test message every month helps."},
      {t:"The message goes to a shop manager who often ignores the phone", why:"Nothing here says that the manager ignores the phone. When the system is broken, it doesn’t send a message to anyone."}]},
    {id:"t6u8-q05", lesson:"t6u8-l1", level:3, q:"A plan for a small bookstore says: “All eight systems are priority 1.” The cash register, the website, the music and five others have failed after a storm. What is the problem with the plan?", options:[
      {t:"Eight systems are too many for a small bookstore", why:"Many small shops have eight systems or more, so the number is fine."},
      {t:"It gives no help with the choice that has to be made now", ok:true, why:"The helper can repair only one thing first. If everything is first, the plan doesn’t say where to start."},
      {t:"The music should be priority 2, and all the others are right", why:"This change isn’t enough. The cash register and the website still can’t be repaired at the same moment."},
      {t:"Storms can’t be planned for, so the list has no use", why:"It doesn’t matter much what caused the failure. You can plan the order of the repairs for any cause."}]},
    {id:"t6u8-q06", lesson:"t6u8-l1", level:3, q:"In 2021, an attack that began with another company’s tool closed Coop’s stores in Sweden. What is the most useful question for a small food co-op to ask its cash register supplier?", options:[
      {t:"“Can you promise that you will never be attacked?”", why:"A supplier can’t truthfully promise this, so the answer wouldn’t help you."},
      {t:"“Will you give us a lower price, because of the danger?”", why:"A lower price doesn’t help on the day when the cash registers stop."},
      {t:"“Do you also work for Coop in Sweden?”", why:"It doesn’t matter who else the supplier works for. Any supplier can have a problem."},
      {t:"“If your systems stop, what still works in our shops, and for how long?”", ok:true, why:"You can write the answer straight into your plan, and the shops learn what their plan B must cover."}]},
    /* L2 */
    {id:"t6u8-q07", lesson:"t6u8-l2", level:1, q:"A shift leader looks after a small shop’s IT. Why should this person have a normal account **and** a separate admin account?", options:[
      {t:"So that two people can work under one name at the same time", why:"People shouldn’t work under another person’s name, because the records would be wrong."},
      {t:"So that a mistake in daily work can’t change everything", ok:true, why:"The shift leader opens emails and files with the account that can’t do much, and uses the powerful one only when it’s needed."},
      {t:"So that there is a second account when a password is forgotten", why:"A forgotten password can be reset, so nobody needs a more powerful account for that."},
      {t:"So that the shop pays the lower price for one of them", why:"Two accounts make the shop safer. They have nothing to do with the price."}]},
    {id:"t6u8-q08", lesson:"t6u8-l2", level:1, q:"A shop has one network for its own devices and a guest network for visitors. What does the guest network protect?", options:[
      {t:"The cash registers and office computers from visitors’ devices", ok:true, why:"Guests can reach the internet, but the way to the shop network is closed."},
      {t:"The visitors’ phones from every kind of harmful software", why:"A guest network doesn’t check phones or remove harmful software from them."},
      {t:"The shop from a failure of the internet line", why:"Both networks use the same internet line. If it fails, both of them lose the internet."},
      {t:"The Wi-Fi password from being seen by customers", why:"Customers are supposed to see the guest password. It opens only the guest network."}]},
    {id:"t6u8-q09", lesson:"t6u8-l2", level:2, q:"A shop assistant will work her last day on Friday. What should happen to her account?", options:[
      {t:"The shift leader closes the account at the next check, within six months", why:"A check every six months is for finding forgotten accounts. Normally, an account should be closed much earlier."},
      {t:"The account stays open for a month, in case she comes back", why:"If she comes back, a new account takes only a few minutes. Until then, the old account would be an open door."},
      {t:"The account is closed at the end of her last day", ok:true, why:"The end of the last day is a clear moment, and the date can go in the staff list."},
      {t:"The next assistant takes over the account and its password", why:"The records would then show the wrong name, and the old worker would still know the password."}]},
    {id:"t6u8-q10", lesson:"t6u8-l2", level:2, q:"A cash register company offers a tool that predicts how many flowers a small village shop will sell. What should the shop do first?", options:[
      {t:"Order by the prediction for a month, and then count the old flowers", why:"The shop would be testing the tool with real money. It can learn the same thing from old weeks for free."},
      {t:"Compare its predictions with sales in weeks that are over", ok:true, why:"The shop already knows how many flowers it sold in those weeks, so a wrong prediction costs nothing."},
      {t:"Ask the company how many other shops have bought the tool", why:"Many shops may have bought the tool, but that doesn’t show whether it works for a village shop."},
      {t:"Refuse it, because a computer can’t predict what people buy", why:"Predictions can be useful. The shop needs to find out whether this tool fits it."}]},
    {id:"t6u8-q11", lesson:"t6u8-l2", level:3, q:"A co-op’s IT plan costs $122 a month and $3,684 for the year. It has three limits: $150 a month, $4,500 for the year, and at least $400 left for surprises. It wants to add a $30 monthly member module. Which statement is right?", options:[
      {t:"It fits all three limits, because $30 a month is a small sum", why:"The new monthly cost is $122 + $30 = $152, but the monthly limit is $150."},
      {t:"It breaks the limit for the year, because it adds $360", why:"The year would cost $3,684 + $360 = $4,044. That’s under $4,500 and leaves $456."},
      {t:"It breaks all three limits, so the module is too expensive", why:"Only one limit is broken. The year and the $400 for surprises are still fine."},
      {t:"It breaks only the monthly limit, by $2", ok:true, why:"The new monthly cost is $152, just over the limit of $150. The co-op could add the module if it saves $2 or more somewhere else."}]},
    {id:"t6u8-q12", lesson:"t6u8-l2", level:3, q:"A tea shop’s owner says, “A developer will build us our own loyalty program for the price of two years of a ready-made one. After two years, ours is free!” What is missing from this sum?", options:[
      {t:"The price of the tea that customers get for free", why:"Customers would get the same free tea with both programs, so it doesn’t change the comparison."},
      {t:"Repairs, updates and help in all the years after that", ok:true, why:"Software needs care for as long as you use it. With a subscription, the supplier takes care of it for you."},
      {t:"The time that customers need to learn the program", why:"Customers have to learn either program, so this makes no big difference."},
      {t:"Nothing, because a program that you own costs nothing", why:"When you own a program, you have to arrange and pay for every repair yourself."}]},
    /* L3 */
    {id:"t6u8-q13", lesson:"t6u8-l3", level:1, q:"Why should a shop’s page of emergency instructions be printed on paper?", options:[
      {t:"Paper looks more official, so people follow it more carefully", why:"It isn’t important how official the page looks. People must be able to get to it."},
      {t:"A printed page can’t be read by customers", why:"Customers might see the page, so it shouldn’t contain any passwords."},
      {t:"On a bad morning, the computers may not work", ok:true, why:"If the page is only on the broken system, nobody can read it when they need it."},
      {t:"A printed page never needs to be changed", why:"A printed page has to change too. Phone numbers change, and you find something to improve each time you practice."}]},
    {id:"t6u8-q14", lesson:"t6u8-l3", level:1, q:"What does a green light on a backup drive prove?", options:[
      {t:"The drive has power", ok:true, why:"The light tells you only that the drive has power. To know that the backup works, you have to open files from it."},
      {t:"The files on it are complete", why:"The light doesn’t know anything about the files."},
      {t:"The files can be opened again", why:"You can only find this out by testing it."},
      {t:"No attack has reached the drive", why:"The light would be green even if every file on the drive were locked."}]},
    {id:"t6u8-q15", lesson:"t6u8-l3", level:2, q:"Two people at a print shop share the online file “Prices”. On Monday, one of them deletes 40 rows by mistake. What do they need?", options:[
      {t:"The same file on the other person’s computer, because it is a second copy", why:"Both of them use the same shared file, so the rows disappeared on the other computer too."},
      {t:"A copy from Sunday night", ok:true, why:"Sunday night’s copy was made before the mistake, so the 40 rows are still in it."},
      {t:"A second sign-in step, so that this can’t happen", why:"A second step keeps strangers out, but the person who made the mistake was allowed to sign in."},
      {t:"A faster internet connection, so that the rows come back", why:"A faster connection can’t bring back deleted rows."}]},
    {id:"t6u8-q16", lesson:"t6u8-l3", level:2, q:"A co-op has a rule: “Call the number you already have, and let a second person approve.” Which danger does it protect against?", options:[
      {t:"A laptop that is stolen from a car", why:"For a stolen laptop, you need encryption and a backup."},
      {t:"A supplier whose cash registers stop for a day", why:"When the cash registers stop, a plan for selling without them helps."},
      {t:"A colleague who deletes a file by mistake", why:"If a file is deleted, you can get it back from last night’s backup."},
      {t:"A false email about a new bank account", ok:true, why:"With the number you already have, you reach the real supplier. The second person may also notice something that the first one missed."}]},
    {id:"t6u8-q17", lesson:"t6u8-l3", level:3, q:"In 2025, attackers copied the contact details of 6.5 million members of the Co-op in the UK. Would better backups have solved this problem?", options:[
      {t:"Yes, because the company could have put the old data back", why:"The company still had its data, but now someone else had a copy too."},
      {t:"No, because a backup can’t bring back data that others have copied", ok:true, why:"Backups help when files are lost or locked. If you’re worried about copying, you need good protection and less data to steal."},
      {t:"Yes, if the backups had been made every hour, not every day", why:"The attackers would still have their copy, however many backups the company made."},
      {t:"No, because large companies can’t make backups of so much data", why:"Large companies can back up this much data, and they do."}]},
    {id:"t6u8-q18", lesson:"t6u8-l3", level:3, q:"Late on Saturday, a new manager at a food co-op sees a strange message on a cash register. The shift leader, who looks after IT, doesn’t answer. The emergency page doesn’t help. She waits 50 minutes. What is the best improvement?", options:[
      {t:"Train the manager to recognize every kind of harmful message", why:"Nobody can learn to recognize them all. The manager needs to know what she may do when she isn’t sure."},
      {t:"Ask the shift leader to answer the phone at any time of the day or night", why:"The shift leader works 3 hours a week on IT. If a plan needs one person all the time, it will fail."},
      {t:"Write on the page that any manager may disconnect the shop", ok:true, why:"She wasn’t careless, but nobody had given her permission. One sentence on the page gives it to her before the next problem."},
      {t:"Add ten more pages, so that every situation is described", why:"With more pages, people have to search longer in an emergency."}]},
    /* L4 */
    {id:"t6u8-q19", lesson:"t6u8-l4", level:1, q:"What should come first in a short talk to a boss about a plan?", options:[
      {t:"The history of the old system", why:"The boss would have to wait to find out what you want."},
      {t:"A list of all the problems you found", why:"If you don’t say what you want, the boss doesn’t know what to do with the problems."},
      {t:"What you want the boss to do", ok:true, why:"A boss who knows what there is to decide can listen for the reasons."},
      {t:"An explanation of the technical words", why:"If you choose words that everyone knows, you don’t have to explain them."}]},
    {id:"t6u8-q20", lesson:"t6u8-l4", level:1, q:"An IT plan for a small shop has a line called “Not this year”. What is it for?", options:[
      {t:"It shows what was considered and left out", ok:true, why:"The reader sees that you thought about these ideas, and doesn’t have to ask about them again."},
      {t:"It lists the things that the boss has refused", why:"The planner chose what to leave out before the boss decided anything."},
      {t:"It gives the date when the plan ends", why:"A schedule of the work would give the dates."},
      {t:"It warns that the plan may be late", why:"The line tells you what was left out. It doesn’t say anything about delays."}]},
    {id:"t6u8-q21", lesson:"t6u8-l4", level:2, q:"Which sentence says “we have no offsite backup” best to the owner of a flower shop?", options:[
      {t:"“Our data isn’t protected by geographic redundancy.”", why:"This sentence says the same thing in even harder words."},
      {t:"“A fire in the shop would destroy the accounts and the copy.”", ok:true, why:"The owner can picture a fire, and understands why the copy should be somewhere else."},
      {t:"“Our backup situation isn’t very good at the moment.”", why:"The owner will understand this sentence, but it doesn’t say what could happen."},
      {t:"“Most experts agree that offsite backups are essential.”", why:"The sentence still uses the technical word, and it gives no reason that has to do with the shop."}]},
    {id:"t6u8-q22", lesson:"t6u8-l4", level:2, q:"A shop moves to a new router on a Tuesday evening, and the old one goes into a cupboard for a month. Why?", options:[
      {t:"It can be sold for a better price after a month", why:"An old router is worth very little, so nobody keeps it for the money."},
      {t:"The new router needs parts from the old one", why:"The new router is complete and doesn’t need any parts from the old one."},
      {t:"The law says that old devices must be kept", why:"This isn’t about a law. The reason is practical."},
      {t:"If the new one fails, the shop can go back", ok:true, why:"A small change is safe when you can go back. After a good month, nobody needs the old router anymore."}]},
    {id:"t6u8-q23", lesson:"t6u8-l4", level:3, q:"An office manager’s plan for a clinic is over budget by $300. She can remove the tested backup ($300 a year) or the new office chairs that someone added to the list ($320). She removes the backup, because “nobody will notice”. What is wrong with her reason?", options:[
      {t:"Nobody notices a missing backup until the day it is needed", ok:true, why:"Nobody will notice today, and that makes the missing backup dangerous. The chairs can wait, and everyone can see that they’re missing."},
      {t:"The chairs cost more, and the most expensive item should always go", why:"The price alone doesn’t decide. Think about what the clinic would lose without each item."},
      {t:"A plan must never be changed after the first version is written", why:"Plans do change when budgets change. She has to choose the right thing to cut."},
      {t:"A clinic can’t remove anything, so she should ignore the limit", why:"The limit is real, so something has to wait, and it should be the chairs."}]},
    {id:"t6u8-q24", lesson:"t6u8-l4", level:3, q:"The British Library had written down the risk of servers without a second sign-in step in 2020. Which note to its leaders would have made the risk easiest to understand?", options:[
      {t:"“MFA isn’t enabled on legacy remote endpoints (medium risk).”", why:"This line belongs in a specialist’s list. It doesn’t say what could happen."},
      {t:"“All of our servers are in terrible danger, and we must act now.”", why:"The sentence sounds alarming, but it isn’t clear. Leaders can’t see what to do or why."},
      {t:"“With one stolen password, a stranger could get in and stop our services.”", ok:true, why:"The leaders read about the cause and the effect in plain words, so they can compare the risk with the cost."},
      {t:"“Other libraries have better sign-in rules than we do.”", why:"The leaders learn something about other libraries, but not what could happen at their own."}]}
  ],
  codex:[
    {id:"it-small-org-plan", title:"An IT plan for a small organization", aka:["IT plan","technology plan","IT plan for a small business","IT plan for a charity"], tags:["it","work","planning","security"],
     summary:"Seven short parts that tell a small team what it depends on, who looks after it, and what to do when it stops.",
     levels:{
      starter:[
        "Most small organizations have no IT department. They have cash registers, laptops, email and one helpful person who knows how it all works. An IT plan writes down what that person knows, and decides what to improve.",
        "Think of the notes that you leave for someone who will look after your home while you travel: where the water tap is, whom to call, and what the cat needs. An IT plan does the same for an organization.",
        "It can have seven parts:",
        {ol:["What matters most","A map of the systems","Who uses what, with which account","How we protect it","How we copy it, and test the copies","What we do if something goes wrong","What happens first, and what it costs"]},
        {ex:"A shop writes: “If the internet fails, the cash registers still work. Take cash.” The sentence costs nothing, and it can save an afternoon’s sales.", label:"Example: one useful line"},
        "The plan is short, printed, and read again twice a year."
      ],
      builder:[
        {h:"What each part needs"},
        {table:[["Part","A good version has"],["What matters most","Two or three sentences, in order"],["System map","One row for each system: needs, time limit, plan B, owner"],["Systems and accounts","Keep, set up better, subscribe, build or stop; roles; a rule for people who leave"],["Protection","About five actions, each against a named danger"],["Backups","What, how often, where, and a date for the test"],["If something goes wrong","Half a page that the newest person can follow"],["Order and costs","Small steps, a way back, the sum for a year, and “not this year”"]]},
        {h:"Start with what is free"},
        "Many of the best steps cost only time: a second sign-in step, automatic updates, new passwords after someone leaves, one printed page for a day without internet.",
        {h:"Do the sum for a year"},
        "Multiply the monthly costs by 12, and add what you pay once. A cheap monthly price can become the biggest item. Keep part of the money for surprises.",
        {h:"Try it in one place"},
        "Make each change first where few people would have a problem. Keep the old way for a few weeks, so that you can go back.",
        {h:"Give each row an owner"},
        "Use roles, not names, and choose someone inside the organization. A supplier can do the work, but someone at the organization must know that it is done. See also {{it-system-map-guide}} and {{backup}}."
      ],
      pro:[
        {h:"Where the parts come from"},
        "The NIST Cybersecurity Framework 2.0 (2024) describes six functions: Govern, Identify, Protect, Detect, Respond and Recover. NIST’s quick-start guide for small organizations, SP 1300, turns them into actions and questions for businesses, schools and charities with little or no plan. The seven parts above cover the same functions in the order in which a small team can write them.",
        {h:"Ending access is part of the design"},
        "In its complaint about the delivery company Drizly, the US Federal Trade Commission described access that was given to an executive for a one-day event in April 2018 and was never ended. In July 2020, an intruder used that account with a password from another breach. A second sign-in step was available but not required. Data about roughly 2.5 million customers was taken. A dated list of accounts, reviewed by two people, is a cheap control against this.",
        {h:"Suppliers"},
        "Ask each supplier four questions in writing: What do you back up, and how often? What still works in our building if your service stops? Do you sign in to our devices from a distance, and how? How quickly will you tell us about a problem? For shops, the card industry’s guide for small merchants (version 3.0, 2024) gives similar advice about remote access, passwords and terminals.",
        {h:"Limits of a small plan"},
        {list:["It doesn’t replace legal advice. Duties to report stolen data differ between countries.","It doesn’t fit organizations that hold sensitive records, such as clinics, without help from a specialist.","It gets old. A new system, a new shop or a person who leaves is a reason to read it again."]},
        {h:"A test for the plan"},
        "Give it to someone who has never seen it, and ask three questions: Whom do you call first? How do you keep working? Where is last night’s copy? Each wrong answer shows a line to improve."
      ]},
     related:["it-system-map-guide","it-asking-for-a-budget","it-account-life-cycle","it-backup-plan","incident-response"],
     read:[{book:"ofis", where:"Section 5.3 “Information Security and Risk Management Strategies”"}],
     sources:[
      {t:"NIST (2024), Cybersecurity Framework 2.0: Small Business Quick-Start Guide, NIST SP 1300", url:"https://csrc.nist.gov/pubs/sp/1300/final"},
      {t:"US Federal Trade Commission, Drizly: complaint and consent agreement", url:"https://www.ftc.gov/system/files/ftc_gov/pdf/2023185-drizly-combined-consent.pdf"},
      {t:"PCI Security Standards Council (2024), Guide to Safe Payments, version 3.0", url:"https://listings.pcisecuritystandards.org/pdfs/Small_Merchant_Guide_to_Safe_Payments.pdf"}],
     checked:"2026-12"},
    {id:"it-system-map-guide", title:"System maps and recovery order", aka:["system inventory","asset inventory","RTO","RPO","recovery time objective","recovery point objective"], tags:["it","planning","backup"],
     summary:"One row for each system shows what depends on what, how long it can stop, and what to repair first.",
     levels:{
      starter:[
        "A **system map** is a list of the systems that people need for their work. Each system has one row: what it does, what it needs, who looks after it, and what people do when it stops.",
        "It is like a recipe card for a kitchen in a power cut. You see at once which dishes need the oven, and which ones you can still make.",
        "A **recovery order** says what to repair first. Decide it on a calm day with two questions:",
        {ol:["How long can we manage without this?","How much work can we afford to do again?"]},
        {ex:"A shop can’t sell without its price list, so the list must be back within an hour. The member list can wait a week. The website can wait too: a sign on the door does its job.", label:"Example: three time limits"},
        "The order can change with the date. Accounts can wait for two days in the middle of the month, but not on the day before payday."
      ],
      builder:[
        {h:"How to make a map"},
        {ol:["Ask people about their day, not about technology. “What do you do first? What do you do when it doesn’t work?”","Write one row for each system: does, needs, looked after by, if it stops.","Follow the “needs” column. If five systems need the same internet line, that line is a system too.","Give each row an owner inside the organization.","Write a time limit for each row, and sort the rows by it.","Show the map to the people who gave you the answers, and correct it."]},
        {h:"What to look for"},
        {table:[["Sign","What it means"],["Two people give different answers","Nobody has tested it"],["One name appears in many rows","The organization depends on one person"],["The owner is empty","Nobody will notice when it goes wrong"],["“If it stops” is empty","The work stops too"],["Silence means “fine”","A broken alarm looks like good news"]]},
        {h:"From time limits to backups"},
        "The second question sets the timetable for copies. If a bookkeeper can repeat one day of typing, make a copy every night. If a day is too much, copy more often. See {{backup}} and {{restore-test}}.",
        "Read the map again twice a year, and every time a system or a person changes."
      ],
      pro:[
        {h:"The professional terms"},
        "The first limit is called the **recovery time objective (RTO)**: how long a system may be down before the effects become unacceptable. The second is the **recovery point objective (RPO)**: the point in time to which data must be recovered. It tells you how much recent work can be lost. NIST’s contingency planning guide, SP 800-34, uses both.",
        "The two are independent. A nightly backup that takes three days to restore gives an RPO of one day and a recovery time of three days. More copies improve only the first.",
        {h:"Chains of suppliers"},
        "On July 2, 2021, ransomware reached a supplier of payment systems to Coop in Sweden through a remote management tool made by Kaseya. About 700 of Coop’s 800 stores closed, according to Truesec, which helped with the recovery. More than 700 store servers were reinstalled, and all stores were open again after six days. The attack began two companies away from Coop. A map with a “needs” column makes such a chain visible, even if it can’t remove it.",
        {h:"Common errors in recovery orders"},
        {list:["**Hidden needs.** The accounts have a limit of two days. They need the sign-in service, and nobody has given that a limit. A system can’t come back before the things it needs.","**Limits without tests.** A limit of one hour is a wish until someone has measured the repair.","**One limit for the whole year.** Add dates that matter: payday, exams, holidays, a first night.","**Paper that is out of date.** A price list from last year is a plan B that causes complaints."]},
        {h:"Size"},
        "For a large organization, this work becomes a business impact analysis with interviews and formal sign-off. For a team of 14, one page is enough, and people will read it."
      ]},
     related:["it-small-org-plan","it-when-a-system-stops","it-backup-plan","restore-test"],
     read:[{book:"ofis", where:"Section 5.3 “Information Security and Risk Management Strategies”: “Phase 1: Risk Identification”"}],
     sources:[
      {t:"NIST (2010), Contingency Planning Guide for Federal Information Systems, SP 800-34 Rev. 1", url:"https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final"},
      {t:"NIST (2024), Cybersecurity Framework 2.0: Small Business Quick-Start Guide, NIST SP 1300", url:"https://csrc.nist.gov/pubs/sp/1300/final"},
      {t:"Truesec, Coop’s business restored within 6 days after Kaseya attack", url:"https://www.truesec.com/hub/blog/back-in-business-after-the-largest-ransomware-attack-of-all-time"}],
     checked:"2026-12"},
    {id:"it-asking-for-a-budget", title:"Explaining an IT plan to the person who decides", aka:["IT budget request","talking to the board about IT","explaining cyber risk"], tags:["it","work","explaining","speaking"],
     summary:"Say what you want first, use one real event, show the effect on people, and be honest about what is left.",
     levels:{
      starter:[
        "A manager or a board often decides about IT without being technical. That is normal. Your job is to make the decision clear, not to teach the technology.",
        "Think of a car mechanic. “Your brake fluid is contaminated” helps little. “Your car needs longer to stop, and the repair is $90” helps you to decide.",
        "A short talk can have five steps:",
        {ol:["**The request:** “I’m asking for $3,000 this year.”","**One true event:** “In March, we lost a day of sales.”","**What will change:** two or three things, for people.","**What it can’t do:** an honest limit.","**The first date,** and the request again."]},
        {ex:"“We need offsite backups” becomes “If there is a fire, our accounts and the only copy are gone.”", label:"Example: from IT words to effects"},
        "Then stop, and ask what they would like to know."
      ],
      builder:[
        {h:"Prepare the numbers"},
        "Bring four: the cost for the first year, the cost each month, what one bad day costs, and what you keep for surprises. Check the sums twice. One wrong total can make people doubt the rest.",
        {h:"Ask “So what?”"},
        "Read each sentence aloud and ask, “So what?” Continue until the answer is about people, time, money or trust.",
        {table:[["First version","After “So what?”"],["The server is old","The maker no longer repairs it, and our bookings are on it"],["Passwords are shared","If someone writes in our name, we can’t tell who"],["We have no plan","If the cash registers stop, each manager will do something different"]]},
        {h:"Leave out fear"},
        "Fear can bring a quick yes, but people may stop listening to you. Say how likely something is, and what it would cost. If you don’t know, say so, and give a date when you will.",
        {h:"When the budget is cut"},
        {ol:["Keep the things that protect what can’t be replaced, such as tested backups.","For each cut, write one sentence that begins with “Without this, …”","Offer two versions if you can, and say which one you prefer.","Let the person with the budget decide, and write the decision down."]},
        "For questions after the talk, see {{handling-questions}}. For why experts use words that others don’t know, see {{curse-of-knowledge-explaining}}."
      ],
      pro:[
        {h:"What research and reports say"},
        "The UK’s National Cyber Security Centre commissioned interviews with board members and security leaders in medium and large organizations, and described the results in October 2024. Four in five participants were unsure who was accountable for security. Board members named technical language as a barrier. Some security leaders didn’t involve the board, because they expected it to struggle with the details. The interviews show how these participants saw the problem. They don’t measure all organizations, and small ones weren’t included.",
        "The British Library’s review of the attack of October 2023 shows the result in one case. Servers for remote access had been left out of a new sign-in rule in 2020. The gap was recorded as a risk, but its possible effects were perhaps judged too lightly. Among its 16 lessons, the library asked for a clear and complete understanding of such risks among senior officers and board members.",
        {h:"Accepting a risk properly"},
        "Leaving a gap can be a fair decision. Then record five things: what the gap is, what could happen in plain words, what closing it would cost, who accepted it, and the date to look again. Without a date, “for now” can last for years.",
        {h:"Many small risks"},
        "Ten small risks on ten lists can add up to a large one, because one event can use several of them. Once a year, show them together on one page.",
        {h:"Be fair to both sides"},
        "Leaders often have good reasons to say no: a broken cold room is a risk too. A useful plan says what is lost with each version, and accepts the decision."
      ]},
     related:["it-small-org-plan","curse-of-knowledge-explaining","handling-questions","executive-summaries"],
     sources:[
      {t:"UK National Cyber Security Centre (October 7, 2024), How to talk to board members about cyber", url:"https://www.ncsc.gov.uk/blog-post/how-to-talk-to-board-members-about-cyber"},
      {t:"British Library (March 8, 2024), Learning Lessons from the Cyber-Attack", url:"https://www.bl.uk/home/british-library-cyber-incident-review-8-march-2024.pdf"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"it-system-map", term:"System map", def:"A list with one row for each system that an organization uses: what it does, what it needs, who looks after it, and what people do when it stops.", codex:"it-system-map-guide"},
    {id:"it-system-owner", term:"System owner", def:"The role inside an organization that answers for a system: whom to call, who may use it, and when the bill comes. The owner doesn’t have to repair it.", codex:"it-system-map-guide"},
    {id:"it-recovery-order", term:"Recovery order", def:"A list, made before anything goes wrong, that says which systems to bring back first and how long each one can stop.", codex:"it-system-map-guide"},
    {id:"it-paper-day-kit", term:"Paper day kit", def:"A box or folder with what people need to work for a day without computers, such as a printed price list, a receipt book and phone numbers.", codex:"it-small-org-plan"}
  ]
});
