/* How Modern IT Works · Unit 3 · Servers and the cloud */
ICA.addUnit({
  id:"t6u3",
  track:"t6",
  n:3,
  title:"Servers and the cloud",
  icon:"☁️",
  blurb:"What happens in the room, or the rented building, where the computers never sleep. You follow a server through its day, compare renting with owning, plan backups that really work, read a cloud bill line by line and prepare for the day when the cloud goes down.",
  goals:[
    "Explain what a server does, and what it needs: power, cooling and a good location",
    "Compare owning and renting over several years, with people’s time included",
    "Turn uptime into hours, and find the single point of failure in a system",
    "Plan a backup around two questions, and prove it with a restore",
    "Read a cloud bill, and explain it to someone who isn’t technical",
    "Work and communicate calmly when a service that you don’t control stops"
  ],
  read:[
    {
      book:"ofis",
      where:"Sections 7.1 “Fundamentals of Cloud Computing”, 7.2 “Cloud Computing Services, Pricing, and Deployment Models” and 7.3 “Cloud Computing Technologies”",
      note:"A college text. Section 7.1 is the easiest to start with."
    },
    {
      book:"ics",
      where:"Section 12.2 “Cloud-Based and Cloud-Native Applications Deployment Technologies”",
      note:"University level. Read the opening parts for the ideas."
    }
  ],
  lessons:[
    {
      id:"t6u3-l1",
      title:"What a server does all day",
      minutes:55,
      hook:{
        q:"A server can answer 20 requests a second. For one minute, 26 arrive every second. How many people are waiting at the end of that minute?",
        options:["6", "26", "360", "1,560"],
        answer:2,
        reveal:"**360.** Six requests a second can’t be answered, and they join a line: 6 × 60 = 360. The server isn’t broken. It is only a little too busy, and still hundreds of people see a page that doesn’t load. This lesson shows what a server does all day, and how to tell which part of it is under pressure."
      },
      goals:[
        "Describe what a server does between a request and an answer",
        "Read a simple server log and say what happened",
        "Match a slow or failing server to the part that ran out: processor, memory, storage or network",
        "Explain why a restart may help today and not next week"
      ],
      learn:[
        {
          h:"The computer with a red label",
          body:[
            {lead:"At the end of 1990, the whole World Wide Web ran on one computer in an office."},
            "It was a black NeXT computer at CERN, the physics laboratory near Geneva. Tim Berners-Lee wrote the first web software on it, and the same machine sent the first web pages to anyone who asked. It looked like any other computer in the building. That was a problem, because people switch computers off when they go home.",
            "So he put a handwritten label on it, in red ink: “This machine is a server. DO NOT POWER IT DOWN!!”",
            "The label is a good definition. The machine was ordinary. Its **job** was special: other people’s computers depended on it, at hours when nobody was at the desk. If someone had pulled the plug, the web would have been offline."
          ]
        },
        {
          h:"Waiting, checking, answering",
          body:[
            "A [[server]] is a computer whose job is to answer other computers. Think of the kitchen in a busy café. It doesn’t choose when to cook. An order arrives, the kitchen checks it, prepares it, sends it out and marks it as done. Then it waits for the next one.",
            "A server does the same thing, thousands of times a day. The computer that asks is called the client. Here is what happens when you open a poster that is stored on your office’s file server.",
            {
              fig:"<svg viewBox=\"0 0 340 372\"><defs><marker id=\"t6u3a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"20\" y=\"8\" width=\"300\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"28\" text-anchor=\"middle\">1 Listen</text><text class=\"s\" x=\"170\" y=\"46\" text-anchor=\"middle\">the server waits for a request</text><path class=\"d-ink\" d=\"M170 56 L170 72\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3a)\"/><rect class=\"d-gold\" x=\"20\" y=\"76\" width=\"300\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"96\" text-anchor=\"middle\">2 Check</text><text class=\"s\" x=\"170\" y=\"114\" text-anchor=\"middle\">who is asking, and may they?</text><path class=\"d-ink\" d=\"M170 124 L170 140\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3a)\"/><rect class=\"d-gold\" x=\"20\" y=\"144\" width=\"300\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"164\" text-anchor=\"middle\">3 Find or work out</text><text class=\"s\" x=\"170\" y=\"182\" text-anchor=\"middle\">read the file from the disk</text><path class=\"d-ink\" d=\"M170 192 L170 208\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3a)\"/><rect class=\"d-sage\" x=\"20\" y=\"212\" width=\"300\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"232\" text-anchor=\"middle\">4 Answer</text><text class=\"s\" x=\"170\" y=\"250\" text-anchor=\"middle\">send it back over the network</text><path class=\"d-ink\" d=\"M170 260 L170 276\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3a)\"/><rect class=\"d-panel\" x=\"20\" y=\"280\" width=\"300\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"300\" text-anchor=\"middle\">5 Write it down</text><text class=\"s\" x=\"170\" y=\"318\" text-anchor=\"middle\">one line in the log</text><path class=\"d-ink\" d=\"M20 303 L8 303 L8 31 L18 31\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3a)\"/><text class=\"s\" x=\"170\" y=\"354\" text-anchor=\"middle\">Then it listens again, all day and all night.</text></svg>",
              alt:"Five steps in a loop. One, listen: the server waits for a request. Two, check: who is asking, and may they? Three, find or work out: read the file from the disk. Four, answer: send it back over the network. Five, write it down: one line in the log. An arrow returns from step five to step one.",
              cap:"One request, from start to finish. A web, email or booking server follows the same loop."
            },
            "Step 2 is easy to forget. A server that can’t confirm who you are will refuse a perfectly good request. So “I can’t open the file” may be a problem with an account, and the server may be healthy."
          ]
        },
        {
          h:"One day on a file server",
          body:[
            "Servers keep a **[[it-server-log|log]]**: a list of events with the time of each one. What does a server do when nobody is there? Read one day from the file server of a community center, and look for the answer.",
            {
              ex:"01:00  Backup started\n02:40  Backup finished: 0 errors\n03:00  Disk check: disk 2 of 4 is slow\n08:52  First file opened\n10:15  41 files open\n14:07  Access refused: volunteer09, folder “Finance”\n16:30  Storage 91% full\n22:15  Last file closed",
              label:"Example: one day in a server log (shortened)",
              mono:true
            },
            "Before you study any single line, look at the shape of the day. The night is full of work: copies and health checks. People use the server from about nine in the morning. A server is “not in use” for very few hours, and those hours are when it looks after itself.",
            {h:"Your turn 1"},
            "Three lines in the log deserve a person’s attention this week. Which ones? For each, write what might happen if everyone ignores it. The answers are in the next part."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Line", "Why it matters", "If nobody acts"],
                [
                  "03:00 Disk 2 is slow",
                  "A slow disk is often a failing disk",
                  "It stops one day. The other three may carry on, but the server has lost its safety margin"
                ],
                ["16:30 Storage 91% full", "Full storage stops a server from saving", "Files won’t save, and even the log may stop"],
                [
                  "14:07 Access refused",
                  "Perhaps a wrong click, or perhaps someone trying a folder that isn’t theirs",
                  "Once is normal. Forty times in a night is a warning"
                ]
              ]
            },
            "“Access refused” is also good news: step 2 worked. Volunteers have no reason to open the finance folder, and the server said no.",
            "Perhaps nobody at the center has complained about any of this. That is the point of reading logs. They show trouble while it is still small and quiet."
          ]
        },
        {
          h:"Four things a server can run out of",
          body:[
            "In the café kitchen, slow orders can have different causes. Perhaps there are too few cooks, too little counter space, a full fridge or a narrow door. A server has four limits too, and each one fails in its own way.",
            {
              table:[
                ["Part", "In the kitchen", "What you notice when it runs out"],
                ["Processor", "The cooks", "Everything is slow, most of all at busy times"],
                ["Memory", "The counter space", "Slow, then programs stop or restart"],
                ["Storage", "The fridge", "Reading works, but saving fails"],
                ["Network", "The door", "Small things are fine. Big files and video are slow"]
              ]
            },
            "This table is useful even if you never see a server. “I can open documents but I can’t save them” is a much better message to an IT team than “the system is down.” It points to one part.",
            {tip:"When you report a problem, say what still works. It rules out half of the causes."}
          ]
        },
        {
          h:"Why “a little too busy” is very slow",
          body:[
            "People expect a server that is 30% too busy to be 30% slower. It gets much worse than that, because the unanswered requests form a line, and the line keeps growing.",
            {
              ex:"The server can answer 20 requests a second.\nBetween 9:00 and 9:01, 26 arrive every second.\nToo many: 26 − 20 = 6 a second.\nAfter 60 seconds: 6 × 60 = 360 waiting.\nThe last person waits 360 ÷ 20 = 18 seconds.",
              label:"Example: registration opens at 9:00",
              mono:true
            },
            "Many people don’t wait 18 seconds. They press “reload,” and each reload is a new request. The line grows again. This is why ticket sites and exam-results pages often fail in the first few minutes, and why some of them put you in a numbered waiting room.",
            {h:"Your turn 2"},
            "At 9:01, the rush slows down. Now only 14 requests arrive each second, and the server still answers 20. How long does it take to clear the 360 that are waiting? What does that tell you about the minute **after** a rush?"
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {ex:"The server clears 20 − 14 = 6 extra requests a second.\n360 ÷ 6 = 60 seconds.", label:"Check Your turn 2", mono:true},
            "The rush ended at 9:01, but people still have slow pages until 9:02. A server needs spare capacity to recover. If 20 a second had kept arriving, the line would never have become shorter. Lesson 8 shows the same effect in a very large outage: the fault was fixed, and the waiting work took hours more."
          ]
        },
        {
          h:"So what makes a server different?",
          body:[
            "Any computer can do the job. A laptop can share files with the room. Machines built as servers are made for the red label: they shouldn’t stop.",
            {
              table:[
                ["", "Your laptop", "A machine built as a server"],
                ["Runs", "Some hours a day", "Day and night, for years"],
                ["Power", "One charger", "Often two power supplies, so one can fail"],
                ["Storage", "One drive", "Several drives that cover for each other"],
                ["Screen", "Always", "Often none. The IT team connects from another computer"],
                ["Restart", "When you like", "Planned, and announced"]
              ]
            },
            "“Have you tried turning it off and on again?” works on servers too. A restart empties the memory and starts every program fresh. If a program uses a little more memory every day and never gives it back, the restart hides the problem for a week. Then the memory is full again. Restart if you must, but write down the time and look for the cause.",
            {key:"A server is a job: listen, check, find, answer, write it down. When it fails, ask which of its four parts ran out."}
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["You see", "Probably behind it"],
                ["A shop’s site that fails five minutes after a big sale starts", "More requests than the servers can answer, and a growing line"],
                ["“We’re doing planned work on Sunday from 2 to 4 a.m.”", "A restart, an update or a new disk, at the quietest hour"],
                ["“You don’t have permission to view this page”", "The server is fine. Step 2 said no"],
                ["Your phone uploads photos at night", "The same habit as the backup at 1 a.m.: heavy work at quiet times"]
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
                ["“Nobody is here at night, so let’s switch it off”", "Night is when the backups and checks run"],
                ["“It’s slow, so we need a new server”", "Find the part that ran out first. A full disk is cheaper to fix"],
                ["“The log is only for experts”", "Start with times, and with words such as *refused*, *failed* and *full*"],
                ["“The restart fixed it”", "It works now. The cause may still be there"]
              ]
            },
            {h:"Key terms"},
            {terms:["server", "it-server-log", "it-overload"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u3-l1-x1",
          after:1,
          type:"order",
          q:"You open last year’s budget on the file server at work. Put the server’s work in order.",
          items:[
            {t:"It receives a request from your computer", why:"A server waits until somebody asks for something, so your request comes first."},
            {t:"It checks that your account may open the folder", why:"The server checks your permission before it reads anything."},
            {t:"It reads the file from its disks", why:"Your account may open the folder, so the server can now read the file."},
            {t:"It sends the file over the network", why:"The server sends its answer, and you see the budget on your screen."},
            {t:"It writes one line in the log", why:"The log records what the server did, so this line comes after the work."}
          ]
        },
        {
          id:"t6u3-l1-x2",
          after:4,
          type:"match",
          q:"Match each complaint to the part that probably ran out.",
          pairs:[
            ["“I can open the file, but I can’t save my changes.”", "Storage", "You don’t need free space to open a file, but you do need it to save one."],
            [
              "“Email is fine, but the training video stops every few seconds.”",
              "Network",
              "An email is small, so it gets through even when the network is crowded. A video needs much more room."
            ],
            ["“At 9 a.m. everything crawls. By 10 it’s fine.”", "Processor", "The server is slow when many people start work at the same time, and fast again when there’s less to do."],
            [
              "“It gets slower every day, and after a restart it’s fast for a week.”",
              "Memory",
              "A program keeps taking memory and never gives it back. A restart empties the memory, so the server is fast again."
            ]
          ]
        },
        {
          id:"t6u3-l1-x3",
          after:5,
          type:"number",
          q:"A city’s exam-results server can answer 50 requests a second. For two minutes after the results come out, 65 arrive every second. How many requests are waiting after those two minutes?",
          answer:1800,
          tol:0,
          unit:"requests",
          why:"Every second, 65 − 50 = 15 requests too many arrive. Two minutes are 120 seconds, so 15 × 120 = **1,800** requests are waiting.",
          wrongs:[
            {v:900, tol:0, why:"You found the number of requests waiting after one minute, but the rush lasted two."},
            {v:30, tol:0, why:"You multiplied by 2 minutes. The extra 15 arrive every second, so use 120 seconds."},
            {v:7800, tol:0, why:"You counted every request that arrived (65 × 120), but the server answered most of them."}
          ],
          hint2:"First find how many extra requests arrive in one second."
        },
        {
          id:"t6u3-l1-x4",
          after:3,
          type:"sort",
          q:"An IT support worker reads these log lines. Which need a person soon, and which are normal?",
          buckets:["Normal", "Needs a person"],
          items:[
            {t:"Backup finished: 0 errors", b:0, why:"The backup finished without errors. You hope to see this line every night."},
            {t:"Disk 1: read errors, 14 today, 3 yesterday", b:1, why:"The number of errors is growing. A disk with read errors usually gets worse over time."},
            {t:"Access refused: 1 time, folder “Staff records”", b:0, why:"Somebody probably clicked on the wrong folder once, and the server refused correctly."},
            {
              t:"Access refused: 212 times in 4 minutes, account “front-desk”",
              b:1,
              why:"No person clicks that fast. It could be a broken program or an attack."
            },
            {t:"Storage 97% full", b:1, why:"The storage is nearly full, so soon nobody will be able to save anything."},
            {t:"First file opened 8:47 a.m.", b:0, why:"Somebody has started work and opened a file, so everything is normal."}
          ]
        },
        {
          id:"t6u3-l1-x5",
          after:7,
          type:"mcq",
          q:"A server freezes every Thursday. Every Thursday, someone restarts it, and it works again. What is the best next step?",
          options:[
            {
              t:"Restart it every Wednesday, before it can freeze",
              why:"A planned restart is more comfortable, but the cause is still there, and the server may start to freeze sooner."
            },
            {
              t:"Look at the log and the memory use from Friday to Thursday",
              ok:true,
              why:"When a problem returns on schedule, it leaves a pattern. The log and the memory use show what grows during the week."
            },
            {t:"Buy a server with a faster processor", why:"You don’t know yet that the processor is the problem. A faster server may freeze in the same way."},
            {
              t:"Ask everyone to use the server much less on Wednesdays and Thursdays",
              why:"You don’t know that people cause the problem. It may build up all week."
            }
          ]
        },
        {
          id:"t6u3-l1-x6",
          after:7,
          type:"mcq",
          q:"A volunteer says, “That’s not a server, it’s just an old desktop computer under a table.” It shares files with 12 people. Who is right?",
          options:[
            {
              t:"The volunteer: a server has to be a special machine in a data center",
              why:"Many servers are special machines in data centers, but a server is any computer that does this job. The first web server was a normal office computer."
            },
            {
              t:"It is a server, because other computers depend on it for files",
              ok:true,
              why:"Twelve people depend on this computer for their files. It needs what every server needs: backups, updates and a label."
            },
            {t:"It becomes a server only when it is connected to the internet", why:"This computer answers other computers on the local network, and that’s enough to make it a server."},
            {t:"It would be a server if it had no screen", why:"Many servers have no screen, but a computer with a screen can be a server too."}
          ]
        },
        {
          id:"t6u3-l1-x7",
          after:5,
          type:"explain",
          q:"A friend is angry: “The concert site knew thousands of people would come. It worked at 9:59 and died at 10:01. How can a site be so badly made?” Explain what probably happened, without blaming the visitors.",
          size:"3–5 sentences",
          model:"The site can answer a certain number of requests each second. At 10:00, more arrived than it could answer, so the extra ones formed a line. The line grew every second, even if the site was only a little too busy. When pages didn’t load, people pressed reload, and that added more requests. The owners could have rented extra servers for that morning or used a waiting room. But a site that is fine all year can fail in one minute like this.",
          points:[
            "Says that a server can answer a limited number of requests a second",
            "Explains that the extra requests form a growing line",
            "Mentions reloads, or another reason the line grows",
            "Names something the owners could do"
          ]
        }
      ],
      apply:{
        intro:"Look for servers in your own week. You don’t need access to any of them.",
        tasks:[
          {
            t:"One day of answers",
            how:[
              "List five moments today when your phone or computer asked another computer for something: a message, a map, a payment, a door card, a video.",
              "For each one, name the request and the answer in a few words.",
              "Choose one. Which of the four parts would probably run out first if a million people did the same thing at once? Say why.",
              "Write one sentence you could send to a support team if it failed. Include what still works."
            ],
            write:"My five requests and answers… The one I chose… The part that would run out… My sentence for support…"
          }
        ],
        proof:"Five requests with their answers, one reasoned guess and one useful problem report."
      },
      read:[
        {
          book:"ofis",
          where:"Section 7.1 “Fundamentals of Cloud Computing”: “Cloud Computing Compared to On-Premises Hosting”",
          note:"Who owns and looks after the hardware. A first look at Lesson 3."
        }
      ],
      sources:[
        {t:"CERN, A short history of the Web", url:"https://home.cern/science/computing/the-birth-of-the-web/short-history-web/"},
        {
          t:"OpenStax (2025), Foundations of Information Systems, Section 7.1",
          url:"https://openstax.org/books/foundations-information-systems/pages/7-1-fundamentals-of-cloud-computing"
        },
        {
          t:"Amazon Web Services (October 2025), summary of a service disruption (a line of waiting work after a repair)",
          url:"https://aws.amazon.com/message/101925/"
        }
      ]
    },
    {
      id:"t6u3-l2",
      title:"Data centers: power, cooling and location",
      minutes:60,
      hook:{
        q:"On July 19, 2022, London reached 40°C. At a large hospital group, both data centers failed on the same afternoon. Each was the backup for the other. What was the main weakness?",
        options:[
          "The staff didn’t notice the heat",
          "Both sites were in the same city, with cooling that couldn’t manage the same heat",
          "The hospital had no backups at all",
          "An attacker used the heat to break in"
        ],
        answer:1,
        reveal:"**The same heat reached both.** The two sites were less than two miles apart. The hospital’s own review says that the cooling failed first, and then the computers. This lesson follows that afternoon. It shows what a server room needs besides servers, and why location matters."
      },
      goals:[
        "Explain why computers need cooling, and what happens when it stops",
        "Follow electricity from the street to a server, and say what covers a power cut",
        "Judge a place for servers by its risks, power, distance and laws",
        "Work out PUE, a simple measure of wasted electricity"
      ],
      learn:[
        {
          h:"The afternoon the computers overheated",
          body:[
            {lead:"Guy’s and St Thomas’ is a hospital group in London. In July 2022 it had two data centers, one at each hospital."},
            "Each site was meant to take over if the other failed. A weather warning had come days before. Then the hottest day ever recorded in the city arrived. These times are from the hospital’s own published review.",
            {
              table:[
                ["July 19, 2022", "What happened"],
                ["11:29 a.m.", "First alert at Guy’s: the room is at 26°C. About 20°C is normal"],
                ["12:18 p.m.", "The first cooling unit switches itself off. Many more follow within 90 minutes"],
                ["1:34 p.m.", "Staff begin to shut systems down in order"],
                ["2:16 p.m.", "The room at Guy’s reaches 50.3°C"],
                ["2:22 p.m.", "Storage disks at St Thomas’ start to fail"],
                ["3:00 p.m.", "Staff are told to work on paper"]
              ]
            },
            "In all, 371 older systems were affected. Staff couldn’t see patients’ records or test results on screen, and many appointments were postponed. The incident officially ended on September 21, two months later. The review found no deaths linked to it. One patient suffered moderate harm: a transplant could not go ahead that day. That patient later had a successful transplant.",
            "The review also looked back. In 2018, a report had said that the outdoor cooling units at St Thomas’ were in a bad position. In March 2022, staff had asked for money to replace old units at Guy’s. The people in the server rooms worked hard that afternoon. The decisions that mattered had been made years earlier."
          ]
        },
        {
          h:"Why a room full of computers gets hot",
          body:[
            "Touch the bottom of a laptop after an hour of video. It is warm, because almost all the electricity that a computer uses ends up as heat. A server is no different, but it runs day and night, in a cabinet with many others.",
            {
              ex:"Six servers use 350 watts each: 6 × 350 = 2,100 watts.\nA small electric room heater uses about 1,500 watts.\nSo the cabinet heats the room like 1.4 heaters that never switch off.",
              label:"Example: one small cabinet",
              mono:true
            },
            "Now imagine that room with the door closed and no cooling in summer. A computer that gets too hot first slows down. Then it switches itself off to save its parts. Disks may be damaged.",
            "Cooling moves the heat outside. Here is the trap that London fell into. A cooling unit has to push heat into the outdoor air. On a very hot day, that is hardest exactly when you need it most. At St Thomas’, the outdoor units also pulled in hot air that they had just blown out."
          ]
        },
        {
          h:"Power: three layers",
          body:[
            "Cooling is one half of a data center. Power is the other. A short cut of one second is enough to switch off a server. So electricity reaches it through layers, and each one covers a different length of time.",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t6u3b\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"70\" y=\"8\" width=\"200\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"28\" text-anchor=\"middle\">City power</text><text class=\"s\" x=\"170\" y=\"46\" text-anchor=\"middle\">normal days</text><path class=\"d-ink\" d=\"M170 56 L170 126\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3b)\"/><rect class=\"d-panel\" x=\"18\" y=\"72\" width=\"128\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"82\" y=\"92\" text-anchor=\"middle\">Generator</text><text class=\"s\" x=\"82\" y=\"110\" text-anchor=\"middle\">hours or days</text><path class=\"d-ink\" d=\"M82 120 L82 152 L108 152\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3b)\"/><rect class=\"d-gold\" x=\"110\" y=\"130\" width=\"120\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"150\" text-anchor=\"middle\">UPS batteries</text><text class=\"s\" x=\"170\" y=\"168\" text-anchor=\"middle\">minutes</text><path class=\"d-ink\" d=\"M170 178 L170 204\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3b)\"/><rect class=\"d-sage\" x=\"70\" y=\"208\" width=\"200\" height=\"46\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"228\" text-anchor=\"middle\">Servers</text><text class=\"s\" x=\"170\" y=\"246\" text-anchor=\"middle\">need power every second</text><text class=\"s\" x=\"170\" y=\"282\" text-anchor=\"middle\">Power fails: the batteries take over at once.</text><text class=\"s\" x=\"170\" y=\"300\" text-anchor=\"middle\">The generator starts and takes over from them.</text><text class=\"s\" x=\"170\" y=\"318\" text-anchor=\"middle\">No generator? Shut down before they are empty.</text></svg>",
              alt:"City power flows down through UPS batteries to the servers. A generator also feeds the batteries. City power is for normal days, the batteries last minutes, the generator lasts hours or days, and the servers need power every second.",
              cap:"Each layer covers a different length of time."
            },
            "The batteries are called a **[[it-ups|UPS]]**, short for *uninterruptible power supply*. A UPS isn’t there to run the building all day. It gives the generator time to start, or gives people time to save their work and shut down in order.",
            "Imagine a small office. Its file server has a UPS that lasts about 15 minutes, and there is no generator. So the plan for a long power cut is to shut the server down properly within those 15 minutes. That is a good plan, if somebody knows about it."
          ]
        },
        {
          h:"Your turn 1: a server room in a basement",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** a community center keeps its file server in a basement room. You visit the room on a wet day and make these notes.",
            {
              ex:"One air conditioner. It is on, and the room feels cool.\nThe cabinet stands on the floor, near the lowest corner.\nA water pipe crosses the ceiling, above the cabinet.\nCardboard boxes in front of the cabinet’s air holes.\nTemperature alarm: yes. It beeps in the room.\nDoor: locked. Smoke alarm: tested in May.",
              label:"Your notes"
            },
            "Find four risks. For each one, suggest a fix. Put the cheapest fix first."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Risk", "A fix"],
                ["Boxes block the air", "Move them today. It costs nothing"],
                [
                  "The alarm beeps in an empty basement",
                  "Send it to a phone. In London, the first alert came almost three hours before the worst temperature"
                ],
                ["Water from above (a pipe) and below (a basement floor)", "Raise the cabinet, add a water sensor, and ask about moving the pipe"],
                [
                  "One air conditioner, so nothing covers for it",
                  "Write down what to switch off first, and keep a fan ready. A second unit costs more"
                ]
              ]
            },
            "There is one more obvious question: why is it in the basement at all? The answer may be as simple as “Fifteen years ago, it was the only room with a lock.” Many server rooms have a history like that. Nobody was foolish. The room was a small decision, and then more and more things came to depend on it."
          ]
        },
        {
          h:"Where should a data center be?",
          body:[
            "Companies that build large [[data-center|data centers]] choose the place years before. Every choice gives up something.",
            {
              table:[
                ["Question", "Why it matters"],
                [
                  "Is there enough steady electricity, and how is it made?",
                  "Large sites use as much as a town. In 2024, all data centers together used about 1.5% of the world’s electricity, the International Energy Agency estimates"
                ],
                ["How hot, how wet, how dry?", "Cool outdoor air can do part of the cooling. Some cooling uses a lot of water, which may be scarce"],
                ["Floods, earthquakes, storms, fire?", "You can’t remove these risks. You can choose a place, build for it and keep a second site"],
                ["How far from the people?", "Distance adds [[latency]], a small delay on every request"],
                ["Whose laws apply?", "Some data must stay in one country"]
              ]
            },
            "Compare these with the basement. The questions are the same, but the building is bigger. One more lesson comes from London: a **second** site needs different risks from the first. Two sites in one heat wave are, for that afternoon, one site."
          ]
        },
        {
          h:"Counting the waste: PUE",
          body:[
            "How much electricity reaches the computers, and how much goes to cooling, lights and losses? Data centers use one number to answer this, **[[it-pue|PUE]]** (power usage effectiveness).",
            {
              ex:"PUE = all the electricity the site uses ÷ the electricity its computers use\n\nA site uses 150 units. Its computers use 100.\n150 ÷ 100 = 1.5\nFor each unit of computing, it spends half a unit on everything else.",
              label:"Example: PUE",
              mono:true
            },
            "A perfect score would be 1.0. An industry survey by the Uptime Institute in 2025 put the average at about 1.5. The best large sites do much better, and small old rooms often do worse. The energy agency gives a similar picture: cooling takes about 7% of the electricity in the most efficient large sites, and more than 30% in some less efficient ones.",
            {h:"Your turn 2"},
            "**Site A** uses 90 units in total, and its computers use 60. **Site B** uses 360 in total, and its computers use 300. Which wastes a smaller share? Which wastes more electricity in total?"
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"Site A: 90 ÷ 60 = 1.5. Waste: 90 − 60 = 30 units.\nSite B: 360 ÷ 300 = 1.2. Waste: 360 − 300 = 60 units.",
              label:"Check Your turn 2",
              mono:true
            },
            "Site B wastes a smaller share, but twice as much in total, because it is much bigger. PUE also says nothing about whether the computing was useful, or whether the electricity was clean. A good number answers one question, and only that one.",
            {
              key:"Servers need power every second and somewhere for their heat to go. A second site helps only if the same bad day can’t reach both."
            }
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**A phone in the sun** says it is too hot and dims its screen or stops. That is the same protection as in a server.",
                "**A small box that beeps in a power cut** in an office or shop is probably a UPS. It is telling you that you have minutes.",
                "**Local news** about a new data center is usually about the questions in the table: electricity, water, noise, land and jobs.",
                "**The room at work marked “Do not block the vents.”** Now you know why."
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
                ["“We have a UPS, so a power cut is no problem”", "Ask: for how many minutes, and what happens after that?"],
                ["“The cloud has no location”", "It is always in a building, with weather, neighbors and laws"],
                ["“We have two sites, so we’re safe”", "Ask what could reach both on the same day"],
                ["“The room is cool today”", "Ask about the hottest day, with one cooling unit broken"]
              ]
            },
            {h:"Key terms"},
            {terms:["data-center", "it-ups", "it-pue", "latency"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u3-l2-x1",
          after:0,
          type:"order",
          q:"Put the events of July 19, 2022, in order.",
          items:[
            {t:"An alert says the room is warmer than normal", why:"The first alert came at 11:29 a.m., hours before the worst moment."},
            {t:"Cooling units switch themselves off", why:"The cooling units were working in extreme heat, and they stopped one after another."},
            {t:"Staff start to shut systems down on purpose", why:"The staff knew that a planned shutdown protects the equipment better than a crash."},
            {t:"Storage disks begin to fail", why:"Without enough cooling, the heat reached the disks that hold the data."},
            {t:"The hospitals work with paper", why:"The systems were down, so people in the hospitals carried on more slowly on paper."}
          ]
        },
        {
          id:"t6u3-l2-x2",
          after:2,
          type:"match",
          q:"Match each part to its job in a power cut.",
          pairs:[
            ["UPS", "Gives power at once, for some minutes", "A UPS has batteries. They need no time to start, but they’re soon empty."],
            ["Generator", "Gives power for hours, after a short start", "A generator burns fuel, so it can run for hours. It needs the batteries of the UPS until it has started."],
            [
              "A written shutdown order",
              "Protects data if power isn’t coming back",
              "If there’s no generator, people need to know what to switch off first."
            ],
            [
              "Temperature alarm",
              "Tells a person that the cooling has stopped",
              "The cooling needs power too, so a room can get hot while the servers are still running on batteries."
            ]
          ]
        },
        {
          id:"t6u3-l2-x3",
          after:6,
          type:"number",
          q:"A data center uses 480 units of electricity a day. Its computers use 400 of them. What is its PUE?",
          answer:1.2,
          tol:0.001,
          unit:"",
          why:"Divide the total by the computers’ part: 480 ÷ 400 = **1.2**. For each unit of computing, the site spends 0.2 on everything else.",
          wrongs:[
            {v:0.83, tol:0.01, why:"You divided the wrong way around. PUE is the total divided by the computers’ part, so it can’t be below 1."},
            {v:80, tol:0.001, why:"You found the 80 units that didn’t reach the computers. PUE is a ratio, so you need to divide."},
            {v:1.8, tol:0.001, why:"Divide 480 by 400. You don’t need to add 0.8."}
          ],
          hint2:"Which number is bigger, the total or the computers’ part? The bigger one goes first."
        },
        {
          id:"t6u3-l2-x4",
          after:5,
          type:"sort",
          q:"A regional library wants a second place for its servers. The first is in a river valley in the city center. Which places share a risk with the first, and which are really separate?",
          buckets:["Shares a big risk", "Mostly separate"],
          items:[
            {t:"A room across the street", b:0, why:"The same flood or power cut would reach both sides of the street."},
            {t:"A building downriver, on the same power line", b:0, why:"This building is by the same river and gets its electricity from the same line."},
            {t:"A partner library on a hill, 200 km away", b:1, why:"The partner library has another river, another power network and other weather."},
            {t:"The floor above the first room", b:0, why:"The upper floor is safer in a flood, but a fire or a power cut would reach both floors."},
            {t:"A rented place in another part of the country", b:1, why:"A flood or a power cut at the first place probably won’t reach a place that far away."}
          ]
        },
        {
          id:"t6u3-l2-x5",
          after:2,
          type:"mcq",
          q:"A shop’s UPS lasts 20 minutes, and there is no generator. The power goes off at 2:00 p.m., and the company says it will return at 5:00. What should happen by 2:20?",
          options:[
            {
              t:"Nothing. The UPS will keep the server running until the power returns at 5:00",
              why:"The UPS lasts 20 minutes, but the power will be off for three hours."
            },
            {t:"Connect the coffee machine and lights to the UPS too", why:"If you connect more devices, the batteries will be empty sooner."},
            {
              t:"Save the work, tell people, and shut the server down in order",
              ok:true,
              why:"The batteries give the shop enough time to shut the server down cleanly, and this protects the data."
            },
            {t:"Unplug the UPS to save its batteries for tomorrow", why:"The server would lose its power at once, in the middle of its work."}
          ]
        },
        {
          id:"t6u3-l2-x6",
          after:5,
          type:"mcq",
          q:"Two companies offer to keep a clinic’s data. A is 30 km away, in the same flood zone. B is 900 km away, in the same country. Patients’ data must stay in the country. What is the strongest reason to choose B for the **backup** copy?",
          options:[
            {t:"A flood at the clinic is unlikely to reach B", ok:true, why:"A backup should survive the disaster that destroys the original. B is far outside the clinic’s flood zone."},
            {
              t:"Data that travels farther is better protected from thieves",
              why:"Distance doesn’t protect data from thieves. Encryption and good access rules do."
            },
            {
              t:"B will answer faster, because long lines have less traffic",
              why:"A longer distance adds delay, so B won’t be faster. For a nightly backup, that hardly matters."
            },
            {t:"The law says that a backup must be at least 500 km away", why:"The question doesn’t mention a law like this. It only says that the data must stay in the country."}
          ]
        },
        {
          id:"t6u3-l2-x7",
          after:5,
          type:"explain",
          q:"A manager says, “Our second server room is in the building next door, so we’re covered.” Use what happened in London to explain your worry, politely.",
          size:"3–5 sentences",
          model:"A second room is a good start, because it helps if one machine breaks. But the building next door has the same weather, the same street and probably the same power line. In July 2022, a London hospital group had two data centers less than two miles apart. Each was meant to cover for the other, and one very hot day stopped both. Could we keep at least a copy of our most important data in a place with different risks?",
          points:[
            "Says what the second room does help with",
            "Explains that both rooms share the same risks",
            "Uses the London case correctly",
            "Suggests a next step"
          ]
        }
      ],
      apply:{
        intro:"Look at one place where important equipment is kept. It can be a room at work, a shelf with your home router, or a place you invent.",
        tasks:[
          {
            t:"A ten-line risk visit",
            how:[
              "Write down what is there: devices, sockets, windows, pipes, boxes, an alarm.",
              "Ask four questions. What if the power stops? What if the room gets hot? What if water gets in? Who would notice, and when?",
              "Mark the worst answer.",
              "Write one fix that costs nothing and one that costs something. At work, tell the person responsible, and change nothing yourself."
            ],
            write:"What is there… Power… Heat… Water… Who notices… The worst answer… A free fix… A paid fix…"
          }
        ],
        proof:"A short list with four answers, one free fix and one paid fix."
      },
      read:[
        {
          book:"ofis",
          where:"Section 7.1 “Fundamentals of Cloud Computing”: “Case Study: Using the Cloud to Prepare for a Natural Disaster”",
          note:"A state government chooses where to run its systems before a hurricane."
        },
        {book:"ofis", where:"Section 12.1 “Ethics, Sustainability, and Use of Information Systems”"}
      ],
      sources:[
        {
          t:"Guy’s and St Thomas’ NHS Foundation Trust (January 2023), IT critical incident review",
          url:"https://guysandstthomas.nhs.uk/media/13017/IT%2Bcritical%2Bincident%2Breview"
        },
        {
          t:"International Energy Agency (2025), Energy and AI: Energy demand from AI",
          url:"https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai"
        },
        {
          t:"Uptime Institute, Global Data Center Survey 2025",
          url:"https://intelligence.uptimeinstitute.com/resource/uptime-institute-global-data-center-survey-2025"
        }
      ]
    },
    {
      id:"t6u3-l3",
      title:"Renting instead of owning",
      minutes:60,
      hook:{
        q:"In 2016, Netflix switched off its last data center for streaming and moved to rented computers. In 2023, the software company 37signals moved its apps from rented computers to its own, and reported large savings. Which company was right?",
        options:[
          "Netflix: renting is the modern way",
          "37signals: owning is always cheaper",
          "Both could be right, because their needs were different",
          "Neither: a company needs half of each"
        ],
        answer:2,
        reveal:"**Both could be right.** Netflix was growing very fast and needed thousands of extra computers at short notice. 37signals had steady needs and already had people who could look after servers. This lesson gives you the questions that separate the two cases, and a way to compare the costs."
      },
      goals:[
        "Explain what you pay for when you rent a server, and what you pay for when you own one",
        "Compare the two over several years, including people’s time",
        "Recognize needs that suit renting and needs that suit owning",
        "Ask how you would leave before you sign up"
      ],
      learn:[
        {
          h:"Two companies, two directions",
          body:[
            {
              lead:"In August 2008, Netflix still sent films on DVD by mail. A database in its own data center became corrupted, and for three days the company couldn’t ship any."
            },
            "Its engineers decided that they didn’t want to depend on a few large machines of their own any more. Over seven years they rebuilt their systems on computers rented from Amazon. In January 2016 they closed the last data center that their streaming service used. By then, it had about eight times as many streaming members as in 2008. The company said that cost wasn’t the main reason. It wanted to stay online, and to add thousands of servers within minutes.",
            "37signals, a small software company, went the other way. It makes project and email apps, and it was paying 3.2 million dollars a year for cloud services. In 2023 it bought its own servers for about 700,000 dollars and moved its apps onto them. In October 2024, its technology chief wrote that the yearly cloud bill had fallen to 1.3 million, all of it for file storage that the company also planned to move. He said the same team did the work.",
            "Both stories come from the companies themselves, and each one likes its own choice. Read them as two answers to one question: **what do we need, and who will look after it?**"
          ]
        },
        {
          h:"What the rent includes",
          body:[
            "A rented server is a bit like a rented van. You can have it this afternoon, for one day or for one year. If it breaks, the rental company gives you another. When you add up the days, a van that you rent all year costs more than one you buy.",
            "But the rent covers more than the van. This is what you stop doing when you move from your own server to [[cloud-computing|cloud computing]]. ({{cloud-service-models}} explains the levels of rented service.)",
            {
              table:[
                ["", "Your own server", "A rented server"],
                ["Paying", "A large sum at the start, then little", "A small sum every month, for as long as you use it"],
                ["Getting more", "Order, wait, install", "Minutes, and you can give it back"],
                ["Broken parts, power, cooling", "Your job", "The provider’s job"],
                ["Your data, accounts and settings", "Your job", "**Still your job**"],
                ["Growing old", "You replace it after some years", "The provider replaces its machines"]
              ]
            },
            "Look at the fourth row. Renting moves the building, the hardware and the 2 a.m. repairs to someone else. It doesn’t move the responsibility for who can sign in, what is stored and whether there is a backup. This split is called the [[shared-responsibility-model|shared responsibility model]]."
          ]
        },
        {
          h:"Example: replacing an old file server",
          body:[
            "**Practice case:** a community center has a file server that is nine years old. The director asks a fair question: “Do we buy another one, or do we rent?” This table compares the two over five years. The prices are practice figures.",
            {
              table:[
                ["Over five years", "Buy", "Rent"],
                ["Server, or monthly rent", "$4,200", "$140 × 60 months = $8,400"],
                ["Electricity and cooling", "$360 × 5 = $1,800", "Included"],
                ["Spare parts, or the cost of moving", "$300 × 5 = $1,500", "$300, once"],
                ["**Total before people’s time**", "**$7,500**", "**$8,700**"],
                ["Staff time, at $40 an hour", "3 hours a month = $7,200", "1 hour a month = $2,400"],
                ["**Total**", "**$14,700**", "**$11,100**"]
              ]
            },
            "Without the staff time, buying wins by $1,200. With it, renting wins by $3,600. The same facts give two opposite answers, and the difference is one row that is easy to forget.",
            "Look at that row again. Does the center really save that money? No. The IT manager gets the same salary, but has two hours a month for something else. That is still worth something. It just isn’t money in the bank, and an honest table says so."
          ]
        },
        {
          h:"Steady needs and jumpy needs",
          body:[
            "The second question is about shape. Does the work stay the same all year, or does it jump?",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t6u3c\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"20\" y=\"20\" text-anchor=\"start\">Steady: a file server</text><path class=\"d-ink\" d=\"M20 130 L320 130 M20 130 L20 34\" stroke-width=\"1.5\" fill=\"none\"/><rect class=\"d-sage\" x=\"28\" y=\"78\" width=\"17\" height=\"52\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"52\" y=\"75\" width=\"17\" height=\"55\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"76\" y=\"72\" width=\"17\" height=\"58\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"100\" y=\"78\" width=\"17\" height=\"52\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"124\" y=\"75\" width=\"17\" height=\"55\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"148\" y=\"72\" width=\"17\" height=\"58\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"172\" y=\"78\" width=\"17\" height=\"52\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"196\" y=\"75\" width=\"17\" height=\"55\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"220\" y=\"72\" width=\"17\" height=\"58\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"244\" y=\"78\" width=\"17\" height=\"52\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"268\" y=\"75\" width=\"17\" height=\"55\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"292\" y=\"72\" width=\"17\" height=\"58\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M20 64 L320 64\" stroke-width=\"2\" stroke-dasharray=\"6 4\" fill=\"none\"/><text class=\"s\" x=\"318\" y=\"57\" text-anchor=\"end\">what you would buy</text><text class=\"s\" x=\"170\" y=\"150\" text-anchor=\"middle\">12 months</text><text x=\"20\" y=\"184\" text-anchor=\"start\">Jumpy: an exam-results site</text><path class=\"d-ink\" d=\"M20 294 L320 294 M20 294 L20 198\" stroke-width=\"1.5\" fill=\"none\"/><rect class=\"d-sage\" x=\"28\" y=\"280\" width=\"17\" height=\"14\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"52\" y=\"277\" width=\"17\" height=\"17\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"76\" y=\"280\" width=\"17\" height=\"14\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"100\" y=\"277\" width=\"17\" height=\"17\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"124\" y=\"280\" width=\"17\" height=\"14\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"148\" y=\"277\" width=\"17\" height=\"17\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"172\" y=\"280\" width=\"17\" height=\"14\" stroke-width=\"1.5\"/><rect class=\"d-rose\" x=\"196\" y=\"214\" width=\"17\" height=\"80\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"220\" y=\"280\" width=\"17\" height=\"14\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"244\" y=\"277\" width=\"17\" height=\"17\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"268\" y=\"280\" width=\"17\" height=\"14\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"292\" y=\"277\" width=\"17\" height=\"17\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M20 208 L320 208\" stroke-width=\"2\" stroke-dasharray=\"6 4\" fill=\"none\"/><text class=\"s\" x=\"24\" y=\"224\" text-anchor=\"start\">what you would buy</text><text class=\"s\" x=\"170\" y=\"314\" text-anchor=\"middle\">12 months</text></svg>",
              alt:"Two charts of computing used over 12 months. In the first, a file server, the bars are almost the same height each month and nearly reach the dashed line that shows what you would buy. In the second, an exam-results site, eleven bars are very low and one is very high. The dashed line must be as high as the one tall bar.",
              cap:"If you buy, you buy for your busiest day. The space between the bars and the dashed line is computing that you paid for and don’t use."
            },
            {
              ex:"An exam-results site needs 10 servers in August and 2 in the other months.\nRent: $45 a month for each server. Buy: about $30 a month each, over its life.\n\nBuy 10 for the whole year: 10 × 30 × 12 = $3,600\nRent 2 all year: 2 × 45 × 12 = $1,080\nRent 8 more for August: 8 × 45 = $360\nRent in total: $1,440",
              label:"Example: a jumpy need",
              mono:true
            },
            "Each rented server costs half as much again as a bought one, and renting still wins easily. The bought servers would do almost nothing for eleven months. The word for this give-and-take is [[cloud-elasticity|elasticity]]. If all ten servers were busy all year, buying would win: $3,600 against $5,400."
          ]
        },
        {
          h:"Your turn 1: whose job is it?",
          body:[
            {h:"Your turn 1"},
            "Imagine that the community center now rents its file server. Whose job is each of these: the provider’s or the center’s?",
            {
              ol:[
                "A disk in the provider’s building fails.",
                "A teacher who left in May can still open the staff folder.",
                "The provider’s cooling stops on a hot day.",
                "Someone deletes the photo folder by mistake.",
                "A folder is shared with “anyone with the link.”"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              list:[
                "**The provider’s:** 1 and 3. Machines and buildings are what the rent pays for.",
                "**The center’s:** 2, 4 and 5. Accounts, the content and the sharing settings belong to the customer."
              ]
            },
            "Number 4 surprises people. The provider keeps the disks healthy, so it saves your deletion just as carefully as it saved your photos. You need your own backup, and Lesson 5 is about that."
          ]
        },
        {
          h:"How would we leave?",
          body:[
            "Moving in is easy. Providers help you, and there may be free months. Moving out takes work: files must be copied, settings rebuilt and people trained again. This is [[vendor-lock-in|vendor lock-in]].",
            "It is common. In July 2025, the UK’s competition authority finished a long investigation of the cloud market. It found that fewer than 1% of customers change their provider in a year. Among the reasons, it named fees for moving data out and technical differences between the services.",
            "You don’t need to be afraid of this. You need three answers before you sign: Can we get all our data out, and in which format? What does that cost? Who here knows how the thing is set up?"
          ]
        },
        {
          h:"Your turn 2: buy or rent?",
          body:[
            {h:"Your turn 2"},
            "Choose for each case, and give one reason. Assume that the prices are similar to those above.",
            {
              ol:[
                "A film student needs a very powerful computer for one weekend, to finish an animation.",
                "A factory’s control system must work even when the internet is down. It does the same job every day.",
                "A new charity needs a website. Nobody on the team works in IT.",
                "A software company runs 200 servers that are busy day and night, and it employs six server specialists."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              table:[
                ["Case", "Good choice", "Reason"],
                ["1 Film student", "Rent", "Two days of use. A bought machine would then stand idle"],
                ["2 Factory", "Own, in the building", "It is steady, and it must not depend on an internet line"],
                ["3 Charity", "Rent, with as much included as possible", "Nobody can look after a server"],
                ["4 Software company", "Compare carefully: owning may win", "The need is steady and large, and the skills are there"]
              ]
            },
            "Did you write “it depends” for case 4? Good. Say what it depends on: the real prices, the length of the contract, and whether the six people have time.",
            {
              key:"Rent for jumpy needs, short needs and teams without specialists. Consider owning for steady, large needs with people to look after them. Always count people’s time, and always ask how you would leave."
            }
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**Phone storage plans.** A small monthly fee, or an external drive that you buy once and must look after yourself.",
                "**Office programs** that you now pay for every month. Someone decided that rent was better, for them or for you.",
                "**“We’re moving to the cloud”** at work. Ask which jobs will disappear, which ones stay with your team and who will check the accounts.",
                "**“We’re bringing it back in-house.”** This isn’t a step backward. It may be a careful calculation."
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
                ["“The cloud is cheaper”", "Sometimes. Compare the same number of years, with staff time in both columns"],
                ["“The cloud is a trap”", "For short or jumpy needs, it saves a lot. Plan how to leave"],
                ["“It’s in the cloud, so it’s backed up”", "The provider protects its machines. Your mistakes are yours"],
                ["Comparing the first month only", "Later on, the total cost of renting catches up with the cost of buying. Find out when"]
              ]
            },
            {h:"Key terms"},
            {terms:["cloud-computing", "on-premises", "cloud-elasticity", "shared-responsibility-model", "vendor-lock-in"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u3-l3-x1",
          after:0,
          type:"mcq",
          q:"What is the fairest summary of the two companies?",
          options:[
            {
              t:"Each one chose what fitted its own needs",
              ok:true,
              why:"Netflix was growing fast. 37signals was steady and had an experienced team, so another choice suited it better."
            },
            {
              t:"The cloud was cheap in 2016 and had become too expensive by 2023",
              why:"Neither company said this. Netflix said that cost wasn’t its main reason."
            },
            {
              t:"37signals proved that companies waste money when they rent servers",
              why:"37signals only has its own figures. They can’t prove this for other companies, which may have no server team."
            },
            {
              t:"Netflix would have saved money if it had kept its data center",
              why:"The case doesn’t show this. Netflix says that its cloud costs per viewer were lower."
            }
          ]
        },
        {
          id:"t6u3-l3-x2",
          after:1,
          type:"sort",
          q:"You rent a server and install your own booking program on it. Whose job is it?",
          buckets:["The provider’s", "Yours"],
          items:[
            {t:"Replacing a broken power supply", b:0, why:"The power supply is hardware, and the hardware is part of what you rent."},
            {t:"Removing the account of someone who has left", b:1, why:"The provider doesn’t know who works for you, so you have to remove the account."},
            {t:"Keeping the building cool", b:0, why:"The building, the power and the cooling belong to the provider."},
            {t:"Checking that a backup of your bookings can be restored", b:1, why:"You’re still responsible for your own data, so you need to check that you can get it back."},
            {t:"Locking the door of the server room", b:0, why:"The server room is in the provider’s building, and you may never see its door."},
            {t:"Updating the booking program that you installed", b:1, why:"You installed the booking program yourself, so you have to keep it updated."}
          ]
        },
        {
          id:"t6u3-l3-x3",
          after:2,
          type:"number",
          q:"Compare over four years (practice prices). A shop can buy a server for $3,000, plus $40 a month for electricity and parts. Or it can rent one for $110 a month. How much does the cheaper choice save over the four years, before staff time?",
          answer:360,
          tol:0,
          unit:"dollars",
          why:"To buy, the shop pays 3,000 + 40 × 48 = $4,920. To rent, it pays 110 × 48 = $5,280. Buying is cheaper by **$360**, before staff time.",
          wrongs:[
            {v:2280, tol:0, why:"You compared $5,280 with $3,000 and left out the $40 a month for electricity and parts."},
            {v:480, tol:0, why:"You used 36 months for both, but four years are 48 months."},
            {v:1320, tol:0, why:"You used 24 months for both, but four years are 48 months."}
          ],
          hint2:"Four years are 48 months. Work out the total for each choice first."
        },
        {
          id:"t6u3-l3-x4",
          after:2,
          type:"mcq",
          q:"A shop saves $360 in four years if it buys a server instead of renting one. But the owner must then spend two hours a month looking after it, time taken from customers. What changes?",
          options:[
            {
              t:"Nothing, because she doesn’t pay herself by the hour",
              why:"The owner’s time has a value, even if she doesn’t pay herself. She loses those hours with her customers."
            },
            {t:"Buying saves $360 but takes 96 hours of her time", ok:true, why:"She spends 2 × 48 = 96 hours on the server and saves $360. That’s less than $4 for each hour of her time."},
            {t:"Buying becomes $96 more expensive", why:"The 96 is a number of hours, so you can’t read it as dollars."},
            {t:"Renting becomes impossible, because she has no staff", why:"A rented server needs less of the owner’s time, so it suits her even without staff."}
          ]
        },
        {
          id:"t6u3-l3-x5",
          after:3,
          type:"sort",
          q:"Is the need steady or jumpy?",
          buckets:["Steady", "Jumpy"],
          items:[
            {t:"The door system of an office building", b:0, why:"People come and go every working day, so the door system always has about the same work."},
            {t:"A flower shop’s site before Mother’s Day", b:1, why:"The shop’s site is far busier in one week than in the rest of the year."},
            {t:"A weather service’s site during a storm", b:1, why:"In a storm, the number of visits can jump a hundred times in an hour."},
            {t:"A clinic’s archive of old letters", b:0, why:"The archive grows slowly, and nobody is in a hurry to open an old letter."},
            {t:"A sign-up page for summer camps that opens on March 1", b:1, why:"Almost everyone signs up in the first hour, and then it gets much less busy."}
          ]
        },
        {
          id:"t6u3-l3-x6",
          after:6,
          type:"match",
          q:"Match each question to the problem it prevents.",
          pairs:[
            [
              "“In which format can we download everything?”",
              "Your files come out, but no other program can read them",
              "You can only use exported files if another program can open them."
            ],
            [
              "“What does it cost to move our data out?”",
              "A large fee on the last bill",
              "Many providers charge you for data that leaves. This charge is called an egress fee."
            ],
            [
              "“Who here knows how it is set up?”",
              "One person leaves, and nobody can change anything",
              "If only one person knows how the system works, you lose that knowledge when they leave. Write it down."
            ],
            ["“What stays our job?”", "Everyone thinks that the provider makes the backup", "The shared responsibility model says who does what. If you ask early, you’ll know whether you have to make the backup."]
          ]
        },
        {
          id:"t6u3-l3-x7",
          after:8,
          type:"explain",
          q:"Your aunt runs a small hotel. She says, “My nephew told me to put everything in the cloud because it’s cheaper.” Give her a more careful answer.",
          size:"3–5 sentences",
          model:"It can be cheaper, but it depends on what you need. If you rent, you don’t buy a machine, and nobody has to repair it at night. That is good for a hotel without an IT person. But you pay every month for as long as you use it, so compare the costs over about five years, and count your own time. You will still have to look after the accounts and the backups. Before you sign, ask how you would get your guest list out again.",
          points:[
            "Says that “cheaper” depends on the need",
            "Names something the rent includes",
            "Compares over several years or counts time",
            "Says what stays her job, or asks how to leave"
          ]
        }
      ],
      apply:{
        intro:"Compare owning and renting for one thing you know. It doesn’t have to be a computer.",
        tasks:[
          {
            t:"A five-year table",
            how:[
              "Choose something that people buy or rent: photo storage, a car, tools, a printer, a music collection.",
              "Make two columns. Write the first payment, the regular payments and the repairs for five years. If you don’t know a price, make a guess and write “my guess.”",
              "Add a row for time: who looks after it, and for how many hours a month?",
              "Say whether the need is steady or jumpy, and make a choice. Add one thing that would change your mind."
            ],
            write:"The thing… Buying over five years… Renting over five years… Time… Steady or jumpy… My choice… What would change my mind…"
          }
        ],
        proof:"A table with totals, a row for time, and a choice with a condition."
      },
      read:[
        {book:"ofis", where:"Section 7.1 “Fundamentals of Cloud Computing”: “Cloud Computing Compared to On-Premises Hosting”"},
        {book:"ofis", where:"Section 7.2 “Cloud Computing Services, Pricing, and Deployment Models”"}
      ],
      sources:[
        {
          t:"Netflix (February 11, 2016), Completing the Netflix Cloud Migration",
          url:"https://about.netflix.com/en/news/completing-the-netflix-cloud-migration"
        },
        {
          t:"David Heinemeier Hansson, 37signals (October 17, 2024), on the company’s cloud costs",
          url:"https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd"
        },
        {
          t:"UK Competition and Markets Authority (July 31, 2025), Cloud services market investigation: summary of final decision",
          url:"https://assets.publishing.service.gov.uk/media/688b20e6ff8c05468cb7b120/summary_of_final_decision.pdf"
        }
      ]
    },
    {
      id:"t6u3-l4",
      title:"Regions, and staying up",
      minutes:60,
      hook:{
        q:"A company promises that its service will be available “99% of the time.” How long could it be down in a year without breaking that promise?",
        options:["About 1 hour", "About 9 hours", "About one day", "More than three and a half days"],
        answer:3,
        reveal:"**About 87.6 hours, or more than three and a half days.** A year has 8,760 hours, and 1% of that is a lot. This lesson shows how to turn percentages into hours, why two copies are better than one, and why it matters where the second copy is."
      },
      goals:[
        "Turn an uptime percentage into hours of possible downtime",
        "Find the single point of failure in a small system",
        "Explain the difference between a second machine, a second zone and a second region",
        "Judge whether two copies are really independent"
      ],
      learn:[
        {
          h:"One night in Strasbourg",
          body:[
            {lead:"Shortly after half past midnight on March 10, 2021, a fire started in a data center in Strasbourg, France."},
            "The building belonged to OVHcloud, one of Europe’s largest cloud companies. A guard left it within minutes, and the fire service arrived before one o’clock. The building was destroyed, and the one next to it was badly damaged. Reports at the time counted millions of websites offline.",
            "France’s office for industrial accidents investigated. It couldn’t name a certain cause, but it noted signs of moisture near the power equipment. It also described why the fire spread so fast. The site had no automatic system to put out a fire. Air could move freely through the building, and so could smoke and flames. The power was hard to cut off.",
            "Now compare two customers. One had a copy running in another city. Its visitors may have noticed nothing. The other had its server in the burning building, and its backup in the same place. Both had “put it in the cloud.” The difference was one decision, made on a quiet day, about **where**."
          ]
        },
        {
          h:"Uptime: what the nines mean",
          body:[
            "**[[it-uptime|Uptime]]** is the share of time that a service works. Companies like to write it with nines. The numbers look almost the same, so turn them into time.",
            {
              table:[
                ["Uptime", "Possible downtime in a year", "In a 30-day month"],
                ["99%", "87.6 hours", "7.2 hours"],
                ["99.5%", "43.8 hours", "3.6 hours"],
                ["99.9%", "8.8 hours", "43 minutes"],
                ["99.99%", "53 minutes", "4 minutes"]
              ]
            },
            {
              ex:"A year: 365 × 24 = 8,760 hours.\n99.9% up means 0.1% down.\n8,760 × 0.001 = 8.76 hours.",
              label:"Example: how to work it out",
              mono:true
            },
            "Each extra nine cuts the downtime to a tenth. It usually costs much more, too. A clinic’s emergency line may need the last row of the table. A school’s lunch menu doesn’t.",
            "Read the promise itself with care. Many contracts leave out planned work. And if the provider breaks the promise, you normally get part of your fee back. Nobody pays you for the customers you lost."
          ]
        },
        {
          h:"One of anything",
          body:[
            "How do you get more nines? Start with a simple hunt. Follow the path from the user to the answer, and look for a place where there is only **one** of something. That is a [[it-single-point-of-failure|single point of failure]]: if it stops, everything stops.",
            "There is a sum behind this. When a service needs every part of a chain, the parts’ downtimes add up.",
            {
              ex:"The internet line works 99% of the time.\nThe booking service works 99.9% of the time.\nThe front desk needs both: 0.99 × 0.999 = 0.989, or 98.9%.\nThe chain is weaker than its weakest part.",
              label:"Example: a chain",
              mono:true
            },
            "Two parts that can do the **same** job work the other way. If each one fails 1% of the time, and they fail for different reasons, both are down together only 0.01 × 0.01 of the time. That is 99.99% uptime from two ordinary parts. Having a spare that can take over is called redundancy. The switch from one part to the other is a **[[it-failover|failover]]**.",
            "Everything depends on the words **for different reasons**. In London’s heat wave (Lesson 2), both sites failed for the same reason, and the beautiful calculation was worth nothing."
          ]
        },
        {
          h:"Your turn 1: the café",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** a café gets its internet from an office across the street. This is the path of a card payment:",
            {
              ex:"Two cash registers → one card reader → one switch → one cable across the street → the router in the office → one internet line → the payment company",
              label:"The path of a payment",
              mono:true
            },
            {
              ol:[
                "Which parts are single points of failure?",
                "Which one would you give a spare first? Think about how often it fails, what a spare costs, and how easy it is to use."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            "Everything except the cash registers is a single point of failure. (The payment company probably has spares that you can’t see.) You don’t need two of everything, and you couldn’t pay for it.",
            "A good first spare is **a second card reader with its own mobile connection**. It goes around the switch, the cable, the router and the internet line, all at the same time. Compare that with a second cable across the street, which would protect against one problem only. A cash box and a paper list are also spares, and they are almost free.",
            {tip:"Look for one spare that goes around several weak points. It is usually the best value."}
          ]
        },
        {
          h:"Machine, zone, region",
          body:[
            "Cloud companies sell the same idea at three sizes. A **[[it-region|region]]** is a part of the world where the company has data centers, such as the area around one large city. A region is divided into **[[it-availability-zone|zones]]**. Each zone has its own power and cooling, so that a local problem stays local.",
            {
              fig:"<svg viewBox=\"0 0 340 352\"><defs><marker id=\"t6u3d\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-panel\" x=\"8\" y=\"8\" width=\"324\" height=\"176\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"28\" text-anchor=\"middle\">Region 1</text><rect class=\"d-lup\" x=\"20\" y=\"40\" width=\"144\" height=\"132\" rx=\"9\" stroke-width=\"2\"/><text x=\"92\" y=\"60\" text-anchor=\"middle\">Zone A</text><rect class=\"d-sage\" x=\"34\" y=\"72\" width=\"116\" height=\"38\" rx=\"9\" stroke-width=\"2\"/><text x=\"92\" y=\"96\" text-anchor=\"middle\">Server 1</text><rect class=\"d-sage\" x=\"34\" y=\"122\" width=\"116\" height=\"38\" rx=\"9\" stroke-width=\"2\"/><text x=\"92\" y=\"146\" text-anchor=\"middle\">Server 2</text><rect class=\"d-lup\" x=\"176\" y=\"40\" width=\"144\" height=\"132\" rx=\"9\" stroke-width=\"2\"/><text x=\"248\" y=\"60\" text-anchor=\"middle\">Zone B</text><rect class=\"d-sage\" x=\"190\" y=\"72\" width=\"116\" height=\"38\" rx=\"9\" stroke-width=\"2\"/><text x=\"248\" y=\"96\" text-anchor=\"middle\">Server 3</text><rect class=\"d-gold\" x=\"190\" y=\"122\" width=\"116\" height=\"38\" rx=\"9\" stroke-width=\"2\"/><text x=\"248\" y=\"146\" text-anchor=\"middle\">Database</text><path class=\"d-ink\" d=\"M170 186 L170 222\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3d)\"/><text class=\"s\" x=\"180\" y=\"208\" text-anchor=\"start\">a copy, far away</text><rect class=\"d-panel\" x=\"8\" y=\"226\" width=\"324\" height=\"72\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"246\" text-anchor=\"middle\">Region 2, hundreds of km away</text><rect class=\"d-gold\" x=\"100\" y=\"256\" width=\"140\" height=\"34\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"278\" text-anchor=\"middle\">Copy of the data</text><text class=\"s\" x=\"170\" y=\"320\" text-anchor=\"middle\">Server fails: another one answers.</text><text class=\"s\" x=\"170\" y=\"338\" text-anchor=\"middle\">Zone fails: the other zone. Region fails: the copy.</text></svg>",
              alt:"A large box named Region 1 contains Zone A and Zone B. Zone A has servers 1 and 2. Zone B has server 3 and the database. An arrow goes down to Region 2, hundreds of kilometers away, which holds a copy of the data. Text below: if a server fails, another one answers. If a zone fails, use the other zone. If a region fails, use the copy.",
              cap:"Each step outward covers a bigger disaster, costs more and takes more work to set up."
            },
            {
              table:[
                ["A second…", "Covers", "Doesn’t cover"],
                ["machine", "A broken computer", "A power cut in that building"],
                ["zone", "A fire, a flood or a power cut in one zone", "A problem that reaches the whole region"],
                ["region", "A regional disaster or a large outage", "A mistake that is copied everywhere"]
              ]
            },
            "Look at the picture again. There is a weak point in Region 1: one database, in Zone B. If Zone B stops, two servers are still running, and they have nothing to read. This is a very common surprise.",
            "One warning about words: “zone” doesn’t mean exactly the same thing at every company. In Strasbourg, several buildings had names of their own, and they stood side by side on one site. A different name doesn’t prove distance. Ask: “How far apart are they, and what do they share?”"
          ]
        },
        {
          h:"Choosing a region",
          body:[
            "When you open an account, someone asks you to choose a region from a list. People often take the first one. Three questions are better.",
            {
              list:[
                "**Where are the users?** Closer means faster answers.",
                "**Which laws apply?** Some health, school or government data must stay in a country or a group of countries.",
                "**What is on offer, and at what price?** Regions differ in both."
              ]
            },
            "Then ask where the second copy goes, and whether it is allowed to be there."
          ]
        },
        {
          h:"Your turn 2: how independent?",
          body:[
            {h:"Your turn 2"},
            "Imagine three organizations. Each one says that it has “two of everything.” Are the two really independent? What do they share?",
            {
              ol:[
                "A shop has two internet lines from two companies. Both come through one pipe under the street.",
                "A radio station has two servers in two zones. One password opens the admin account for both.",
                "A magazine has its site in one region, and a nightly copy in another region at the same provider."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              table:[
                ["Case", "What they share", "The day it hurts"],
                ["1 Shop", "The pipe", "A digger cuts both lines at once"],
                ["2 Radio", "The password", "Someone steals it, and deletes both"],
                ["3 Magazine", "The provider and the account", "A billing problem closes the account. Fire and flood are well covered"]
              ]
            },
            "Nothing is perfectly independent. The aim is to know what your copies share, and to decide whether you can accept that risk. For the magazine, the answer may well be yes.",
            {key:"Turn uptime into hours. Look for the one part that stops everything. Then ask what your two copies share."}
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**“99.9% uptime” on a sales page.** Now you read it as “up to nine hours a year.”",
                "**A plane’s two engines, a hospital’s generator, your spare house key.** They follow the same rule, and a spare key inside the house breaks it.",
                "**Messages such as “some users in one region are affected.”** The provider is telling you how far the problem reaches."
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
                ["“99% sounds excellent”", "It allows more than three days a year"],
                ["“We have two, so we’re safe”", "Ask what the two have in common"],
                ["Paying for two regions for the lunch menu", "Match the cost to the harm of an hour offline"],
                ["Building a failover and never trying it", "Test it on a calm day. An untested spare is a guess"]
              ]
            },
            {h:"Key terms"},
            {terms:["it-uptime", "it-single-point-of-failure", "it-failover", "it-region", "it-availability-zone"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u3-l4-x1",
          after:1,
          type:"number",
          q:"An online shop promises 99.5% uptime. How many hours could it be down in a 30-day month?",
          answer:3.6,
          tol:0.05,
          unit:"hours",
          why:"A 30-day month has 30 × 24 = 720 hours. The shop can be down for 0.5% of them: 720 × 0.005 = **3.6 hours**.",
          wrongs:[
            {v:36, tol:0.05, why:"You used 5%. Half a percent is 0.005."},
            {v:43.8, tol:0.1, why:"You found the hours for a whole year (8,760 × 0.005). The question asks about one month."},
            {v:0.5, tol:0.01, why:"You entered the percentage. To get the hours, multiply 720 hours by 0.005."}
          ],
          hint2:"First work out the hours in 30 days. Then take 0.5% of them."
        },
        {
          id:"t6u3-l4-x2",
          after:5,
          type:"match",
          q:"Match each protection to the smallest disaster that it is made for.",
          pairs:[
            ["A second server in the same room", "One computer breaks", "The room still has power and network, so the other computer can answer."],
            ["A server in a second zone", "One building loses its power", "A second zone has its own power, so the server there keeps running."],
            ["A copy of the data in a second region", "An earthquake hits the whole area", "An earthquake can hit every zone in the area, so the copy needs to be far away."],
            [
              "A backup from last week that can’t be changed",
              "Someone deletes the wrong thing, and every copy deletes it too",
              "If your copies update at once, they repeat your mistakes too. An old copy that nobody can change doesn’t."
            ]
          ]
        },
        {
          id:"t6u3-l4-x3",
          after:2,
          type:"mcq",
          q:"A front desk needs its internet line (99% up) and a booking service (99% up). Both must work. About how often can the desk take bookings?",
          options:[
            {t:"99.99% of the time, because there are two parts", why:"You’d get 99.99% if either part could do the job alone. The front desk needs both."},
            {t:"99% of the time, like each of the parts", why:"The two parts usually fail at different times, so you have to add their downtimes."},
            {t:"98% of the time, because both must work", ok:true, why:"Both parts have to work at the same time, so multiply: 0.99 × 0.99 = 0.98."},
            {t:"50% of the time, because one of the two may fail", why:"Each part fails only 1% of the time, so the desk can take bookings much more often than this."}
          ]
        },
        {
          id:"t6u3-l4-x4",
          after:8,
          type:"sort",
          q:"Do the two parts fail together, or for different reasons?",
          buckets:["Likely to fail together", "Mostly independent"],
          items:[
            {t:"Two servers on one extension cord", b:0, why:"If somebody trips over the cord, both servers lose their power."},
            {t:"A cable internet line and a mobile connection", b:1, why:"The two connections use different equipment for most of the way."},
            {t:"A database and its copy in the next building", b:0, why:"The fire in Strasbourg showed that a disaster in one building can reach the next one."},
            {t:"Two data centers in two regions with separate power", b:1, why:"The regions are far apart, so one storm or fire is unlikely to reach both."},
            {t:"Two admins who both keep the only password in the same notebook", b:0, why:"If the notebook is lost, both admins are locked out."}
          ]
        },
        {
          id:"t6u3-l4-x5",
          after:5,
          type:"mcq",
          q:"Look at the diagram of Region 1. Zone B loses its power. What do visitors to the site see?",
          options:[
            {
              t:"A normal site, because servers 1 and 2 are in Zone A",
              why:"Servers 1 and 2 are still running, but the only database was in Zone B. They have nothing to read."
            },
            {t:"An error, because the only database was in Zone B", ok:true, why:"There were spare servers in Zone A, but there was no spare database."},
            {t:"A slower site, because one server of three is gone", why:"The site can manage with one server less. Look at what else was in Zone B."},
            {
              t:"A normal site from Region 2, with no work by anyone",
              why:"Region 2 has a copy of the data but no servers. Someone has to set them up first."
            }
          ]
        },
        {
          id:"t6u3-l4-x6",
          after:6,
          type:"mcq",
          q:"You run a language app from Kenya. Most users are in East Africa. The list of regions starts with one in North America. Your contract with the schools says that student records must stay in Africa. What should you do?",
          options:[
            {
              t:"Take the first one, because every region works the same way",
              why:"Your users would wait longer, and the student records would leave Africa."
            },
            {t:"Take the first one, and put only the second copy in Africa", why:"The main copy of the records would still be outside Africa, and your contract doesn’t allow that."},
            {
              t:"Choose the cheapest region in the world and tell the students",
              why:"The records must stay in Africa. You can’t change this rule by telling the students."
            },
            {
              t:"Look for a region in Africa, and keep the second copy in Africa too",
              ok:true,
              why:"A region in Africa is closer to most of your users, and both copies of the records stay where the contract says."
            }
          ]
        },
        {
          id:"t6u3-l4-x7",
          after:0,
          type:"explain",
          q:"A volunteer says, “Our website is in the cloud, so a fire can’t hurt it.” Use the Strasbourg fire to explain what is wrong, and say what to ask the provider.",
          size:"3–5 sentences",
          model:"The cloud is a set of real buildings, and a building can burn. In March 2021, a fire destroyed a data center in Strasbourg, and many websites went offline. Customers with a copy in another place could continue. Some customers had their site and their backup in the same place, and they lost both. So let’s ask our provider two questions. In which region is our website? And is there a copy somewhere that the same fire can’t reach?",
          points:[
            "Says that the cloud is in real buildings",
            "Uses the fire correctly",
            "Explains why the place of the second copy matters",
            "Gives a question for the provider"
          ]
        }
      ],
      apply:{
        intro:"Find the weak point in something you depend on.",
        tasks:[
          {
            t:"Follow the path",
            how:[
              "Choose one thing that must work: paying in a shop, getting into your home, your group’s video call, a bus trip to work.",
              "Draw or write the path from start to finish, with arrows.",
              "Mark every place where there is only one of something.",
              "Choose one spare. If you can, choose one that goes around several weak points.",
              "Write what your spare still shares with the original."
            ],
            write:"The path… Single points… My spare… What the spare still shares with the original…"
          }
        ],
        proof:"A path with its single points marked, and one spare with an honest limit."
      },
      read:[
        {book:"ofis", where:"Section 7.3 “Cloud Computing Technologies”"},
        {book:"ofis", where:"Section 7.1 “Fundamentals of Cloud Computing”: “Case Study: Using the Cloud to Prepare for a Natural Disaster”"}
      ],
      sources:[
        {
          t:"Data Center Dynamics (2022), on the report of France’s industrial accident investigators (BEA-RI) about the OVHcloud fire",
          url:"https://datacenterdynamics.com/en/news/ovhcloud-sbg2-fire-report-reveals-water-was-detected-near-power-inverters"
        },
        {
          t:"Data Center Dynamics (2023), on two court decisions after the fire",
          url:"https://datacenterdynamics.com/en/news/ovhcloud-ordered-to-pay-250k-to-two-customers-who-lost-data-in-strasbourg-data-center-fire"
        },
        {t:"Google, Site Reliability Engineering: Availability Table", url:"https://sre.google/sre-book/availability-table/"},
        {
          t:"Guy’s and St Thomas’ NHS Foundation Trust (January 2023), IT critical incident review",
          url:"https://guysandstthomas.nhs.uk/media/13017/IT%2Bcritical%2Bincident%2Breview"
        }
      ]
    },
    {
      id:"t6u3-l5",
      title:"Backups that really work",
      minutes:65,
      hook:{
        q:"In January 2017, an engineer at GitLab deleted part of the main database by mistake. The company had several kinds of backup and copies. How did it get most of the data back?",
        options:[
          "From the daily backup, as planned",
          "From a copy that an engineer had happened to make six hours earlier, for another reason",
          "From a second database that had taken over",
          "From its customers’ computers"
        ],
        answer:1,
        reveal:"**From a copy made for something else.** The daily backup had been failing, and nobody knew. The company published the whole story, step by step, so that others could learn from it. This lesson uses it to answer a simple question: how do you know that a backup works?"
      },
      goals:[
        "Explain why a backup can fail for months without anyone noticing",
        "Say how much data and how much time an organization can afford to lose",
        "Tell a backup from a live copy",
        "Plan a restore test, and read its result"
      ],
      learn:[
        {
          h:"The empty backup storage",
          body:[
            {
              lead:"Late in the evening of January 31, 2017, a team at GitLab was fixing a database problem. GitLab stores code and project notes for programmers around the world."
            },
            "The company had a main database and a second one that copied it. The copy had stopped working. An engineer decided to empty the second database and start the copy again. By mistake, the command ran on the **main** one. The engineer stopped it within a second or two. About 300 gigabytes were already gone.",
            "Then the team went to the backups. This is what they found.",
            {
              table:[
                ["The backup or copy", "What had happened to it"],
                ["The daily backup file", "The backup program was the wrong version, so it failed every day. The storage was empty"],
                ["Warning emails about failures", "The mail system rejected them. Nobody saw one"],
                ["Copies of the whole disk", "Not switched on for the database servers"],
                ["The second database", "It had stopped copying, and had just been emptied"],
                ["A test copy", "It worked. An engineer had made it by hand six hours earlier, to try something else"]
              ]
            },
            "They used the test copy. It took about 18 hours to bring the service back. Everything that people had added to the database in those six hours was lost: about 5,000 projects, 5,000 comments and 700 new accounts. The code itself was stored in another place, and it was safe.",
            "GitLab worked in public. It shared its notes and showed the repair on a live video. Its report doesn’t blame the engineer. It asks why one person’s mistake could do so much, and why no one owned the job of checking the backups."
          ]
        },
        {
          h:"A backup is a promise. A restore is the proof",
          body:[
            "In {{backup}}, you can read what a [[backup]] is, and {{rule-321}} explains the 3-2-1 rule: three copies, two kinds of storage, one of them somewhere else. That is enough for one person’s photos. An organization needs one more habit, because the person who set up the backup may have left, and nobody looks at it.",
            "A backup is like a spare tire. You feel safe because it is in the car. Then, on a dark road, you find out that it has no air. The only way to know is to check it before the trip.",
            "Notice what GitLab was missing. It had backup **settings**. It had no one who regularly took a backup, put the data back on a separate computer and looked at it. That is a [[it-restore-drill|restore drill]].",
            {
              warn:"Silence is not good news. If a backup reports only its failures, and the report itself fails, you hear nothing. Ask for a daily message that says “I worked: 1.2 TB copied,” and worry on the day it doesn’t come."
            }
          ]
        },
        {
          h:"Two questions to ask first",
          body:[
            "Before you talk about products and prices, ask the people who use the data two questions.",
            {
              list:[
                "**How much work can we lose?** An hour of it? A day? This is the [[it-recovery-point|recovery point]]. It decides how often you copy.",
                "**How long can we wait?** This is the [[it-recovery-time|recovery time]]. It decides how fast you must be able to put things back."
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 286\"><defs><marker id=\"t6u3e\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><path class=\"d-ink\" d=\"M20 120 L320 120\" stroke-width=\"3\" fill=\"none\"/><circle class=\"d-sage\" cx=\"50\" cy=\"120\" r=\"9\" stroke-width=\"2\"/><circle class=\"d-rose\" cx=\"170\" cy=\"120\" r=\"9\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"290\" cy=\"120\" r=\"9\" stroke-width=\"2\"/><text x=\"50\" y=\"148\" text-anchor=\"middle\">1:00 a.m.</text><text class=\"s\" x=\"50\" y=\"165\" text-anchor=\"middle\">last backup</text><text x=\"170\" y=\"148\" text-anchor=\"middle\">3:00 p.m.</text><text class=\"s\" x=\"170\" y=\"165\" text-anchor=\"middle\">disk fails</text><text x=\"288\" y=\"148\" text-anchor=\"middle\">9:00 p.m.</text><text class=\"s\" x=\"284\" y=\"165\" text-anchor=\"middle\">working again</text><rect class=\"d-gold\" x=\"50\" y=\"44\" width=\"116\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"108\" y=\"65\" text-anchor=\"middle\">14 hours</text><text class=\"s\" x=\"108\" y=\"83\" text-anchor=\"middle\">of work lost</text><rect class=\"d-lup\" x=\"174\" y=\"44\" width=\"116\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"232\" y=\"65\" text-anchor=\"middle\">6 hours</text><text class=\"s\" x=\"232\" y=\"83\" text-anchor=\"middle\">of waiting</text><text x=\"108\" y=\"28\" text-anchor=\"middle\">Recovery point</text><text x=\"236\" y=\"28\" text-anchor=\"middle\">Recovery time</text><text class=\"s\" x=\"170\" y=\"206\" text-anchor=\"middle\">To lose less: copy more often.</text><text class=\"s\" x=\"170\" y=\"226\" text-anchor=\"middle\">To wait less: practice, and keep a copy</text><text class=\"s\" x=\"170\" y=\"243\" text-anchor=\"middle\">close by that is quick to put back.</text><text x=\"170\" y=\"272\" text-anchor=\"middle\">These are two different problems.</text></svg>",
              alt:"A timeline. At 1 a.m. is the last backup. At 3 p.m. the disk fails. At 9 p.m. the system works again. The 14 hours from the backup to the failure are the work lost, called the recovery point. The 6 hours from the failure to working again are the waiting, called the recovery time.",
              cap:"An example: one bad day on a file server."
            },
            "Professionals write these as RPO and RTO, for *recovery point objective* and *recovery time objective*. The objective is what you promise. The bad day shows what you can really do.",
            {
              ex:"Director: “I don’t want to lose anything, and it should be back at once.”\nIT manager: “I can get close to that. It costs about as much as a second IT person. What can the café lose?”\nDirector: “The café? A day would be fine.”\nIT manager: “And the class registrations, in September?”\nDirector: “…An hour. No more.”",
              label:"Example: a useful conversation at a community center"
            },
            "“Nothing, ever” isn’t an answer that anyone can build. “An hour in September, a day for the café” is."
          ]
        },
        {
          h:"Your turn 1: lost and waiting",
          body:[
            {h:"Your turn 1"},
            "Imagine a dental office that copies its files every night at 11 p.m. On Wednesday at 4 p.m., the disk fails. The repair person comes at 5. The files are back at 8 p.m. the same day.",
            {
              ol:[
                "How many hours of changes are lost? How many hours did the office wait?",
                "The dentist says, “We must never lose more than two hours of work.” What has to change?",
                "Would a faster repair person help with that wish?"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ol:[
                "The last copy was on Tuesday at 11 p.m. From then until Wednesday at 4 p.m. is **17 hours** of changes. The office waited from 4 to 8 p.m.: **4 hours**.",
                "Copies at least every two hours during the working day.",
                "No. A fast repair makes the waiting shorter. It can’t bring back work that was never copied."
              ]
            }
          ]
        },
        {
          h:"A live copy is not a backup",
          body:[
            "GitLab’s second database followed the first one all the time. This is replication, or a **live copy**. It is excellent when a machine breaks, because the copy can take over. (That is the failover from Lesson 4.) It is useless when a person makes a mistake, because the mistake is copied too.",
            {
              table:[
                ["What goes wrong", "Live copy", "Older backup"],
                ["A disk breaks", "Helps, almost at once", "Helps, after some time"],
                ["Someone deletes a folder", "Deleted there too", "Helps"],
                ["Ransomware locks the files", "Locked there too", "Helps, if attackers can’t reach it"],
                ["The building burns", "Helps, if it is far away", "Helps, if it is far away"]
              ]
            },
            "Look at the third row. People who attack an organization know about backups, and they try to delete them first. So security agencies advise keeping at least one copy that is disconnected, or stored in a way that nobody can change or delete for a set time.",
            "The fourth row has cost people a lot. In September 2025, a fire in a government data center in Daejeon, South Korea, destroyed the online drive where civil servants kept their work files. About 191,000 people lost files. Officials said that this type of storage didn’t allow an outside backup. Most other systems had a daily copy in another place, but it still took about three months to bring every service back. For the drive, the problem was lost work. For the other systems, it was waiting.",
            "After the Strasbourg fire of 2021, a company called Bati Courtage went to court. Its contract with OVHcloud said that the backup was “physically isolated,” but the backup was in the building that burned. In 2023, a court ordered OVHcloud to pay 100,000 euros. In 2025, an appeal court cut this to about 1,800. It said that “isolated” means separate, and that nothing in this contract promised a different site. So don’t guess what a contract means. Ask in which place the copy is."
          ]
        },
        {
          h:"Example: a Friday test",
          body:[
            "**Practice case:** a community center copies its file server every night at 1 a.m. to a second machine. The report says “0 errors” every morning. On a slow Friday in February, the IT manager asks a coworker for a test: “Pretend that the file server is gone. Get me five files.” The manager chooses the files. The coworker uses only the backup and a separate laptop.",
            {
              table:[
                ["File", "Result"],
                ["A photo from the 2019 summer party", "Opened in 6 minutes"],
                ["The budget for last year", "Opened"],
                ["A poster that someone saved yesterday", "Opened, yesterday’s version"],
                ["The room plan of the second building", "Opened"],
                ["A scanned parents’ form from January", "**Not found**"]
              ]
            },
            "A second try gives the same result: the whole folder “Scanned forms” is missing. Anyone would worry at this moment that they had broken something. The tester hasn’t. The backup job has a list of folders. Somebody wrote the list, and later somebody else made a new folder. The report said “0 errors” because the job copied everything **on its list**.",
            "This is excellent news, although it doesn’t feel like it. The hole was found on a quiet Friday, with the original still there. The IT team can change the job to copy everything except a short list, so that a new folder is included from its first day. The test also shows that both machines are in the same basement cabinet. The fix is one more copy, sent to another region every night, that nobody can change or delete for 30 days."
          ]
        },
        {
          h:"Your turn 2: read the plan",
          body:[
            {h:"Your turn 2"},
            "**Practice case:** this is the backup plan of a music school. Find four problems, and write one question or fix for each.",
            {
              ex:"1. The school’s shared drive is copied every night to a disk in the office.\n2. A live copy in the cloud updates every minute.\n3. If the backup fails, an email goes to the former office manager, who left in June.\n4. The backup has never been needed, so it has never been tried.\n5. The student list is copied weekly, on Sunday. New students sign up every day.",
              label:"Backup plan"
            }
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              table:[
                ["Problem", "Question or fix"],
                [
                  "The only older copy is in the office (1). The cloud copy is live, so it repeats mistakes (2)",
                  "Send the nightly copy to another place too, and keep the versions of several weeks"
                ],
                ["The warning goes to someone who has left (3)", "Send it to a shared address, and send good news as well as bad"],
                ["Nobody has tried a restore (4)", "Choose five files and a Friday"],
                ["Up to a week of new students can be lost (5)", "Ask the office what it can lose. Copy the list daily, or more often"]
              ]
            },
            "Did you start with number 4? That is a good instinct. A test finds the problems that nobody wrote in the plan.",
            {
              key:"Ask how much you can lose and how long you can wait. Keep one copy that mistakes, attackers and fires can’t reach. Then prove it with a restore."
            }
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**“Your last backup was 94 days ago”** on your own phone or computer. That is your recovery point today.",
                "**The recycle bin and version history** in shared documents. They help with small mistakes, for a limited time.",
                "**A supplier’s offer that says “daily backups included.”** Ask three things: where, for how many days, and when did you last restore one?"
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
                ["“The report says 0 errors”", "It copied what was on its list. Is the list right?"],
                ["“We have a second server that updates at once”", "Good for broken machines. Add older copies for mistakes"],
                ["“We can restore everything, probably in an hour”", "Time it once. The number is usually larger"],
                ["Blaming the person who pressed the key", "Ask why one key could do that, and fix the system"]
              ]
            },
            {h:"Key terms"},
            {terms:["backup", "it-recovery-point", "it-recovery-time", "it-live-copy", "it-restore-drill", "rule-321"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u3-l5-x1",
          after:0,
          type:"mcq",
          q:"In 2017, the company GitLab lost data and found that its daily database backup had been failing. Why had nobody known?",
          options:[
            {t:"The engineers had decided to switch it off to save money", why:"The engineers hadn’t switched it off. They believed that the backup was running."},
            {
              t:"The warning emails were rejected",
              ok:true,
              why:"The backup did send warnings, but nobody received them, so everyone thought it was working. A daily “it worked” message would have shown the problem."
            },
            {
              t:"The backup program was new, and nobody had tried to install it",
              why:"The backup program was installed, and it ran. It was the wrong version for the database."
            },
            {t:"The storage was full, so the newest files replaced the old ones", why:"The backup storage was empty, because no backup had ever arrived."}
          ]
        },
        {
          id:"t6u3-l5-x2",
          after:2,
          type:"number",
          q:"A travel agency copies its bookings every day at 6 a.m. and 2 p.m. On Monday at 1 p.m., the database is damaged. How many hours of bookings are lost?",
          answer:7,
          tol:0,
          unit:"hours",
          why:"The last copy before the damage was at 6 a.m. From 6 a.m. to 1 p.m. is **7 hours**.",
          wrongs:[
            {v:1, tol:0, why:"You counted to the 2 p.m. copy, but it hadn’t happened yet. Count back to the last copy."},
            {v:23, tol:0, why:"You counted from Sunday’s 2 p.m. copy. There’s a newer one from 6 a.m. today."},
            {v:8, tol:0, why:"You found the time between the two copies. The damage happened at 1 p.m., before the second one."}
          ],
          hint2:"Find the last copy before the damage."
        },
        {
          id:"t6u3-l5-x3",
          after:5,
          type:"sort",
          q:"Which copy would save them?",
          buckets:["A live copy is enough", "They need an older backup"],
          items:[
            {t:"The main server’s power supply burns out", b:0, why:"The data is fine, so the other machine can take over."},
            {t:"A new employee deletes last year’s contracts", b:1, why:"The live copy repeats every change, so the contracts are gone there too."},
            {t:"Ransomware locked every file last night", b:1, why:"The live copy repeats every change, so it now has the locked files too."},
            {t:"A disk in the main server stops", b:0, why:"The live copy has the same data, up to the last moment."},
            {
              t:"An update has put wrong prices in 4,000 records since Tuesday",
              b:1,
              why:"The live copy has the wrong prices too, so they need Monday’s version."
            }
          ]
        },
        {
          id:"t6u3-l5-x4",
          after:6,
          type:"order",
          q:"Put the steps of a restore drill in a sensible order.",
          items:[
            {t:"Decide what counts as success, and in how much time", why:"If you don’t decide this first, any result will look fine afterward."},
            {t:"Let someone choose files that the tester doesn’t know in advance", why:"On a real bad day, nobody knows in advance which files will be needed. A surprise makes the test more realistic."},
            {t:"Restore them to a separate computer", why:"If you write over the real files in a test, you could damage them. Use a separate computer."},
            {t:"Open the files and check that the content is right", why:"A file can be there and still be empty or old, so you have to open it."},
            {t:"Write down the time, the problems and who will fix them", why:"The list of problems is the most useful result, because it tells you what to fix."}
          ]
        },
        {
          id:"t6u3-l5-x5",
          after:6,
          type:"mcq",
          q:"A restore test finds that one whole folder is missing from the backup. Yet the nightly report always says “0 errors”. What is the most likely explanation?",
          options:[
            {t:"The backup program was broken and hid its errors", why:"The program wasn’t broken. It did what its settings told it to do."},
            {t:"The tester restored the files in the wrong way", why:"Other files came back, so the method worked. A folder that was never in the backup can’t come back."},
            {t:"Someone deleted the folder from the backup by hand", why:"If the folder had been on the job’s list, the next night’s backup would have copied it again."},
            {
              t:"The folder wasn’t on the job’s list",
              ok:true,
              why:"“0 errors” means that the job copied everything on its list. It doesn’t tell you that something is missing from the list."
            }
          ]
        },
        {
          id:"t6u3-l5-x6",
          after:2,
          type:"match",
          q:"Match each wish to the change that helps.",
          pairs:[
            ["“We can’t lose more than one hour of work.”", "Copy every hour", "If you copy more often, you lose less work when something goes wrong."],
            ["“We must work again within two hours.”", "Practice the restore, and keep a quick copy close by", "People can only restore quickly if they’ve practiced and the copy is easy to reach."],
            [
              "“An attacker must not be able to delete it.”",
              "Keep one copy disconnected or locked for 30 days",
              "If an attacker steals an admin password, there must be at least one copy that it can’t delete."
            ],
            ["“A fire must not take everything.”", "Keep one copy in another region", "A fire can destroy everything in the building, so one copy needs to be far away."]
          ]
        },
        {
          id:"t6u3-l5-x7",
          after:1,
          type:"explain",
          q:"Your manager asks, “Why do you want to spend half a day testing the backup? The report is green every morning.” Answer in a friendly way, with one real example.",
          size:"3–5 sentences",
          model:"The green report tells us that the program did its job. It doesn’t tell us that we can get our files back. In 2017, GitLab found out during an emergency that its daily backup had been failing, and the warnings had never arrived. It lost six hours of data. I’d like to restore five files to a spare laptop, on a quiet day, and see how long it takes. If everything works, we can sleep well. If something is missing, we can still fix it.",
          points:[
            "Explains what the green report does and doesn’t say",
            "Uses a real example correctly",
            "Describes a small test",
            "Says why a quiet day is the right time"
          ]
        }
      ],
      apply:{
        intro:"Test one restore. A single file is enough. {{restore-test}} explains the steps for a personal computer or phone.",
        tasks:[
          {
            t:"Get one file back",
            how:[
              "Choose a file or photo that you think is backed up. Don’t delete the original.",
              "Get a copy of it from the backup, or from the version history of a shared document. Save it under a new name, such as “test copy.”",
              "Open it, and check that it is the right version. Note how long it took.",
              "Write your own two numbers: how much could you lose today, and how long would it take?",
              "No backup? Write which file you would miss most, and where a second copy could be from tomorrow."
            ],
            write:"The file… Where the backup is… Did it open?… Time… I could lose… I could wait… Next step…"
          }
        ],
        proof:"One restored file, or a written plan for the file you would miss most."
      },
      read:[
        {book:"ofis", where:"Section 5.3 “Information Security and Risk Management Strategies”"},
        {book:"ofis", where:"Section 6.4 “Managing Enterprise Risk and Compliance”"}
      ],
      sources:[
        {
          t:"GitLab (February 10, 2017), Postmortem of database outage of January 31",
          url:"https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/"
        },
        {t:"US Cybersecurity and Infrastructure Security Agency (CISA), Back Up Business Data", url:"https://www.cisa.gov/back-business-data"},
        {
          t:"UK National Cyber Security Centre, Offline backups in an online world",
          url:"https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world"
        },
        {
          t:"Korea JoongAng Daily (October 2025), on the fire at the National Information Resources Service",
          url:"https://www.koreajoongangdaily.com/korea/nirs-fire-destroys-governments-cloud-storage-system-no-backups-available/12294122"
        },
        {
          t:"The Korea Herald (October 2025), Up in smoke: Work documents of 191,000 civil servants lost in fire",
          url:"https://www.koreaherald.com/article/10588068"
        },
        {
          t:"Asia Business Daily (December 30, 2025), “NIRS Fire” Fully Restored After 95 Days",
          url:"https://www.asiae.co.kr/en/article/2025123009123636549"
        },
        {
          t:"Le Monde Informatique (April 30, 2025), on the Douai appeal court’s decision, no. 23/00858 (in French)",
          url:"https://www.lemondeinformatique.fr/actualites/lire-incendie-ovh-la-sauvegarde-physiquement-isolee-en-question-96748.html"
        }
      ]
    },
    {
      id:"t6u3-l6",
      title:"Containers, serverless and other confusing words",
      minutes:55,
      hook:{
        q:"A company says that its photo app is “serverless.” What does that mean?",
        options:[
          "The app runs only on people’s phones",
          "There are no servers, so it can’t go down",
          "There are servers, but the provider runs them, and the company pays only when its code runs",
          "The company has one server fewer than before"
        ],
        answer:2,
        reveal:"**There are servers.** The name describes what the *customer* sees: no server to choose, update or pay for while nothing happens. Many words in this field come from sales teams. This lesson gives you three questions that work on all of them."
      },
      goals:[
        "Explain what a container is, why teams use them and who moves them around",
        "Explain what “serverless” means, and when it is cheap or expensive",
        "Use three questions to understand any new cloud word",
        "Translate a technical message into plain words"
      ],
      learn:[
        {
          h:"Fifty-eight boxes",
          body:[
            {
              lead:"On April 26, 1956, a crane in Newark, New Jersey, lifted 58 metal boxes onto an old tanker called the *Ideal X*. Five days later, the ship arrived in Houston, Texas."
            },
            "Until then, a typical cargo ship carried about 200,000 separate things: bags, barrels, crates. People lifted each one off a truck, onto the dock, into the ship, and all of it again at the other end. Malcom McLean, who had owned a trucking company, didn’t improve the lifting. He put the goods in a box, and moved the box. Later the industry agreed on standard sizes, and a crane in any port could lift a box without knowing what was in it.",
            "Software had the same problem. An app works on the developer’s laptop and fails on the server, because some small part there is missing or has another version. The answer took its name from the ships."
          ]
        },
        {
          h:"Containers: pack once, run anywhere",
          body:[
            "A [[software-container|container]] is an app packed together with the parts it needs: its libraries and its settings. {{virtual-machines}} explains how it differs from a virtual machine: a container doesn’t carry a whole operating system, so it is small and starts within seconds. “Anywhere” has a limit: the machine needs a suitable operating system and processor.",
            "Three words belong together here.",
            {
              table:[
                ["Word", "On the ship", "In software"],
                ["[[it-container-image|Image]]", "The packing plan", "A finished package that never changes. You can start it as often as you like"],
                ["Container", "One packed box", "One running copy of the image"],
                [
                  "[[it-orchestration|Orchestration]]",
                  "The port’s control office",
                  "A program that starts, stops and replaces containers on many machines"
                ]
              ]
            },
            "Kubernetes is a well-known orchestration program. You don’t give it orders like “start this on machine 7.” You describe what you want: “always four copies.” If one stops, it starts another. If a whole machine fails, it moves the copies to the others.",
            "This helps with Lesson 1. When registration opens at 9 a.m., the team can run twelve copies, and at noon it can go back to four. It also helps with repairs. Nobody fixes a broken container. You throw it away and start a new one from the same image. That is why nothing important should be saved **inside** a container: it disappears with it. The data belongs in a database or in storage outside."
          ]
        },
        {
          h:"Serverless: pay only when it runs",
          body:[
            "Some jobs are tiny and rare. Think of a booking system that sends a reminder the day before each class. That takes a few seconds of work. A server that waits all day for those seconds is like a taxi that you pay to stand in front of your house.",
            "**[[it-serverless|Serverless]]** is like calling a taxi when you need one. The developers give the provider a small piece of code and a rule, for example “run this every evening at six.” The provider finds a server, runs the code and frees the server again. You pay for each run.",
            {
              fig:"<svg viewBox=\"0 0 340 322\"><defs><marker id=\"t6u3f\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"20\" y=\"20\" text-anchor=\"start\">Your own rented server</text><rect class=\"d-rose\" x=\"20\" y=\"34\" width=\"300\" height=\"52\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"80\" y=\"34\" width=\"10\" height=\"52\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"170\" y=\"34\" width=\"10\" height=\"52\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"236\" y=\"34\" width=\"10\" height=\"52\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M20 90 L320 90\" stroke-width=\"1.5\" fill=\"none\"/><text class=\"s\" x=\"20\" y=\"108\" text-anchor=\"start\">midnight</text><text class=\"s\" x=\"320\" y=\"108\" text-anchor=\"end\">midnight</text><text x=\"170\" y=\"126\" text-anchor=\"middle\">You pay for all 24 hours.</text><text x=\"20\" y=\"164\" text-anchor=\"start\">Serverless</text><rect class=\"d-sage\" x=\"80\" y=\"178\" width=\"10\" height=\"52\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"170\" y=\"178\" width=\"10\" height=\"52\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"236\" y=\"178\" width=\"10\" height=\"52\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M20 234 L320 234\" stroke-width=\"1.5\" fill=\"none\"/><text class=\"s\" x=\"20\" y=\"252\" text-anchor=\"start\">midnight</text><text class=\"s\" x=\"320\" y=\"252\" text-anchor=\"end\">midnight</text><text x=\"170\" y=\"270\" text-anchor=\"middle\">You pay for the three short runs.</text><rect class=\"d-sage\" x=\"50\" y=\"296\" width=\"14\" height=\"14\" stroke-width=\"1.5\"/><text class=\"s\" x=\"70\" y=\"308\" text-anchor=\"start\">working</text><rect class=\"d-rose\" x=\"170\" y=\"296\" width=\"14\" height=\"14\" stroke-width=\"1.5\"/><text class=\"s\" x=\"190\" y=\"308\" text-anchor=\"start\">paid, but waiting</text></svg>",
              alt:"Two timelines from midnight to midnight. In the first, a rented server is paid for all 24 hours and works during three short moments. In the second, serverless, only the three short moments exist and only they are paid for.",
              cap:"The same three jobs, paid for in two ways."
            },
            {
              ex:"A rented server: $30 a month, busy or not.\nA serverless function: $0.0004 for each run.\n\n2,000 runs a month: 2,000 × 0.0004 = $0.80\n200,000 runs a month: 200,000 × 0.0004 = $80\nSame price as the server at 30 ÷ 0.0004 = 75,000 runs",
              label:"Example: when is it cheaper?",
              mono:true
            },
            "So “serverless is cheaper” is true for rare jobs and false for busy ones. There are two more costs. The first run after a quiet time may be slow, because the provider has to get everything ready. And the code is often written for one provider, so moving away takes work."
          ]
        },
        {
          h:"Three questions for any new word",
          body:[
            "You will meet more words than any lesson can list. Most of them are answers to the same three questions.",
            {ol:["**Whose machine is it?**", "**Who updates and repairs it?**", "**What do we pay when nobody is using it?**"]},
            {
              table:[
                ["The word", "Whose machine, whose repairs?", "Paid while idle?"],
                ["On-premises, or “on-prem”", "Yours, in your building. You do the repairs", "Yes. You have already bought it"],
                ["Hosted server, virtual machine", "The provider’s machine. You update what runs on it", "Yes"],
                ["Managed (“managed database”)", "The provider’s, and it does the updates too", "Usually"],
                ["Serverless", "The provider’s. You see only your code", "Little or nothing"],
                ["Software as a service", "The provider’s. You see only the finished app", "Yes, a fee each month"]
              ]
            },
            "Three words describe a **mix** of places. *Hybrid* means that some of it is in your own building and some is in the cloud. *Multi-cloud* means that you use more than one cloud provider. *Edge* means that some of the work is done close to the user, such as in a shop’s own camera or in a data center nearby, so that the answer comes faster.",
            "And one word often means nothing at all: “cloud-based.” Ask the three questions."
          ]
        },
        {
          h:"Your turn 1: what does this message mean?",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** a community center uses an online booking system. Its director asks the company behind the system about the rush of registrations in September. A developer answers in a hurry, and forgets that the director isn’t technical:",
            {
              ex:"“Hi! No worries about September. We’re on containers in two zones, orchestrated, so we just scale out for the rush. The DB is managed, with replicas. Reminders are serverless, so they won’t slow anything down. Cheers, [name]”",
              label:"The developer’s message"
            },
            "Rewrite it for the director in three to five sentences. Then write one question that the director should still ask."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ex:"Hi [name],\n\nYou don’t need to worry about the rush in September. We run many copies of the booking system in two separate places, and we can add more copies within minutes when many people register. If a copy or a whole place stops, the others carry on. Your bookings are stored in a database that our cloud provider looks after, with a second live copy. The reminder emails are sent by a separate small program, so they don’t slow down the bookings.\n\nBest wishes,\n[name]",
              label:"A model for the director"
            },
            "A good question is: “And if someone deletes our bookings by mistake?” Replicas are live copies, so they would lose the bookings too. After Lesson 5, you would ask about older backups."
          ]
        },
        {
          h:"Your turn 2: choose a style",
          body:[
            {h:"Your turn 2"},
            "For each job, choose: a rented server, containers with orchestration, a serverless function, or a finished service. Give one reason.",
            {
              ol:[
                "A zoo gets one email a week from its bird sensor. Each email must be turned into a line in a table.",
                "A streaming service for documentaries has 40 developers and millions of visitors, with a peak every evening.",
                "A choir with 30 members wants a shared calendar.",
                "An accountant has one old program that needs its own Windows computer all day."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              table:[
                ["Job", "Good fit", "Reason"],
                ["1 Zoo", "Serverless function", "One short job a week. Anything else would wait and cost money"],
                ["2 Streaming", "Containers with orchestration", "Many copies, a daily peak, and people who can run it"],
                ["3 Choir", "A finished service", "It exists already. Nobody should build a calendar"],
                ["4 Accountant", "A rented server", "The program expects a whole computer"]
              ]
            },
            "Number 2 needs a warning. Orchestration is powerful, and it needs a skilled team. A small organization that copies a famous company’s setup often gets the problems of a large one.",
            {key:"Whose machine, who repairs it, and what does it cost when idle? Three answers are worth more than ten fashionable words."}
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**Job ads** that ask for “Docker” or “Kubernetes.” Docker is a common tool for making and running containers. Now you know what the job is about.",
                "**Sales pages** with “serverless,” “edge” and “cloud-native.” The last one means “made for the cloud from the start.”",
                "**A doorbell camera** that recognizes a person even without internet. The work is done in the camera: edge computing."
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
                ["“Serverless means no servers”", "Someone else runs them"],
                ["“A container is safe to store files in”", "It is made to be thrown away. Keep the data outside"],
                ["“Serverless is always cheaper”", "For rare jobs, yes. For constant work, calculate"],
                ["Nodding in a meeting", "“Whose machine is that, and who updates it?” is a good question in any meeting"]
              ]
            },
            {h:"Key terms"},
            {terms:["software-container", "it-container-image", "it-orchestration", "it-serverless", "on-premises", "hybrid-cloud"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u3-l6-x1",
          after:1,
          type:"match",
          q:"Think of software as a busy port with shipping containers. Match each software word to its picture.",
          pairs:[
            ["Image", "The plan that every identical box is packed from", "You can make many running copies from one image."],
            ["Container", "One closed box with everything inside", "A container holds the app and the parts that the app needs."],
            ["Orchestration", "The office that decides which box goes where", "Orchestration software starts, stops and moves containers."],
            ["Database outside the container", "The warehouse where the goods are kept for years", "Containers are replaced all the time, but the data has to stay. Keep it outside them."]
          ]
        },
        {
          id:"t6u3-l6-x2",
          after:2,
          type:"number",
          q:"Suppose that a serverless function costs $0.0005 for each run. A shop runs it 12,000 times a month. A small server that could do the same work costs $25 a month. How much does the shop save with the function?",
          answer:19,
          tol:0.01,
          unit:"dollars",
          why:"The function costs 12,000 × 0.0005 = $6 a month. The server costs $25, so the shop saves 25 − 6 = **$19** a month.",
          wrongs:[
            {v:6, tol:0.01, why:"You found the cost of the function. The question asks how much the shop saves."},
            {v:-35, tol:0.01, why:"Check the decimal point: 12,000 × 0.0005 is 6, not 60."},
            {v:24.4, tol:0.01, why:"You calculated with 1,200 runs, but the shop has 12,000."}
          ],
          hint2:"First work out the cost of 12,000 runs."
        },
        {
          id:"t6u3-l6-x3",
          after:3,
          type:"sort",
          q:"What do you pay when nobody uses it for a month?",
          buckets:["Little or nothing", "The normal price"],
          items:[
            {t:"A serverless function that resizes photos", b:0, why:"The function only runs when there’s a new photo. You may still pay a little to store the old photos."},
            {t:"A rented virtual machine that is switched on", b:1, why:"The machine is on and waiting, and you pay for that time too."},
            {t:"A subscription to an online calendar", b:1, why:"You pay the monthly fee whether you open the calendar or not."},
            {t:"A server that you bought and keep in the office", b:1, why:"You’ve already paid for the server, and it still uses electricity."},
            {t:"A “run this when a form arrives” function", b:0, why:"No form arrived, so the function never ran."}
          ]
        },
        {
          id:"t6u3-l6-x4",
          after:1,
          type:"mcq",
          q:"A team stored customers’ uploaded photos inside a container. One night, the container was replaced after a crash. In the morning, the photos were gone. What went wrong?",
          options:[
            {t:"Containers are less reliable than normal servers", why:"The container was replaced as planned. The team’s mistake was where they stored the photos."},
            {
              t:"The orchestration program should have repaired the old container",
              why:"Orchestration programs replace containers on purpose. It’s quicker and safer than a repair."
            },
            {
              t:"Containers are made to be thrown away",
              ok:true,
              why:"A new container starts from the image, and the photos were never part of it. The team should have stored them outside the container."
            },
            {t:"The image was too small to hold all the photos", why:"The size of the image isn’t the reason. Uploaded files don’t belong in an image."}
          ]
        },
        {
          id:"t6u3-l6-x5",
          after:3,
          type:"mcq",
          q:"A salesperson says, “Our solution is fully cloud-based.” Which question helps you the most?",
          options:[
            {t:"“Is it a public cloud, and how many countries is it in?”", why:"The answer may be interesting, but it doesn’t tell you what stays your job."},
            {
              t:"“Who updates it, and what does it cost when idle?”",
              ok:true,
              why:"The answers show you what kind of service it is and what work is left for you."
            },
            {t:"“Do other companies in our city use the cloud too?”", why:"Most companies use the cloud, so the answer tells you nothing about this product."},
            {t:"“Can you explain the cloud from the beginning?”", why:"You’d get a general speech about the cloud. Ask about this product."}
          ]
        },
        {
          id:"t6u3-l6-x6",
          after:3,
          type:"spot",
          q:"A coworker explains a new system to the team. Tap the parts that are **wrong**.",
          ask:"is wrong",
          parts:[
            {t:"Our new form is serverless,", flag:false, why:"Your coworker may well be right. “Serverless” is a name for a way of running code and paying for it."},
            " ",
            {t:"so there are no servers that could fail.", flag:true, why:"A serverless form still runs on servers, and they can fail. The provider looks after them."},
            " ",
            {t:"We pay for each run,", flag:false, why:"Providers usually charge for serverless code by the run."},
            " ",
            {
              t:"so it will always cost less than a rented server.",
              flag:true,
              why:"A function costs less only up to a certain number of runs. If it’s used all the time, a server can be cheaper."
            },
            " ",
            {
              t:"The first run in the morning may be a little slow.",
              flag:false,
              why:"Your coworker is right. After a quiet time, the provider has to get the code ready again."
            },
            " ",
            {
              t:"And because the provider runs it, nobody here has to check who can read the answers.",
              flag:true,
              why:"In every kind of cloud service, you still have to check who can see your data."
            }
          ]
        },
        {
          id:"t6u3-l6-x7",
          after:1,
          type:"explain",
          q:"Explain to a friend who doesn’t work with computers what a software container is. Use the ship, or your own picture.",
          size:"3–5 sentences",
          model:"Think of a ship before 1956. People had to load every bag and barrel by hand, and it was slow. Then someone put everything into metal boxes of a standard size, and any crane could move them. A software container is a box like that for an app. The app is packed together with all the small parts it needs, so it works the same way on many different computers. If one box breaks, you start another copy. The picture has a limit: you wouldn’t throw away a box of goods, but a software container is made to be replaced.",
          points:[
            "Says that the app is packed with what it needs",
            "Explains why that helps: it runs the same way in different places",
            "Uses a clear picture",
            "Says where the picture stops working, or that containers are replaced"
          ]
        }
      ],
      apply:{
        intro:"Translate one confusing word for someone who needs it.",
        tasks:[
          {
            t:"A three-question card",
            how:[
              "Find a page or an ad for any online service. Copy one sentence with a word that you wouldn’t use at home.",
              "Answer the three questions: whose machine, who repairs it, what do you pay when it is idle? If the page doesn’t say, write “the page doesn’t say.”",
              "Rewrite the sentence in plain words for a relative."
            ],
            write:"The sentence… Whose machine… Who repairs it… Cost when idle… In plain words…"
          }
        ],
        proof:"One sentence translated, with three answers or honest gaps."
      },
      read:[
        {
          book:"ics",
          where:"Section 12.2 “Cloud-Based and Cloud-Native Applications Deployment Technologies”: “Containers”",
          note:"University level. Read the opening parts for the idea."
        },
        {book:"ofis", where:"Section 7.2 “Cloud Computing Services, Pricing, and Deployment Models”"}
      ],
      sources:[
        {
          t:"Smithsonian Magazine (2017), on Malcom McLean and the shipping container",
          url:"https://www.smithsonianmag.com/innovation/shipping-container-idea-before-time-180963730/"
        },
        {
          t:"US National Institute of Standards and Technology (2017), Application Container Security Guide, SP 800-190",
          url:"https://csrc.nist.gov/pubs/sp/800/190/final"
        },
        {t:"OpenStax (2024), Introduction to Computer Science, Section 12.2", url:"https://openstax.org/details/books/introduction-computer-science"}
      ]
    },
    {
      id:"t6u3-l7",
      title:"Reading a cloud bill",
      minutes:60,
      hook:{
        q:"Imagine a community center. Its cloud bill went from $91.96 in April to $386.10 in June. The website looked the same, and nobody had bought anything. Where did most of the extra money go?",
        options:[
          "The provider raised its prices",
          "More visitors came to the site",
          "Things that someone had started and nobody had stopped",
          "The tax went up"
        ],
        answer:2,
        reveal:"**Things that nobody had stopped.** A test server, old copies and one large video made up most of the bill. Every line was correct, and nobody was careless in an unusual way. A cloud bill counts what is switched on. This lesson shows how to read one, line by line, with no technical background."
      },
      goals:[
        "Read a cloud bill as quantity × price, and check a line yourself",
        "Find the few lines that make most of the cost",
        "Recognize the three usual surprises: idle machines, old copies and data that goes out",
        "Tell a non-technical person what happened and what to do"
      ],
      learn:[
        {
          h:"“Did we buy something?”",
          body:[
            {
              lead:"Imagine that you look after the money in a small organization. The cloud bill is usually about ninety dollars. This month, it is three hundred and eighty-six."
            },
            "You go to the IT manager and ask, “Did we buy something?” Often, the honest answer is, “No. I think I forgot something.”",
            "Perhaps every payment above $500 needs the director’s approval. This one is below the limit, so the card pays it, and no one is asked. That is how most cloud surprises work. Nobody decides to spend the money. The system simply doesn’t ask.",
            "**Practice case:** the bill in this lesson belongs to a community center, and it has round prices. Real bills have more lines and stranger names, but they are built in the same way. This one is for the website only. The center’s backups are with another provider and have their own bill."
          ]
        },
        {
          h:"The bill",
          body:[
            {
              table:[
                ["June (30 days)", "Quantity", "Price", "Cost"],
                ["Website server, small", "720 hours", "$0.05 an hour", "$36.00"],
                ["Server “test-photos,” large", "720 hours", "$0.20 an hour", "$144.00"],
                ["Storage: website and photos", "400 GB", "$0.025 per GB", "$10.00"],
                ["Storage: server snapshots", "1,200 GB", "$0.05 per GB", "$60.00"],
                ["Data out to the internet", "900 GB, first 100 free", "$0.09 per GB", "$72.00"],
                ["Support plan", "1 month", "$29.00", "$29.00"],
                ["Subtotal", "", "", "$351.00"],
                ["Tax, 10%", "", "", "$35.10"],
                ["**Total**", "", "", "**$386.10**"]
              ]
            },
            "Read one line slowly, and the rest become easy. Every line is **how much × what price**.",
            {ex:"Website server: 24 hours × 30 days = 720 hours.\n720 × $0.05 = $36.00", label:"Example: one line", mono:true},
            "720 hours means that the server was switched on all month. The bill doesn’t say that anyone **used** it. That is the most important idea in this lesson: with a rented server, you pay for *on*. An empty room with the lights on costs the same as a full one."
          ]
        },
        {
          h:"Compare it with a normal month",
          body:[
            "Now take the April bill, too. April also has 30 days, so the comparison is fair. Put the two side by side, and you can forget the lines that didn’t change.",
            {
              fig:"<svg viewBox=\"0 0 340 346\"><defs><marker id=\"t6u3g\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"120\" y=\"12\" width=\"14\" height=\"13\" stroke-width=\"1.5\"/><text class=\"s\" x=\"140\" y=\"23\" text-anchor=\"start\">April</text><rect class=\"d-gold\" x=\"200\" y=\"12\" width=\"14\" height=\"13\" stroke-width=\"1.5\"/><text class=\"s\" x=\"220\" y=\"23\" text-anchor=\"start\">June</text><text class=\"s\" x=\"112\" y=\"64\" text-anchor=\"end\">Website server</text><rect class=\"d-lup\" x=\"120\" y=\"44\" width=\"43.2\" height=\"13\" stroke-width=\"1.5\"/><text class=\"s\" x=\"169.2\" y=\"55\" text-anchor=\"start\">$36</text><rect class=\"d-gold\" x=\"120\" y=\"61\" width=\"43.2\" height=\"13\" stroke-width=\"1.5\"/><text class=\"s\" x=\"169.2\" y=\"72\" text-anchor=\"start\">$36</text><text class=\"s\" x=\"112\" y=\"110\" text-anchor=\"end\">Test server</text><text class=\"s\" x=\"126\" y=\"101\" text-anchor=\"start\">$0</text><rect class=\"d-gold\" x=\"120\" y=\"107\" width=\"172.8\" height=\"13\" stroke-width=\"1.5\"/><text class=\"s\" x=\"298.79999999999995\" y=\"118\" text-anchor=\"start\">$144</text><text class=\"s\" x=\"112\" y=\"156\" text-anchor=\"end\">Storage</text><rect class=\"d-lup\" x=\"120\" y=\"136\" width=\"12.0\" height=\"13\" stroke-width=\"1.5\"/><text class=\"s\" x=\"138\" y=\"147\" text-anchor=\"start\">$10</text><rect class=\"d-gold\" x=\"120\" y=\"153\" width=\"12.0\" height=\"13\" stroke-width=\"1.5\"/><text class=\"s\" x=\"138\" y=\"164\" text-anchor=\"start\">$10</text><text class=\"s\" x=\"112\" y=\"202\" text-anchor=\"end\">Old snapshots</text><rect class=\"d-lup\" x=\"120\" y=\"182\" width=\"6.0\" height=\"13\" stroke-width=\"1.5\"/><text class=\"s\" x=\"132\" y=\"193\" text-anchor=\"start\">$5</text><rect class=\"d-gold\" x=\"120\" y=\"199\" width=\"72.0\" height=\"13\" stroke-width=\"1.5\"/><text class=\"s\" x=\"198\" y=\"210\" text-anchor=\"start\">$60</text><text class=\"s\" x=\"112\" y=\"248\" text-anchor=\"end\">Data out</text><rect class=\"d-lup\" x=\"120\" y=\"228\" width=\"4.3\" height=\"13\" stroke-width=\"1.5\"/><text class=\"s\" x=\"130.32\" y=\"239\" text-anchor=\"start\">$3.60</text><rect class=\"d-gold\" x=\"120\" y=\"245\" width=\"86.4\" height=\"13\" stroke-width=\"1.5\"/><text class=\"s\" x=\"212.39999999999998\" y=\"256\" text-anchor=\"start\">$72</text><text class=\"s\" x=\"112\" y=\"294\" text-anchor=\"end\">Support</text><rect class=\"d-lup\" x=\"120\" y=\"274\" width=\"34.8\" height=\"13\" stroke-width=\"1.5\"/><text class=\"s\" x=\"160.8\" y=\"285\" text-anchor=\"start\">$29</text><rect class=\"d-gold\" x=\"120\" y=\"291\" width=\"34.8\" height=\"13\" stroke-width=\"1.5\"/><text class=\"s\" x=\"160.8\" y=\"302\" text-anchor=\"start\">$29</text><path class=\"d-ink\" d=\"M120 38 L120 314\" stroke-width=\"1.5\" fill=\"none\"/><text class=\"s\" x=\"170\" y=\"336\" text-anchor=\"middle\">With 10% tax: $91.96 in April, $386.10 in June</text></svg>",
              alt:"A bar chart that compares April and June, before tax. Website server: 36 dollars in both months. Test server: 0 in April, 144 in June. Storage: 10 in both. Old snapshots: 5 and 60. Data out: 3.60 and 72. Support: 29 in both. With 10 percent tax, the totals are 91.96 and 386.10 dollars.",
              cap:"Practice bill: three of the six lines explain the whole change."
            },
            "Three lines grew: 144 + 60 + 72 = $276. That is almost 79% of the June subtotal. The other three lines are exactly the same as before. So the question isn’t “Why is the cloud so expensive?” It is “What happened on these three lines?”"
          ]
        },
        {
          h:"Your turn 1: guess the story",
          body:[
            {h:"Your turn 1"},
            "Here are three notes from the people who look after the center’s website. Match each one to a line of the bill, and suggest a fix.",
            {
              ol:[
                "“In May I tried out a new photo page on a big server. It didn’t work well, so I stopped looking at it.”",
                "“Before each change to the photo page, I made a snapshot, so that I could go back. I made 22 in May, 50 GB each, and I never deleted them.”",
                "“We put the summer festival video on the front page! It starts by itself. 2,500 people have seen it.” The video is 0.3 GB."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Line", "What happened", "Fix"],
                [
                  "Test server, $144",
                  "An [[it-idle-resource|idle resource]]. The test ended, and the server didn’t",
                  "Save what is needed, then delete the server. Write an end date in the name of every test"
                ],
                [
                  "Snapshots, $60",
                  "22 × 50 GB = 1,100 GB, plus 100 GB from before. Each one was sensible. Together they are three times as large as the website",
                  "Keep the last few, and let the older ones expire by themselves"
                ],
                [
                  "Data out, $72",
                  "2,500 × 0.3 GB = 750 GB for one video",
                  "Make the file much smaller, start it only on a click, or use a video service"
                ]
              ]
            },
            "Look at the pattern. **Something forgotten, something kept, and something sent out.** Most surprises on small cloud bills belong to one of these three.",
            "The fourth part of the fix is for people. The IT manager isn’t careless. The manager handles the problems of 40 people, and nothing sent a reminder. If you only say “be more careful,” there will be another test server next year."
          ]
        },
        {
          h:"Data that leaves",
          body:[
            "Many providers let you bring data in for free and charge when it goes out. This is called an **[[it-egress-fee|egress fee]]** (*egress* means “way out”). A visitor who looks at your page causes a little of it. A popular video causes a lot.",
            "The same fee can appear on the day you leave. If you have 20,000 GB of files with a provider, moving all of them out at $0.09 per GB would cost $1,800 (20,000 × 0.09, with the price from our practice bill). That makes it harder to change, and regulators have noticed. The UK’s competition authority described these fees in 2025 as one of the reasons why few customers switch. In the European Union, a law called the Data Act ends charges for switching providers from January 12, 2027. Some companies have already dropped the fee for customers who leave. Ask for the current rule in writing."
          ]
        },
        {
          h:"A routine as short as a tea break",
          body:[
            {
              ol:[
                "**Compare** the total with a normal month of the same length.",
                "**Find the big three.** Sort the lines by cost, and ignore the small ones today.",
                "**Check one line** yourself: how much × what price.",
                "**Ask of each big line:** Who owns this? When was it last used? What happens if we stop it?",
                "**Set an alert,** so that the next surprise is small."
              ]
            },
            "Step 4 comes before you delete anything. A server that nobody recognizes may be running the door system. Ask first, switch it off for a week, and delete it after that.",
            "In step 5, a **[[it-budget-alert|budget alert]]** sends a message when the cost passes an amount that you choose. For the center, $120 is a good level. The message should go to two people in IT **and** to the person who pays the bills, who was the one to notice. An alert usually only informs you. It doesn’t stop the spending, and it may arrive some hours late. Ask your provider whether there is also a hard limit, and what would be switched off if you reached it."
          ]
        },
        {
          h:"Your turn 2: tell the director",
          body:[
            {h:"Your turn 2"},
            {
              lab:"write",
              tool:"draft",
              task:"t6u3-l7-s2",
              t:"Your turn 2: explain the bill to the director",
              prompt:"Imagine that you work at the community center in this lesson. Write to the director in 90 to 150 words. Say what happened, what it cost, what you have done, and what will stop it from happening again. The director isn’t technical. Don’t blame anyone.",
              textLabel:"The facts",
              text:"**April:** $91.96. **June:** $386.10.\n\n**Three causes:** a test server that kept running ($144), old copies of the server ($60), and a festival video that starts by itself ($72). These are before tax.\n\n**Done on July 6:** test server deleted, old copies reduced, video made smaller and started by a click.\n\n**Expected from now on:** about $93 a month.\n\n**New:** an alert at $120, sent to three people. Every test gets an end date.",
              words:[90, 150],
              rubric:[
                "The first two sentences give the main point: how much, and that it is fixed",
                "I explained each cause in everyday words",
                "I gave the expected cost from now on",
                "I said what will be different, not only “we’ll be careful”",
                "Nobody is blamed, and nothing is hidden"
              ]
            },
            "You can also write on paper. A model is in the next part."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"Dear [name],\n\nOur cloud bill for June was $386.10. A normal month is about $92. We have found the reasons, and from now on we expect about $93 a month.\n\nThree things caused the difference. A computer that we rented for a test in May was still running. We were storing many old safety copies of the website. And the festival video was sent to every visitor, whether they wanted to watch it or not.\n\nOn July 6, we switched off the test computer, deleted the oldest copies and made the video start only on a click.\n\nTwo changes will help in future. Every test now has an end date. And if the cost passes $120 in a month, three of us get a message.\n\nWould you like to see the new bill in August?\n\n[name]",
              label:"Model answer"
            },
            {
              ex:"36 + 10 + 5 + 4.50 + 29 = $84.50\nTax: $8.45. Total: $92.95\nSaving: 386.10 − 92.95 = $293.15 a month",
              label:"The new month (150 GB of data out)",
              mono:true
            },
            "In a year, that would be about $3,500. That is most of the price of a new file server.",
            {key:"A bill counts what is on, what is kept and what goes out. Compare, find the big three, ask who owns them, and set an alert."}
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**Your own subscriptions.** The free trial from last winter is an idle resource. Read one bank statement with the same three questions.",
                "**A phone bill after a trip.** Data that leaves or enters another network has its own price.",
                "**At work,** you may be the person who sees the bill first. The question “Did we buy something?” is worth more than any program."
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
                ["Trying to save on every line", "Three lines made 79% of this bill. Start there"],
                ["Deleting the thing you don’t recognize", "Ask, switch it off, wait, then delete"],
                ["“It’s small, so nobody needs to check”", "Payments below the approval limit are the ones that nobody sees"],
                ["Thinking that an alert is a limit", "It sends a message. The cost continues until someone acts"]
              ]
            },
            {h:"Key terms"},
            {terms:["it-idle-resource", "it-egress-fee", "it-budget-alert", "vm-snapshot"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u3-l7-x1",
          after:1,
          type:"number",
          q:"A small server costs $0.04 an hour. It runs day and night for a 30-day month. What does it cost, before tax?",
          answer:28.8,
          tol:0.01,
          unit:"dollars",
          why:"The server runs for 24 × 30 = 720 hours. That costs 720 × 0.04 = **$28.80**.",
          wrongs:[
            {v:1.2, tol:0.01, why:"You counted 30 hours, but the server runs 24 hours on each of the 30 days."},
            {v:0.96, tol:0.01, why:"You found the cost of one day (24 × 0.04)."},
            {v:288, tol:0.01, why:"Check the decimal point: 720 × 0.04 is 28.8."}
          ],
          hint2:"How many hours are there in 30 days?"
        },
        {
          id:"t6u3-l7-x2",
          after:5,
          type:"number",
          q:"A museum’s site sends out 340 GB in a month. The first 100 GB are free, and each further GB costs $0.09. What does the data cost, before tax?",
          answer:21.6,
          tol:0.01,
          unit:"dollars",
          why:"The museum pays for 340 − 100 = 240 GB. That costs 240 × 0.09 = **$21.60**.",
          wrongs:[
            {v:30.6, tol:0.01, why:"You charged for all 340 GB, but the first 100 are free."},
            {v:9, tol:0.01, why:"You found the price of the first 100 GB, but those are free."},
            {v:216, tol:0.01, why:"Check the decimal point: 240 × 0.09 is 21.6."}
          ],
          hint2:"Take away the free part first."
        },
        {
          id:"t6u3-l7-x3",
          after:4,
          type:"sort",
          q:"Which of the three usual surprises is it?",
          buckets:["Forgotten and still on", "Kept too long", "Sent out"],
          items:[
            {t:"A database for a project that ended in March", b:0, why:"The project is over and nobody uses the database, but it’s still charged every hour."},
            {t:"Daily copies of a server from the last three years", b:1, why:"Each copy is small, but after three years there are more than a thousand."},
            {t:"A 2 GB training film that 600 people download", b:2, why:"When 600 people download 2 GB each, 1,200 GB leave the provider."},
            {t:"A large server that someone started “just for the weekend”", b:0, why:"Nobody set an end date, so the server can stay on for a year."},
            {t:"Log files that nobody has ever deleted", b:1, why:"The log files grow a little every day, and you pay to store all of them."},
            {t:"Photos in full size on a busy home page", b:2, why:"Every visitor gets every photo in full size, even on a small phone."}
          ]
        },
        {
          id:"t6u3-l7-x4",
          after:6,
          type:"order",
          q:"You find a server on the bill that nobody recognizes. Put the steps in a safe order.",
          items:[
            {t:"Look for its name, its start date and the person who created it", why:"Looking up these details costs nothing, and it often tells you what the server is for."},
            {t:"Ask the team, with a date by which you need an answer", why:"Somebody on the team may know that the server runs something important."},
            {t:"Make a copy of it, in case you are wrong", why:"Once you have a copy, you can undo the next steps."},
            {t:"Switch it off, but don’t delete it, and wait a week", why:"If something stops working during that week, you can switch the server on again."},
            {t:"Delete it, and write down what you did", why:"You only stop paying completely when you delete the server. Some costs, such as storage, continue while it’s only switched off."}
          ]
        },
        {
          id:"t6u3-l7-x5",
          after:6,
          type:"mcq",
          q:"A community center’s budget alert is set at $120. On September 9, the cost passes that amount, and a message goes out. What happens to the spending?",
          options:[
            {t:"It stops until someone approves more money", why:"A budget alert tells people about the cost, but it doesn’t stop anything."},
            {t:"It continues until a person does something about it", ok:true, why:"The alert only sends a message, so somebody has to act. It’s a good idea to send it to more than one person."},
            {t:"It continues, but at a lower price per hour", why:"An alert doesn’t change any prices."},
            {t:"The provider deletes the most expensive server", why:"The provider usually doesn’t delete anything, because that could stop something important."}
          ]
        },
        {
          id:"t6u3-l7-x6",
          after:2,
          type:"mcq",
          q:"A sports club’s cloud bill for July is about 3% higher than June’s. Every server and storage line grew by the same small share. Nothing new appears on it. What is the most likely reason?",
          options:[
            {t:"July has 31 days, and June has 30", ok:true, why:"July has one more day, and that adds about 3%. Compare months of the same length."},
            {t:"Someone has forgotten to stop a test server", why:"A forgotten test server would appear as a new line, or one line would be much larger."},
            {t:"The website had many more visitors", why:"More visitors would raise the data line, but the servers would cost the same."},
            {t:"The provider has charged for a month twice", why:"If a month had been charged twice, the bill would be about 100% higher."}
          ]
        },
        {
          id:"t6u3-l7-x7",
          after:9,
          type:"explain",
          q:"A manager at the community center reads the June bill from this lesson and says, “So the cloud is a waste of money. Let’s buy our own server.” Give a fair answer that uses the numbers.",
          size:"3–5 sentences",
          model:"The June bill was high, but the cloud’s price isn’t the reason. In April, the same website cost $91.96. In June, three things were added that we didn’t need: a forgotten test server, old copies and a large video. Together they were $276 before tax. We have removed them, and we expect about $93 a month. If you’d like to compare that with our own server, we should count the machine, the electricity and our time over five years. Then we can decide calmly.",
          points:[
            "Separates the normal cost from the extra cost",
            "Uses at least one number correctly",
            "Says what has been or can be fixed",
            "Is open to a fair comparison"
          ]
        }
      ],
      apply:{
        intro:"Read one real bill with the routine. Any bill with several lines will do: phone, electricity, bank card, streaming. Keep it private, and write no account numbers.",
        tasks:[
          {
            t:"The big three",
            how:[
              "Compare the total with a normal month.",
              "Write the three largest lines, without personal details.",
              "Check one of them: how much × what price?",
              "For each line, ask: do I still use it, and what happens if it stops?",
              "Set one reminder or alert for next month."
            ],
            write:"Total and normal month… My big three… The line I checked… Still used?… My alert…"
          }
        ],
        proof:"Three lines with a decision for each, and one alert."
      },
      read:[{book:"ofis", where:"Section 7.2 “Cloud Computing Services, Pricing, and Deployment Models”"}],
      sources:[
        {
          t:"UK Competition and Markets Authority (July 31, 2025), Cloud services market investigation: summary of final decision",
          url:"https://assets.publishing.service.gov.uk/media/688b20e6ff8c05468cb7b120/summary_of_final_decision.pdf"
        },
        {
          t:"Data Center Dynamics, Cloud switching fees to be prohibited in the EU from January 2027",
          url:"https://datacenterdynamics.com/en/news/cloud-switching-fees-to-be-prohibited-in-the-eu-from-january-2027"
        },
        {
          t:"David Heinemeier Hansson, 37signals (October 17, 2024), on cloud costs and free transfer for customers who leave",
          url:"https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd"
        }
      ]
    },
    {
      id:"t6u3-l8",
      title:"When the cloud goes down",
      minutes:70,
      hook:{
        q:"On October 20, 2025, many apps around the world stopped working. The servers had power, and nobody had attacked them. What was missing?",
        options:[
          "The internet cables between two continents",
          "An address: computers couldn’t look up where one important service was",
          "Electricity in one building",
          "Enough storage for all the data"
        ],
        answer:1,
        reveal:"**An address.** An automatic program at Amazon Web Services had left one entry in its address system empty. The service behind it was running, but no computer could find it. This lesson follows that day, and then turns to you: what can you prepare, check and say when a service that you don’t control stops?"
      },
      goals:[
        "Explain how one small fault can stop many services",
        "Find out, in the right order, whether a problem is yours or the provider’s",
        "Prepare a simple way to work without a cloud service",
        "Choose and defend a setup for an organization, with its cost"
      ],
      learn:[
        {
          h:"An empty line in an address book",
          body:[
            {
              lead:"Shortly before midnight on October 19, 2025, Pacific time, computers in one of Amazon’s regions, in the US state of Virginia, asked a simple question and got no answer."
            },
            "The question was, “Where is DynamoDB?” DynamoDB is a database service, and many other services depend on it. Computers find it by name, through [[dns|DNS]], the system that turns names into addresses. ({{dns}} explains it.) That night, the name was there, but the address behind it was empty.",
            "Amazon’s own report explains how. Automatic programs keep the list of addresses up to date. One was running very late, and it wrote an old plan over a newer one. At that moment, another program was cleaning up old plans, and deleted it. Each program did what it was built to do. Together, they left nothing.",
            {
              table:[
                ["Pacific time", "What happened"],
                ["Oct. 19, 11:48 p.m.", "The address disappears"],
                ["Oct. 20, 12:38 a.m.", "Engineers find the cause"],
                ["2:25 a.m.", "The address is back"],
                ["Until 5:28 a.m.", "The waiting work overloads the system that starts new servers"],
                ["From 5:30 a.m.", "New problems in the part that shares traffic between servers"],
                ["1:50 p.m.", "New servers can be started normally again"],
                ["2:20 p.m.", "Amazon’s end of the event, about 14½ hours after the start"]
              ]
            },
            "Snapchat, Ring doorbells and many other services were affected, on several continents. The missing address was repaired in less than three hours. The recovery took almost twelve more. You know this effect from Lesson 1: while a system is down, the line grows.",
            "This isn’t a problem of one company. Google’s and Microsoft’s clouds also had large outages in 2025."
          ]
        },
        {
          h:"Why one fault travels so far",
          body:[
            "Most services are built on top of other services. A doorbell app uses a login service. The login service uses a database, and the database uses an address list. You signed a contract with the doorbell company, and you had never heard of the last three.",
            "Imagine that four restaurants on your street buy bread from one bakery. They look like four independent choices. On the morning when the bakery’s oven breaks, they are one.",
            "This is Lesson 4’s question again, in a bigger form: **what do our services share?** A shop may use one company for payments, one for email and one for bookings, and all three may be running in the same region of the same provider. You often can’t see it. You can ask.",
            "Should everyone use two cloud providers at the same time? For a bank, perhaps. For most organizations, it doubles the work and creates new faults. A better first step is cheap: know how you will work for a day without the service."
          ]
        },
        {
          h:"Is it us or is it them?",
          body:[
            "Something stops. People come to your desk. Before you restart anything, spend three minutes on the question “Where is the fault?” Start close to you and move outward.",
            {
              fig:"<svg viewBox=\"0 0 340 424\"><defs><marker id=\"t6u3h\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-lup\" x=\"20\" y=\"6\" width=\"300\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"33\" text-anchor=\"middle\">“Online booking doesn’t work!”</text><path class=\"d-ink\" d=\"M170 52 L170 68\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3h)\"/><rect class=\"d-gold\" x=\"20\" y=\"72\" width=\"300\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"95\" text-anchor=\"middle\">Does it work for the person next to you?</text><text class=\"s\" x=\"170\" y=\"113\" text-anchor=\"middle\">Yes: it’s one computer or account</text><path class=\"d-ink\" d=\"M170 126 L170 142\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3h)\"/><text class=\"s\" x=\"180\" y=\"138\" text-anchor=\"start\">no</text><rect class=\"d-gold\" x=\"20\" y=\"146\" width=\"300\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"169\" text-anchor=\"middle\">Do other websites open?</text><text class=\"s\" x=\"170\" y=\"187\" text-anchor=\"middle\">No: it’s your network or internet line</text><path class=\"d-ink\" d=\"M170 200 L170 216\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3h)\"/><text class=\"s\" x=\"180\" y=\"212\" text-anchor=\"start\">yes</text><rect class=\"d-gold\" x=\"20\" y=\"220\" width=\"300\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"243\" text-anchor=\"middle\">Does it work on a phone, off Wi-Fi?</text><text class=\"s\" x=\"170\" y=\"261\" text-anchor=\"middle\">Yes: it’s something in your network</text><path class=\"d-ink\" d=\"M170 274 L170 290\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3h)\"/><text class=\"s\" x=\"180\" y=\"286\" text-anchor=\"start\">no</text><rect class=\"d-rose\" x=\"20\" y=\"294\" width=\"300\" height=\"52\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"317\" text-anchor=\"middle\">It is probably them</text><text class=\"s\" x=\"170\" y=\"335\" text-anchor=\"middle\">Look at the status page, and report it</text><path class=\"d-ink\" d=\"M170 348 L170 364\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t6u3h)\"/><rect class=\"d-sage\" x=\"20\" y=\"368\" width=\"300\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"389\" text-anchor=\"middle\">Start the “day without” plan</text><text class=\"s\" x=\"170\" y=\"407\" text-anchor=\"middle\">and tell people when you’ll write again</text></svg>",
              alt:"A decision chart. Someone says online booking doesn’t work. First question: does it work for the person next to you? If yes, it is one computer or account. If no, ask: do other websites open? If no, it is your network or internet line. If yes, ask: does it work on a phone, off Wi-Fi? If yes, it is something in your network. If no, it is probably them: look at the status page and report it. Then start the plan for a day without the service, and tell people when you will write again.",
              cap:"Three questions, from near to far."
            },
            "A [[status-page|status page]] is where a provider reports its problems. Two warnings: it is often slow in the first minutes, and it may be down together with the service. So save the address of the page, and also a phone number or a second channel. And report what you see, even if you think that others have already done so."
          ]
        },
        {
          h:"Your turn 1: three calls for help",
          body:[
            {h:"Your turn 1"},
            "**Practice case:** you do IT support for a community center with three buildings and an online booking system. It is Tuesday at 10 a.m. Where is the fault: one computer, the center’s network, or the provider? What should you check next?",
            {
              ol:[
                "The bookkeeper can’t open the finance program. Everything else works on that computer. A coworker at the next desk is using the finance program at this moment.",
                "No one in the main building can open the booking system or any website. A teacher, who is on a bus, opens the booking system on a phone.",
                "The booking system fails for everyone in all three buildings, and on the teacher’s phone. Email works."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Call", "Where", "Next step"],
                ["1", "The bookkeeper’s computer or account", "Does the bookkeeper’s account work on the coworker’s computer? Then the fault is in the computer. If not, it’s in the account"],
                ["2", "The main building’s network or internet line", "Look at the router and call the internet company. The booking system is fine"],
                ["3", "The booking company", "Status page, report, and then paper bookings at the front desk"]
              ]
            },
            "In case 2, someone will certainly say, “The booking system is down.” For the person at the desk, it looks that way. The teacher’s phone is the useful clue, because it uses another road to the same place."
          ]
        },
        {
          h:"Before, during and after",
          body:[
            {
              table:[
                ["When", "What helps"],
                [
                  "Before",
                  "A list of services, with the owner, the status page and a second way to make contact. A printed or saved list of today’s bookings. One “day without” practice each year"
                ],
                [
                  "During",
                  "One person writes the updates. Say what works, what doesn’t and when you will write again. Write bookings on paper, with the time on each one"
                ],
                ["After", "Type in the paper notes, oldest first. Check for doubles. Write down what you would change"]
              ]
            },
            "People can wait surprisingly well if they know what is happening. The worst message is none. The second worst is a promise about something that you don’t control: “It will be back in ten minutes.” Instead, promise the next **update**. You can keep that promise.",
            {
              ex:"Online booking isn’t working this morning. The problem is at our booking company, and they are repairing it.\n\nClasses run as normal. If you have booked, please come. To book a new place, write your name and phone number on the list at the front desk.\n\nNext update here at 11:30.",
              label:"Example: a notice for the front desk"
            },
            {h:"Your turn 2"},
            "Imagine this sign on a café’s door: “Sorry!!! System down due to a global DNS incident at our cloud vendor. Back soon!” Rewrite it for a customer who wants a coffee. Decide what the café can still do."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"We’re open! Our card machine isn’t working today, so please pay in cash. No cash? Ask us: we’ll write it down, and you can pay next time.",
              label:"One possible answer"
            },
            "The customer doesn’t need the cause. They need to know if they can have a coffee, and how to pay. “Back soon” is gone, because the café can’t know. If your café can’t give credit, your sign will be different, and that is fine."
          ]
        },
        {
          h:"Unit practice: choose a setup and defend the cost",
          body:[
            "Now use the whole unit. **Practice cases:** here are three organizations and a price list.",
            {
              table:[
                ["Organization", "What it needs"],
                [
                  "**A small business**, two mountain guides",
                  "Five web pages and a contact form. Nobody has IT skills. A day offline would be annoying, no more"
                ],
                [
                  "**A clinic**, 12 staff",
                  "Appointments, 50 GB. Can lose one hour of work at most, and can wait four hours. Data must stay in the country"
                ],
                [
                  "**A radio station**, run by volunteers",
                  "An archive of 900 GB. Listeners use 300 GB in a normal month and 2,300 GB in the festival month. One volunteer has IT skills"
                ]
              ]
            },
            {
              table:[
                ["Practice price list", "Per month"],
                ["Website service, all included, no care needed", "$18"],
                [
                  "Ready-made appointment service: two zones, hourly backups, restore within four hours, you choose the country",
                  "$15 for each staff member"
                ],
                ["Small rented server", "$36, or $1.20 a day"],
                ["Load balancer, which shares visitors between two servers", "$20"],
                ["Managed database with hourly backups, up to 100 GB", "$60"],
                ["Storage · a second copy in another region", "$0.025 per GB · $0.01 per GB"],
                ["Data out", "First 100 GB free, then $0.09 per GB"],
                ["Your own server in the office", "$60 (price over five years) + $30 for electricity"],
                [
                  "Care by a person",
                  "$40 an hour. One server: 2 hours. Your own server: 4 hours. Two servers with a balancer and a database: 5 hours"
                ]
              ]
            },
            "For each organization, choose a setup and add up a normal month. Compare it with **one** other setup. Then write two sentences that defend your choice: what the money buys, and which risk stays. Do this before you read on."
          ]
        },
        {
          h:"Check the unit practice",
          body:[
            {
              ex:"THE MOUNTAIN GUIDES\nWebsite service: $18.00\nCompared with a rented server: 36 + 2 × 40 = $116.00\n\nTHE CLINIC\nAppointment service: 12 × 15 = $180.00\nSecond copy, 50 GB × 0.01 = $0.50\nTotal: $180.50\nCompared with building it: 2 × 36 + 20 + 60 + 5 × 40 = $352.00\n\nTHE RADIO STATION, normal month\nStorage 900 × 0.025 = $22.50\nSecond copy 900 × 0.01 = $9.00\nServer $36.00\nData out (300 − 100) × 0.09 = $18.00\nCare 2 × 40 = $80.00\nTotal: $165.50\nCompared with its own server: 60 + 30 + 4 × 40 = $250.00",
              label:"One model, before tax",
              mono:true
            },
            "**The guides:** “For $18, someone else looks after everything. If the service closes, we’ll have to rebuild five pages, so we keep the texts and photos in our own folder.”",
            "**The clinic:** “The service meets both limits: an hour of lost work and four hours of waiting. We pay about half the price of building it, and we keep our own copy in the country, in case we leave. We still have to remove accounts when people go.”",
            "**The radio:** “In the festival month, we send 2,000 GB more ($180) and add a server for three days ($3.60). That month costs $349.10, and we have planned for it. Our own server would cost more in a normal month, and the office line could not carry the festival.”",
            "Notice the radio’s real choice. The volunteer may work for free, and then the numbers are $85.50 and $90, almost the same. The festival and the second copy decide it. If you chose differently and your numbers and reasons fit, your answer is as good as this one.",
            {
              key:"You can’t prevent a provider’s outage. You can know what you depend on, find the fault quickly, work without it for a day and tell people the truth."
            }
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              list:[
                "**“Is it down for everyone?”** The three questions work for your bank’s app and for a game.",
                "**News about a “global outage.”** Look for the shared part: an address system, a login service, an update.",
                "**Your own day without:** a ticket saved as a picture, one phone number on paper, a little cash."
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
                ["Restarting everything first", "Ask the three questions. A restart may add a second problem"],
                ["“It’s fixed, so we’re back to normal”", "Expect slow hours while the waiting work is done"],
                ["“We’ll be back in ten minutes”", "Promise the time of the next update"],
                ["Saving the emergency plan only in the cloud", "Keep a copy on paper or on a phone"]
              ]
            },
            {h:"Key terms"},
            {terms:["dns", "status-page", "it-day-without-plan", "it-shared-dependency"]}
          ]
        }
      ],
      try:[
        {
          id:"t6u3-l8-x1",
          after:0,
          type:"order",
          q:"In October 2025, a large cloud provider had a long outage. Put the events in order.",
          items:[
            {t:"Two automatic programs collide, and an address becomes empty", why:"The outage started with this fault, shortly before midnight Pacific time."},
            {t:"Computers can’t find a database service that is still running", why:"The database service was healthy, but other computers couldn’t reach it without its address."},
            {t:"Other services that depend on it fail too", why:"Other services needed the database, so the fault spread to apps that people know."},
            {t:"Engineers restore the address", why:"The address was back at 2:25 a.m., less than three hours after the start."},
            {t:"Work that had been waiting overloads another part", why:"Tasks had been piling up for hours, and then they all arrived together."},
            {t:"New servers can be started normally again", why:"New servers started normally again at 1:50 p.m., more than eleven hours after the address was repaired."}
          ]
        },
        {
          id:"t6u3-l8-x2",
          after:2,
          type:"mcq",
          q:"Nobody in an office can open the travel booking site. News sites open normally. On a phone with mobile data, the booking site fails too. What is the best next step?",
          options:[
            {t:"Restart the office router, because it is the usual cause", why:"Other sites open, so the router and the internet line are working."},
            {t:"Reinstall the browser on every computer in the office", why:"The site also fails on the phone, and the phone doesn’t use those browsers."},
            {
              t:"Look at the booking company’s status page, and report the problem",
              ok:true,
              why:"The site fails on the office network and on mobile data, so the fault is probably on the booking company’s side."
            },
            {t:"Change everyone’s password for the booking site", why:"The passwords probably aren’t the problem, because the site doesn’t even open. You’d only add confusion."}
          ]
        },
        {
          id:"t6u3-l8-x3",
          after:5,
          type:"sort",
          q:"When does each action belong?",
          buckets:["Before an outage", "During", "After"],
          items:[
            {t:"Save the address of each service’s status page", b:0, why:"You may not be able to look up the address during an outage, so save it early."},
            {t:"Say when the next update will come", b:1, why:"It’s easier for people to wait when they know when they’ll hear from you again."},
            {t:"Type the paper bookings into the system, oldest first", b:2, why:"Once the system is back, type in the oldest booking first. Then you won’t give one place to two people."},
            {t:"Practice one morning with paper only", b:0, why:"When you practice, you find out what’s missing from your plan."},
            {t:"Write the time on every paper note", b:1, why:"You’ll need the time later to see who came first."},
            {t:"Write down what you would change next time", b:2, why:"Write it down soon after the outage, while you still remember."}
          ]
        },
        {
          id:"t6u3-l8-x4",
          after:5,
          type:"spot",
          q:"This update was sent to customers of a gym during an outage. Tap the parts that are **not helpful** for them.",
          ask:"isn’t helpful",
          parts:[
            {t:"Online booking isn’t working this morning.", flag:false, why:"Customers can see right away what isn’t working."},
            " ",
            {
              t:"The root cause is an empty DNS record in our vendor’s region.",
              flag:true,
              why:"Customers can’t do anything with this detail. Put it in your internal notes."
            },
            " ",
            {t:"All classes will take place.", flag:false, why:"Most customers want to know whether their class will take place."},
            " ",
            {t:"Everything will be back by 10:15.", flag:true, why:"The gym doesn’t control the repair, so it can’t promise a time."},
            " ",
            {t:"You can book by phone until then.", flag:false, why:"Customers can still book, and they know how."},
            " ",
            {t:"Our next update will be at 11:00.", flag:false, why:"The gym can keep this promise, whatever happens with the repair."}
          ]
        },
        {
          id:"t6u3-l8-x5",
          after:7,
          type:"number",
          q:"Use the price list from the unit practice. A choir has 200 GB of recordings in storage, with a second copy in another region. Listeners use 150 GB of data a month. It rents one small server, and a member looks after it for free. What does a month cost, before tax?",
          answer:47.5,
          tol:0.01,
          unit:"dollars",
          why:"Storage costs 200 × 0.025 = 5, the second copy 200 × 0.01 = 2, the server 36, and data out (150 − 100) × 0.09 = 4.50. The total is **$47.50**.",
          wrongs:[
            {v:56.5, tol:0.01, why:"You charged for all 150 GB of data out, but the first 100 are free."},
            {v:45.5, tol:0.01, why:"You left out the second copy (200 × 0.01 = 2)."},
            {v:127.5, tol:0.01, why:"You added two hours of care, but a member of the choir does it for free."}
          ],
          hint2:"There are four lines: storage, second copy, server, data out."
        },
        {
          id:"t6u3-l8-x6",
          after:1,
          type:"mcq",
          q:"After the outage, a shop owner says, “We’ll split our online shop between two cloud providers, so this can never happen again.” The shop has one part-time IT person. What is the best answer?",
          options:[
            {
              t:"Good, because with two providers nothing can fail any more",
              why:"Two providers can both fail for a shared reason, and the connection between them can fail too."
            },
            {
              t:"First plan a day without the shop, because running two is a lot of work for one person",
              ok:true,
              why:"One person would have to keep two setups equal, tested and updated. A simple plan for a day without the shop is cheap and helps at once."
            },
            {t:"Good, but use three providers, because two may fail together", why:"A third provider would mean even more work for one part-time person."},
            {t:"Don’t plan anything, because large outages are rare", why:"Large outages are rare, but they happen, and a simple plan costs very little."}
          ]
        },
        {
          id:"t6u3-l8-x7",
          after:1,
          type:"explain",
          q:"A friend asks, “How can one mistake at one company stop my doorbell, my game and my payment app, all at the same time?” Explain it, with your own comparison.",
          size:"3–5 sentences",
          model:"The three apps look independent, but they are built on the same foundation. Each one rents computers and databases from a larger company. In October 2025, one address in such a company’s system became empty, and many services couldn’t find their database. It’s like four restaurants that buy bread from one bakery. When the bakery’s oven breaks, none of them has bread. The apps weren’t broken. The thing they shared was missing.",
          points:[
            "Says that the apps share something underneath",
            "Uses the October 2025 case correctly, or describes it in general",
            "Gives a clear comparison",
            "Doesn’t say that all the servers were broken"
          ]
        }
      ],
      apply:{
        intro:"Finish the unit with something that you can use: a one-page plan for a day without one service. Choose one that you, your group or your work depends on.",
        tasks:[
          {
            t:"A “day without” page",
            how:[
              "Name the service, and what stops when it stops.",
              "Write how you would find out whether the fault is yours or theirs, in three steps.",
              "Write how you would do the most important job without it, for one day.",
              "Write the first message that you would send, with the time of the next update.",
              "Say where you will keep this page, so that you can read it without the service."
            ],
            write:"The service… What stops… Three checks… How we work without it… First message… Where this page is kept…"
          },
          {
            t:"Defend a cost",
            how:[
              "Go back to one of the three organizations in the unit practice.",
              "Imagine a careful director who asks, “Why not the cheapest one?”",
              "Write four or five sentences: the price of your choice, the price of the other one, what the difference buys, and the risk that stays."
            ],
            write:"We chose… It costs… The other setup costs… The difference buys… The risk that stays…"
          }
        ],
        proof:"A one-page plan that you can read offline, and a short defense with two prices."
      },
      read:[
        {book:"ofis", where:"Section 6.4 “Managing Enterprise Risk and Compliance”"},
        {book:"ofis", where:"Section 7.1 “Fundamentals of Cloud Computing”: “Case Study: Using the Cloud to Prepare for a Natural Disaster”"}
      ],
      sources:[
        {
          t:"Amazon Web Services (October 2025), Summary of the Amazon DynamoDB Service Disruption in the Northern Virginia Region",
          url:"https://aws.amazon.com/message/101925/"
        },
        {
          t:"PBS News (October 20, 2025), Amazon cloud computing outage disrupts Snapchat, Ring and many other online services",
          url:"https://www.pbs.org/newshour/nation/amazon-cloud-computing-outage-disrupts-snapchat-ring-and-many-other-online-services"
        },
        {
          t:"TechTarget (June 2025), Google Cloud, Cloudflare struck by widespread outages",
          url:"https://www.techtarget.com/it-infrastructure/news/366626012/Google-Cloud-Cloudflare-struck-by-widespread-outages"
        },
        {
          t:"The Register (October 29, 2025), on the Microsoft Azure outage",
          url:"https://theregister.com/2025/10/29/microsoft_azure_outage/"
        },
        {
          t:"US Cybersecurity and Infrastructure Security Agency (CISA), Back Up Business Data (on reaching important files without the internet)",
          url:"https://www.cisa.gov/back-business-data"
        }
      ]
    }
  ],
  checkpoint:["t6u3-q01", "t6u3-q05", "t6u3-q08", "t6u3-q11", "t6u3-q15", "t6u3-q17", "t6u3-q22", "t6u3-q27", "t6u3-q30", "t6u3-q34", "t6u3-q41", "t6u3-q47"],
  cpBank:[
    {
      id:"t6u3-cp01",
      lesson:"t6u3-l1",
      level:1,
      q:"A museum has a computer in a closet. It sends the opening hours to six screens in the building. What is that computer?",
      options:[
        {t:"A server, because the screens ask it for information", ok:true, why:"The six screens ask this computer for the opening hours, and it answers them."},
        {t:"A client, because it is small and in a closet", why:"The client is the computer that asks. Here, the screens ask."},
        {t:"A backup, because it keeps a copy of the hours", why:"The computer is in use every day. A backup is a separate copy for emergencies."},
        {t:"A data center, because several screens in the building depend on it", why:"A data center is a building or room made for many servers. The museum has one computer in a closet."}
      ]
    },
    {
      id:"t6u3-cp02",
      lesson:"t6u3-l2",
      level:2,
      q:"A theater’s ticket server has a UPS that lasts 12 minutes. The generator needs 2 minutes to start, but nobody has tested it for four years. What is the biggest weakness?",
      options:[
        {t:"The UPS is too small, because 12 minutes is less than a full show", why:"The UPS only has to last until the generator has started, and 12 minutes is plenty for that."},
        {
          t:"The theater has two kinds of backup power, and one would be enough",
          why:"The theater needs both. The UPS starts at once but doesn’t last long, and the generator starts more slowly but runs for hours."
        },
        {
          t:"Nobody knows if the generator works, and everything after 12 minutes depends on it",
          ok:true,
          why:"After 12 minutes the batteries are empty, and then the theater needs the generator. After four years without a test, nobody can be sure that it starts."
        },
        {t:"The generator needs 2 minutes, so the server will be off for that long", why:"The server stays on, because the batteries cover those two minutes."}
      ]
    },
    {
      id:"t6u3-cp03",
      lesson:"t6u3-l3",
      level:2,
      q:"Over three years, a dance studio can buy a server for $1,800 plus $25 a month, or rent one for $70 a month. Leave out staff time. Which statement is right?",
      options:[
        {t:"Buying is cheaper by $1,620", why:"You compared only the two monthly payments over 36 months and left out the $1,800."},
        {t:"Renting is cheaper by $180", ok:true, why:"To buy, the studio pays 1,800 + 25 × 36 = $2,700. To rent, it pays 70 × 36 = $2,520."},
        {t:"Buying is cheaper by $720", why:"You left the $25 a month out of the cost of buying."},
        {t:"They cost the same after three years", why:"The two costs are the same after 40 months (1,800 ÷ 45), but three years are only 36."}
      ]
    },
    {
      id:"t6u3-cp04",
      lesson:"t6u3-l3",
      level:3,
      q:"A news site rents 4 servers all year. During elections it needs 30 for two days. Its owner wants to buy 30, “so that we’re always ready.” The site also stopped once last year when its only data center lost power. What is the best advice?",
      options:[
        {
          t:"Buy 30 and put them all in the same data center, to keep the costs low",
          why:"Most of the 30 servers would be idle, and one power cut would still stop everything."
        },
        {
          t:"Buy 30 and split them between two rooms of the office",
          why:"The owner would still buy a lot of servers for two days, and both rooms share the building’s power."
        },
        {t:"Keep renting 4, and ask readers to come back after the election", why:"Readers need the site most on those two days."},
        {t:"Keep 4 in two separate places, and add more for election days", ok:true, why:"The site only needs 30 servers for two days, so it’s cheaper to rent the extra ones. With two places, one power cut can’t stop everything."}
      ]
    },
    {
      id:"t6u3-cp05",
      lesson:"t6u3-l4",
      level:2,
      q:"A taxi firm’s phone line is “up 99.9%.” About how much downtime does that allow in a 365-day year?",
      options:[
        {t:"About 53 minutes", why:"A line with 99.99% uptime could be down for about 53 minutes a year."},
        {t:"About 9 hours", ok:true, why:"A year has 8,760 hours, and 0.1% of them is 8,760 × 0.001 = 8.76 hours."},
        {t:"About 4 days", why:"With about 4 days of downtime a year, the uptime would be close to 99%."},
        {t:"About 36 hours", why:"You need 0.1% of a year, and that’s much less than 36 hours. Multiply 8,760 by 0.001."}
      ]
    },
    {
      id:"t6u3-cp06",
      lesson:"t6u3-l4",
      level:3,
      q:"A bakery chain keeps its orders on a rented server in Zone A. A copy in Zone B updates every second. An employee deletes all of Monday’s orders by accident. What happens in Zone B?",
      options:[
        {t:"Nothing changes, because it is a separate zone", why:"The copy follows every change in Zone A, and a deletion is a change too."},
        {t:"Zone B asks a manager to confirm the deletion", why:"Nobody is asked to confirm anything. The copy in Zone B updates automatically."},
        {
          t:"The orders disappear there too, a second later",
          ok:true,
          why:"A live copy helps when a machine breaks, but it repeats people’s mistakes. The bakery needs an older backup to get the orders back."
        },
        {t:"Zone B takes over and brings the orders back", why:"Failover starts a second system. It doesn’t undo what people did."}
      ]
    },
    {
      id:"t6u3-cp07",
      lesson:"t6u3-l5",
      level:1,
      q:"A pharmacy says, “We can be closed for four hours at most, whatever happens to our computers.” What has it just described?",
      options:[
        {t:"Its recovery point", why:"The recovery point tells you how much data the pharmacy can lose. It doesn’t tell you how long it can be closed."},
        {t:"Its recovery time", ok:true, why:"The recovery time is the longest wait that the pharmacy can accept."},
        {t:"Its uptime", why:"Uptime is the share of a whole month or year when a service works."},
        {t:"Its failover", why:"Failover means that a spare system takes over."}
      ]
    },
    {
      id:"t6u3-cp08",
      lesson:"t6u3-l5",
      level:3,
      q:"An architect’s office copies its drawings every night to a disk in the office and to a server in another region. A test in March restored everything in two hours. In May, a new program starts to save its drawings in a folder called “New Projects.” What is the most important check now?",
      options:[
        {t:"That the server in the other region is still far enough away", why:"The server in the other region hasn’t moved. Think about what has changed since March."},
        {t:"That a restore still takes two hours or less", why:"This check is useful, but a fast restore doesn’t help if the wrong folders are in the backup."},
        {t:"That the disk in the office has a UPS", why:"A UPS protects against a power cut. The new folder is a bigger risk."},
        {
          t:"That the backup job includes the new folder",
          ok:true,
          why:"The test only shows that the backup was fine in March. After a change like the new folder, check what the job copies."
        }
      ]
    },
    {
      id:"t6u3-cp09",
      lesson:"t6u3-l6",
      level:2,
      q:"A tax office’s form is used 300 times a month, except in April, when it is used 90,000 times. Each serverless run costs $0.0004, and a server would cost $30 a month (practice prices). Leave out everything else. What is true?",
      options:[
        {t:"The server is cheaper in every month of the year", why:"In a quiet month, 300 runs of the function cost only 12 cents."},
        {t:"The function is cheaper in every month of the year", why:"In April, the function costs 90,000 × 0.0004 = $36, and that’s more than $30."},
        {
          t:"The function is cheaper over the year, although not in April",
          ok:true,
          why:"The function costs $36 in April and 12 cents in each of the other months. The server costs $360 a year."
        },
        {t:"Both cost the same over the year", why:"The function costs about $37 a year, and the server costs $360."}
      ]
    },
    {
      id:"t6u3-cp10",
      lesson:"t6u3-l7",
      level:2,
      q:"A cloud bill for a chess club: server 720 hours × $0.03; storage 200 GB × $0.02; data out 150 GB, of which 100 are free, × $0.08. What is the total before tax?",
      options:[
        {t:"$29.60", ok:true, why:"The server costs 21.60, the storage 4.00 and the data 4.00. Together that’s $29.60."},
        {t:"$37.60", why:"You charged for all 150 GB, but the first 100 are free."},
        {t:"$25.60", why:"You left out one of the $4 lines, either the storage or the data out."},
        {t:"$33.60", why:"The sum 21.60 + 4 + 4 is 29.60. Check the data line, because only 50 GB are charged."}
      ]
    },
    {
      id:"t6u3-cp11",
      lesson:"t6u3-l8",
      level:1,
      q:"In a cinema, the ticket program fails on both cash registers. The manager’s phone, on mobile data, opens the program without a problem. Where is the fault?",
      options:[
        {t:"At the company that makes the ticket program", why:"If the fault were there, the phone couldn’t open the program either."},
        {t:"In the manager’s account", why:"The manager’s account works on the phone, so there’s no problem with it."},
        {t:"In the cinema’s own network or internet line", ok:true, why:"The phone uses mobile data to reach the same service, and it works. Only the cinema’s own connection fails."},
        {t:"In the cloud region where the program runs", why:"The phone reaches the same region without a problem."}
      ]
    },
    {
      id:"t6u3-cp12",
      lesson:"t6u3-l8",
      level:3,
      q:"A swimming pool’s cloud service for entry cards goes down for a day. Staff write 140 visits on paper. The pool also learns that its last restore test was two years ago, and that its emergency plan is stored only in that same cloud service. What should it do first, once the service is back?",
      options:[
        {
          t:"Change to another provider, because one bad day is enough",
          why:"Any provider can have a bad day. The weak point was the pool’s own plan."
        },
        {t:"Throw the paper away, because the system works again", why:"Those 140 visits aren’t in the system yet, so the pool still needs the paper."},
        {t:"Build a second copy of the whole system in another region", why:"A second copy would be expensive, and the pool still couldn’t open its plan in an outage."},
        {
          t:"Type in the paper notes, then save the plan offline and set a date for a restore test",
          ok:true,
          why:"The pool needs complete data first, so the paper notes go in. Then it can fix the two problems it found: the plan it couldn’t open and the old restore test."
        }
      ]
    }
  ],
  codex:[
    {
      id:"it-staying-up",
      title:"Uptime, zones and regions",
      aka:["uptime", "downtime", "nines", "high availability", "redundancy", "failover", "single point of failure", "availability zone", "cloud region"],
      tags:["cloud", "infrastructure", "work"],
      summary:"How systems stay available: turn uptime into hours, remove single points of failure, and put copies where the same bad day can’t reach them.",
      levels:{
        starter:[
          "Uptime is the share of time that a service works. The percentages look alike, so turn them into hours. 99% allows about three and a half days offline in a year. 99.9% allows about nine hours.",
          "To stay up, a system needs spares. Follow the path from the user to the answer and look for a place where there is only one of something: one server, one cable, one password. That is a [[it-single-point-of-failure|single point of failure]].",
          "A spare helps only if it fails for a different reason. A spare house key inside the house doesn’t help when you are locked out. In the same way, a second server in the same room doesn’t survive a fire in that room.",
          "Cloud companies offer spares in three sizes: a second machine, a second zone with its own power, and a second region far away. Each size covers a bigger disaster and costs more.",
          {key:"Ask of any two copies: what do they share?"}
        ],
        builder:[
          {
            table:[
              ["Uptime", "Downtime in a year", "In a 30-day month"],
              ["99%", "87.6 hours", "7.2 hours"],
              ["99.9%", "8.8 hours", "43 minutes"],
              ["99.99%", "53 minutes", "4 minutes"]
            ]
          },
          "If a service needs every part of a chain, multiply the uptimes. Two parts at 99% give 98%. If two parts can do the same job, multiply the downtimes. Two parts that are each down 1% of the time are down together 0.01% of the time, but only if they fail independently.",
          "That condition is where real systems fail. Two internet lines may share one pipe. Two zones may depend on one database, and two regions may depend on one admin account. List what your copies have in common: building, power, network, provider, account, password and people.",
          "Choose the level by the harm of an hour offline. An emergency line may need several zones and a tested failover. A lunch menu needs one server and a phone number. Check the promise, too. Many contracts leave out planned work, and the usual compensation is a part of the fee.",
          "When you choose a region, think about distance to the users, laws about where data may be kept, the services on offer and the price. Then decide where the second copy goes.",
          {tip:"Test the failover on a calm day. Note how long it took and what surprised you."}
        ],
        pro:[
          "Availability figures describe a target over a period. The same 99.9% can be one outage of 43 minutes or 43 outages of one minute, and users feel these very differently. Teams therefore also measure how often failures happen and how long a repair takes.",
          "The multiplication rules assume independent failures. In July 2022, two data centers of a London hospital group, less than two miles apart, failed on the same hot afternoon. Each was meant to cover for the other. In March 2021, a fire at an OVHcloud site in Strasbourg destroyed one data center and damaged the next. Location can be a shared cause of failure.",
          "So is software. In October 2025, a fault in the automatic management of DNS records at Amazon Web Services left the address of a database service empty in one region. All zones of that region depended on that address. Zones protect against local physical failures. They don’t protect against a fault in a service that belongs to the whole region.",
          "Zones aren’t defined in the same way by all providers. Ask about distance, power, cooling and network paths, and don’t compare by name.",
          "A second region brings its own questions. A live copy over a long distance is always a little behind, so a sudden failover can lose the last seconds of work. A copy that waits for both regions to confirm loses nothing, but every write becomes slower. Someone must also decide **who** may start a failover, because an unnecessary one can cause an outage. Write that name down before you need it."
        ]
      },
      related:["it-when-a-system-stops", "it-backup-plan", "cables-data-centres", "cloud-service-models"],
      read:[{book:"ofis", where:"Section 7.3 “Cloud Computing Technologies”"}],
      sources:[
        {t:"Google, Site Reliability Engineering: Availability Table", url:"https://sre.google/sre-book/availability-table/"},
        {
          t:"Guy’s and St Thomas’ NHS Foundation Trust (2023), IT critical incident review",
          url:"https://guysandstthomas.nhs.uk/media/13017/IT%2Bcritical%2Bincident%2Breview"
        },
        {t:"Amazon Web Services (October 2025), summary of the DynamoDB disruption", url:"https://aws.amazon.com/message/101925/"}
      ],
      checked:"2026-12"
    },
    {
      id:"it-backup-plan",
      title:"Backups for an organization",
      aka:["recovery point", "recovery time", "RPO", "RTO", "restore drill", "replication", "live copy", "offline backup", "immutable backup"],
      tags:["backup", "security", "work"],
      summary:"A backup plan for a team: how much work you can lose, how long you can wait, one copy out of reach, and a restore test that proves it.",
      levels:{
        starter:[
          "An organization’s backup fails in a different way from a personal one. The person who set it up may have left, and nobody looks at it. The report may even be green every morning.",
          "Start with two questions for the people who use the data. How much work can we lose: an hour, a day? How long can we wait until it works again? The first answer decides how often you copy. The second decides how fast you must be able to put things back.",
          "Then follow the [[rule-321|3-2-1 rule]], and keep one copy where mistakes, fires and attackers can’t reach it.",
          "Finally, test it. Choose five files on a quiet day and bring them back to a spare computer. If one is missing, you have found the problem at the best possible moment.",
          {key:"A backup is a promise. A restore is the proof."}
        ],
        builder:[
          {
            table:[
              ["Problem", "Live copy", "Older backup"],
              ["Broken machine", "Helps at once", "Helps after some time"],
              ["Deleted or wrong data", "Repeats the mistake", "Helps"],
              ["Ransomware", "Copies the locked files", "Helps, if it is out of reach"],
              ["Fire or flood", "Helps, if far away", "Helps, if far away"]
            ]
          },
          "Most organizations need both kinds. The live copy keeps the service running, and the older backups let you go back in time. Keep several ages: some daily copies, some weekly and some monthly. A mistake may be weeks old when someone finds it.",
          "Write the plan on one page: what is copied, how often, where to, for how long, who gets the messages, who may delete copies, and the date of the last restore test. Copy everything except a short list of exceptions. If you list only what to copy, new folders will be missed.",
          "Ask for a message on success as well as on failure. If only failures are reported and the report breaks, silence looks like good news. Send the message to a shared address.",
          "Test with files that someone else chooses. Restore to a separate computer, open the files, and write down the time. Repeat after every change to the system.",
          {
            warn:"Data in a cloud service needs a plan, too. The provider protects its machines. A file that your team deletes is your team’s problem."
          }
        ],
        pro:[
          "GitLab’s public report on January 31, 2017, is a classic study of silent failure. An engineer emptied the wrong database. The daily backup had failed each time, because the backup program and the database had different versions. The emails that should have said so were rejected by the mail system. Disk copies weren’t switched on for those servers. A copy that was six hours old, made by hand for a test, saved most of the data. The company answered with automatic restore tests, monitoring and a named owner.",
          "Attackers look for backups, because a victim with good backups has less reason to pay. The UK’s National Cyber Security Centre advises keeping backups that can’t be reached or changed from the normal network. This can be a disconnected disk, or storage that refuses changes and deletions for a set time, even from an administrator. Use separate accounts for the backup system.",
          "Recovery times are often too hopeful. They must include finding the right copy, moving the data, checking it and starting systems in the right order. GitLab needed about 18 hours, mostly because of slow disks. Measure with real amounts of data.",
          "Size can also defeat a plan. In September 2025, a fire in a South Korean government data center destroyed a file system for civil servants. Officials said that its large, slow type of storage didn’t allow external copies. If something is too large to back up, that is a decision for the management, with the risk in writing.",
          "Encrypt copies that leave the building, and keep the keys somewhere else. A backup that nobody can open is also lost."
        ]
      },
      related:["backup", "rule-321", "restore-test", "ransomware", "it-staying-up"],
      read:[{book:"ofis", where:"Section 6.4 “Managing Enterprise Risk and Compliance”"}],
      sources:[
        {
          t:"GitLab (2017), Postmortem of database outage of January 31",
          url:"https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/"
        },
        {t:"CISA, Back Up Business Data", url:"https://www.cisa.gov/back-business-data"},
        {
          t:"UK National Cyber Security Centre, Offline backups in an online world",
          url:"https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"it-containers-and-serverless",
      title:"Containers, orchestration and serverless",
      aka:[
        "container image",
        "Docker",
        "Kubernetes",
        "orchestration",
        "serverless",
        "function as a service",
        "edge computing",
        "cloud-native",
        "multi-cloud"
      ],
      tags:["cloud", "software", "infrastructure"],
      summary:"What these cloud words mean, who runs the machine in each case, and what you pay while nobody uses it.",
      levels:{
        starter:[
          "A [[software-container|container]] is an app packed with the parts it needs, like goods in a shipping box. It runs the same way on a laptop and on a server. If one breaks, you start another copy.",
          "When there are many containers, a program looks after them. This is [[it-orchestration|orchestration]]. You say, “Always four copies,” and it keeps four running.",
          "[[it-serverless|Serverless]] goes a step further. You hand over a small piece of code and say when it should run. There are still servers, but the provider runs them, and you pay for each run. It is like calling a taxi when you need one.",
          "New words appear every year. Three questions explain most of them: Whose machine is it? Who updates and repairs it? What do we pay when nobody is using it?",
          {key:"Choose what your team can look after. A famous company’s setup needs a famous company’s team."}
        ],
        builder:[
          {
            table:[
              ["", "Good for", "Less good for"],
              ["Rented server", "One program that needs its own computer all day", "Rare jobs. You pay while it waits"],
              ["Containers with orchestration", "Large apps with many copies and busy hours", "Small teams. It needs skill every week"],
              ["Serverless function", "Short, rare or irregular jobs", "Constant work. The runs add up"],
              ["Finished service", "Common needs, such as a calendar", "Needs that no product covers"]
            ]
          },
          "To compare the cost, divide the monthly price of a server by the price of one run. Suppose that a server costs $30 a month and one run costs $0.0004. Then the server becomes cheaper above 75,000 runs a month.",
          "Containers are temporary. Keep nothing important inside one: put data in a database or in storage outside. Changes are made in the image, and new containers are started from it. That keeps every copy the same, and it makes going back to an older version easy.",
          "A serverless function may answer slowly the first time after a quiet period, because the provider must prepare it. For a nightly report, nobody notices. For a payment page, people do.",
          "Other words describe a place. **Hybrid**: some of it is in your building, some in the cloud. **Multi-cloud**: more than one provider. **Edge**: the work is done near the user or the device, for speed or because the line may fail."
        ],
        pro:[
          "Containers share the kernel of the host’s operating system. That makes them light, but the separation between them is weaker than between virtual machines. NIST’s guide to container security (SP 800-190) looks at risks in five parts: images, the registry where images are stored, the orchestrator, the containers and the host. Images need updates, too. An old image brings its old weaknesses back each time it starts.",
          "Orchestration works by comparing the state you asked for with the state it sees, and correcting the difference again and again. This gives self-repair, but it also repeats mistakes quickly. A wrong setting for “four copies” becomes four wrong copies within seconds, so teams test changes and send them out step by step.",
          "Serverless moves the operating system and the scaling to the provider. The customer still answers for the code, its libraries, the permissions of each function and the data. Give every function only the rights that it needs.",
          "Costs can jump. If a mistake makes a function call itself, or a stranger sends millions of requests, automatic scaling will handle all of it, and the bill will grow too. Set a maximum number of parallel runs and a [[it-budget-alert|budget alert]].",
          "Both approaches can tie you to a provider in different ways. Container images follow open standards and move fairly easily. The services around them, such as databases, logins and message queues, often don’t. Functions usually depend on the provider’s own events. Before you build, write down what would have to change if you moved."
        ]
      },
      related:["virtual-machines", "cloud-service-models", "it-cloud-costs"],
      read:[{book:"ics", where:"Section 12.2 “Cloud-Based and Cloud-Native Applications Deployment Technologies”"}],
      sources:[{t:"NIST (2017), Application Container Security Guide, SP 800-190", url:"https://csrc.nist.gov/pubs/sp/800/190/final"}],
      checked:"2026-12"
    },
    {
      id:"it-cloud-costs",
      title:"Reading a cloud bill",
      aka:["cloud costs", "cloud bill", "egress fee", "idle resource", "budget alert", "FinOps", "data transfer fee"],
      tags:["cloud", "money", "work"],
      summary:"Every line is a quantity times a price. Look for things that are forgotten, kept too long or sent out, and set an alert.",
      levels:{
        starter:[
          "A cloud bill looks difficult, but every line is built in the same way: how much × what price. A small server for 720 hours at $0.05 an hour costs $36. (These are practice prices.)",
          "You pay for what is switched **on**, even if nobody uses it. It is like leaving the lights on in an empty room.",
          "Three things cause most surprises on a small bill:",
          {
            list:[
              "something **forgotten**, such as a test server,",
              "something **kept**, such as three years of old copies,",
              "something **sent out**, such as a large video on a busy page."
            ]
          },
          "Compare the total with a normal month of the same length. Look at the three largest lines first. For each one, ask who owns it, when it was last used, and what happens if it stops.",
          {key:"Set an alert, and send it to more than one person."}
        ],
        builder:[
          {
            table:[
              ["Kind of line", "How it is counted", "Question to ask"],
              ["Servers", "Hours switched on", "Is it needed at night and on weekends?"],
              ["Storage", "GB kept each month", "How old is it, and who needs it?"],
              ["Data out", "GB sent to the internet or another provider", "What is the largest file that we send?"],
              ["Fixed fees", "Each month or each user", "Do all these users still work here?"]
            ]
          },
          "Give everything a label when you create it: an owner, a purpose and an end date. A server called “photo-test, web team, delete June 1” explains itself. A server called “old-2” takes an afternoon to figure out.",
          "Don’t delete what you don’t recognize. Look for the creator, ask the team, make a copy, switch it off for a week, and then delete it. Some costs, such as storage, continue while a server is only switched off.",
          "A [[it-budget-alert|budget alert]] informs you. It usually doesn’t stop the spending, and it can arrive hours late. A good first level is a little above a normal month. Add a second one at twice the normal cost, for the day when something is really wrong.",
          "Look at approval rules, too. If a payment needs approval only above $500, a bill can grow from $90 to $490 and nobody is asked. An alert on **change** finds this. A limit on the size of each payment doesn’t."
        ],
        pro:[
          "Providers offer lower prices if you promise to spend a certain amount, or to use a machine for one or more years. This suits the steady part of your use. Buy the promise only for the level that you never fall below, and rent the rest by the hour. A long promise also limits you: you pay even if your needs change.",
          "[[it-egress-fee|Egress fees]] matter in two situations: normal use and leaving. In its final decision of July 31, 2025, the UK’s Competition and Markets Authority found that these fees, together with technical barriers, make it harder to switch or to use several providers. It reported that fewer than 1% of customers change provider each year. The EU’s Data Act ends switching charges from January 12, 2027. Ordinary charges for data during normal use can continue.",
          "Compare the cloud with your own hardware over the same years, and put people’s time in both columns. In October 2024, 37signals reported that its yearly cloud bill had fallen from 3.2 to 1.3 million dollars after it bought servers for about 700,000 dollars. The company had steady needs and an experienced team. Its own report is one case, and it isn’t a rule for others.",
          "The most useful number is often a **unit cost**: what you pay for each booking, student or listener. If the bill doubles while bookings triple, the system has become cheaper to run. If the bill doubles and bookings stay the same, look for the forgotten server."
        ]
      },
      related:["cloud-service-models", "hidden-costs-of-ai", "it-staying-up"],
      read:[{book:"ofis", where:"Section 7.2 “Cloud Computing Services, Pricing, and Deployment Models”"}],
      sources:[
        {
          t:"UK Competition and Markets Authority (July 31, 2025), Cloud services market investigation: summary of final decision",
          url:"https://assets.publishing.service.gov.uk/media/688b20e6ff8c05468cb7b120/summary_of_final_decision.pdf"
        },
        {
          t:"37signals (October 17, 2024), on the company’s cloud costs",
          url:"https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd"
        }
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {
      id:"it-server-log",
      term:"Server log",
      def:"A list of events on a server, each with its time: who connected, what worked, what was refused and what failed."
    },
    {
      id:"it-overload",
      term:"Overload",
      def:"The state in which more requests arrive than a server can answer. The extra ones form a line that keeps growing until fewer arrive."
    },
    {
      id:"it-ups",
      term:"UPS (uninterruptible power supply)",
      def:"Batteries that take over at once when the power fails. They last some minutes: enough to start a generator or to shut down in order."
    },
    {
      id:"it-pue",
      term:"PUE (power usage effectiveness)",
      def:"All the electricity a data center uses, divided by the electricity its computers use. A score of 1.0 would mean that nothing goes to cooling, lights or losses."
    },
    {
      id:"it-uptime",
      term:"Uptime",
      def:"The share of time that a service works, usually as a percentage. 99.9% uptime allows almost nine hours of downtime in a year.",
      codex:"it-staying-up"
    },
    {
      id:"it-failover",
      term:"Failover",
      def:"The switch from a part that has failed to a spare that does the same job. It can be automatic, or a person can start it.",
      codex:"it-staying-up"
    },
    {
      id:"it-region",
      term:"Cloud region",
      def:"An area of the world where a cloud company runs data centers. Customers choose the region in which their data and servers are kept.",
      codex:"it-staying-up"
    },
    {
      id:"it-availability-zone",
      term:"Availability zone",
      def:"A part of a cloud region with its own power and cooling, so that a local failure doesn’t reach the other zones. The distance between zones differs from company to company.",
      codex:"it-staying-up"
    },
    {
      id:"it-recovery-point",
      term:"Recovery point (RPO)",
      def:"How much recent work an organization can afford to lose, measured in time. A recovery point of one hour means a copy at least every hour.",
      codex:"it-backup-plan"
    },
    {
      id:"it-recovery-time",
      term:"Recovery time (RTO)",
      def:"How long an organization can wait until a system works again after a failure.",
      codex:"it-backup-plan"
    },
    {
      id:"it-live-copy",
      term:"Live copy (replication)",
      def:"A second copy of data that follows every change at once or within seconds. It covers broken machines, but it repeats deletions and mistakes.",
      codex:"it-backup-plan"
    },
    {
      id:"it-restore-drill",
      term:"Restore drill",
      def:"A planned test in which someone brings data back from a backup, on a separate computer, and checks and times the result.",
      codex:"it-backup-plan"
    },
    {
      id:"it-container-image",
      term:"Container image",
      def:"A finished, unchanging package of an app and the parts it needs. Every container is a running copy that is started from an image.",
      codex:"it-containers-and-serverless"
    },
    {
      id:"it-orchestration",
      term:"Orchestration",
      def:"Software that starts, stops, moves and replaces many containers, so that the number you asked for is always running. Kubernetes is a well-known example.",
      codex:"it-containers-and-serverless"
    },
    {
      id:"it-serverless",
      term:"Serverless",
      def:"A way to run code in the cloud without choosing or managing a server. The provider runs the servers, and you pay for each run.",
      codex:"it-containers-and-serverless"
    },
    {
      id:"it-idle-resource",
      term:"Idle resource",
      def:"Something rented that is still switched on and paid for, although nobody uses it, such as a forgotten test server.",
      codex:"it-cloud-costs"
    },
    {
      id:"it-egress-fee",
      term:"Egress fee",
      def:"A charge for data that leaves a cloud provider, for example to visitors of a website or to another provider.",
      codex:"it-cloud-costs"
    },
    {
      id:"it-budget-alert",
      term:"Budget alert",
      def:"A message that is sent when costs pass an amount you chose. It informs people. By itself, it usually doesn’t stop the spending.",
      codex:"it-cloud-costs"
    },
    {
      id:"it-shared-dependency",
      term:"Shared dependency",
      def:"One service that several others need. They look independent, but they stop together when it stops.",
      codex:"it-staying-up"
    },
    {
      id:"it-day-without-plan",
      term:"“Day without” plan",
      def:"A short, practiced plan for doing the most important work for one day without a certain system, for example on paper. It is kept where you can read it offline."
    }
  ],
  bank:[
    {
      id:"t6u3-q01",
      lesson:"t6u3-l1",
      level:1,
      q:"What makes a computer a server?",
      options:[
        {
          t:"It is bigger and more expensive than other computers",
          why:"Many servers are large, but they don’t have to be. A small desktop computer can be a server."
        },
        {t:"Its job is to answer requests from other computers", ok:true, why:"A computer is called a server because of its job: other computers ask, and it answers."},
        {t:"It is in a data center and has no screen", why:"Many servers are in data centers and have no screen, but a server can also be under a table in an office."},
        {t:"It is always connected to the public internet", why:"A server doesn’t need the public internet. A file server may only answer computers inside one building."}
      ]
    },
    {
      id:"t6u3-q02",
      lesson:"t6u3-l1",
      level:1,
      q:"What is a server log?",
      options:[
        {t:"A copy of all the files on the server", why:"A copy of all the files is a backup. A log only records events."},
        {t:"A list of the people who are allowed to sign in", why:"The people who may sign in are on a list of accounts and permissions."},
        {t:"A list of events, each with a time", ok:true, why:"A log shows what the server did and when."},
        {t:"A plan of the updates for next month", why:"A log records what has already happened. It isn’t a plan for the future."}
      ]
    },
    {
      id:"t6u3-q03",
      lesson:"t6u3-l1",
      level:2,
      q:"Staff can open and read shared documents, but nobody can save. Which is the most likely cause?",
      options:[
        {t:"The network cable to the server has been cut", why:"If the cable were cut, nobody could open the documents either."},
        {t:"The server’s storage is full", ok:true, why:"You don’t need free space to read a document, but you do need it to save one."},
        {t:"The processor is too slow for so many people", why:"If the processor were too slow, it would take long to open files too, and saving would still work in the end."},
        {t:"The staff have forgotten their passwords", why:"Without their passwords, the staff couldn’t open the documents either."}
      ]
    },
    {
      id:"t6u3-q04",
      lesson:"t6u3-l1",
      level:2,
      q:"A server can answer 30 requests a second, and 24 arrive each second. There are 120 requests waiting from an earlier rush. How long until the line is gone?",
      options:[
        {t:"4 seconds, because 120 ÷ 30 = 4", why:"New requests keep arriving while the server works through the line."},
        {t:"5 seconds, because 120 ÷ 24 = 5", why:"You used the 24 requests that arrive each second. The question is how fast the line gets shorter."},
        {t:"20 seconds, because 120 ÷ 6 = 20", ok:true, why:"Each second, the server answers 30 − 24 = 6 requests more than arrive, so the line gets shorter by 6."},
        {t:"Never, because requests are still arriving", why:"Fewer requests arrive than the server can answer, so the line gets shorter."}
      ]
    },
    {
      id:"t6u3-q05",
      lesson:"t6u3-l1",
      level:3,
      q:"A clinic’s server is slow every weekday from 8:30 to 9:00 and fast the rest of the time. A manager wants to replace all its disks. What would you say first?",
      options:[
        {t:"Good idea, because old disks are the usual reason for slowness", why:"A failing disk would be slow all day. This server is only slow at a certain time."},
        {
          t:"Check what happens at 8:30, because the pattern follows busy times",
          ok:true,
          why:"The server is slow when the working day starts. Many people signing in at once would explain it, and then new disks might change nothing."
        },
        {t:"Move the backup from 1 a.m. to 8:30, when people are there to watch", why:"The backup would add heavy work at the busiest time."},
        {t:"Restart the server at 8:25 every day so that it starts fresh", why:"The server might still be starting when everyone arrives."}
      ]
    },
    {
      id:"t6u3-q06",
      lesson:"t6u3-l1",
      level:3,
      q:"Overnight, the log shows “access refused” 300 times for one volunteer’s account. The volunteer was asleep. What is the best reading of this?",
      options:[
        {t:"The server is broken, because it refused a real volunteer", why:"Servers refuse access every day, so that part is normal. The strange thing is that it happened 300 times."},
        {
          t:"Nothing happened, because every attempt was refused",
          why:"The server did refuse every attempt, but someone or something was trying all night. The next attempt may succeed."
        },
        {t:"The volunteer should be removed from the center", why:"The volunteer was asleep and may have done nothing wrong. Ask before you judge."},
        {
          t:"A program or a stranger may be using the account",
          ok:true,
          why:"No person tries 300 times by hand. The account needs a check, and perhaps a new password."
        }
      ]
    },
    {
      id:"t6u3-q07",
      lesson:"t6u3-l2",
      level:1,
      q:"Why does a room full of servers need cooling?",
      options:[
        {t:"The servers’ screens produce a lot of heat", why:"Most servers have no screen, so the heat comes from something else."},
        {t:"Almost all the electricity they use turns into heat", ok:true, why:"Servers use electricity day and night and turn almost all of it into heat. Without cooling, the room would get hotter and hotter."},
        {t:"Cold servers can store more data", why:"The temperature doesn’t change how much a disk can hold."},
        {t:"Cooling keeps dust away from the cables", why:"Cooling doesn’t protect the cables from dust. It moves heat outside."}
      ]
    },
    {
      id:"t6u3-q08",
      lesson:"t6u3-l2",
      level:1,
      q:"What is a UPS for?",
      options:[
        {t:"Running a whole building through a long power cut", why:"The batteries of a UPS only last for minutes. You need a generator for a cut that lasts hours."},
        {t:"Making the electricity bill smaller", why:"A UPS doesn’t save electricity. It uses a little itself."},
        {t:"Cooling the servers when it is hot outside", why:"A UPS gives power. It doesn’t cool anything."},
        {t:"Covering the first minutes after the power fails", ok:true, why:"The batteries give people enough time to start a generator or to shut everything down in order."}
      ]
    },
    {
      id:"t6u3-q09",
      lesson:"t6u3-l2",
      level:2,
      q:"A UPS stores 600 watt-hours. The equipment connected to it uses 1,200 watts. About how long will it last?",
      options:[
        {t:"About 30 minutes", ok:true, why:"Divide the stored energy by the use: 600 ÷ 1,200 = half an hour. In real life, it will be a little less."},
        {t:"About 2 hours", why:"You divided 1,200 by 600. Divide the stored energy by the use."},
        {t:"About 10 hours", why:"The UPS would only last 10 hours if the equipment used 60 watts."},
        {t:"About 50 minutes", why:"600 ÷ 1,200 is 0.5 of an hour, and half an hour has 30 minutes."}
      ]
    },
    {
      id:"t6u3-q10",
      lesson:"t6u3-l2",
      level:2,
      q:"A site has a PUE of 1.6. Its computers use 200 units. How much does the whole site use?",
      options:[
        {t:"125 units, because 200 ÷ 1.6 = 125", why:"You divided, but the whole site can’t use less than its computers do."},
        {t:"201.6 units, because PUE is added", why:"You added the PUE, but it’s a ratio, so multiply."},
        {t:"320 units, because 200 × 1.6 = 320", ok:true, why:"The computers use 200 of the 320 units. The other 120 go to cooling, losses and lights."},
        {t:"360 units, because 200 + 160 = 360", why:"You added the computers’ part twice. The 1.6 already includes it."}
      ]
    },
    {
      id:"t6u3-q11",
      lesson:"t6u3-l2",
      level:3,
      q:"In a heat wave, a school’s server room is at 24°C at 10 a.m., 27°C at 11 and 31°C at noon. The room usually stays at 20°C. Nothing has failed. What is the wisest choice at noon?",
      options:[
        {
          t:"Wait, because every system still works",
          why:"The room is getting hotter every hour, so waiting only leaves less time to act."
        },
        {
          t:"Switch off the least important systems now",
          ok:true,
          why:"Fewer running machines make less heat. If the school switches off the least important ones in a planned order, the important ones may survive the afternoon."
        },
        {t:"Restart all the servers so that they cool down", why:"A restart makes the servers work harder for a while, and the heat stays in the room."},
        {t:"Close the door and the vents to keep the hot air out", why:"The heat comes from the servers inside, so the room would get even hotter."}
      ]
    },
    {
      id:"t6u3-q12",
      lesson:"t6u3-l2",
      level:3,
      q:"A company’s two data centers are 5 km apart, with separate power lines and their own generators. Which event could still stop both?",
      options:[
        {t:"A failed cooling unit at one site", why:"A failed cooling unit only affects one site, so the other can take over."},
        {t:"A worker who unplugs a cabinet", why:"The worker only stops one cabinet in one building."},
        {t:"A flood that covers the whole district", ok:true, why:"The two sites have separate power, but they’re only 5 km apart. A large flood can reach both."},
        {t:"A cut in one of the two power lines", why:"Each site has its own line and its own generator, so both can keep running."}
      ]
    },
    {
      id:"t6u3-q13",
      lesson:"t6u3-l3",
      level:1,
      q:"You rent a server from a cloud provider. What is still your job?",
      options:[
        {t:"Replacing disks that fail", why:"The disks are part of the hardware that you rent, so the provider replaces them."},
        {t:"Cooling the room", why:"The provider runs the building, and that includes the cooling."},
        {t:"Deciding who may sign in", ok:true, why:"Accounts, data and settings are the customer’s job, so you decide who may sign in."},
        {t:"Paying for the building’s electricity", why:"Your rent already covers the electricity for the building."}
      ]
    },
    {
      id:"t6u3-q14",
      lesson:"t6u3-l3",
      level:1,
      q:"Which need is the best fit for renting?",
      options:[
        {t:"Forty extra servers for a three-day event", ok:true, why:"You only need these servers for three days, and you can give them back on day four."},
        {t:"One server that does the same small job for ten years", why:"If you need one server for ten years, it may be cheaper to own it."},
        {t:"A machine that must work without any internet", why:"You can only reach a rented server over the internet."},
        {t:"A large steady load, with a team of server specialists", why:"With a steady load and its own specialists, a company may do better with servers that it owns."}
      ]
    },
    {
      id:"t6u3-q15",
      lesson:"t6u3-l3",
      level:2,
      q:"A server costs $2,400 to buy and $20 a month to run. A similar one costs $80 a month to rent. After how many months have you paid the same for both? (Leave out staff time.)",
      options:[
        {t:"24 months", why:"After 24 months, you’ve paid $2,880 to buy and only $1,920 to rent."},
        {t:"30 months", why:"You divided 2,400 by 80 and left out the $20 a month for the bought server."},
        {t:"40 months", ok:true, why:"Renting costs $60 more each month, so it takes 2,400 ÷ 60 = 40 months to catch up with the price of the server."},
        {t:"120 months", why:"You divided 2,400 by 20. Compare the two monthly costs first."}
      ]
    },
    {
      id:"t6u3-q16",
      lesson:"t6u3-l3",
      level:2,
      q:"A company compares buying with renting and writes “staff time: $0” for both. Why is this a problem?",
      options:[
        {
          t:"Staff time is always the largest cost of a server",
          why:"Staff time often matters, but it isn’t always the largest cost. For large systems, the machines may cost more."
        },
        {t:"The two choices need different amounts of care", ok:true, why:"One choice may need many more hours than the other, and those hours can change which one is cheaper."},
        {t:"The cloud provider will send a bill for those hours", why:"The provider charges for its services. It doesn’t send a bill for your own team’s hours."},
        {t:"A table with a zero in it can’t be added up correctly", why:"You can add a zero without any problem. The trouble is that it isn’t true."}
      ]
    },
    {
      id:"t6u3-q17",
      lesson:"t6u3-l3",
      level:3,
      q:"A school rents ten servers all year for a site that is busy for one week in September. The bill is high. What should it try first?",
      options:[
        {t:"Buy ten servers, because renting has been too expensive", why:"The school would own ten machines that have almost nothing to do for 51 weeks."},
        {t:"Move to another provider that has lower prices", why:"The school would pay a little less, but it would still rent servers that it doesn’t need."},
        {t:"Close the site from October to August each year", why:"People still need the site in those months. It just needs fewer servers."},
        {
          t:"Rent two servers all year and add eight for that week",
          ok:true,
          why:"The school only needs ten servers for one week. Renting saves money when you give back what you don’t need."
        }
      ]
    },
    {
      id:"t6u3-q18",
      lesson:"t6u3-l3",
      level:3,
      q:"A charity wants to move its member records to a new online service. It is cheap and easy to use, but it can’t export the records. What is the best advice?",
      options:[
        {
          t:"Go ahead, because the low price makes up for the risk",
          why:"If the price rises or the service closes, the charity can’t take its member records with it."
        },
        {
          t:"Go ahead, and make screenshots of the records every year",
          why:"The charity would have hundreds of screenshots, and it couldn’t load them into another program."
        },
        {t:"Look for a service with an export, or ask for one in writing first", ok:true, why:"With an export, the charity can take its records to another service later. It should check this before it moves."},
        {t:"Keep the records on paper until every service is free to leave", why:"The charity would give up a useful tool, and many online services do offer an export."}
      ]
    },
    {
      id:"t6u3-q19",
      lesson:"t6u3-l4",
      level:1,
      q:"What is a single point of failure?",
      options:[
        {t:"A server that has failed once and was repaired", why:"The phrase is about how a system is built. It doesn’t matter whether a part has failed before."},
        {t:"One part whose failure stops the whole service", ok:true, why:"If this one part fails, the whole service stops, because no spare can take over."},
        {t:"The moment when an outage starts", why:"Here, “point” means a part of the system. It doesn’t mean a time."},
        {t:"A mistake that only one person knows about", why:"A person can be a single point of failure too, but the phrase doesn’t mean a secret mistake."}
      ]
    },
    {
      id:"t6u3-q20",
      lesson:"t6u3-l4",
      level:1,
      q:"A cloud company divides a region into zones. Why?",
      options:[
        {t:"To charge different prices to people in each language", why:"Zones have nothing to do with language."},
        {t:"To keep old and new computers apart", why:"Old and new computers can be in any zone."},
        {t:"So that a local failure, such as a power cut, stays in one zone", ok:true, why:"Each zone has its own power and cooling, so the others can keep working."},
        {t:"So that customers’ data can never be copied", why:"Zones make it easier to keep a second copy of the data."}
      ]
    },
    {
      id:"t6u3-q21",
      lesson:"t6u3-l4",
      level:2,
      q:"A service was down for 14.4 hours in a 30-day month. What was its uptime?",
      options:[
        {t:"99.9%", why:"With 99.9% uptime, the service would be down for only about 43 minutes."},
        {t:"99%", why:"With 99% uptime, the service would be down for 7.2 hours."},
        {t:"98%", ok:true, why:"A 30-day month has 720 hours, and 14.4 ÷ 720 = 2%. The service was down for 2% of the time."},
        {t:"85.6%", why:"You took 14.4 away from 100, but 14.4 is a number of hours. Divide it by 720 first."}
      ]
    },
    {
      id:"t6u3-q22",
      lesson:"t6u3-l4",
      level:2,
      q:"Two servers do the same job, and one can take over from the other. Each is down 2% of the time, for unrelated reasons. How often are both down together?",
      options:[
        {t:"0.04% of the time", ok:true, why:"Multiply the two chances: 0.02 × 0.02 = 0.0004, and that’s 0.04%."},
        {t:"4% of the time", why:"You added the two. That would be right if you needed both servers to work."},
        {t:"2% of the time", why:"One server alone is down 2% of the time. The question asks about both together."},
        {t:"1% of the time", why:"You divided by two, but you need to multiply the two chances."}
      ]
    },
    {
      id:"t6u3-q23",
      lesson:"t6u3-l4",
      level:3,
      q:"A museum has servers in two zones, and it tests the failover every year. Its whole site still went down when an expired password locked the one admin account. What does this show?",
      options:[
        {t:"Two zones were a waste of money for a small museum", why:"Two zones protect the museum against fire and power cuts. This was another kind of failure."},
        {t:"The failover test was done badly", why:"The test may have been fine. It just didn’t cover the admin account."},
        {t:"The museum needs a third zone", why:"A third zone would depend on the same admin account."},
        {
          t:"The two zones shared a weak point: the account",
          ok:true,
          why:"Both zones needed the same admin account. Look for everything that your copies share, including people and passwords."
        }
      ]
    },
    {
      id:"t6u3-q24",
      lesson:"t6u3-l4",
      level:3,
      q:"A town library’s site gives opening hours. An offer promises 99.99% uptime for four times today’s price. Today’s service has 99.9%. What is the best reply?",
      options:[
        {t:"Yes, because more uptime is always better value", why:"The library would pay four times as much to save about eight hours a year."},
        {t:"No: a few hours offline a year do little harm here", ok:true, why:"If people can’t see the opening hours for a few hours a year, it does little harm. Four times the price is too much for that."},
        {t:"Yes, because 99.9% means the site is down one day in ten", why:"With 99.9%, the site is down for less than nine hours in a whole year."},
        {t:"No, because no company can measure 99.99%", why:"A company can measure 99.99%. It means about 53 minutes of downtime in a year."}
      ]
    },
    {
      id:"t6u3-q25",
      lesson:"t6u3-l5",
      level:1,
      q:"What does the recovery point tell you?",
      options:[
        {t:"The place where the backup is stored", why:"The recovery point is about time. It doesn’t tell you where the backup is."},
        {t:"How long the repair will take", why:"The time that the repair takes is called the recovery time."},
        {t:"How much recent work you could lose", ok:true, why:"If you copy often, you can only lose a little work. The recovery point tells you how much."},
        {t:"Which files are the most important", why:"A list of the most important files is useful, but “recovery point” means something else."}
      ]
    },
    {
      id:"t6u3-q26",
      lesson:"t6u3-l5",
      level:1,
      q:"What is the best evidence that a backup works?",
      options:[
        {t:"A report that says “0 errors” every day", why:"The report shows that the job ran. It doesn’t show that the files can be used."},
        {t:"Files that someone has restored and opened", ok:true, why:"You only know that the data comes back when someone has restored it and opened the files."},
        {t:"A contract that promises daily backups", why:"A contract may help you in court, but it doesn’t bring your files back."},
        {t:"A large amount of data in the backup storage", why:"The storage may be full of the wrong files, because they take up space too."}
      ]
    },
    {
      id:"t6u3-q27",
      lesson:"t6u3-l5",
      level:2,
      q:"A sports club’s membership list is copied every Sunday night. On Friday at noon, the list is lost. About how much work is gone?",
      options:[
        {t:"Two days, because the next copy is on Sunday night", why:"You counted to the next copy, but it can’t bring anything back. Count back to the last one."},
        {t:"One week, because the copy is weekly", why:"The club would lose a whole week in the worst case, just before the next copy. This happened on Friday."},
        {t:"Four and a half days, since Sunday night", ok:true, why:"The last copy is from Sunday night. The club loses the work from Monday to Thursday and from Friday morning."},
        {t:"Nothing, because the club has a backup", why:"The backup helps, but it’s from Sunday night. Everything that changed after that is missing."}
      ]
    },
    {
      id:"t6u3-q28",
      lesson:"t6u3-l5",
      level:2,
      q:"A database has a live copy in another building. What does it protect against?",
      options:[
        {t:"A failed disk in the main building", ok:true, why:"The live copy has the same data, so it can take over when the disk fails."},
        {t:"A wrong update that changes every price", why:"The wrong prices are copied to the other building within seconds."},
        {t:"Someone who deletes old records by mistake", why:"The deleted records disappear from the live copy too."},
        {t:"Ransomware that locks the files", why:"The live copy repeats every change, so it gets the locked files as well."}
      ]
    },
    {
      id:"t6u3-q29",
      lesson:"t6u3-l5",
      level:3,
      q:"A theater restores its ticket data in a test. Everything opens, but it takes 11 hours. The director had promised, “We can sell tickets again within three hours.” What should happen next?",
      options:[
        {t:"Nothing, because all the data came back", why:"The data is safe, but the theater can’t keep the director’s promise of three hours."},
        {
          t:"Compare a faster way to restore with a new promise",
          ok:true,
          why:"The director promised three hours, but the restore takes 11. The theater can restore faster, change the promise, or do some of both."
        },
        {t:"Copy the data every hour instead of once every night", why:"The theater would lose less work, but the restore wouldn’t get any faster."},
        {t:"Repeat the test until it takes three hours", why:"Practice may save some time, but probably not eight hours."}
      ]
    },
    {
      id:"t6u3-q30",
      lesson:"t6u3-l5",
      level:3,
      q:"An attacker gets a company’s admin password on Friday and deletes the servers and three backups in the same cloud account. What would have helped the most?",
      options:[
        {t:"A fourth backup in the same account", why:"The attacker would have deleted the fourth backup with the same password."},
        {t:"Backups every hour in place of every day", why:"If all the copies are in the same place, an attacker can delete more of them just as easily."},
        {t:"A report that lists all the backups each morning", why:"The report would only tell the company on Saturday that the backups were gone."},
        {t:"One copy that no admin can delete for 30 days", ok:true, why:"Even an attacker with a stolen admin account can’t delete this copy."}
      ]
    },
    {
      id:"t6u3-q31",
      lesson:"t6u3-l6",
      level:1,
      q:"What is packed in a software container?",
      options:[
        {t:"A whole computer with its own operating system", why:"A whole computer with its own operating system is a virtual machine. A container shares the operating system."},
        {t:"All the data that customers have uploaded", why:"Keep customers’ data outside the container, because containers are replaced."},
        {t:"An app and the parts that it needs to run", ok:true, why:"The app brings along the parts that it needs, so it works the same way on different machines."},
        {t:"The backup copies of a server’s disks", why:"A backup is a copy for emergencies. A container is a running app."}
      ]
    },
    {
      id:"t6u3-q32",
      lesson:"t6u3-l6",
      level:1,
      q:"What does “serverless” mean for the customer?",
      options:[
        {t:"The provider runs the servers, and you pay when your code runs", ok:true, why:"There are still servers, but the provider manages them for you."},
        {t:"The app runs without servers, only on the user’s phone", why:"The code runs on the provider’s servers, not on the user’s phone."},
        {t:"You buy your servers, and the provider repairs them", why:"With serverless, you don’t own any servers."},
        {t:"The service can’t fail, because no server is involved", why:"Your code still runs on servers, and they can fail."}
      ]
    },
    {
      id:"t6u3-q33",
      lesson:"t6u3-l6",
      level:2,
      q:"A program must always run in five copies. One copy crashes at night. What does an orchestration program do?",
      options:[
        {t:"It sends the crashed copy to a developer for repair", why:"An orchestration program doesn’t repair crashed copies. It replaces them."},
        {t:"It waits until morning and asks how many copies you want", why:"You’ve already told the program that you want five copies, so it doesn’t need to ask."},
        {t:"It closes the other four, so that all copies are the same", why:"If the other four closed too, a small problem would become an outage."},
        {t:"It starts a new copy, so that there are five again", ok:true, why:"You tell the program that you want five copies, and it makes sure there are always five."}
      ]
    },
    {
      id:"t6u3-q34",
      lesson:"t6u3-l6",
      level:2,
      q:"A function costs $0.001 for each run. A server that could do the same job costs $40 a month. From how many runs a month is the server cheaper?",
      options:[
        {t:"More than 4,000", why:"For 4,000 runs, the function costs only $4."},
        {t:"More than 40,000", ok:true, why:"The function costs as much as the server after 40 ÷ 0.001 = 40,000 runs."},
        {t:"More than 400,000", why:"For 400,000 runs, the function would cost $400. The server is cheaper long before this."},
        {t:"Never. A function is always cheaper", why:"If a function runs all the time, the small amounts add up."}
      ]
    },
    {
      id:"t6u3-q35",
      lesson:"t6u3-l6",
      level:3,
      q:"A two-person flower shop reads that a famous video service uses containers and orchestration on thousands of machines. The owners want the same for their simple website. What is the best advice?",
      options:[
        {
          t:"Do it, because the shop will be ready if it becomes famous",
          why:"The owners would pay for a complicated system every month, but the shop may never become famous."
        },
        {t:"Do it, but with only one container, to keep it simple", why:"The owners would still have to learn and run the whole system."},
        {t:"Buy a server, because containers are only for video", why:"Containers are good for many kinds of apps, not only video. But somebody has to look after them."},
        {t:"Use a finished website service, because nobody there can run such a system", ok:true, why:"The shop has two people and a simple website. A finished service means they don’t have to look after a complicated system."}
      ]
    },
    {
      id:"t6u3-q36",
      lesson:"t6u3-l6",
      level:3,
      q:"A camera on a bridge must warn drivers within half a second when a car stops. The internet line there often fails. Which design fits best?",
      options:[
        {
          t:"Send all the video to a distant region, where computers are stronger",
          why:"The distance adds delay, and the warnings stop when the internet line fails."
        },
        {t:"Store the video and check it once a day, to save money", why:"Drivers need the warning right away. A day later, it helps nobody."},
        {
          t:"Do the recognition in the camera itself, and send only short reports",
          ok:true,
          why:"The camera can warn drivers without the internet line. This is called edge computing, because the work is done close to where it’s needed."
        },
        {t:"Use a serverless function in the cloud, because it runs only when needed", why:"The function still needs the internet line, and it often fails."}
      ]
    },
    {
      id:"t6u3-q37",
      lesson:"t6u3-l7",
      level:1,
      q:"What is an egress fee?",
      options:[
        {t:"A fee for opening an account", why:"“Egress” means “way out,” so it has nothing to do with opening an account."},
        {t:"A charge for data that leaves the provider", ok:true, why:"Egress is data that leaves the provider. The fee can get large if you have a popular video or move to another provider."},
        {t:"A fine for paying the monthly bill much too late", why:"An egress fee depends on data. It doesn’t depend on when you pay."},
        {t:"A charge for each person who signs in", why:"Some services do charge for each person, but that fee has another name."}
      ]
    },
    {
      id:"t6u3-q38",
      lesson:"t6u3-l7",
      level:1,
      q:"A line on a cloud bill says “720 hours.” What does it tell you?",
      options:[
        {t:"People used the server for 720 hours", why:"The bill counts the hours when the server was on. Perhaps nobody used it."},
        {t:"The server was repaired for 720 hours", why:"This line doesn’t tell you anything about repairs."},
        {t:"The server has 720 hours left", why:"A rented server doesn’t have a limit like this."},
        {t:"The server was switched on for 30 full days", ok:true, why:"A server that stays on day and night for 30 days runs for 24 × 30 = 720 hours."}
      ]
    },
    {
      id:"t6u3-q39",
      lesson:"t6u3-l7",
      level:2,
      q:"A bill has these lines: server $40, storage $300, data out $12, support $20. The team has one hour to reduce the cost. Where should it start?",
      options:[
        {t:"With the data, because data is the usual surprise", why:"The data costs only $12. Even if the team cut it to zero, the bill would hardly change."},
        {t:"With support, because it is the easiest to cancel", why:"Support is easy to cancel, but it’s only $20, and the team may need it."},
        {t:"With the storage, because it is most of the bill", ok:true, why:"Storage is 300 of the 372 dollars. The team should ask what is stored, and for how long."},
        {t:"With every line equally, to be fair", why:"The team has only one hour, so it should start with the largest cost."}
      ]
    },
    {
      id:"t6u3-q40",
      lesson:"t6u3-l7",
      level:2,
      q:"A band puts a 0.5 GB video on its site. It is watched 1,000 times in a month. Data out costs $0.10 per GB, with nothing free. What does the video cost?",
      options:[
        {t:"$5", why:"Check the decimal point: 500 × 0.10 = 50."},
        {t:"$50", ok:true, why:"The views add up to 1,000 × 0.5 = 500 GB, and they cost 500 × 0.10 = $50."},
        {t:"$100", why:"You used 1 GB for each view, but the video has only half of that."},
        {t:"$500", why:"You found the number of GB. Now multiply it by the price."}
      ]
    },
    {
      id:"t6u3-q41",
      lesson:"t6u3-l7",
      level:3,
      q:"A new manager sees a server called “old-2” on the bill. It costs $90 a month, and no one in the office knows it. What is the best next step?",
      options:[
        {t:"Delete it now, because nobody knows what it does", why:"The people in the office don’t know what it does, but it could still run the alarm or the payroll."},
        {t:"Keep paying, because it may be important", why:"If nobody finds out what the server does, the company will pay for it forever."},
        {
          t:"Look for its creator, then switch it off for a week before deleting it",
          ok:true,
          why:"The manager can undo each step until the last one. After a week with the server off, it’s much safer to delete it."
        },
        {t:"Move it to a cheaper provider first", why:"Moving the server is a lot of work, and it may be useless."}
      ]
    },
    {
      id:"t6u3-q42",
      lesson:"t6u3-l7",
      level:3,
      q:"A company’s spending rule says, “Anything above $1,000 needs approval.” Its cloud bill grew from $200 to $900 in a year, and nobody noticed. What is the best change?",
      options:[
        {
          t:"Ask everyone in the company to be more careful from now on",
          why:"People will try to remember, but sooner or later somebody will forget a server again."
        },
        {t:"Lower the limit to $0, so that all payments are stopped", why:"People would approve everything without reading it, or work would stop."},
        {t:"Wait until the bill passes $1,000, because then the rule works", why:"The company would lose a lot of money before then. It should already react when the bill grows this fast."},
        {t:"Add an alert for a sudden rise, and send it to two people", ok:true, why:"The rule only checks how large a payment is. An alert can also notice that the bill is growing."}
      ]
    },
    {
      id:"t6u3-q43",
      lesson:"t6u3-l8",
      level:1,
      q:"What is the best use of a provider’s status page?",
      options:[
        {t:"To repair the service yourself", why:"The status page only gives you information. The provider does the repair."},
        {t:"To see whether the provider already reports a problem", ok:true, why:"The status page can tell you if the provider knows about the problem. It can be late, so use your own checks too."},
        {t:"To ask for your money back", why:"For your money back, look at your contract and ask the support team."},
        {t:"To check whether your own internet line works", why:"If the page opens, your line does work, but any other website would show you that too."}
      ]
    },
    {
      id:"t6u3-q44",
      lesson:"t6u3-l8",
      level:1,
      q:"In October 2025, one address at a large cloud provider became empty. Why did many apps fail?",
      options:[
        {t:"Their servers had lost electricity", why:"The servers still had power."},
        {t:"Attackers had stolen their passwords", why:"It wasn’t an attack. Two automatic programs had collided."},
        {t:"Computers couldn’t find a service that the apps depended on", ok:true, why:"The service was running, but the computers couldn’t reach it without its address."},
        {t:"Too many people had opened the apps at once", why:"The outage didn’t start because of the number of users."}
      ]
    },
    {
      id:"t6u3-q45",
      lesson:"t6u3-l8",
      level:2,
      q:"A teacher can’t open the grades program. Her coworker at the next desk can. Both use the same Wi-Fi. Where is the fault, most likely?",
      options:[
        {t:"At the company that makes the grades program", why:"If the fault were at the company, the program would fail for the coworker too."},
        {t:"In the school’s internet line", why:"The coworker uses the same internet line and has no problem."},
        {t:"In the Wi-Fi of the whole building", why:"The coworker’s computer is on the same Wi-Fi, and it works."},
        {t:"In the teacher’s computer or her account", ok:true, why:"They both use the same program, line and Wi-Fi. Only the computer and the account are different."}
      ]
    },
    {
      id:"t6u3-q46",
      lesson:"t6u3-l8",
      level:2,
      q:"Your supplier’s service has been down for an hour. What is the best sentence for your customers?",
      options:[
        {t:"“It will be working again in 20 minutes at the latest.”", why:"You don’t control the repair, so you can’t promise a time."},
        {t:"“We’ll write again at 3 p.m., with or without news.”", ok:true, why:"You decide when you write again, so you can keep this promise."},
        {t:"“There is nothing we can tell you at the moment.”", why:"Tell people at least what happens next and when."},
        {t:"“A dependency in our vendor’s region is degraded.”", why:"Most customers won’t understand this sentence, and it doesn’t help them."}
      ]
    },
    {
      id:"t6u3-q47",
      lesson:"t6u3-l8",
      level:3,
      q:"A provider reports at 9 a.m., “The cause is fixed.” At 10 a.m., your service is still very slow. What is the most likely reason?",
      options:[
        {t:"The provider’s message was false", why:"The message may be true. The provider can fix the cause and still need more time to recover."},
        {t:"Your own network has failed at the same time", why:"Your own network could have failed too, but that’s unlikely. Check it only if other sites are slow as well."},
        {t:"The work that waited is now being done", ok:true, why:"A lot of work waited during the outage, and the service has to get through it first."},
        {t:"The service has lost all its data", why:"The service is slow, but it still answers. That doesn’t mean its data is gone."}
      ]
    },
    {
      id:"t6u3-q48",
      lesson:"t6u3-l8",
      level:3,
      q:"A clinic uses three companies: for appointments, phone calls and payments. In one outage, all three fail together. What should the clinic learn?",
      options:[
        {t:"That the three companies are badly run", why:"The companies may be good. They could all depend on the same supplier."},
        {
          t:"That the three may share a provider, so it should ask each one where it runs",
          ok:true,
          why:"The clinic has three contracts, but all three services may run at the same provider. It should ask each company."
        },
        {t:"That it should buy all three services from one company", why:"If one company ran all three services, they would certainly share their weak points."},
        {t:"That it should go back to paper for everything", why:"It’s good to have a paper plan for one day. If the clinic used paper every day, it would create other risks."}
      ]
    }
  ]
});
