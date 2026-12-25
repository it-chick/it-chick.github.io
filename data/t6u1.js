/* How Modern IT Works · Unit 1 · IT in a real organization */
ICA.addUnit({
  id:"t6u1",
  track:"t6",
  n:1,
  title:"IT in a real organization",
  icon:"🏢",
  blurb:"Think of a place you know well: your workplace, your school or your club. Learn what an IT department looks after there, how the systems fit together, and what to do on the day one of them stops.",
  goals:[
    "List what an IT department looks after, including the parts nobody can touch",
    "Find which part of a system failed: hardware, software, data, people or process",
    "Explain accounts, roles and permissions, and what happens to them when people join, move or leave",
    "Compare building, buying and subscribing by cost, control and the way out",
    "Draw a map of an organization’s systems, and plan for a day without one of them"
  ],
  read:[
    {
      book:"ofis",
      where:"Chapter 1, Section 1.1 “Introduction to Information Systems”",
      note:"A college textbook’s view of the same subject: hardware, software, data, people and procedures."
    }
  ],
  checkpoint:["t6u1-q02", "t6u1-q05", "t6u1-q08", "t6u1-q11", "t6u1-q14", "t6u1-q18", "t6u1-q21", "t6u1-q23", "t6u1-q27", "t6u1-q30", "t6u1-q34", "t6u1-q41"],
  cpBank:[
    {
      id:"t6u1-cp01",
      lesson:"t6u1-l1",
      level:1,
      q:"A choir’s website is online, its computers work, and its asset list has 20 lines. All of them are machines. Which kind of thing is most clearly missing?",
      options:[
        {t:"The size and the weight of each machine", why:"Hardly anyone ever needs to know how big or heavy a machine is."},
        {t:"Machines that belong to the singers", why:"The singers’ own machines don’t belong to the choir, so they don’t go on its list."},
        {t:"Accounts, contracts and web addresses", ok:true, why:"The choir’s website alone needs an account, a contract and a web address, and none of them are on the list."},
        {t:"Machines that the choir may buy next year", why:"An asset list shows what the choir has now. It isn’t a shopping plan."}
      ]
    },
    {
      id:"t6u1-cp02",
      lesson:"t6u1-l4",
      level:1,
      q:"In a zoo’s system, “Animal keeper” can write feeding notes. What is “Animal keeper” in this sentence?",
      options:[
        {t:"A role, held by several people", ok:true, why:"“Animal keeper” is a job that several people do, and they all get the same permissions."},
        {t:"A permission, held by one role", why:"The permission in this sentence is “can write feeding notes.”"},
        {t:"An account, held by one person", why:"An account belongs to one person and would have that person’s name."},
        {t:"A directory, held by the IT team", why:"A directory is the whole list of accounts, not one entry in it."}
      ]
    },
    {
      id:"t6u1-cp03",
      lesson:"t6u1-l7",
      level:1,
      q:"A bakery’s oven, lights and card reader all stop in the same second. What should you look for first?",
      options:[
        {t:"Three separate faults, one in each machine", why:"Three faults are possible, but it’s very unlikely that they’d all happen in the same second."},
        {t:"A person who pressed three wrong buttons", why:"The story doesn’t mention anyone pressing buttons, and looking for someone to blame isn’t a good first step."},
        {t:"A new version of the card reader’s program", why:"A new version of that program could stop the card reader, but it couldn’t stop the lights."},
        {t:"One thing that all three of them depend on", ok:true, why:"The oven, the lights and the card reader all need electricity, so check that first."}
      ]
    },
    {
      id:"t6u1-cp04",
      lesson:"t6u1-l2",
      level:2,
      q:"A museum’s audio guide tells visitors that Room 6 shows coins. The coins moved to Room 9 in May. The guide’s program and devices work perfectly. What should be repaired?",
      options:[
        {t:"The devices, since visitors hear the wrong room", why:"The devices play the information that they were given, so they’re working."},
        {t:"The data, and the process for changing it when things move", ok:true, why:"The room number in the guide is old, because nobody had the job of changing it when the coins moved."},
        {t:"The program, since it should know where the coins are kept now", why:"A program only knows what someone enters. Nobody told it that the coins had moved."},
        {t:"The visitors’ habits, since they could read the signs", why:"The visitors listened to the guide, as they should. They did nothing wrong."}
      ]
    },
    {
      id:"t6u1-cp05",
      lesson:"t6u1-l3",
      level:2,
      q:"At 7:50 a.m., nobody at a school can open email, grades or the library program. The school’s public website opens normally on the same computers. What is the best message to IT?",
      options:[
        {
          t:"“The website works. Email, grades and library refuse our sign-in since 7:50.”",
          ok:true,
          why:"This message says what fails, what works and when it started. IT can see from it that the directory may be the problem."
        },
        {
          t:"“The library program is broken again. Please repair it before the first lesson.”",
          why:"This message names only one of the three problems, so IT may look in the wrong place."
        },
        {t:"“We think that the internet is down, because we can’t open anything today.”", why:"The school’s website opens, so the internet connection works."},
        {t:"“Three programs need an update. Could you install them during the lunch break?”", why:"The message guesses at a cause. It doesn’t describe what is happening."}
      ]
    },
    {
      id:"t6u1-cp06",
      lesson:"t6u1-l5",
      level:2,
      q:"An employee moves from the ticket office of a theater to its costume room. He will help the ticket office on two more Saturdays. What should the theater do?",
      options:[
        {t:"Remove the ticket access today, since he has a new job", why:"If the theater removes the ticket access today, he can’t help on the two Saturdays."},
        {t:"Give him the costume access after the two Saturdays", why:"He’s starting his new job now, so he needs the costume access now."},
        {t:"Add the costume access, and end the ticket access after the second Saturday", ok:true, why:"He has both kinds of access for a short time only. There’s a reason for it and a date when it ends."},
        {t:"Keep both kinds of access, since theaters are often short of staff in the evenings", why:"If people keep access “just in case,” they collect more and more of it. This is how access creep starts."}
      ]
    },
    {
      id:"t6u1-cp07",
      lesson:"t6u1-l6",
      level:2,
      q:"A choir compares two programs for four years. **A:** no start fee, $25 a month. **B:** $700 at the start, $100 a year. Which statement is right?",
      options:[
        {t:"A costs $100 in total, so it is much cheaper", why:"You calculated 25 × 4, which is only four months. Four years are 48 months."},
        {t:"B costs $800 in total, so it is $400 cheaper", why:"You counted the yearly cost only once, but the choir pays it four times."},
        {t:"Both cost the same over the four years", why:"The totals are different. Over four years, A costs $1,200 and B costs $1,100."},
        {t:"B costs $1,100 in total, so it is $100 cheaper", ok:true, why:"A costs 25 × 48 = $1,200. B costs 700 + 4 × 100 = $1,100, so B is $100 cheaper."}
      ]
    },
    {
      id:"t6u1-cp08",
      lesson:"t6u1-l4",
      level:2,
      q:"A pet clinic’s cleaner needs the room plan for the evening. The plan is in a program that also shows owners’ addresses. What is the best solution?",
      options:[
        {t:"Give the cleaner a sign-in with full access for the evenings", why:"The cleaner only needs the room plan, and full access gives far more than that."},
        {t:"Give the cleaner a role that can see the room plan only", ok:true, why:"The cleaner can do the work, and the owners’ addresses stay private."},
        {t:"Let the cleaner use the receptionist’s account after 6:00 p.m.", why:"If two people use one account, nobody can tell who did what."},
        {t:"Tell the cleaner to guess which rooms are free in the evening", why:"The cleaner really needs this information, and guessing would cause new problems."}
      ]
    },
    {
      id:"t6u1-cp09",
      lesson:"t6u1-l5",
      level:3,
      q:"A sports club’s only web address is paid for by the secretary’s private card. The secretary is moving abroad next month. The club’s IT helper wants to disable the secretary’s account on the last day. What is still missing?",
      options:[
        {t:"Nothing, since a disabled account can’t do any harm", why:"Disabling the account makes it safe, but the web address still depends on the secretary’s card."},
        {t:"A longer password for the secretary’s account until then", why:"A longer password doesn’t change who pays for the web address."},
        {
          t:"A new payer and a new contact for the web address",
          ok:true,
          why:"The secretary pays for the web address, so somebody else has to take over before the move. A leaver’s checklist should include assets like this, which nobody can touch."
        },
        {t:"A second web address, in case the first one is blocked", why:"A second address costs money, and the club could still lose the first one."}
      ]
    },
    {
      id:"t6u1-cp10",
      lesson:"t6u1-l7",
      level:3,
      q:"A small hotel moves its bookings from a paper book to an online program. The owner wants to throw the book away. Which advice is the most useful?",
      options:[
        {t:"Keep writing every booking in both places from now on", why:"With two official places, the book and the program will soon say different things."},
        {t:"Go back to the book, since paper never has an outage", why:"A paper book can get lost or wet, and guests can’t use it to book online."},
        {t:"Throw it away, since the supplier promises a safe service", why:"Even a good supplier can have a bad day, and then the hotel would have nothing to work with."},
        {
          t:"Print tomorrow’s guest list each evening, and keep blank forms",
          ok:true,
          why:"The program is the one official place for bookings. With the printed list and the blank forms, the hotel can go on by hand if the program stops."
        }
      ]
    },
    {
      id:"t6u1-cp11",
      lesson:"t6u1-l6",
      level:3,
      q:"A museum’s program for its collection was written by one employee, an archivist. She retires in a year. The program works well. What should the museum do first?",
      options:[
        {
          t:"Write down how it works, and train a second person this year",
          ok:true,
          why:"Only the archivist knows the program, so she’s a single point of failure. The museum has a year to change that, and this is enough time."
        },
        {t:"Wait, because a program that works well doesn’t need any attention", why:"The program works now, but when the archivist has gone, nobody will be able to repair it."},
        {t:"Ask her to work for free after she retires, whenever something breaks", why:"It wouldn’t be fair to her, and she may be ill or away when something breaks."},
        {t:"Turn off the program today, since programs made by one person are unsafe", why:"The program works well. If the museum turns it off, its work stops for no reason."}
      ]
    },
    {
      id:"t6u1-cp12",
      lesson:"t6u1-l2",
      level:3,
      q:"A clinic wants fewer missed appointments. It buys new tablets for the front desk. After three months, nothing has changed. A nurse says, “Nobody has had the job of sending reminders since June.” What does this show?",
      options:[
        {t:"The tablets were too cheap to make a difference", why:"Reminders weren’t sent because nobody had that job. The price of the tablets didn’t change this."},
        {t:"The clinic changed the hardware, but the process had failed", ok:true, why:"The clinic needed a person whose job was to send the reminders, and new tablets couldn’t replace that."},
        {t:"Patients pay no attention to reminders of any kind from a clinic", why:"No reminders have been sent since June, so we can’t know how patients would react to them."},
        {t:"The nurse should have sent all of the reminders herself", why:"Nobody gave the nurse that job, and blaming her won’t get the reminders sent."}
      ]
    }
  ],
  lessons:[
    {
      id:"t6u1-l1",
      title:"What an IT department looks after",
      minutes:50,
      goals:[
        "Name the four groups of things that an IT department looks after",
        "Explain the difference between support, upkeep and change",
        "Make a short asset list for a small place",
        "Say what IT does **not** own, and who to ask instead"
      ],
      hook:{
        q:"Make a quick list in your head: everything that the IT person at your workplace, school or club looks after. The UK’s National Cyber Security Centre says that organizations should keep such a list. How far does its list go?",
        options:["Computers, phones and printers", "Devices, and the programs on them", "Even accounts and web addresses"],
        answer:2,
        reveal:"**Even accounts and web addresses.** The Centre also counts information, online services and certificates. You can’t touch any of these, so they are easy to forget. In this lesson you’ll make a list of your own, and see how one forgotten date can stop a healthy office."
      },
      learn:[
        {
          h:"Take a walk through a place you know",
          body:[
            {lead:"Think of a place where you work, study or meet other people. What would stop if its technology stopped?"},
            "You don’t need to know anything about IT to answer. If you have ever asked, “Is it broken, or is it me?”, you’re ready.",
            "Now walk through the building in your mind. At the entrance, there may be a door that opens with a card. On the front desk, there is a computer, a phone and a printer. If there is a café, it has a cash register and a card reader. Somewhere in a cupboard, a box with small green lights connects all of them.",
            "Your list may end about here: *computers, printers, Wi-Fi*. So ask a second question. What would people miss if it stopped? The teachers would miss the class lists. The café would miss its supplier’s website. Everybody would miss email.",
            "None of those three is a machine in the room. The list is getting longer, and its most surprising lines are still to come.",
            "Keep your place in mind. You’ll come back to it at the end of every lesson in this unit, and in lesson 7 you’ll draw a map of it."
          ]
        },
        {
          h:"Four groups, one caretaker",
          body:[
            "Think of the person who looks after an apartment building. Residents notice the elevator. The caretaker also thinks about the water pipes, the keys, the insurance and the date of the next fire check.",
            "An IT department is a caretaker for information and for the technology that carries it. The things it looks after are called **[[it-asset|assets]]**. An asset is anything that has value for the organization, so an asset can be a laptop, a program or a list of customers.",
            "Assets fall into four groups. Imagine a community center with three buildings and 24 staff. Its full list has 184 lines.",
            {
              table:[
                ["Group", "In the example", "If nobody looks after it"],
                ["**Devices**", "78: computers, phones, tablets, printers, café cash registers", "They fail on a busy day, and nobody has a spare."],
                ["**Network and building**", "30: network boxes, two servers (computers that work for other computers) in the basement, nine door readers", "Everything looks fine, but nothing can connect."],
                ["**Programs and accounts**", "64: 17 programs and online services, 47 accounts", "People can’t sign in, or the wrong people still can."],
                ["**Contracts and names**", "12: licenses (the right to use a program), support contracts, web addresses", "Something stops on a date that nobody remembered."]
              ]
            },
            "Look at the last two groups. You can’t photograph them, and most visitors never think about them. They are 76 of the 184 lines. How many lines like that did you have in your head?"
          ]
        },
        {
          h:"Three kinds of work",
          body:[
            "Most people meet IT on a bad day: a screen is black, or a password doesn’t work. So they think that IT means repairs. Repairs are one kind of work out of three.",
            {
              fig:"<svg viewBox=\"0 0 340 300\"><defs><marker id=\"t6u1f1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"20\" y=\"10\" width=\"300\" height=\"62\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"37\" text-anchor=\"middle\">Support</text><text class=\"s\" x=\"170\" y=\"54\" text-anchor=\"middle\">“I can’t print.” “I can’t sign in.”</text><text class=\"s\" x=\"170\" y=\"92\" text-anchor=\"middle\">what most people see</text><path class=\"d-soft\" d=\"M10 104 H330\" stroke-width=\"2\" fill=\"none\"/><text class=\"s\" x=\"170\" y=\"122\" text-anchor=\"middle\">what most people don’t see</text><rect class=\"d-sage\" x=\"20\" y=\"134\" width=\"300\" height=\"62\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"161\" text-anchor=\"middle\">Upkeep</text><text class=\"s\" x=\"170\" y=\"178\" text-anchor=\"middle\">updates, backups, renewals, spare parts</text><rect class=\"d-lup\" x=\"20\" y=\"212\" width=\"300\" height=\"62\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"239\" text-anchor=\"middle\">Change</text><text class=\"s\" x=\"170\" y=\"256\" text-anchor=\"middle\">a new system, a move, a new building</text><text class=\"s\" x=\"170\" y=\"293\" text-anchor=\"middle\">less upkeep now means more support later</text></svg>",
              alt:"Three boxes. Support, such as “I can’t print,” is above a line: it is what most people see. Upkeep, such as updates, backups and renewals, and change, such as a new system or a move, are below the line. Less upkeep now means more support later.",
              cap:"The middle box decides how busy the top box will be."
            },
            {
              list:[
                "**Support** helps one person now. A teacher can’t open the class list, and the class starts in ten minutes.",
                "**Upkeep** keeps things working before they fail. Somebody installs updates in the evening, and tests that the backups, the spare copies of the files, can be read.",
                "**Change** brings in something new or moves something old. An office moves its email from a machine in the basement to an online service, for example."
              ]
            },
            "When support is very busy, upkeep waits. Then more things break, and support gets busier still. A good week in IT is often a week in which nobody noticed anything."
          ]
        },
        {
          h:"You can’t look after what you don’t know about",
          body:[
            "The UK’s National Cyber Security Centre tells organizations to keep an accurate record of their assets. Its reason is short: things you know about are far easier to protect. The record is called an **[[it-asset-list|asset list]]**, or an inventory. For example, these four lines could come from a community center’s list.",
            {
              table:[
                ["What", "Where", "Who depends on it", "Date to remember"],
                ["Café register 1", "Café", "Café team", "Support contract ends June 30"],
                ["Classroom laptops, 12", "Classroom building, cupboard", "Teachers", "No updates after October"],
                ["Booking system", "Online", "Front desk, teachers", "Renews September 1"],
                ["The center’s web address", "Online", "Everybody", "**Renews February 3**"]
              ]
            },
            "The last line is the one to worry about. A web address is rented, usually by the year. Now suppose that the reminder emails go to someone who left two years ago. Last year, a coworker happened to remember the date. This year, nobody does, and the rent runs out.",
            "After that, the website and every email address with the same name could stop working. No machine would be broken, so checking the machines would find nothing. The repair is easy if it comes in time: renew the address, and send the reminders to a shared mailbox that two people read.",
            {key:"A useful asset list has four columns: what it is, where it is, who depends on it, and which date matters."}
          ]
        },
        {
          h:"Your turn 1: the café",
          body:[
            {h:"Your turn 1"},
            "Imagine that you visit a café to make its asset list. You write this in your notebook.",
            {
              ex:"Two cash registers. One small card reader for payments, rented from a payment company. A tablet on the wall that shows the menu. The staff play music from the manager’s own phone. Everyone signs in to the registers as “cafe.” Food orders go to a supplier’s website, and only the manager has the password.",
              label:"Example: notes from a café"
            },
            "On paper, make a list with the four columns: *what, where, who depends on it, date or question.* Include at least one line that you can’t touch. Then mark the line that worries you most. A model is at the start of the next part."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["What", "Where", "Who depends on it", "Date or question"],
                ["Cash registers, 2", "Counter", "Café team, customers", "When does support end?"],
                ["Card reader", "Counter, rented", "Anyone who pays by card", "When does the rental end? Who do we call?"],
                ["Menu tablet", "Wall", "Customers", "Does it still get updates?"],
                ["Register account “cafe”", "In the registers", "Café team", "Who knows the password?"],
                ["Supplier account", "Supplier’s website", "Café team", "What if the manager is ill?"]
              ]
            },
            "The supplier account is probably the most worrying line. It costs nothing and it isn’t broken. But if the manager is away, the café can’t order food. The manager’s phone doesn’t go on the list, because it is private.",
            "Did you find other questions? Good. An asset list is never finished for long. The questions it raises are worth as much as the list."
          ]
        },
        {
          h:"What IT looks after, and what it doesn’t own",
          body:[
            "A caretaker holds the keys to your apartment, but doesn’t choose your furniture. IT work is similar. The department looks after the systems. Other people own the information in them and decide what is right. Here is how it might look at a community center.",
            {
              table:[
                ["Question", "Who usually decides"],
                ["Is this class canceled?", "The class organizer. IT only makes sure that the page can be changed."],
                ["Is this person still on the staff?", "The person who keeps the staff list, often in finance or personnel"],
                ["Which volunteers help on Saturday?", "The person who runs volunteers and events"],
                ["Can we spend $900 on new tablets?", "The director"],
                ["Why is the online booking system slow for all its customers?", "The company that makes it"],
                ["What does a patient’s record say?", "The health service. A nurse may use its system in your building, but your IT team never sees the records."]
              ]
            },
            "This matters when you ask for help. “The system says that my class is full” may be a question for the organizer, not for IT. Asking the right person first saves everybody a day.",
            "The size of the department varies a lot. A shop may have one person who is “good with computers” and an outside company to call. A hospital may have hundreds of IT staff. The four groups and the three kinds of work are the same."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**At work.** The sticker with a number on your laptop is its line in an asset list.",
                "**At a club or a family business.** Someone paid for the website once. Do you know who gets the reminder?",
                "**At home.** You are the IT department. Your list may have a router, a photo account and a tablet that no longer gets updates.",
                "**In the news.** “The site went down because a certificate or a domain expired” means that a date was on nobody’s list."
              ]
            },
            {h:"Common mistakes"},
            {
              table:[
                ["Mistake", "Better"],
                ["“IT is the people who fix computers.”", "Repairs are one kind of work. Upkeep and change take time too."],
                ["Listing only what you can touch", "Add accounts, contracts and web addresses."],
                ["Sending every reminder to one person", "Use a shared mailbox, and name two people."],
                ["“It works, so we can forget it.”", "Write down who depends on it, and until when."]
              ]
            },
            {h:"Key terms"},
            {terms:["it-asset", "it-asset-list", "server", "domain-name"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u1-l1-x1",
          after:2,
          type:"sort",
          q:"An IT assistant’s week has six jobs in it. Sort them by the kind of work.",
          buckets:["Support", "Upkeep", "Change"],
          items:[
            {t:"Helping a teacher open a file before her class", b:0, why:"One person has a problem now, and the assistant helps her. This kind of work is support."},
            {t:"Installing this month’s updates in the evening", b:1, why:"Nobody has asked for the updates, but they prevent problems later."},
            {t:"Planning Wi-Fi for a room that isn’t built yet", b:2, why:"The room is new, so the assistant is preparing for something that doesn’t exist yet."},
            {t:"Testing that last night’s backup can be read", b:1, why:"The assistant tests the backup before anyone needs it, so it will work on a bad day."},
            {t:"Finding out why one printer prints blank pages", b:0, why:"The printer has stopped working for somebody, and the assistant looks for the reason."},
            {t:"Moving the photo archive to a new online service", b:2, why:"The new service replaces an old system."}
          ]
        },
        {
          id:"t6u1-l1-x2",
          after:3,
          type:"mcq",
          q:"A youth club’s website and email both stop on the same morning. All its computers work, and the internet connection is fine. What should somebody check first?",
          options:[
            {
              t:"Whether the club’s computers need a new antivirus program",
              why:"The computers work. An antivirus program on them wouldn’t stop the website for people everywhere."
            },
            {
              t:"Whether the club’s web address was renewed on time",
              ok:true,
              why:"The website and the email share one web address. If it runs out, both can stop although every machine is fine."
            },
            {t:"Whether somebody has changed the Wi-Fi password", why:"The internet connection is fine, and the website doesn’t depend on the club’s Wi-Fi."},
            {t:"Whether the website has too many pictures on it", why:"Too many pictures can make a page slow, but they don’t stop email."}
          ]
        },
        {
          id:"t6u1-l1-x3",
          after:3,
          type:"spot",
          q:"These are lines from the asset list of a small dance school. Tap the parts that show **a risk that nobody is looking after**.",
          ask:"shows a risk nobody is looking after",
          parts:[
            "Laptop, front desk. ",
            {t:"Bought last year, gets updates.", flag:false, why:"This machine is quite new and gets updates, so there’s no risk here."},
            " Music account. ",
            {t:"Only a former teacher knows the password, and he left in May.", flag:true, why:"The school depends on an account that it can’t open anymore."},
            " Web address. ",
            {t:"Renews March 1; reminders go to the shared mailbox.", flag:false, why:"This line is good. It has a date, and more than one person reads the reminders."},
            " Card reader. ",
            {t:"Rented; the number to call is on the wall.", flag:false, why:"If this machine fails, everyone can see whom to call."},
            " Studio computer. ",
            {
              t:"No updates since 2023; the door to it is never locked.",
              flag:true,
              why:"This computer is old, it gets no more fixes and anyone can walk in and use it. Somebody should be responsible for it."
            }
          ]
        },
        {
          id:"t6u1-l1-x4",
          after:6,
          type:"match",
          q:"Match each question from a community center with the person or group who can answer it.",
          pairs:[
            ["The projector in Room 4 has no picture", "IT", "The projector is a device, and IT looks after devices."],
            ["Is this teacher still on the staff?", "The person who keeps the staff list", "IT uses the staff list, but it doesn’t decide who is on it."],
            ["May we spend $900?", "The director", "This question is about money, not about technology, so the director decides."],
            ["Is Thursday’s pottery class canceled?", "The class organizer", "The system only shows whether the class is canceled. The organizer makes the decision."],
            ["Why is the online booking system slow for all its customers?", "The company that makes it", "The center rents the system, so the supplier has to repair it."]
          ]
        },
        {
          id:"t6u1-l1-x5",
          after:2,
          type:"mcq",
          q:"For six months, a small college stops all upkeep so that its two IT people can answer requests faster. What will most likely happen?",
          options:[
            {t:"Requests will fall, because people get their answers sooner", why:"Fast answers are nice, but old machines will still fail without upkeep."},
            {t:"Nothing will change, because upkeep is invisible work", why:"You don’t notice upkeep because it prevents problems. When it stops, you’ll notice the problems."},
            {t:"Requests will rise, because more things will start to fail", ok:true, why:"Without upkeep, updates are missed and nobody reads the warnings. Later, these things come back as repairs."},
            {t:"Costs will fall for good, because fewer hours are needed", why:"The college will need the hours later for repairs, often at a worse time."}
          ]
        },
        {
          id:"t6u1-l1-x6",
          after:6,
          type:"explain",
          q:"A friend says, “Nothing broke this month, so what do we pay the IT person for?” Answer kindly, with one example.",
          model:"It may be a quiet month because of the work, not in spite of it. The IT person installs updates, tests the backups and renews things before their dates. For example, a web address has to be renewed every year, or the website and the email can stop. If nobody does that work, you save a little money now and get a bad day later.",
          points:["Says that upkeep prevents problems", "Gives one concrete example", "Stays friendly"],
          size:"3–4 sentences"
        }
      ],
      apply:{
        intro:"Choose a small place that you know: a shop, a club, a clinic, a school, or your home. Use no private details. You’ll add to this list in the next lessons, and in lesson 7 it becomes a map.",
        tasks:[
          {
            t:"Start an asset list",
            how:[
              "Write ten lines. At least four must be things you can’t touch: programs, accounts, contracts or web addresses.",
              "Use four columns: what, where, who depends on it, date or question.",
              "If you don’t know something, write a question mark. A question mark is useful information."
            ],
            write:"1. What… where… who depends on it… date or question…"
          },
          {
            t:"Find the line that worries you",
            how:[
              "Look for a line that depends on one person, or on a date that nobody has written down.",
              "Write one sentence: what could happen, and who should know about it."
            ],
            write:"The line that worries me is… because…"
          }
        ],
        proof:"A list of ten assets with four columns, and one sentence about the line that most needs a person."
      },
      read:[
        {
          book:"ofis",
          where:"Chapter 1, Section 1.1 “Introduction to Information Systems”",
          note:"What information systems are for, and the kinds of work around them."
        }
      ],
      sources:[
        {t:"UK National Cyber Security Centre: Asset management (guidance)", url:"https://www.ncsc.gov.uk/guidance/asset-management"},
        {
          t:"OpenStax, Foundations of Information Systems (2025), Section 1.1",
          url:"https://openstax.org/books/foundations-information-systems/pages/1-1-introduction-to-information-systems"
        },
        {
          t:"ICANN: FAQs for registrants, domain name renewals and expiration",
          url:"https://www.icann.org/resources/pages/domain-name-renewal-expiration-faqs-2018-12-07-en"
        }
      ]
    },
    {
      id:"t6u1-l2",
      title:"Hardware, software, data, people and process",
      minutes:50,
      goals:[
        "Name the five parts of any information system",
        "Use the five parts to find where a problem started",
        "Explain what a workaround is, and what it costs",
        "Write a one-line process that somebody else can follow"
      ],
      hook:{
        q:"In March 2010, the public health service of Queensland, Australia, started to use a new payroll system. The computers were on, and the program ran. How many employees were needed to handle the data for each two-week pay?",
        options:["About 10", "About 100", "About 1,000"],
        answer:2,
        reveal:"**About 1,000**, according to the official inquiry three years later. A computer system is more than computers and programs. This lesson gives you the other three parts, and a quick way to find the one that failed."
      },
      learn:[
        {
          h:"The payroll that needed a thousand people",
          body:[
            {lead:"On March 14, 2010, after ten attempts that were stopped, Queensland Health switched on a new payroll system."},
            "There was a good reason to hurry. The old system was near the end of its life. Its maker had stopped supporting it in the middle of 2008. The new one had to pay doctors, nurses, cleaners and many others, every two weeks.",
            "It did not perform as it should. It couldn’t be trusted to calculate everyone’s pay correctly, and staff went through a time of hardship and worry. To get everyone paid, about 1,000 employees were needed to process the data for each pay.",
            "In 2013, a public inquiry published its report. It estimated the cost at about 1.2 billion Australian dollars over the next eight years. It put the case among the worst failures in public administration in Australia, and said that it may be the worst.",
            "Who was responsible? The report criticized both sides. IBM, the main contractor, should not have been chosen, it said, and some of its employees behaved badly while the company was trying to win the contract. The state government had chosen in a hurry, and managed the project and the public’s money poorly. The machines are a small part of the story."
          ]
        },
        {
          h:"Five parts, one system",
          body:[
            "An **[[it-information-system|information system]]** is a set of parts that work together to collect information, keep it and get it to the people who need it. Textbooks usually name five parts. A café kitchen has the same five, and so does the front desk of a place with evening classes.",
            {
              table:[
                ["Part", "In a kitchen", "At a front desk"],
                ["**Hardware**: the machines", "Oven, fridge", "Laptop, printer, network boxes"],
                ["**Software**: the instructions the machines follow", "The oven’s built-in programs", "The booking system, the web browser"],
                ["**Data**: the facts", "Today’s orders", "Names, class times, room numbers"],
                ["**People**: everyone who uses it or runs it", "The cook, the waiter", "Front desk team, teachers, IT"],
                ["**Process**: who does what, and when", "“Soup first. Allergies go on a red card.”", "“Print class lists at 5:00 p.m.”"]
              ]
            },
            "A new oven doesn’t help a kitchen where nobody writes down the allergies. In the same way, a new laptop doesn’t help a front desk where nobody prints the list.",
            "IT people sometimes say *technology* for the first two parts. The other three are where many good projects go wrong."
          ]
        },
        {
          h:"Follow one class list",
          body:[
            "Imagine a teacher who needs a list of names when an evening class begins. Follow how the list gets to the classroom.",
            {
              fig:"<svg viewBox=\"0 0 340 372\"><defs><marker id=\"t6u1f2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"20\" y=\"8\" width=\"300\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\">People</text><text class=\"s\" x=\"170\" y=\"47\" text-anchor=\"middle\">the front desk types a new booking</text><path class=\"d-ink\" d=\"M170 60 V74\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f2)\"/><rect class=\"d-gold\" x=\"20\" y=\"76\" width=\"300\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"98\" text-anchor=\"middle\">Hardware</text><text class=\"s\" x=\"170\" y=\"115\" text-anchor=\"middle\">a laptop and the network carry it</text><path class=\"d-ink\" d=\"M170 128 V142\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f2)\"/><rect class=\"d-lup\" x=\"20\" y=\"144\" width=\"300\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"166\" text-anchor=\"middle\">Software</text><text class=\"s\" x=\"170\" y=\"183\" text-anchor=\"middle\">the booking system checks it and saves it</text><path class=\"d-ink\" d=\"M170 196 V210\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f2)\"/><rect class=\"d-sage\" x=\"20\" y=\"212\" width=\"300\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"234\" text-anchor=\"middle\">Data</text><text class=\"s\" x=\"170\" y=\"251\" text-anchor=\"middle\">14 names, Room 2, 6:00 p.m.</text><path class=\"d-ink\" d=\"M170 264 V278\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f2)\"/><rect class=\"d-rose\" x=\"20\" y=\"280\" width=\"300\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"302\" text-anchor=\"middle\">Process</text><text class=\"s\" x=\"170\" y=\"319\" text-anchor=\"middle\">at 5:00 p.m., somebody prints the list</text><text class=\"s\" x=\"170\" y=\"358\" text-anchor=\"middle\">The teacher has the right list</text></svg>",
              alt:"Five boxes in a chain. People: the front desk types a new booking. Hardware: a laptop and the network carry it. Software: the booking system checks it and saves it. Data: 14 names, Room 2, 6:00 p.m. Process: at 5:00 p.m., somebody prints the list. At the end, the teacher has the right list.",
              cap:"One weak link is enough. Whichever link is weak, the result for the teacher is the same: no list."
            },
            "Now suppose that you are the teacher, and you have no list at 6:00 p.m. “The system is down,” somebody says. Perhaps. But the same symptom can start in any of the five parts.",
            {
              table:[
                ["What you find", "The part that failed", "What helps"],
                ["The printer has a paper jam", "Hardware", "Clear it, or print somewhere else"],
                ["The booking system shows an error on every computer", "Software", "Call the supplier"],
                ["The class was saved under the wrong month, so the list is empty", "Data", "Correct the date"],
                ["The new employee was never shown how", "People", "Show them, with time to practice"],
                ["Everybody thought that somebody else had printed it", "Process", "Write down who prints it, and when"]
              ]
            },
            "Three quick questions narrow it down. *Does it happen on another computer too?* If not, look at the first machine. *Is the fact on the screen right?* If not, correct the data. *Whose job was this step?* If nobody can answer, you have found a gap in the process."
          ]
        },
        {
          h:"Your turn 1: which part?",
          body:[
            {h:"Your turn 1"},
            "Read three practice problems from a community center. For each one, name the part that failed first, and one fix.",
            {
              ol:[
                "Bread is delivered to the café on Sundays, when it is closed. The closing day changed in the fall. Nobody has the job of telling the supplier.",
                "You change a tablet’s battery. The next day, it switches itself off after an hour again.",
                "The pottery club gets a bill for $310. It normally pays about $130 for 13 hours. The bill says 31 hours."
              ]
            },
            "Write your answers before you read on."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Problem", "Part", "A good fix"],
                ["Bread on Sundays", "Process", "Give someone the job: “When opening days change, the café manager tells suppliers the same day.”"],
                ["The tablet", "Probably hardware", "Check the charger and the new battery. Then test again."],
                ["The $310 bill", "Data", "Two digits were switched: 31 for 13. Correct the hours and send a new bill."]
              ]
            },
            "How could anyone notice the third one? The number is more than double the usual one, and that is a good reason to ask. The sum on the bill was perfect: 31 hours at $10 is $310. **Software can calculate correctly with wrong data.**",
            "One fix corrects the bill. A second fix makes the next mistake easier to catch: “Before bills go out, look again at any bill that is more than double last month’s.” That is a small change to the process, and it costs nothing."
          ]
        },
        {
          h:"Workarounds: useful, and risky",
          body:[
            "When a system doesn’t fit the work, people find another way. This is a **[[it-workaround|workaround]]**: an unofficial way to get a job done when the official way is broken or too slow. Queensland’s thousand workers were one very large workaround.",
            "Most are small. Imagine a booking system with no field for “needs a chair with arms.” So the front desk types it after the person’s name: *[name] CHAIR*. It works. Then a letter goes out to “Dear [name] CHAIR.”",
            "Don’t laugh at a workaround, and don’t forbid it before you understand it. It is a message: here is something people need, and the system doesn’t do it. Ask three questions.",
            {ol:["What need does it meet?", "What could go wrong, and who would notice?", "Can we change the system or the process so that nobody needs it?"]},
            "The answer is sometimes close. Ask the company that makes the system. There may already be a “notes” field, hidden in the settings."
          ]
        },
        {
          h:"Your turn 2: write a one-line process",
          body:[
            {h:"Your turn 2"},
            "A good process line answers four questions: **who, does what, when, and what if they can’t?** Compare these two.",
            {
              table:[
                ["Hard to follow", "Easy to follow"],
                [
                  "“Class lists should be printed in good time.”",
                  "“At 5:00 p.m., the person at the front desk prints tonight’s class lists. If they are away, the café manager does it.”"
                ]
              ]
            },
            "Now write a line for this practice case: *“Someone must check that the hall heater is off in the evening.”* The last class ends at 9:00 p.m. A caretaker works until 9:30 on weekdays. On Saturdays, the events manager closes the building."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"On weekdays at 9:15 p.m., the caretaker checks that the hall heater is off. On Saturdays, the events manager does it before locking the door. If either of them is away, they ask someone by name to do it that day.",
              label:"A model process line"
            },
            "Yours is good if a new person could follow it tomorrow, and if it says what happens on a day when the usual person is away. Notice what went away: *someone*, *should* and *in good time*.",
            {h:"Where you’ll see this"},
            {
              list:[
                "**A shop’s “computer problem.”** The price on the shelf and the price at the cash register differ. Often nobody had the job of changing the label.",
                "**A new app at work.** Ask who will put the old data in, and who will teach the evening team.",
                "**Your own phone.** If photos don’t reach your computer, check each link: the cable, the app, the account, the habit.",
                "**Big public projects in the news.** Look for the words *requirements*, *testing* and *training*."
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
                ["“The system is down” as a full explanation", "Say what you saw, and on how many computers."],
                ["Buying new hardware for every problem", "Find the part that failed first."],
                ["Blaming the person who made the typing mistake", "Ask why nobody could see it in time."],
                ["Forbidding a workaround at once", "Find the need behind it. Then fix the system or the process."]
              ]
            },
            {h:"Key terms"},
            {terms:["it-information-system", "hardware", "software", "it-workaround"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u1-l2-x1",
          after:1,
          type:"match",
          q:"A small library lends books. Match each thing with its part of the system.",
          pairs:[
            ["The scanner at the desk", "Hardware", "You can hold a scanner in your hand, so it’s hardware."],
            ["The lending program", "Software", "A program is a set of instructions that the computer follows."],
            ["“Due on May 4”", "Data", "The date is a fact that the system keeps."],
            ["The librarian", "People", "The librarian uses the system and makes decisions."],
            ["“Call after two late weeks”", "Process", "This is a rule about who does what, and when."]
          ]
        },
        {
          id:"t6u1-l2-x2",
          after:2,
          type:"sort",
          q:"A clinic’s reminder messages didn’t go out on Monday. Sort each possible cause.",
          buckets:["Technology (hardware or software)", "Data", "People or process"],
          items:[
            {t:"The messaging program shows an error on every computer", b:0, why:"Every computer shows the same error, so the problem is probably in the program."},
            {t:"The phone numbers have one digit missing", b:1, why:"The program did its part, but the phone numbers in it were wrong."},
            {t:"Only one receptionist knows how to send them, and he was away", b:2, why:"No second person knew how to send the messages. This is a gap in the process."},
            {t:"The office’s network box has lost power", b:0, why:"The network box is a machine. Without it, no message can leave the building."},
            {t:"The appointments were saved under the wrong month", b:1, why:"The appointments are in the system, but under the wrong month, so its facts are wrong."},
            {t:"The new employee thought that messages go out by themselves", b:2, why:"Nobody explained to the new employee that somebody has to send the messages."}
          ]
        },
        {
          id:"t6u1-l2-x3",
          after:4,
          type:"mcq",
          q:"A gym’s bill says $420. The customer normally pays $42. The program multiplied the price and the visits correctly. Where did the problem most likely start?",
          options:[
            {t:"In the software, because a program made the bill", why:"The program calculated correctly with the numbers that it was given."},
            {t:"In the hardware, because old computers calculate badly", why:"Old computers may be slow, but they don’t get simple sums wrong."},
            {t:"In the data, because a wrong number was typed in", ok:true, why:"The program multiplied correctly, but someone had typed in a wrong number. This made the bill wrong."},
            {t:"In the customer’s bank, because it changed the amount", why:"The wrong amount was already on the bill, before any bank saw it."}
          ]
        },
        {
          id:"t6u1-l2-x4",
          after:6,
          type:"spot",
          q:"This is an instruction for closing a shop. Tap the words that make it **hard to follow**.",
          ask:"makes the instruction hard to follow",
          parts:[
            {t:"At 7:00 p.m.,", flag:false, why:"“At 7:00 p.m.” is a clear time, and this helps."},
            " ",
            {t:"someone", flag:true, why:"If the instruction says “someone,” nobody knows that it’s their job."},
            " locks the back door. ",
            {t:"The shift leader", flag:false, why:"“The shift leader” is one clear role, so everyone knows who does this step."},
            " counts the money and ",
            {t:"writes the total in the blue book.", flag:false, why:"Everyone knows where to write the total."},
            " The alarm ",
            {t:"should be switched on in good time.", flag:true, why:"“Should be switched on” doesn’t say who does it, and “in good time” doesn’t say when."},
            " If the shift leader is away, ",
            {t:"the assistant manager does these steps.", flag:false, why:"The instruction names a second person who can do these steps."}
          ]
        },
        {
          id:"t6u1-l2-x5",
          after:5,
          type:"mcq",
          q:"Nurses at a small clinic write allergies on yellow notes and stick them to the screen, because the program shows them only after four clicks. What is the best first step for the clinic’s IT person?",
          options:[
            {
              t:"Find out why the notes are needed, and make allergies easier to see",
              ok:true,
              why:"The notes show that the nurses really need to see allergies quickly. If the program shows them clearly, nobody will need notes."
            },
            {t:"Take the notes away, because private facts must not be on a screen", why:"The worry about privacy is right. But if the notes go first, a patient could get hurt."},
            {t:"Leave the notes there, because the nurses have solved the problem", why:"The notes can fall off, and other people can read them."},
            {t:"Buy a larger screen, so that there is more space for the notes", why:"A larger screen only makes room for more notes. The allergies would still take four clicks."}
          ]
        },
        {
          id:"t6u1-l2-x6",
          after:2,
          type:"explain",
          q:"A manager says, “Our booking system is bad. We need new computers.” Explain why you would ask some questions first.",
          model:"A booking system has five parts, and computers are only one of them. If two people book the same room, the cause may be a wrong date, a missing rule or a person who was never trained. New computers would not change any of those. I would ask what went wrong last time, on how many computers, and who does each step. Then we can repair the part that failed.",
          points:["Names at least one part that isn’t hardware", "Gives an example of a cause", "Says what you would ask"],
          size:"3–4 sentences"
        }
      ],
      apply:{
        intro:"Use your place from lesson 1, or a system that you use often, such as a library or a clinic’s booking page.",
        tasks:[
          {
            t:"Find the five parts",
            how:[
              "Choose one job the place does every day: take an order, lend a book, book a visit.",
              "Write one example of hardware, software, data, people and process for that job.",
              "Mark the part you know least about. That is a good question to ask someone."
            ],
            write:"The job… hardware… software… data… people… process… I know least about…"
          },
          {
            t:"Write one process line",
            how:[
              "Think of something that goes wrong because everybody believes that somebody else did it.",
              "Write one line with who, what, when, and what happens if they are away."
            ],
            write:"At… , … does… If they are away, …"
          }
        ],
        proof:"One job described in five parts, and one process line that a new person could follow tomorrow."
      },
      read:[
        {
          book:"ofis",
          where:"Chapter 1, Section 1.1 “Introduction to Information Systems”",
          note:"The five components. The book says “procedures” where this lesson says “process.”"
        }
      ],
      sources:[
        {
          t:"Queensland Health Payroll System Commission of Inquiry, Report (July 2013), pages 9 to 12",
          url:"https://documents.parliament.qld.gov.au/tableOffice/TabledPapers/2013/5413T2967.pdf"
        },
        {
          t:"OpenStax, Foundations of Information Systems (2025), Section 1.1",
          url:"https://openstax.org/books/foundations-information-systems/pages/1-1-introduction-to-information-systems"
        },
        {
          t:"iTnews (August 2013), IBM should never have been appointed, finds Qld payroll inquiry",
          url:"https://www.itnews.com.au/news/ibm-should-never-have-been-appointed-finds-qld-payroll-inquiry-352362"
        },
        {
          t:"IEEE Spectrum, Queensland Health Payroll System: One of the Worst IT Projects Ever",
          url:"https://spectrum.ieee.org/amp/queensland-health-payroll-system-one-of-the-worst-it-projects-ever-2650266671"
        }
      ]
    },
    {
      id:"t6u1-l3",
      title:"The systems most workplaces share",
      minutes:55,
      goals:[
        "Recognize the systems that almost every workplace has",
        "Find the core system of an organization",
        "Explain how one sign-in can open many programs",
        "Choose one official place for each important fact"
      ],
      hook:{
        q:"On a Monday morning in November 2016, an IT worker in England’s health service sent an email to a list. According to the later report, the sender believed that fewer than 20 people were on it. How many accounts received it?",
        options:["About 1,300", "About 84,000", "About 840,000"],
        answer:2,
        reveal:"**About 840,000**: everyone with an account in the shared email system. Then people began to press Reply All. In about 75 minutes, the system had to deal with roughly 500 million emails. On a normal day, it carried 3 to 5 million."
      },
      learn:[
        {
          h:"The email that went to everyone",
          body:[
            {lead:"On November 14, 2016, a small message became a very big one."},
            "An IT worker in south London used a special kind of list. It isn’t typed by hand. The system builds it from the staff directory each time: “everyone in this team,” for example. Because of a fault in how the software was set up, the list held everyone.",
            "People began to answer, and some used Reply All. So each of those answers also went to about 840,000 accounts. Others answered those answers. The system kept running, but messages waited in long lines, and email was slow for most of the day.",
            "The official report did not blame the sender or the people who replied. The cause was the setup. Afterwards, the wrong list was deleted, and users could no longer create that kind of list by themselves.",
            "Most days, nobody thinks about a shared system. It is like the water in a building. On November 14, more than 800,000 people noticed that they were using the same pipes."
          ]
        },
        {
          h:"Eight systems you’ll meet almost everywhere",
          body:[
            "Workplaces look different from outside. Behind the front desk, they are surprisingly similar. Learn this table once, and you can find your way in a new job much faster. As an example, the middle column shows a community center.",
            {
              table:[
                ["The system’s job", "At a community center", "In other places"],
                ["**Messages and calendar**", "Email, chat, room calendar", "The same almost everywhere"],
                ["**Files**", "Shared folders online; an old file server in the basement", "A designer’s drawings, a lawyer’s contracts"],
                ["**Who’s who**", "The work account, one for each person", "A staff card, a student account"],
                ["**Money**", "The finance program, the café cash registers", "Payroll, bills, ticket sales"],
                ["**People**", "The staff list, the volunteer list", "Vacation requests, training records"],
                ["**Core work**", "The booking system: classes, rooms, bookings", "Patients, grades, stock, flights"],
                ["**The public side**", "The website", "An online shop, a booking page"],
                ["**The building**", "Staff cards for nine doors", "Cameras, heating, alarms"]
              ]
            },
            "One row is different in every organization: **core work**. This is the system that does the thing the place exists for. For a library, it is the lending system. For a hospital, it is the patient records.",
            "To find it, ask: *“If only one system could work today, which one would you choose?”* Try it with your coworkers. Most of them will probably name the same system, and somebody will name the coffee machine."
          ]
        },
        {
          h:"One sign-in, many doors",
          body:[
            "On your first day in a new job, you may get one work account. It opens your email, the shared folders and the booking system. How can one sign-in work for three programs from different makers?",
            "Think of a festival. You show your ticket once at the gate and get a wristband. After that, each tent looks only at the wristband. The tents don’t check your ticket or keep a copy.",
            "At work, the gate is a **[[it-directory|directory]]**: the official list of accounts, with the groups each one belongs to. Signing in once and then opening many programs is called **[[it-single-sign-on|single sign-on]]**.",
            {
              fig:"<svg viewBox=\"0 0 340 352\"><defs><marker id=\"t6u1f3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"70\" y=\"8\" width=\"200\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"36.5\" text-anchor=\"middle\">You sign in once</text><path class=\"d-ink\" d=\"M170 56 V76\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f3)\"/><rect class=\"d-lup\" x=\"20\" y=\"78\" width=\"300\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"98.5\" text-anchor=\"middle\">The directory checks</text><text class=\"s\" x=\"170\" y=\"115.5\" text-anchor=\"middle\">password, second step,</text><text class=\"s\" x=\"170\" y=\"132.5\" text-anchor=\"middle\">“is this account active?”</text><path class=\"d-ink\" d=\"M170 144 V164\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f3)\"/><rect class=\"d-panel\" x=\"20\" y=\"166\" width=\"300\" height=\"34\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"187.5\" text-anchor=\"middle\">“Yes, we know this person. Role: teacher.”</text><path class=\"d-ink\" d=\"M60 200 V222\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f3)\"/><path class=\"d-ink\" d=\"M170 200 V222\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f3)\"/><path class=\"d-ink\" d=\"M280 200 V222\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f3)\"/><rect class=\"d-sage\" x=\"10\" y=\"224\" width=\"100\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"60\" y=\"251.5\" text-anchor=\"middle\">Email</text><rect class=\"d-sage\" x=\"120\" y=\"224\" width=\"100\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"251.5\" text-anchor=\"middle\">Files</text><rect class=\"d-sage\" x=\"230\" y=\"224\" width=\"100\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"280\" y=\"251.5\" text-anchor=\"middle\">Bookings</text><text class=\"s\" x=\"170\" y=\"294\" text-anchor=\"middle\">The programs never see your password.</text><text class=\"s\" x=\"170\" y=\"316\" text-anchor=\"middle\">Close the account in the directory,</text><text class=\"s\" x=\"170\" y=\"333\" text-anchor=\"middle\">and new sign-ins stop in all three.</text></svg>",
              alt:"You sign in once. The directory checks your password, your second step and whether your account is active. It tells three programs, email, files and bookings: “Yes, we know this person. Role: teacher.” The programs never see your password. If the account is closed in the directory, new sign-ins stop in all three.",
              cap:"Each program trusts the directory’s answer."
            },
            "This picture lets you make two predictions. If the directory has a problem, **many** programs seem to break at the same moment. And if someone leaves, IT can close one account and not fifteen. A program that isn’t connected, such as the café supplier’s website, still needs its own password, and someone has to remember it.",
            {
              tip:"When several programs refuse you on the same morning, tell IT exactly that. “I can’t open email, files or bookings” is a much better clue than “The booking system is broken.”"
            }
          ]
        },
        {
          h:"Systems pass information on",
          body:[
            "Shared systems talk to each other. When someone books a class, the finance program needs to know the price, and the teacher needs to know the name. The information can travel in two ways.",
            {
              table:[
                ["How it travels", "Good", "Watch out for"],
                ["**A person copies it**", "Easy to start; a person may notice odd things", "Typing mistakes, days when nobody has time"],
                ["**The systems are connected**", "Fast, the same every time", "A wrong fact travels fast too, and nobody looks at it"]
              ]
            },
            "The email story shows the second danger. The list was built by a machine from the directory. One wrong setting reached 840,000 people before anyone could stop it."
          ]
        },
        {
          h:"One official place for each fact",
          body:[
            "Imagine that you find four phone numbers for the same teacher: one in the booking system, one in the staff list, one in a coworker’s spreadsheet and one on a note by the phone. Two of them are old. Which one should you call?",
            "The answer is to agree on one place that counts as official for each kind of fact. IT people call it the **[[it-system-of-record|system of record]]**. Other places may have copies. When two copies disagree, the official place wins, and corrections are made there first. For example, a community center might agree on this.",
            {
              table:[
                ["Fact", "Official place", "Who keeps it right"],
                ["Staff phone numbers", "The staff list", "Finance manager"],
                ["Class times and rooms", "The booking system", "Front desk"],
                ["Volunteers’ days", "The volunteer list", "Events manager"],
                ["What a customer owes", "The finance program", "Finance manager"]
              ]
            },
            "Notice the last column. An official place without a person soon becomes another old copy."
          ]
        },
        {
          h:"Your turn 1: a small hotel",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** a hotel has 20 rooms. It uses these things: a program for room bookings, a program that prints bills, a key-card machine, a website with a booking page, a shared calendar for cleaning, and a sheet of paper for staff phone numbers.",
            {
              ol:[
                "Which one is the core system?",
                "Which systems need to hear about a new booking?",
                "A guest changes her departure from Friday to Saturday at the front desk. What could go wrong if only the bill is changed?"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ol:[
                "**The room booking program.** Without it, nobody knows who sleeps where.",
                "**All of the others except the phone list:** the bill, the key card, the website (so that the room isn’t sold twice) and the cleaning calendar.",
                "The key card may stop working on Friday. A cleaner may walk in. The website may sell the room for Friday night to someone else. The change belongs in the official place, the booking program, and the others should get it from there."
              ]
            },
            "If you found one of these problems, you were reading a system map in your head. In lesson 7 you’ll draw one on paper."
          ]
        },
        {
          h:"Your turn 2: which number is right?",
          body:[
            {h:"Your turn 2"},
            "**Practice case:** a Spanish class moved from Room 2 to Room 5. The booking system says Room 5. The poster at the door says Room 2. A coworker’s spreadsheet says Room 2. An email from the teacher last week says Room 4.",
            "Decide which room to tell a student, and write one message of two sentences to the team so that this doesn’t happen again.",
            {h:"Check Your turn 2"},
            {
              ex:"The Spanish class is in Room 5: the booking system is the official place for rooms. Please check rooms there, and if you see an old poster or list, take it down or tell the front desk.",
              label:"A model message"
            },
            "Before you send a student to Room 5, it is still kind to call the teacher. The official place wins between copies, but a person can know something new. If the teacher says Room 4, then the booking system must be corrected first."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**“Sign in with your school or work account.”** That button sends you to the directory.",
                "**A hospital visit.** Several people ask for your date of birth. They are checking that they have the right person in the core system.",
                "**A shop that says “the website has it, but we don’t.”** Two systems count the stock, and they disagree.",
                "**A new job.** Ask on day one: “What is the core system, and where is the official phone list?”"
              ]
            },
            {h:"Common mistakes"},
            {
              table:[
                ["Mistake", "Better"],
                ["“Email is down” when nothing opens", "Say which programs fail. It may be the directory."],
                ["Correcting a copy", "Correct the official place first."],
                ["Making a private spreadsheet of everything", "Ask for a view of the official data. A private copy gets old."],
                ["Pressing Reply All to say “please stop”", "Reply to nobody. Wait, or tell IT once."]
              ]
            },
            {h:"Key terms"},
            {terms:["it-directory", "it-single-sign-on", "it-system-of-record"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u1-l3-x1",
          after:1,
          type:"match",
          q:"Match each workplace with its **core** system.",
          pairs:[
            ["A public library", "Loans and returns", "A library exists to lend books, so loans and returns come first."],
            ["A dental clinic", "Appointments and patient records", "Without this system, the dentist doesn’t know who is next or what they need."],
            ["A supermarket", "Prices, stock and cash registers", "A supermarket can’t sell anything if it doesn’t know the prices."],
            ["A bus company", "Routes, buses and drivers", "Every day begins with who drives which bus, and where."],
            ["A language school", "Classes, students and teachers", "Everything else in a language school depends on the class plan."]
          ]
        },
        {
          id:"t6u1-l3-x2",
          after:2,
          type:"mcq",
          q:"At 8:30 a.m., you can’t open your email, your shared files or the program for vacation requests. The news website opens normally. What is the most likely place of the problem?",
          options:[
            {t:"The internet connection of the whole building", why:"The news website opens normally, so the internet connection works."},
            {t:"The sign-in service that all three programs trust", ok:true, why:"You sign in to all three programs through the same service. If it stops, all three are closed to you, so check it first."},
            {t:"Three separate faults that began the same morning", why:"Three faults on one morning are possible, but very unlikely. Look for something that the three programs share."},
            {t:"Your screen, which needs to be connected again", why:"You can see the news website on your screen, so the screen works."}
          ]
        },
        {
          id:"t6u1-l3-x3",
          after:0,
          type:"number",
          q:"An email list has 840,000 accounts on it. Suppose that 100 people press **Reply All**. How many copies must the system deliver for those 100 replies?",
          answer:84000000,
          tol:0,
          unit:"copies",
          why:"100 × 840,000 = 84,000,000. A hundred short replies become 84 million emails, many times more than the 3 to 5 million of a normal day.",
          wrongs:[
            {v:840100, tol:0, why:"You added the 100 replies. Each reply goes to all 840,000 accounts, so multiply."},
            {v:8400000, tol:0, why:"You’re missing one zero. When you multiply 840,000 by 100, you add two zeros."},
            {v:840000, tol:0, why:"You have the number of copies for one reply, but 100 people replied."}
          ],
          hint2:"Each reply goes to all 840,000 accounts."
        },
        {
          id:"t6u1-l3-x4",
          after:4,
          type:"sort",
          q:"A theater agrees on its official places. Sort each fact.",
          buckets:["Ticket system", "Staff list", "Shared calendar"],
          items:[
            {t:"Seat 14B is sold for tonight", b:0, why:"The ticket system records every ticket that is sold."},
            {t:"The stage manager’s mobile number", b:1, why:"A phone number is a fact about a staff member, so it belongs in the staff list."},
            {t:"The stage is closed for painting on Tuesday", b:2, why:"Everyone has to plan around the painting, so it goes in the shared calendar."},
            {t:"How many people are coming on Friday", b:0, why:"The ticket system knows how many tickets were sold for Friday."},
            {t:"The new ticket seller starts work on May 3", b:1, why:"The staff list says who works there, and from when."},
            {t:"The fire practice is at 11:00 a.m.", b:2, why:"The fire practice is for everyone and has a fixed time."}
          ]
        },
        {
          id:"t6u1-l3-x5",
          after:4,
          type:"spot",
          q:"An events manager describes how he plans a big event. Tap the parts that will probably cause **two versions of the truth**.",
          ask:"will probably cause two versions of the truth",
          parts:[
            {t:"I check the rooms in the booking system.", flag:false, why:"He looks in the official place, so he sees the right rooms."},
            " ",
            {t:"Then I copy them into my own spreadsheet for the whole month.", flag:true, why:"If a room changes tomorrow, his spreadsheet will still show the old one."},
            " ",
            {t:"I send the volunteers a link to the volunteer list.", flag:false, why:"When the volunteers open the link, they always see the newest list."},
            " ",
            {t:"If a volunteer changes her day, I write it on my hand.", flag:true, why:"The change is only on his hand, and the official list stays wrong."},
            " ",
            {t:"At the end, I thank everyone by name.", flag:false, why:"Thanking people is kind, and it doesn’t change any data."}
          ]
        },
        {
          id:"t6u1-l3-x6",
          after:2,
          type:"explain",
          q:"A new volunteer asks, “If I have only one password for everything here, isn’t that dangerous?” Explain how single sign-on works, and why the account needs strong protection.",
          model:"With single sign-on, you sign in at one place, and that place tells the other programs who you are. The programs never see your password, so there are fewer places where it could be stolen. IT can also close everything at once if there is a problem. But the one account opens many doors, so it has to be well protected. That is why we use a second step when you sign in.",
          points:["Says that one place checks and the others trust it", "Gives one advantage", "Says why that account needs a second step"],
          size:"3–4 sentences"
        }
      ],
      apply:{
        intro:"Use your place from lesson 1.",
        tasks:[
          {
            t:"Name its shared systems",
            how:[
              "Go through the eight rows of the table: messages, files, who’s who, money, people, core work, the public side, the building.",
              "Write what the place uses for each one. Paper counts. “I don’t know” counts too.",
              "Put a star next to the core system."
            ],
            write:"Messages… files… who’s who… money… people… core work ★… public side… building…"
          },
          {
            t:"Choose one official place",
            how:["Find a fact that exists in more than one place, such as opening hours or a phone list.", "Decide which place is official, and who keeps it right."],
            write:"The fact… it is now in… the official place is… kept right by…"
          }
        ],
        proof:"A list of eight systems with the core one marked, and one fact with an official place and a name."
      },
      read:[{book:"ofis", where:"Chapter 1, Section 1.1 “Introduction to Information Systems”", note:"How organizations use systems to coordinate work."}],
      sources:[
        {
          t:"Digital Health (2017), Exclusive: 500m emails flood NHS during #replyallgate (from the NHS Digital report)",
          url:"https://digitalhealth.net/?p=52472"
        },
        {
          t:"Digital Health (November 2016), Severe NHSmail delays should have eased, NHS Digital says",
          url:"https://www.digitalhealth.net/2016/11/severe-nhsmail-delays-should-have-eased-nhs-digital/"
        },
        {t:"NIST Glossary: single sign-on", url:"https://csrc.nist.gov/glossary/term/single_sign_on"}
      ]
    },
    {
      id:"t6u1-l4",
      title:"Who may do what: accounts, roles and permissions",
      minutes:55,
      goals:[
        "Tell an account, a role and a permission apart",
        "Explain why organizations give permissions to roles and not to people",
        "Ask the right questions before you give someone access",
        "Say why shared accounts cause trouble"
      ],
      hook:{
        q:"In 2018, Portugal’s data protection authority looked at the accounts of a public hospital. According to its staff records, the hospital had 296 doctors. How many accounts had the access level “doctor”?",
        options:["310", "540", "985"],
        answer:2,
        reveal:"**985**, more than three accounts for every real doctor. Nobody had to break in. The hospital had no written rules for creating accounts. This lesson shows how access should be given. The next one shows how it is taken back."
      },
      learn:[
        {
          h:"The hospital with 985 “doctors”",
          body:[
            {lead:"The hospital serves two towns near Lisbon. Its computer system sorted people into groups, and one group was “doctor.”"},
            "The authority compared two numbers: 985 active users with the doctor level, and 296 doctors in the staff records. The difference is 689 accounts. Nine technical employees also had the medical level, so they could open patients’ records.",
            "There was a second problem. Any doctor could open any patient’s record at any time, whatever the doctor’s specialty. And the hospital had no written rules for creating accounts or deciding what each one could open.",
            "The authority fined the hospital 400,000 euros. The hospital disagreed. One of its arguments was that the health ministry supplied the system. In 2021, Portuguese radio reported that it no longer had to pay, because of the pandemic. The lesson for everyone else hasn’t changed: whoever supplies the tool, your organization still has to decide who can see what."
          ]
        },
        {
          h:"Account, role, permission",
          body:[
            "These three words are easy to mix up. A theater makes them clear.",
            {
              table:[
                ["Word", "In a theater", "At a community center"],
                ["**Account**: who you are", "Your staff card, with your name and photo", "Your sign-in for work"],
                ["**[[it-role|Role]]**: the job you do there", "“Actor,” “ticket seller,” “cleaner”", "“Front desk,” “teacher,” “café”"],
                ["**[[it-permission|Permission]]**: one thing you may do", "“May open the stage door”", "“May change a booking”"]
              ]
            },
            "Two questions are asked every time you use a system. First: *is it you?* Your password and your second step answer that. Then: *may you do this?* Your role answers that. You can pass the first and still fail the second.",
            "So “Access denied” often doesn’t mean that your password is wrong. The system knows exactly who you are. It just has no permission on file for that action."
          ]
        },
        {
          h:"Why permissions go to roles",
          body:[
            "Imagine a community center where 40 people have an account. Its booking system alone has more than 20 different permissions: see a booking, change it, delete it, see a phone number, change a price, and so on. Would you like to tick those boxes for each person?",
            "Nobody would. So IT gives the permissions to roles, and then gives each person a role. This is called **[[it-role-based-access|role-based access]]**. Two researchers at a US government institute, David Ferraiolo and Rick Kuhn, described a general model for it in 1992. It is still the usual way today.",
            {
              fig:"<svg viewBox=\"0 0 340 300\"><defs><marker id=\"t6u1f4\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"8\" y=\"20\" width=\"84\" height=\"36\" rx=\"9\" stroke-width=\"2\"/><text x=\"50\" y=\"42.5\" text-anchor=\"middle\">Person A</text><rect class=\"d-gold\" x=\"8\" y=\"72\" width=\"84\" height=\"36\" rx=\"9\" stroke-width=\"2\"/><text x=\"50\" y=\"94.5\" text-anchor=\"middle\">Person B</text><rect class=\"d-gold\" x=\"8\" y=\"124\" width=\"84\" height=\"36\" rx=\"9\" stroke-width=\"2\"/><text x=\"50\" y=\"146.5\" text-anchor=\"middle\">Person C</text><path class=\"d-ink\" d=\"M92 38 L126 78\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f4)\"/><path class=\"d-ink\" d=\"M92 90 H126\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f4)\"/><path class=\"d-ink\" d=\"M92 142 L126 102\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f4)\"/><rect class=\"d-lup\" x=\"128\" y=\"66\" width=\"84\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"94.5\" text-anchor=\"middle\">Teacher</text><path class=\"d-ink\" d=\"M212 78 L240 40\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f4)\"/><path class=\"d-ink\" d=\"M212 90 H240\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f4)\"/><path class=\"d-ink\" d=\"M212 102 L240 142\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f4)\"/><rect class=\"d-sage\" x=\"242\" y=\"18\" width=\"90\" height=\"40\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"287\" y=\"34\" text-anchor=\"middle\">see class</text><text class=\"s\" x=\"287\" y=\"51\" text-anchor=\"middle\">lists</text><rect class=\"d-sage\" x=\"242\" y=\"70\" width=\"90\" height=\"40\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"287\" y=\"86\" text-anchor=\"middle\">mark who</text><text class=\"s\" x=\"287\" y=\"103\" text-anchor=\"middle\">came</text><rect class=\"d-sage\" x=\"242\" y=\"122\" width=\"90\" height=\"40\" rx=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"287\" y=\"138\" text-anchor=\"middle\">book a</text><text class=\"s\" x=\"287\" y=\"155\" text-anchor=\"middle\">room</text><text class=\"s\" x=\"50\" y=\"190\" text-anchor=\"middle\">people</text><text class=\"s\" x=\"170\" y=\"190\" text-anchor=\"middle\">one role</text><text class=\"s\" x=\"287\" y=\"190\" text-anchor=\"middle\">permissions</text><rect class=\"d-panel\" x=\"20\" y=\"210\" width=\"300\" height=\"76\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"235.5\" text-anchor=\"middle\">A new teacher? Add one line.</text><text x=\"170\" y=\"252.5\" text-anchor=\"middle\">A new rule for teachers?</text><text x=\"170\" y=\"269.5\" text-anchor=\"middle\">Change one role.</text></svg>",
              alt:"Three people are connected to one role, Teacher. The role is connected to three permissions: see class lists, mark who came, book a room. A new teacher means adding one line. A new rule for teachers means changing one role.",
              cap:"The role in the middle is what makes a change small."
            },
            "Suppose that the center makes a new rule: teachers may no longer see students’ home addresses. You change one role. It takes effect for all the teachers, and you don’t have to remember who they are.",
            "One person can have two roles. Someone who teaches on Mondays and helps at the front desk on Fridays has both. If they stop working at the desk, only that role goes. Their classes are not touched. That is hard to do when every permission was ticked by hand, because nobody remembers which box belongs to which job."
          ]
        },
        {
          h:"Example: one center’s roles",
          body:[
            "Imagine that a community center puts its roles on one page.",
            {
              table:[
                ["Role", "Booking system", "Shared files", "Finance program"],
                ["**Front desk**", "See and change bookings", "Front desk folder", "No access"],
                ["**Teacher**", "See own classes, mark who came, book a room", "Teaching folder", "No access"],
                ["**Café**", "See the event calendar", "Café folder", "No access"],
                ["**Volunteer lead**", "See events, change the volunteer plan", "Events folder", "No access"],
                ["**Finance**", "See prices and payments", "Finance folder", "See and change"],
                ["**IT admin**", "Change settings and accounts", "Set who can open what", "Set who can open it"]
              ]
            },
            "Look at the last row. IT can decide who opens the finance program. That doesn’t mean that IT staff should read the numbers in it. **Being able to do something and having a reason to do it are two different things.** Unit 7 comes back to this.",
            "One idea stands behind the table: give people what their work needs, and stop there. It protects the organization. It also protects the person. A teacher who can’t delete a booking can’t delete one by accident."
          ]
        },
        {
          h:"Five questions before you say yes",
          body:[
            "Imagine that you work in IT. An events manager comes to your desk in a hurry. “I have a new helper for the spring festival. Can you give her the same access as me? Just copy mine.”",
            "It sounds easy. But the manager has worked there for six years, and his access has grown with every project. Five questions take two minutes. The conversation might go like this.",
            {
              table:[
                ["Question", "The manager’s answer"],
                ["What does she need to **do**?", "Change the festival’s volunteer plan"],
                ["Does she need to **change** things, or only see them?", "Change the plan, only see the rooms"],
                ["**Which part** of the system?", "The festival, not other events"],
                ["**Until when**?", "April 30"],
                ["**Who decides**?", "The events manager, because the volunteer plan is his"]
              ]
            },
            "The last question surprises people. IT gives the access, but the person who is responsible for the information says yes. For the finance folder, you would ask the finance manager. IT staff don’t give access to a friend because the friend asks nicely, and good friends don’t mind.",
            {key:"Don’t ask “Whose access should I copy?” Ask “What does this person need to do, and until when?”"}
          ]
        },
        {
          h:"Your turn 1: four requests",
          body:[
            {h:"Your turn 1"},
            "Use the table of roles and the five questions. For each practice request, write *yes*, *no* or *ask first*, and add a few words.",
            {
              ol:[
                "A teacher wants to see tonight’s class list for **her own** class.",
                "The café manager wants to open the finance program, to see how much the café earned in February.",
                "Another teacher asks for permission to delete bookings, “to tidy up.”",
                "A student’s brother calls the front desk. He would like her new phone number."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Request", "A good answer", "Why"],
                ["The class list", "Yes", "The teacher’s role already has it."],
                ["The café and February", "Ask first", "The café manager needs one number, not the whole program. The finance manager can send a short report each month."],
                ["Deleting bookings", "No, but help", "The teacher can tell the front desk which bookings are wrong. That is their role."],
                ["The brother", "No", "He has no role here, and the number belongs to the student. Offer to pass on a message."]
              ]
            },
            "Did you find a third way for the café manager? Often people ask for access when what they need is an answer. A small report is safer than wide access."
          ]
        },
        {
          h:"Two kinds of account to handle with care",
          body:[
            "**Administrator accounts.** An [[admin-account|administrator]] can change almost everything. So a careful IT person has two accounts: a normal one for email and documents, and a separate one for IT changes. If a bad link catches you while you read email, the powerful account isn’t the one that is signed in.",
            "**Shared accounts.** Think of a café where everyone signs in to the cash registers as “cafe.” That is quick, and it hides three things.",
            {
              list:[
                "**Who did it.** A refund of $80 was entered on Friday. By whom? The record says “cafe.”",
                "**Who still knows the password.** Everyone who ever worked there.",
                "**Who to help.** If the account is locked, the whole team is locked out."
              ]
            },
            "The repair is simple: each person gets a four-digit code for the cash register. This doesn’t accuse anybody. When a number is odd, the manager can ask the right person, and the others don’t have to feel watched."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**Shared documents.** *Viewer, commenter, editor* are three small roles. Choose the smallest one that works.",
                "**Family accounts.** A child’s profile is a role with fewer permissions.",
                "**Group chats and club pages.** Who is an admin? Do you still know all of them?",
                "**A bank for a small business.** One person prepares a payment, and another approves it. The two permissions are kept apart on purpose."
              ]
            },
            {h:"Common mistakes"},
            {
              table:[
                ["Mistake", "Better"],
                ["“Give her the same as him.”", "Ask what she needs to do."],
                ["Making everyone an admin, to save time", "One or two admins, with a second account for that work"],
                ["Feeling insulted by “Access denied”", "It is about the role, not about trust in you."],
                ["Giving access with no end date", "Write the date when you give it."]
              ]
            },
            {h:"Key terms"},
            {terms:["it-role", "it-permission", "it-role-based-access", "admin-account", "mfa"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u1-l4-x1",
          after:1,
          type:"sort",
          q:"A swimming pool has a computer system. Sort each item.",
          buckets:["Account", "Role", "Permission"],
          items:[
            {t:"A sign-in with one lifeguard’s name on it", b:0, why:"The sign-in tells the system who this person is."},
            {t:"“Lifeguard”", b:1, why:"“Lifeguard” is a job that several people do."},
            {t:"“May close a lane”", b:2, why:"Closing a lane is one action that somebody is allowed to do."},
            {t:"“Ticket desk”", b:1, why:"“Ticket desk” is a job too, and it has its own set of permissions."},
            {t:"“May see the staff phone list”", b:2, why:"Seeing the phone list is one thing that somebody is allowed to do."},
            {t:"The sign-in that you alone use every morning", b:0, why:"The sign-in belongs to one person, you."}
          ]
        },
        {
          id:"t6u1-l4-x2",
          after:1,
          type:"mcq",
          q:"A teacher signs in to his school’s system without a problem. When he clicks on “Exam questions,” he sees “Access denied.” What does the message tell him?",
          options:[
            {t:"His password is wrong, and he has to change it", why:"He has already signed in, so his password was right."},
            {t:"Somebody has stolen his account and locked him out", why:"The teacher signed in without a problem, so nobody has locked him out."},
            {t:"His role has no permission to open that part", ok:true, why:"The system knows who he is, but his role isn’t allowed to open this part."},
            {t:"The system is broken, and he should restart it", why:"The system isn’t broken. It’s set up to keep some people out of this part."}
          ]
        },
        {
          id:"t6u1-l4-x3",
          after:2,
          type:"mcq",
          q:"A clinic has 12 nurses with the role “Nurse.” From today, nurses may also order bandages in the system. What is the best way to set this up?",
          options:[
            {t:"Add the permission to the role “Nurse,” once", ok:true, why:"When the role gets the permission, all 12 nurses have it. The next nurse who starts will have it too."},
            {t:"Add the permission to each of the 12 accounts", why:"This works today, but somebody will probably forget the thirteenth nurse."},
            {t:"Create one shared account for ordering bandages", why:"If everyone uses one account, nobody can see who ordered what."},
            {t:"Make all of the nurses administrators of the system", why:"As administrators, the nurses could change far more than orders."}
          ]
        },
        {
          id:"t6u1-l4-x4",
          after:4,
          type:"order",
          q:"A volunteer needs access to one folder for a two-month project. Put the steps in a good order.",
          items:[
            {t:"Ask what the volunteer needs to do in the folder", why:"First you have to know what the volunteer needs, because every later step depends on it."},
            {t:"Ask the person who is responsible for the folder", why:"The person who is responsible for the folder decides if the volunteer may have access."},
            {t:"Give the smallest access that works, for that folder only", why:"By now, you know what the volunteer needs and that it’s approved."},
            {t:"Write down the end date, and set a reminder", why:"Do this on the same day, or you’ll probably forget it."},
            {t:"Remove the access when the project ends", why:"The project is over, so the volunteer doesn’t need the access anymore."}
          ]
        },
        {
          id:"t6u1-l4-x5",
          after:7,
          type:"spot",
          q:"This is a note from the office of a sports club. Tap the parts that a careful IT person would want to change.",
          ask:"should be changed",
          parts:[
            {t:"Each trainer has their own account.", flag:false, why:"This is good. When everyone has their own account, you can see who did what."},
            " ",
            {t:"We all use the president’s admin account to send the newsletter.", flag:true, why:"Several people share a very powerful account, and they only use it for a small job."},
            " ",
            {t:"Trainers can see only their own teams.", flag:false, why:"The trainers can see what they need for their work, and no more."},
            " ",
            {t:"One trainer stopped in June, but he can still open the members’ list.", flag:true, why:"This trainer left in June and has no role in the club now, so he shouldn’t see the members’ list."},
            " ",
            {t:"The treasurer is the only one who can change payments.", flag:false, why:"The treasurer looks after the money, so this permission fits the job."}
          ]
        },
        {
          id:"t6u1-l4-x6",
          after:4,
          type:"explain",
          q:"You work in IT. An events manager wants access for his new helper and says, “Copying mine takes one minute. Your questions take longer!” He has worked there for six years. Explain politely why copying is a bad idea.",
          model:"Your access has grown over six years. If I copy it, your helper also gets old projects, phone numbers and folders that she doesn’t need. If she makes a mistake there, it isn’t fair to her or to you. The questions take two minutes, and then she has exactly the festival plan until April 30. I can start now if you tell me what she has to do.",
          points:["Says that the manager’s access is larger than the helper’s need", "Names a possible harm", "Offers a quick way forward"],
          size:"3–4 sentences"
        }
      ],
      apply:{
        intro:"Use your place from lesson 1, or a shared folder or group chat that you manage.",
        tasks:[
          {
            t:"Draw a small table of roles",
            how:[
              "Write three or four roles, not names: for example *trainer, treasurer, member*.",
              "For each role, write what it may see, what it may change and what it may not open.",
              "Look for a role that has more than its work needs."
            ],
            write:"Role 1… may see… may change… may not open… Role 2…"
          },
          {
            t:"Check one thing that you share",
            how:[
              "Open the sharing settings of one document, folder or group that you own.",
              "Compare the list of people with the people who need it today.",
              "Remove one person or lower one permission if that is right. Tell them if they might be surprised."
            ],
            write:"I looked at… the people who still need it are… I changed…"
          }
        ],
        proof:"A table with three or four roles, and one real sharing list that you have checked."
      },
      read:[
        {
          book:"ofis",
          where:"Chapter 5, Section 5.2 “Security Technologies and Solutions”",
          note:"Background on how organizations control who can use their systems."
        }
      ],
      sources:[
        {
          t:"IAPP (January 3, 2019), First GDPR fine in Portugal issued against hospital for three violations",
          url:"https://iapp.org/news/a/first-gdpr-fine-in-portugal-issued-against-hospital-for-three-violations"
        },
        {
          t:"Renascença (May 27, 2021), Maior coima de proteção de dados em Portugal perdoada ao Hospital do Barreiro, devido à pandemia (in Portuguese)",
          url:"https://rr.pt/especial/pais/2021/05/27/maior-coima-de-protecao-de-dados-em-portugal-perdoada-ao-hospital-do-barreiro-devido-a-pandemia/240087/"
        },
        {t:"NIST, Role Based Access Control: frequently asked questions", url:"https://csrc.nist.gov/projects/role-based-access-control/faqs"},
        {t:"NIST SP 800-53 Rev. 5: Security and Privacy Controls (access control, AC-2 and AC-6)", url:"https://doi.org/10.6028/NIST.SP.800-53r5"}
      ]
    },
    {
      id:"t6u1-l5",
      title:"Joining, moving and leaving: the life of a work account",
      minutes:55,
      goals:[
        "Follow a work account from the first day to the last",
        "Explain how access grows when people change jobs",
        "Write a leaving checklist that is safe and kind",
        "Compare two lists to find accounts that nobody needs"
      ],
      hook:{
        q:"In early 2024, the US cybersecurity agency described how someone got into the network of a state government organization. The person didn’t need to break anything. They signed in with a real account. Whose was it?",
        options:["The director’s", "A former employee’s", "A software supplier’s"],
        answer:1,
        reveal:"**A former employee’s.** The employee had left, but the account was still open, and it had administrator rights. The password had probably leaked somewhere else. Closing one account on one afternoon would have shut that door."
      },
      learn:[
        {
          h:"The account that stayed behind",
          body:[
            {lead:"When people leave a job, they give back their keys. Their accounts are easier to forget."},
            "In the case from the United States, the old account had administrator rights, and it had no second step at sign-in. With it, a stranger looked around and probably found the password of a second powerful account there. Lists of the organization’s users and computers were later offered for sale. The investigation found no sign that the stranger reached the sensitive systems in the cloud.",
            "A court case in Singapore had a similar beginning. An employee of the IT company NCS lost his job, and his last day was in November 2022. In the first months of 2023, he signed in again and again with administrator details. In March, he deleted about 180 virtual servers that a team used for testing. The loss was put at 918,000 Singapore dollars. In June 2024, he was sentenced to two years and eight months in prison.",
            "He was held responsible for what he did. The company said that his access had stayed open because of human oversight: somebody missed a step. Both stories ask the same question of an organization: **who closes the account, and when?**",
            "Most forgotten accounts never hurt anyone. They belong to nice people who moved to another town. The trouble is that you can’t tell from the list which one will be used."
          ]
        },
        {
          h:"Three moments",
          body:[
            "A work account has a life, and three moments matter most. IT people call the first one **[[it-onboarding|onboarding]]** and the last one **[[it-offboarding|offboarding]]**.",
            {
              table:[
                ["Moment", "What should happen", "What often goes wrong"],
                ["**Joining**", "The right role on day one, and someone to explain it", "The new person waits a week and borrows a coworker’s password"],
                ["**Moving**", "New access is added, and **old access is removed**", "Only the first half is done"],
                ["**Leaving**", "The account is closed at an agreed time; the work is handed over", "Nobody tells IT"]
              ]
            },
            "In all three, IT is not the first to know. The person who keeps the staff list knows first. The most useful tool here isn’t a program. It is a message that always goes from that person to IT: *who, which role, from what date.*"
          ]
        },
        {
          h:"Joining: a good first week",
          body:[
            "Imagine that a new teacher starts evening classes on Monday, January 25. This is how the first week should look. It is planned **before** the teacher arrives.",
            {
              ol:[
                "**A week before:** the finance manager adds the name to the staff list and tells IT: “Teacher, from January 25.”",
                "**The last working day before:** IT makes the account, gives it the role *Teacher* and prepares a laptop.",
                "**Day one:** the teacher signs in, chooses a password and sets up the second step. IT never learns the password.",
                "**Day one, ten minutes later:** someone from IT shows the teacher two things: where the class list is, and how to ask for help.",
                "**Friday:** IT asks what is missing."
              ]
            },
            "The last step costs one minute. In the first week, people find out what they really need, and they are often too polite to say so."
          ]
        },
        {
          h:"Moving: how access grows",
          body:[
            "Imagine an employee who started in a center’s café. Two years later she moved to the front desk, and last fall she became a helper in finance. Everyone is happy with her work. But look at her access.",
            {
              fig:"<svg viewBox=\"0 0 340 306\"><defs><marker id=\"t6u1f5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><text class=\"s\" x=\"14\" y=\"22\" text-anchor=\"start\">What she can open</text><rect class=\"d-gold\" x=\"14\" y=\"196\" width=\"96\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"62\" y=\"222.5\" text-anchor=\"middle\">Café</text><text class=\"s\" x=\"62\" y=\"262\" text-anchor=\"middle\">Year 1</text><text class=\"s\" x=\"62\" y=\"279\" text-anchor=\"middle\">café</text><rect class=\"d-gold\" x=\"122\" y=\"196\" width=\"96\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"222.5\" text-anchor=\"middle\">Café</text><rect class=\"d-lup\" x=\"122\" y=\"146\" width=\"96\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"172.5\" text-anchor=\"middle\">Front desk</text><text class=\"s\" x=\"170\" y=\"262\" text-anchor=\"middle\">Year 3</text><text class=\"s\" x=\"170\" y=\"279\" text-anchor=\"middle\">front desk</text><rect class=\"d-gold\" x=\"230\" y=\"196\" width=\"96\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"278\" y=\"222.5\" text-anchor=\"middle\">Café</text><rect class=\"d-lup\" x=\"230\" y=\"146\" width=\"96\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"278\" y=\"172.5\" text-anchor=\"middle\">Front desk</text><rect class=\"d-sage\" x=\"230\" y=\"96\" width=\"96\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"278\" y=\"122.5\" text-anchor=\"middle\">Finance</text><text class=\"s\" x=\"278\" y=\"262\" text-anchor=\"middle\">Year 4</text><text class=\"s\" x=\"278\" y=\"279\" text-anchor=\"middle\">finance</text><text class=\"s\" x=\"278\" y=\"64\" text-anchor=\"middle\">needs one,</text><text class=\"s\" x=\"278\" y=\"81\" text-anchor=\"middle\">has three</text></svg>",
              alt:"Three columns that grow. In year 1, an employee works in the café and has café access. In year 3, she works at the front desk and has café and front desk access. In year 4, she works in finance and has all three. She needs one and has three.",
              cap:"Each step was approved. The total was never looked at."
            },
            "This is **[[it-access-creep|access creep]]**: access that grows step by step because nobody takes the old parts away. It is also why “just copy mine” is a bad request in lesson 4.",
            "It isn’t about trust. If this employee’s password is ever stolen, the thief gets the café, the bookings and the money. If she has only what she needs, the damage stays small.",
            "The repair is one more question at each move: *“What can we remove?”* Give the person a short overlap, for example two weeks, so that they can finish old work. Write the end date down."
          ]
        },
        {
          h:"Leaving: close, keep, hand over",
          body:[
            "On the last day, three jobs have to be done. They are different, and the order matters.",
            {
              table:[
                ["Job", "Why", "Example"],
                ["**Close**", "Nobody should sign in with this account again", "The work account is disabled at 5:00 p.m."],
                ["**Keep**", "The work belongs to the organization, and somebody may need it", "Files and mail are kept for a fixed time"],
                ["**Hand over**", "Customers and coworkers still have questions", "Messages go to a named coworker"]
              ]
            },
            "Notice the word *disabled*. IT people usually **disable** an account first and delete it later. A disabled account can’t be used, but the files are still there, and a mistake can be undone. Imagine that somebody sent IT the wrong name!",
            "Then check everything that the main account doesn’t reach: door cards, the supplier’s website, the club’s social media page, the shared code for the alarm.",
            {
              tip:"Be kind about it. Tell the person when the account will close, and help them save personal photos and contacts that are theirs. Closing an account on time is routine, like giving back a key. It isn’t an accusation."
            }
          ]
        },
        {
          h:"Your turn 1: a last day at the café",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** an assistant has helped to run a center’s café for five years. The last day is Friday, March 26, and work finishes at 5:00 p.m. The assistant has:",
            {
              list:[
                "a work account, with the café folder",
                "a code for the cash registers",
                "a staff card for the doors",
                "the password for the café’s social media page",
                "the phone number that the bakery calls on Mondays"
              ]
            },
            "Write a leaving checklist: *what, who does it, when.* You can use the finance manager (who keeps the staff list), the café manager and IT. Add one kind thing. Start with the date on which IT should hear about it."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["What", "Who", "When"],
                ["Tell IT and the café team", "Finance manager", "As soon as the date is fixed"],
                ["Give the bakery a new contact; move files that others need", "The assistant and the café manager", "The week before"],
                ["Change the password of the social media page", "Café manager", "Friday, after 5:00 p.m."],
                ["Disable the account and the register code", "IT", "Friday, after 5:00 p.m."],
                ["Cancel the door card, and take it back", "IT, café manager", "Friday, after 5:00 p.m."],
                ["Look at the list again", "IT", "Monday morning"]
              ]
            },
            "The kind thing? You could help the assistant save any private photos from the café tablet. A cake is good too.",
            "The shared password is the item that most people forget. Disabling the assistant’s account does nothing to it. That is one more reason to have as few shared passwords as possible."
          ]
        },
        {
          h:"The monthly check: compare two lists",
          body:[
            "Even a good process misses someone. So choose a day, such as the first Monday of each month, and put two lists next to each other: the people who should have an account, and the accounts that are open.",
            "Suppose that there are 40 people on the first list and 47 accounts on the second. Seven accounts have no person. Before you call that a problem, look at each one.",
            {
              table:[
                ["Account without a person", "How many", "What to do"],
                ["Second accounts for the two IT people’s admin work", "2", "Keep them"],
                ["The shared mailbox `info`", "1", "Keep it, and write down its two readers"],
                ["The screen in the meeting room", "1", "Keep it, with almost no permissions"],
                ["People who have left", "3", "Disable them, after asking the person who keeps the staff list"]
              ]
            },
            "Look closely at the last row before you finish. A leaver’s mailbox may still receive something important, such as the yearly reminder for a web address. Send those messages to a shared mailbox first.",
            "A check like this may take twenty minutes. The Portuguese hospital could have started the same way: 985 on one list, 296 on the other."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**Your first day in a new job.** Ask, “What do I need to be able to open?” Then say on Friday what is missing.",
                "**Your last day.** Before you leave, save what is yours, hand over what isn’t, and ask when the account closes.",
                "**A club or a parents’ group.** When a treasurer or a page admin changes, the access should change on the same day.",
                "**At home.** Old phones, old roommates and old streaming profiles are accounts without a person too."
              ]
            },
            {h:"Common mistakes"},
            {
              table:[
                ["Mistake", "Better"],
                ["“We’ll close it when we have time.”", "Agree on a date and an hour before the last day."],
                ["Deleting everything at once", "Disable first. Delete after a fixed time."],
                ["Adding access at a move, and removing nothing", "Ask, “What can we remove, and when?”"],
                ["Lending a password to a new coworker", "Call IT. The new person needs an account of their own."]
              ]
            },
            {h:"Key terms"},
            {terms:["it-onboarding", "it-access-creep", "it-offboarding", "user-account"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u1-l5-x1",
          after:2,
          type:"order",
          q:"A new teacher starts on Monday. Put the steps in order.",
          items:[
            {t:"Add the teacher to the staff list", why:"The staff list is the official place, and all the other steps depend on it."},
            {t:"Tell IT the name, the role and the start date", why:"IT can only act when it knows who is coming, in which role and when."},
            {t:"Make the account and give it the role “Teacher”", why:"IT knows the role now, so the account can get the right permissions."},
            {t:"The teacher signs in and chooses a password", why:"Only the teacher should know the password, so this step has to wait for the first day."},
            {t:"Ask at the end of the week what is missing", why:"After a few days of real work, the teacher knows what is missing."}
          ]
        },
        {
          id:"t6u1-l5-x2",
          after:7,
          type:"number",
          q:"An animal shelter has 18 staff and 9 volunteers who need an account. The system shows 34 open accounts. Four of them are shared or technical accounts with a good reason. How many accounts are still unexplained?",
          answer:3,
          tol:0,
          unit:"accounts",
          why:"18 + 9 = 27 people need an account. 34 − 27 = 7 accounts don’t belong to a person. Four of them have a good reason, so 7 − 4 = 3 are still unexplained.",
          wrongs:[
            {v:7, tol:0, why:"You found the accounts without a person. Now take away the four accounts that have a good reason."},
            {v:12, tol:0, why:"The nine volunteers need accounts too, so add them to the staff first."},
            {v:16, tol:0, why:"You only took away the 18 staff. Take away the volunteers and the four explained accounts as well."}
          ],
          hint2:"First add the people: 18 + 9."
        },
        {
          id:"t6u1-l5-x3",
          after:3,
          type:"mcq",
          q:"An employee moves from a hospital’s kitchen to its archive on June 1. She still has to train the new cook until June 14. What should happen to her kitchen access?",
          options:[
            {t:"It should end on June 1, because her job has changed", why:"If her access ends on June 1, she can’t train the cook."},
            {t:"It should stay, in case the kitchen needs her one day", why:"If people keep access in case they need it one day, access creep starts."},
            {t:"It should go to the new cook, together with her password", why:"The new cook needs an account of their own, not hers."},
            {t:"It should end on June 14, and the date should be written down", ok:true, why:"She needs the kitchen access until June 14 for the training. The date is written down, so nobody will forget to end it."}
          ]
        },
        {
          id:"t6u1-l5-x4",
          after:4,
          type:"sort",
          q:"A designer leaves a small company. Sort each task.",
          buckets:["Close", "Keep", "Hand over"],
          items:[
            {t:"Disable the account at the end of the last day", b:0, why:"The designer has left, so nobody should use the account anymore."},
            {t:"Save the finished logos in the company’s folder", b:1, why:"The logos belong to the company, and customers may ask for them later."},
            {t:"Tell customers who will answer them now", b:2, why:"Customers will still have questions after the designer has left."},
            {t:"Cancel the door card", b:0, why:"A door card opens doors, so it has to stop working like the account."},
            {t:"Explain the half-finished poster to a coworker", b:2, why:"The designer’s knowledge goes to the coworker, who can then finish the poster."},
            {t:"Store the mail for the time that the rules allow", b:1, why:"Somebody may still need the mail, but the rules set a limit for how long."}
          ]
        },
        {
          id:"t6u1-l5-x5",
          after:6,
          type:"spot",
          q:"This is a message about an employee who is leaving. Tap the parts that **leave a way back in**.",
          ask:"leaves a way back in",
          parts:[
            {t:"Our designer’s last day is Friday, and he finishes at 4:00 p.m.", flag:false, why:"The message gives a clear date and time."},
            " ",
            {t:"We’ll disable his account on Friday at 4:00 p.m.", flag:false, why:"The account closes at the same time that his last day ends."},
            " ",
            {t:"He can keep his staff card as a souvenir.", flag:true, why:"If the card still works, it opens the building. Cancel it, and give him a photo of it instead."},
            " ",
            {t:"The office manager will answer his customers from Monday.", flag:false, why:"His customers will have someone new to talk to from Monday."},
            " ",
            {
              t:"The alarm code stays the same, because everyone is used to it.",
              flag:true,
              why:"The designer knows this code. When someone leaves, shared codes have to change."
            }
          ]
        },
        {
          id:"t6u1-l5-x6",
          after:3,
          type:"explain",
          q:"You work in IT. A coworker who moved from the front desk to finance says, “Why are you taking away my front desk access? Don’t you trust me?” Write a kind and clear answer.",
          model:"I trust you, and this has nothing to do with your work. Everyone gets the access that their job needs now, and I do the same with my own accounts. If somebody stole your password, they could open three systems today. After the change, it would be one. If you still need something at the front desk, tell me what and until when, and we’ll set it up.",
          points:["Says that it isn’t about trust", "Explains how it protects the coworker or the organization", "Offers a way to get access again"],
          size:"3–4 sentences"
        }
      ],
      apply:{
        intro:"Use your place from lesson 1, or your own accounts at home.",
        tasks:[
          {
            t:"Write a leaving checklist",
            how:[
              "Choose a role: a coach, a cashier, a page admin, a babysitter with a door code.",
              "List everything that this person can open or enter, including shared passwords and codes.",
              "For each item, write who closes it and when."
            ],
            write:"Role… can open… closed by… on…"
          },
          {
            t:"Compare two lists",
            how:[
              "Take one shared thing: a streaming account, a cloud folder, a group chat.",
              "List the people who should have access. Then list the people who do.",
              "Look at the difference before you change anything. There may be a good reason."
            ],
            write:"Should have… do have… the difference… what I’ll do…"
          }
        ],
        proof:"A leaving checklist with names and times, and one comparison of who should have access and who has it."
      },
      read:[{book:"ofis", where:"Chapter 5, Section 5.2 “Security Technologies and Solutions”"}],
      sources:[
        {
          t:"CISA and MS-ISAC (February 15, 2024), AA24-046A: Threat actor leverages compromised account of former employee to access state government organization",
          url:"https://cisa.gov/news-events/cybersecurity-advisories/aa24-046a"
        },
        {
          t:"Information Age, Australian Computer Society (June 17, 2024), Fired IT worker jailed for deleting servers",
          url:"https://ia.acs.org.au/article/2024/fired-it-worker-jailed-for-deleting-servers.html"
        },
        {
          t:"BankInfoSecurity (June 14, 2024), NCS insider’s prison sentence highlights enterprise risk flaws (for the company’s statement; the article gives the wrong year for the events)",
          url:"https://www.bankinfosecurity.com/ncs-insider-prison-sentence-highlights-enterprise-risk-flaws-a-25527"
        },
        {
          t:"NIST SP 800-53 Rev. 5 (account management AC-2, personnel termination PS-4, personnel transfer PS-5)",
          url:"https://doi.org/10.6028/NIST.SP.800-53r5"
        },
        {
          t:"IAPP (January 3, 2019), First GDPR fine in Portugal issued against hospital for three violations",
          url:"https://iapp.org/news/a/first-gdpr-fine-in-portugal-issued-against-hospital-for-three-violations"
        }
      ]
    },
    {
      id:"t6u1-l6",
      title:"Buying, building or subscribing",
      minutes:55,
      goals:[
        "Explain three ways to get a system, and what each one costs over time",
        "Compare the total cost over several years, and look beyond the first price",
        "Ask who controls changes, repairs and your information",
        "Write an exit plan before you sign"
      ],
      hook:{
        q:"In September 2013, many companies kept files with an online storage service called Nirvanix. Then it announced that it was closing. How long did the first reports give customers to move everything out?",
        options:["About two weeks", "About six months", "About a year"],
        answer:0,
        reveal:"**About two weeks.** Some customers had huge collections of video and pictures. Renting a system can be an excellent choice. It also means that you should know the way out before you go in."
      },
      learn:[
        {
          h:"Two weeks to move out",
          body:[
            {lead:"In the middle of September 2013, customers of Nirvanix heard that they had to leave."},
            "The company stored files for other companies. Its customers included a TV sports channel and a famous geography magazine. It had raised about 70 million dollars from investors, but according to a partner, the next round of money didn’t come.",
            "The first reports gave September 30 as the last day. The company later said that it was trying to keep the service open until October 15, and on October 1 it asked a court for bankruptcy protection. Either way, customers had weeks, not months. Copying a very large archive over the internet can take that long by itself.",
            "IBM, a partner of the company, offered people to help with the move. Now picture two customers. One has a second copy somewhere else and knows how to get the files out. That customer has a bad week. The other has a crisis.",
            "So, should you never rent a system? No. Many organizations rent most of their systems, and they have good reasons. But a decision about a system is really four decisions: what you pay, who repairs it, who decides about changes, and how you leave."
          ]
        },
        {
          h:"Three ways to get a system",
          body:[
            "Think about a place to live. You can build a house, buy a finished one, or rent an apartment. Nobody asks which is “best.” It depends on your money, your time and how long you’ll stay.",
            {
              table:[
                ["", "Build", "Buy and run it yourself", "Subscribe"],
                ["**Like**", "Building a house", "Buying a finished house", "Renting an apartment"],
                [
                  "**You get**",
                  "Exactly what you asked for, if you asked well",
                  "A finished program on your own machines",
                  "A finished program on the supplier’s machines"
                ],
                ["**You pay**", "A lot at the start, then for care", "A price at the start, then for care", "A smaller sum every month or year"],
                ["**Who repairs it**", "You, or the people who built it", "You, with fixes from the maker", "The supplier"],
                ["**Who decides on changes**", "You", "The maker, but you choose when", "The supplier"],
                ["**If you stop paying**", "It is still yours", "The version you have usually still works", "You lose access"]
              ]
            },
            "A **[[it-subscription|subscription]]** to a finished online program is also called software as a service, or SaaS ({{cloud-service-models}} explains the levels). An online booking system is often one. An old file server in the basement was usually bought. And the third kind? Perhaps a volunteer once built a small program for your club’s festival. It works very well until the volunteer moves away.",
            "Many organizations mix all three. They build only the part that makes them special, and buy or rent the rest."
          ]
        },
        {
          h:"Look at five years, not at the first bill",
          body:[
            "Imagine a community center that needs a booking system and has three offers. Your eye probably goes to the smallest first number. Look at the last row before you decide.",
            {
              table:[
                ["", "Subscribe", "Buy", "Build"],
                ["Start", "$600", "$5,700", "$26,000"],
                ["Each year", "$1,680", "$700", "$3,500"],
                ["**After one year**", "**$2,280**", "**$6,400**", "**$29,500**"],
                ["**After five years**", "**$9,000**", "**$9,200**", "**$43,500**"]
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 236\"><defs><marker id=\"t6u1f6\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><text class=\"s\" x=\"10\" y=\"22\" text-anchor=\"start\">Cost after one year and after five years</text><text x=\"10\" y=\"52\" text-anchor=\"start\">Subscribe</text><rect class=\"d-gold\" x=\"100\" y=\"38\" width=\"9.5\" height=\"14\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"100\" y=\"55\" width=\"37.5\" height=\"14\" stroke-width=\"1.5\"/><text class=\"s\" x=\"118\" y=\"50\" text-anchor=\"start\">$2,280</text><text class=\"s\" x=\"148\" y=\"67\" text-anchor=\"start\">$9,000</text><text x=\"10\" y=\"106\" text-anchor=\"start\">Buy</text><rect class=\"d-gold\" x=\"100\" y=\"92\" width=\"26.6\" height=\"14\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"100\" y=\"109\" width=\"38.3\" height=\"14\" stroke-width=\"1.5\"/><text class=\"s\" x=\"136\" y=\"104\" text-anchor=\"start\">$6,400</text><text class=\"s\" x=\"149\" y=\"121\" text-anchor=\"start\">$9,200</text><text x=\"10\" y=\"160\" text-anchor=\"start\">Build</text><rect class=\"d-gold\" x=\"100\" y=\"146\" width=\"123\" height=\"14\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"100\" y=\"163\" width=\"181\" height=\"14\" stroke-width=\"1.5\"/><text class=\"s\" x=\"230\" y=\"158\" text-anchor=\"start\">$29,500</text><text class=\"s\" x=\"288\" y=\"175\" text-anchor=\"start\">$43,500</text><rect class=\"d-gold\" x=\"60\" y=\"206\" width=\"14\" height=\"14\" stroke-width=\"1.5\"/><text class=\"s\" x=\"80\" y=\"218\" text-anchor=\"start\">one year</text><rect class=\"d-lup\" x=\"170\" y=\"206\" width=\"14\" height=\"14\" stroke-width=\"1.5\"/><text class=\"s\" x=\"190\" y=\"218\" text-anchor=\"start\">five years</text></svg>",
              alt:"Bars for three choices. Subscribe: $2,280 after one year and $9,000 after five. Buy: $6,400 and $9,200. Build: $29,500 and $43,500.",
              cap:"Subscribe looks far cheaper than buy after one year. After five, they are almost equal."
            },
            "The full sum over the years is the **[[total-cost-ownership|total cost of ownership]]**. In year six, buying would become the cheaper of the two. So why might the center still subscribe?",
            "Because of a cost that isn’t in the table. The bought system needs about three hours of somebody’s time each month, for updates and backups. Perhaps nobody there has three hours. **Time is a cost, even when no bill arrives.**"
          ]
        },
        {
          h:"Fit: change the program, or change the work?",
          body:[
            "No finished program fits perfectly. Imagine that three of your classes start at a quarter past the hour, and the booking system allows only full and half hours. There are two ways to go on.",
            {
              list:[
                "**Ask for a change.** The supplier may add quarter hours for a fee. Then every new version has to be tested with that special change.",
                "**Change the work.** The three classes could start at half past."
              ]
            },
            "Ask the three teachers before you pay. If they don’t mind, moving the classes is the cheaper way, and it often is. A finished program contains the habits of many organizations, and some of them are better than ours.",
            "Not always, though. A health room’s rule about privacy is not a habit. It has to stay. If a program can’t respect it, you need another program. So sort your wishes before you talk to a seller: **must have, nice to have, only a habit.**"
          ]
        },
        {
          h:"Your turn 1: choose a way",
          body:[
            {h:"Your turn 1"},
            "For each practice case, choose *build*, *buy* or *subscribe*. Write one reason, and one question to ask before you decide.",
            {
              ol:[
                "A bakery with four people wants to send a newsletter to its customers.",
                "A music museum has an unusual collection of 9,000 sounds. No program that it has tried can describe them well.",
                "A workshop in the mountains loses its internet connection several times a week. It needs a program for its stock."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Case", "A good choice", "Reason", "Question to ask"],
                ["Newsletter", "Subscribe", "Many good services exist, and four people have no time to run a server", "Can we take our address list with us?"],
                ["Sound museum", "Perhaps build a small part", "This is what makes the museum special", "Who will look after it in five years?"],
                ["Mountain workshop", "Buy", "It has to work without the internet", "Who installs updates and makes backups?"]
              ]
            },
            "Another choice can be right if your reason fits. A museum might first ask three other museums what they use. Someone may have built it already."
          ]
        },
        {
          h:"An exit plan, before you sign",
          body:[
            "When you enter a theater, you see the exit signs. Nobody thinks that the owner expects a fire. An **[[it-exit-plan|exit plan]]** is the same idea: how you would leave a system, written down on a calm day.",
            {
              ol:[
                "**Can we get our information out?** In which format? An open one, such as a [[csv]] table, can be read by other programs.",
                "**Is anything missing?** Try it now, not on the last day.",
                "**How long would we have?** Look in the contract for the number of days.",
                "**Who else offers this?** One name is enough for a start.",
                "**What must be deleted afterward,** and who confirms it?"
              ]
            },
            "The second question needs a real test. Ask for a full export and open it. Perhaps all the bookings are there, but the notes, such as “chair with arms,” are missing. Tell the supplier now, while you still have time. A later version may include them.",
            "If leaving becomes so hard that you stay against your will, that is [[vendor-lock-in|vendor lock-in]]. An exit test once a year is cheap protection.",
            {key:"Ask how you get out before you ask how you get in."}
          ]
        },
        {
          h:"The free tool with 60 phone numbers in it",
          body:[
            {
              ex:"An events manager needs a quick survey about a spring festival. He finds a free tool, signs up with his private email and types in 60 volunteers’ names and phone numbers. It works in ten minutes. He is proud of it, and he has a right to be.",
              label:"Example: a quick survey"
            },
            "Suppose that you notice it by chance. Don’t scold him. Ask three questions: *Who can see the list? What happens to it when you leave? What does the company do with the numbers?* An honest answer to all three is often “I don’t know.”",
            "Then look for a checked way to do the same job. The organization’s own online office programs may have a survey form. The questions can move there, and the list can be deleted from the free tool. People choose their own tools when the official way is slow or unknown. The best answer is a quick, friendly official way.",
            {h:"Where you’ll see this"},
            {
              list:[
                "**Phone apps.** Free, paid once or paid monthly? Add up two years before you choose.",
                "**A gym, a photo service, a school’s learning site.** Look for “Export” or “Download your data,” and try it once.",
                "**A new system at work.** Ask which old habit it will change, and tell the team before the first day."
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
                ["Comparing only the first bill", "Compare the total over the years that you expect to use it."],
                ["“It’s in the cloud, so it’s safe forever.”", "The supplier looks after the machines. The way out is your job."],
                ["Building because “our case is special”", "Ask which part is special. Buy or rent the rest."],
                ["Letting the seller describe your needs", "Write *must have, nice to have, only a habit* first."]
              ]
            },
            {h:"Key terms"},
            {terms:["it-subscription", "total-cost-ownership", "it-exit-plan", "vendor-lock-in", "saas"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u1-l6-x1",
          after:1,
          type:"sort",
          q:"A program can be built for you, bought and run by you, or rented as a subscription. Which way does each statement fit best?",
          buckets:["Build", "Buy and run it", "Subscribe"],
          items:[
            {t:"“If we stop paying, we can’t open it.”", b:2, why:"With a subscription, the program runs on the supplier’s machines. If you stop paying, you lose access."},
            {t:"“It does exactly what we asked for, and nobody else has it.”", b:0, why:"The program was made for this one organization."},
            {t:"“It is on our own server, and we decide when to update it.”", b:1, why:"The organization bought a finished program and runs it on its own server."},
            {t:"“The new version was there on Monday. Nobody asked us.”", b:2, why:"With a subscription, the supplier decides when the program changes."},
            {t:"“The person who wrote it has left, and nobody understands it.”", b:0, why:"This can easily happen when a program is made only for you."},
            {t:"“We paid once, and the 2021 version still works here.”", b:1, why:"You can keep a program that you bought, although it may not get any more fixes."}
          ]
        },
        {
          id:"t6u1-l6-x2",
          after:2,
          type:"number",
          q:"A yoga studio can subscribe to a program for $45 a month, with no start fee. Or it can buy one for $1,300 and pay $200 a year for support. What is the difference in total cost after **three years**? (Give a positive number of dollars.)",
          answer:280,
          tol:0,
          unit:"dollars",
          why:"The subscription costs 45 × 36 = $1,620. Buying costs 1,300 + 3 × 200 = $1,900. The difference is 1,900 − 1,620 = $280, so subscribing is a little cheaper after three years.",
          wrongs:[
            {v:320, tol:0, why:"You left out the support costs. Add $200 for each of the three years."},
            {v:1165, tol:0, why:"You calculated 1,300 − 135, which is only three months of the subscription. Three years are 36 months. Don’t forget the support either."},
            {v:1765, tol:0, why:"You got the support right, but you counted only three months of the subscription."}
          ],
          hint2:"Three years are 36 months. Work out both totals first."
        },
        {
          id:"t6u1-l6-x3",
          after:3,
          type:"mcq",
          q:"A dentist’s office wants to buy a finished program. The office always prints bills on blue paper, and the program can’t set a paper color. The seller offers a special version for $4,000. What is the best first question?",
          options:[
            {t:"“Can we pay the $4,000 in monthly parts?”", why:"Monthly parts don’t help if the change isn’t needed at all. The office should ask that first."},
            {t:"“Is the blue paper a real need, or only a habit?”", ok:true, why:"If the blue paper is only a habit, the office can use white paper. It would save $4,000 and future trouble."},
            {t:"“Can we build our own program, with blue paper?”", why:"A program of their own would cost far more, and it’s still only about blue paper."},
            {t:"“Is there a darker blue that the program accepts?”", why:"The program can’t set any paper color, and it isn’t clear that the color matters at all."}
          ]
        },
        {
          id:"t6u1-l6-x4",
          after:6,
          type:"order",
          q:"A theater wants to test its exit plan for a ticket system. Put the steps in order.",
          items:[
            {t:"Ask the system for a full export", why:"You need the exported file first, or you have nothing to test."},
            {t:"Open the file in a different program", why:"If only the old program can read the file, the export doesn’t help you."},
            {t:"Compare it with ten bookings you can see on the screen", why:"With a small sample like this, you quickly see what is missing."},
            {t:"Tell the supplier what was missing", why:"After the comparison, you can tell the supplier what you need."},
            {t:"Write the result and the date in the asset list", why:"When you test again next year, you can start from these notes."}
          ]
        },
        {
          id:"t6u1-l6-x5",
          after:6,
          type:"spot",
          q:"A sales page describes a program for clubs. Tap the parts where you should **ask a question before you sign**.",
          ask:"needs a question before you sign",
          parts:[
            {t:"It costs $20 a month for up to 200 members.", flag:false, why:"The page gives a clear price and a clear limit."},
            " ",
            {t:"You can cancel, and your data will be available for a limited time.", flag:true, why:"“Limited” could mean only two weeks, and that may be too short. Ask how long it is."},
            " ",
            {t:"You can download your member list as a CSV table.", flag:false, why:"This is good. CSV is an open format, so other programs can read the list."},
            " ",
            {t:"Other data can be provided in our own format.", flag:true, why:"Ask which data they mean, and if any other program can read their format."},
            " ",
            {t:"Help is available by email from Monday to Friday.", flag:false, why:"This line tells you clearly when and how you’ll get help."}
          ]
        },
        {
          id:"t6u1-l6-x6",
          after:2,
          type:"explain",
          q:"A director compares two booking systems. She says, “The subscription is only $140 a month. The other one costs $5,700. The choice is easy!” The subscription also has a start fee of $600, and support for the other system costs $700 a year. Explain what she should compare, and why she may still be right.",
          model:"The two numbers can’t be compared directly, because one is paid every month and the other at the start. Over five years, with the start fee, the subscription costs about $9,000. The other system costs about $9,200 with support. So the price is nearly the same. The subscription may still be the better choice, because the supplier does the updates and backups, and our own team may have no time for them. We should also ask how we get our bookings out if we leave.",
          points:["Compares totals over the same number of years", "Mentions a cost or a benefit that isn’t in the price", "Doesn’t make the director feel foolish"],
          size:"3–4 sentences"
        }
      ],
      apply:{
        intro:"Choose one system from your list in lesson 3, or a paid app that you use.",
        tasks:[
          {
            t:"Work out the cost over three years",
            how:[
              "Write the price at the start and the price each month or year.",
              "Add the time that somebody spends on it. Guess the hours per month, and say that it is a guess.",
              "Compare it with one other choice, even if the other choice is paper."
            ],
            write:"System… start… each year… after three years… hours… other choice…"
          },
          {
            t:"Write a short exit plan",
            how:[
              "Find out if you can export your information, and in which format.",
              "Try it if you can. Look for something that is missing.",
              "Write what you would use in its place."
            ],
            write:"I can export… the format is… missing… I would move to…"
          }
        ],
        proof:"A three-year cost for one system, and an exit plan in three or four lines."
      },
      read:[
        {
          book:"ofis",
          where:"Chapter 4, Section 4.1 “Systems Analysis and Design for Application Development”",
          note:"How professionals find out what is needed before they build or buy."
        }
      ],
      sources:[
        {
          t:"eWeek (September 2013), Nirvanix going under, gives customers two weeks’ notice",
          url:"https://www.eweek.com/storage/nirvanix-going-under-gives-customers-two-weeks-notice/"
        },
        {
          t:"InfoQ (October 4, 2013), Nirvanix shuts down",
          url:"https://www.infoq.com/news/2013/10/nirvanix-shuts-down"
        },
        {
          t:"TechCrunch (September 27, 2013), It’s official, the Nirvanix cloud storage service is shutting down",
          url:"https://techcrunch.com/2013/09/27/its-official-the-nirvanix-cloud-storage-service-is-shutting-down"
        },
        {t:"NIST SP 800-145: The NIST Definition of Cloud Computing (2011)", url:"https://doi.org/10.6028/NIST.SP.800-145"},
        {t:"UK National Cyber Security Centre: Asset management (guidance)", url:"https://www.ncsc.gov.uk/guidance/asset-management"}
      ]
    },
    {
      id:"t6u1-l7",
      title:"When one system stops: a day without IT",
      minutes:65,
      goals:[
        "Explain why one failure can stop many other things",
        "Predict what still works when one system is down",
        "Prepare a simple paper plan for a day without a system",
        "Draw a map of a small organization’s systems and mark its weak points"
      ],
      hook:{
        q:"On July 19, 2024, a security company sent a faulty update to computers around the world. Airports, banks, shops and doctors’ offices had trouble. How long was the faulty update available before the company took it back?",
        options:["78 minutes", "About 8 hours", "About 3 days"],
        answer:0,
        reveal:"**78 minutes.** Microsoft estimated that about 8.5 million Windows computers were affected, less than one percent of all Windows machines. This lesson explains how so few minutes and so small a share could stop so much."
      },
      learn:[
        {
          h:"78 minutes in July",
          body:[
            {lead:"At 04:09 UTC on July 19, 2024, the security company CrowdStrike released a small update."},
            "Its program protects the computers of many large organizations. It looks for signs of an attack, so it works very close to the operating system, and it gets new information often. This update told it what new attacks might look like. It wasn’t an attack. It was a mistake.",
            "A checking tool should have caught the mistake, but the tool had a fault too. On Windows computers that were online and received the file, the program tried to read information that wasn’t there. Windows stopped and showed a blue screen. Mac and Linux computers were not affected.",
            "At 05:27 UTC, the company took the update back. Computers that connected later were fine. But a machine that crashes when it starts can’t easily download the cure. Many had to be repaired by a person, one at a time.",
            "Why did it matter so much? According to Microsoft, because many of the customers run critical services. **The number of computers was small. The number of people who depended on them was not.** Afterwards, the company promised to send updates to a small group first, and to widen the group step by step."
          ]
        },
        {
          h:"Dependencies: what needs what",
          body:[
            "A **[[it-dependency|dependency]]** is something that another thing needs in order to work. A lamp depends on a switch, a wire and a power station. When the power station stops, the lamp is not broken, but the room is dark.",
            "If many things depend on one part, and there is no second one, that part is a **[[it-single-point-of-failure|single point of failure]]**. It can be a machine, a supplier, a password or a person.",
            "**Practice case:** a community center has three buildings. The main building has the offices, the old file server and an internet line. The café is across the street, and it uses the same line. The annex, two kilometers away, has classrooms and its own line. The booking system and email are online. You’ll use this case until the end of the lesson.",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t6u1f7\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-rose\" x=\"80\" y=\"8\" width=\"180\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"34.5\" text-anchor=\"middle\">Main building internet</text><path class=\"d-ink\" d=\"M120 52 L62 86\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f7)\"/><path class=\"d-ink\" d=\"M170 52 V86\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f7)\"/><path class=\"d-ink\" d=\"M220 52 L278 86\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f7)\"/><rect class=\"d-gold\" x=\"8\" y=\"88\" width=\"104\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"60\" y=\"110\" text-anchor=\"middle\">Office</text><text class=\"s\" x=\"60\" y=\"127\" text-anchor=\"middle\">computers</text><rect class=\"d-gold\" x=\"118\" y=\"88\" width=\"104\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"110\" text-anchor=\"middle\">Café building</text><text class=\"s\" x=\"170\" y=\"127\" text-anchor=\"middle\">café, youth club</text><rect class=\"d-panel\" x=\"228\" y=\"88\" width=\"104\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"280\" y=\"110\" text-anchor=\"middle\">Door list</text><text class=\"s\" x=\"280\" y=\"127\" text-anchor=\"middle\">updates</text><path class=\"d-ink\" d=\"M60 140 V176\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f7)\"/><path class=\"d-ink\" d=\"M170 140 V176\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f7)\"/><rect class=\"d-lup\" x=\"8\" y=\"178\" width=\"104\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"60\" y=\"198.5\" text-anchor=\"middle\">Bookings</text><text class=\"s\" x=\"60\" y=\"215.5\" text-anchor=\"middle\">and email,</text><text class=\"s\" x=\"60\" y=\"232.5\" text-anchor=\"middle\">from here</text><rect class=\"d-lup\" x=\"118\" y=\"178\" width=\"104\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"198.5\" text-anchor=\"middle\">Card reader</text><text class=\"s\" x=\"170\" y=\"215.5\" text-anchor=\"middle\">no card</text><text class=\"s\" x=\"170\" y=\"232.5\" text-anchor=\"middle\">payments</text><rect class=\"d-sage\" x=\"228\" y=\"178\" width=\"104\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"280\" y=\"198.5\" text-anchor=\"middle\">Doors</text><text class=\"s\" x=\"280\" y=\"215.5\" text-anchor=\"middle\">known cards</text><text class=\"s\" x=\"280\" y=\"232.5\" text-anchor=\"middle\">still work</text><rect class=\"d-sage\" x=\"20\" y=\"268\" width=\"300\" height=\"50\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"289\" text-anchor=\"middle\">The annex has its own internet line</text><text class=\"s\" x=\"170\" y=\"306\" text-anchor=\"middle\">classes there go on</text></svg>",
              alt:"A map of what depends on the main building’s internet line. The office computers need it to reach the booking system and email. The café building across the street needs it, so the card reader there depends on it too. The door system needs it to send new card lists to the annex, but known cards still open the doors. The annex has its own internet line, so classes there go on.",
              cap:"The café is across the street, and it uses the main building’s line. You can see this on the map, but not from the street."
            },
            "The map makes a prediction possible. If someone cuts that one line, customers at the café can’t pay by card. Nobody at the café has done anything wrong, and nothing at the café is broken."
          ]
        },
        {
          h:"How England’s doctors worked that day",
          body:[
            "One of the systems affected on July 19 was EMIS, which many family doctors in England use for appointments and patient records. The health service said that most family doctors’ offices had disruption. It asked patients to come to their appointments unless they were told not to.",
            "It also described how the offices went on: with paper patient records, handwritten prescriptions and the telephone. It knew of no effect on emergency calls.",
            "That is slower, and nobody would choose it for a normal Friday. But the work went on. A way to go on without the system is called a **[[it-manual-fallback|manual fallback]]**. It works only if people prepared it before."
          ]
        },
        {
          h:"Practice case: a Thursday without bookings",
          body:[
            "Now imagine the same center on a bad day. A new version of the booking system has a fault, and it stops for every customer. It isn’t the center’s mistake, and the center can’t repair it.",
            {
              table:[
                ["Time", "What happened"],
                ["9:10 a.m.", "The booking system is very slow, and then it shows errors. IT tries a second computer and a phone: the same."],
                ["9:20", "It stops completely. IT calls the supplier, who has seen it too and is looking for the cause."],
                ["9:30", "IT puts a sign at the door and writes to all staff: what is down, what works, when the next message will come."],
                ["9:45", "A class is about to begin in Room 3. Nobody knows who has booked it. The teacher writes the names on paper."],
                ["10:30", "Second message: “No news yet. Next message at 11:30.”"],
                ["11:30", "Third message: “The supplier has put the old version back. They are still repairing what the new one left behind. Next message at 12:30.”"],
                ["1:25 p.m.", "The booking system works. Two people type in the names from the paper."]
              ]
            },
            "What is hard here? Not the paper. The hard part is that nobody can see **today’s** classes. The evening lists are printed at 5:00 p.m., but this is the morning, and the names are inside the system that has stopped.",
            "What helps? The messages. Look at the one from 10:30. It has no solution in it, and it still helps. People know that someone is working on it, and when to look again. The other systems help too: email, doors and the café work all day."
          ]
        },
        {
          h:"The paper-day folder",
          body:[
            "After a day like that, you can make a folder for the front desk. It costs a few sheets of paper a day.",
            {
              list:[
                "**Today’s and tomorrow’s class lists**, printed at 5:00 p.m. the day before",
                "**A blank form** for new bookings, with the same fields as the screen",
                "**Phone numbers**: teachers, the supplier, the other buildings",
                "**One page of steps**: who writes the messages, who decides to use the folder, who types everything in later"
              ]
            },
            "Think about what the folder can’t do. A booking made at 6:00 p.m. yesterday isn’t on this morning’s list. So the front desk asks each visitor, “When did you book?” A fallback is never as good as the system. You decide which weaknesses you can accept.",
            "And one warning: the folder has names in it. It belongs in a locked drawer, and old pages go into the shredder."
          ]
        },
        {
          h:"Your turn 1: what still works?",
          body:[
            {h:"Your turn 1"},
            "Back to our practice center. A digging machine cuts the internet cable at the main building at 11:00 a.m. The electricity is fine. Use the map from this lesson. For each line, write *works* or *doesn’t work*, and why.",
            {
              ol:[
                "The café across the street takes a card payment.",
                "A teacher at the annex opens her class list in the booking system.",
                "The finance manager opens a file on the old file server. Both of them are in the main building.",
                "A volunteer’s new door card, made at 11:30, opens the door at the annex.",
                "The director reads her work email on her phone, away from the building."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["What", "Answer", "Why"],
                ["Card payment at the café", "Doesn’t work", "The café uses the main building’s line."],
                ["Class list at the annex", "Works", "The annex has its own line, and the booking system is online."],
                ["File on the old server", "Works", "The path is inside the building. It doesn’t need the internet."],
                ["New door card at the annex", "Doesn’t work yet", "The new card list can’t travel from the main building to the annex."],
                ["Email on the director’s phone", "Works", "The email service is online, and the phone has mobile data."]
              ]
            },
            "So *“the internet is down”* is true for one building, and only for some of its work. Did you get the first one wrong? Many people would, because nobody can see that line from the street. A café like this can keep a sign ready: “Cash only today, sorry!”"
          ]
        },
        {
          h:"What must come back first?",
          body:[
            "You can’t prepare everything equally well. Ask one question about each system: **how long can we manage without it?** The person who does the work should answer, not IT. Here are our practice center’s answers.",
            {
              table:[
                ["System", "How long is fine?", "What we do in the meantime"],
                ["Booking system", "About half a day", "Paper-day folder"],
                ["Card reader", "About a day", "Cash, with a sign"],
                ["Finance program", "A few days, but not at the end of the month", "Wait"],
                ["Old photo archive", "Two weeks", "Nothing"]
              ]
            },
            "The answers tell IT where to begin, and where a second line or a spare machine is worth the money. A second internet line may look too expensive at first. The first two rows, next to each other, are a good reason to ask for an offer.",
            "When everything works again, hold a short meeting. What did we see first? What surprised us? What will we change? Leave out *whose fault was it?* People who are afraid will hide the next small problem. An {{short-reports|incident report}} is a good place for the answers."
          ]
        },
        {
          h:"Practice: map a small clinic",
          body:[
            "Now put the unit together. Here is a finished example. Imagine a small clinic with two doctors, a nurse and a front desk. Read its map, and then make your own in Apply.",
            {
              fig:"<svg viewBox=\"0 0 340 368\"><defs><marker id=\"t6u1f8\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"80\" y=\"8\" width=\"180\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"28\" text-anchor=\"middle\">★ Patient records</text><text class=\"s\" x=\"170\" y=\"45\" text-anchor=\"middle\">online, core system</text><rect class=\"d-gold\" x=\"8\" y=\"92\" width=\"100\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"58\" y=\"114\" text-anchor=\"middle\">Internet box</text><text class=\"s\" x=\"58\" y=\"131\" text-anchor=\"middle\">one, no spare</text><rect class=\"d-gold\" x=\"120\" y=\"92\" width=\"100\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"114\" text-anchor=\"middle\">Sign-in</text><text class=\"s\" x=\"170\" y=\"131\" text-anchor=\"middle\">two people</text><rect class=\"d-gold\" x=\"232\" y=\"92\" width=\"100\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"282\" y=\"114\" text-anchor=\"middle\">Supplier</text><text class=\"s\" x=\"282\" y=\"131\" text-anchor=\"middle\">call: 24 hours</text><path class=\"d-ink\" d=\"M58 92 L108 58\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f8)\"/><path class=\"d-ink\" d=\"M170 92 V58\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f8)\"/><path class=\"d-ink\" d=\"M282 92 L232 58\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u1f8)\"/><text class=\"s\" x=\"170\" y=\"166\" text-anchor=\"middle\">records need all three</text><rect class=\"d-sage\" x=\"8\" y=\"184\" width=\"154\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"85\" y=\"204\" text-anchor=\"middle\">Phone line</text><text class=\"s\" x=\"85\" y=\"221\" text-anchor=\"middle\">works without internet</text><rect class=\"d-sage\" x=\"178\" y=\"184\" width=\"154\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"255\" y=\"204\" text-anchor=\"middle\">Fridge alarm</text><text class=\"s\" x=\"255\" y=\"221\" text-anchor=\"middle\">own battery</text><rect class=\"d-rose\" x=\"8\" y=\"254\" width=\"324\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"274\" text-anchor=\"middle\">Weak points</text><text class=\"s\" x=\"170\" y=\"291\" text-anchor=\"middle\">one internet box · one person knows the settings</text><rect class=\"d-panel\" x=\"8\" y=\"316\" width=\"324\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"342.5\" text-anchor=\"middle\">Paper plan: printed list, blank forms</text></svg>",
              alt:"A map of a small clinic. The core system, patient records, is online. It needs three things: the internet box, of which there is only one; the sign-in, managed by a doctor and the front desk; and the supplier, who can be called at any hour. The phone line works without the internet, and the fridge alarm has its own battery. The weak points are the single internet box and the fact that one person knows its settings. The paper plan is a list printed at 6 p.m. and blank forms.",
              cap:"Core system on top, what it needs below, then what works alone, the weak points and the paper plan."
            },
            {
              table:[
                ["The clinic’s question", "Its answer"],
                ["What do we do if the internet box fails?", "Use a phone’s hotspot for one computer, and call the supplier of the box."],
                ["Who else knows the settings?", "Nobody. The doctor who set it up will write them down and show the front desk this week."],
                ["How long can we manage on paper?", "One day. After that, the risk of mistakes is too high."]
              ]
            },
            "It isn’t a pretty drawing, and it doesn’t have to be. It found one real problem, and the repair takes an hour."
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**“Our system is down.”** Ask, “Can you write my name on paper and call me?” Good places have a form for it.",
                "**Travel.** Keep your ticket saved on the phone or printed. The airline’s app is a dependency too.",
                "**At home.** Which phone numbers do you know without your phone? Write three on a card.",
                "**The news.** “A global outage” usually means that many places used the same supplier."
              ]
            },
            {h:"Common mistakes"},
            {
              table:[
                ["Mistake", "Better"],
                ["“Everything is down!”", "Check what still works. Then say both."],
                ["Keeping the emergency plan only on the shared drive", "Print it. The drive may be down too."],
                ["Waiting to write until there is a solution", "Say what you know, and when you’ll write again."],
                ["Using a plan that nobody has tried", "Practice for one hour on a calm day."]
              ]
            },
            {h:"Key terms"},
            {terms:["it-dependency", "it-single-point-of-failure", "it-manual-fallback", "incident-report"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u1-l7-x1",
          after:0,
          type:"mcq",
          q:"On July 19, 2024, a faulty update to a security program crashed Windows computers. It went out at 04:09 UTC and was taken back at 05:27. Which computer with that program was probably safe?",
          options:[
            {t:"One that was used only by a very careful person", why:"The update came by itself. Even a very careful person couldn’t stop it, because nobody had to click on anything."},
            {
              t:"One that was switched off until 06:00 UTC that morning",
              ok:true,
              why:"The faulty update was taken back at 05:27 UTC, so a computer that was off until 06:00 never got it."
            },
            {t:"One that had a newer and faster processor inside", why:"Fast computers got the faulty update too. The speed had nothing to do with it."},
            {t:"One that had never been attacked by criminals before", why:"A faulty update caused the problem, not an attack."}
          ]
        },
        {
          id:"t6u1-l7-x2",
          after:1,
          type:"mcq",
          q:"A travel agency has six computers, two internet lines and a spare printer. All bookings go through one website, and only one agent knows the password. What is the single point of failure that is easiest to repair today?",
          options:[
            {t:"The two internet lines, since both of them could fail", why:"The agency has two lines, so it can still work if one of them fails."},
            {t:"The six computers, since they are all getting older", why:"If one computer stops, the agency still has five others."},
            {t:"The printer, since the agency has only one spare", why:"If the printer stops, the agency can use the spare one."},
            {t:"The password, since only one person knows it", ok:true, why:"If that agent is ill, nobody can make bookings. A second account solves the problem in minutes."}
          ]
        },
        {
          id:"t6u1-l7-x3",
          after:4,
          type:"sort",
          q:"A center’s booking system has stopped. What does the paper-day folder cover?",
          buckets:["The folder helps", "The folder can’t help"],
          items:[
            {t:"A teacher needs the names for her 10:00 class", b:0, why:"The names are on yesterday’s printout, which is in the folder."},
            {t:"Somebody wants to know about a booking from 9:00 last night", b:1, why:"The list was printed at 5:00 p.m., so a booking from 9:00 p.m. isn’t on it."},
            {t:"A visitor wants to book a room for next week", b:0, why:"The visitor can fill in a blank form. Check later that nobody else has booked the same room."},
            {t:"The front desk needs the supplier’s phone number", b:0, why:"The folder has a page with important numbers, and the supplier’s is on it."},
            {t:"Someone asks how many people came last year", b:1, why:"Last year’s numbers are only in the system, but this question can wait."},
            {t:"A new employee wants to know who writes the messages", b:0, why:"The page of steps in the folder says who writes the messages."}
          ]
        },
        {
          id:"t6u1-l7-x4",
          after:4,
          type:"order",
          q:"A library’s lending system stops at 2:00 p.m. Put the first steps in a good order.",
          items:[
            {t:"Check a second computer, to see how far the problem goes", why:"For every later step, you need to know if one computer has the problem or all of them."},
            {t:"Call the supplier, and say what you have seen", why:"You’ve seen how far the problem goes, so you can describe it well. The supplier can then start work."},
            {t:"Tell the staff what is down, what works and when you’ll write again", why:"When the staff know this, nobody wastes time and nobody else calls the supplier."},
            {t:"Lend books with the paper form", why:"Lending is slower on paper, but the library can go on."},
            {t:"Type in the paper forms when the system is back", why:"The system is the official place for loans, so it has to be complete again."}
          ]
        },
        {
          id:"t6u1-l7-x5",
          after:3,
          type:"spot",
          q:"This is a message to all staff during an outage. Tap the parts that **need to be improved**.",
          ask:"needs to be improved",
          parts:[
            {t:"The booking system has been down since 9:10 a.m.", flag:false, why:"This line is clear. It says what is down and since when."},
            " ",
            {t:"Email, doors and the café work normally.", flag:false, why:"People also need to know what still works."},
            " ",
            {t:"Everything will be fine very soon.", flag:true, why:"Nobody can be sure of this yet. Say only what you know."},
            " ",
            {t:"Please use the paper forms in the folder at the front desk.", flag:false, why:"This line tells people what to do in the meantime."},
            " ",
            {t:"I’ll write again when there is something to say.", flag:true, why:"Without a time, people will call to ask. Say when you’ll write again, even if there may be no news."}
          ]
        },
        {
          id:"t6u1-l7-x6",
          after:7,
          type:"mcq",
          q:"A school asks its teams how long they can manage without each system. The kitchen says two hours for the allergy list. The office says one week for the photo archive. What follows from this?",
          options:[
            {t:"The allergy list needs a printed copy that is always up to date", ok:true, why:"The kitchen needs this list before anything else, and a mistake could hurt a child."},
            {t:"The photo archive needs a second server as soon as possible", why:"The office can manage for a week without the photo archive, so it can wait."},
            {t:"Both systems need the same plan, so that it is fair", why:"A missing allergy list can do much more harm than a missing photo archive, so the plans should be different."},
            {t:"The IT team should give its own numbers for both systems", why:"The kitchen and the office know best how long they can wait, because they do the work."}
          ]
        },
        {
          id:"t6u1-l7-x7",
          after:7,
          type:"explain",
          q:"After a day without its booking system, a center has started to print its class lists. The director asks, “We have had one bad day in five years. Why should we print lists every evening?” Give an honest answer with the cost and the benefit.",
          model:"You’re right that it is rare, and the paper costs a little each evening. But on that day, the hard part was that nobody could see who was coming. With a printed list, classes can start on time, even if the system is down for hours. It takes one person a few minutes. We could try it for three months, and stop if you think that it isn’t worth it.",
          points:["Accepts that bad days are rare", "Names the cost and the benefit", "Suggests something concrete"],
          size:"3–4 sentences"
        }
      ],
      apply:{
        intro:"This is the practice project for the unit. Choose a small clinic, shop, school or club. It can be real (without private details), or you can make one up. Your lists from lessons 1, 3 and 4 will help.",
        tasks:[
          {
            t:"Draw the map",
            how:[
              "Put the core system at the top of a page, and mark it with a star.",
              "Below it, draw what it needs: internet, sign-in, supplier, electricity, a person.",
              "Add the other systems from the table in lesson 3. Draw an arrow from each thing to what depends on it.",
              "Circle every part that exists only once."
            ],
            write:"Core system ★… it needs… other systems… parts that exist only once…"
          },
          {
            t:"Remove one part",
            how:["Cover one circled part with your hand. What stops? What still works?", "Write how long the place could manage, and what people would do."],
            write:"Without… , … stops, … still works. We could manage for… We would…"
          },
          {
            t:"Write the paper-day page",
            how:[
              "On one page, write who decides, who writes the messages, which lists are printed and when, and who types everything in later.",
              "Use names of roles, such as *front desk*, and not real people’s names."
            ],
            write:"Who decides… messages… printed lists… forms… after it is over…"
          },
          {
            t:"Present it in the Writing Lab",
            how:["Write one page for the person who runs the place. Use plain words.", "Check it with the list, and then compare it with the clinic in this lesson."]
          },
          {
            lab:"write",
            tool:"draft",
            task:"t6u1-l7-map",
            t:"A map and a plan for one small organization",
            prompt:"Write one page for the person who runs the place. Describe its core system, what that system depends on, one weak point, and what people will do on a day without it. Use plain words, and leave out private details.",
            words:[180, 350],
            rubric:[
              "The first two sentences say what the place is and which system is the core",
              "Three or more dependencies are named",
              "One weak point is explained with its effect on people",
              "The plan for a bad day says who does what",
              "A reader who isn’t technical can follow it"
            ]
          }
        ],
        proof:"A map with the core system, its dependencies and the parts that exist only once, and one page that a non-technical boss could use."
      },
      read:[
        {
          book:"ofis",
          where:"Chapter 5, Section 5.2 “Security Technologies and Solutions”",
          note:"Background on protecting the systems that an organization depends on."
        }
      ],
      sources:[
        {
          t:"CrowdStrike (July 2024), Preliminary Post Incident Review: content configuration update impacting the Falcon sensor and Windows",
          url:"https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/"
        },
        {
          t:"CrowdStrike (August 6, 2024), Channel File 291 Incident: Root Cause Analysis",
          url:"https://crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf"
        },
        {
          t:"Microsoft (July 20, 2024), Helping our customers through the CrowdStrike outage",
          url:"https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/"
        },
        {t:"NHS England (July 2024), Response to global IT outage", url:"https://england.nhs.uk/2024/07/response-to-global-it-outage"},
        {t:"NIST SP 800-34 Rev. 1: Contingency Planning Guide for Federal Information Systems", url:"https://csrc.nist.gov/pubs/sp/800/34/final"}
      ]
    }
  ],
  bank:[
    {
      id:"t6u1-q01",
      lesson:"t6u1-l1",
      level:1,
      q:"In IT, what is an **asset**?",
      options:[
        {t:"Anything expensive that has a plug", why:"An asset doesn’t have to be expensive or have a plug. An account can be an asset too."},
        {t:"Anything that has value for the organization", ok:true, why:"Devices are assets, and so are programs, accounts and information."},
        {t:"Any device that is less than five years old and works", why:"Old devices are assets too, and they often need the most care."},
        {t:"Any program that the IT team wrote itself", why:"Most assets were made by somebody else."}
      ]
    },
    {
      id:"t6u1-q02",
      lesson:"t6u1-l1",
      level:1,
      q:"Which job is **upkeep**?",
      options:[
        {t:"Showing a new teacher how to use the projector", why:"The teacher needs help, so this is support for one person."},
        {t:"Choosing a new booking system for next year", why:"A new booking system is a change."},
        {t:"Repairing a cash register that stopped at lunchtime", why:"The cash register has already failed, so repairing it is support."},
        {t:"Testing the backups before anyone needs them", ok:true, why:"Testing backups is upkeep. It keeps things working before they fail."}
      ]
    },
    {
      id:"t6u1-q03",
      lesson:"t6u1-l1",
      level:2,
      q:"You make an asset list for a bakery. You write down the oven computer, two laptops and a printer. What is the most important thing to add?",
      options:[
        {t:"The accounts and contracts the bakery depends on", ok:true, why:"Your list has only things that you can touch. A lost account or a contract that has ended can stop the bakery too."},
        {t:"The colors and sizes of the laptops and the printer", why:"If something goes wrong, colors and sizes don’t help anybody."},
        {t:"The names of customers who like the bakery’s website", why:"Customers’ names are private information, and they don’t belong in an asset list."},
        {t:"The prices of newer laptops in three different shops", why:"The prices are useful when you want to buy a laptop, but the bakery doesn’t have these laptops."}
      ]
    },
    {
      id:"t6u1-q04",
      lesson:"t6u1-l1",
      level:2,
      q:"The reminder for a yearly software license goes to one employee, who is about to leave. What is the best fix?",
      options:[
        {t:"Ask the employee to remember it after leaving", why:"You can’t depend on somebody who has already left."},
        {t:"Cancel the license, because it is a risk", why:"People still need the program. Only the reminder is a problem."},
        {t:"Send reminders to a shared mailbox that two people read", ok:true, why:"Two people see the reminder, so it doesn’t matter if one of them leaves."},
        {t:"Write the date on a paper note and give it to the director", why:"The reminder would still depend on one person, and now also on one piece of paper."}
      ]
    },
    {
      id:"t6u1-q05",
      lesson:"t6u1-l1",
      level:3,
      q:"At a clinic, patients complain that the website shows the wrong opening hours. The website works well, and the staff can edit it. Who should correct the hours?",
      options:[
        {
          t:"The company that hosts the website, since the page is on its computers",
          why:"The host makes sure that people can open the page. It doesn’t know when the clinic is open."
        },
        {t:"The IT team, since every problem on a screen belongs to IT", why:"The system works, but the information in it is wrong. IT doesn’t decide the opening hours."},
        {t:"Nobody yet, because patients can call the clinic and ask", why:"If nobody corrects the hours, they’ll mislead the next patient too."},
        {t:"The person at the clinic who decides the hours", ok:true, why:"IT looks after the system, but the clinic is responsible for the information in it."}
      ]
    },
    {
      id:"t6u1-q06",
      lesson:"t6u1-l1",
      level:3,
      q:"A museum has one IT person. She spends all day on requests. The number of requests has grown each month, although nothing new was bought. Which explanation fits best?",
      options:[
        {t:"Visitors to the museum are using its Wi-Fi too much", why:"This could make the Wi-Fi slow, but it doesn’t explain so many different requests."},
        {t:"Upkeep has been waiting, so more things now fail", ok:true, why:"She spends all her time on requests, so there’s none left for upkeep. More things fail, and she gets even more requests."},
        {t:"The museum’s staff have become less careful with devices", why:"It’s possible, but the story doesn’t mention it. It also puts the blame on people first."},
        {t:"The IT person answers too quickly, so people ask more", why:"People may ask a few more questions when they get fast answers, but this doesn’t make things break."}
      ]
    },
    {
      id:"t6u1-q07",
      lesson:"t6u1-l2",
      level:1,
      q:"Which of these is **data** in a library’s lending system?",
      options:[
        {t:"The scanner that reads the cards", why:"You can touch the scanner, so it’s hardware."},
        {t:"The date a book must come back", ok:true, why:"The date is a fact that the system keeps."},
        {t:"The rule for damaged books", why:"A rule is part of the process."},
        {t:"The program at the desk", why:"A program is software."}
      ]
    },
    {
      id:"t6u1-q08",
      lesson:"t6u1-l2",
      level:1,
      q:"What is a **workaround**?",
      options:[
        {t:"A plan for replacing old computers", why:"A plan to replace old computers is a change project."},
        {t:"A second copy of an important file", why:"A second copy of a file is a backup."},
        {t:"An unofficial way to get a job done", ok:true, why:"People use a workaround when the official way is broken or slow."},
        {t:"A long test before a new system starts its work", why:"A test like this is part of a project."}
      ]
    },
    {
      id:"t6u1-q09",
      lesson:"t6u1-l2",
      level:2,
      q:"Two families arrive for the same party room. The program worked, and both bookings were typed correctly. One was in the program, and one was in a paper book. Which part failed?",
      options:[
        {t:"Data, because one of the two names was wrong", why:"Both bookings were typed correctly, so the names weren’t the problem."},
        {t:"Hardware, because the paper book isn’t a computer", why:"The book isn’t the problem. Paper can work well if everyone uses the same book."},
        {t:"Software, because it accepted a double booking", why:"The program never saw the second booking, because it was in the paper book."},
        {t:"Process, because there were two places to book", ok:true, why:"With one official place for bookings, everyone would have seen that the room was taken."}
      ]
    },
    {
      id:"t6u1-q10",
      lesson:"t6u1-l2",
      level:2,
      q:"Which process line is the easiest to follow?",
      options:[
        {t:"“Keys should always be returned as soon as possible.”", why:"This line doesn’t say who returns the keys, when or where."},
        {t:"“The last teacher puts the keys in the red box by 9:00 p.m.”", ok:true, why:"This line tells you who does what, where and when."},
        {t:"“Everybody is responsible for the keys when the building closes.”", why:"When everybody has a job, often nobody does it, because each person thinks that someone else will."},
        {t:"“Please remember how important it is to look after the keys.”", why:"The line only asks people to remember something. It doesn’t give them a step to follow."}
      ]
    },
    {
      id:"t6u1-q11",
      lesson:"t6u1-l2",
      level:3,
      q:"After a new cash register program arrives, a shop’s staff add up sales on paper each evening, “to be safe.” The paper total and the program’s total have differed twice. What should the owner do first?",
      options:[
        {t:"Stop the paper totals, since the program can’t be wrong", why:"The program could be wrong, or somebody could have typed in a wrong number. The paper totals helped to find the difference."},
        {t:"Go back to the old cash register, since the new one has failed", why:"It isn’t clear yet that the program caused the difference."},
        {t:"Compare the two days, sale by sale, to find the cause", ok:true, why:"The paper totals are a useful check. If the owner compares each sale, the cause will show up."},
        {t:"Ask the staff to trust new technology more in the future", why:"The staff found a real difference, and trust won’t explain it."}
      ]
    },
    {
      id:"t6u1-q12",
      lesson:"t6u1-l2",
      level:3,
      q:"A school buys a new program for grades. In the first week, half the grades are missing. The program passes every test, and the network is fine. Which question is the most useful?",
      options:[
        {t:"Can the school get a refund for the new program?", why:"It’s too early for a refund, because the program may be fine."},
        {t:"Who had the job of moving the old grades across?", ok:true, why:"The program and the network work, so the school should look at the data and the process next. Maybe nobody had this job."},
        {t:"Which computer in the building is the slowest one?", why:"A slow computer doesn’t make half of the grades disappear."},
        {t:"Would a larger network help the program to work?", why:"The network is already fine, so a larger one wouldn’t change anything."}
      ]
    },
    {
      id:"t6u1-q13",
      lesson:"t6u1-l3",
      level:1,
      q:"What is the **core system** of an organization?",
      options:[
        {t:"The newest program that it has bought", why:"A new program isn’t always an important one for the organization."},
        {t:"The one that supports what the place exists for", ok:true, why:"For a library, the core system looks after loans. For a clinic, it looks after patients."},
        {t:"The most expensive machine in the whole of the building", why:"A machine can be very expensive, but the work may hardly depend on it."},
        {t:"The program that the IT team uses most", why:"The IT team’s own tools usually don’t support the core work of the organization."}
      ]
    },
    {
      id:"t6u1-q14",
      lesson:"t6u1-l3",
      level:1,
      q:"With **single sign-on**, what do the connected programs receive?",
      options:[
        {t:"A copy of your password, to check it again", why:"The programs never see your password, and this is one of the advantages of single sign-on."},
        {t:"A list of all the other programs that you use", why:"A program doesn’t need to know which other programs you use."},
        {t:"An answer from the directory about who you are", ok:true, why:"The directory tells the programs who you are. They trust this answer and let you in."},
        {t:"A new password that they invent for each day", why:"With single sign-on, nobody has to invent new passwords."}
      ]
    },
    {
      id:"t6u1-q15",
      lesson:"t6u1-l3",
      level:2,
      q:"A museum’s website says it opens at 9:00. The poster says 10:00. The staff agree that the shared calendar is official, and it says 10:00. What comes next?",
      options:[
        {t:"Change the calendar to 9:00, since more people read the website", why:"Many people read the website, but this doesn’t make 9:00 the right time."},
        {t:"Leave both, since visitors can call the museum and ask", why:"Visitors who believe the website will come at 9:00 and wait outside."},
        {t:"Remove the hours from every place, so nothing can be wrong", why:"If the hours aren’t written anywhere, nobody knows when to come."},
        {t:"Correct the website, since the calendar is the official place", ok:true, why:"The staff agreed that the calendar is official, so the website has to show the same time."}
      ]
    },
    {
      id:"t6u1-q16",
      lesson:"t6u1-l3",
      level:2,
      q:"Which first message helps the IT team most?",
      options:[
        {
          t:"“I can’t open files or email, but websites work. My coworker has the same problem.”",
          ok:true,
          why:"The message says what fails, what works and who else has the problem."
        },
        {t:"“Nothing works today, and I have an important meeting. Please hurry!”", why:"You can see that the person is in a hurry, but IT doesn’t learn what is wrong."},
        {t:"“I think that the server is broken again, like it was last month.”", why:"The person is guessing. IT would learn more from what they can see on the screen."},
        {t:"“Is there a problem with the computers this morning, or is it only me?”", why:"This message is friendly, but it doesn’t say what the person saw."}
      ]
    },
    {
      id:"t6u1-q17",
      lesson:"t6u1-l3",
      level:3,
      q:"A shop connects its website to its stock program, so changes travel by themselves. Someone types 100 lamps in place of 10. What is the most likely result?",
      options:[
        {t:"The website refuses the number, because it knows the shop has 10", why:"The website gets its numbers from the stock program and trusts them. It has no other source."},
        {t:"Nothing happens until a person copies the number to the website", why:"The two systems are connected, so nobody has to copy anything."},
        {t:"The website sells lamps that the shop doesn’t have", ok:true, why:"The connection sends every change to the website, and wrong numbers travel as fast as right ones."},
        {t:"The stock program corrects the mistake during the night", why:"The program can’t know how many lamps are really on the shelf."}
      ]
    },
    {
      id:"t6u1-q18",
      lesson:"t6u1-l3",
      level:3,
      q:"A charity has donors’ addresses in the finance program, in an email tool and in three private spreadsheets. Letters go to old addresses. Which plan attacks the cause?",
      options:[
        {
          t:"Make one place official, name a keeper, and update the others from it",
          ok:true,
          why:"With one official place and one keeper, everyone knows where to send a correction."
        },
        {t:"Ask everyone to check their own private spreadsheet at the end of each month", why:"There would still be five copies, and they’d show different addresses between the checks."},
        {t:"Buy a better printer, so that the addresses are easier to read", why:"People can read the addresses. The problem is that the addresses are old."},
        {t:"Combine all of the lists into a sixth list that has every address", why:"The old addresses would be in the new list too."}
      ]
    },
    {
      id:"t6u1-q19",
      lesson:"t6u1-l4",
      level:1,
      q:"What is a **permission**?",
      options:[
        {t:"A person’s name and password in a system", why:"A name and a password are part of an account."},
        {t:"One thing that a role is allowed to do", ok:true, why:"“May change a booking” is an example of a permission."},
        {t:"A letter that a new employee must sign", why:"A letter that you sign is a contract or an agreement."},
        {t:"The job title of a person in a company", why:"A job title is more like a role. A permission is only one action."}
      ]
    },
    {
      id:"t6u1-q20",
      lesson:"t6u1-l4",
      level:1,
      q:"Who should say yes before someone gets access to a folder with staff salaries?",
      options:[
        {t:"The IT person who knows how to do it", why:"IT gives the access, but the information doesn’t belong to IT."},
        {t:"The person who wants to read the folder", why:"It isn’t enough that somebody wants to read the folder."},
        {t:"Any manager who happens to be available that morning", why:"A manager from another area isn’t responsible for this information."},
        {t:"The person who is responsible for the salaries", ok:true, why:"The person who is responsible for the information decides who may see it."}
      ]
    },
    {
      id:"t6u1-q21",
      lesson:"t6u1-l4",
      level:2,
      q:"A hotel’s cleaners need to mark rooms as clean. The program also shows guests’ card details. What should the role “Cleaner” be able to do?",
      options:[
        {t:"Mark rooms as clean, without seeing card details", ok:true, why:"With this role, the cleaners can do their work and see nothing more than they need."},
        {t:"See everything, because cleaners work in every room", why:"The cleaners go into every room, but they don’t need the guests’ card details for that."},
        {t:"See everything, but promise not to look at the cards", why:"People can break a promise. It’s safer if they don’t have the access at all."},
        {t:"Nothing at all, because the program has private data", why:"Without any access, the cleaners couldn’t mark the rooms, and that’s part of their work."}
      ]
    },
    {
      id:"t6u1-q22",
      lesson:"t6u1-l4",
      level:2,
      q:"Two people at a school both need admin rights for IT work. What is the best setup?",
      options:[
        {t:"One admin account that both of them share", why:"If they share one account, nobody can tell who made a change."},
        {t:"Admin rights on the accounts they read email with", why:"If they clicked on one bad link in an email, an attacker could reach the powerful account."},
        {t:"A separate admin account for each of them", ok:true, why:"You can see who made each change, and they do their daily work with a normal account."},
        {t:"Admin rights for all the teachers, to share the work", why:"With more powerful accounts, there are more ways for things to go wrong."}
      ]
    },
    {
      id:"t6u1-q23",
      lesson:"t6u1-l4",
      level:3,
      q:"An office counts its accounts. The role “Manager” has 31 accounts, and the office has 9 managers. Which is the best first step?",
      options:[
        {t:"Delete the role, so that nobody has too much access", why:"If the role is deleted, the nine real managers lose what they need."},
        {t:"Go through the 31 accounts with someone who knows the staff", ok:true, why:"Some of these people have left, and some have changed jobs. Others may have a good reason for the role."},
        {t:"Hire more managers, so that the two numbers agree", why:"The office doesn’t need more managers. The accounts have to match the staff, not the other way around."},
        {t:"Ask all 31 people to choose a stronger password", why:"Some of these accounts may not be needed at all, and a stronger password doesn’t change that."}
      ]
    },
    {
      id:"t6u1-q24",
      lesson:"t6u1-l4",
      level:3,
      q:"A sales team asks for access to the full customer database, because it needs the number of new customers each Monday. What is the best reply?",
      options:[
        {t:"Give the access, since the team works for the same company", why:"The team works for the company, but that’s no reason to see every customer’s details."},
        {t:"Refuse, since customer data is private and can’t be shared", why:"The team only needs a total, which doesn’t show any customer’s details. It’s a reasonable wish."},
        {t:"Give the access for one Monday, to see if there are problems", why:"In one Monday, somebody could copy every record."},
        {t:"Send the team an automatic report with that number", ok:true, why:"The team only needs one number. With the report, it gets the number and doesn’t need to open the database."}
      ]
    },
    {
      id:"t6u1-q25",
      lesson:"t6u1-l5",
      level:1,
      q:"What is **access creep**?",
      options:[
        {t:"A stranger who tries many passwords at night", why:"A stranger who tries many passwords is attacking a sign-in."},
        {t:"A slow computer that opens files late", why:"A computer that opens files late has a problem with speed."},
        {t:"Access that grows because old parts are never removed", ok:true, why:"This often happens when people change jobs. They get new access and keep the old access too."},
        {t:"A rule that gives every new person the same access", why:"It’s a poor way to set up roles, but access creep means something else."}
      ]
    },
    {
      id:"t6u1-q26",
      lesson:"t6u1-l5",
      level:1,
      q:"Why do IT teams usually **disable** an account before they delete it?",
      options:[
        {t:"The files are kept, and a mistake can be undone", ok:true, why:"Nobody can use a disabled account, but nothing is lost yet. If it was a mistake, you can undo it."},
        {t:"A disabled account still lets the person read mail", why:"Nobody can sign in to a disabled account, so the person can’t read mail either."},
        {t:"Deleting an account is against the law everywhere", why:"The rules are different from place to place, and many accounts are deleted in the end."},
        {t:"Disabling is the only way to change a password", why:"You can also change a password while the account is open."}
      ]
    },
    {
      id:"t6u1-q27",
      lesson:"t6u1-l5",
      level:2,
      q:"In a small firm, IT often hears about leavers two weeks late. What is the best repair?",
      options:[
        {t:"Ask IT to walk through the offices and look for empty desks", why:"Empty desks don’t tell you who has left for good."},
        {t:"Make all passwords longer, so that old accounts are safer", why:"The former employees know their own passwords, so longer ones don’t help."},
        {t:"Close every account in summer and open it again in the fall", why:"This causes trouble for everybody, and people who leave could still use their accounts for months."},
        {t:"Have the staff list’s keeper tell IT when a date is fixed", ok:true, why:"The keeper of the staff list knows first that somebody is leaving, so this person can tell IT in time."}
      ]
    },
    {
      id:"t6u1-q28",
      lesson:"t6u1-l5",
      level:2,
      q:"An employee leaves a shop. Her account is disabled on time. Three people use one password for the supplier’s website, and she was one of them. What is still missing?",
      options:[
        {t:"The shared password has to be changed", ok:true, why:"She still remembers the shared password, and disabling her account doesn’t change it."},
        {t:"The supplier has to close down its website", why:"The supplier’s website is fine. The problem is the password that she knows."},
        {t:"Her account has to be opened again for a week", why:"If her account opens again, she has two ways in, not one."},
        {t:"The other two people have to stop using the site", why:"The other two people still need the site for their work."}
      ]
    },
    {
      id:"t6u1-q29",
      lesson:"t6u1-l5",
      level:3,
      q:"A school has 60 people on its staff list and 71 open accounts. The principal wants to delete the extra 11 today. What do you advise?",
      options:[
        {t:"Delete them today, since every extra account is a danger", why:"Some of these accounts may run a printer or a shared mailbox, and those would stop."},
        {t:"Look at each one, then disable those that nobody can explain", ok:true, why:"Some of the accounts have a good reason. The others can be closed safely."},
        {t:"Leave them, since 11 accounts is a small number", why:"One open administrator account can be enough for an attacker, so 11 is not a small number."},
        {t:"Add 11 names to the staff list, so that the numbers agree", why:"The accounts should match the people who work there, so the staff list isn’t what needs to change."}
      ]
    },
    {
      id:"t6u1-q30",
      lesson:"t6u1-l5",
      level:3,
      q:"An employee has worked in four departments of a city office in ten years. His manager says, “He is our most trusted employee, so his access is fine.” What does the manager miss?",
      options:[
        {t:"Trusted employees should never have any access at all", why:"Trusted employees also need access to the things that they work with."},
        {t:"Trust grows with time, so he needs even more access", why:"A long time in a job isn’t a reason for more access."},
        {t:"Anyone who gets his password gets four departments", ok:true, why:"The manager can trust him, but someone else could still get his password. That person could then open all four departments."},
        {t:"Ten years is the longest time an account can be used", why:"There’s no general limit for how long an account can be used."}
      ]
    },
    {
      id:"t6u1-q31",
      lesson:"t6u1-l6",
      level:1,
      q:"What usually happens when you stop paying for a **subscription** to an online program?",
      options:[
        {t:"The supplier sends you the program to keep", why:"You paid to use the program, but you don’t own it."},
        {t:"The program continues, but without new colors", why:"The supplier ends your access to the whole program, not only to the colors."},
        {t:"You can no longer use it", ok:true, why:"The program runs on the supplier’s machines, so the supplier can end your access."},
        {t:"Your organization must build a copy", why:"Nobody has to build a copy, but you’ll need another program."}
      ]
    },
    {
      id:"t6u1-q32",
      lesson:"t6u1-l6",
      level:1,
      q:"What is an **exit plan** for a system?",
      options:[
        {t:"A written way to leave it with your information", ok:true, why:"You write an exit plan on a calm day, before you need it."},
        {t:"A map of the doors in the server room", why:"A map of the doors helps when there’s a real fire."},
        {t:"A list of the people who left the company", why:"You need this list when you close accounts, not when you leave a system."},
        {t:"A price for using the system one more year", why:"A price for one more year is a renewal offer."}
      ]
    },
    {
      id:"t6u1-q33",
      lesson:"t6u1-l6",
      level:2,
      q:"A club pays $30 a month for a program. Another program costs $900 once, with nothing more to pay. After how many months have they cost the same?",
      options:[
        {t:"12 months", why:"12 × 30 = $360, which is far below $900."},
        {t:"24 months", why:"24 × 30 = $720, which is still less than $900."},
        {t:"30 months", ok:true, why:"30 × 30 = $900. After 30 months, the subscription costs more."},
        {t:"90 months", why:"90 × 30 = $2,700, which is too much. You divided 900 by 10, not by 30."}
      ]
    },
    {
      id:"t6u1-q34",
      lesson:"t6u1-l6",
      level:2,
      q:"Which need is the strongest reason to **build** a program?",
      options:[
        {t:"The office wants to choose its own background color", why:"In many finished programs, you can choose the background color."},
        {t:"The work is unusual, and no finished program supports it", ok:true, why:"If the work is unusual and there’s no program for it, building one can be worth it."},
        {t:"The staff have heard that building is always cheaper", why:"Building a program is usually the most expensive way."},
        {t:"The director would like to have the program next week", why:"Building takes longer than buying or subscribing."}
      ]
    },
    {
      id:"t6u1-q35",
      lesson:"t6u1-l6",
      level:3,
      q:"A clinic tests the export from its booking program. The names and times are there. The patients’ language needs are missing. What is the best next step?",
      options:[
        {t:"Accept it, since names and times are the main thing", why:"If the language needs are missing after a move, nobody will book the interpreter."},
        {t:"Cancel the contract today and look for a new program", why:"The clinic doesn’t need to hurry. It found the gap early enough to solve it."},
        {t:"Copy all the language needs by hand into a private file", why:"A private copy soon gets old, and it has patients’ details in it."},
        {t:"Ask the supplier to include them, and test again", ok:true, why:"The clinic found the gap early. A second test will show if the supplier has closed it."}
      ]
    },
    {
      id:"t6u1-q36",
      lesson:"t6u1-l6",
      level:3,
      q:"A manager finds that her team uses a free online tool with customer addresses in it. Nobody asked IT. Which reaction will help most in the long run?",
      options:[
        {t:"Forbid all free tools, and name the team in a meeting", why:"If the manager does this, people will hide the next tool better."},
        {t:"Ignore it, because the team’s work gets done faster", why:"The customers’ addresses would still be in a place that nobody has checked."},
        {t:"Learn what the team needed, and offer a checked tool", ok:true, why:"The team gets what it needs, and next time it will probably ask first."},
        {t:"Pay for the tool, because paid tools are always safe", why:"Even if you pay for a tool, you still don’t know who can see the addresses."}
      ]
    },
    {
      id:"t6u1-q37",
      lesson:"t6u1-l7",
      level:1,
      q:"What is a **single point of failure**?",
      options:[
        {t:"The first mistake that a new employee makes", why:"A single point of failure is a part of how things are arranged. It has nothing to do with one person’s mistakes."},
        {t:"A part that others need, and that has no replacement", ok:true, why:"If it stops, everything that depends on it stops too."},
        {t:"A system that stops at the same time every day", why:"A system that stops every day has a regular fault. It may not affect anything else."},
        {t:"The person who is to blame when a system stops", why:"The words describe a weak place in a system, not a person who did something wrong."}
      ]
    },
    {
      id:"t6u1-q38",
      lesson:"t6u1-l7",
      level:1,
      q:"What is a **manual fallback**?",
      options:[
        {t:"A book that explains every button of a program", why:"A book that explains every button is a user guide."},
        {t:"A second computer that starts by itself", why:"A second computer is a spare machine. It starts by itself, so nothing about it is manual."},
        {t:"A way to do the work by hand while a system is down", ok:true, why:"With paper forms or phone calls, for example, people can go on while the system is down."},
        {t:"A report that is written after a problem", why:"A report is written later, when the problem is over."}
      ]
    },
    {
      id:"t6u1-q39",
      lesson:"t6u1-l7",
      level:2,
      q:"At a pool, the ticket program is online and the door lock works by itself. The internet stops. What can the pool still do?",
      options:[
        {t:"Open its doors, and write tickets by hand", ok:true, why:"The door lock works without the internet, and the staff can write tickets on paper for a day."},
        {t:"Sell tickets normally, but keep the doors closed", why:"The lock works by itself, so the doors can open. The ticket program is the part that needs the internet."},
        {t:"Nothing, since all modern systems need the internet", why:"The door lock at this pool works by itself, without the internet."},
        {t:"Everything, since the program will wait for the internet", why:"The ticket program is online, so the staff can’t open it now."}
      ]
    },
    {
      id:"t6u1-q40",
      lesson:"t6u1-l7",
      level:2,
      q:"Where should a small office keep its plan for a day without computers?",
      options:[
        {t:"On the shared drive, in a folder that everyone can open", why:"On a day without computers, nobody can open the shared drive."},
        {t:"In the head of the IT person, who knows the systems best", why:"The IT person may be on vacation on that day."},
        {t:"In an email to all staff, sent when the problem begins", why:"Email may have stopped too, so the plan wouldn’t reach anyone."},
        {t:"On paper, in a place that the staff know", ok:true, why:"You can still read a paper plan when the computers don’t work."}
      ]
    },
    {
      id:"t6u1-q41",
      lesson:"t6u1-l7",
      level:3,
      q:"A company sends an update to all of its customers’ computers in the same minute. Which change would limit the harm of a hidden mistake the most?",
      options:[
        {t:"Send the update at night, when fewer people are watching", why:"It’s always daytime somewhere, and the mistake would still reach everyone."},
        {t:"Send it first to a small group, then to more", ok:true, why:"If there’s a mistake, only a few computers stop. The rest never get the update."},
        {t:"Send a friendly email that explains the update", why:"A friendly email is nice, but it doesn’t stop a crash."},
        {t:"Send the update twice, in case the first copy is bad", why:"The second copy would have the same mistake."}
      ]
    },
    {
      id:"t6u1-q42",
      lesson:"t6u1-l7",
      level:3,
      q:"A clinic had an outage. In the meeting afterward, the manager asks, “Who caused this?” Everybody is silent. Which question would teach the clinic more?",
      options:[
        {t:"“Who will promise that it won’t happen again?”", why:"Nobody can promise that, so everybody will stay silent."},
        {t:"“Why didn’t anyone tell me about it earlier?”", why:"The manager would still be looking for a person to blame."},
        {t:"“Which of you was working at the front desk?”", why:"People will feel that somebody is being accused."},
        {t:"“What did we see first, and what would have helped?”", ok:true, why:"This question asks for facts and ideas, so nobody has to be afraid to answer."}
      ]
    }
  ],
  codex:[
    {
      id:"it-department",
      title:"What an IT department looks after",
      aka:["IT team", "asset inventory", "information system", "support and maintenance"],
      tags:["IT", "work", "systems"],
      summary:"The things IT looks after, the three kinds of work it does, and the five parts of every system.",
      levels:{
        starter:[
          "An IT department is a caretaker for an organization’s technology and for the information in it. It looks after four groups of things.",
          {
            list:[
              "**Devices:** computers, phones, printers, cash registers",
              "**The network and the building:** Wi-Fi, servers, door systems",
              "**Programs and accounts:** what people sign in to",
              "**Contracts and names:** licenses, support contracts, web addresses"
            ]
          },
          "The last two groups are easy to forget, because nobody can touch them.",
          "The work has three kinds. **Support** helps someone now. **Upkeep** prevents problems: updates, backups, renewals. **Change** brings in something new. If upkeep waits too long, support grows.",
          "In a small organization, one person may do all of this for a few hours a week. In a large one, there are teams for each part.",
          {key:"IT looks after the systems. Other people own the information in them and decide what is right."}
        ],
        builder:[
          "**Start with an [[it-asset-list|asset list]].** You can’t protect, repair or renew what nobody knows about. Four columns are enough at first.",
          {
            table:[
              ["Column", "Example"],
              ["What", "The center’s web address"],
              ["What", "A club’s web address"],
              ["Who depends on it", "Everybody: website and email"],
              ["Date or question", "Renews February 3; who gets the reminder?"]
            ]
          },
          "**Then find the five parts of each important system.** An [[it-information-system|information system]] is hardware, software, data, people and process. The same symptom can start in any of them.",
          {
            table:[
              ["Part", "A failure looks like this"],
              ["Hardware", "The printer is jammed"],
              ["Software", "The same error on every computer"],
              ["Data", "A correct sum with a wrong number"],
              ["People", "Nobody showed the new employee"],
              ["Process", "Everyone thought that somebody else did it"]
            ]
          },
          "**Find the core system.** Ask which one you would keep if only one could work today. For a library, it is lending. For a clinic, it is patient records.",
          "**Choose one official place for each fact.** This is the [[it-system-of-record|system of record]]. Name a person who keeps it right. When copies disagree, the official place wins.",
          "**Read workarounds as messages.** A yellow note on a screen shows a need that the system doesn’t meet. Learn the need before you remove the note."
        ],
        pro:[
          "**What belongs in the list.** The UK’s National Cyber Security Centre counts more than equipment: information, cloud services, online accounts, domain names and certificates are assets too. It recommends accurate records that are updated regularly, with enough detail for the job. A software version, for example, tells you whether a known weakness affects you.",
          "**Several lists are normal.** Finance keeps one of what was bought. The network tools find devices that are connected. The sign-in system lists accounts. They rarely agree, and the differences are useful: a device that is connected but on no list needs a question. So does a license that nobody uses.",
          "**Owner and caretaker.** Give each asset an owner, who decides about it, and a caretaker, who runs it. IT is often the caretaker of data that finance or a clinic owns. Many arguments about access become easy when the owner has a name.",
          "**Projects fail in the last three parts.** The inquiry into the Queensland Health payroll system of 2010 looked at how the contractor was chosen, how the contract and the project were managed, and how the dispute was settled. About 1,000 employees were needed to process the data for each pay. Hardware was not the main topic.",
          "**Measuring the work.** Count support requests, but don’t stop there. A falling number can mean good upkeep. It can also mean that people have given up asking. Talk to them, and compare with overdue updates and renewals."
        ]
      },
      related:["it-help-desk-work", "it-jobs-and-paths", "it-accounts-and-roles", "it-when-a-system-stops", "hardware-software", "it-account-life-cycle"],
      read:[{book:"ofis", where:"Chapter 1, Section 1.1 “Introduction to Information Systems”"}],
      sources:[
        {t:"UK National Cyber Security Centre: Asset management", url:"https://www.ncsc.gov.uk/guidance/asset-management"},
        {
          t:"OpenStax, Foundations of Information Systems, Section 1.1",
          url:"https://openstax.org/books/foundations-information-systems/pages/1-1-introduction-to-information-systems"
        },
        {
          t:"Queensland Health Payroll System Commission of Inquiry, Report (2013)",
          url:"https://documents.parliament.qld.gov.au/tableOffice/TabledPapers/2013/5413T2967.pdf"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"it-accounts-and-roles",
      title:"Accounts, roles and permissions at work",
      aka:["role-based access control", "RBAC", "single sign-on", "SSO", "access denied"],
      tags:["IT", "security", "accounts"],
      summary:"How a system decides who you are and what you may do, and why permissions are given to roles.",
      levels:{
        starter:[
          "Three words explain most questions about access.",
          {
            list:[
              "Your **account** says who you are.",
              "Your **role** says what job you do in the system: *teacher, front desk, finance*.",
              "A **permission** is one thing that a role may do: *change a booking*."
            ]
          },
          "A system asks two questions. *Is it you?* Your password and a second step answer that. *May you do this?* Your role answers that. So “Access denied” usually means that your role doesn’t include the action. It doesn’t mean that you did something wrong.",
          "Organizations give permissions to roles because it saves work and prevents mistakes. When a rule changes, one role changes, and everyone who has it gets the new rule.",
          {key:"When you need access, say what you have to do and until when. Don’t ask for “the same as” somebody else."}
        ],
        builder:[
          "**One sign-in for many programs.** At many workplaces, one [[it-directory|directory]] holds all the accounts. You sign in there, and other programs trust its answer. This is [[it-single-sign-on|single sign-on]]. The programs don’t see your password. If the directory has a problem, many programs seem to fail at the same moment.",
          "**Before you give access, ask five questions.**",
          {
            table:[
              ["Question", "Why"],
              ["What does the person need to do?", "The need decides the role"],
              ["Change, or only see?", "Seeing is safer"],
              ["Which part?", "One folder is better than all"],
              ["Until when?", "Access without an end date stays"],
              ["Who decides?", "The owner of the information, not IT"]
            ]
          },
          "**Offer an answer in place of access.** Someone who needs one number each month needs a report, not the finance program.",
          "**Handle two kinds of account with care.** An [[admin-account|administrator account]] should be separate from the one you read email with. A shared account hides who did what, and its password stays in the memory of everyone who has left.",
          "**In your own life**, *viewer, commenter* and *editor* are roles too. Choose the smallest one that works, and look at your sharing lists now and then."
        ],
        pro:[
          "**Where the model comes from.** David Ferraiolo and Rick Kuhn of NIST described a general model of role-based access control in 1992. It became a US standard in 2004 (INCITS 359). In it, users get permissions only through roles. Roles can include other roles, so “head nurse” can contain “nurse.”",
          "**Too many roles.** If every exception becomes a new role, an organization can end with more roles than people. Keep roles for jobs that several people do. Use dated exceptions for the rest, and review them.",
          "**Roles don’t see the situation.** “Doctor” may open patient records, but this doctor and this patient? Some systems add rules about the relationship, the place or the time. Others allow access in an emergency and record it, so that someone can ask about it later.",
          "**A documented failure.** In 2018, Portugal’s data protection authority found 985 active users with the level “doctor” at a hospital with 296 doctors. It fined the hospital 400,000 euros. The hospital had no written rules for creating accounts. It objected to the decision. In 2021, the broadcaster Renascença reported that the fine had been waived because of the pandemic.",
          "**What to check.** Compare each role’s members with the people who do the job today. List all administrator accounts by name. Look for accounts that nobody has used for months. Ask the owner of the information, not the IT team, whether each name still belongs there."
        ]
      },
      related:["it-account-life-cycle", "user-accounts", "mfa", "passkeys"],
      read:[{book:"ofis", where:"Chapter 5, Section 5.2 “Security Technologies and Solutions”"}],
      sources:[
        {
          t:"Renascença (May 27, 2021), Maior coima de proteção de dados em Portugal perdoada ao Hospital do Barreiro, devido à pandemia (in Portuguese)",
          url:"https://rr.pt/especial/pais/2021/05/27/maior-coima-de-protecao-de-dados-em-portugal-perdoada-ao-hospital-do-barreiro-devido-a-pandemia/240087/"
        },
        {t:"NIST, Role Based Access Control: frequently asked questions", url:"https://csrc.nist.gov/projects/role-based-access-control/faqs"},
        {
          t:"IAPP (2019), First GDPR fine in Portugal issued against hospital",
          url:"https://iapp.org/news/a/first-gdpr-fine-in-portugal-issued-against-hospital-for-three-violations"
        },
        {t:"NIST SP 800-53 Rev. 5: Security and Privacy Controls", url:"https://doi.org/10.6028/NIST.SP.800-53r5"}
      ],
      checked:"2026-12"
    },
    {
      id:"it-account-life-cycle",
      title:"The life of a work account: joining, moving, leaving",
      aka:["onboarding", "offboarding", "joiners movers leavers", "access creep", "former employee account"],
      tags:["IT", "security", "work"],
      summary:"What should happen to a person’s access on the first day, at a change of job and on the last day.",
      levels:{
        starter:[
          "A work account has three important moments.",
          {
            table:[
              ["Moment", "What should happen"],
              ["Joining", "The right role on day one, and a person to ask"],
              ["Moving", "New access is added, and old access is removed"],
              ["Leaving", "The account is closed at an agreed time, and the work is handed over"]
            ]
          },
          "The second moment is the one that people forget. If nothing is removed, access grows with every new job. This is called [[it-access-creep|access creep]].",
          "IT is rarely the first to know about a new person or a leaver. So one message matters more than any program: the person who keeps the staff list tells IT *who, which role* and *from what date*.",
          "Closing an account isn’t a sign of distrust. It is like giving back a key. Tell the person when it will happen, and help them to save what is theirs.",
          {key:"On the last day: close, keep, hand over."}
        ],
        builder:[
          "**Joining.** Prepare the account before the first day. Let the person choose the password. Ask on Friday what is missing.",
          "**Moving.** Add the new role. Agree on a short overlap for old work, and write down the date when the old role ends.",
          "**Leaving.** Use a checklist, and look beyond the main account.",
          {
            table:[
              ["Item", "Easy to forget?"],
              ["Main account and email", "No"],
              ["Door card, keys, laptop", "Sometimes"],
              ["Accounts on suppliers’ websites", "Yes"],
              ["Shared passwords and door codes", "Yes: change them"],
              ["Reminders and calls that go to this person", "Yes: name a new contact"]
            ]
          },
          "**Disable first, delete later.** A disabled account can’t be used, but the files are still there, and a mistake can be undone. Decide how long to keep the files, and follow your local rules about personal data.",
          "**Compare two lists every month:** the people who should have an account, and the accounts that are open. Some extra accounts have a reason, such as a shared mailbox. Look at each one, and disable those that nobody can explain."
        ],
        pro:[
          "**What official guidance asks for.** The US control catalog NIST SP 800-53 has separate controls for managing accounts (AC-2), for people who leave (PS-4) and for people who change jobs (PS-5). Each organization sets its own time limits. For sudden or difficult departures, access normally ends at the moment of the conversation.",
          "**Two documented cases.** In February 2024, CISA described an attacker who used a former employee’s administrator account to enter a US state government network. The account had not been disabled, and there was no second step at sign-in. In Singapore, a former employee of the IT company NCS used administrator details in early 2023, months after his job had ended, and deleted about 180 virtual test servers. He was sentenced to two years and eight months in prison in June 2024.",
          "**Accounts without people.** Programs, printers and scheduled jobs often have accounts too. Give each one an owner and a purpose. When the owner leaves, the account needs a new owner, or it becomes the one that nobody dares to touch.",
          "**Connect the lists.** In larger organizations, the staff database can create and disable accounts automatically. This is fast, and it makes the quality of the staff list a security question. Someone who is missing from it, such as a contractor or a volunteer, will be missed by the process as well.",
          "**Contractors and volunteers** often have no clear last day. Give their accounts an end date from the start, and extend it when somebody asks."
        ]
      },
      related:["it-accounts-and-roles", "it-department", "password-manager"],
      read:[{book:"ofis", where:"Chapter 5, Section 5.2 “Security Technologies and Solutions”"}],
      sources:[
        {t:"CISA AA24-046A: compromised account of a former employee", url:"https://cisa.gov/news-events/cybersecurity-advisories/aa24-046a"},
        {t:"NIST SP 800-53 Rev. 5: Security and Privacy Controls", url:"https://doi.org/10.6028/NIST.SP.800-53r5"},
        {
          t:"Information Age, Australian Computer Society (2024), Fired IT worker jailed for deleting servers",
          url:"https://ia.acs.org.au/article/2024/fired-it-worker-jailed-for-deleting-servers.html"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"it-buy-build-subscribe",
      title:"Build, buy or subscribe",
      aka:["build vs buy", "SaaS or own server", "exit plan", "software cost"],
      tags:["IT", "money", "decisions"],
      summary:"Three ways to get a system, what each really costs over time, and how to leave.",
      levels:{
        starter:[
          "There are three ways to get a system. Think of a place to live.",
          {
            table:[
              ["Way", "Like", "Good when"],
              ["**Build**", "Building a house", "Your need is special, and you can look after it"],
              ["**Buy and run**", "Buying a house", "You have the skills and want control"],
              ["**Subscribe**", "Renting an apartment", "You want somebody else to do the repairs"]
            ]
          },
          "Don’t compare only the first bill. Add up the cost for the years that you expect to use it. Add the time of the people who run it.",
          "Before you sign, ask how you would leave. Can you get your information out? In which format? How many days would you have?",
          {key:"The first price is easy to see. The time, and the way out, are not."}
        ],
        builder:[
          "**Write your needs before you see a product.** Sort them into *must have, nice to have* and *only a habit*. A habit can change. A safety or privacy rule can’t.",
          "**Work out the full cost.** Start costs, plus the yearly cost times the number of years, plus time.",
          {
            table:[
              ["", "Subscribe", "Buy"],
              ["Start", "$600", "$5,700"],
              ["Each year", "$1,680", "$700"],
              ["After one year", "$2,280", "$6,400"],
              ["After five years", "$9,000", "$9,200"]
            ]
          },
          "In this example, the subscription looks much cheaper in the first year. After five, they are almost equal. Then other questions decide: who installs updates, who can wait, who has the time.",
          "**Change the program or the work?** A special version costs money again at each update. Often it is cheaper to change a habit.",
          "**Write an [[it-exit-plan|exit plan]].** Ask for a full export, open it in another program and compare ten entries with the screen. Do it once a year.",
          "**When a team uses a tool that nobody checked,** ask what it needed. A quick and friendly official way works better than a ban."
        ],
        pro:[
          "**Responsibility moves, but it doesn’t disappear.** With a subscription, the supplier runs the machines and the program. You still decide who has an account, what you put in and whether you have a copy ({{cloud-service-models}}).",
          "**Suppliers end too.** In September 2013, the online storage company Nirvanix announced that it was closing. The first reports gave customers two weeks. The company later named October 15, and it filed for bankruptcy protection on October 1. For customers with very large archives, copying alone can take weeks. Ask any supplier about notice periods, help with moving and what happens to your data afterward.",
          "**Lock-in has several sources:** a format that only one program can read, staff who know only one system, connections to other programs, and long contracts. Some lock-in is a fair price for a good product. Know which kind you accept.",
          "**Building is the start of a long duty.** Someone must repair the program, protect it and explain it to the next person. A program made by one volunteer or one employee has a single point of failure: that person. Keep the code, the instructions and the passwords where the organization can find them.",
          "**Public bodies** often have to follow buying rules above a certain amount, so that offers are compared fairly. Check yours before you talk to a seller."
        ]
      },
      related:["cloud-service-models", "hidden-costs-of-ai", "it-department", "file-formats"],
      read:[{book:"ofis", where:"Chapter 4, Section 4.1 “Systems Analysis and Design for Application Development”"}],
      sources:[
        {t:"NIST SP 800-145: The NIST Definition of Cloud Computing", url:"https://doi.org/10.6028/NIST.SP.800-145"},
        {
          t:"eWeek (2013), Nirvanix going under, gives customers two weeks’ notice",
          url:"https://www.eweek.com/storage/nirvanix-going-under-gives-customers-two-weeks-notice/"
        },
        {t:"InfoQ (October 4, 2013), Nirvanix shuts down", url:"https://www.infoq.com/news/2013/10/nirvanix-shuts-down"}
      ],
      checked:"2026-12"
    },
    {
      id:"it-when-a-system-stops",
      title:"When a system stops: dependencies and paper plans",
      aka:["outage", "downtime", "single point of failure", "business continuity", "CrowdStrike 2024"],
      tags:["IT", "planning", "outage"],
      summary:"How to see what depends on what, keep working by hand, and tell people what is happening.",
      levels:{
        starter:[
          "Most systems need other things in order to work: electricity, the internet, a sign-in, a supplier. These are [[it-dependency|dependencies]]. When one of them stops, everything that needs it stops too, although nothing else is broken.",
          "If there is only one of something important, it is a [[it-single-point-of-failure|single point of failure]]. A person can be one: the only employee who knows a password, for example.",
          "You can prepare a [[it-manual-fallback|manual fallback]], a way to go on by hand. For a front desk, a folder with tomorrow’s printed list, blank forms and phone numbers is often enough.",
          "On the day itself, tell people three things: what is down, what still works and when you’ll write again.",
          {key:"Print the plan. A plan on the shared drive is no help when the shared drive is down."}
        ],
        builder:[
          "**Draw a map.** Put the core system at the top. Below it, write what it needs. Circle everything that exists only once. Then cover one part with your hand and ask what still works.",
          "**Ask each team how long it can manage without each system.** The people who do the work know best.",
          {
            table:[
              ["System", "How long is fine?", "Meanwhile"],
              ["Bookings", "Half a day", "Paper lists and forms"],
              ["Card payments", "A day", "Cash, with a sign"],
              ["Photo archive", "Two weeks", "Nothing"]
            ]
          },
          "The first rows deserve money for a spare or a second line. The last ones can wait.",
          "**During an outage:** check how far it goes, call the supplier, tell the staff, start the fallback. Send the next message at the time that you promised, even without news.",
          "**Afterward:** type in the paper forms, so that the official place is complete. Then hold a short meeting without blame: what did we see first, what surprised us, what will we change? Write it down ({{short-reports}}).",
          "**Protect the paper.** Printed lists have names in them. Lock them away, and destroy old ones."
        ],
        pro:[
          "**July 19, 2024.** At 04:09 UTC, CrowdStrike released a content update for its security program on Windows. A fault made the program read memory that it shouldn’t, and Windows crashed. A checking tool had let the file through because of its own fault. The update was taken back at 05:27 UTC. Microsoft estimated that 8.5 million devices were affected, under one percent of Windows machines. The effect was wide because many of them ran critical services.",
          "**Three lessons that are often drawn.** Send updates to a small group first. Let customers choose when they receive some of them. And have a way to repair machines that can’t start, including the keys for encrypted disks, stored somewhere that doesn’t depend on those machines.",
          "**A shared supplier is a shared dependency.** Two hospitals with nothing else in common can stop at the same minute because they use the same service. Two internet lines in the same cable duct can both be cut by one digging machine. Look at the real path, not at the number of contracts.",
          "**The professional vocabulary.** NIST’s guide on contingency planning begins with a *business impact analysis*: which processes matter, how long they can be down and what they need. The *recovery time objective* is how fast a system should be back. The *recovery point objective* is how much recent data you can afford to lose. A list printed at 5:00 p.m. has a recovery point of 5:00 p.m.",
          "**Test the plan.** A fallback that nobody has tried is a guess. One hour on paper, on a calm day, shows which form is missing."
        ]
      },
      related:["it-releases-rollbacks", "it-staying-up", "it-department", "backup", "software-updates", "short-reports"],
      sources:[
        {
          t:"CrowdStrike (2024), Preliminary Post Incident Review",
          url:"https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/"
        },
        {
          t:"Microsoft (2024), Helping our customers through the CrowdStrike outage",
          url:"https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/"
        },
        {t:"NIST SP 800-34 Rev. 1: Contingency Planning Guide", url:"https://csrc.nist.gov/pubs/sp/800/34/final"}
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {
      id:"it-asset",
      term:"Asset (IT)",
      def:"Anything that has value for an organization and has to be looked after: a device, a program, an account, a contract or information.",
      codex:"it-department"
    },
    {
      id:"it-asset-list",
      term:"Asset list",
      def:"A record of what an organization has: what it is, where it is, who depends on it and which dates matter. Also called an inventory.",
      codex:"it-department"
    },
    {
      id:"it-information-system",
      term:"Information system",
      def:"Hardware, software, data, people and process that work together to collect information, keep it and get it to the people who need it.",
      codex:"it-department"
    },
    {
      id:"it-workaround",
      term:"Workaround",
      def:"An unofficial way to get a job done when the official way is broken or too slow. It often shows a need that a system doesn’t meet.",
      codex:"it-department"
    },
    {
      id:"it-directory",
      term:"Directory (of accounts)",
      def:"The official list of an organization’s accounts and groups. Programs ask it who someone is and whether the account is active.",
      codex:"it-accounts-and-roles"
    },
    {
      id:"it-single-sign-on",
      term:"Single sign-on",
      def:"Signing in once, at one trusted place, and then opening many programs. The programs never see your password.",
      codex:"it-accounts-and-roles"
    },
    {
      id:"it-system-of-record",
      term:"System of record",
      def:"The one official place for a kind of fact. When two copies disagree, this one wins, and corrections are made here first.",
      codex:"it-department"
    },
    {
      id:"it-role",
      term:"Role (in a system)",
      def:"A job in a system, such as “teacher” or “front desk,” with a set of permissions. People get the role, and the permissions come with it.",
      codex:"it-accounts-and-roles"
    },
    {
      id:"it-permission",
      term:"Permission (in a system)",
      def:"One thing that an account or a role is allowed to do, such as “may change a booking.”",
      codex:"it-accounts-and-roles"
    },
    {
      id:"it-role-based-access",
      term:"Role-based access",
      def:"Giving permissions to roles, and then giving people roles, so that one change to a role reaches everyone who has it.",
      codex:"it-accounts-and-roles"
    },
    {
      id:"it-onboarding",
      term:"Onboarding (accounts)",
      def:"Preparing a new person’s account, role and devices, and showing them how things work.",
      codex:"it-account-life-cycle"
    },
    {
      id:"it-offboarding",
      term:"Offboarding",
      def:"What an organization does when someone leaves: close the accounts, keep the work and hand over the tasks.",
      codex:"it-account-life-cycle"
    },
    {
      id:"it-access-creep",
      term:"Access creep",
      def:"Access that grows step by step, because new permissions are added and old ones are never removed.",
      codex:"it-account-life-cycle"
    },
    {
      id:"it-subscription",
      term:"Subscription (software)",
      def:"Paying every month or year to use a program that usually runs on the supplier’s machines. When you stop paying, the access ends.",
      codex:"it-buy-build-subscribe"
    },
    {
      id:"it-exit-plan",
      term:"Exit plan",
      def:"A written way to leave a system with your information: what you can export, how long you have and what you would use next.",
      codex:"it-buy-build-subscribe"
    },
    {
      id:"it-dependency",
      term:"Dependency",
      def:"Something that another thing needs in order to work, such as the internet line behind a card reader.",
      codex:"it-when-a-system-stops"
    },
    {
      id:"it-single-point-of-failure",
      term:"Single point of failure",
      def:"A part that others depend on and that has no replacement. If it stops, they stop too. It can be a machine, a supplier or a person.",
      codex:"it-when-a-system-stops"
    },
    {
      id:"it-manual-fallback",
      term:"Manual fallback",
      def:"A prepared way to go on by hand, for example with paper and phone calls, while a system is down.",
      codex:"it-when-a-system-stops"
    }
  ]
});
