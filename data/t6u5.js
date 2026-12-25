/* How Modern IT Works · Unit 5 · Keeping an organization safe */
ICA.addUnit({
 id:"t6u5",
 track:"t6",
 n:5,
 title:"Keeping an organization safe",
 icon:"🛡️",
 blurb:"Security is something that ordinary people do together: the person who calls to check a bank account, the one who reports a strange message, and the one who pulls out the right cable. You’ll learn what attackers want, follow real attacks with the eyes of the defenders, and write a one-page plan. At the end, you use it in a practice emergency with five decisions and their consequences.",
 goals:[
  "Explain what attackers want from an organization, and which systems need which protection",
  "Use six jobs (govern, identify, protect, detect, respond, recover) to find a gap",
  "Report a suspicious message, and answer a report so that people report again",
  "Limit the damage of one stolen account, one weak supplier or one mistake",
  "Write a one-page incident plan, and make good decisions in the first hour"
 ],
 read:[
  {book:"ofis", where:"Chapter 5 “Information Systems Security Risk Management”, Sections 5.1 to 5.3", note:"The closest chapter to this unit, from a free college textbook."},
  {book:"ofis", where:"Chapter 6, Section 6.4 “Managing Enterprise Risk and Compliance”"},
  {book:"ics", where:"Chapter 14, Sections 14.1 to 14.3", note:"Frameworks, a closer look at cybersecurity, and rules for its use."}
 ],
 checkpoint:["t6u5-q02", "t6u5-q04", "t6u5-q09", "t6u5-q11", "t6u5-q16", "t6u5-q20", "t6u5-q23", "t6u5-q28", "t6u5-q34", "t6u5-q39", "t6u5-q45", "t6u5-q53"],
 cpBank:[
  {
   id:"t6u5-cp01",
   lesson:"t6u5-l1",
   level:1,
   q:"A football club’s treasurer gets a message: the company that cuts the grass has a new bank account. What should the treasurer do first?",
   options:[
    {t:"Pay a small amount to the new account, and see if the company says thank you", why:"If the account is false, the money is gone, and a false “thank you” is easy to write."},
    {t:"Answer the message and ask if the new account is really correct", why:"If the message is false, the attacker will just answer: “Yes, it is.”"},
    {t:"Call the company on the number from last year’s contract", ok:true, why:"The number comes from the club’s own records, so the treasurer really talks to the company. This is a callback check."},
    {t:"Ask the other club members if they have heard about a new account", why:"The other members can’t know the company’s bank account."}
   ]
  },
  {
   id:"t6u5-cp02",
   lesson:"t6u5-l3",
   level:1,
   q:"A swimming pool’s office did these four things. Which one belongs to the job “Detect”?",
   options:[
    {t:"It wrote a list of all its computers and online services", why:"A list of computers and services shows what the pool has. This belongs to Identify."},
    {t:"It turned on a message for sign-ins from new devices", ok:true, why:"The message helps someone notice when a stranger signs in."},
    {t:"It gave each lifeguard their own account with few rights", why:"If each account can do only a little, an attacker can do less harm. This belongs to Protect."},
    {t:"It decided that the manager may close the pool’s website in an emergency", why:"This is a decision about who may act, so it belongs to Govern."}
   ]
  },
  {
   id:"t6u5-cp03",
   lesson:"t6u5-l6",
   level:1,
   q:"Imagine that a newspaper writes: “The attack on the company began on Sunday, when the files were locked.” What would a security person add?",
   options:[
    {t:"“It probably began earlier. Locking the files is the last step.”", ok:true, why:"Attackers often spend days or weeks inside before that."},
    {t:"“It began when the newspaper wrote about it for the first time.”", why:"The newspaper wrote its report after the attack had already happened."},
    {t:"“It will begin again next Sunday, because attackers like weekends.”", why:"Nobody can know this."},
    {t:"“It began when the company bought its first computer many years ago.”", why:"The date of the first computer doesn’t help anyone understand the attack."}
   ]
  },
  {
   id:"t6u5-cp04",
   lesson:"t6u5-l2",
   level:2,
   q:"A bakery’s order program works. But since this morning, every order for “10” is shown as “100”. What should the team do first?",
   options:[
    {t:"Bake what the screen says, because the program is running normally", why:"The program runs, but the numbers are wrong. That is an integrity problem."},
    {t:"Close the bakery’s website, because customers may read the wrong orders", why:"Customers can’t see the orders on the website, and closing it doesn’t correct a number."},
    {t:"Change all the passwords, and then continue with the list", why:"New passwords may be useful later, but the team would still be using the wrong list."},
    {t:"Stop using the list, and confirm today’s orders another way", ok:true, why:"The team must not use wrong data. They can call the customers or look at yesterday’s copy."}
   ]
  },
  {
   id:"t6u5-cp05",
   lesson:"t6u5-l4",
   level:2,
   q:"An office worker typed a password into a false page at 9:00. The worker is ashamed and thinks about telling IT after lunch. Which argument for calling now is the strongest?",
   options:[
    {t:"IT will find out in any case, and then there’ll be trouble", why:"This argument uses fear, and people who are afraid often wait longer."},
    {t:"Each hour gives a stranger more time in the account", ok:true, why:"The longer the worker waits to report it, the more a stranger can do in the account."},
    {t:"The rules of the company say that reports must be sent before noon", why:"Even without a rule, waiting would be harmful."},
    {t:"After lunch, the help desk is often very busy with other calls", why:"The help desk may really be busy, but that isn’t the main reason."}
   ]
  },
  {
   id:"t6u5-cp06",
   lesson:"t6u5-l5",
   level:2,
   q:"A bicycle rental shop hires a helper for the summer. Which plan follows least privilege?",
   options:[
    {t:"The helper uses the owner’s account, because the job lasts only three months", why:"Then the helper can do everything, and nobody sees who did what."},
    {t:"The helper gets all rights, and the owner takes them back one by one if there are problems", why:"This plan starts with too many rights. Give the helper only a few, and add more if the job needs them."},
    {t:"The helper gets an account for rentals that stops on August 31", ok:true, why:"The account can do what the job needs, and it stops even if nobody remembers to close it."},
    {t:"The helper gets no account, and asks a coworker to type everything", why:"The helper can’t do the job this way, and people will start to share passwords."}
   ]
  },
  {
   id:"t6u5-cp07",
   lesson:"t6u5-l7",
   level:2,
   q:"Suppose that the news reports a weakness in a small PDF tool, **versions 1.4 to 1.8**; version 1.9 fixes it. The parts list of a school’s report program says: “print module 3.2 (contains PDF tool 1.9)”. What does the school do?",
   options:[
    {t:"Notes that it checked, and that this program has the fixed version", ok:true, why:"Version 1.9 has the fix. If the school writes this down, the next person doesn’t have to search again."},
    {t:"Removes the program at once, because the PDF tool is in the news", why:"The weak versions are 1.4 to 1.8, but the school has 1.9."},
    {t:"Asks for a new report program, because parts inside parts can never be fixed", why:"The PDF tool inside this program is already fixed."},
    {t:"Ignores the news, because schools don’t have software parts", why:"Every program has parts, and a school’s programs do too. This time, the check shows that the part is safe."}
   ]
  },
  {
   id:"t6u5-cp08",
   lesson:"t6u5-l8",
   level:2,
   q:"A travel agency’s plan says, “Write an email to all staff, then open the contact list on the server.” An attack stops the network. What is the main weakness of the plan?",
   options:[
    {t:"It is too short, and a good plan has at least twenty pages", why:"A short plan is good. In the first hour, nobody reads twenty pages."},
    {t:"It doesn’t say which color the email should have", why:"The color of the email makes no difference."},
    {t:"It should tell staff to switch off every computer in the building first", why:"It’s better to disconnect the computers. If you switch them off, you can destroy traces."},
    {t:"Each step needs something that the attack has taken away", ok:true, why:"The network is down, so nobody can send an email or open the list. The plan needs phone numbers on paper and a way to talk without email."}
   ]
  },
  {
   id:"t6u5-cp09",
   lesson:"t6u5-l9",
   level:3,
   q:"8:15 a.m. A strange note is on one screen in a dental clinic. The plan says that the receptionist may disconnect the network. The dentist arrives at 8:30. What is the best order?",
   options:[
    {t:"Wait for the dentist, disconnect together, then call the support company", why:"Fifteen minutes can be enough to lock every computer. The plan already lets the receptionist act now."},
    {t:"Call the support company, wait for its visit, then disconnect if it agrees", why:"The support company can help, but the damage can spread while everyone waits."},
    {t:"Disconnect, call the dentist and the support company, write down the times", ok:true, why:"The receptionist limits the damage first, then calls people who can decide and help, and keeps a log."},
    {t:"Take a photo, send it to a friend who knows computers, then restart the screen", why:"A friend isn’t part of the plan, and a restart can remove traces."}
   ]
  },
  {
   id:"t6u5-cp10",
   lesson:"t6u5-l4",
   level:3,
   q:"Company A counts who clicks on false messages and writes their names on a list. Company B counts the minutes until the first report. In which one would a real attack probably be found sooner, and why?",
   options:[
    {t:"In A, because people are afraid of the list and never click", why:"Some people will always click, and in Company A they have a reason to hide it."},
    {t:"In A, because the list shows the managers whom they should watch", why:"A false message can arrive in any inbox, so it doesn’t help to watch only a few people."},
    {t:"In both at the same time, because both companies count something", why:"Both companies count something, but people act differently because of what is counted."},
    {t:"In B, because people there have a reason to report quickly", ok:true, why:"Company B praises people who report quickly, and it doesn’t punish anyone. The team can act as soon as the first report comes in."}
   ]
  },
  {
   id:"t6u5-cp11",
   lesson:"t6u5-l5",
   level:3,
   q:"An attacker steals the account of a gardener at a large hotel. An hour later, the prices of all rooms have changed. Which **pair** of findings explains this best?",
   options:[
    {t:"The gardener’s phone was old, and the hotel had too many rooms", why:"Neither one explains how a gardener’s account could change prices."},
    {t:"The account had rights that the job doesn’t need, and nothing checked the request again", ok:true, why:"With least privilege, the gardener’s account couldn’t change prices. A new check for each request would also have stopped the attacker."},
    {t:"The hotel had no plan on paper, and its guests booked online", why:"A plan on paper helps after an attack. Online booking didn’t cause this one."},
    {t:"The prices were public, and the attacker could read them on the website", why:"The attacker could read the prices on the website, but that doesn’t let anyone change them."}
   ]
  },
  {
   id:"t6u5-cp12",
   lesson:"t6u5-l8",
   level:3,
   q:"After an attack, an online shop can bring back only one system per day. Customers can’t order, staff can’t read email, and the photo archive is locked. What should the team use to decide the order?",
   options:[
    {t:"What was decided on a quiet day about the most important work", ok:true, why:"The plan says what comes back first. It depends on how long the shop can work without each system."},
    {t:"The size of each system, from the smallest to the largest", why:"A small system can be unimportant, and a large one can be urgent."},
    {t:"The wishes of the person who calls the help desk most often", why:"The person who calls most often doesn’t always have the biggest need."},
    {t:"The age of each system, because the oldest one has waited longest", why:"The age of a system doesn’t show how much the shop needs it."}
   ]
  }
 ],
 lessons:[
  {
   id:"t6u5-l1",
   title:"What attackers want",
   minutes:55,
   hook:{
    q:"Between about 2013 and 2015, a man in Lithuania took more than $120 million from two large US internet companies. What did he mainly use?",
    options:["A program that broke their encryption", "False invoices from a supplier they already knew", "A laptop stolen from a data center", "A hidden weakness in their websites"],
    answer:1,
    reveal:"**False invoices.** He copied the name of a real supplier and asked for money that the companies expected to pay. These were technology companies, and the attack went to the people who pay the bills. So before you think about any tool, ask a good question: what do we have that someone could want? This lesson shows you how to answer it."
   },
   goals:[
    "Name four things attackers want from an organization",
    "Explain why small organizations are attacked too",
    "List what an organization has, and what could happen to it",
    "Rank risks, so that the first hour of work goes to the right place"
   ],
   learn:[
    {
     h:"Invoices for $120 million",
     body:[
      {lead:"In December 2019, a court in New York sentenced Evaldas Rimasauskas of Lithuania to five years in prison."},
      "According to the US Department of Justice, he had registered a company in Latvia. It had the same name as a real hardware maker in Asia. Two large US internet companies bought equipment from the real one and often paid it millions of dollars.",
      "Then emails arrived that seemed to come from the supplier’s staff. They asked for payments to go to new bank accounts. False invoices, contracts and letters helped the transfers pass the banks. More than $120 million went to the wrong place.",
      "Notice what he didn’t need: a secret program, or a way into the companies’ computers. He needed to know who paid whom. The first question in security is about people and work: **what do we have here that someone else could want?**"
     ]
    },
    {
     h:"Four things attackers want",
     body:[
      "News reports make attacks look very different from each other. Most of them are after one of four things.",
      {
       table:[
        ["They want…", "What it can look like", "Its value to them"],
        ["**Money**", "A false invoice, or a “new” bank account for a real supplier", "It can be spent at once. This trick is called [[it-invoice-fraud|invoice fraud]]"],
        ["**Data**", "A copied list of members with addresses and birth dates", "It can be sold, or used to trick those people later"],
        ["**Access**", "An employee’s email account", "It opens the way to customers and partners who trust that address"],
        ["**A stop that hurts**", "Locked files, or a website that no longer answers", "The attacker asks for money to end the problem"]
       ]
      },
      "One attack can have two aims. Many [[ransomware]] groups copy the data first and lock the files afterward. Then they can threaten twice.",
      "A few attackers have other reasons: politics, anger at an old employer, or curiosity. The answer to them starts in the same place, with the things you need to protect."
     ]
    },
    {
     h:"“Who would attack us?”",
     body:[
      "People in small organizations often say, “We’re too small to be interesting.” It sounds sensible, but most attackers don’t begin with a name. They send one attempt to thousands of places and wait to see where it works.",
      {
       fig:"<svg viewBox='0 0 340 372'><defs><marker id='t6u5l1-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-gold' x='20' y='8' width='300' height='46' rx='8' stroke-width='2'/><text x='170' y='27' text-anchor='middle'>One attempt, sent to thousands</text><text x='170' y='44' text-anchor='middle'>of organizations</text><path class='d-ink' d='M170 56V76' fill='none' stroke-width='2' marker-end='url(#t6u5l1-a)'/><rect class='d-lup' x='20' y='80' width='300' height='46' rx='8' stroke-width='2'/><text x='170' y='99' text-anchor='middle'>Is there an easy way in?</text><text class='s' x='170' y='116' text-anchor='middle'>an old account, a reused password</text><path class='d-ink' d='M90 128V160' fill='none' stroke-width='2' marker-end='url(#t6u5l1-a)'/><path class='d-ink' d='M250 128V160' fill='none' stroke-width='2' marker-end='url(#t6u5l1-a)'/><text class='s' x='74' y='149' text-anchor='middle'>no</text><text class='s' x='270' y='149' text-anchor='middle'>yes</text><rect class='d-sage' x='12' y='164' width='146' height='46' rx='8' stroke-width='2'/><text x='85' y='183' text-anchor='middle'>They move on</text><text x='85' y='200' text-anchor='middle'>to the next one</text><rect class='d-rose' x='182' y='164' width='146' height='46' rx='8' stroke-width='2'/><text x='255' y='183' text-anchor='middle'>They look around:</text><text x='255' y='200' text-anchor='middle'>what is useful?</text><path class='d-ink' d='M255 212V236' fill='none' stroke-width='2'/><path class='d-ink' d='M47 236H293' fill='none' stroke-width='2'/><path class='d-ink' d='M45.5 236V258' fill='none' stroke-width='2' marker-end='url(#t6u5l1-a)'/><rect class='d-rose' x='6' y='262' width='79' height='60' rx='8' stroke-width='2'/><text x='45.5' y='288' text-anchor='middle'>Money</text><text class='s' x='45.5' y='305' text-anchor='middle'>to take</text><path class='d-ink' d='M128.5 236V258' fill='none' stroke-width='2' marker-end='url(#t6u5l1-a)'/><rect class='d-rose' x='89' y='262' width='79' height='60' rx='8' stroke-width='2'/><text x='128.5' y='279.5' text-anchor='middle'>Data</text><text class='s' x='128.5' y='296.5' text-anchor='middle'>to use</text><text class='s' x='128.5' y='313.5' text-anchor='middle'>or sell</text><path class='d-ink' d='M211.5 236V258' fill='none' stroke-width='2' marker-end='url(#t6u5l1-a)'/><rect class='d-rose' x='172' y='262' width='79' height='60' rx='8' stroke-width='2'/><text x='211.5' y='288' text-anchor='middle'>Access</text><text class='s' x='211.5' y='305' text-anchor='middle'>to others</text><path class='d-ink' d='M294.5 236V258' fill='none' stroke-width='2' marker-end='url(#t6u5l1-a)'/><rect class='d-rose' x='255' y='262' width='79' height='60' rx='8' stroke-width='2'/><text x='294.5' y='288' text-anchor='middle'>A stop</text><text class='s' x='294.5' y='305' text-anchor='middle'>that hurts</text><text class='s' x='170' y='346' text-anchor='middle'>Most victims were not chosen by name.</text><text class='s' x='170' y='363' text-anchor='middle'>They had a door that opened.</text></svg>",
       alt:"A flow chart. One attempt is sent to thousands of organizations. If there is no easy way in, the attackers move on. If there is one, such as an old account or a reused password, they look around for something useful: money to take, data to use or sell, access to others, or a stop that hurts. Most victims were not chosen by name. They had a door that opened.",
       cap:"Attacks by chance. A smaller number are planned against one chosen victim."
      },
      "Think of someone who walks down a long street and tries every car door. They don’t care whose car it is. That is worrying, and also useful to know: **a few ordinary habits, such as closing old accounts, send most of these people on to the next door.**",
      "Being small has one more effect. A small organization may be the road to a bigger one. A cleaning company, for example, may have a sign-in to a hospital’s supplier website."
     ]
    },
    {
     h:"Practice case: what does a community center have?",
     body:[
      "Imagine a community center with three buildings, evening classes, a café and a youth club. Ask four people there, “What would hurt us if it was stolen, changed or stopped?”, and you could get these answers. Look at the first column: the answers are about payments, people and trust.",
      {
       table:[
        ["What we have", "Who said it", "What an attacker could do", "One habit that helps"],
        ["Payments to suppliers", "The finance officer", "Send us a false bank account", "Call the supplier on a number we already have"],
        ["Names and ages of children in the youth club", "The volunteer leader", "Copy the list and use it", "Keep one list, and let only three people open it"],
        ["Our good name", "The director", "Write to parents from our email address", "Two-step sign-in for every account"],
        ["The class bookings", "The IT support person", "Stop them on the first day of term", "Print the day’s bookings each morning"]
       ]
      },
      "Look at the first habit. It is a **[[it-callback-check|callback check]]**: when bank details change, you call a number from your own records, never the number in the message. It costs one phone call. The two companies in New York’s court case had far better technology, and this is the kind of check that catches a false bank account."
     ]
    },
    {
     h:"Your turn 1: a small theater",
     body:[
      {h:"Your turn 1"},
      "Imagine a small theater with 9 staff, 150 seats and an old building. It sells tickets online, rents its lights from another company and keeps an email list of 6,000 visitors. In December, it earns a third of its yearly income from one family show.",
      "Write a list with four lines, one for each thing attackers want. For each line, name something the theater has and what could happen to it. Our answers are in the next part."
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["They want…", "What the theater has", "What could happen"],
        ["Money", "Payments to the lighting company", "A false message changes the bank account"],
        ["Data", "6,000 visitors’ names and email addresses", "The list is copied, and visitors get false “ticket problem” messages"],
        ["Access", "An email address that visitors trust", "Someone writes to visitors in the theater’s name"],
        ["A stop that hurts", "Online ticket sales in December", "The site stops in the most important weeks of the year"]
       ]
      },
      "Did you notice December? The same attack hurts more at some times than at others. A good list says **when** something matters, as well as what it is."
     ]
    },
    {
     h:"Which one first?",
     body:[
      "No organization can fix everything this week. So people who work in security ask two questions about each problem: **How likely is it? How bad would it be?** Give each answer 1, 2 or 3, and multiply. The result is a simple **[[it-risk-score|risk score]]**.",
      {
       table:[
        ["The community center’s problem", "Likely?", "How bad?", "Score"],
        ["A false bank account from a “supplier”", "3", "2", "6"],
        ["The list of children is copied", "2", "3", "6"],
        ["Someone stops the café’s music", "1", "1", "1"]
       ]
      },
      "The numbers aren’t measurements. They are a way to make people talk: “Why did you give that a 3?” When two problems have the same score, start with the one that is cheap to fix. Here, that is the callback rule. It can start the same afternoon, because it needs one sentence and a phone.",
      {tip:"Give a “How bad?” of 3 to anything that could harm a person, for example a child’s address or a medical note. Money can be paid back. Some harm can’t."}
     ]
    },
    {
     h:"Your turn 2: rank three risks",
     body:[
      {h:"Your turn 2"},
      "Look at three problems at the small theater. Give each one two numbers from 1 to 3, and multiply them. Then write one sentence: what should the nine people do first, and why?",
      {
       ol:[
        "A former stage manager’s email account still works, two years after they left. Its password was never changed.",
        "A burglar could steal the old computer that plays music in the entrance hall. It holds only music.",
        "Ticket sales could stop during the December show. There is no other way to sell or check tickets."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {table:[["Problem", "Likely?", "How bad?", "Score"], ["1. Old account still open", "3", "2", "6"], ["2. Music computer stolen", "1", "1", "1"], ["3. Sales stop in December", "2", "3", "6"]]},
      {
       ex:"Close the old account today, because it takes five minutes and an open account is one of the easiest ways in. Then plan a simple paper way to check tickets before December.",
       label:"Model answer"
      },
      "Your numbers may be different by one point. What matters is that you can give a reason, and that the music computer isn’t first."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**On an invoice:** some companies print a line such as “Our bank details will not change. Call us if someone says they have.”",
        "**On a form:** a careful club asks only for the data it needs. Data you never collected can’t be stolen from you.",
        "**At work:** your finance team may call to confirm a payment you asked for. They are doing a callback check, and it isn’t about trust in you.",
        "**In the news:** when you read about an attack, ask which of the four things it was after."
       ]
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["Attackers are geniuses who can get into anything", "Some are skilled. Many use the same simple tricks on thousands of places"],
        ["We have nothing worth stealing", "You pay bills, you hold people’s data, and others trust your address"],
        ["Security is the IT department’s job", "The $120 million went through payment offices. Everyone has a part in security"],
        ["If we can’t fix everything, there’s no point", "A few cheap habits remove many of the easy ways in"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["it-invoice-fraud", "it-callback-check", "it-risk-score", "social-engineering"]}]}
   ],
   try:[
    {
     id:"t6u5-l1-x1",
     after:0,
     type:"mcq",
     q:"Why did the false invoices in the court case work so well?",
     options:[
      {t:"The companies had no security team and no rules for payments", why:"The court case doesn’t say this. Large companies have both, and they can still believe a false request."},
      {t:"They looked like bills that the companies expected to pay", ok:true, why:"The supplier was real and was often paid millions. Only the bank account was new."},
      {t:"The attacker controlled the computers that sent the payments", why:"He didn’t need to control the computers. Employees and banks made the transfers, because the papers looked right."},
      {t:"The invoices were very small, so that nobody looked at them", why:"The invoices weren’t small. The total was more than $120 million."}
     ]
    },
    {
     id:"t6u5-l1-x2",
     after:1,
     type:"match",
     q:"Match each event with what the attacker most likely wants.",
     pairs:[
      ["A “supplier” asks a school to pay into a new account", "Money", "If the school pays, the money goes straight to the attacker."],
      ["Someone copies a gym’s list of members and birth dates", "Data", "An attacker can sell a list like this, or use it to make tricks more believable."],
      ["Someone signs in to a travel agent’s email and writes to its partners", "Access", "The partners trust the travel agent’s address, so the attacker can use it to reach them."],
      ["A bakery’s order system is locked the day before a big holiday", "A stop that hurts", "The bakery would lose the most on that day, so it feels the strongest pressure to pay."]
     ]
    },
    {
     id:"t6u5-l1-x3",
     after:2,
     type:"mcq",
     q:"A village sports club with 80 members is attacked. What is the most likely reason?",
     options:[
      {t:"Another club paid a professional to damage it", why:"This happens in films, but planned attacks on a small club are rare."},
      {t:"The attackers studied the club for months, because clubs are rich", why:"A long preparation costs time, so attackers do it only for valuable victims that they have chosen."},
      {t:"An attempt went to thousands of places, and it worked there", ok:true, why:"Most attackers don’t choose a victim by name. They try everywhere, and at this club one attempt worked."},
      {t:"Its members did something careless, and this always leads to an attack", why:"A careless moment doesn’t always lead to an attack, and it doesn’t help to blame the members. Ask how the attacker got in."}
     ]
    },
    {
     id:"t6u5-l1-x4",
     after:3,
     type:"spot",
     q:"You work in a finance office and get this message about a supplier. Tap the parts that should make you do a callback check.",
     ask:"calls for a check",
     parts:[
      {t:"The message is about the chairs we ordered in May.", flag:false, why:"You really ordered the chairs. This doesn’t prove who wrote the message, but it isn’t a reason to check by itself."},
      " ",
      {t:"It says that the supplier has changed banks.", flag:true, why:"New bank details are the classic sign of a false invoice. Always confirm them another way."},
      " ",
      {t:"The amount is the same as on the order.", flag:false, why:"The amount matches your records, so it isn’t a warning sign."},
      " ",
      {t:"It gives a new phone number for questions.", flag:true, why:"If the message is false, this number belongs to the attacker. Use the number from your own records."},
      " ",
      {t:"It asks you to pay today, before the office closes.", flag:true, why:"When people feel time pressure, they skip checks. A real supplier can wait for a phone call."},
      " ",
      {t:"It is signed by the usual contact person.", flag:false, why:"Anyone can type a name, so it proves nothing. But it isn’t strange either."}
     ]
    },
    {
     id:"t6u5-l1-x5",
     after:6,
     type:"number",
     q:"A small museum gives “A volunteer’s shared password is on a note by the front door” a 3 for how likely and a 2 for how bad. What is the risk score?",
     answer:6,
     tol:0,
     unit:"points",
     why:"3 × 2 = **6**. It takes only minutes to change the password and remove the note, so this should go near the top of the list.",
     wrongs:[{v:5, tol:0, why:"You added 3 + 2. Multiply the two numbers, so that a problem that is both likely and bad stands out."}, {v:9, tol:0, why:"You multiplied 3 × 3. The “How bad?” number here is 2."}],
     hint2:"Multiply the two numbers."
    },
    {
     id:"t6u5-l1-x6",
     after:6,
     type:"sort",
     q:"An IT manager has one hour to make an organization safer. Which jobs belong in this hour, and which can wait?",
     buckets:["First hour", "Can wait"],
     items:[
      {t:"Close the accounts of three people who left last year", b:0, why:"The manager can do this quickly, and an old open account is an easy way in."},
      {t:"Start the rule “call before you change bank details”", b:0, why:"One sentence to the staff is enough, and it protects real money from today."},
      {t:"Turn on two-step sign-in for the finance program", b:0, why:"This takes minutes, and it protects the place where the money moves."},
      {t:"Choose a new color for the staff cards", b:1, why:"The color of the staff cards doesn’t change any risk."},
      {t:"Buy a camera for the room with the old chairs", b:1, why:"Probably nobody will steal the old chairs, and the harm would be small if they did."},
      {t:"Compare the prices of ten large security products", b:1, why:"The manager may need this one day. The cheap, clear jobs come first."}
     ]
    },
    {
     id:"t6u5-l1-x7",
     after:10,
     type:"explain",
     q:"A friend runs a flower shop and says, “Nobody would attack a flower shop.” Explain kindly why it could happen, and suggest one habit.",
     size:"3–5 sentences",
     model:"You’re right that nobody is thinking about your shop in particular. Most attackers send the same attempt to thousands of places and see where it works. Your shop pays suppliers, keeps customers’ addresses and has an email address that people trust, so there is something to take. One habit would help a lot: if a supplier tells you about a new bank account, call them on the number you already have before you pay.",
     points:["Says that most attacks aren’t aimed at one name", "Names something the shop has, such as payments, addresses or trust", "Suggests one cheap habit", "Is kind, and doesn’t frighten the friend"]
    }
   ],
   apply:{
    intro:"Make a short list for a place you know: a job, a school, a club, or the small theater in this lesson. Write in general words, and keep the list private, because it shows what matters most.",
    tasks:[
     {
      t:"A list of what matters",
      how:[
       "Choose the place. Don’t write its name.",
       "Write one thing it has for each want: money, data, access, a stop that hurts.",
       "Add when each one matters most, for example “the first week of term”.",
       "Give each line two numbers from 1 to 3 and multiply.",
       "Write one cheap habit for the line with the highest score."
      ],
      write:"Money… Data… Access… A stop that hurts… When it matters most… Scores… First habit…"
     }
    ],
    proof:"Four lines with scores, and one habit you could suggest this week."
   },
   read:[{book:"ofis", where:"Chapter 5, Section 5.1 “The Importance of Network Security”", note:"Why organizations protect their networks, and the kinds of threats they meet."}],
   sources:[
    {
     t:"US Department of Justice, Southern District of New York (December 19, 2019), Lithuanian man sentenced to 5 years in prison for theft of over $120 million in fraudulent business email compromise scheme",
     url:"https://www.justice.gov/usao-sdny/pr/lithuanian-man-sentenced-5-years-prison-theft-over-120-million-fraudulent-business"
    },
    {t:"FBI Internet Crime Complaint Center (September 11, 2024), public service announcement on business email compromise", url:"https://www.ic3.gov/PSA/2024/PSA240911"},
    {t:"NIST (2024), The NIST Cybersecurity Framework (CSF) 2.0: Asset Management and Risk Assessment", url:"https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"}
   ]
  },
  {
   id:"t6u5-l2",
   title:"Confidentiality, integrity and availability",
   minutes:55,
   hook:{
    q:"In June 2017, an attack stopped the computers of Maersk, one of the world’s largest shipping companies. According to its chairman, how did the company handle 80% of its work in the next ten days?",
    options:["With the computers of a rival company", "By hand, without its normal systems", "With a secret second computer center", "It didn’t: the ships waited in port"],
    answer:1,
    reveal:"**By hand.** For Maersk, the worst part wasn’t that someone read a secret. The systems were gone, and the ships kept coming. Security has three goals, and secrecy is only one of them. In this lesson, you’ll decide which goal matters most for each system, because the answer changes what you do first."
   },
   goals:[
    "Use the three goals of security to describe a problem at work",
    "Decide which goal matters most for each system",
    "Explain how a protection for one goal can hurt another",
    "Choose a first action that fits the problem"
   ],
   learn:[
    {
     h:"Ten days without computers",
     body:[
      {lead:"On June 27, 2017, a harmful program called NotPetya spread around the world within hours."},
      "Maersk, a shipping company from Denmark, was one of the victims. In January 2018, its chairman, Jim Hagemann Snabe, described what followed. In ten days, the company installed its systems again on about 4,000 servers and 45,000 PCs. The attack cost it between $250 million and $300 million.",
      "During those ten days, staff handled about 80% of the normal work by hand. Snabe said that the company’s security had been “average”, and he believed Maersk wasn’t even the real target. NotPetya had started mainly in Ukraine, through a program for taxes. In 2020, the United States charged six Russian military officers over this attack and others.",
      "NotPetya looked like ransomware, but researchers found that it was built to destroy. For Maersk, the main damage was simple: people couldn’t use what they needed."
     ]
    },
    {
     h:"Three goals, three questions",
     body:[
      "Security protects three things about information, often called the [[cia-triad|CIA triad]]. Unit 3 of Digital Foundations explains them for one person ({{cia-triad}}). For an organization, turn each goal into a question that you can ask in a meeting. The examples come from our practice case, a community center with three buildings.",
      {
       table:[
        ["Goal", "Question", "At the community center"],
        ["**Confidentiality**", "Who must *not* see this?", "The list of children in the youth club"],
        ["**Integrity**", "What happens if this is *wrong*?", "A supplier’s bank account number"],
        ["**Availability**", "How long can we work *without* it?", "Tonight’s class bookings"]
       ]
      },
      "The three goals also help when something has already gone wrong. They tell you what to do first.",
      {
       fig:"<svg viewBox='0 0 340 330'><defs><marker id='t6u5l2-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-gold' x='20' y='8' width='300' height='32' rx='8' stroke-width='2'/><text x='170' y='28.5' text-anchor='middle'>Something is wrong with a system. Ask:</text><rect class='d-panel' x='12' y='54' width='150' height='48' rx='8' stroke-width='2'/><text x='87' y='74' text-anchor='middle'>Did the wrong people</text><text x='87' y='91' text-anchor='middle'>see it?</text><path class='d-ink' d='M164 78H190' fill='none' stroke-width='2' marker-end='url(#t6u5l2-a)'/><rect class='d-rose' x='194' y='54' width='134' height='48' rx='8' stroke-width='2'/><text x='261' y='82.5' text-anchor='middle'>Confidentiality</text><text class='s' x='170' y='122' text-anchor='middle'>Close the access. Who must be told?</text><rect class='d-panel' x='12' y='142' width='150' height='48' rx='8' stroke-width='2'/><text x='87' y='162' text-anchor='middle'>Was it changed,</text><text x='87' y='179' text-anchor='middle'>so that it is wrong?</text><path class='d-ink' d='M164 166H190' fill='none' stroke-width='2' marker-end='url(#t6u5l2-a)'/><rect class='d-lup' x='194' y='142' width='134' height='48' rx='8' stroke-width='2'/><text x='261' y='170.5' text-anchor='middle'>Integrity</text><text class='s' x='170' y='210' text-anchor='middle'>Stop using it. Find a good copy.</text><rect class='d-panel' x='12' y='230' width='150' height='48' rx='8' stroke-width='2'/><text x='87' y='250' text-anchor='middle'>Can’t we use it</text><text x='87' y='267' text-anchor='middle'>when we need it?</text><path class='d-ink' d='M164 254H190' fill='none' stroke-width='2' marker-end='url(#t6u5l2-a)'/><rect class='d-sage' x='194' y='230' width='134' height='48' rx='8' stroke-width='2'/><text x='261' y='258.5' text-anchor='middle'>Availability</text><text class='s' x='170' y='298' text-anchor='middle'>Switch to the other way of working.</text></svg>",
       alt:"Three questions for a problem. Did the wrong people see it? That is confidentiality: close the access, and ask who must be told. Was it changed, so that it is wrong? That is integrity: stop using it, and find a good copy. Can’t we use it when we need it? That is availability: switch to the other way of working.",
       cap:"One problem can be two of these at the same time."
      }
     ]
    },
    {
     h:"Integrity: the one people forget",
     body:[
      "A stolen list makes the news. A stopped system makes everyone shout. Wrong data makes no noise at all, and people continue to use it.",
      {
       ex:"The door system of a community center has a list of staff cards. One line is changed by mistake: a card that should open the café door now opens the health room too. No alarm rings. No screen is dark. The system does exactly what the wrong list says.",
       label:"Example: a quiet problem"
      },
      "You met an integrity problem in Lesson 1. The false bank account was a small change to a true invoice, and it cost $120 million.",
      "Three habits protect integrity: **only a few people can change important data**, the system **keeps a record of each change**, and someone **compares it with another source** now and then. For example, a finance officer can compare ten supplier accounts with paper invoices every month. It takes about a quarter of an hour, and it can show a changed number before the next payment goes out."
     ]
    },
    {
     h:"Not every system needs the same",
     body:[
      "If you ask, “How important is it?”, people say “very” about everything. Ask about each goal instead, and use three words: low, medium, high. This is an **[[it-impact-rating|impact rating]]**: how bad would it be if this goal failed? Here are ratings for our practice center.",
      {
       table:[
        ["System", "Confidentiality", "Integrity", "Availability"],
        ["Class bookings", "Medium", "Medium", "**High** in the evening"],
        ["Finance program", "High", "**High**", "Medium: payday is once a month"],
        ["Youth club list", "**High**", "High: allergies are on it", "Medium"],
        ["Public website", "Low: everyone may read it", "**High**: people trust the times on it", "Medium"]
       ]
      },
      "Now you know where to spend the money. The website doesn’t need secrecy. It needs a rule about who can change it. The bookings need a paper copy. The youth club list needs few readers, and somebody who checks the allergies with parents.",
      "Look at the time words, such as “in the evening”. Availability depends on the clock and the calendar."
     ]
    },
    {
     h:"When the goals pull against each other",
     body:[
      "Imagine that the center’s director hears about the youth club list and says, “Lock it. Two people, one password, nobody else.” Then Friday comes. A child with a nut allergy is at the club, both people with the password are at home, and someone brings cake.",
      "Too much secrecy has made the center less safe. More protection for one goal can hurt another:",
      {
       table:[
        ["A strong protection for…", "Can hurt…", "A better answer"],
        ["Confidentiality: only two people can open the list", "Availability, on a Friday evening", "The leader on duty can open it. Each opening is recorded"],
        ["Integrity: every change needs two signatures", "Availability, when a price is wrong today", "Two people for bank accounts, one for opening times"],
        ["Availability: copies of the list in every room", "Confidentiality", "One printed sheet of allergies in a closed folder, destroyed at night"]
       ]
      },
      {key:"Good security is a balance that people can work with. If a rule stops the job, people will find a way around it."}
     ]
    },
    {
     h:"Your turn 1: rate a small animal clinic",
     body:[
      {h:"Your turn 1"},
      "Imagine a small animal clinic with four systems. For each one, decide which goal matters **most**, and write a reason of one line.",
      {
       ol:["The appointment calendar", "The records of each animal’s medicines and doses", "The owners’ phone numbers and unpaid bills", "The clinic’s page with opening hours and the emergency number"]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["System", "Most important", "Why"],
        ["1. Calendar", "Availability", "Without it, nobody knows who is coming, or when"],
        ["2. Medicines and doses", "Integrity", "A wrong number could hurt an animal, and it looks like a right one"],
        ["3. Phone numbers and bills", "Confidentiality", "An unpaid bill is private"],
        ["4. Opening hours page", "Integrity", "A wrong emergency number costs time when time matters"]
       ]
      },
      "For number 2, availability is a good second answer: the vet needs the record during an emergency. If you chose it, check that you also saw the danger of a wrong dose."
     ]
    },
    {
     h:"Your turn 2: what first?",
     body:[
      {h:"Your turn 2"},
      "It’s Monday at the animal clinic. Three things happen. For each one, name the goal, then write one first action.",
      {
       ol:[
        "A dog’s weight in the records is 4 kg. The dog in the room is a very large one. Two other records also look strange.",
        "An assistant sent the list of unpaid bills to all customers instead of to the accountant.",
        "The calendar shows only a white page. The waiting room is full."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       table:[
        ["Event", "Goal", "A good first action"],
        ["1. Strange weights", "Integrity", "Stop using the records for doses. Weigh each animal, and find the last good copy"],
        ["2. The wrong email", "Confidentiality", "Tell the owner of the clinic now. Ask who received it, and find out who must be told by law"],
        ["3. White page", "Availability", "Take a sheet of paper, ask people for their names and times, and call support"]
       ]
      },
      "The assistant in number 2 needs a kind answer. If people are shouted at, the next one will wait before they tell anyone. Lesson 4 is about this."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**In a bank app:** a transfer to a new person needs an extra step. That protects integrity, and it costs you a little time.",
        "**At a clinic:** staff ask for your name and birth date again and again. They are checking that the record belongs to you.",
        "**In a shared document:** the version history shows who changed what. It is an integrity tool that you already have.",
        "**In a message about an outage:** “No data was lost or seen” means the problem was availability only."
       ]
      }
     ]
    },
    {
     h:"Common mistakes",
     body:[
      {
       table:[
        ["Mistake", "Better"],
        ["Thinking that security means secrecy", "Ask all three questions about each system"],
        ["Calling everything “very important”", "Rate each goal low, medium or high, and say when"],
        ["Trusting data because the screen looks normal", "Compare important numbers with another source"],
        ["Making rules without the people who do the work", "Ask them what happens on a busy Friday"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["cia-triad", "it-impact-rating"]}]}
   ],
   try:[
    {
     id:"t6u5-l2-x1",
     after:0,
     type:"number",
     q:"After a cyberattack, the company Maersk installed its systems again on about 4,000 servers and 45,000 PCs in ten days. About how many machines is that per day?",
     answer:4900,
     tol:50,
     unit:"machines a day",
     why:"4,000 + 45,000 = 49,000 machines, and 49,000 ÷ 10 = **4,900 a day**. This was possible because the whole company worked on one goal: getting back to work.",
     wrongs:[
      {v:4500, tol:1, why:"You counted only the PCs. Add the 4,000 servers."},
      {v:49000, tol:1, why:"49,000 is the total. Divide it by the ten days."},
      {v:400, tol:1, why:"You counted only the servers. Add the 45,000 PCs."}
     ],
     hint2:"Add the two numbers first. Then divide by ten."
    },
    {
     id:"t6u5-l2-x2",
     after:1,
     type:"sort",
     q:"Which goal is broken in each case?",
     buckets:["Confidentiality", "Integrity", "Availability"],
     items:[
      {t:"A coach reads messages that were meant for the school nurse", b:0, why:"The coach saw messages that only the nurse should read, so they didn’t stay secret."},
      {t:"A price on a hotel’s website is changed from 90 to 9", b:1, why:"The price is wrong now, and guests will use it."},
      {t:"A library’s catalog doesn’t open on exam day", b:2, why:"The catalog is safe and correct, but nobody can use it."},
      {t:"A photo of a staff list with home addresses is shared in a public group", b:0, why:"People who shouldn’t see the addresses can see them."},
      {t:"Someone deletes one line from a list of allergies", b:1, why:"The list still opens, but it is no longer correct."},
      {t:"A flood in the basement stops the phone system", b:2, why:"Nobody attacked the building, but the phones can’t be used."}
     ]
    },
    {
     id:"t6u5-l2-x3",
     after:2,
     type:"mcq",
     q:"Why are integrity problems often found late?",
     options:[
      {t:"They happen only in very old systems that nobody uses", why:"Any system can hold wrong data, and new ones can too."},
      {t:"Attackers prefer to steal data, so nobody needs to look for changes", why:"A false bank account on an invoice is a change like this too, and in one case it cost $120 million."},
      {t:"Everything still opens and looks normal", ok:true, why:"Wrong data doesn’t send a warning. Someone has to compare it with another source."},
      {t:"The law says that companies must keep them secret at first", why:"No general law says this. The problem stays secret because people just don’t see it."}
     ]
    },
    {
     id:"t6u5-l2-x4",
     after:3,
     type:"match",
     q:"Match each system with the protection it needs most.",
     pairs:[
      ["A radio station’s live program", "A second way to broadcast", "If the radio station goes silent, nobody can listen. That’s the worst result, so availability comes first."],
      ["Exam results before they are published", "Few people who can read them", "Until the publishing date, confidentiality matters most."],
      ["The dose table in a hospital kitchen for special diets", "A second person who checks each change", "A wrong number can hurt someone, so integrity comes first."],
      ["Photos from a public festival", "Ordinary care, and one copy elsewhere", "Everyone may see the photos, and nobody needs them in the next minute."]
     ]
    },
    {
     id:"t6u5-l2-x5",
     after:4,
     type:"mcq",
     q:"A nursing home locks its medicine list so well that the night staff can’t open it. What is the best way to describe this?",
     options:[
      {t:"Good security, because the list is now as private as possible", why:"The list is private now, but the people who need it at night can’t do their work safely."},
      {t:"One goal is protected, and another is broken", ok:true, why:"Confidentiality went up and availability went down. The night leader should be able to open it, with a record."},
      {t:"An integrity problem, because the medicines on the list are now wrong", why:"The medicines on the list haven’t changed. The staff just can’t open it."},
      {t:"A problem of training: the night staff should learn the list by heart", why:"If people work from memory, they can make mistakes with medicines, and the list changes."}
     ]
    },
    {
     id:"t6u5-l2-x6",
     after:8,
     type:"order",
     q:"The front desk sees that three phone numbers in the members’ list belong to other people. Put the actions in a sensible order.",
     items:[
      {t:"Stop using the list for calls today", why:"A wrong list can cause new mistakes every minute."},
      {t:"Tell the person who looks after the list, and say what you saw", why:"This person can stop others from using the list, and knows where the copies are."},
      {t:"Find out when the list was last correct", why:"The change history or an older copy shows this."},
      {t:"Bring back the good version, and add the real changes since then", why:"The step before gives you the date you need to find the good version."},
      {t:"Find out how the change happened, and close that way", why:"If you skip this step, the same thing can happen again next week."}
     ]
    },
    {
     id:"t6u5-l2-x7",
     after:4,
     type:"explain",
     q:"Your manager wants to protect the volunteers’ phone list by giving the password only to herself. Explain the problem and suggest a better rule.",
     size:"3–5 sentences",
     model:"I agree that the phone numbers are private, so not everyone should see them. But if you’re ill or on a plane, nobody can call the volunteers when an event changes. Could the two event leaders open it as well, with their own accounts? The system would record each time someone opens it. Then the list stays private, and we can still use it when we need it.",
     points:["Agrees that the list needs protection", "Shows a real situation where nobody could use it", "Suggests a small group with their own accounts, or a similar rule", "Stays polite"]
    }
   ],
   apply:{
    intro:"Rate the systems of a place you know, or use the animal clinic. General words are enough.",
    tasks:[
     {
      t:"An impact table",
      how:[
       "List four systems or lists that the place uses.",
       "Rate confidentiality, integrity and availability for each: low, medium or high.",
       "Add a time word where it matters: “on payday”, “on Friday evening”.",
       "Mark the highest rating in each line. Write one protection for it.",
       "Look for one place where a strong rule could stop people from working."
      ],
      write:"System 1: C… I… A… Most important… Protection… (and so on for four systems). A rule that could stop people from working…"
     }
    ],
    proof:"A table with four systems, one protection for each, and one possible conflict."
   },
   read:[
    {book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”", note:"A longer, more technical description of how information is protected."},
    {book:"ofis", where:"Section 6.1 “Key Concepts in Data Privacy and Data Security”"}
   ],
   sources:[
    {
     t:"SecurityWeek (January 26, 2018), Maersk reinstalled 50,000 computers after NotPetya attack (report of the chairman’s remarks at the World Economic Forum)",
     url:"https://www.securityweek.com/maersk-reinstalled-50000-computers-after-notpetya-attack"
    },
    {
     t:"US Department of Justice (October 19, 2020), Six Russian GRU officers charged in connection with worldwide deployment of destructive malware",
     url:"https://www.justice.gov/archives/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and"
    },
    {t:"OpenStax, Introduction to Computer Science, Section 14.2", url:"https://openstax.org/books/introduction-computer-science/pages/14-2-cybersecurity-deep-dive"}
   ]
  },
  {
   id:"t6u5-l3",
   title:"Six jobs of security",
   minutes:60,
   hook:{
    q:"In 2017, attackers were inside the network of Equifax, a US credit company, for 76 days. The company had a device that should have noticed them. Why didn’t it?",
    options:[
     "The attackers turned it off on the first day",
     "It was switched off at night to save power",
     "A digital certificate had expired, so it couldn’t read the traffic",
     "Someone saw the alarm and decided to ignore it"
    ],
    answer:2,
    reveal:"**An expired certificate.** It had expired about ten months before the break-in, and nobody noticed. Equifax had bought a good tool, but looking after it was a job that nobody finished. This lesson gives you a simple list of six security jobs. You can use it to find the job that nobody is doing."
   },
   goals:[
    "Name the six jobs in NIST’s Cybersecurity Framework 2.0",
    "Say what each job looks like in a small organization",
    "Use the six jobs to find a gap",
    "Explain why deciding who is responsible is a security job"
   ],
   learn:[
    {
     h:"One missing name on a list",
     body:[
      {lead:"Equifax collects information about how people pay their debts. In 2017, thieves took personal data about at least 145.5 million people from it."},
      "The US Government Accountability Office (GAO) studied what happened. In March 2017, a warning about a weakness in a popular web program was published. Equifax sent the warning on to its own system managers. But its mailing list was old. The people who should have installed the fix never got the message.",
      "About a week later, the company scanned its systems for the weakness, and the scan missed the place that mattered. In May, attackers began to take data through it. A device that inspected network traffic could have shown them. It was blind, because a certificate had expired about ten months before the breach.",
      "On July 29, staff noticed the strange traffic, and the next day they took the system offline. The attack had lasted about 76 days.",
      "No single mistake explains this. Several small jobs weren’t done, and nobody noticed. How can an organization find such gaps **before** an attacker does?"
     ]
    },
    {
     h:"Six words that cover the work",
     body:[
      "In February 2024, the US standards institute NIST published version 2.0 of its **[[it-csf|Cybersecurity Framework]]**. Many organizations outside the United States use it too, and it is free. It isn’t a law or a product. It is a list of results that good security should bring, in six groups.",
      {
       table:[
        ["Job", "The question it answers", "In ordinary life"],
        ["**Govern**", "Who decides, and how much risk is acceptable?", "The family agrees who locks up at night"],
        ["**Identify**", "What do we have, and what could go wrong?", "You know how many doors the house has"],
        ["**Protect**", "How do we make problems less likely, or smaller?", "You lock the doors"],
        ["**Detect**", "How would we notice?", "The dog barks"],
        ["**Respond**", "What do we do right away?", "You call for help and close the inner door"],
        ["**Recover**", "How do we get back to normal?", "You repair the lock, and tell the neighbors"]
       ]
      },
      "Most people think of *Protect* when they hear “security”. It is one job of six. A house with ten locks and nobody at home for a year is in trouble if a window breaks."
     ]
    },
    {
     h:"A wheel, not a staircase",
     body:[
      "NIST draws the six jobs as a wheel. The five jobs on the outside happen all the time and at the same time. You don’t finish Identify and then forget it, because new laptops, apps and people arrive every month.",
      {
       fig:"<svg viewBox='0 0 340 372'><circle class='d-ink' cx='170' cy='176' r='138' fill='none' stroke-width='2' stroke-dasharray='5 4'/><rect class='d-gold' x='112' y='10' width='116' height='48' rx='8' stroke-width='2'/><text x='170' y='30' text-anchor='middle'>Identify</text><text class='s' x='170' y='47' text-anchor='middle'>what do we have?</text><rect class='d-lup' x='224' y='86' width='108' height='48' rx='8' stroke-width='2'/><text x='278' y='106' text-anchor='middle'>Protect</text><text class='s' x='278' y='123' text-anchor='middle'>make it hard</text><rect class='d-sage' x='196' y='252' width='108' height='48' rx='8' stroke-width='2'/><text x='250' y='272' text-anchor='middle'>Detect</text><text class='s' x='250' y='289' text-anchor='middle'>notice it</text><rect class='d-rose' x='36' y='252' width='108' height='48' rx='8' stroke-width='2'/><text x='90' y='272' text-anchor='middle'>Respond</text><text class='s' x='90' y='289' text-anchor='middle'>limit it</text><rect class='d-panel' x='8' y='86' width='108' height='48' rx='8' stroke-width='2'/><text x='62' y='106' text-anchor='middle'>Recover</text><text class='s' x='62' y='123' text-anchor='middle'>get working</text><rect class='d-gold' x='112' y='164' width='116' height='52' rx='8' stroke-width='2'/><text x='170' y='186' text-anchor='middle'>Govern</text><text class='s' x='170' y='203' text-anchor='middle'>who decides?</text><text class='s' x='170' y='348' text-anchor='middle'>Five jobs around one: who decides, and how</text></svg>",
       alt:"A wheel with five boxes around the edge: Identify, what do we have; Protect, make it hard; Detect, notice it; Respond, limit it; Recover, get working. In the center is Govern, who decides.",
       cap:"Based on the wheel in NIST’s Cybersecurity Framework 2.0."
      },
      "**Govern** is in the center because it guides the others. Somebody has to decide what matters, give people time and money, and say who is responsible. A technician can’t decide alone that the whole place may close for a day. A director can’t decide well if nobody explains the risk. Version 2.0 made Govern a job of its own."
     ]
    },
    {
     h:"Back to Equifax",
     body:[
      "Put GAO’s findings next to the six jobs, and you can see where the gaps were.",
      {
       table:[
        ["What happened", "The job with a gap"],
        ["The mailing list for warnings was old", "Govern: who must receive a warning, and who keeps the list?"],
        ["The scan missed the weak system", "Identify: which systems do we have, and what runs on them?"],
        ["The fix wasn’t installed there", "Protect"],
        ["The certificate expired, and nobody noticed", "Detect: who checks that the checker works?"]
       ]
      },
      "There is a fifth finding, about how far the attackers could get after they broke in. We’ll come back to it in Lesson 5.",
      "One detail in the table is useful everywhere. **A tool that watches can stop working, and its silence looks like good news.** So test your alarms: if no warning has come for a month, find out why."
     ]
    },
    {
     h:"Practice case: a community center on one page",
     body:[
      "Take our practice case again: a community center with three buildings, an IT manager and one IT support person. Write the six jobs on a sheet of paper, and under each one, write what the center really does. Use green for “we do this”, yellow for “partly” and red for “no”.",
      {
       table:[
        ["Job", "What we do now", "Color"],
        ["Govern", "The IT manager decides alone. The director has never been asked", "Red"],
        ["Identify", "A list of laptops from last year. No list of apps", "Yellow"],
        ["Protect", "Two-step sign-in, updates every week", "Green"],
        ["Detect", "The email service sends warnings, to a mailbox nobody opens", "Red"],
        ["Respond", "“Call the IT manager.” There is no backup person", "Yellow"],
        ["Recover", "Nightly copies, and a restore test in February", "Green"]
       ]
      },
      "The green lines are the technical ones, and that is common: people do the parts that they enjoy. The next thing this center needs isn’t a product. It is a half-hour with the director, and one person who opens the mailbox every morning.",
      {tip:"Red isn’t a bad mark for a person. It shows where one hour of work changes the most."}
     ]
    },
    {
     h:"Your turn 1: name the job",
     body:[
      {h:"Your turn 1"},
      "Imagine a small hotel that did these six things last year. Match each one with a job: Govern, Identify, Protect, Detect, Respond or Recover.",
      {
       ol:[
        "The owner and the manager agreed that guest passports may be stored for one month at most.",
        "The receptionist wrote a list of every device that is connected to the hotel’s network.",
        "A company turned on a warning for sign-ins from new places.",
        "After a strange sign-in, the manager locked the account within ten minutes.",
        "The hotel got its bookings back from yesterday’s copy.",
        "Everyone got their own sign-in, and the shared password was changed."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Action", "Job"],
        ["1. A decision about passports", "Govern"],
        ["2. A list of devices", "Identify"],
        ["3. A warning for new places", "Detect"],
        ["4. Locking the account", "Respond"],
        ["5. Bookings from the copy", "Recover"],
        ["6. Own sign-ins", "Protect"]
       ]
      },
      "Did you put number 1 under Protect? The rule does protect guests. But the action was a *decision* by the people in charge, and that is Govern."
     ]
    },
    {
     h:"Your turn 2: find the empty job",
     body:[
      {h:"Your turn 2"},
      "Imagine a language school that describes its security like this. Which job is missing? Write one sentence about what could happen, and one small action for next week.",
      {
       ex:"“The director approved a security plan and a small budget. We keep a list of all computers and apps. Everyone has two-step sign-in, and updates are automatic. We have a printed plan with phone numbers for emergencies. We make copies every night, and we test them each term.”",
       label:"Example: the school’s description"
      }
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"The missing job is **Detect**. If someone used a teacher’s account at night, the school wouldn’t know until something broke, and nobody would start the good emergency plan. Next week, the school could turn on the sign-in warnings that its email service already offers, and choose one person who reads them.",
       label:"Model answer"
      },
      "The other five jobs are all there. Read the description again and find the words that show each one."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**In job ads:** titles such as “detection analyst” or “incident responder” come from these jobs.",
        "**In a supplier’s form:** a bigger customer may ask, “How do you detect and respond to incidents?” The six words help you answer.",
        "**At home:** the phone finder on your phone is Recover, the screen lock is Protect, and a sign-in warning is Detect.",
        "**In reports about attacks:** look for the job that nobody was doing."
       ]
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["The six jobs are steps, and you finish one before the next", "They go on at the same time"],
        ["A small place needs six people", "Two people can do all six. The jobs need names, not departments"],
        ["Govern is paperwork", "It decides who may act, and that saves time in an emergency"],
        ["If we protect well, we don’t need the rest", "Every protection fails one day. Then you need to notice, act and recover"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["it-csf", "it-asset-list", "patch"]}]}
   ],
   try:[
    {
     id:"t6u5-l3-x1",
     after:0,
     type:"mcq",
     q:"Why did the warning about the weak web program not help Equifax?",
     options:[
      {t:"The mailing list was out of date, so the right people didn’t get it", ok:true, why:"GAO found that the people who should install the fix never received the message."},
      {t:"The warning came from outside, and the company had a rule against such warnings", why:"The company had no rule like that. It passed the warning on to its own staff."},
      {t:"The warning was published only after the data had been taken", why:"The warning was published in March. The attackers began to take data in May."},
      {t:"The staff read the warning and decided that the fix was too expensive", why:"GAO doesn’t say this. The people who could install the fix never got the message."}
     ]
    },
    {
     id:"t6u5-l3-x2",
     after:1,
     type:"match",
     q:"A museum asks six questions about security. Match each one with its job in NIST’s framework.",
     pairs:[
      ["Who may decide to close the ticket system?", "Govern", "The museum is asking who may decide. Decisions like this belong to Govern."],
      ["Which computers and apps do we have?", "Identify", "You can’t look after things that you don’t know about."],
      ["Does everyone have their own sign-in?", "Protect", "With their own sign-ins, people don’t share passwords. A problem is less likely then, and smaller."],
      ["Who reads the warnings each morning?", "Detect", "The warnings only help if somebody reads them. Then the museum notices a problem."],
      ["Whom do we call in the first ten minutes?", "Respond", "The museum wants to know what to do right away when something happens."],
      ["Which system do we bring back first?", "Recover", "The museum wants to return to normal, and it needs a good order for that."]
     ]
    },
    {
     id:"t6u5-l3-x3",
     after:3,
     type:"mcq",
     q:"A shop’s warning system has sent no messages for three months. What should the owner do first?",
     options:[
      {t:"Celebrate, because three months without a warning proves that nothing happened", why:"The warning system could also be broken. This happened at the company Equifax."},
      {t:"Buy a second warning system from another company, and compare the two", why:"A second system costs money, and nobody has checked the first one yet."},
      {t:"Make a harmless test, to see if a warning arrives", ok:true, why:"For example, the owner can sign in from a new device. If no message comes, something is wrong with the tool or the mailbox."},
      {t:"Turn it off, because it uses power and doesn’t find anything", why:"Without the system, the shop would have no way to notice a problem."}
     ]
    },
    {
     id:"t6u5-l3-x4",
     after:2,
     type:"mcq",
     q:"Why does NIST put Govern in the center of the wheel?",
     options:[
      {t:"It must be finished completely before any of the other jobs can begin", why:"All six jobs go on at the same time. The center of the wheel doesn’t mean “first”."},
      {t:"It is the most technical job, so experts should do it", why:"Govern is the least technical job. It is about decisions, people and money."},
      {t:"It guides how the other five are done", ok:true, why:"Someone has to say what matters, who is responsible and how much risk is acceptable."},
      {t:"It is the only one that small organizations need", why:"Small organizations need all six jobs, in a small form."}
     ]
    },
    {
     id:"t6u5-l3-x5",
     after:4,
     type:"sort",
     q:"Sort these small actions for a dance school.",
     buckets:["Protect", "Detect", "Recover"],
     items:[
      {t:"Install updates on the office computer every week", b:0, why:"Updates close known weaknesses, so they protect the computer."},
      {t:"Get a message when someone signs in from a new device", b:1, why:"The message helps the school notice a stranger."},
      {t:"Try to open last night’s copy of the student list", b:2, why:"A copy helps only if you can bring it back."},
      {t:"Look at the list of recent sign-ins every Monday", b:1, why:"If you look at the list every week, you can notice a sign-in that shouldn’t be there."},
      {t:"Give each teacher their own account", b:0, why:"If someone steals one password, it opens less."},
      {t:"Decide which class list to bring back first after a problem", b:2, why:"The school is planning how to get back to normal."}
     ]
    },
    {
     id:"t6u5-l3-x6",
     after:4,
     type:"spot",
     q:"A gym describes its security. Tap the parts that show a gap.",
     ask:"shows a gap",
     parts:[
      {t:"Every trainer has their own sign-in.", flag:false, why:"It’s a good Protect habit that every trainer has their own sign-in."},
      " ",
      {t:"Warnings go to the email address of a trainer who left in spring.", flag:true, why:"The trainer has left, so nobody reads the warnings. This is a Detect gap."},
      " ",
      {t:"We copy the member list every night.", flag:false, why:"A nightly copy is a good start for Recover."},
      " ",
      {t:"We have never tried to bring it back.", flag:true, why:"Nobody has tested the copy, so it may not work. This is a Recover gap."},
      " ",
      {t:"The owner and the manager meet twice a year to talk about risks.", flag:false, why:"These meetings belong to Govern, and twice a year is fine for a small gym."},
      " ",
      {t:"If something happens, someone will know what to do.", flag:true, why:"The gym doesn’t say who “someone” is or how to call them. This is a Respond gap."}
     ]
    },
    {
     id:"t6u5-l3-x7",
     after:10,
     type:"explain",
     q:"A shop owner says, “I bought the best security program, so I’m finished.” What would you answer?",
     size:"3–5 sentences",
     model:"A good program helps, and it covers part of one job: making problems less likely. But who reads its warnings, and what happens if it stops working? Equifax had a device that could have shown the attackers, and it was blind for months because a certificate had expired. I would also write down what you have, who to call in an emergency, and how you’d bring your data back. That takes an afternoon, and it costs nothing.",
     points:["Says that protecting is only one of the jobs", "Mentions at least two others, such as noticing, acting or recovering", "Gives an example or a reason", "Suggests a small next step"]
    }
   ],
   apply:{
    intro:"Make a one-page picture of the six jobs for a place you know, or for the hotel in this lesson.",
    tasks:[
     {
      t:"Six jobs, three colors",
      how:[
       "Write the six jobs on a page.",
       "Under each one, write what happens now, in one line. “I don’t know” is a useful answer.",
       "Mark each line green, yellow or red.",
       "Choose one red or yellow line. Write one action that takes less than an hour.",
       "If the place is real, don’t share the page in public. It shows where the gaps are."
      ],
      write:"Govern… Identify… Protect… Detect… Respond… Recover… One action of less than an hour…"
     }
    ],
    proof:"Six lines with colors, and one small action with a person’s role next to it."
   },
   read:[
    {book:"ofis", where:"Section 5.3 “Information Security and Risk Management Strategies”", note:"How organizations plan security, with frameworks such as NIST’s."},
    {book:"ics", where:"Section 14.1 “Cyber Resources Management Frameworks”"}
   ],
   sources:[
    {t:"NIST (February 26, 2024), The NIST Cybersecurity Framework (CSF) 2.0, NIST CSWP 29", url:"https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"},
    {
     t:"US Government Accountability Office (August 2018), Data Protection: Actions Taken by Equifax and Federal Agencies in Response to the 2017 Breach, GAO-18-559 (copy on the US Senate website)",
     url:"https://www.warren.senate.gov/imo/media/doc/2018.09.06%20GAO%20Equifax%20report.pdf"
    },
    {t:"NIST (2024), Cybersecurity Framework 2.0: Resource and Overview Guide, SP 1299", url:"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1299.pdf"}
   ]
  },
  {
   id:"t6u5-l4",
   title:"Phishing at work, and reporting without shame",
   minutes:55,
   hook:{
    q:"In July 2022, at least 76 employees of the internet company Cloudflare got a false text message in under a minute. Three typed their passwords into a copy of the sign-in page. What happened to the three?",
    options:["They lost their jobs the next day", "They had to pay for the damage", "Their names were sent to the whole company", "Nothing bad: they weren’t punished"],
    answer:3,
    reveal:"**They weren’t punished, and the attack failed.** The company’s sign-in needed a small physical key as well as the password, so the stolen passwords opened nothing. Other people reported the message right away. In this lesson, you’ll see how a workplace can be safe although people sometimes click."
   },
   goals:[
    "Explain why careful people click on false messages at work",
    "Describe five layers that work together against phishing",
    "Report a suspicious message, or your own click, in a useful way",
    "Answer a report so that people will report again"
   ],
   learn:[
    {
     h:"Seventy-six phones",
     body:[
      {lead:"On July 20, 2022, phones began to buzz at Cloudflare, a company that helps websites run safely."},
      "At least 76 employees got a text message within one minute. It seemed to come from their own company, and it led to a page that looked like their sign-in page. Some of their family members got the message too.",
      "Three employees typed their name and password. The attackers now had three real passwords, and they still couldn’t get in. Every employee must also use a **security key**, a small device that checks the address of the website. The page was false, so the key didn’t work there.",
      "At the same time, other employees were reporting the message. The security team blocked the page, reset the three passwords and warned other companies that were being attacked.",
      "Then Cloudflare published the whole story. It wrote that the three people were not reprimanded, and that it is very important for people to report mistakes and not hide them. Why would a security company say that so clearly?"
     ]
    },
    {
     h:"Why careful people click",
     body:[
      "You can learn the signs of a false message in Unit 3 of Digital Foundations ({{phishing}}). At work, those signs are harder to use, for good reasons.",
      {
       table:[
        ["At work…", "So a false message…"],
        ["Opening files from strangers is part of the job", "looks like every other application or invoice"],
        ["People are busy, and messages come in groups", "gets four seconds of attention"],
        ["The boss does sometimes ask for things quickly", "sounds normal when it is urgent"],
        ["Names, jobs and suppliers are on the website", "can use true details"]
       ]
      },
      "So “be more careful” isn’t a plan. If 40 people read 50 messages a day, somebody will make a mistake one day. A good workplace expects it, and makes sure that **one click isn’t enough to cause a disaster**."
     ]
    },
    {
     h:"Five layers",
     body:[
      "Security teams use several layers. Each one catches some of what the layer before it missed.",
      {
       fig:"<svg viewBox='0 0 340 416'><defs><marker id='t6u5l4-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-gold' x='20' y='8' width='300' height='48' rx='8' stroke-width='2'/><text x='170' y='28' text-anchor='middle'>1 The filter</text><text class='s' x='170' y='45' text-anchor='middle'>stops most fake messages</text><path class='d-ink' d='M60 58V84' fill='none' stroke-width='2' marker-end='url(#t6u5l4-a)'/><text class='s' x='74' y='76' text-anchor='start'>some get through</text><rect class='d-lup' x='20' y='88' width='300' height='48' rx='8' stroke-width='2'/><text x='170' y='108' text-anchor='middle'>2 A person</text><text class='s' x='170' y='125' text-anchor='middle'>stops to check, or doesn’t</text><path class='d-ink' d='M60 138V164' fill='none' stroke-width='2' marker-end='url(#t6u5l4-a)'/><text class='s' x='74' y='156' text-anchor='start'>someone types a password</text><rect class='d-sage' x='20' y='168' width='300' height='48' rx='8' stroke-width='2'/><text x='170' y='188' text-anchor='middle'>3 The sign-in</text><text class='s' x='170' y='205' text-anchor='middle'>a security key refuses the fake site</text><path class='d-ink' d='M60 218V244' fill='none' stroke-width='2' marker-end='url(#t6u5l4-a)'/><text class='s' x='74' y='236' text-anchor='start'>or a code is stolen too</text><rect class='d-lup' x='20' y='248' width='300' height='48' rx='8' stroke-width='2'/><text x='170' y='268' text-anchor='middle'>4 The report</text><text class='s' x='170' y='285' text-anchor='middle'>one tap tells the IT team</text><path class='d-ink' d='M60 298V324' fill='none' stroke-width='2' marker-end='url(#t6u5l4-a)'/><text class='s' x='74' y='316' text-anchor='start'>within minutes</text><rect class='d-sage' x='20' y='328' width='300' height='48' rx='8' stroke-width='2'/><text x='170' y='348' text-anchor='middle'>5 The response</text><text class='s' x='170' y='365' text-anchor='middle'>block the site, reset, thank people</text><text class='s' x='170' y='410' text-anchor='middle'>No single layer has to be perfect.</text></svg>",
       alt:"Five layers from top to bottom. One, the filter stops most fake messages; some get through. Two, a person stops to check, or doesn’t; someone types a password. Three, the sign-in: a security key refuses the fake site; or a code is stolen too. Four, the report: one tap tells the IT team within minutes. Five, the response: block the site, reset, thank people. No single layer has to be perfect.",
       cap:"At Cloudflare, layers 3, 4 and 5 worked after three people were tricked at layer 2."
      },
      "Layer 3 is the strongest addition for most organizations. Security keys and passkeys are **[[phishing-resistant]]**: they check the website’s address, so there is no code to give away. Layer 4 costs almost nothing, and it is the one that every person in the building can do."
     ]
    },
    {
     h:"What studies found",
     body:[
      "Researchers at ETH Zurich, a university in Switzerland, worked with a large company for 15 months. More than 14,000 employees got harmless test messages during their normal work. The study was published in 2022.",
      {
       table:[
        ["Question", "What they found in this company"],
        ["Do warning lines on suspicious emails help?", "Yes, they did"],
        ["Does a training page right after a click help?", "No. It didn’t make people safer, and it may even have made some of them less careful"],
        ["Can employees’ reports find new attacks?", "Yes. Reports came in fast, and people continued to send them for many months"]
       ]
      },
      "Another team tested more than 19,500 employees of a health system in California for eight months, and published in 2025. The yearly security course made no clear difference. A lesson shown right after a click lowered the chance of clicking by only about 2%. The message mattered much more: the least convincing test fooled fewer than 2% of people, and the most convincing one about 31%.",
      "These are two organizations, not the whole world, and they tested common types of training. They don’t show that teaching is useless. They do suggest that training alone is a weak protection, and that a **report button** is worth having."
     ]
    },
    {
     h:"How to report",
     body:[
      "A useful report is fast and short. You don’t need to be sure. The IT team would rather get ten false alarms than hear nothing about one real attack.",
      {
       table:[
        ["Situation", "What to do"],
        ["A message looks strange", "Use the report button, or forward it the way your workplace asks. Don’t warn everyone yourself"],
        ["You clicked, but typed nothing", "Report it now. Say what you clicked, and when"],
        ["You typed your password", "Call IT now. Then change the password on the real site"],
        ["You opened a file and something odd happened", "Disconnect from the network, leave the computer on, and call IT"],
        ["You paid, or changed bank details", "Call the bank and your manager immediately. The first hours matter most"]
       ]
      },
      {
       ex:"“Hi, I made a mistake at about 9:40. I opened a link in an email about a package and typed my work password. I’ve closed the page and haven’t changed anything yet. I’m at the front desk, extension 12.”",
       label:"Example: a report that helps"
      },
      "Look at what it contains: the time, what happened, what was typed, what hasn’t been done, and where the person is. There is no long apology, and none is needed."
     ]
    },
    {
     h:"What the first answer teaches",
     body:[
      "Imagine that you work at the help desk and get that call. Your first sentence decides whether the next person will call too.",
      {
       table:[
        ["If you say…", "People learn…"],
        ["“How could you do that? We told everyone!”", "Next time, say nothing and hope"],
        ["“Thank you for calling so fast. That helps a lot. Let’s fix it together.”", "Next time, call at once"]
       ]
      },
      "This is called **[[it-blame-free-reporting|blame-free reporting]]**. It doesn’t mean that nothing matters. You still change the password, write down what happened and find out how the message got through. Ask, “What made this easy to believe?” Don’t ask, “Who was so careless?”",
      "There is a hard reason for the kindness. An attacker needs time. Shame gives it to them, because people wait until lunch, or until Monday."
     ]
    },
    {
     h:"Your turn 1: rewrite a notice",
     body:[
      {h:"Your turn 1"},
      "Imagine that a manager at a furniture store is upset and wants to send this to all staff:",
      {
       ex:"“Yesterday someone in Sales AGAIN opened a dangerous email. This was completely unnecessary. Everyone knows the rules. The next person who clicks will talk to me personally.”",
       label:"Example: the manager’s draft"
      },
      "Rewrite it in three to five sentences. Keep the facts, protect the person, and make it easy to report. There is a model in the next part."
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       ex:"“Yesterday a false email about a delivery reached several of us. One colleague told IT within minutes, and because of that call nothing was lost. Thank you! If you got the same email, please press ‘Report’. If you’ve already clicked, call IT on extension 5. You won’t be in trouble, and we’d like to know today.”",
       label:"Model notice"
      },
      "Check yours: Did you leave out the person’s department? Is there a thank-you? Does the reader know what to do, and how? Would you call this manager after reading it?"
     ]
    },
    {
     h:"Your turn 2: three calls",
     body:[
      {h:"Your turn 2"},
      "You work at the help desk again. For each call, write your first sentence and your first action.",
      {
       ol:[
        "“I think I typed my password somewhere strange. That was on Tuesday. I was too embarrassed to say so.” (It is Thursday.)",
        "“I reported an email this morning, and it was real. It was from our own printer company. I’m so sorry!”",
        "“The director emailed me. He wants gift cards for a guest, quickly, and he can’t talk on the phone.”"
       ]
      }
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       table:[
        ["Call", "First sentence", "First action"],
        ["1. Typed it on Tuesday", "“I’m glad you told me. Let’s look at it right now.”", "Change the password, sign the account out everywhere, and check what happened since Tuesday"],
        ["2. False alarm", "“That was a good report. Please do it again next time.”", "Tell them how to know the printer company’s messages, if there is a way"],
        ["3. Gift cards", "“Good that you called before buying. Please don’t answer it.”", "Ask the director by phone or in person, and collect the message as a report"]
       ]
      },
      "Two days is late in call 1, and you may be upset about that. You can ask later, calmly, what would make it easier to call. Perhaps nobody knew the number."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**In your email program:** look for “Report” or “Report phishing”. Many programs have it.",
        "**On a banner:** a line such as “This message comes from outside the organization” is the kind of warning that worked in the Zurich study.",
        "**In hospitals and airlines:** staff report small mistakes, so that a big one doesn’t follow. Security borrows this idea.",
        "**In your family:** the same first sentence works. “Thanks for telling me” keeps your parents or children calling."
       ]
      }
     ]
    },
    {
     h:"Common mistakes",
     body:[
      {
       table:[
        ["Mistake", "Better"],
        ["Warning all coworkers with a copy of the message", "Report it. IT can remove it for everyone, and your copy can’t be clicked"],
        ["Waiting until you’re sure", "Report when you wonder"],
        ["Deleting the message in a panic", "Report first. The team needs it to find others"],
        ["Using click counts as a list of guilty people", "Count how fast the first report came in"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["phishing", "it-blame-free-reporting", "phishing-resistant"]}]}
   ],
   try:[
    {
     id:"t6u5-l4-x1",
     after:0,
     type:"mcq",
     q:"Attackers sent workers a link to a copy of their company’s sign-in page. Three typed their real passwords. Why couldn’t the attackers sign in?",
     options:[
      {t:"The three employees changed their passwords in the same second", why:"Nobody can change a password that fast. The security team reset the passwords afterward."},
      {t:"Sign-in also needed a key that works only on the real site", ok:true, why:"The key checks the address of the website, and the copy had a different address."},
      {t:"The attackers were stopped by the police before they could try", why:"The story doesn’t mention the police. The sign-in itself stopped the attackers."},
      {t:"The passwords were long enough to be useless to other people", why:"A stolen password works for anyone who has it, however long it is."}
     ]
    },
    {
     id:"t6u5-l4-x2",
     after:2,
     type:"order",
     q:"A false message reaches a town library. Put the five layers in the order in which they can stop it.",
     items:[
      {t:"The email service moves most copies to the junk folder", why:"The filter works before any person sees the message."},
      {t:"A librarian notices something strange, or doesn’t", why:"A person gives the library a second chance to stop the message, but people miss things too."},
      {t:"A passkey refuses to work on the false page", why:"The passkey is the third layer. It works even if the librarian believed the false page."},
      {t:"Another librarian presses “Report”", why:"Now the IT team knows about the message and can protect the others."},
      {t:"IT blocks the page and thanks both people", why:"The team responds last. And because IT says thank you, people will report the next message too."}
     ]
    },
    {
     id:"t6u5-l4-x3",
     after:3,
     type:"mcq",
     q:"Researchers from Zurich tested security training in one large company. Which sentence describes the study fairly?",
     options:[
      {t:"It proves that all security training in the world is useless", why:"The study tested one kind of training in one company. That can’t prove anything about all training."},
      {t:"It shows that employees shouldn’t be asked about false messages", why:"The employees’ reports found new attacks quickly, so it’s useful to ask them."},
      {t:"It shows that people who click once will always click again", why:"The study doesn’t say “always”, and nobody can."},
      {t:"In one company, reports worked well and training after a click didn’t", ok:true, why:"This sentence names the place and says what was found. It doesn’t make the result bigger than it was."}
     ]
    },
    {
     id:"t6u5-l4-x4",
     after:4,
     type:"sort",
     q:"You may have fallen for a false email. Which details help the IT team, and which can be left out of your first report?",
     buckets:["Helps right away", "Can be left out"],
     items:[
      {t:"“It was at about 2:15.”", b:0, why:"The time helps them find the message and any sign-ins after it."},
      {t:"“I typed my password.”", b:0, why:"The team must know this first, because it decides what they do next."},
      {t:"“I’m usually very careful, you can ask anyone.”", b:1, why:"The IT team doesn’t doubt it. They only need to know what happened today."},
      {t:"“The email is still in my inbox.”", b:0, why:"The team can study the email and look for other copies."},
      {t:"“I think a coworker clicked something last year too.”", b:1, why:"This only blames a coworker. It doesn’t help with today’s message."},
      {t:"“I’m on the laptop from the meeting room.”", b:0, why:"With this detail, the team knows which device to check."}
     ]
    },
    {
     id:"t6u5-l4-x5",
     after:4,
     type:"number",
     q:"A company of 200 people gets a false message at 10:00. The first report comes at 10:04, and IT removes the message from all inboxes at 10:19. On another day, nobody reports, and IT finds the message at 13:19. How many minutes earlier was it removed on the first day?",
     answer:180,
     tol:0,
     unit:"minutes",
     why:"The first day took 19 minutes. The other day took 3 hours and 19 minutes, or 199 minutes. 199 − 19 = **180 minutes**. One person’s report gave everyone three more hours of safety.",
     wrongs:[
      {v:199, tol:0, why:"199 is the whole time on the second day. Take away the 19 minutes of the first day."},
      {v:195, tol:0, why:"You compared with the time of the first report, 10:04. The message was removed at 10:19."},
      {v:3, tol:0, why:"3 is the number of hours. The question asks for minutes."}
     ],
     hint2:"Find how long the message stayed in the inboxes on each day. Then subtract."
    },
    {
     id:"t6u5-l4-x6",
     after:5,
     type:"mcq",
     q:"A new employee reports four harmless messages in one week. What is the best answer?",
     options:[
      {t:"“Please report only messages that you’re completely sure about.”", why:"If people have to be sure, they’ll wait or stop reporting. The IT team decides whether a message is dangerous."},
      {t:"“Thank you. Here is one sign that helps with the next one.”", ok:true, why:"This answer teaches one small thing, and the employee will keep reporting."},
      {t:"“You’ll have to take the training again before you may use email.”", why:"The employee did the right thing, and this feels like a punishment."},
      {t:"No answer, because the messages were harmless and the team is busy", why:"If nobody answers, people think that nobody reads the reports."}
     ]
    },
    {
     id:"t6u5-l4-x7",
     after:5,
     type:"explain",
     q:"A manager says, “If we don’t punish people who click, they’ll never learn.” Explain another view.",
     size:"4–5 sentences",
     model:"I understand the worry, because a click can be expensive. But punishment teaches people to hide a mistake, and then the attacker gets hours or days. Cloudflare didn’t punish the three people who typed their passwords, and other employees reported the message within minutes. We can still act: reset the password, ask what made the message believable, and add a stronger sign-in. We could measure how fast the first report arrives and try to make that number smaller.",
     points:["Takes the manager’s worry seriously", "Explains that fear makes people hide mistakes, which costs time", "Gives an example or evidence", "Suggests something to do or measure"]
    }
   ],
   apply:{
    intro:"Find out how reporting works in a place where you work, study or volunteer. If you don’t have one, plan it for the furniture store.",
    tasks:[
     {
      t:"A reporting card",
      how:[
       "Find the way to report a suspicious message: a button, an address or a phone number.",
       "Find out whom to call after a click, also in the evening.",
       "Write a card of about 60 words: how to report, what to say, and one kind sentence.",
       "Leave out real names and numbers if you show it to anyone outside."
      ],
      write:"If a message looks strange… If you clicked or typed something… Tell us… (One kind sentence)…"
     }
    ],
    proof:"A card of about 60 words that you could put next to a computer."
   },
   read:[
    {book:"ncsc", where:"The whole collection", note:"Short official advice for individuals: strong sign-in, updates and backups."},
    {book:"ofis", where:"Section 6.4 “Managing Enterprise Risk and Compliance”", note:"Includes the training of employees and regular reviews of the rules."}
   ],
   sources:[
    {t:"Cloudflare (August 9, 2022), The mechanics of a sophisticated phishing scam and how we stopped it (the company’s own report)", url:"https://blog.cloudflare.com/2022-07-sms-phishing-attacks"},
    {
     t:"Lain, D., Kostiainen, K. and Čapkun, S. (2022), Phishing in Organizations: Findings from a Large-Scale and Long-Term Study, IEEE Symposium on Security and Privacy",
     url:"https://arxiv.org/abs/2112.07498"
    },
    {t:"University of California San Diego (2025), news release on a study of phishing training at UC San Diego Health", url:"https://www.eurekalert.org/news-releases/1098573"},
    {t:"UK National Cyber Security Centre, Phishing attacks: defending your organisation", url:"https://www.ncsc.gov.uk/guidance/phishing"}
   ]
  },
  {
   id:"t6u5-l5",
   title:"Least privilege and zero trust",
   minutes:60,
   hook:{
    q:"The Equifax attackers of 2017 came in through a website that needed 3 databases. How many more databases did they reach from there?",
    options:["None: the other databases were locked", "2", "48", "All the databases in the United States"],
    answer:2,
    reveal:"**48 more.** They found names and passwords that were stored without protection, and nothing stopped them on the way from one database to the next. The first door was one problem. The open doors behind it were a bigger one. This lesson is about the doors inside."
   },
   goals:[
    "Explain least privilege, and give an example from daily life",
    "Cut the rights of an account to what a job needs",
    "Say what zero trust means, and what it doesn’t mean",
    "Notice when a rule is so strict that people go around it"
   ],
   learn:[
    {
     h:"A rule from 1975",
     body:[
      {lead:"In 1975, Jerome Saltzer and Michael Schroeder wrote a paper about a new problem: many people were using the same computer."},
      "Computers were huge and expensive, so a whole university shared one. How do you stop one person’s mistake from destroying another person’s work? The two authors, who worked on this at the Massachusetts Institute of Technology, wrote down a small set of design rules.",
      "One of them is called **[[it-least-privilege|least privilege]]**. Every program and every user should have only the rights that the job needs, and no more. The authors’ first reason wasn’t crime. It was accidents: with fewer rights, a mistake does less damage.",
      "You know this rule already. The person who waters your plants gets a key to the front door. They don’t get your bank card, and it isn’t an insult."
     ]
    },
    {
     h:"How far can one key go?",
     body:[
      "In Lesson 3, one finding about Equifax was missing. Here it is. The attackers came in through a web page where people could report mistakes in their credit records. That page needed 3 databases. In one of the places they reached, the attackers found names and passwords in plain text. With them, they opened 48 more databases that had nothing to do with the page. They asked these databases about 9,000 questions, and no limit stopped them.",
      {
       fig:"<svg viewBox='0 0 340 400'><defs><marker id='t6u5l5-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><text x='170' y='18' text-anchor='middle'>One wide account</text><rect class='d-rose' x='120' y='28' width='100' height='34' rx='8' stroke-width='2'/><text x='170' y='49.5' text-anchor='middle'>account</text><rect class='d-rose' x='8' y='104' width='78' height='40' rx='8' stroke-width='2'/><text x='47' y='128.5' text-anchor='middle'>Email</text><path class='d-ink' d='M170 64L47 100' fill='none' stroke-width='2' marker-end='url(#t6u5l5-a)'/><rect class='d-rose' x='90' y='104' width='78' height='40' rx='8' stroke-width='2'/><text x='129' y='128.5' text-anchor='middle'>Old files</text><path class='d-ink' d='M170 64L129 100' fill='none' stroke-width='2' marker-end='url(#t6u5l5-a)'/><rect class='d-rose' x='172' y='104' width='78' height='40' rx='8' stroke-width='2'/><text x='211' y='128.5' text-anchor='middle'>Finance</text><path class='d-ink' d='M170 64L211 100' fill='none' stroke-width='2' marker-end='url(#t6u5l5-a)'/><rect class='d-rose' x='254' y='104' width='78' height='40' rx='8' stroke-width='2'/><text x='293' y='128.5' text-anchor='middle'>Doors</text><path class='d-ink' d='M170 64L293 100' fill='none' stroke-width='2' marker-end='url(#t6u5l5-a)'/><text class='s' x='170' y='166' text-anchor='middle'>If someone steals it, they can reach all four.</text><path class='d-ink' d='M10 184H330' fill='none' stroke-width='2' stroke-dasharray='5 4'/><text x='170' y='208' text-anchor='middle'>One narrow account</text><rect class='d-rose' x='8' y='222' width='78' height='34' rx='8' stroke-width='2'/><text x='47' y='243.5' text-anchor='middle'>account</text><rect class='d-rose' x='8' y='316' width='78' height='40' rx='8' stroke-width='2'/><text x='47' y='340.5' text-anchor='middle'>Email</text><rect class='d-sage' x='90' y='316' width='78' height='40' rx='8' stroke-width='2'/><text x='129' y='340.5' text-anchor='middle'>Old files</text><rect class='d-sage' x='172' y='316' width='78' height='40' rx='8' stroke-width='2'/><text x='211' y='340.5' text-anchor='middle'>Finance</text><rect class='d-sage' x='254' y='316' width='78' height='40' rx='8' stroke-width='2'/><text x='293' y='340.5' text-anchor='middle'>Doors</text><path class='d-ink' d='M47 258V312' fill='none' stroke-width='2' marker-end='url(#t6u5l5-a)'/><rect class='d-panel' x='122' y='222' width='210' height='34' rx='8' stroke-width='2'/><text x='227' y='243.5' text-anchor='middle'>a new check for each one</text><path class='d-ink' d='M88 239H118' fill='none' stroke-width='2' marker-end='url(#t6u5l5-a)'/><path class='d-ink' d='M129 258V312' fill='none' stroke-width='2' stroke-dasharray='5 4' marker-end='url(#t6u5l5-a)'/><path class='d-ink' d='M211 258V312' fill='none' stroke-width='2' stroke-dasharray='5 4' marker-end='url(#t6u5l5-a)'/><path class='d-ink' d='M293 258V312' fill='none' stroke-width='2' stroke-dasharray='5 4' marker-end='url(#t6u5l5-a)'/><text class='s' x='170' y='378' text-anchor='middle'>If someone steals it, they reach one.</text><text class='s' x='170' y='394' text-anchor='middle'>The other three ask again: who are you?</text></svg>",
       alt:"Two drawings. In the first, one wide account has arrows to email, old files, finance and doors. If someone steals it, they can reach all four. In the second, one narrow account has an arrow only to email. Old files, finance and doors each need a new check. If someone steals this account, they reach one, and the other three ask again: who are you?",
       cap:"The same theft, with two very different results."
      },
      "Security people ask about every account: **if someone stole this tonight, what could they reach?** The answer should be short."
     ]
    },
    {
     h:"Three habits",
     body:[
      "Unit 1 showed how a workplace gives out rights by [[it-role|role]] ({{it-accounts-and-roles}}). Least privilege adds three habits. The examples come from our practice case, a community center with a café and a youth club.",
      {
       table:[
        ["Habit", "At the community center"],
        ["**Start with nothing, then add.** Give a right when someone needs it for the job", "The volunteer leader can open the youth club list, but not the finance program"],
        [
         "**Keep the strong keys apart.** A [[it-privileged-account|privileged account]] can change systems and other people’s rights",
         "The IT manager has two accounts: a normal one for email, and an admin account only for admin work"
        ],
        ["**Give an end date.** Extra rights stop by themselves", "An outside accountant can open the finance archive until March 31"]
       ]
      },
      "Why two accounts for one person? Email is where false messages arrive. If the IT manager opens a bad link in the normal account, the thief gets a normal account. The key to everything isn’t in the same pocket.",
      "Networks can be divided in the same spirit. At the center, the café’s cash registers, the staff computers and the guests’ phones are in separate groups, with a guard between them. Unit 2 explains how. The idea is called **[[it-segmentation|segmentation]]**."
     ]
    },
    {
     h:"From the castle to the front desk",
     body:[
      "For a long time, security looked like a castle. There was a strong wall around the office, and everyone inside was trusted. This worked when people, computers and files were all in one building.",
      "Now the files are in the cloud, staff work from home, and a supplier signs in from another country. Who is “inside”? And if a thief gets over the wall, the castle trusts the thief too.",
      "**[[it-zero-trust|Zero trust]]** drops the idea that everything on the inside is safe. NIST described it in 2020: being in the building, or on the office network, is no reason to be trusted. Each request is checked when it happens. Think of a hotel. You came through the main door, and your card still opens only your own room, for the nights you paid for.",
      {
       table:[
        ["The check", "The question"],
        ["Who?", "Is this really the volunteer leader? A password alone isn’t enough"],
        ["With what?", "Is it a device we know, with updates?"],
        ["For what?", "Does this person’s job need the list?"],
        ["Is it normal?", "At this hour, from this place, this many files?"]
       ]
      },
      "Computers make these checks in less than a second. When everything is normal, people don’t notice them. When something is unusual, the system asks for one more proof."
     ]
    },
    {
     h:"Your turn 1: cut the extra rights",
     body:[
      {h:"Your turn 1"},
      "Imagine a city library. One employee worked at the front desk for six years, helped in many places, and got one more right each time. In May, this person moved to a new job: organizing reading events for children. The account still has all these rights:",
      {
       ol:[
        "Send emails from the address “events”",
        "Change what readers owe in late fees",
        "Open the shared calendar of rooms",
        "See the home addresses of all 12,000 readers",
        "Install programs on every computer in the library",
        "Edit the events page on the website"
       ]
      },
      "Which rights should the account keep? For each right you remove, say what could go wrong if it stayed."
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Right", "Keep?", "Why"],
        ["1. Events email", "Yes", "It is part of the new job"],
        ["2. Late fees", "No", "A mistake or a thief could change what people owe"],
        ["3. Room calendar", "Yes", "Events need rooms every week"],
        ["4. All home addresses", "No", "12,000 people’s data would be open through one account"],
        ["5. Install programs", "No", "This is a strong right. A thief could use it on every computer"],
        ["6. Events page", "Yes", "Only that page, not the whole website"]
       ]
      },
      "Nobody did anything wrong here. Rights grow slowly when people are helpful. Unit 1 called this [[it-access-creep|access creep]]. That is why a good workplace looks through them once or twice a year, and always when someone changes jobs. Tell the person first, and thank them. A right that disappears without a word feels like an accusation."
     ]
    },
    {
     h:"Your turn 2: allow, ask or stop",
     body:[
      {h:"Your turn 2"},
      "You make the rules for the community center’s sign-in system. For each request, choose one answer: **allow**, **ask for one more proof**, or **stop and tell IT**. Give a reason.",
      {
       ol:[
        "The finance officer opens the finance program at 10 a.m. on the usual laptop, with a passkey.",
        "The volunteer leader opens the volunteers’ calendar on Saturday, from a new phone.",
        "A teacher’s account tries to copy the whole youth club list at 3 a.m., from a device nobody has seen before."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       table:[
        ["Request", "Answer", "Reason"],
        ["1. The finance officer", "Allow", "The person, the device, the job and the hour all fit"],
        ["2. The volunteer leader", "Ask for one more proof", "People do buy new phones. One extra step is enough"],
        ["3. The teacher’s account", "Stop and tell IT", "The device, the hour and the amount are strange, and a teacher doesn’t need the whole list"]
       ]
      },
      "For number 3, someone from IT calls the teacher in the morning. A good first sentence is: “Your account did something odd in the night, and I’d like to help.” The teacher may be the victim."
     ]
    },
    {
     h:"When the rules are too tight",
     body:[
      "Imagine a café manager who can’t open the order form in a new system. The person who can change this is on vacation. So a coworker says, “Just use mine.” By Friday, five people share one password.",
      "The rule was strict, and the result is worse than before. Nobody can see who did what, and the shared account opens too much. Too few rights is also a security problem.",
      {
       list:[
        "Make it **quick to ask** for a right, and say who answers when that person is away.",
        "**Listen for** “Just use mine”. It shows where the rule doesn’t fit the work.",
        "Explain the reason. “This protects you too: if something goes wrong, nobody can say that it was your account.”"
       ]
      },
      {key:"Least privilege means enough for the job. “Least” and “enough” both count."}
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**On your phone:** an app asks to use your location “only while using the app”. That is least privilege with an end.",
        "**On a shared document:** “can view”, “can comment” and “can edit” are three sizes of the same key.",
        "**At work:** a program asks you to sign in again before you change bank details. It checks the request, not your honesty.",
        "**In a hotel, a gym or a hospital:** cards that open some doors, at some hours."
       ]
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["Zero trust means that the company doesn’t trust its people", "It means that a network address is no proof. The same checks protect people from being blamed for what a thief does"],
        ["Zero trust is a product you can buy", "It is a way to plan. Products can help with parts of it"],
        ["The director should have every right", "The director needs few. A powerful account is the one that thieves want most"],
        ["More rights are a sign of respect", "They are a load to carry. Fewer rights mean fewer worries"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["it-least-privilege", "it-privileged-account", "it-zero-trust", "it-segmentation"]}]}
   ],
   try:[
    {
     id:"t6u5-l5-x1",
     after:0,
     type:"mcq",
     q:"Which situation follows least privilege?",
     options:[
      {t:"Everyone in a small bakery knows the owner’s password, because they trust each other", why:"It’s good that they trust each other. But one shared password opens everything, and no one can see who used it."},
      {t:"A new cook gets the same rights as the cook who left, to save time", why:"The old cook’s rights may have grown for years. Start from what the new job needs."},
      {t:"A babysitter gets a house key for one evening, but no alarm master code", ok:true, why:"The key is enough for the job, and the babysitter has it for only one evening."},
      {t:"A manager gets all rights, because managers have more responsibility", why:"A manager with more responsibility doesn’t need access to everything. The job decides what is needed."}
     ]
    },
    {
     id:"t6u5-l5-x2",
     after:1,
     type:"number",
     q:"At the company Equifax, a web page needed 3 databases, but attackers who broke in reached 48 more. How many databases could they reach in total?",
     answer:51,
     tol:0,
     unit:"databases",
     why:"3 + 48 = **51**. If the other 48 had asked again “Who are you?”, the theft could have stopped at 3.",
     wrongs:[{v:48, tol:0, why:"The 48 databases were extra. Add the 3 that the page needed."}, {v:45, tol:0, why:"You subtracted 3 from 48. Add them, because the 48 came on top of the 3."}],
     hint2:"“More” means that you add."
    },
    {
     id:"t6u5-l5-x3",
     after:2,
     type:"match",
     q:"Match each habit with the damage it limits.",
     pairs:[
      ["A separate admin account", "A bad link in the daily email doesn’t open the systems", "After a bad link in an email, the thief gets only the normal account."],
      ["An end date for extra rights", "A helper from last year can’t still get in", "The extra right stops by itself, even if everyone forgets about it."],
      ["Groups in the network", "A problem with a guest’s phone doesn’t reach the cash registers", "There is a guard between the groups, so the problem stays in the guests’ group."],
      ["A yearly look at all rights", "Six years of small favors don’t add up to one big key", "Once a year, somebody removes the rights that no longer fit."]
     ]
    },
    {
     id:"t6u5-l5-x4",
     after:3,
     type:"mcq",
     q:"An office worker is in the building, on the office network. What does zero trust say about her request to open the salary files?",
     options:[
      {t:"Check it like any other request: who, with what, for what", ok:true, why:"It proves nothing that she’s in the building. Her job and her device decide."},
      {t:"Allow it, because she has passed the guard at the entrance", why:"This is the castle idea: whoever is inside is trusted. Then a thief on the network would be trusted too."},
      {t:"Refuse it, because zero trust means that nobody can open anything", why:"With zero trust, people can open what their job needs after a check."},
      {t:"Allow it if her manager sits near her and can watch the screen", why:"The manager can’t check the account, the device or the need just by sitting nearby."}
     ]
    },
    {
     id:"t6u5-l5-x5",
     after:8,
     type:"sort",
     q:"Is each account too wide, about right, or too tight?",
     buckets:["Too wide", "About right", "Too tight"],
     items:[
      {t:"An intern can delete the whole customer list", b:0, why:"If the intern is tired for one moment, the whole list could be gone. No intern needs this right."},
      {t:"A receptionist can see today’s appointments and add new ones", b:1, why:"The front desk needs this right and no more."},
      {t:"A night nurse must wake a doctor to see a patient’s allergies", b:2, why:"The nurse needs to see the allergies to work safely, and it’s dangerous to wait."},
      {t:"A gardener’s card opens every office", b:0, why:"A gardener needs to open only the gate and the shed."},
      {t:"An accountant can read last year’s invoices until the end of the audit", b:1, why:"The accountant needs the invoices for the audit, and the right ends after it."},
      {t:"A teacher needs three signatures to print a page", b:2, why:"Three signatures for one page are too many. People will find a way around this rule by Tuesday."}
     ]
    },
    {
     id:"t6u5-l5-x6",
     after:8,
     type:"mcq",
     q:"An IT manager hears that four people share one account for the order form. What should the manager do first?",
     options:[
      {t:"Punish the person who gave the password to the others", why:"After a punishment, people would share the password in secret. The others still couldn’t use the form with their own accounts."},
      {t:"Give all four people admin rights, so that this never happens again", why:"The four people need one small right, and admin rights open far more than that."},
      {t:"Leave it, because the orders are arriving on time", why:"No one can see who ordered what, and the shared password will spread."},
      {t:"Ask what they need, and give each one that right", ok:true, why:"The four people shared an account because the rule didn’t fit. If each of them gets their own account with one small right, both problems are fixed."}
     ]
    },
    {
     id:"t6u5-l5-x7",
     after:10,
     type:"explain",
     q:"You are the IT manager. The director asks, “Why can’t I have an admin account? Don’t you trust me?” Write your answer.",
     size:"3–5 sentences",
     model:"I trust you completely, and this isn’t about trust. Your name is on the website, so thieves write to you more often than to anyone else. If someone stole an admin account, they could change every system we have. With your normal account, you can do everything you need, and a theft would do much less damage. If you ever need something changed, call IT, and we’ll do it the same day.",
     points:["Says clearly that it isn’t about trust", "Explains what a stolen admin account could do", "Says that the director can still do the job", "Offers a quick way to get help"]
    }
   ],
   apply:{
    intro:"Look at the keys that already exist around you. This works for a workplace, a club or your own phone.",
    tasks:[
     {
      t:"Shorten one list of rights",
      how:[
       "Choose one: a shared folder you own, the apps on your phone, or the library employee’s list in this lesson.",
       "List who or what has a right, and which one. Don’t write real names.",
       "Ask about each one: does the job need it now?",
       "Remove one right that isn’t needed, or plan to ask the owner about it.",
       "Write how someone could get the right back quickly if you were wrong."
      ],
      write:"What I looked at… Who has which right… Not needed any more… What I changed or will ask… How to get it back…"
     }
    ],
    proof:"A short list with at least one right that you removed, or asked about."
   },
   read:[{book:"ofis", where:"Section 5.2 “Security Technologies and Solutions”", note:"Tools that check people and devices, described for beginners."}],
   sources:[
    {
     t:"Saltzer, J. H. and Schroeder, M. D. (1975), The Protection of Information in Computer Systems, Proceedings of the IEEE 63(9) (author’s copy at MIT)",
     url:"https://web.mit.edu/saltzer/www/publications/protection/"
    },
    {t:"NIST (August 2020), Zero Trust Architecture, SP 800-207", url:"https://nvlpubs.nist.gov/nistpubs/specialpublications/NIST.SP.800-207.pdf"},
    {
     t:"US Government Accountability Office (August 2018), GAO-18-559 on the Equifax breach (copy on the US Senate website)",
     url:"https://www.warren.senate.gov/imo/media/doc/2018.09.06%20GAO%20Equifax%20report.pdf"
    }
   ]
  },
  {
   id:"t6u5-l6",
   title:"Ransomware: one attack, step by step",
   minutes:60,
   hook:{
    q:"In 2021, ransomware locked the computers of Ireland’s public health service. How long had the attackers been inside before the files were locked?",
    options:["About ten minutes", "One night", "About eight weeks", "Three years"],
    answer:2,
    reveal:"**About eight weeks.** Someone opened a harmful file on March 18, and the files were locked on May 14. That is bad news and useful news. An attack like this is a chain of steps, and each step is a chance to notice it. In this lesson, you’ll follow the chain with the eyes of the people who defended the hospitals."
   },
   goals:[
    "Describe the stages of a ransomware attack as defenders see them",
    "Find the moments when an attack could have been noticed or stopped",
    "Connect each stage with a protection",
    "Explain why people argue about paying, and what authorities advise"
   ],
   learn:[
    {
     h:"A file on a Thursday",
     body:[
      {lead:"On Thursday, March 18, 2021, someone at Ireland’s Health Service Executive (HSE) opened a spreadsheet that had come by email."},
      "The HSE runs public health care in Ireland. It had about 130,000 staff and more than 4,500 servers. Its systems connected 54 hospitals.",
      "The file was harmful. We don’t know the person’s name, and the official report doesn’t blame them. It says that the whole organization wasn’t ready, and it explains why.",
      "We know the story in detail because the HSE asked outside experts to study it and then **published the review**, 157 pages, for everyone to learn from. This lesson follows that report."
     ]
    },
    {
     h:"The timeline",
     body:[
      "Read the dates slowly. Notice how much time passes, and how much of it is silent.",
      {
       fig:"<svg viewBox='0 0 340 474'><path class='d-ink' d='M78 24V424' fill='none' stroke-width='2'/><circle class='d-gold' cx='78' cy='30' r='7' stroke-width='2'/><text class='s' x='66' y='34' text-anchor='end'>Mar 18</text><text x='94' y='30' text-anchor='start'>A file is opened</text><text class='s' x='94' y='47' text-anchor='start'>One computer is infected</text><circle class='d-gold' cx='78' cy='85' r='7' stroke-width='2'/><text class='s' x='66' y='89' text-anchor='end'>Mar 23</text><text x='94' y='85' text-anchor='start'>The intruder can come back</text><text class='s' x='94' y='102' text-anchor='start'>nobody has noticed</text><circle class='d-lup' cx='78' cy='140' r='7' stroke-width='2'/><text class='s' x='66' y='144' text-anchor='end'>May 7</text><text x='94' y='140' text-anchor='start'>First servers reached</text><text class='s' x='94' y='157' text-anchor='start'>seven weeks after the file</text><circle class='d-lup' cx='78' cy='195' r='7' stroke-width='2'/><text class='s' x='66' y='199' text-anchor='end'>May 8–12</text><text x='94' y='195' text-anchor='start'>Seven hospitals entered</text><text class='s' x='94' y='212' text-anchor='start'>two notice strange activity</text><circle class='d-sage' cx='78' cy='250' r='7' stroke-width='2'/><text class='s' x='66' y='254' text-anchor='end'>May 13</text><text x='94' y='250' text-anchor='start'>Warnings arrive</text><text class='s' x='94' y='267' text-anchor='start'>two organizations block the attack</text><circle class='d-rose' cx='78' cy='305' r='7' stroke-width='2'/><text class='s' x='66' y='309' text-anchor='end'>May 14</text><text x='94' y='305' text-anchor='start'>Files are locked, about 1 a.m.</text><text class='s' x='94' y='322' text-anchor='start'>the health service turns IT off</text><circle class='d-sage' cx='78' cy='360' r='7' stroke-width='2'/><text class='s' x='66' y='364' text-anchor='end'>May 21</text><text x='94' y='360' text-anchor='start'>A key to unlock files is checked</text><text class='s' x='94' y='377' text-anchor='start'>slow, careful repair begins</text><circle class='d-sage' cx='78' cy='415' r='7' stroke-width='2'/><text class='s' x='66' y='419' text-anchor='end'>Sep 21</text><text x='94' y='415' text-anchor='start'>All servers unlocked</text><text class='s' x='94' y='432' text-anchor='start'>99% of applications are back</text><text class='s' x='170' y='464' text-anchor='middle'>57 days from the file to the locked systems</text></svg>",
       alt:"A timeline of 2021. March 18: a file is opened, one computer is infected. March 23: the intruder can come back, and nobody has noticed. May 7: first servers reached, seven weeks after the file. May 8 to 12: seven hospitals entered; two notice strange activity. May 13: warnings arrive; two organizations block the attack. May 14: files are locked at about 1 a.m., and the health service turns IT off. May 21: a key to unlock files is checked, and slow repair begins. September 21: all servers are unlocked and 99 percent of applications are back.",
       cap:"Dates from the independent review, published in December 2021."
      },
      "The time between the break-in and the discovery has a name: **[[it-dwell-time|dwell time]]**. The shorter it is, the smaller the damage. In this case, the intruders used it to look around and to reach more machines, including seven hospitals. They also copied data."
     ]
    },
    {
     h:"What defenders saw",
     body:[
      "In the last week, there were several signs. Each one was seen by somebody.",
      {
       table:[
        ["Date", "The sign", "What followed"],
        ["May 10", "One hospital finds strange activity on an important server", "Nobody sees yet that it is part of one big attack"],
        ["May 12", "Another hospital warns the HSE’s IT office", "No full investigation starts"],
        ["May 13", "The antivirus company emails the HSE about threats it couldn’t remove", "Again, no full investigation starts"],
        ["May 13", "A hospital and the Department of Health see an attack on their own networks", "Both **block it** before any files are locked"]
       ]
      },
      "Look at the last line. The same attackers were stopped in two places, one day before the disaster. It was possible, and people did it.",
      "In other places, the signs were like pieces of a puzzle on different tables. Nobody had the job of putting them together. The review says that the HSE had no central security team that watched day and night, and no single senior person who was responsible for cybersecurity."
     ]
    },
    {
     h:"Why it could spread",
     body:[
      "The review names conditions that had grown over many years. You already know the words for them.",
      {
       table:[
        ["Finding", "Which job?"],
        ["No single owner for cybersecurity, and about 15 security staff for a huge service", "Govern (Lesson 3)"],
        ["Over 30,000 computers with a Windows version that no longer got normal support", "Identify, Protect"],
        ["The antivirus on the first computer hadn’t been updated for over a year", "Protect, Detect"],
        ["The network was mostly “flat”: few walls inside", "Segmentation (Lesson 5)"],
        ["The emergency plans didn’t cover losing all IT for weeks", "Respond, Recover (Lessons 8 and 9)"]
       ]
      },
      "None of these needed a clever attacker. The report says that the techniques were well known. It also says that the result could have been much worse, for example if the attackers had destroyed data on a large scale."
     ]
    },
    {
     h:"Four months of repair",
     body:[
      "At about 1 a.m. on Friday, May 14, the files were locked. Early that morning, the HSE made a hard decision: it switched off **all** its IT systems and cut the health network’s connections. This stopped the spread. It also meant that hospitals had to work without computers.",
      {
       list:[
        "That morning, 31 of 54 hospitals canceled some services.",
        "Staff wrote on paper. Lab requests were written by hand and carried from place to place.",
        "People used mobile phones, fax machines and meetings, because email was gone.",
        "By June 14, one month later, 47% of the servers were working again."
       ]
      },
      "The government and the HSE said they would not pay. On May 20, the attackers put a key online that could unlock the files. Experts tested it carefully before anyone used it, and it helped. Even with the key, the last servers were unlocked on September 21. **A key is not a recovery.** Every machine still had to be checked and cleaned."
     ]
    },
    {
     h:"Your turn 1: one phone call",
     body:[
      {h:"Your turn 1"},
      "Imagine that you work in the HSE’s IT office on May 12. A hospital calls: “There is strange activity on one of our important servers. We think someone is in our network.”",
      "Write three questions or actions for the next hour. Use only what you have learned in this unit. Don’t look back at the table while you write."
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       ex:"1. Thank them, and ask: “What did you see, on which machine, and since when?” Write it down with the time.\n2. Ask the other hospitals and our own team today: “Have you seen anything like this?” One sign can be a mistake. Two signs are a pattern.\n3. Tell a person who has the right to act. Ask them to decide: do we disconnect the server, and do we call outside experts now?",
       label:"Model answer"
      },
      "Good answers collect facts, look for a pattern and reach someone who can decide. If you wrote “restart the server”, think again. A restart can remove traces, and the intruder may still have a way back."
     ]
    },
    {
     h:"Your turn 2: break the chain",
     body:[
      {h:"Your turn 2"},
      "Most attacks of this kind have the same stages. For each stage, write one protection that could stop it, slow it down or make it smaller.",
      {ol:["Someone gets one way in.", "They stay, look around and find stronger accounts.", "They move to other machines.", "They copy data.", "They lock the files and ask for money."]}
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       table:[
        ["Stage", "A protection", "From"],
        ["1. A way in", "Updates, phishing-resistant sign-in, a report button", "Lesson 4"],
        ["2. Staying and looking", "Someone who reads the warnings. Separate admin accounts", "Lessons 3, 5"],
        ["3. Moving", "Walls inside the network, narrow rights", "Lesson 5"],
        ["4. Copying", "Keep less data. A warning when a lot of data leaves", "Lessons 1, 5"],
        ["5. Locking", "Copies that the network can’t reach, and a practiced plan", "Unit 3 (backups), Lesson 8 (plan)"]
       ]
      },
      "You don’t need to win at every stage. The attacker needs all the steps before the last one. You only need to stop them once, and it helps to have several."
     ]
    },
    {
     h:"Should a victim pay?",
     body:[
      "People outside find this easy. People inside, with patients waiting, don’t. Here is what each side says.",
      {
       table:[
        ["Why some pay", "Why authorities advise against it"],
        ["They have no working copies", "There is no guarantee that the key works, or that copied data is deleted"],
        ["Every day without working systems costs a lot", "Repair takes weeks even with a key"],
        ["They fear that private data will be published", "Payment supports the next attack, on someone else"]
       ]
      },
      "In some cases, paying can also break the law. Europol and its partners offer free keys for some older kinds of ransomware through a project called No More Ransom. So a victim should talk to the police and experts before any decision. The best time to discuss it is on a calm day, with a plan (Lesson 8)."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**In the news:** the first report is about the locked files. Ask when the attack began, and look for a later report.",
        "**As a patient or customer:** if a clinic returns to paper for a day, it may be protecting you by disconnecting.",
        "**At work:** an odd message about antivirus can be an important warning. Report it, even if you can close the window.",
        "**In published reviews:** hospitals, libraries and companies sometimes publish what they learned. It takes courage, and it helps others."
       ]
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       table:[
        ["Misconception", "Closer to the truth"],
        ["The attack happens when the note appears", "The note is the last step. The attack began earlier"],
        ["The person who opened the file caused it all", "One file started it. Old systems, a flat network and unread signs made it big"],
        ["With the key, everything is back tomorrow", "In Ireland, it took four months with a key"],
        ["Backups solve everything", "They bring files back ({{it-backup-plan}}). They can’t undo the copying of data"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["ransomware", "it-dwell-time", "it-containment"]}]}
   ],
   try:[
    {
     id:"t6u5-l6-x1",
     after:1,
     type:"number",
     q:"In an attack on Ireland’s health service, a harmful file was opened on March 18, 2021. Files were locked on May 14. How many days are between these dates?",
     answer:57,
     tol:0,
     unit:"days",
     why:"March 18 to March 31 is 13 days, April has 30, and then there are 14 days in May. 13 + 30 + 14 = **57 days**, about eight weeks of dwell time.",
     wrongs:[
      {v:56, tol:0, why:"You’re very close. March has 31 days, so there are 13 days left after the 18th."},
      {v:26, tol:0, why:"You may have forgotten April or part of March. Count each month on its own."},
      {v:44, tol:0, why:"You counted April and May. Add the 13 days that were left in March."}
     ],
     hint2:"Count the days left in March, then all of April, then the days in May."
    },
    {
     id:"t6u5-l6-x2",
     after:1,
     type:"order",
     q:"Put these events of the 2021 cyberattack on Ireland’s health service (the HSE) in order.",
     items:[
      {t:"A harmful spreadsheet is opened on one computer", why:"This happened on March 18."},
      {t:"The first HSE servers are reached", why:"The attackers reached them on May 7, about seven weeks later."},
      {t:"A hospital warns the HSE’s IT office", why:"The warning came on May 12."},
      {t:"Files are locked, and all IT systems are switched off", why:"This happened on May 14, in the early morning."},
      {t:"A key to unlock the files is tested", why:"The attackers put it online on May 20, and it was checked by the next day."},
      {t:"The last servers are unlocked", why:"This happened on September 21."}
     ]
    },
    {
     id:"t6u5-l6-x3",
     after:2,
     type:"mcq",
     q:"What do the events of May 13 show?",
     options:[
      {t:"The attack couldn’t have been stopped by anyone at that time", why:"Two organizations blocked the attack on that very day."},
      {t:"Antivirus companies are responsible for all attacks they notice", why:"The company did send a warning. The customer has to act on it."},
      {t:"Hospitals with more computers are always better protected", why:"The report doesn’t compare large and small hospitals in this way."},
      {t:"The same attack could be stopped where someone noticed and acted", ok:true, why:"One hospital and the Department of Health blocked it on their networks."}
     ]
    },
    {
     id:"t6u5-l6-x4",
     after:4,
     type:"mcq",
     q:"In 2021, Ireland’s health service (the HSE) was attacked. Why did it switch off all its systems, although many still worked?",
     options:[
      {t:"To save electricity until the experts arrived in the morning", why:"They did it for safety and not to save electricity. The decision cost hospitals a great deal."},
      {t:"To stop the attack from reaching more machines", ok:true, why:"This is called containment. You accept some damage now to prevent greater damage."},
      {t:"To punish the hospitals that hadn’t installed updates", why:"Nobody was being punished. The health service was protecting its systems and patients’ data."},
      {t:"To show the attackers that it was ready to pay the money", why:"The government and the HSE said that they would not pay."}
     ]
    },
    {
     id:"t6u5-l6-x5",
     after:8,
     type:"match",
     q:"Match each protection with the stage of an attack where it works best.",
     pairs:[
      ["A sign-in that refuses false websites", "Getting in", "With a sign-in like this, attackers can’t get in with only a stolen password."],
      ["Walls between groups of machines", "Moving to other machines", "Because of the walls, one infected computer can’t reach all the others."],
      ["A warning when a lot of data leaves at night", "Copying data", "The warning gives someone the chance to stop the copying."],
      ["A copy that the network can’t change", "Locking the files", "If the files are locked, the company can go back to this copy."]
     ]
    },
    {
     id:"t6u5-l6-x6",
     after:9,
     type:"spot",
     q:"A company’s director makes a statement about ransomware. Tap the parts that are wrong.",
     ask:"is wrong",
     parts:[
      {t:"“We have copies of our files.", flag:false, why:"It’s good that the company has copies of its files."},
      " ",
      {t:"So no one can ever publish our customers’ data.", flag:true, why:"Copies bring files back. They don’t stop someone from publishing stolen data."},
      " ",
      {t:"We’d talk to the police before any decision.", flag:false, why:"The authorities ask companies to do this."},
      " ",
      {t:"If we paid, we would get everything back the same day.", flag:true, why:"A key may not work, and repair takes much longer. Ireland’s health service had a key and still needed four months."},
      " ",
      {t:"And we’d see an attack at once, because the files would be locked.”", flag:true, why:"Attackers lock the files at the end. They may have been inside for weeks before that."}
     ]
    },
    {
     id:"t6u5-l6-x7",
     after:3,
     type:"explain",
     q:"Imagine that a newspaper writes, “One careless click destroyed a health service.” Explain why this isn’t a fair description of what happened in Ireland.",
     size:"4–5 sentences",
     model:"One file did start the attack, but it took eight weeks and many open doors to become a disaster. The first computer’s antivirus hadn’t been updated for over a year, and the network had few walls inside. Several people saw signs in the last week, but nobody had the job of putting them together. The official review looks at the organization, not at one person. If we blame the click, we fix nothing, because someone will always click one day.",
     points:["Accepts that a file started it", "Names at least two conditions that made it big", "Mentions the signs or the long time inside", "Says why blaming one person doesn’t help"]
    }
   ],
   apply:{
    intro:"Read a real attack the way a defender does. You can use Ireland’s case again, or choose another from the news.",
    tasks:[
     {
      t:"A timeline with chances",
      how:[
       "Choose a case with a published report, or use the timeline in this lesson.",
       "Write five dates or steps in order.",
       "Next to each one, write what someone could have seen.",
       "Mark the earliest step where a simple protection would have helped.",
       "Write one question that you’d like to ask the organization. Make it a question a friend could answer."
      ],
      write:"Step 1… What could be seen… (five steps). The earliest chance… The protection… My question…"
     }
    ],
    proof:"A timeline of five steps, with one marked chance and one fair question."
   },
   read:[{book:"ofis", where:"Section 6.1 “Key Concepts in Data Privacy and Data Security”"}, {book:"ics", where:"Section 14.2 “Cybersecurity Deep Dive”"}],
   sources:[
    {
     t:"PwC for the HSE Board (December 2021), Conti cyber attack on the HSE: Independent Post Incident Review",
     url:"https://www.hse.ie/eng/services/publications/conti-cyber-attack-on-the-hse-full-report.pdf"
    },
    {t:"CISA, FBI, NSA and MS-ISAC, #StopRansomware Guide", url:"https://www.cisa.gov/stopransomware/ransomware-guide"},
    {t:"Europol, No More Ransom (project information)", url:"https://www.europol.europa.eu/sites/default/files/documents/nmr_-_public_version.pdf"}
   ]
  },
  {
   id:"t6u5-l7",
   title:"Suppliers, and software you didn’t write",
   minutes:60,
   hook:{
    q:"In December 2021, companies all over the world searched their systems for a small free program called Log4j. What made the search so hard?",
    options:["The program was hidden inside other programs", "Only one person in the world could read it", "It was used in secret by governments", "It worked only at night"],
    answer:0,
    reveal:"**It was a part inside other parts.** Thousands of programs contained it, and most of their users had never heard of it. When a serious weakness was found, the first question was simple, and few could answer it: “Do we have this?” In this lesson, you’ll learn how to ask that question before the bad day."
   },
   goals:[
    "Explain how one small piece of software can affect thousands of organizations",
    "Read a simple list of software parts and find a weak one",
    "Ask a supplier useful security questions",
    "Say why updates still matter, although an update has carried an attack"
   ],
   learn:[
    {
     h:"A weakness in a small part",
     body:[
      {lead:"On November 24, 2021, an engineer at the Chinese company Alibaba Cloud wrote to the volunteers who look after Log4j."},
      "Log4j is a free tool for programs written in Java. It has a modest job: it writes a log, a kind of diary of what a program does. The engineer had found a serious weakness in it. An attacker could use the diary to take control of the computer.",
      "The volunteers worked on a fix. On December 9, people began to talk about the weakness in public. On December 10, the fix was published, and the whole world knew. The weakness got a score of 10 out of 10 for danger.",
      "A US government board studied the event and published its report in July 2022. One government department told the board that it had spent **33,000 hours** on this one weakness, on its own networks alone. Installing a fix takes minutes. Where did all those hours go?"
     ]
    },
    {
     h:"Software is made of parts",
     body:[
      "Nobody writes a whole program from zero. Developers use ready-made parts, as a cook uses bought flour, butter and jam. The parts have parts of their own. Making with Code shows how developers handle them ({{packages-venv}}).",
      {
       fig:"<svg viewBox='0 0 340 372'><defs><marker id='t6u5l7-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><rect class='d-panel' x='10' y='8' width='320' height='284' rx='8' stroke-width='2'/><text x='170' y='30' text-anchor='middle'>The booking program you pay for</text><rect class='d-lup' x='28' y='44' width='284' height='232' rx='8' stroke-width='2'/><text x='170' y='66' text-anchor='middle'>A reporting tool its makers bought</text><rect class='d-gold' x='46' y='80' width='248' height='180' rx='8' stroke-width='2'/><text x='170' y='102' text-anchor='middle'>A free toolkit inside that tool</text><rect class='d-rose' x='64' y='118' width='212' height='124' rx='8' stroke-width='2'/><text x='170' y='167.5' text-anchor='middle'>A small free library</text><text x='170' y='184.5' text-anchor='middle'>that writes the log</text><text class='s' x='170' y='201.5' text-anchor='middle'>(this is where the flaw is)</text><path class='d-ink' d='M170 330V246' fill='none' stroke-width='2' marker-end='url(#t6u5l7-a)'/><text class='s' x='170' y='348' text-anchor='middle'>You signed a contract with the outer box.</text><text class='s' x='170' y='364' text-anchor='middle'>The flaw is three boxes down.</text></svg>",
       alt:"Four boxes, one inside the other. The outer box is the booking program you pay for. Inside it is a reporting tool its makers bought. Inside that is a free toolkit. Inside that is a small free library that writes the log, and this is where the flaw is. You signed a contract with the outer box. The flaw is three boxes down.",
       cap:"The hours were spent on opening boxes."
      },
      "Everything between the first author and you is the **[[it-software-supply-chain|software supply chain]]**. It is mostly a good thing. A small team can make a useful product, because thousands of people share their work.",
      "It also means that you trust people whom you’ve never met. The board said that organizations struggled to find where they used Log4j. It called the weakness “endemic”: old copies will stay in some systems for years, perhaps ten or more.",
      "The board didn’t blame the volunteers. It said that the people behind much free software have few resources, and that those who use it should help."
     ]
    },
    {
     h:"A list of ingredients",
     body:[
      "A jar of jam has a label. If you’re allergic to nuts, you don’t need to call the factory. Software can have a label too: a **[[it-sbom|software bill of materials]]**, or SBOM. It lists the parts and their version numbers.",
      {ex:"Product: booking program, version 4.6\nParts:\n  page builder 7.2\n  date picker 2.1\n  mail sender 3.0\n    contains: log writer 2.7", label:"Example: a short parts list", mono:true},
      "When news of a weakness arrives, you search the lists. That takes an hour, where it used to take weeks. SBOMs already existed in 2021, but the board found nobody who had used them to find Log4j. Many lists were incomplete. Since then, several governments have published advice on making better ones.",
      "Most people will never read an SBOM. What you can do is ask a supplier: **“If a part of your product has a weakness, how will you know, and how will we?”**"
     ]
    },
    {
     h:"Your turn 1: find the weak part",
     body:[
      {h:"Your turn 1"},
      "Imagine that the news says: **The log writer, versions 2.3 to 2.6, has a serious weakness. Version 2.7 fixes it.** A sports center has these four products. Which ones have a problem? What do you do about each?",
      {
       table:[
        ["Product", "Parts on its list"],
        ["Door system", "chart maker 4.1, log writer 2.7"],
        ["Class bookings", "form builder 1.9, page printer 3.0 (contains log writer 2.4)"],
        ["Café cash register", "log writer 2.2, cash counter 5.0"],
        ["Music player", "The maker has no list"]
       ]
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Product", "Problem?", "What to do"],
        ["Door system", "No: it has the fixed version", "Write down that you checked"],
        ["Class bookings", "**Yes:** the part is hidden inside the page printer", "Ask the supplier today when the fix will come, and what to do until then"],
        ["Café cash register", "Not this one: 2.2 is older than the weak versions", "Ask why such an old part is there. It may have other weaknesses"],
        ["Music player", "Nobody knows", "Ask the maker. Until there is an answer, keep it off the staff network"]
       ]
      },
      "Did you see the booking program at first look? The weak part was one level down. And the music player teaches the most: “we don’t know” is a result too, and it needs an action."
     ]
    },
    {
     h:"When the supplier is the way in",
     body:[
      "In Lesson 2, you read about NotPetya, which stopped Maersk. It spread mainly through a tax program that many companies in Ukraine used. The attackers got into the maker’s systems and put the harmful code into an update. The customers did the right thing: they installed updates from their real supplier.",
      "Does this mean that you should stop updating? No. Attacks through an update are rare. Attacks on programs **without** updates happen all the time. Keep updating, and limit the damage in other ways: narrow rights, walls in the network and copies in a safe place.",
      "Suppliers can bring risk without any software, too. A cleaning company has keys. A payroll company has everyone’s salary. A repair person has a sign-in from last year. The rule from Lesson 5 is useful for companies as well as people: enough for the job, with an end date."
     ]
    },
    {
     h:"Questions for a supplier",
     body:[
      "You don’t need technical knowledge to ask good questions. You need to listen for real answers.",
      {
       table:[
        ["Ask", "A good answer sounds like", "A weak answer sounds like"],
        ["How will you tell us about a security problem, and how fast?", "“By phone and email, within 24 hours. Here is the number”", "“That has never happened”"],
        ["Who at your company can see our data?", "“Three people in support, and each time is recorded”", "“Only trusted staff”"],
        ["How long do you fix old versions?", "“For three years. Then we help you move”", "“Our product is very stable”"],
        ["If we leave, how do we get our data?", "“You can download it all yourself”", "“Why would you leave?”"]
       ]
      },
      "Imagine that you ask the maker of a booking program these questions. For the second one, you hear, “I’m not sure. I’ll find out by Friday.” That’s a good sign. A supplier who says “I don’t know yet” and then calls on Friday is worth keeping."
     ]
    },
    {
     h:"Your turn 2: three suppliers",
     body:[
      {h:"Your turn 2"},
      "Imagine a small museum that has time to talk to only **one** of these suppliers this week. Which one, and why? Which question from the table do you ask first?",
      {
       ol:[
        "The printing company. It gets the museum’s posters by email, and has no sign-in.",
        "The ticket company. It keeps visitors’ names and payments, and tickets stop if it stops.",
        "The heating company. It signs in from outside to change the temperature, with a password that was set in 2019."
       ]
      }
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"I’d call the ticket company first, because it has private data and the museum can’t work without it. First question: “How will you tell us about a security problem, and how fast?” The heating company comes next. I wouldn’t wait for a meeting there: we can change the old password today, and ask if they need the sign-in all year.",
       label:"Model answer"
      },
      "The heating company is a good answer too. A sign-in from outside with an old password is an easy way in. Two things decide: **what the supplier can reach**, and **what stops if the supplier stops**. The printing company has neither."
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**In your phone’s settings:** look for “Legal” or “Open-source licenses”. The long list shows parts made by other people.",
        "**In an email:** “One of our suppliers had a security incident” is a supply chain message. Read what data was included.",
        "**At work:** a new tool needs approval. Someone wants to know who makes it and what it can reach.",
        "**In the news:** one supplier stops, and shops in ten countries close for a day."
       ]
      }
     ]
    },
    {
     h:"Common mistakes",
     body:[
      {
       table:[
        ["Mistake", "Better"],
        ["“We bought it, so security is the seller’s problem”", "The seller fixes the product. You decide what it may reach"],
        ["Stopping updates out of fear", "Update, and limit what each program can do"],
        ["Asking every supplier 80 questions", "Start with those who have your data or can stop your work"],
        ["Thinking that free software is unsafe because it is free", "Paid products contain it too. Ask if someone looks after it"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["it-software-supply-chain", "it-sbom", "vulnerability", "dependency"]}]}
   ],
   try:[
    {
     id:"t6u5-l7-x1",
     after:1,
     type:"mcq",
     q:"One department needed 33,000 hours for one weakness. What took most of the work, according to this lesson?",
     options:[
      {t:"Writing a new logging program to replace the old one", why:"The volunteers had already published a fix."},
      {t:"Finding every place where the small part was hidden", ok:true, why:"The part was often several levels down, inside products that didn’t mention it."},
      {t:"Waiting for the volunteers to answer the phone every day", why:"The fix was public, so nobody had to call. The department did the work inside its own networks."},
      {t:"Teaching all the staff to read the programming language Java", why:"Most staff never needed to see the code."}
     ]
    },
    {
     id:"t6u5-l7-x2",
     after:0,
     type:"order",
     q:"In 2021, a serious weakness was found in Log4j, a free tool inside many programs. Put these events in order.",
     items:[
      {t:"An engineer reports the weakness to the volunteers in private", why:"The engineer reported it on November 24, 2021."},
      {t:"The volunteers prepare a fix", why:"The volunteers worked on the fix in late November and early December."},
      {t:"People begin to talk about the weakness in public", why:"This happened on December 9."},
      {t:"Organizations everywhere search their systems", why:"The search began when the news spread on December 10."},
      {t:"A US government board publishes a report on the event", why:"The report came out in July 2022."}
     ]
    },
    {
     id:"t6u5-l7-x3",
     after:4,
     type:"mcq",
     q:"A sports center’s parts lists: door system (chart maker 4.1), café cash register (log writer 2.2), class bookings (page printer 3.0). News: page printer 2.5 to 3.0 is weak. What needs action?",
     options:[
      {t:"The door system, because it contains chart maker 4.1", why:"The door system contains the chart maker, and that’s a different part."},
      {t:"The café’s cash register, because its parts are the oldest on the list", why:"The cash register has no page printer. You should ask about its old parts, but this news isn’t about them."},
      {t:"The class bookings", ok:true, why:"The class bookings contain page printer 3.0, and the weak versions go up to 3.0."},
      {t:"None of them, because the page printer isn’t the main product", why:"Attackers can also use a weak part that sits inside another product."}
     ]
    },
    {
     id:"t6u5-l7-x4",
     after:5,
     type:"mcq",
     q:"A shop owner reads that an attack once arrived in a software update, and wants to turn off all updates. What is the best advice?",
     options:[
      {t:"Good idea, because an update has carried an attack before", why:"An update did carry an attack once, but this is rare. Programs without fixes are attacked all the time."},
      {t:"Turn them off, but only for the programs that you use every day", why:"Attackers are most likely to try the programs that you use every day."},
      {t:"Install updates only after a year, when everyone else has tested them", why:"Attackers often use a known weakness within days. A year is far too long."},
      {t:"Leave them on, and keep a copy of your data that they can’t reach", ok:true, why:"Updates close known weaknesses, and the copy helps if something goes wrong."}
     ]
    },
    {
     id:"t6u5-l7-x5",
     after:6,
     type:"sort",
     q:"You ask suppliers about their security. Is each answer useful or empty?",
     buckets:["Useful", "Empty"],
     items:[
      {t:"“We’ll call you within a day, and this is the person you’ll talk to.”", b:0, why:"This answer gives a time and says who will help."},
      {t:"“Security is our highest priority.”", b:1, why:"This sounds good, but there’s nothing in it that you could check."},
      {t:"“We had a problem last spring. Here is what we changed.”", b:0, why:"The supplier admits a problem and says what changed. That’s a very good sign."},
      {t:"“We use the best technology in the world.”", b:1, why:"This answer doesn’t contain any fact."},
      {t:"“I don’t know. I’ll send you the answer by Wednesday.”", b:0, why:"The supplier is honest and gives a date. Check that the answer arrives."},
      {t:"“Nobody has ever asked us that.”", b:1, why:"This may be true, but it doesn’t answer your question."}
     ]
    },
    {
     id:"t6u5-l7-x6",
     after:8,
     type:"number",
     q:"A clinic has 5 suppliers. It gives 1 point if the supplier holds private data, and 1 point if the clinic’s work stops without it. The scores are: laboratory 2, phone company 1, flower shop 0, records program 2, tax advisor 1. How many suppliers should it talk to first (score 2)?",
     answer:2,
     tol:0,
     unit:"suppliers",
     why:"The **laboratory** and the **records program** have both points: private data, and work that stops. The other three can wait a little.",
     wrongs:[{v:4, tol:0, why:"You counted everyone with at least one point. Start with those who have both."}, {v:6, tol:0, why:"You added all the points. Count the suppliers with a score of 2."}],
     hint2:"Count the names that have the number 2."
    },
    {
     id:"t6u5-l7-x7",
     after:2,
     type:"explain",
     q:"Explain a software bill of materials to a cousin who works in a bakery.",
     size:"3–5 sentences",
     model:"You know the label on a cake box that lists flour, eggs and nuts. A software bill of materials is the same thing for a program: it lists the ready-made parts inside, with their version numbers. If one kind of flour is called back, you look at the labels and know which cakes to take off the shelf. If one small software part has a weakness, a company can look at its lists and know which programs to fix. Without the list, it has to open every box.",
     points:["Compares it with a list of ingredients", "Says that it lists parts and versions", "Explains why it is useful when a problem is found", "Uses words that a baker would use"]
    }
   ],
   apply:{
    intro:"Make a short supplier list for a workplace, a club or your own home. You can also use the museum from this lesson.",
    tasks:[
     {
      t:"Who can reach what?",
      how:[
       "List four suppliers or services. Use types, not names: “the payroll company”.",
       "For each one, write what it holds or can reach.",
       "Write what stops if it stops.",
       "Mark the one with the most reach. Choose two questions from the lesson for it.",
       "Look for one old sign-in or key that a supplier no longer needs."
      ],
      write:"Supplier types… What each can reach… What stops without it… My two questions… An old key to remove…"
     }
    ],
    proof:"A list of four suppliers, two questions for one of them, and one old key to check."
   },
   read:[{book:"ofis", where:"Section 5.3 “Information Security and Risk Management Strategies”"}],
   sources:[
    {t:"US Cyber Safety Review Board (July 11, 2022), Review of the December 2021 Log4j Event", url:"https://www.cisa.gov/sites/default/files/publications/CSRB-Report-on-Log4-July-11-2022_508.pdf"},
    {t:"CISA, Software Bill of Materials (SBOM)", url:"https://www.cisa.gov/sbom"},
    {
     t:"US Department of Justice (October 19, 2020), Six Russian GRU officers charged in connection with worldwide deployment of destructive malware",
     url:"https://www.justice.gov/archives/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and"
    },
    {t:"SecurityWeek (January 26, 2018), Maersk reinstalled 50,000 computers after NotPetya attack", url:"https://www.securityweek.com/maersk-reinstalled-50000-computers-after-notpetya-attack"},
    {
     t:"Australian Signals Directorate (2026), 2026 minimum elements for a software bill of materials (joint advice from several countries)",
     url:"https://www.cyber.gov.au/publication/2026-minimum-elements-for-a-software-bill-of-materials-sbom"
    }
   ]
  },
  {
   id:"t6u5-l8",
   title:"Write a one-page incident plan",
   minutes:65,
   hook:{
    q:"On the morning of March 19, 2019, the Norwegian metal company Hydro was under attack. How did it warn the employees who arrived at the main entrance?",
    options:["With a message on every computer screen", "With a siren", "With a letter from the government", "With a handwritten sign"],
    answer:3,
    reveal:"**A handwritten sign.** Nobody could use a printer, because the network was off. The company had to warn people at the door, and paper worked. A plan for a bad day must work without the things that the bad day takes away. In this lesson, you’ll write one, on one page."
   },
   goals:[
    "Name the seven parts of a short incident plan",
    "Turn vague lines into lines that someone can follow under stress",
    "Write a first message that is true, useful and calm",
    "Write a one-page plan for a small organization"
   ],
   learn:[
    {
     h:"The sign on the door",
     body:[
      {lead:"In the early hours of March 19, 2019, managers of Hydro got bad news. The company makes aluminum, and the attack affected 32,000 employees in 40 countries."},
      "Ransomware was locking its files, so the company shut down its network links and servers. There was no printer for the sign on the door, and no email. The police got a text message. Employees got news through WhatsApp groups and a phone app.",
      "In a factory in Lichtervelde, Belgium, work went on almost normally, because a sales manager printed all orders each Monday and kept them in a ring binder. In other places, people searched wastepaper baskets for printed customer data. Retired workers came back to help run machines by hand.",
      "Hydro never planned to pay. It rebuilt its systems from backups, which took weeks and months, and lost around 800 million Norwegian kroner. It talked openly about what had happened. The attack began with an email attachment from someone the employee knew, and one of Hydro’s managers said that there was no point in blaming anyone."
     ]
    },
    {
     h:"What helped, and what we can copy",
     body:[
      {
       table:[
        ["The problem that morning", "What helped", "A line for your own plan"],
        ["No printer, no email", "A pen, text messages, a phone app", "A second way to reach everyone"],
        ["Order lists only on computers", "One ring binder", "Print what you need for a week of work"],
        ["Machines need computers", "People who remember the old way", "Write down how to do it by hand"],
        ["Rumors and worry", "Early, open information", "Decide who speaks, and when"],
        ["Locked servers", "Backups outside the normal network", "Know where the safe copy is"]
       ]
      },
      "The binder cost almost nothing, and its owner wasn’t in the IT department. Anyone can prepare like this."
     ]
    },
    {
     h:"Seven questions, one page",
     body:[
      "In the first hour, nobody reads 100 pages. A small organization can put the important part on one sheet: an **[[it-incident-plan|incident plan]]**.",
      {
       fig:"<svg viewBox='0 0 340 404'><rect class='d-gold' x='20' y='8' width='300' height='44' rx='8' stroke-width='2'/><text x='170' y='26' text-anchor='middle'>1 When do we use this?</text><text class='s' x='170' y='43' text-anchor='middle'>signs, and who may start the plan</text><rect class='d-rose' x='20' y='60' width='300' height='44' rx='8' stroke-width='2'/><text x='170' y='78' text-anchor='middle'>2 First 15 minutes</text><text class='s' x='170' y='95' text-anchor='middle'>disconnect, don’t switch off, write it down</text><rect class='d-lup' x='20' y='112' width='300' height='44' rx='8' stroke-width='2'/><text x='170' y='130' text-anchor='middle'>3 Who decides?</text><text class='s' x='170' y='147' text-anchor='middle'>one person for each decision, and a backup</text><rect class='d-lup' x='20' y='164' width='300' height='44' rx='8' stroke-width='2'/><text x='170' y='182' text-anchor='middle'>4 How do we talk?</text><text class='s' x='170' y='199' text-anchor='middle'>phone numbers on paper</text><rect class='d-sage' x='20' y='216' width='300' height='44' rx='8' stroke-width='2'/><text x='170' y='234' text-anchor='middle'>5 How do we keep working?</text><text class='s' x='170' y='251' text-anchor='middle'>the paper way, for each important service</text><rect class='d-sage' x='20' y='268' width='300' height='44' rx='8' stroke-width='2'/><text x='170' y='286' text-anchor='middle'>6 What do we tell people?</text><text class='s' x='170' y='303' text-anchor='middle'>who speaks, when, first sentences</text><rect class='d-panel' x='20' y='320' width='300' height='44' rx='8' stroke-width='2'/><text x='170' y='338' text-anchor='middle'>7 How do we get back?</text><text class='s' x='170' y='355' text-anchor='middle'>what returns first; then learn from it</text><text class='s' x='170' y='392' text-anchor='middle'>All of it fits on one printed page</text></svg>",
       alt:"Seven parts of a one-page plan. One, when do we use this: signs, and who may start the plan. Two, first 15 minutes: disconnect, don’t switch off, write it down. Three, who decides: one person for each decision, and a backup. Four, how do we talk: phone numbers on paper. Five, how do we keep working: the paper way for each important service. Six, what do we tell people: who speaks, when, first sentences. Seven, how do we get back: what returns first, then learn from it.",
       cap:"The order follows the morning: first act, then organize, then recover."
      },
      "**Why “disconnect” and not “switch off”?** Pull out the network cable or turn off Wi-Fi, and the problem can’t travel. The computer keeps its memory, and experts may find traces there. US guidance (CISA) says to switch a machine off only if you can’t disconnect it. Limiting the damage like this is called **[[it-containment|containment]]**.",
      "**Why paper?** If the plan is on the locked server, it is locked too."
     ]
    },
    {
     h:"Lines that work under stress",
     body:[
      "Read each line as if it were 6 a.m., your hands were cold and the person who wrote the plan were on a plane.",
      {
       table:[
        ["Vague", "A line you can follow"],
        ["Inform management", "Call the director. No answer in 5 minutes? Call the finance officer"],
        ["Isolate affected systems", "Go to the basement. Unplug the two red cables"],
        ["Contact the experts", "Call the security company: number at the bottom. Our customer code is on the same line"],
        ["Communicate clearly", "Only the director speaks to the public. First message within 2 hours"],
        ["Restore the data", "Don’t restore anything before the security company says yes"]
       ]
      },
      "Good lines say what to do, who or where, and when. They also give permission. If you must ask before you pull a cable, you may lose the most useful ten minutes of the day."
     ]
    },
    {
     h:"Practice case: a community center’s plan",
     body:[
      "This community center has three buildings. The servers and staff computers are in the main building. The café and the classrooms have their own buildings, and email, bookings and finance are in the cloud. The plan uses roles. In a real one, write a name and a phone number next to each role. Then ask someone outside IT to read it. If they ask, “What does ‘the server’ mean?”, change the line.",
      {
       ex:"**INCIDENT PLAN: COMMUNITY CENTER** · printed copies: front desk, IT office, and at home with the director, the finance officer, the IT manager and the IT support person\n\n**1 Use this when** files have strange names, a screen asks for money, or an account does things its owner didn’t do. Anyone may start this plan.\n\n**2 First 15 minutes** Unplug both red cables in the basement (servers, staff computers). The café, the doors and the classrooms keep working. The IT manager or the IT support person may do this without asking. Don’t switch anything off. Take photos of screens. Write down times.\n\n**3 Who decides** IT steps: the IT manager (backup: the IT support person). Closing, money, public: the director (backup: the finance officer). If a note asks for money, don’t answer it. Call the police and the security company first.\n\n**4 How we talk** By phone. Not by email or shared documents until IT says they are safe. Numbers are on the back.\n\n**5 Keep working** Front desk: “paper day” folder. Café: cash and the card reader. Health room: today’s list on paper.\n\n**6 Tell people** Only the director speaks for the center. First message within 2 hours, next one at a fixed time. The director asks the lawyer the same day whom we must inform, and by when.\n\n**7 Get back** Order: safe accounts, bookings, finance, old files. Restore only onto clean machines, from a cloud copy made before the break-in. Meet after one week: what will we change?\n\n**Owner of this plan:** the IT manager. **Tested:** every September.",
       label:"Example: a one-page incident plan"
      },
      "Why a lawyer in part 6? Many countries have rules about personal data. In the European Union, for example, an organization that learns of a breach normally has 72 hours to tell the data protection authority, unless a risk to people is unlikely. Find the rule for your place now, not at 6 a.m."
     ]
    },
    {
     h:"Your turn 1: repair a plan",
     body:[
      {h:"Your turn 1"},
      "Imagine a dance school with this plan. Find five weak points and repair each one. You may invent sensible details.",
      {
       ex:"“In case of a cyber incident: Turn off all computers. Inform the responsible people by email. Decide whether customers should be told. Restore the backup as fast as possible. The full plan is on the shared drive, in the folder IT/Plans.”",
       label:"Example: the dance school’s plan"
      }
     ]
    },
    {
     h:"Check Your turn 1",
     body:[
      {
       table:[
        ["Weak point", "Repaired line"],
        ["“Turn off all computers”", "Unplug the network cable, or turn off Wi-Fi at the box by the door. Leave computers on"],
        ["“the responsible people”", "Call the owner. No answer? Call the office worker"],
        ["“by email”", "By phone. The numbers are on this page"],
        ["“Decide whether…”", "The owner writes to parents within 2 hours, and again at 6 p.m."],
        ["“as fast as possible”", "Wait for the support company’s yes. Then start with the class lists"],
        ["“on the shared drive”", "Printed copies: the office, and at home with the owner and the office worker"]
       ]
      },
      "The table shows six weak points, and a seventh is easy to miss: the plan doesn’t say who may start it."
     ]
    },
    {
     h:"The first message",
     body:[
      "People who don’t hear anything start to guess. An early message can be short. Four parts are enough: **what happened, what it means for you, what we’re doing, when you’ll hear more.** Say what you don’t know, too.",
      {
       ex:"“This morning, someone attacked the computers in our main building. We have disconnected them. Classes and the café are open today, and we’ll sign people in on paper. We don’t know yet whether any personal information was copied. We are working with a security company and the police. I’ll write again at 6 p.m. today, even if there is nothing new. [name], director”",
       label:"Example: the community center’s first message"
      },
      "The message doesn’t say “Your data is safe”, because nobody knows that yet. If it turned out to be wrong, people wouldn’t believe the next message."
     ]
    },
    {
     h:"Your turn 2: write a first message",
     body:[
      {h:"Your turn 2"},
      "Now you are the owner of the dance school. It is 9 a.m. The office computer shows a note that asks for money. You have disconnected it. Dance classes can continue. The class lists with parents’ phone numbers were on that computer. You don’t know if anyone copied them. The support company is coming at noon.",
      "Write your message to parents in 60 to 90 words."
     ]
    },
    {
     h:"Check Your turn 2",
     body:[
      {
       ex:"“Dear parents, this morning we found that our office computer had been attacked. We disconnected it at once. All classes take place today as usual. The computer held our class lists with your phone numbers, and we don’t know yet whether anyone copied them. Please be careful with unexpected messages or calls about payments to our school, and call us if you get one. Experts are coming at noon. I’ll write again at 7 p.m. [name], owner of the school”",
       label:"Model message (about 80 words)"
      },
      "Check yours: the four parts are there, nothing is promised that isn’t known, and the reader learns one useful thing to do."
     ]
    },
    {
     h:"Write your own plan",
     body:[
      "Now write a plan for a place you know or for the setting in the brief. One page. Use roles, not real names, if the place is real.",
      {
       lab:"write",
       tool:"draft",
       task:"t6u5-l8-plan",
       words:[180, 380],
       textLabel:"Your brief",
       t:"A one-page incident plan",
       prompt:"Write a one-page incident plan for a small organization. Use the seven parts. Someone who is new, alone and worried must be able to follow it.",
       text:"**Write a one-page incident plan.**\n\nUse a place you know (roles, no real names), or this one:\n\n**Practice case: a small music school.** 6 teachers, 1 office worker, 1 owner, 180 students. One office computer with the student list and the bills. Lesson times are in an online calendar. Copies of the office computer go to an online service every night. A computer company two streets away helps when asked. The Wi-Fi box is on the wall behind the piano in Room 1.\n\n**The seven parts**\n\n1. When do we use this? Who may start it?\n\n2. First 15 minutes\n\n3. Who decides what? Who is the backup?\n\n4. How do we talk to each other?\n\n5. How do we keep working?\n\n6. What do we tell people, who speaks, and when?\n\n7. How do we get back, and when do we talk about what to change?\n\nEnd with: where the printed copies are, who owns the plan, and when it is tested.",
       rubric:[
        "It says which signs start the plan, and who may start it",
        "The first steps disconnect the problem and don’t switch computers off",
        "Every decision has one person and a backup",
        "It works without email, a printer or the shared drive",
        "Each important service has a paper way",
        "One person speaks, with a time for the first message",
        "Nothing is restored before someone checks that it is safe",
        "A new, worried reader could follow every line"
       ]
      }
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**On the wall:** the fire plan at work has the same shape: signs, first steps, a meeting place, a person to call.",
        "**On a company’s status page:** look for the four parts of a first message.",
        "**At a school or a clinic:** ask kindly, “What do you do when the computers are down?” A good answer comes quickly.",
        "**At home:** your bank’s number and a backup contact on paper are a tiny incident plan."
       ]
      }
     ]
    },
    {
     h:"Common mistakes",
     body:[
      {
       table:[
        ["Mistake", "Better"],
        ["A long plan that nobody has read", "One page that three people have practiced"],
        ["One hero who knows everything", "A backup person for every name"],
        ["Waiting for all the facts before you speak", "Say what you know, what you don’t, and when you’ll write again"],
        ["Writing the plan once", "Read it again when people, phones or systems change"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["it-incident-plan", "it-containment", "incident-report"]}]}
   ],
   try:[
    {
     id:"t6u5-l8-x1",
     after:1,
     type:"mcq",
     q:"Why did the ring binder in Belgium help so much?",
     options:[
      {t:"The orders for the week could be read without a computer", ok:true, why:"The factory knew what to make and for whom, although the network was off."},
      {t:"It contained the password that unlocked the files", why:"The ring binder had no password in it. It held printed orders."},
      {t:"It was part of an expensive security program from headquarters", why:"The binder didn’t come from headquarters. A sales manager had the habit of printing the orders."},
      {t:"It proved to the police who had started the attack in Norway", why:"The binder held orders and no evidence about the attack."}
     ]
    },
    {
     id:"t6u5-l8-x2",
     after:2,
     type:"match",
     q:"Match each line of a shop’s plan for a cyberattack with its part.",
     pairs:[
      ["“A strange note on a screen, or files with odd names”", "When do we use this?", "These are the signs that tell you to use the plan."],
      ["“Unplug the blue cable behind the desk”", "First 15 minutes", "If you unplug the cable, you limit the damage right away."],
      ["“Closing the shop: the owner. If away: the shop manager”", "Who decides?", "This line names one person who decides, and a backup."],
      ["“Write orders in the yellow notebook”", "How do we keep working?", "With a notebook, people can keep working on paper."],
      ["“First message by 11, next one at 5”", "What do we tell people?", "This line says when people will get information."]
     ]
    },
    {
     id:"t6u5-l8-x3",
     after:3,
     type:"sort",
     q:"Can a worried person follow this line at 6 a.m., or is it too vague?",
     buckets:["Can follow it", "Too vague"],
     items:[
      {t:"“Call the owner. No answer in five minutes? Call the office manager.”", b:0, why:"This line gives you a person, a time and a backup."},
      {t:"“Take appropriate action.”", b:1, why:"The line doesn’t say which action. The worried person has to invent the plan."},
      {t:"“Take a photo of the screen, with the time.”", b:0, why:"This line asks for one clear action."},
      {t:"“Inform all relevant persons.”", b:1, why:"Nobody knows who the “relevant persons” are."},
      {t:"“Put the sign from the red folder on the front door.”", b:0, why:"The line says what to take, where to find it and what to do with it."},
      {t:"“Handle customer data carefully.”", b:1, why:"This is a good wish, but it doesn’t tell anyone what to do."}
     ]
    },
    {
     id:"t6u5-l8-x4",
     after:2,
     type:"mcq",
     q:"A computer in a travel agency shows a note that asks for money. What should happen to this computer first?",
     options:[
      {t:"Switch it off at the wall, so that it can’t do anything else", why:"If you switch the computer off, you may destroy traces in its memory. Do it only if you can’t disconnect it."},
      {t:"Restart it, to see if the note is still there afterward", why:"A restart can remove traces and may let the attack go on."},
      {t:"Unplug its network cable or turn off its Wi-Fi, and leave it on", ok:true, why:"The problem can’t reach other computers now, and experts can still look at this one."},
      {t:"Leave everything as it is until the owner is back from lunch", why:"With each minute on the network, the attacker can reach more machines."}
     ]
    },
    {
     id:"t6u5-l8-x5",
     after:7,
     type:"spot",
     q:"A travel agency writes its first message after an attack. Tap the parts that should change.",
     ask:"should change",
     parts:[
      {t:"“Last night, our booking system was attacked.", flag:false, why:"This sentence is short, clear and true."},
      " ",
      {t:"All your data is completely safe.", flag:true, why:"Nobody can know this after a few hours. The agency should say that it doesn’t know yet."},
      " ",
      {t:"You can still visit us today, and we’ll check names on paper.", flag:false, why:"This sentence tells people what the problem means for them."},
      " ",
      {t:"An employee was careless and opened a bad file.", flag:true, why:"This sentence blames a person in public, and it doesn’t help the reader."},
      " ",
      {t:"We’ll write again at 5 p.m.", flag:false, why:"If people know when the next message comes, there are fewer rumors."},
      " ",
      {t:"Please don’t contact us before that.”", flag:true, why:"People may have important information or urgent questions. Give them one number."}
     ]
    },
    {
     id:"t6u5-l8-x6",
     after:4,
     type:"number",
     q:"A clinic in the European Union learns on Friday at 4 p.m. that patients’ data was copied. It has 72 hours to tell the authority. On which day of the month does the time end, if Friday is the 10th?",
     answer:13,
     tol:0,
     unit:"(day of the month)",
     why:"72 hours are 3 days: Saturday the 11th, Sunday the 12th, Monday the **13th**, at 4 p.m. The weekend counts, so the plan needs a phone number that works on Saturday.",
     wrongs:[
      {v:15, tol:0, why:"You may have skipped the weekend. The hours continue on Saturday and Sunday."},
      {v:12, tol:0, why:"The 12th is only 48 hours later. 72 hours are 3 days."},
      {v:14, tol:0, why:"The 14th is 96 hours later. Divide 72 by 24."}
     ],
     hint2:"72 ÷ 24 = 3 days. Do weekends stop the clock?"
    },
    {
     id:"t6u5-l8-x7",
     after:10,
     type:"explain",
     q:"A coworker says, “We don’t need a plan. If something happens, we’ll call our IT expert. That’s enough.” What do you answer?",
     size:"3–5 sentences",
     model:"Our expert is great, and I’d call them too. But what if they’re on a plane, or if their number is in the phone system that has just stopped? They’d also have to do everything alone while people ask them questions. One page with the first steps, two more names and the numbers on paper would help them most of all. Let’s write it together, and then test it on a day when the expert pretends to be away.",
     points:["Respects the expert’s knowledge", "Gives a situation where the expert can’t be reached", "Says what the page would contain", "Suggests writing or testing it together"]
    }
   ],
   apply:{
    intro:"A plan is good when a reader can follow it. Test yours, or the community center’s, with one person.",
    tasks:[
     {
      t:"The stranger test",
      how:[
       "Take your plan from the Writing Lab, or the community center’s plan.",
       "Ask someone who doesn’t know it to read it once. If you’re alone, read it aloud tomorrow morning.",
       "Ask: “It’s 6 a.m. and the screen asks for money. What do you do first? Whom do you call? What if they don’t answer?”",
       "Mark each place where they stop or guess.",
       "Repair those lines."
      ],
      write:"Where my reader stopped… What they guessed… The lines I changed, before and after…"
     }
    ],
    proof:"A one-page plan with at least two lines that you improved after a test."
   },
   read:[{book:"ofis", where:"Section 5.3 “Information Security and Risk Management Strategies”"}, {book:"ics", where:"Section 14.3 “Governing the Use of Cyber Resources”"}],
   sources:[
    {
     t:"Norwegian Ocean Industry Authority (2023), Ransomware taught key lessons (interview with Hydro’s Halvor Molland and Torstein Gimnes Are)",
     url:"https://www.havtil.no/en/explore-technical-subjects2/technical-competence/features/2023/ransomware-taught-key-lessons/"
    },
    {t:"Hydro, Cyber-attack on Hydro (the company’s information page)", url:"https://hydro.com/en/media/on-the-agenda/cyber-attack"},
    {t:"CISA, FBI, NSA and MS-ISAC, #StopRansomware Guide: Response Checklist", url:"https://www.cisa.gov/stopransomware/ransomware-guide"},
    {t:"NIST (April 2025), Incident Response Recommendations and Considerations for Cybersecurity Risk Management, SP 800-61 Rev. 3", url:"https://csrc.nist.gov/pubs/sp/800/61/r3/final"},
    {t:"General Data Protection Regulation, Article 33: notification of a personal data breach to the supervisory authority", url:"https://www.legislation.gov.uk/eur/2016/679/article/33/adopted"}
   ]
  },
  {
   id:"t6u5-l9",
   title:"A practice emergency",
   minutes:70,
   hook:{
    q:"Just before 5 a.m. on May 7, 2021, an employee of a US fuel pipeline found a ransom note on a screen. The pipeline was 5,500 miles (about 8,900 km) long. Who gave the order to stop it?",
    options:["The president of the company, after a long meeting", "A supervisor in the control room, within about an hour", "The FBI, the next day", "A computer, automatically"],
    answer:1,
    reveal:"**A supervisor, in about an hour.** At Colonial Pipeline, every worker had the right to stop work if safety was in danger. They had that right before the bad morning came. Today it’s your turn. You’ll get five cards, five decisions and their consequences. This is only practice, nobody is in danger, and mistakes here are cheap."
   },
   goals:[
    "Make five decisions in a practice emergency, and see what follows from each",
    "Explain why speed, permission and calm matter in the first hour",
    "Keep a simple log of what happened and when",
    "Lead a short talk afterward that improves the plan and blames nobody"
   ],
   learn:[
    {
     h:"An hour in May",
     body:[
      {lead:"On Friday, May 7, 2021, the day began badly in a control room of Colonial Pipeline."},
      "The company’s pipelines bring fuel to the east of the United States. Its president, Joseph Blount, later told a Senate committee what had happened. An employee saw the ransom note shortly before 5 a.m. and told the control center. Nobody knew if the attack could reach the systems that control the pipes, so the supervisor gave the order to stop. By 6:10, all the pipelines were shut.",
      "Blount said that everyone in the company, from the president to the workers in the field, has this **stop-work authority**. The stop had a price: worried drivers bought extra, and fuel ran short on the East Coast. The company began to start the lines again on the evening of May 12. Blount also decided to pay the ransom, and he had to explain that choice in public.",
      "Think about the first decision only. A person at a desk, early in the morning, was **allowed** to act. Give that permission on a quiet day, and then practice."
     ]
    },
    {
     h:"The game",
     body:[
      "This is a **[[it-tabletop-exercise|tabletop exercise]]**: a team talks through a practice emergency, and no real computer is touched. Teams often use a pile of cards. Here you have five.",
      "**Practice case:** a community center with three buildings. The servers and staff computers are in the main building. Two red cables in the basement connect them to the network. The café and the classrooms have their own buildings. **You are the IT support person.** The others are the IT manager, the director, the finance officer and the volunteer leader. Go back to the center’s plan in Lesson 8 and read it once. You may use it.",
      {
       list:[
        "Read a card. **Choose A, B, C or D before you go on.** Write it down with one reason.",
        "Then read what follows. We chose the consequences to fit what this unit teaches. A real attack could go differently.",
        "Each choice can add **repair days**. Start your count at **3**: this attack costs 3 days even if you do everything well.",
        "Keep a log: card, time, what you decided."
       ]
      },
      {
       fig:"<svg viewBox='0 0 340 366'><rect class='d-panel' x='8' y='8' width='324' height='206' rx='8' stroke-width='2'/><text x='170' y='30' text-anchor='middle'>Main building, Saturday, 8:40 a.m.</text><rect class='d-gold' x='120' y='42' width='100' height='36' rx='8' stroke-width='2'/><text x='170' y='64.5' text-anchor='middle'>router</text><rect class='d-rose' x='20' y='128' width='140' height='74' rx='8' stroke-width='2'/><text x='90' y='152.5' text-anchor='middle'>Servers</text><text class='s' x='90' y='169.5' text-anchor='middle'>old file server:</text><text class='s' x='90' y='186.5' text-anchor='middle'>locked</text><rect class='d-rose' x='180' y='128' width='140' height='74' rx='8' stroke-width='2'/><text x='250' y='152.5' text-anchor='middle'>Staff computers</text><text class='s' x='250' y='169.5' text-anchor='middle'>3 of 17 locked,</text><text class='s' x='250' y='186.5' text-anchor='middle'>14 look normal</text><path class='d-ink' d='M140 80L94 126' fill='none' stroke-width='2'/><path class='d-ink' d='M200 80L246 126' fill='none' stroke-width='2'/><text class='s' x='98' y='100' text-anchor='end'>red cable</text><text class='s' x='242' y='100' text-anchor='start'>red cable</text><rect class='d-sage' x='8' y='246' width='102' height='60' rx='8' stroke-width='2'/><text x='59' y='263.5' text-anchor='middle'>Café</text><text class='s' x='59' y='280.5' text-anchor='middle'>orders, cash</text><text class='s' x='59' y='297.5' text-anchor='middle'>registers</text><rect class='d-sage' x='119' y='246' width='102' height='60' rx='8' stroke-width='2'/><text x='170' y='272' text-anchor='middle'>Classrooms</text><text class='s' x='170' y='289' text-anchor='middle'>own building</text><rect class='d-sage' x='230' y='246' width='102' height='60' rx='8' stroke-width='2'/><text x='281' y='263.5' text-anchor='middle'>Cloud</text><text class='s' x='281' y='280.5' text-anchor='middle'>email, bookings,</text><text class='s' x='281' y='297.5' text-anchor='middle'>finance</text><path class='d-ink' d='M60 216V244' fill='none' stroke-width='2' stroke-dasharray='5 4'/><path class='d-ink' d='M170 216V244' fill='none' stroke-width='2' stroke-dasharray='5 4'/><path class='d-ink' d='M280 216V244' fill='none' stroke-width='2' stroke-dasharray='5 4'/><text class='s' x='170' y='332' text-anchor='middle'>Red: trouble seen. Green: still working,</text><text class='s' x='170' y='350' text-anchor='middle'>as far as you can tell at 8:40.</text></svg>",
       alt:"The situation in the main building on Saturday at 8:40 a.m. A router is connected by two red cables: one goes to the servers, where the old file server is locked; the other goes to the staff computers, where 3 of 17 are locked and 14 look normal. Outside the main building, the café with its orders and cash registers, the classrooms, and the cloud with email, bookings and finance still work, as far as you can tell.",
       cap:"Your view at the start of the game."
      }
     ]
    },
    {
     h:"Card 1 · Saturday, 8:40 a.m.",
     body:[
      {
       ex:"It is the center’s Open Day. Doors open at 11. The volunteer leader calls: “Three computers at the front desk show the same strange note. And my files on the old server have funny names.” You are the only IT person in the building. The IT manager is away today.",
       label:"Card 1"
      },
      {
       list:[
        "**A.** Restart the three computers and the server. Maybe it’s only a fault.",
        "**B.** Go to the basement and unplug the two red cables.",
        "**C.** Email everyone at once: “Don’t open any files!”",
        "**D.** First save the most important files on a USB drive."
       ]
      },
      "Choose now. Which one, and why?"
     ]
    },
    {
     h:"What follows from card 1",
     body:[
      {
       table:[
        ["Choice", "What follows", "Repair days"],
        ["A. Restart", "The note comes back. Traces in the memory are gone. Meanwhile, 4 more computers are locked", "+2"],
        ["B. Red cables", "It stops at 3 computers and the server. The front desk has no internet and takes out the “paper day” folder. Someone complains", "+0"],
        ["C. Email", "It’s Saturday, and few people read it. At 9:10, 11 computers are locked", "+3"],
        ["D. USB drive", "The drive is locked too, with the files on it. 4 more computers follow", "+2"]
       ]
      },
      "B isn’t free: the front desk loses its internet on a big day. You choose a small, certain loss to prevent a large one. Were you unsure that it was an attack? That is normal. If you’re wrong, you plug two cables in again.",
      "In the game, we continue as if the cables are out."
     ]
    },
    {
     h:"Card 2 · 8:55 a.m.",
     body:[
      {
       ex:"The cables are out. You call the IT manager. The phone is off: on this card, the IT manager is on a train through the mountains. People at the front desk are asking what is happening.",
       label:"Card 2"
      },
      {
       list:[
        "**A.** Keep calling the IT manager, who knows the server best, until there is an answer.",
        "**B.** Write in the staff group chat: “We’ve been hacked!! What should we do??”",
        "**C.** Call the director, then the security company. Both numbers are on the paper plan.",
        "**D.** Tell nobody until you understand the problem."
       ]
      }
     ]
    },
    {
     h:"What follows from card 2",
     body:[
      {
       table:[
        ["Choice", "What follows", "Repair days"],
        ["A. Only the IT manager", "The answer comes at 10:30. More than an hour is lost, and nobody else can decide about the Open Day", "+1"],
        ["B. Group chat", "At 9:05, a parent asks on the phone if the children’s data is on the internet. The intruder may be reading the chat too, with a stolen account", "+1"],
        ["C. The director and the experts", "The director arrives at 9:20. The security company gives you a first list: touch nothing, take photos, write down times", "+0"],
        ["D. Nobody", "The finance officer needs the printer and plugs one red cable in again. Nobody had explained the cables", "+2"]
       ]
      },
      "In D, the finance officer did nothing foolish. People without information solve their own problems. **Telling the people around you is a protection too.** A sign on the basement door would do."
     ]
    },
    {
     h:"Card 3 · 9:30 a.m.",
     body:[
      {
       ex:"You read the note. It asks for money within 48 hours and says: “Don’t call the police, or we’ll publish everything.” The director looks at the clock. “In 90 minutes, 300 people will be here. Can’t we pay, and it’s over?”",
       label:"Card 3"
      },
      {
       list:[
        "**A.** Pay now. The sum is smaller than the cost of a canceled Open Day.",
        "**B.** Write back and ask the attackers for more time.",
        "**C.** Delete the note, so that visitors don’t see it.",
        "**D.** Take a photo of the note, answer nothing, and call the police and the security company."
       ]
      }
     ]
    },
    {
     h:"What follows from card 3",
     body:[
      {
       table:[
        ["Choice", "What follows", "Repair days"],
        ["A. Pay", "A key arrives the next day and opens about half the files. Every machine must still be cleaned. The money is gone", "+2"],
        ["B. Write back", "The next note is less polite, and you’ve lost an hour. The plan says: don’t answer, call the police and the experts", "+1"],
        ["C. Delete", "The police ask for the text of the note. It would have helped to name the group", "+1"],
        ["D. Photo and calls", "The police give you a case number and one person to talk to. The experts look for a free key. There is none this time", "+0"]
       ]
      },
      "The director’s question was fair, and you can answer it kindly: “Even if we paid, the machines would need days. And the Open Day doesn’t need them.” Paper name tags and a printed list will do.",
      "The threat in the note is there to keep the victim away from help. Police and experts have seen many like it."
     ]
    },
    {
     h:"Card 4 · 10:00 a.m.",
     body:[
      {
       ex:"Visitors are coming. Someone has already written online: “Heard the community center got hacked?” Staff ask what they should say. You don’t know yet if any data was copied. On the locked server are old photos, scanned forms and a finance archive.",
       label:"Card 4"
      },
      {
       list:[
        "**A.** “Everything is fine. We have a small technical problem.”",
        "**B.** Say nothing until all the facts are clear.",
        "**C.** The director sends a short message: what happened, what it means today, what isn’t known, and when the next message comes.",
        "**D.** Each person says what they think is best."
       ]
      }
     ]
    },
    {
     h:"What follows from card 4",
     body:[
      {
       table:[
        ["Choice", "What follows", "Repair days"],
        ["A. “Everything is fine”", "On Monday, the truth comes out. The director spends a day apologizing, and people doubt the next message", "+1"],
        ["B. Silence", "By noon, there are three rumors. The worst one is about the health room, which wasn’t touched", "+1"],
        ["C. Short and true", "Some people are worried and ask good questions. Two offer to help. The Open Day begins at 11", "+0"],
        ["D. Everyone", "Five people give five different stories. Two of them are wrong", "+1"]
       ]
      },
      "Forms with people’s names were on that server, so the director also asks the lawyer whom the center must inform, and by when. In many countries, the time limit has already started."
     ]
    },
    {
     h:"Card 5 · 4:00 p.m.",
     body:[
      {
       ex:"The Open Day went well. Now the experts report: the backup box in the basement is locked too. The copy in the cloud is fine, because nobody can change or delete it for 30 days. The volunteer leader asks: “I need the volunteers’ list for tomorrow. Can you put everything back tonight?”",
       label:"Card 5"
      },
      {
       list:[
        "**A.** Yes: put last night’s copy back on the old server right now.",
        "**B.** First find the way in and prepare a clean machine. Then restore from a copy made before the break-in. The volunteer leader gets the list by phone from a coworker.",
        "**C.** Copy the whole archive to the volunteer leader’s own laptop, so that the work can go on.",
        "**D.** Throw the old server away tonight and start again with nothing."
       ]
      }
     ]
    },
    {
     h:"What follows from card 5",
     body:[
      {
       table:[
        ["Choice", "What follows", "Repair days"],
        ["A. Tonight", "On Monday at 7 a.m., everything is locked again. The way in was still open", "+3"],
        ["B. Clean first", "The way in was an account of a volunteer who left in summer. It is closed. The files are back on Tuesday, on a clean machine", "+0"],
        ["C. The private laptop", "The work goes on. Now scanned forms with private data are on a laptop that goes home by bus. It takes a day to put this right", "+1"],
        ["D. Throw it away", "The experts can’t see how the attack happened, so nobody knows what to close", "+2"]
       ]
      },
      "Restore **after** you have closed the way in, and from a copy that is older than the break-in."
     ]
    },
    {
     h:"Count your days",
     body:[
      "Add your numbers to the 3 days at the start. The lowest result is **3**, and the highest is **14**.",
      {
       table:[
        ["Your total", "What it can tell you"],
        ["3–5", "You used the plan. Next time, let someone else play your part"],
        ["6–9", "A useful first practice. Look at the card that cost you the most"],
        ["10–14", "You found the weak points on a day when nothing was burning. Practice is for this"]
       ]
      },
      "The numbers belong to this game, not to real life. But notice that each good choice had been **prepared**. Somebody had labeled the cables, printed the numbers and made a copy that couldn’t be deleted."
     ]
    },
    {
     h:"Your turn: the talk afterward",
     body:[
      {h:"Your turn"},
      "After a practice, and after a real emergency, the team meets for half an hour. Imagine that the director opens the talk like this: “So, who left that volunteer’s account open?” After a sentence like that, few people will say what they know.",
      "Write a better opening sentence for the director. Then write **three questions** that would help the team improve, and one change with a person and a date."
     ]
    },
    {
     h:"Check Your turn",
     body:[
      {
       ex:"**Opening:** “Thank you, everyone. We’re here to repair the plan, and nobody is in trouble.”\n\n**Questions:** What went well, and should stay? Where did we have to guess? How could an account stay open after someone left, and what would have caught it?\n\n**One change:** The volunteer leader sends the list of volunteers who have left to IT on the first Monday of each month. First time: October 4. IT support checks after three months if it works.",
       label:"Model answer"
      },
      "The third question is about the same fact as the director’s first one, but it asks **how**, so people can answer it. One person kept the list of volunteers, another kept the accounts, and nothing connected the two. Now one change does, with a person and a date.",
      {key:"You practice so that on the real day, the plan feels familiar and the people trust each other."}
     ]
    },
    {
     h:"Where you’ll see this",
     body:[
      {
       list:[
        "**At school or work:** a fire drill is the same idea. People who have walked the way once don’t need to think.",
        "**In aviation and medicine:** crews practice rare events and talk about them afterward.",
        "**Online:** the cyber agencies of the United Kingdom and Australia offer a free practice kit called Exercise in a Box."
       ]
      }
     ]
    },
    {
     h:"Common mistakes",
     body:[
      {
       table:[
        ["Mistake", "Better"],
        ["Waiting until you’re certain", "Take the step that you can undo, such as a cable, and find out more"],
        ["One person does everything alone", "One acts, one calls, one writes the log"],
        ["Practicing only easy cases, where everything works", "Let the key person be “on a train”"]
       ]
      }
     ]
    },
    {h:"Key terms", body:[{terms:["it-tabletop-exercise", "it-containment", "it-incident-plan"]}]}
   ],
   try:[
    {
     id:"t6u5-l9-x1",
     after:0,
     type:"mcq",
     q:"What made it possible for the supervisor at Colonial Pipeline to act so fast?",
     options:[
      {t:"The supervisor knew exactly how far the attack had reached", why:"Nobody knew how far the attack had reached. The supervisor gave the order because it wasn’t clear."},
      {t:"Everyone in the company already had the right to stop work", ok:true, why:"The supervisor already had permission, so nobody had to look for the president at 5 a.m."},
      {t:"The attackers had told the company to shut down the pipelines by 6:10 that morning", why:"The company chose to stop, to keep the attack away from the pipes’ control systems."},
      {t:"Stopping the pipelines cost nothing, so there was little to think about", why:"The stop had a high price, and fuel ran short on the East Coast."}
     ]
    },
    {
     id:"t6u5-l9-x2",
     after:3,
     type:"mcq",
     q:"After an attack, your office’s network cables are unplugged. The front desk asks, “Can you plug in only our computer? We need the visitors’ list.” It looks normal. What do you answer?",
     options:[
      {t:"“Yes, because it looks normal and it’s only one computer.”", why:"A computer can look normal and still carry the problem. The attack can start again from just one."},
      {t:"“Yes, but only for ten minutes, and please be careful with it.”", why:"The front desk can’t stop a harmful program by being careful, and ten minutes is a long time."},
      {t:"“Not yet. Use the paper folder, or a phone with its own connection.”", ok:true, why:"The phone isn’t on the staff network. The front desk can open the visitors’ list, and the cables stay out."},
      {t:"“No. And please don’t ask again, I’m really busy here.”", why:"The decision is right, but the person still has no way to work and may try to solve it alone."}
     ]
    },
    {
     id:"t6u5-l9-x3",
     after:12,
     type:"number",
     q:"A player chooses A on card 1, C on card 2, A on card 3, C on card 4 and A on card 5. What is the total, with the 3 days at the start?",
     answer:10,
     tol:0,
     unit:"repair days",
     why:"3 + 2 + 0 + 2 + 0 + 3 = **10**. The restart, the payment and the fast restore cost the extra days. All three felt quick.",
     wrongs:[
      {v:7, tol:0, why:"You left out the 3 days at the start. Add them."},
      {v:8, tol:0, why:"Check cards 1 and 3 again. Each of the choices there cost 2 days."},
      {v:14, tol:0, why:"14 is the highest possible result. The choices on cards 2 and 4 cost nothing here."}
     ],
     hint2:"Start with 3. Then look up the choice in each table and add."
    },
    {
     id:"t6u5-l9-x4",
     after:7,
     type:"order",
     q:"You’re the IT support person again. Put your first hour in a good order.",
     items:[
      {t:"Hear what the volunteer leader sees, and look at one screen", why:"You look for half a minute, and you can tell that this isn’t one slow computer."},
      {t:"Unplug the two red cables", why:"If you unplug the cables, you limit the damage, and you may do it without asking."},
      {t:"Put a sign on the basement door: “Don’t reconnect!”", why:"Without a sign, someone who wants to help will plug a cable in again."},
      {t:"Call the director and the security company from the paper list", why:"Now others can decide and help, while you stay with the machines."},
      {t:"Take photos of the notes, and complete your log", why:"The experts and the police will ask for them."}
     ]
    },
    {
     id:"t6u5-l9-x5",
     after:9,
     type:"sort",
     q:"It’s 10 a.m. on the Open Day of your community center, and it was attacked online this morning. Its director is writing a message to everyone. Sort these sentences.",
     buckets:["We know it: say it", "We don’t know: say that we don’t", "Rumor or blame: leave it out"],
     items:[
      {t:"The old file server in the main building is locked", b:0, why:"You have seen the locked server yourself."},
      {t:"The Open Day starts at 11, with paper lists", b:0, why:"This is already decided, and people need the information."},
      {t:"Whether the attackers copied the scanned forms", b:1, why:"This matters to people, so say openly that you’re still finding out."},
      {t:"When the old files will be back", b:1, why:"You could only guess a date. Say when you’ll write again."},
      {t:"A volunteer probably clicked on something", b:2, why:"“Probably” means that you don’t know it, and the sentence blames a person."},
      {t:"Someone online says that the health room was attacked", b:2, why:"This is a rumor. If people ask, say what you know: the health room is working normally."}
     ]
    },
    {
     id:"t6u5-l9-x6",
     after:7,
     type:"spot",
     q:"You keep a log during a cyberattack. It must help someone who wasn’t there. Tap the lines that don’t help.",
     ask:"doesn’t help the reader",
     parts:[
      {t:"8:41 Volunteer leader reports: 3 front desk PCs show a note.", flag:false, why:"This line gives a time, a person and a fact."},
      " ",
      {t:"8:46 Both red cables unplugged (IT support).", flag:false, why:"This line shows what was done, when and by whom."},
      " ",
      {t:"Later Called some people.", flag:true, why:"The line doesn’t say when, or who was called. Write “8:55 IT manager, no answer. 8:57 Director, answered.”"},
      " ",
      {t:"9:20 Director arrives.", flag:false, why:"This line is short, and it gives the time and what happened."},
      " ",
      {t:"9:25 It was surely that new printer again.", flag:true, why:"The line is only a guess. Write what you see, and look for causes later."},
      " ",
      {t:"9:34 Photo of the note taken, police called.", flag:false, why:"The experts and the police will look for a line like this."}
     ]
    },
    {
     id:"t6u5-l9-x7",
     after:14,
     type:"mcq",
     q:"In the talk afterward, which question is most likely to improve next time?",
     options:[
      {t:"“Who should have noticed this earlier?”", why:"People will defend themselves, and nobody will fix the problem in the system."},
      {t:"“Why wasn’t everybody more careful?”", why:"You can’t write “more careful” into a plan. Nobody would know what to do."},
      {t:"“Does everyone agree that we were simply unlucky this time?”", why:"If you call it bad luck, you don’t look for the things that you can improve."},
      {t:"“Where did we have to guess?”", ok:true, why:"When people had to guess, a line was missing in the plan. And nobody has to feel ashamed of the answer."}
     ]
    },
    {
     id:"t6u5-l9-x8",
     after:14,
     type:"explain",
     q:"A director asks, “Why should five busy people play this game for an hour every September?” Give a good answer.",
     size:"4–5 sentences",
     model:"Because the first hour of a real attack is too late to find out who may unplug a cable. In the game, we learned that the IT manager can be on a train, and that the finance officer needs to know why the printer is off. We found an account that nobody had closed, and it cost us one hour instead of a week of repair. People also learn to ask each other for help. One hour with five people is much cheaper than one extra repair day for the whole center.",
     points:[
      "Says what practice gives that a written plan can’t",
      "Uses at least one example from the game",
      "Compares the cost of practice with the cost of a bad day",
      "Speaks to a director who is careful with money"
     ]
    }
   ],
   apply:{
    intro:"Run a tiny exercise yourself, with your family, your team or alone. Use the community center or the music school from Lesson 8. Don’t test on real systems: this is a conversation.",
    tasks:[
     {
      t:"Write two cards, and play them",
      how:[
       "Choose a place and an ordinary problem, for example “the phone system is dead on the busiest morning”.",
       "Write card 1: the time, who calls, and what they see. Take away one thing that everyone relies on.",
       "Write three choices. For each one, write what follows. Give every good choice a small price, too.",
       "Write card 2 so that it follows from card 1.",
       "Play it with someone for ten minutes. Then ask: “Where did we have to guess?”"
      ],
      write:"Card 1: time, situation, three choices, what follows… Card 2… Where we had to guess… One change, with a role and a date…"
     }
    ],
    proof:"Two cards with consequences, and one change that you’d make in a plan."
   },
   read:[{book:"ofis", where:"Section 6.4 “Managing Enterprise Risk and Compliance”"}],
   sources:[
    {
     t:"US Senate Committee on Homeland Security and Governmental Affairs (June 8, 2021), testimony of Joseph Blount, president of Colonial Pipeline Company",
     url:"https://www.hsgac.senate.gov/imo/media/doc/Testimony-Blount-2021-06-08.pdf"
    },
    {t:"CISA, FBI, NSA and MS-ISAC, #StopRansomware Guide: Response Checklist", url:"https://www.cisa.gov/stopransomware/ransomware-guide"},
    {t:"UK National Cyber Security Centre, Exercise in a Box", url:"https://www.ncsc.gov.uk/section/exercise-in-a-box/overview"},
    {t:"Australian Cyber Security Centre, Exercise in a Box", url:"https://www.cyber.gov.au/business-government/exercise-in-a-box"}
   ]
  }
 ],
 bank:[
  {
   id:"t6u5-q01",
   lesson:"t6u5-l1",
   level:1,
   q:"What is invoice fraud?",
   options:[
    {t:"Sending a bill twice because of a mistake in the finance program", why:"A mistake like this isn’t fraud. Invoice fraud is done on purpose."},
    {t:"A false request to pay a real bill into the attacker’s account", ok:true, why:"The bill often looks normal, but the bank account is false."},
    {t:"Refusing to pay a supplier because the work was bad", why:"The two companies disagree about the work, but nobody is tricking anyone."},
    {t:"Stealing paper invoices from an office to learn what a company buys", why:"A thief could prepare with these papers, but invoice fraud is the false request for money."}
   ]
  },
  {
   id:"t6u5-q02",
   lesson:"t6u5-l1",
   level:1,
   q:"Which of these is a callback check?",
   options:[
    {t:"Answering an email and asking the sender to confirm that it’s real", why:"Your question goes to the same person who sent the message, and that may be the attacker."},
    {t:"Calling the phone number at the bottom of the message", why:"If the message is false, this number is false too."},
    {t:"Calling the supplier on a number from your own records", ok:true, why:"You choose how to contact the supplier, so the attacker can’t answer you."},
    {t:"Waiting a day to see if the sender writes again", why:"If you wait, you may think more clearly, but you still don’t know who sent the message."}
   ]
  },
  {
   id:"t6u5-q03",
   lesson:"t6u5-l1",
   level:2,
   q:"A driving school has 4 employees. The owner says, “We’re too small for attackers.” What is the best answer?",
   options:[
    {t:"“True. Attackers choose large companies, because only they have enough money.”", why:"Most attempts go to thousands of places of every size."},
    {t:"“They don’t need to choose us. They try thousands of places and see where it works.”", ok:true, why:"Attackers care more about an easy way in than about size."},
    {t:"“True, as long as we don’t have a website with our address on it.”", why:"Email accounts, payments and customer lists can be attacked without a website."},
    {t:"“No, small schools are attacked more often than banks are.”", why:"Nothing here shows that. A small company isn’t safe just because it’s small."}
   ]
  },
  {
   id:"t6u5-q04",
   lesson:"t6u5-l1",
   level:2,
   q:"A choir gives “The website shows an old photo” a 3 for how likely and a 1 for how bad. “A former member can still open the members’ list” gets 3 and 2. What follows?",
   options:[
    {t:"Fix the photo first, because both problems are equally likely", why:"The two problems are equally likely, but that’s only half of the score. The list is worse if something happens."},
    {t:"Fix the photo first, since visitors see it every day", why:"The old photo looks bad, but it harms nobody. Its score is 3."},
    {t:"Give both problems to an expert, because the scores are so close to each other", why:"You don’t need an expert to close an old account, and the scores are 3 and 6."},
    {t:"Close the old access first, because 6 is more than 3", ok:true, why:"The old access has 3 × 2 = 6, and the photo has 3 × 1 = 3. The choir can also close the access quickly."}
   ]
  },
  {
   id:"t6u5-q05",
   lesson:"t6u5-l1",
   level:3,
   q:"A hospital’s small laundry company is attacked. The attackers take nothing from it. What is the most likely reason that they were there?",
   options:[
    {t:"They wanted a road to the hospital, which trusts the laundry’s email address", ok:true, why:"The laundry may have a sign-in at the hospital, or an email address that the hospital trusts. The attackers wanted that access."},
    {t:"They made a mistake and looked for a bank", why:"This is possible, but a more common reason is the laundry’s big customer."},
    {t:"They wanted to show that laundries should buy better computers", why:"Attackers rarely give free advice."},
    {t:"They planned to stop the washing machines during the busiest week", why:"If they had wanted this, the machines would have stopped. But nothing stopped."}
   ]
  },
  {
   id:"t6u5-q06",
   lesson:"t6u5-l1",
   level:3,
   q:"Two problems have the same risk score. Fixing A needs a new building. Fixing B needs one phone call. What should the IT manager do?",
   options:[
    {t:"Start with A, because expensive problems are more serious", why:"The score already says how serious the problems are, and it is the same for both."},
    {t:"Do nothing until there is money for both of them", why:"One call would fix problem B. If nobody makes it, B stays open for no reason."},
    {t:"Start with B, and make a plan for A", ok:true, why:"When the scores are equal, do the cheap fix first. It lowers the risk today."},
    {t:"Score both again until one of them gets a higher number", why:"The numbers help you talk and choose. If you change them until they fit, they help nobody."}
   ]
  },
  {
   id:"t6u5-q07",
   lesson:"t6u5-l2",
   level:1,
   q:"Which question belongs to integrity?",
   options:[
    {t:"Who is allowed to see this information?", why:"If you ask who may see something, you’re asking about confidentiality."},
    {t:"How long can we work without this system?", why:"If you ask how long you can work without a system, you’re asking about availability."},
    {t:"How much did the system cost when we bought it?", why:"The price isn’t one of the three goals."},
    {t:"What happens if this information is wrong?", ok:true, why:"Integrity means that information is correct and unchanged."}
   ]
  },
  {
   id:"t6u5-q08",
   lesson:"t6u5-l2",
   level:1,
   q:"What is an impact rating?",
   options:[
    {t:"A grade for employees who follow the security rules", why:"An impact rating is about systems and information, and it doesn’t grade people."},
    {t:"How bad it would be if one goal failed for a system", ok:true, why:"You use low, medium or high for each of the three goals."},
    {t:"The number of attacks on a system in the last year", why:"This number counts events. The rating asks how bad a failure would be."},
    {t:"A score that customers give to a company’s website", why:"The customers’ scores are feedback about the website, and that’s something else."}
   ]
  },
  {
   id:"t6u5-q09",
   lesson:"t6u5-l2",
   level:2,
   q:"The timetable on a bus station’s screen shows last year’s times. The screen works perfectly. Which goal has failed?",
   options:[
    {t:"Availability, because passengers can’t catch the right bus", why:"Passengers can use the screen, so it is available. The problem is what it says."},
    {t:"Confidentiality, because the old times weren’t meant for the public", why:"Bus times are public, so nobody saw a secret."},
    {t:"Integrity, because the information is wrong although the screen works", ok:true, why:"The screen looks normal, so people trust it and miss the bus."},
    {t:"None of them, because no attacker was involved", why:"A mistake can break these goals too, without any attacker."}
   ]
  },
  {
   id:"t6u5-q10",
   lesson:"t6u5-l2",
   level:2,
   q:"A summer camp keeps notes about children’s medicines. Which rule fits all three goals best?",
   options:[
    {t:"Leaders on duty can read them, the nurse changes them, and a paper copy is in a locked box", ok:true, why:"Few people can read the notes, and one careful person changes them. If the computer stops, there is still the paper copy."},
    {t:"Everyone at the camp can read and change them, so that help is always fast", why:"The notes are always available this way, but they aren’t private, and anyone can make a wrong change."},
    {t:"Only the director can open them, and nobody may make a copy", why:"The notes are private this way, but nobody can open them when the director is asleep or away."},
    {t:"They are on the camp’s website, so that parents can correct them", why:"Anyone could read or change private medical notes."}
   ]
  },
  {
   id:"t6u5-q11",
   lesson:"t6u5-l2",
   level:3,
   q:"A thief copies a clinic’s patient list and then locks the original. The clinic brings the list back from a backup within an hour. Which statement is right?",
   options:[
    {t:"The problem is solved, because the clinic has its list again", why:"The clinic can work again, but someone else still has the copy."},
    {t:"Nothing was lost, so the clinic doesn’t need to tell anyone", why:"Other people’s private data was taken. There may be a duty to tell them and an authority."},
    {t:"The list can’t be used now, because its integrity is always lost", why:"The backup is a good copy. The clinic should check it, but it isn’t automatically wrong."},
    {t:"Availability is back, but confidentiality isn’t", ok:true, why:"The backup brings the list back, but the thief still has the stolen copy."}
   ]
  },
  {
   id:"t6u5-q12",
   lesson:"t6u5-l2",
   level:3,
   q:"After an attack, a warehouse asks for four passwords before anyone can print a delivery note. A week later, notes are written by hand and get lost. What went wrong?",
   options:[
    {t:"The workers are lazy and need a lesson about security rules", why:"The workers found a way to do their job, because the rule didn’t fit the work."},
    {t:"One goal got so much protection that another one failed", ok:true, why:"The workers can’t print the notes when they need them, so they go around the rule."},
    {t:"Four passwords are too few, and a fifth one would solve it", why:"Four passwords are already too many. A fifth one makes the problem bigger."},
    {t:"Delivery notes have no value, so they need no protection", why:"Without the notes, goods get lost. They do need protection, but it has to fit the work."}
   ]
  },
  {
   id:"t6u5-q13",
   lesson:"t6u5-l3",
   level:1,
   q:"Which list has the six jobs of NIST’s Cybersecurity Framework 2.0?",
   options:[
    {t:"Plan, buy, install, update, repair, replace", why:"These are steps in the life of a device. They aren’t the six jobs."},
    {t:"Govern, identify, protect, detect, respond, recover", ok:true, why:"NIST names these six jobs, and Govern is in the center of the wheel."},
    {t:"Prevent, punish, report, repeat, repair, review", why:"The framework doesn’t have a job for punishing people."},
    {t:"Lock, watch, call, copy, clean, close, in this order every time", why:"These are single actions, and the framework doesn’t give a fixed order."}
   ]
  },
  {
   id:"t6u5-q14",
   lesson:"t6u5-l3",
   level:1,
   q:"What does the job “Identify” mean?",
   options:[
    {t:"Checking the ID card of each visitor", why:"This could be part of Protect. Identify is about knowing what you have."},
    {t:"Finding the person who made a mistake, so that it can be written down", why:"The framework doesn’t look for someone to blame."},
    {t:"Knowing what you have, and what could go wrong with it", ok:true, why:"At the end, you often have a list of devices, apps, data and suppliers."},
    {t:"Finding out the name of the attacker after a break-in", why:"The police and experts do that work after something has happened."}
   ]
  },
  {
   id:"t6u5-q15",
   lesson:"t6u5-l3",
   level:2,
   q:"A zoo writes down which three people may decide to close the ticket system in an emergency. Which job is this?",
   options:[
    {t:"Govern", ok:true, why:"The zoo decides who has the right to act, before anything happens."},
    {t:"Detect", why:"The zoo isn’t noticing a problem here. It is making a decision."},
    {t:"Recover, because the tickets will come back later", why:"Recover is about getting back to normal. The zoo is deciding who has which role."},
    {t:"Protect, because a closed system can’t be attacked", why:"The zoo isn’t closing the system now. It is deciding who may close it."}
   ]
  },
  {
   id:"t6u5-q16",
   lesson:"t6u5-l3",
   level:2,
   q:"A bookstore brings its order list back after a computer failure. Then it finds that the last copy is five weeks old. Which job needs work?",
   options:[
    {t:"Detect, because nobody saw the failure coming", why:"The bookstore noticed the failure. The problem is the old copy."},
    {t:"Govern, because the owner didn’t choose the computer", why:"The story doesn’t say anything about who chose the computer."},
    {t:"Respond, because they should have called someone faster", why:"A faster call wouldn’t make the copy newer."},
    {t:"Recover, because going back means losing five weeks", ok:true, why:"The bookstore can bring back its list, but it is far too old. It must make and test copies regularly."}
   ]
  },
  {
   id:"t6u5-q17",
   lesson:"t6u5-l3",
   level:3,
   q:"A company has a camera at every door, warnings on every account and a team that watches day and night. It has no list of its cloud apps. What is the most serious result?",
   options:[
    {t:"The team will have too little work during the night", why:"The question is about security, and a quiet night isn’t a risk."},
    {t:"The team can’t watch what nobody has told it about", ok:true, why:"Detect depends on Identify. If nobody knows about an app, someone can attack it and the team won’t see it."},
    {t:"The cameras will stop recording after some months", why:"The story doesn’t say that anything is wrong with the cameras."},
    {t:"The company breaks NIST’s law about lists of apps", why:"The framework isn’t a law, so the company can’t break it. The missing list is a practical problem."}
   ]
  },
  {
   id:"t6u5-q18",
   lesson:"t6u5-l3",
   level:3,
   q:"At the company Equifax, small jobs weren’t done, such as renewing a certificate. Which change would most directly prevent this kind of failure?",
   options:[
    {t:"Buying a second device that inspects traffic, from a different company", why:"The second device could fail in the same way if nobody looks after it."},
    {t:"Asking all employees to be more careful with warnings", why:"If you ask everyone, nobody feels responsible. People could miss the next warning too."},
    {t:"Giving each small job an owner, who checks on a fixed date that it was done", ok:true, why:"At Equifax, a warning went to an old mailing list, and a certificate ran out. Nobody had the job of checking such things."},
    {t:"Publishing every weakness on the company’s own website first", why:"Attackers would read about the weakness before the fix is installed."}
   ]
  },
  {
   id:"t6u5-q19",
   lesson:"t6u5-l4",
   level:1,
   q:"What makes a security key “phishing-resistant”?",
   options:[
    {t:"It works only with the real website’s address", ok:true, why:"On a copy with another address, the key doesn’t work."},
    {t:"It makes passwords longer every month", why:"The key doesn’t change your password. It is a second proof."},
    {t:"It deletes suspicious emails before people can open them", why:"The filter deletes suspicious emails."},
    {t:"It rings loudly when someone types a wrong password", why:"A security key has no alarm. It checks the website."}
   ]
  },
  {
   id:"t6u5-q20",
   lesson:"t6u5-l4",
   level:1,
   q:"What does blame-free reporting mean?",
   options:[
    {t:"Reports are written without any facts, so nobody feels bad", why:"The team needs the facts. It only leaves out the punishment."},
    {t:"Nobody checks what happened after a click", why:"The team checks everything: the account, the message and the cause."},
    {t:"Only people who made no mistake may report a problem", why:"The most useful report often comes from the person who clicked."},
    {t:"People can report a mistake without being punished for it", ok:true, why:"If people aren’t afraid, they report fast, and the team can limit the damage."}
   ]
  },
  {
   id:"t6u5-q21",
   lesson:"t6u5-l4",
   level:2,
   q:"You clicked a link in a strange email, but you didn’t type anything. What should you do?",
   options:[
    {t:"Forward the email to all your coworkers as a warning, with the link in it", why:"If you forward the email, you spread the dangerous link."},
    {t:"Report it now, with the time and what you clicked", ok:true, why:"A click alone can cause harm, and your report protects the others."},
    {t:"Wait a few days, and report it if your computer becomes slow", why:"If something is wrong, the attacker gets more time while you wait."},
    {t:"Delete the email, and say nothing because nothing happened", why:"The team can’t protect others from a message that it doesn’t know about."}
   ]
  },
  {
   id:"t6u5-q22",
   lesson:"t6u5-l4",
   level:2,
   q:"Which first sentence at the help desk makes the next report more likely?",
   options:[
    {t:"“Did you really not see that the address was wrong?”", why:"This question sounds like an exam, and the next person will keep quiet."},
    {t:"“I’ll have to tell your manager about this first.”", why:"People will think about their manager and not about the problem."},
    {t:"“Please fill in the long form, and we’ll look at it next week.”", why:"This answer is slow, and people will think that reports aren’t important."},
    {t:"“Thanks for calling. What do you see on the screen now?”", ok:true, why:"The sentence is kind, and the help desk learns the first useful fact."}
   ]
  },
  {
   id:"t6u5-q23",
   lesson:"t6u5-l4",
   level:3,
   q:"A bank sends test messages to its staff. In March, 8% click and 5% report. In September, 7% click and 40% report. What is the best reading?",
   options:[
    {t:"Little has changed, because almost the same number of people clicked", why:"The clicks are similar, but there are eight times as many reports. The bank can act much faster now."},
    {t:"The bank is safe now, because 40% is a high number", why:"No number makes a bank safe. Some people still click."},
    {t:"The bank would now find a real attack much sooner", ok:true, why:"With so many reports, the first one probably comes within minutes."},
    {t:"The staff became less careful, because they press the button too often", why:"A false alarm costs very little. It costs much more if nobody reports a real attack."}
   ]
  },
  {
   id:"t6u5-q24",
   lesson:"t6u5-l4",
   level:3,
   q:"A company does yearly training and has a filter. Its passwords can be used from anywhere, without a second step. After one click, an account is lost. Which change helps most?",
   options:[
    {t:"Phishing-resistant sign-in for every account, so that a password alone isn’t enough", ok:true, why:"With only a stolen password, the attacker couldn’t sign in any more. The company has no such protection yet."},
    {t:"The same training twice a year, with a longer test at the end", why:"Studies found that common training has small effects, and one click would still be enough."},
    {t:"A letter to the person who clicked, with a copy to the manager", why:"People would hide the next click, and the accounts wouldn’t be safer."},
    {t:"A rule that employees may open only ten emails a day", why:"People couldn’t do their work, and one of the ten could be the false one."}
   ]
  },
  {
   id:"t6u5-q25",
   lesson:"t6u5-l5",
   level:1,
   q:"What does least privilege mean?",
   options:[
    {t:"The newest employee gets the fewest rights", why:"Rights depend on the job. It doesn’t matter how long someone has worked there."},
    {t:"Everyone has the same small number of rights", why:"Different jobs need different rights."},
    {t:"Everyone has the rights that their job needs, and no more", ok:true, why:"People need enough rights to do their job. They don’t need any others."},
    {t:"Rights are given only to people who have earned trust over many years", why:"Rights depend on what a person needs for the job, even if everyone trusts that person."}
   ]
  },
  {
   id:"t6u5-q26",
   lesson:"t6u5-l5",
   level:1,
   q:"What is a privileged account?",
   options:[
    {t:"An account that can change systems or other people’s rights", ok:true, why:"The account can do a lot of harm, so people use it only for admin work and protect it with care."},
    {t:"An account for customers who pay for a better service", why:"These customers are premium customers. The word “privileged” is about rights in a system."},
    {t:"Any account that belongs to a manager or a director", why:"A director may need only a normal account. The title doesn’t matter."},
    {t:"An account with a very long password that never changes", why:"A long password doesn’t make an account privileged. It depends on the rights."}
   ]
  },
  {
   id:"t6u5-q27",
   lesson:"t6u5-l5",
   level:2,
   q:"An employee worked in the shop and now works in the design team. What should happen to the employee’s rights in the shop system?",
   options:[
    {t:"Keep them, because the employee may want to help on a busy day", why:"If people keep all their old rights, they get more with every move. The shop can give this right again when there is a need."},
    {t:"Remove them on the day of the move, and explain why", ok:true, why:"The new job doesn’t need these rights. If you explain it briefly, the employee won’t feel bad about it."},
    {t:"Remove all rights in all systems until the employee asks for each one", why:"Nobody could start a new job like that. Remove the rights that no longer fit, and add the ones that are needed."},
    {t:"Let the employee decide, since they know the shop system best", why:"The owner of the system should decide. The employee may not see the risk."}
   ]
  },
  {
   id:"t6u5-q28",
   lesson:"t6u5-l5",
   level:2,
   q:"A photographer needs to upload pictures to a festival’s website for three days. What is the best solution?",
   options:[
    {t:"Give the photographer the admin password, and change it after the festival", why:"One more person could change the whole site for three days."},
    {t:"Let the photographer use the account of an employee who is on vacation", why:"If two people use one account, nobody can see who did what."},
    {t:"Ask the photographer to come back when there is a rule for guests", why:"The festival needs the pictures now, and it’s easy to give the photographer a small right."},
    {t:"An own account that can add pictures and ends after three days", ok:true, why:"The account is enough for the job, and it stops by itself."}
   ]
  },
  {
   id:"t6u5-q29",
   lesson:"t6u5-l5",
   level:3,
   q:"A company says, “We have zero trust now. We bought it last week.” What is the best question to ask?",
   options:[
    {t:"“How much did it cost, and was there a discount?”", why:"The price doesn’t tell you whether requests are checked."},
    {t:"“Which requests are checked now that weren’t checked before?”", ok:true, why:"Zero trust is a way to plan, and you can’t just buy it. The answer shows whether anything has changed."},
    {t:"“Did you remove the passwords of everyone who works from home?”", why:"The people at home aren’t the problem. The company should check all requests."},
    {t:"“So you don’t trust your employees any more, after all these years?”", why:"In zero trust, each request needs a proof. The word doesn’t say anything about people’s characters."}
   ]
  },
  {
   id:"t6u5-q30",
   lesson:"t6u5-l5",
   level:3,
   q:"In a school, one stolen teacher account led to all exam papers, all addresses and the heating system. Which finding explains this best?",
   options:[
    {t:"The teacher’s password had no special characters in it", why:"A weak password may explain the theft, but it doesn’t explain how far the thief could go."},
    {t:"The heating system was too old to be connected to a computer", why:"The old system could be part of the problem, but it doesn’t explain the exams and the addresses."},
    {t:"The school’s network was too slow for modern security programs", why:"One account doesn’t open everything just because the network is slow."},
    {t:"One account could reach far more than a teacher needs", ok:true, why:"The teacher’s account had too many rights, and there were no new checks between the systems."}
   ]
  },
  {
   id:"t6u5-q31",
   lesson:"t6u5-l6",
   level:1,
   q:"What is dwell time?",
   options:[
    {t:"The time that a computer needs to start in the morning", why:"The time to start a computer has nothing to do with attacks."},
    {t:"The time between a break-in and its discovery", ok:true, why:"In a 2021 attack on Ireland’s health service, attackers were inside for about eight weeks before the files were locked."},
    {t:"The time that a victim gets to pay the money", why:"The note may name a time limit, but people don’t call it dwell time."},
    {t:"The time that experts need to repair all the systems", why:"This is called the recovery time. After a 2021 attack on Ireland’s health service, it took about four months."}
   ]
  },
  {
   id:"t6u5-q32",
   lesson:"t6u5-l6",
   level:1,
   q:"In a typical ransomware attack, what usually happens last?",
   options:[
    {t:"The attackers get into one computer", why:"The attackers have to get in first, so this is the first stage."},
    {t:"The attackers look for stronger accounts", why:"The attackers do this in the middle of the attack, while nobody notices."},
    {t:"Data is copied to another place", why:"Many groups do this before they lock the files."},
    {t:"The files are locked, and a note appears", ok:true, why:"Victims see the note and often think that the attack has just started."}
   ]
  },
  {
   id:"t6u5-q33",
   lesson:"t6u5-l6",
   level:2,
   q:"A factory’s antivirus reports the same threat on three machines in one evening. What should the night team do?",
   options:[
    {t:"Close the messages, because the program is already handling the problem", why:"The antivirus reported the same threat three times, so something may still be there."},
    {t:"Restart the three machines, and look again in the morning", why:"A restart can remove traces, and the night gives an intruder time."},
    {t:"Treat them as one event, and call the person who can decide", ok:true, why:"The three signs in one evening may belong together. Someone must connect them and act."},
    {t:"Write an email to the maker of the antivirus, and wait for an answer", why:"The maker of the antivirus can’t disconnect the factory’s machines."}
   ]
  },
  {
   id:"t6u5-q34",
   lesson:"t6u5-l6",
   level:2,
   q:"Which protection works best when attackers try to move to other machines?",
   options:[
    {t:"Walls inside the network, with a guard between the groups", ok:true, why:"One infected machine then can’t reach all the others."},
    {t:"A longer note about passwords on the office wall", why:"A note on the wall doesn’t limit what an infected machine can reach."},
    {t:"A copy of all files in the same room", why:"The attackers may reach this copy and lock it too. And it doesn’t stop them from moving."},
    {t:"A new contract with the internet company", why:"The attackers move inside the network, so the internet company can’t stop them."}
   ]
  },
  {
   id:"t6u5-q35",
   lesson:"t6u5-l6",
   level:3,
   q:"A town pays a ransom and gets a working key on the same day. Why are its services still closed a week later?",
   options:[
    {t:"Keys always need seven days before they start to work", why:"No rule says this. The key may work quickly."},
    {t:"The town wants to show the attackers that it isn’t afraid", why:"The town doesn’t do this for show. It keeps the services closed for a practical reason."},
    {t:"Paying isn’t legal anywhere, so the police have taken the computers", why:"The law differs from place to place, and the story doesn’t say this."},
    {t:"Every machine has to be checked and cleaned before use", ok:true, why:"The key opens the files, but it doesn’t remove the intruder or repair the systems."}
   ]
  },
  {
   id:"t6u5-q36",
   lesson:"t6u5-l6",
   level:3,
   q:"Two hospitals see the same strange signs of an attack. A calls everyone it works with. B decides to watch for a few days. Which statement is fair?",
   options:[
    {t:"B is right, because one sign is never enough to act on", why:"You can do something small after one sign: ask others, collect facts, and tell someone who can decide."},
    {t:"A may help others see the pattern in time", ok:true, why:"In a 2021 attack on Ireland’s health service, the signs were in different places, and nobody put them together."},
    {t:"Both are right, since the result was decided on the first day", why:"In a 2021 attack in Ireland, two organizations blocked it on the last day, so it helped to act even then."},
    {t:"Neither can do anything without the help of the government", why:"Organizations can act on their own networks, without waiting for the government."}
   ]
  },
  {
   id:"t6u5-q37",
   lesson:"t6u5-l7",
   level:1,
   q:"What is a software bill of materials (SBOM)?",
   options:[
    {t:"The price list of a software company", why:"A bill of materials is a list of parts, and it has no prices."},
    {t:"A contract between a customer and a supplier", why:"A contract may ask for an SBOM, but the SBOM is a different document."},
    {t:"A list of the parts inside a program, with versions", ok:true, why:"An SBOM works like the list of ingredients on food."},
    {t:"A report about all the attacks on a program in one year", why:"An SBOM says what a program contains. It doesn’t say what happened to the program."}
   ]
  },
  {
   id:"t6u5-q38",
   lesson:"t6u5-l7",
   level:1,
   q:"What does Log4j do?",
   options:[
    {t:"It writes a log of what a program does", ok:true, why:"Log4j is a small helper inside many Java programs."},
    {t:"It locks files and asks for money", why:"A program that does this is ransomware. Log4j is a useful tool that had a weakness."},
    {t:"It checks passwords for people who work in shops", why:"Log4j has nothing to do with checking passwords."},
    {t:"It sends security updates to all the computers in a company network", why:"Log4j doesn’t send updates. It writes a kind of diary for a program."}
   ]
  },
  {
   id:"t6u5-q39",
   lesson:"t6u5-l7",
   level:2,
   q:"A weakness is found in a map tool, **versions 5.0 to 5.3**. A taxi company’s app contains route planner 2.1, and the route planner contains map tool 5.2. Is the app affected?",
   options:[
    {t:"No, because the map tool isn’t on the first level of the list", why:"A part inside another part counts as well."},
    {t:"No, because the company bought the route planner and not the map tool", why:"The map tool is inside the route planner, whatever the company thinks it bought."},
    {t:"Only if a customer has already complained about the maps", why:"A weakness can be there even if nobody has noticed anything."},
    {t:"Yes: 5.2 is between 5.0 and 5.3", ok:true, why:"The map tool is inside the route planner, and its version 5.2 is one of the weak ones."}
   ]
  },
  {
   id:"t6u5-q40",
   lesson:"t6u5-l7",
   level:2,
   q:"A supplier says, “We can’t tell you which parts are in our product.” What is the most useful next step?",
   options:[
    {t:"Stop using everything from this supplier today, whatever it costs", why:"You may have to do this later. First find out what the product can reach, and ask again."},
    {t:"Ask how they would tell you about a weakness, and limit what the product can reach", ok:true, why:"You learn something about the supplier, and you lower the risk at the same time."},
    {t:"Accept it, because parts are a secret in every industry", why:"Many suppliers do give this information."},
    {t:"Look for the parts yourself by taking the program to pieces", why:"You need experts for this, and you may break the contract. An office shouldn’t try it."}
   ]
  },
  {
   id:"t6u5-q41",
   lesson:"t6u5-l7",
   level:3,
   q:"A shop turned off updates because an attack once arrived in one. Six months later, it is attacked through an old, known weakness. Which statement is fair?",
   options:[
    {t:"The shop was unlucky, because no one could have known about the weakness", why:"The weakness was already known, and there was a fix for it."},
    {t:"Updates are dangerous, so the shop had no good choice at all", why:"Attacks through updates are rare. Attacks on old weaknesses are common."},
    {t:"It protected itself from a rare danger and opened the door to a common one", ok:true, why:"The shop should install updates and limit what each program can reach."},
    {t:"The volunteers who wrote the old program must pay for the damage", why:"The volunteers aren’t responsible. The shop decided not to install the fix."}
   ]
  },
  {
   id:"t6u5-q42",
   lesson:"t6u5-l7",
   level:3,
   q:"A library must choose where to spend one hour on supplier risk. Which supplier comes first?",
   options:[
    {t:"The company that hosts the catalog and all readers’ data", ok:true, why:"This company holds private data, and the library can’t work without the catalog."},
    {t:"The company that sells chairs, because it sends the largest invoices", why:"The library should do a callback check for these invoices, but the company can’t reach any data."},
    {t:"The bakery that brings cakes to readings, because it is new", why:"The bakery has no data and no sign-in, so it can wait."},
    {t:"The company whose name most employees have heard before", why:"A company can be well known or unknown. This doesn’t tell you what it can reach."}
   ]
  },
  {
   id:"t6u5-q43",
   lesson:"t6u5-l8",
   level:1,
   q:"Why should an incident plan be on paper too?",
   options:[
    {t:"Paper looks more serious to the police and to visitors", why:"It doesn’t matter whether the plan looks serious. People have to be able to use it."},
    {t:"The law in every country says that plans must be printed", why:"There is no law like this for the whole world."},
    {t:"Paper can’t be copied, so the plan stays completely secret", why:"People can copy paper too. You print the plan so that you can still read it in an emergency."},
    {t:"The computers may be the thing that has stopped", ok:true, why:"If the plan is on a locked server, you can’t open it."}
   ]
  },
  {
   id:"t6u5-q44",
   lesson:"t6u5-l8",
   level:1,
   q:"What is containment?",
   options:[
    {t:"Limiting a problem so that it can’t spread", ok:true, why:"For example, you pull a network cable, and the problem stays where it is."},
    {t:"Collecting all the data in one safe container", why:"The word has nothing to do with storing data. It means that you limit the damage."},
    {t:"Keeping the news about an attack secret from customers", why:"If the company keeps the attack secret, customers often trust it less later."},
    {t:"Counting how many computers a company owns", why:"This list is called an inventory, and it is part of Identify."}
   ]
  },
  {
   id:"t6u5-q45",
   lesson:"t6u5-l8",
   level:2,
   q:"Which line works best in a plan?",
   options:[
    {t:"“React quickly and professionally.”", why:"This line doesn’t say what to do or who should do it."},
    {t:"“Call the owner, then the office. Numbers below.”", ok:true, why:"This line says whom to call, in which order, and where to find the numbers."},
    {t:"“Management should be informed when this is appropriate.”", why:"The line doesn’t say who should call or when. It also doesn’t say who decides what is appropriate."},
    {t:"“Use the usual contacts from the shared address book.”", why:"The shared address book may be on the system that has stopped."}
   ]
  },
  {
   id:"t6u5-q46",
   lesson:"t6u5-l8",
   level:2,
   q:"A hotel’s first message says, “No guest data was stolen.” The attack was found an hour ago. What is wrong with it?",
   options:[
    {t:"It should name the employee who found the attack", why:"The name doesn’t help guests, and the message can hurt the employee."},
    {t:"It is too short for guests who are worried about their data", why:"It’s good that the message is short. The problem is what it says."},
    {t:"The hotel can’t know this yet", ok:true, why:"If it turns out to be false, guests won’t believe the next message."},
    {t:"A hotel should wait a week before it says anything at all", why:"If the hotel says nothing, people start rumors. It should say what it knows and when it will write again."}
   ]
  },
  {
   id:"t6u5-q47",
   lesson:"t6u5-l8",
   level:3,
   q:"A plan says: “Only the IT manager may disconnect the network.” The IT manager works from 9 to 5. What is the most serious problem?",
   options:[
    {t:"The IT manager may feel too important and ask for more money", why:"The manager’s character doesn’t matter here. Look at the rule."},
    {t:"The plan should give the IT manager a second phone", why:"Even with a second phone, the IT manager could be asleep or on a plane."},
    {t:"Disconnecting is dangerous, so two people should do it together", why:"You can plug a network cable in again. It’s more dangerous to wait."},
    {t:"At 6 a.m., nobody is allowed to stop the damage", ok:true, why:"The person who is there needs the permission, or at least a backup person does."}
   ]
  },
  {
   id:"t6u5-q48",
   lesson:"t6u5-l8",
   level:3,
   q:"During a cyberattack on the company Hydro, its factory in Belgium kept working with a printed binder. What is the best general lesson?",
   options:[
    {t:"Every company should go back to paper for all its work", why:"Computers are useful. You need paper only for a short time and for the most important work."},
    {t:"Know which information you need for a week of work, and keep it reachable without a computer", ok:true, why:"The binder held one week of orders, and the factory could go on with them."},
    {t:"Sales managers are better at security than IT managers are", why:"In Belgium, a sales manager had printed the orders every week. One good habit doesn’t prove this, and everyone can prepare something."},
    {t:"Factories in Belgium are never attacked, so orders are safe there", why:"The company’s network was attacked. The orders were safe because they were on paper."}
   ]
  },
  {
   id:"t6u5-q49",
   lesson:"t6u5-l9",
   level:1,
   q:"What is a tabletop exercise?",
   options:[
    {t:"A team talks through a practice emergency", ok:true, why:"The team doesn’t touch any real system, so nothing bad happens if someone makes a mistake."},
    {t:"A test in which experts attack the company’s real computers at night", why:"This test is a different, technical one. A tabletop exercise doesn’t touch real computers."},
    {t:"A course where people learn to repair broken computers", why:"In a tabletop exercise, people practice decisions and not repairs."},
    {t:"A meeting where the boss reads the plan aloud to all employees", why:"People only listen in this meeting. To practice, they have to decide something themselves."}
   ]
  },
  {
   id:"t6u5-q50",
   lesson:"t6u5-l9",
   level:1,
   q:"What is “stop-work authority”?",
   options:[
    {t:"The right of the police to close a company after an attack", why:"The workers have this right, and it doesn’t come from the police."},
    {t:"A rule that employees must stop work at the same time every day", why:"The right is for dangerous moments, and it has nothing to do with working hours."},
    {t:"The right to stop work when you think safety is at risk", ok:true, why:"At Colonial Pipeline, everyone in the company had it."},
    {t:"A letter that the director signs after an emergency has ended", why:"People need this right before the emergency, or they can’t use it in time."}
   ]
  },
  {
   id:"t6u5-q51",
   lesson:"t6u5-l9",
   level:2,
   q:"During an exercise, a receptionist unplugs a cable, and later it turns out that it was a false alarm. What should the manager say?",
   options:[
    {t:"“Next time, please wait until you’re completely sure.”", why:"If the receptionist waits next time, it may cost much more than one cable."},
    {t:"“Good decision. We plugged it in again, and it took two minutes.”", ok:true, why:"The step cost only two minutes, and it was easy to undo. The receptionist should do the same next time."},
    {t:"“This shows that the alarm system should be turned off.”", why:"Someone should check the alarm. If you turn it off, you won’t notice a real attack."},
    {t:"“You should have asked everyone in the building before you did it.”", why:"It takes too long to ask everyone, and the plan already gives the receptionist this right."}
   ]
  },
  {
   id:"t6u5-q52",
   lesson:"t6u5-l9",
   level:2,
   q:"Why does a good log contain the time of each step?",
   options:[
    {t:"So that the manager can see who was working too slowly", why:"If the log were used like this, people wouldn’t write down what really happened."},
    {t:"Because computers can only read notes that have a time", why:"People read the log, and they need the times."},
    {t:"So that the team can prove that nobody made any mistake", why:"A log records what happened, and the mistakes belong in it too."},
    {t:"So that experts can compare it with what the machines recorded", ok:true, why:"With the times, the experts can see what came first, and what caused what."}
   ]
  },
  {
   id:"t6u5-q53",
   lesson:"t6u5-l9",
   level:3,
   q:"A museum restores its files on the first evening. Two days later, they are locked again. What was most likely missing?",
   options:[
    {t:"A faster network for copying the files back", why:"The files came back on the first evening, so the network was fast enough."},
    {t:"A second note from the attackers with better instructions", why:"The museum has its own copy, so it doesn’t need the attackers’ help."},
    {t:"Closing the way in, and cleaning the machines, before the restore", ok:true, why:"The intruder could come back, because the way in was still open. Clean the machines first, then restore."},
    {t:"A message to visitors that everything was fine again", why:"A message to visitors doesn’t change what an intruder can do."}
   ]
  },
  {
   id:"t6u5-q54",
   lesson:"t6u5-l9",
   level:3,
   q:"A team’s practice went perfectly. The same three experts decided everything in 20 minutes. What should they change next time?",
   options:[
    {t:"Let the three experts be “away”, and give others their roles", ok:true, why:"The experts may not be there in a real emergency. Now the others learn, and the team sees what is missing in the plan."},
    {t:"Nothing, because a perfect result shows that the plan is finished", why:"The result shows only that three people know the plan. The others haven’t shown it yet."},
    {t:"Do it again with the same people, but in ten minutes", why:"The three experts would only get faster at something they already know."},
    {t:"Stop practicing for some years, and save the time for real work", why:"People, phone numbers and systems change, so the plan gets old."}
   ]
  }
 ],
 codex:[
  {
   id:"it-six-security-jobs",
   title:"The six jobs of security (NIST CSF 2.0)",
   aka:["NIST Cybersecurity Framework", "CSF 2.0", "govern identify protect detect respond recover", "security checklist"],
   tags:["security", "work", "planning"],
   summary:"A free, well-known way to see all the security work of an organization on one page, and to find the job that nobody is doing.",
   levels:{
    starter:[
     "People often think that security means locks and passwords. That is one job out of six. The US standards institute NIST describes all of them in its **Cybersecurity Framework**, version 2.0, from February 2024.",
     {
      list:[
       "**Govern:** who decides, and how much risk is acceptable?",
       "**Identify:** what do we have, and what could go wrong?",
       "**Protect:** how do we make problems less likely, or smaller?",
       "**Detect:** how would we notice?",
       "**Respond:** what do we do right away?",
       "**Recover:** how do we get back to normal?"
      ]
     },
     "Think of a house. The family agrees who locks up, knows how many doors there are, locks them, has a dog that barks, calls for help when it barks, and repairs the window afterward.",
     "The six jobs go on at the same time. A tiny organization can do them with two people. Each job needs a name next to it, and it doesn’t need a department.",
     {key:"Look for the job that nobody is doing. An hour there helps more than another lock."}
    ],
    builder:[
     {h:"Use it as a one-page check"},
     {
      ol:[
       "Write the six jobs on a page.",
       "Under each, write what happens now. Be concrete: “The office manager reads the warnings every morning.”",
       "Mark each line green (we do it), yellow (partly) or red (no).",
       "Choose one red line. Write one action, one person and one date.",
       "Repeat twice a year, and after each big change."
      ]
     },
     {h:"What each job looks like in a small organization"},
     {
      table:[
       ["Job", "Small, real examples"],
       ["Govern", "The director knows the three biggest risks. Everyone knows who may close a system"],
       ["Identify", "A list of devices, apps, data and suppliers, with an owner for each"],
       ["Protect", "Updates, two-step sign-in, narrow rights, copies of important data"],
       ["Detect", "Warnings that go to a mailbox someone opens. A test of the alarm now and then"],
       ["Respond", "One printed page with first steps and phone numbers"],
       ["Recover", "A practiced restore, and an agreed order for bringing systems back"]
      ]
     },
     {h:"Common gaps"},
     {
      list:[
       "**Detect without a reader.** The tool sends warnings, and nobody opens them.",
       "**Protect without Identify.** You can’t update a computer that isn’t on any list.",
       "**Respond without Govern.** The technician knows what to do and doesn’t know if it’s allowed.",
       "**Recover without a test.** The copy exists, but nobody has opened it ({{restore-test}})."
      ]
     },
     "The page shows where you’re weak, so keep it private."
    ],
    pro:[
     {h:"Structure"},
     "The framework’s “Core” has Functions (the six jobs), Categories and Subcategories. Each one describes an **outcome**, not a method. Examples of categories are Asset Management under Identify, Identity Management, Authentication, and Access Control under Protect, and Continuous Monitoring under Detect. NIST says that the order of the Functions doesn’t show their importance, and that they should be addressed at the same time.",
     {h:"What changed in version 2.0"},
     {
      list:[
       "Govern became a Function of its own, in the center of the wheel. It includes strategy, roles, policy, oversight and supply chain risk.",
       "The framework is now written for organizations of every size and sector. The earlier title spoke of critical infrastructure.",
       "NIST added guides for different readers, such as small businesses."
      ]
     },
     {h:"Profiles and Tiers"},
     "A **Current Profile** describes the outcomes an organization reaches today. A **Target Profile** describes the ones it wants. The difference between them becomes a plan. **Tiers** describe how systematic the risk management is, from Partial (1) to Adaptive (4). They aren’t school grades: a small club may choose a lower Tier for good reasons.",
     {h:"Limits"},
     "The framework doesn’t say which product or setting to use, and nobody can be “certified” by reading it. Organizations that need detailed controls use other documents with it, such as ISO/IEC 27001 or NIST SP 800-53. NIST’s incident guide, SP 800-61 Revision 3 (April 2025), is organized around the same six Functions.",
     {h:"A case"},
     "In its report on the Equifax breach of 2017, the GAO described failures in identification, detection, segmentation and data governance. An old mailing list, a scan that missed a system and an expired certificate were small things with large effects. Each belonged to a job without a reliable owner."
    ]
   },
   related:["cia-triad", "it-least-privilege-zero-trust", "it-incident-planning", "backup"],
   read:[{book:"ofis", where:"Section 5.3 “Information Security and Risk Management Strategies”"}, {book:"ics", where:"Section 14.1 “Cyber Resources Management Frameworks”"}],
   sources:[
    {t:"NIST (2024), The NIST Cybersecurity Framework (CSF) 2.0, NIST CSWP 29", url:"https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"},
    {
     t:"US Government Accountability Office (2018), GAO-18-559 on the Equifax breach (copy on the US Senate website)",
     url:"https://www.warren.senate.gov/imo/media/doc/2018.09.06%20GAO%20Equifax%20report.pdf"
    },
    {t:"NIST (2025), SP 800-61 Rev. 3, Incident Response Recommendations and Considerations", url:"https://csrc.nist.gov/pubs/sp/800/61/r3/final"}
   ],
   checked:"2026-12"
  },
  {
   id:"it-phishing-at-work",
   title:"Phishing at work: layers and reporting",
   aka:["report phishing", "blame-free reporting", "security culture", "business email compromise", "invoice fraud"],
   tags:["security", "work", "scams"],
   summary:"Why careful people click, how five layers limit the damage, and how a kind first answer brings the next report sooner.",
   levels:{
    starter:[
     "At work, people open files from strangers, answer quickly and get dozens of messages a day. So someone will click on a false message one day. A good workplace plans for that day.",
     "It uses several layers, like a goalkeeper with a whole team in front:",
     {
      ol:[
       "A **filter** stops most false messages.",
       "A **person** checks anything unusual.",
       "A strong **sign-in**, such as a passkey, makes a stolen password useless.",
       "A **report** tells the IT team.",
       "The team **responds**: it blocks the page and protects the others."
      ]
     },
     {ex:"“I clicked a link at 9:40 and typed my password. I’m at the front desk.” “Thank you for calling so fast. Let’s fix it.”", label:"Example: a good report and a good answer"},
     "For requests about money, add one habit: call the person on a number you already have. Never use the number in the message.",
     {key:"Report when you wonder. You don’t need to be sure."}
    ],
    builder:[
     {h:"If it happened to you"},
     {
      table:[
       ["What happened", "What to do now"],
       ["Strange message, no click", "Report it with the button or address your workplace uses"],
       ["Clicked, typed nothing", "Report it with the time"],
       ["Typed a password", "Call IT, then change it on the real site"],
       ["Opened a file, and something odd happened", "Disconnect from the network, leave the computer on, and call IT"],
       ["Paid, or changed bank details", "Call the bank and your manager immediately"]
      ]
     },
     {h:"If you receive the report"},
     {
      list:[
       "Say thank you first.",
       "Ask for facts: when, what, which device, what was typed.",
       "Act: reset, sign out everywhere, remove the message from other inboxes.",
       "Tell the person later how it ended. People report again when they see that it mattered."
      ]
     },
     {h:"If you lead a team"},
     {
      list:[
       "Never publish the names of people who clicked.",
       "Measure the time until the first report, and celebrate when it gets shorter.",
       "Make the button easy to find, also on phones.",
       "Tell the story of your own mistake. Then others feel it’s okay to tell theirs."
      ]
     },
     {h:"Against false invoices"},
     "Agree on one rule for everyone, including the director: **bank details change only after a callback check and with a second person.** Then nobody has to feel rude when they check. If a message says that there is no time for the rule, that is the reason to use it."
    ],
    pro:[
     {h:"What the evidence says"},
     "Lain, Kostiainen and Čapkun (IEEE Symposium on Security and Privacy, 2022) followed more than 14,000 employees of one company for 15 months. Warnings on suspicious emails helped. Training shown right after a click did not make people more resilient, and it may have had the opposite effect for some. Employees’ reports detected new campaigns fast, with a workload that the company could manage.",
     "A 2025 study at UC San Diego Health, with more than 19,500 employees over eight months, found no significant link between recent yearly training and failing a simulated test. Training shown after a click lowered the likelihood of clicking by about 2%, and most people spent a minute or less on it. Both studies tested common commercial styles of training in one organization each. They don’t show that all teaching fails.",
     {h:"Technical layers"},
     {
      list:[
       "**Origin-bound sign-in** (FIDO2 security keys and passkeys) ties the proof to the real website’s address. One-time codes can be passed on by an attacker in real time; these can’t.",
       "**Email authentication** (SPF, DKIM and DMARC) makes it harder to send messages that use your organization’s exact address. It doesn’t stop lookalike names.",
       "**Session control** matters after a theft. A new password alone may leave an open session alive, so sign the account out everywhere."
      ]
     },
     {h:"Measuring well"},
     "Click rates depend on how convincing the test message was (from under 2% to about 31% in the San Diego study), so comparing two months can mislead. Report rate and time to first report say more about how the organization would react to a real attack. The UK’s National Cyber Security Centre advises against punishing people who click, because it damages trust and discourages reporting.",
     {h:"A case"},
     "In July 2022, at least 76 Cloudflare employees received false text messages. Three typed their passwords. The required security keys stopped the sign-in, and the company wrote publicly that the three were not reprimanded."
    ]
   },
   related:["it-help-desk-work", "phishing", "mfa", "passkeys", "it-six-security-jobs", "it-incident-planning"],
   read:[{book:"ncsc", where:"The whole collection"}],
   sources:[
    {t:"Lain, D. and others (2022), Phishing in Organizations: Findings from a Large-Scale and Long-Term Study", url:"https://arxiv.org/abs/2112.07498"},
    {t:"UK National Cyber Security Centre, Phishing attacks: defending your organisation", url:"https://www.ncsc.gov.uk/guidance/phishing"},
    {t:"Cloudflare (2022), The mechanics of a sophisticated phishing scam and how we stopped it", url:"https://blog.cloudflare.com/2022-07-sms-phishing-attacks"},
    {t:"University of California San Diego (2025), news release on phishing training", url:"https://www.eurekalert.org/news-releases/1098573"}
   ],
   checked:"2026-12"
  },
  {
   id:"it-least-privilege-zero-trust",
   title:"Least privilege and zero trust",
   aka:["least privilege", "zero trust", "need to know", "admin rights", "segmentation", "blast radius"],
   tags:["security", "accounts", "work"],
   summary:"Give each account only what its job needs, and check each request again, so that one stolen key opens one door.",
   levels:{
    starter:[
     "The neighbor who waters your plants gets a key to the front door. They don’t get your bank card. You trust them, and they still don’t need it. This is **least privilege**: every person and program gets the rights that the job needs, and no more.",
     "The rule is from 1975, and it protects against accidents as well as thieves. If an account can do little, a mistake can only break little.",
     "**Zero trust** adds a second idea. Being inside the building proves nothing. Think of a hotel: you came through the main door, and your card still opens only your room.",
     {
      ex:"The account of a volunteer leader opens the volunteers’ list and the events calendar. It doesn’t open the finance program. If someone steals the password, the money is safe.",
      label:"Example: a narrow account"
     },
     {key:"Ask about every account: if someone stole this tonight, what could they reach?"}
    ],
    builder:[
     {h:"Five habits"},
     {
      ol:[
       "**Start from the job.** List what the role needs. Give that, and add more when there is a reason.",
       "**Separate the strong keys.** People who manage systems have a normal account for email and another one for admin work.",
       "**Give an end date** to guests, projects and suppliers.",
       "**Look through the rights** once or twice a year, and always when someone changes jobs or leaves.",
       "**Make asking easy.** If a right takes three days, people will share passwords."
      ]
     },
     {h:"Checks that zero trust adds"},
     {
      table:[
       ["Check", "Question", "Example of a warning sign"],
       ["Person", "Is it really them?", "A password without a second proof"],
       ["Device", "Do we know it, and is it updated?", "A laptop nobody has seen before"],
       ["Need", "Does the job need this?", "A teacher opens salary files"],
       ["Behavior", "Is this normal?", "6,000 files at 3 a.m."]
      ]
     },
     "The answer can be yes, no or “show me one more proof”. Most days, people notice nothing.",
     {h:"Walls inside the network"},
     "**Segmentation** divides a network into groups with a guard between them. A guest’s phone can’t talk to the cash registers, and an infected laptop can’t reach every server.",
     {h:"Say it kindly"},
     "“You’re losing access” sounds like a punishment. “You don’t have to carry this key any more” is friendlier, and it’s true."
    ],
    pro:[
     {h:"Origins and definitions"},
     "Saltzer and Schroeder listed least privilege among their design principles in *The Protection of Information in Computer Systems* (1975). Their main reason was to limit the damage from an accident or error. NIST SP 800-207 (August 2020) describes zero trust as a set of ideas in which no implicit trust is given to users or devices because of their network location or because the organization owns them. Access is granted for each session, by a policy that can use the state of the user, the device and the resource.",
     {h:"Parts of a zero trust design"},
     "NIST separates the component that **decides** (policy decision point) from the one that **enforces** (policy enforcement point), which stands in front of the resource. The decision can use identity, device health, time, and signals from monitoring. This doesn’t remove the need for networks to be divided. Segmentation is one way to enforce policy.",
     {h:"Admin access in practice"},
     {
      list:[
       "**Just-in-time access:** strong rights are given for a task and end by themselves.",
       "**Separate admin devices or sessions**, so that email and web browsing never happen with strong rights.",
       "**Break-glass accounts:** emergency accounts, stored safely, tested, and watched for any use.",
       "**Service accounts:** programs have accounts too. They often have wide rights, old passwords and no owner, so they belong in the yearly review."
      ]
     },
     {h:"A case and its numbers"},
     "At Equifax in 2017, attackers entered through a portal that used 3 databases. According to the GAO, unprotected credentials let them reach 48 more, and they ran about 9,000 queries. Narrower rights, protected credentials, segmentation and a limit on queries would each have made the breach smaller.",
     {h:"Limits"},
     "Checks need good information. If the list of people, roles and devices is wrong, the system makes wrong decisions quickly. And a rule that is too tight produces shared accounts, which destroy the record of who did what."
    ]
   },
   related:["it-support-privacy", "it-six-security-jobs", "mfa", "cia-triad", "it-phishing-at-work"],
   read:[{book:"ofis", where:"Section 5.2 “Security Technologies and Solutions”"}],
   sources:[
    {t:"NIST (2020), Zero Trust Architecture, SP 800-207", url:"https://nvlpubs.nist.gov/nistpubs/specialpublications/NIST.SP.800-207.pdf"},
    {t:"Saltzer, J. H. and Schroeder, M. D. (1975), The Protection of Information in Computer Systems (author’s copy at MIT)", url:"https://web.mit.edu/saltzer/www/publications/protection/"},
    {t:"US Government Accountability Office (2018), GAO-18-559 (copy on the US Senate website)", url:"https://www.warren.senate.gov/imo/media/doc/2018.09.06%20GAO%20Equifax%20report.pdf"}
   ],
   checked:"2026-12"
  },
  {
   id:"it-supplier-risk",
   title:"Suppliers and the software supply chain",
   aka:["supply chain attack", "SBOM", "software bill of materials", "third-party risk", "Log4j", "vendor security"],
   tags:["security", "software", "work"],
   summary:"Your security includes the companies you buy from and the free parts inside their programs. A list and a few questions help a lot.",
   levels:{
    starter:[
     "Almost every program is made from ready-made parts, and those parts contain smaller parts. Your suppliers have suppliers too. The whole chain is called the **supply chain**.",
     "Think of a jar of jam. You bought it from one store, but the fruit, the sugar and the glass came from different places. If something is wrong with the sugar, the label tells you whether your jar is affected.",
     "A **software bill of materials** (SBOM) is such a label. It lists the parts of a program and their versions.",
     "In December 2021, a serious weakness was found in Log4j, a small free part that was hidden in thousands of programs. Many organizations spent weeks looking for it, because they had no list.",
     {key:"Ask each important supplier: how will you tell us about a security problem, and how fast?"}
    ],
    builder:[
     {h:"Which supplier first?"},
     "Ask two questions about each one: **what can it reach, and what stops if it stops?** Start where both answers are big.",
     {
      table:[
       ["Supplier", "Can reach", "Stops if it stops", "First?"],
       ["Booking service", "Names, emails, class lists", "All classes", "Yes"],
       ["Heating company", "A sign-in from outside", "Heating control", "Soon: check the sign-in"],
       ["Printer of posters", "Nothing", "Posters", "Later"]
      ]
     },
     {h:"Four questions that need no technical knowledge"},
     {
      ol:[
       "How will you tell us about a security problem, and how fast?",
       "Who at your company can see our data?",
       "How long do you fix old versions?",
       "If we leave, how do we get our data back, and when do you delete it?"
      ]
     },
     "Good answers have a time, a person or a number in them. “Security is our top priority” has none.",
     {h:"When a weakness is in the news"},
     {
      ol:[
       "Write down the exact name and the version range.",
       "Search your lists. Remember parts inside parts.",
       "Ask the makers of products that have no list.",
       "Install the fix, or limit what the product can reach until it comes.",
       "Write down what you checked, also when the answer is “not affected”."
      ]
     },
     {warn:"Don’t turn off updates because of one attack that came through an update. Attacks on programs without updates are much more common."}
    ],
    pro:[
     {h:"Two kinds of supply chain problem"},
     {
      list:[
       "**A flaw in a shared part.** Nobody planned it. Log4j is the classic case. An engineer at Alibaba Cloud reported it on November 24, 2021, and it became public on December 9 and 10.",
       "**An attack through a supplier.** Someone breaks into the maker and uses the trust between it and its customers. NotPetya spread in 2017 mainly through a Ukrainian tax program."
      ]
     },
     {h:"What the Log4j review found"},
     "The US Cyber Safety Review Board published its report in July 2022. It called the weakness “endemic” and expected vulnerable copies to remain for many years, perhaps a decade or longer. One federal department reported 33,000 hours of response work. At the time of writing, the board knew of no significant attacks on critical infrastructure through Log4j. It noted that no complete source of data existed. It recommended accurate lists of assets, better SBOM tools and more support for the people who maintain open-source software.",
     {h:"SBOMs in practice"},
     "Common machine-readable formats are SPDX and CycloneDX. An SBOM is useful when it is complete below the first level, matches the released version, and is connected to a tool that compares it with lists of known weaknesses. A listed weakness isn’t always usable by an attacker in a certain product. Makers can publish a statement about this, known as a VEX (Vulnerability Exploitability eXchange).",
     {h:"Contracts and rules"},
     "Security questions belong in the purchase, before the signature: notice periods, support dates, access, subcontractors and the return of data. Some laws now ask makers for more. The European Union’s Cyber Resilience Act, for example, includes duties for products with digital elements. Its duties start in stages, so check the current dates.",
     {h:"Limits"},
     "Long questionnaires often measure how well a supplier fills in forms. For most small organizations, narrow access, a phone number that works and a way to leave are worth more than 80 answers."
    ]
   },
   related:["it-open-source-care", "packages-venv", "software-updates", "it-six-security-jobs", "it-least-privilege-zero-trust"],
   read:[{book:"ofis", where:"Section 5.3 “Information Security and Risk Management Strategies”"}],
   sources:[
    {t:"US Cyber Safety Review Board (2022), Review of the December 2021 Log4j Event", url:"https://www.cisa.gov/sites/default/files/publications/CSRB-Report-on-Log4-July-11-2022_508.pdf"},
    {t:"CISA, Software Bill of Materials (SBOM)", url:"https://www.cisa.gov/sbom"}
   ],
   checked:"2026-12"
  },
  {
   id:"it-incident-planning",
   title:"Incident plans and practice emergencies",
   aka:["incident response plan", "tabletop exercise", "first hour", "containment", "emergency plan for IT", "cyber drill"],
   tags:["security", "work", "planning"],
   summary:"One printed page for the first hour of an attack or a failure, and a friendly way to practice it before you need it.",
   levels:{
    starter:[
     "When the computers stop, people can’t look up what to do on a computer. So a small organization needs **one printed page** that answers seven questions:",
     {
      ol:["When do we use this?", "What do we do in the first 15 minutes?", "Who decides?", "How do we talk to each other?", "How do we keep working?", "What do we tell people?", "How do we get back?"]
     },
     "The most useful first step is usually small: pull out the network cable, or turn off Wi-Fi, and leave the computer on. Then call the person on the page.",
     "A plan becomes useful with practice, like a fire drill. Sit together with coffee and imagine a problem. Ask, “What do we do now?” Nobody touches a real system.",
     {key:"Give people permission to act before the emergency. During it, there is no time to ask."}
    ],
    builder:[
     {h:"Lines that work"},
     {
      table:[
       ["Vague", "Usable"],
       ["Inform management", "Call the director. No answer in 5 minutes? Call the finance officer"],
       ["Isolate systems", "Unplug the two red cables in the basement"],
       ["Communicate clearly", "The director writes within 2 hours, and again at 6 p.m."],
       ["Restore quickly", "Restore only onto clean machines, after the experts say yes"]
      ]
     },
     {h:"A first message in four parts"},
     "What happened · what it means for you today · what we’re doing · when you’ll hear more. Say what you don’t know. Never write “Your data is safe” before someone has checked.",
     {h:"A practice in one hour"},
     {
      ol:[
       "Choose one ordinary problem and take away one thing that everyone relies on, such as the expert or the phone system.",
       "Write three to five cards. Each card has a time, a situation and a decision.",
       "Play. One person keeps a log with times.",
       "Talk for 15 minutes. What went well? Where did we have to guess?",
       "Write down one or two changes, each with a person and a date."
      ]
     },
     {h:"The log"},
     "Short lines are enough: “8:46 Both red cables unplugged (IT support).” Write facts, not guesses about the cause. Experts, police and your own report will need it ([[incident-report|incident report]])."
    ],
    pro:[
     {h:"Order of work"},
     "CISA’s #StopRansomware Guide starts with finding and isolating the affected systems. It advises coordination by phone or another separate channel, because intruders may read email. It says to power a device down only if it can’t be disconnected, since this destroys evidence in memory. Then come triage by importance, a look for earlier signs of the break-in, notification, cleaning, and only then recovery from offline, encrypted backups.",
     {h:"Decisions to make on a calm day"},
     {
      list:[
       "Who may disconnect a building, close a service or call outside experts, at any hour?",
       "Which services return first, and how long can each one be missing?",
       "What is the position on ransom? Who would be asked, including the police, a lawyer and the insurer?",
       "Which authorities, customers and partners must be told, and by when? Under Article 33 of the GDPR, a personal data breach goes to the supervisory authority within 72 hours where feasible, unless it is unlikely to be a risk to people."
      ]
     },
     {h:"Three public cases"},
     {
      table:[
       ["Case", "What it teaches"],
       ["Ireland’s health service, 2021", "Signs were seen in several places before May 14, but no full investigation began. Someone needs the job of putting the signs together"],
       ["Norsk Hydro, 2019", "Backups outside the normal network, manual routines and open information carried the company through weeks of repair"],
       ["Colonial Pipeline, 2021", "A supervisor could stop the pipeline within about an hour, because everyone had stop-work authority"]
      ]
     },
     {h:"Current guidance"},
     "NIST SP 800-61 Revision 3 (April 2025) treats incident response as a part of daily risk management, not a separate project. Teams use what they learn as soon as they learn it.",
     {h:"Practice that teaches"},
     "A discussion exercise tests decisions and roles. A functional exercise tests real tools, for example a restore. Do both. If each exercise ends perfectly, make it harder: remove the key person, add a journalist, or give two instructions that don’t agree."
    ]
   },
   related:["it-when-a-system-stops", "ransomware", "incident-response", "restore-test", "it-six-security-jobs", "short-reports"],
   read:[{book:"ofis", where:"Section 5.3 “Information Security and Risk Management Strategies”"}, {book:"ics", where:"Section 14.3 “Governing the Use of Cyber Resources”"}],
   sources:[
    {t:"CISA, FBI, NSA and MS-ISAC, #StopRansomware Guide", url:"https://www.cisa.gov/stopransomware/ransomware-guide"},
    {t:"NIST (2025), SP 800-61 Rev. 3, Incident Response Recommendations and Considerations", url:"https://csrc.nist.gov/pubs/sp/800/61/r3/final"},
    {t:"UK National Cyber Security Centre, Exercise in a Box", url:"https://www.ncsc.gov.uk/section/exercise-in-a-box/overview"}
   ],
   checked:"2026-12"
  }
 ],
 terms:[
  {
   id:"it-invoice-fraud",
   term:"Invoice fraud",
   def:"A false request that sends a real payment to the attacker’s bank account. When it comes by email, it is often called business email compromise.",
   codex:"it-phishing-at-work"
  },
  {
   id:"it-callback-check",
   term:"Callback check",
   def:"Calling someone on a number you already have, to confirm a request that came another way, such as new bank details.",
   codex:"it-phishing-at-work"
  },
  {
   id:"it-risk-score",
   term:"Risk score",
   def:"A simple number for comparing problems: how likely it is, multiplied by how bad it would be. It helps people choose what to fix first.",
   codex:"it-six-security-jobs"
  },
  {
   id:"it-impact-rating",
   term:"Impact rating",
   def:"Low, medium or high: how bad it would be if a system’s information were seen by the wrong people, were wrong, or couldn’t be used.",
   codex:"cia-triad"
  },
  {
   id:"it-csf",
   term:"NIST Cybersecurity Framework (CSF)",
   def:"A free guide from the US standards institute NIST. It sorts all security work into six jobs: govern, identify, protect, detect, respond and recover.",
   codex:"it-six-security-jobs"
  },
  {
   id:"it-blame-free-reporting",
   term:"Blame-free reporting",
   def:"A rule that people can report a mistake without being punished for it, so that they report quickly and the team can act.",
   codex:"it-phishing-at-work"
  },
  {
   id:"it-least-privilege",
   term:"Least privilege",
   def:"Giving each person or program only the rights that the job needs, and only for as long as it needs them.",
   codex:"it-least-privilege-zero-trust"
  },
  {
   id:"it-privileged-account",
   term:"Privileged account (admin account)",
   def:"An account that can change systems or other people’s rights. It should be used only for that work.",
   codex:"it-least-privilege-zero-trust"
  },
  {
   id:"it-zero-trust",
   term:"Zero trust",
   def:"A way to plan security in which being inside the building or network is no proof. Each request is checked: who, with what device, and for what.",
   codex:"it-least-privilege-zero-trust"
  },
  {
   id:"it-segmentation",
   term:"Segmentation",
   def:"Dividing a network into groups with a guard between them, so that a problem in one group can’t easily reach the others.",
   codex:"it-least-privilege-zero-trust"
  },
  {id:"it-dwell-time", term:"Dwell time", def:"The time between a break-in and the moment someone discovers it.", codex:"it-incident-planning"},
  {id:"it-containment", term:"Containment", def:"Limiting a problem so that it can’t spread, for example by disconnecting a computer from the network.", codex:"it-incident-planning"},
  {
   id:"it-software-supply-chain",
   term:"Software supply chain",
   def:"All the people, companies and ready-made parts between the first author of a piece of code and the person who uses the finished program.",
   codex:"it-supplier-risk"
  },
  {id:"it-sbom", term:"Software bill of materials (SBOM)", def:"A list of the parts inside a program, with their version numbers, like the ingredients on a food label.", codex:"it-supplier-risk"},
  {
   id:"it-incident-plan",
   term:"Incident plan",
   def:"A short plan for the first hours of an attack or failure: first steps, who decides, how to talk, how to keep working and how to get back.",
   codex:"it-incident-planning"
  },
  {
   id:"it-tabletop-exercise",
   term:"Tabletop exercise",
   def:"An exercise in which a team imagines an emergency, talks through it and makes decisions. No real system is touched.",
   codex:"it-incident-planning"
  }
 ]
});
