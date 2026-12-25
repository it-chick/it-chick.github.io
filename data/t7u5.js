/* Technology and Society · Unit 5 · Surveillance, privacy and power */
ICA.addUnit({
  id:"t7u5",
  track:"t7",
  n:5,
  title:"Surveillance, privacy and power",
  icon:"👁️",
  blurb:"Who watches whom, why, and who can say no? You look at real cases from schools, streets, homes and governments, compare ideas of privacy and laws from several regions, and learn to state each side fairly. At the end, you write a camera policy for a town.",
  goals:[
    "Tell watching, recording and predicting apart, and ask five questions about any system that watches people",
    "Read figures about face recognition, including wrong alerts in a large crowd",
    "Present the strongest arguments for and against wide surveillance powers, with dated facts",
    "Compare privacy norms and data protection laws without stereotypes",
    "Write a camera policy that both supporters and opponents could understand and check"
  ],
  read:[
    {
      book:"ospol",
      where:"Chapter 4, Section 4.3 “The Right to Privacy, Self-Determination, and the Freedom of Ideas”",
      note:"Privacy as a liberty, with examples from several constitutions."
    },
    {book:"soc", where:"Chapter 8, Section 8.1 “Technology Today”", note:"Includes a part on online privacy, security and control."}
  ],
  lessons:[
    {
      id:"t7u5-l1",
      title:"Watching, recording and predicting",
      minutes:55,
      hook:{
        q:"In January 2018, people noticed something strange on a public map made by a fitness app. What did the map show, without anyone planning it?",
        options:["Where people had hidden stolen bicycles", "The names of everyone who ran at night", "The outlines of military bases", "Which runners were ill"],
        answer:2,
        reveal:"**The outlines of military bases.** The app, Strava, had published a world map of its users’ exercise routes. In some remote areas, almost the only people running with a tracker were soldiers, so their jogging paths drew the shape of the base. The map showed no names. This lesson looks at how small, harmless records turn into something new when they are put together."
      },
      goals:[
        "Tell watching, recording and predicting apart in a real situation",
        "Explain why records that are harmless alone can reveal a lot together",
        "Give evidence for benefits and for harms of being watched",
        "Ask five questions about any system that watches people"
      ],
      learn:[
        {
          h:"A map of morning runs",
          body:[
            {lead:"Strava is an app that records walks, runs and bicycle rides. Its “heat map” drew millions of these routes as glowing lines."},
            "In big cities the whole map glowed. In deserts and war zones it was dark, except for a few bright shapes. In January 2018, analysts and journalists saw that some of these shapes were military sites. The Pentagon said it would review its rules about devices that share location.",
            "Nobody had broken into anything. Each user had simply recorded a run. The company had combined the runs and left out the names. The secret appeared only when all the runs were on one map. This is called the [[tas-aggregation|aggregation effect]]: many small facts, put together, say something that no single fact says.",
            "It’s a good place to start, because the word “surveillance” often makes us think of one person watching another. Much of it today is closer to this map: records, collected for an ordinary reason, that turn out to say more than anyone expected."
          ]
        },
        {
          h:"Three different things",
          body:[
            "People often use “surveillance” for everything from a guard at a door to a computer score. It helps to separate three steps.",
            {
              table:[
                ["Step", "What happens", "What stays afterward"],
                ["**Watching**", "Someone or something looks, now", "Almost nothing, apart from a memory"],
                ["**Recording**", "The information is saved", "A file that can be searched, copied, shared or stolen"],
                ["**Predicting**", "Records are used to guess something new about you", "A guess that others may treat as a fact"]
              ]
            },
            "Think of a shop. A guard who looks around is watching. A camera that saves 30 days of video is recording. Software that marks some customers as “likely to steal” is predicting. The room is the same, but each step raises new questions.",
            {
              fig:"<svg viewBox=\"0 0 340 326\"><defs><marker id=\"t7u5m1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-sage\" x=\"20\" y=\"8\" width=\"300\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"34\" text-anchor=\"middle\">Watching</text><text class=\"s\" x=\"170\" y=\"50\" text-anchor=\"middle\">“Someone is at the door.”</text><path class=\"d-ink\" d=\"M170 68 L170 88\" stroke-width=\"2\" marker-end=\"url(#t7u5m1)\"/><rect class=\"d-gold\" x=\"20\" y=\"92\" width=\"300\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"118\" text-anchor=\"middle\">Recording</text><text class=\"s\" x=\"170\" y=\"134\" text-anchor=\"middle\">“This person came at 9:02 on 14 days.”</text><path class=\"d-ink\" d=\"M170 152 L170 172\" stroke-width=\"2\" marker-end=\"url(#t7u5m1)\"/><rect class=\"d-lup\" x=\"20\" y=\"176\" width=\"300\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"202\" text-anchor=\"middle\">Predicting</text><text class=\"s\" x=\"170\" y=\"218\" text-anchor=\"middle\">“This person probably works nights.”</text><path class=\"d-ink\" d=\"M170 236 L170 256\" stroke-width=\"2\" marker-end=\"url(#t7u5m1)\"/><rect class=\"d-rose\" x=\"20\" y=\"260\" width=\"300\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"286\" text-anchor=\"middle\">Acting on the guess</text><text class=\"s\" x=\"170\" y=\"302\" text-anchor=\"middle\">an offer, a visit, a refusal</text></svg>",
              alt:"Four boxes from top to bottom. Watching: someone is at the door. Recording: this person came at 9:02 on 14 days. Predicting: this person probably works nights. Acting on the guess: an offer, a visit or a refusal.",
              cap:"Each step down needs the one above it. The person at the door may only notice the last one."
            },
            "Notice that the prediction could be wrong. The visitor may be a nurse, a baker or someone feeding a neighbor’s cat. A recording can be checked against what happened. A prediction about you is harder to check, especially if you don’t know that it exists."
          ]
        },
        {
          h:"Your turn 1: which step is it?",
          body:[
            {h:"Your turn 1"},
            "Here are four situations. For each one, write **W** (watching), **R** (recording) or **P** (predicting). If you see more than one, write the last step that happens.",
            {
              ol:[
                "A lifeguard looks at the swimmers in a pool.",
                "A bus company saves the time and place of every tap of a travel card.",
                "A bank’s system marks a card payment as “probably not made by the owner.”",
                "A smart doorbell saves a video each time someone walks past."
              ]
            },
            "Then choose one and write what could go wrong at that step."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Situation", "Step", "Why"],
                ["Lifeguard", "W", "Looking, with nothing saved"],
                ["Travel card", "R", "A searchable history of trips"],
                ["Bank warning", "P", "A guess, based on earlier payments"],
                ["Doorbell", "R", "Video files of anyone who passes"]
              ]
            },
            "Many answers are possible for what could go wrong. The travel history could be shared with someone who shouldn’t have it. The bank could block a real payment when you are far from home. Notice that the lifeguard and the bank are watching **for** you. Being watched isn’t always bad news."
          ]
        },
        {
          h:"What a few clicks can say",
          body:[
            "In 2013, three researchers published a study in the journal *PNAS*. Tens of thousands of volunteers had shared their Facebook “likes” and filled in questionnaires. The researchers built a model that guessed private facts about each person from the likes alone. These included political views, religion and personality.",
            "It didn’t work equally well for everything. Some guesses, such as gender, were right very often. Others, such as personality, were much weaker. And the volunteers weren’t a sample of all people. But the study made a point that still matters: **you can reveal something without ever saying it.** A guess like this is called an [[tas-inferred-data|inferred]] fact.",
            "This changes an old piece of advice. “Don’t post private things” is still sensible, and Digital Foundations shows you how to check your settings ({{privacy-policies}}). But it can’t protect you completely, because some information is guessed about you, even if you never give it. That’s one reason why many people think rules for the companies and offices that hold the data matter as much as personal care ({{tracking-data-brokers}})."
          ]
        },
        {
          h:"Does being watched change us?",
          body:[
            "In June 2013, newspapers began to publish secret documents about US surveillance (Lesson 4). A legal scholar, Jonathon Penney, later looked at Wikipedia. He compared visits to articles about terrorism before and after the news. In his 2016 paper, visits fell sharply after June 2013, and he argued that the drop lasted.",
            "Reading an encyclopedia is legal. Penney’s explanation was a [[tas-chilling-effect|chilling effect]]: people avoid something lawful because they think someone may be watching and may get the wrong idea.",
            {
              tip:"Look at the limits, too. The study counted visits to pages. It didn’t ask people why they stayed away. News interest in terrorism also rises and falls for other reasons, and the author tried to allow for this by comparing other groups of articles."
            },
            "Sociologists have studied this idea for a long time, and Social Science Primers explains it with a famous prison design ({{surveillance-society}})."
          ]
        },
        {
          h:"Watching can also protect",
          body:[
            "It would be unfair to stop there. Some watching has good evidence behind it.",
            {
              list:[
                "**Speed cameras.** A Cochrane review, published in 2010, brought together studies from several countries. The studies consistently found fewer crashes and injuries near cameras. The reviewers also said that the quality of the studies was moderate at best.",
                "**Street cameras.** A review of 40 years of studies, published in 2019, found a modest fall in crime where cameras were used. The clearest effect was in parking lots. There was no clear effect on violent crime.",
                "**Disease reports.** Health workers count new cases of illness so that an outbreak is noticed early. For this purpose, they often need numbers and places, and no names."
              ]
            },
            "So “Is surveillance good or bad?” is too big a question. A camera in a parking lot and a score that follows you for years have little in common, except the word."
          ]
        },
        {
          h:"Five questions to carry with you",
          body:[
            "You will use these questions in every lesson of this unit, and in Lesson 7 you will write a camera policy with them.",
            {
              ol:[
                "**Who** is watching, and who is watched?",
                "**What for?** Can they say it in one sentence?",
                "**What is kept,** and for how long?",
                "**What is guessed** from it, and what happens to me then?",
                "**Who can say no,** complain or check?"
              ]
            },
            {
              ex:"**Who?** A bus company watches passengers. **What for?** To plan routes. **What is kept?** Card number, stop and time, for two years. **What is guessed?** Which lines are full. **Who can say no?** Passengers can buy a paper ticket, but it costs more.",
              label:"Example: a travel card (imagine a city that uses one)"
            },
            "The answers don’t give you a final judgment. They show you where the discussion should start. Here, a careful passenger might ask why planning routes needs card numbers, and why two years."
          ]
        },
        {
          h:"Your turn 2: ask the five questions",
          body:[
            {h:"Your turn 2"},
            "Imagine a gym that opens its door with a fingerprint reader. The manager says it’s quicker than cards and stops members from sharing one membership. Fingerprints are kept “as long as needed.” A small sign says so.",
            "Write one short answer or one follow-up question for each of the five questions."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"1. The gym watches its members. Does the company that made the reader also get the data?\n2. Quick entry and no sharing of memberships.\n3. Fingerprints, and probably entry times. “As long as needed” has no end. Are they deleted when I leave?\n4. Perhaps how often I come. Is this used to sell me anything?\n5. Is there a card for people who prefer it? Who can I complain to?",
              label:"Model answer"
            },
            "A strong answer notices two things. The purpose is clear, but the time limit isn’t. And a stolen card can be replaced, but you can’t change your fingerprints. You may still decide that the gym’s idea is fine. You’d decide with better information.",
            {key:"Ask who, what for, what is kept, what is guessed, and who can say no."}
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to notice"],
                ["A store’s loyalty card", "The discount is the visible part. The list of what you buy is the recording"],
                ["A “memories” feature on your phone", "Your own pictures, sorted by guesses about faces and places"],
                ["A work badge", "It opens doors. It may also save when you arrived"],
                ["A news story about “anonymous data”", "Ask whether a small group could still be recognized, as in the desert"]
              ]
            }
          ]
        },
        {
          h:"Common misunderstandings",
          body:[
            {
              table:[
                ["Misunderstanding", "Closer to the truth"],
                ["“There were no names, so nobody was affected.”", "The Strava map had no names, and it still pointed to places and groups."],
                ["“If I don’t post it, nobody can know it.”", "Some facts are guessed from other facts, and the guess can be right or wrong."],
                ["“Surveillance means spying.”", "It includes traffic counts and disease reports. The purpose, the records and the rules make the difference."],
                ["“A prediction is a kind of recording.”", "A recording says what happened. A prediction says what may be true."]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["tas-aggregation", "tas-inferred-data", "tas-chilling-effect", "surveillance-capitalism"]}]}
      ],
      try:[
        {
          id:"t7u5-l1-x1",
          after:0,
          type:"mcq",
          q:"Why did the fitness map reveal military bases when it showed no names?",
          options:[
            {
              t:"The app had secretly recorded which of its users were soldiers",
              why:"Nothing suggests that the app had a list of jobs. The pattern came from the places on the map."
            },
            {
              t:"The combined routes stood out where few others exercised",
              ok:true,
              why:"In a dark area, a few bright lines stand out. All the routes together showed something that no single run could show."
            },
            {t:"Hackers had broken into the app and published the routes", why:"Nobody broke in. The company published the map itself."},
            {t:"The bases had put their own addresses on the map", why:"The bases gave no addresses. Their shapes appeared because people ran there with trackers."}
          ]
        },
        {
          id:"t7u5-l1-x2",
          after:1,
          type:"sort",
          q:"Is this watching, recording or predicting?",
          buckets:["Watching", "Recording", "Predicting"],
          items:[
            {t:"A teacher looks around the room during a test", b:0, why:"The teacher sees the students, but nothing is saved."},
            {t:"A parking garage keeps photos of license plates for a month", b:1, why:"The garage saves the photos, so someone can search them later."},
            {
              t:"An online store shows baby clothes to someone it thinks is pregnant",
              b:2,
              why:"The store acts on a guess about something the customer never told it."
            },
            {t:"A neighbor waves when you leave for work", b:0, why:"The neighbor sees you, but there’s no file about it."},
            {t:"A phone saves a list of the places you visited", b:1, why:"The list is a history of where you’ve been."},
            {t:"An insurer’s system gives a driver a “likely to crash” score", b:2, why:"The score is about the future, so it can only be a guess."}
          ]
        },
        {
          id:"t7u5-l1-x3",
          after:4,
          type:"mcq",
          q:"What can you safely say about the 2013 study of Facebook likes?",
          options:[
            {
              t:"Computers can now read the private thoughts of anyone who clicks on pages",
              why:"The model made guesses, and some of them were wrong. That’s far from reading thoughts."
            },
            {
              t:"The volunteers had published their religion by mistake",
              why:"The model worked only from likes, which say nothing direct about religion."
            },
            {t:"Likes are the only online record that says anything about you", why:"The study tested only likes, but other records can be used to make guesses too."},
            {t:"A model could guess some private facts from likes, not all equally well", ok:true, why:"This sentence gives the result and also says that some guesses worked better than others."}
          ]
        },
        {
          id:"t7u5-l1-x4",
          after:5,
          type:"spot",
          q:"Imagine a student wrote this summary of the Wikipedia study. Tap the parts that go further than the study does.",
          ask:"goes too far",
          parts:[
            {t:"Visits to articles about terrorism fell after June 2013.", flag:false, why:"The study measured these visits, so the student can say this."},
            " ",
            {t:"The author sees this as a possible chilling effect.", flag:false, why:"The student says clearly that this is the author’s explanation."},
            " ",
            {t:"The readers told him that they were afraid of the police.", flag:true, why:"The study counted visits. It didn’t interview the readers."},
            " ",
            {t:"Reading these articles is legal.", flag:false, why:"Reading these articles is legal, and that’s why the drop is so interesting."},
            " ",
            {
              t:"This proves that nobody reads about terrorism anymore.",
              flag:true,
              why:"Visits fell, but they didn’t stop. One study of one website can’t show what everyone reads."
            }
          ]
        },
        {
          id:"t7u5-l1-x5",
          after:7,
          type:"match",
          q:"Match each fact with the question it helps to answer.",
          pairs:[
            ["The store deletes video after 72 hours", "What is kept?", "The 72 hours tell you how long the store keeps the video."],
            ["The cameras are there to stop theft from the storeroom", "What for?", "The sentence tells you the purpose of the cameras."],
            ["Customers with a high “risk” score are followed by a guard", "What is guessed?", "The “risk” score is only a guess about a customer, and then a guard acts on it."],
            ["You can write to the manager and get a reply within 14 days", "Who can say no, or complain?", "Customers learn how they can object, and when they’ll get a reply."]
          ]
        },
        {
          id:"t7u5-l1-x6",
          after:1,
          type:"number",
          q:"Imagine an app that saves your location once every 5 minutes. How many locations does it save in one full day?",
          answer:288,
          tol:0.5,
          unit:"locations",
          why:"A day has 24 × 60 = 1,440 minutes, and 1,440 ÷ 5 = **288** locations. In a year, that’s more than 100,000, so even a “small” record can say a lot about you.",
          wrongs:[
            {v:12, tol:0.5, why:"You found the number for one hour (60 ÷ 5). Multiply it by 24 hours."},
            {v:1440, tol:0.5, why:"You found the number of minutes in a day. The app saves one location every 5 minutes, so divide by 5."},
            {v:120, tol:0.5, why:"You multiplied 24 × 5. You need to know how many 5-minute steps there are in a day."}
          ],
          hint2:"First find the number of minutes in a day."
        },
        {
          id:"t7u5-l1-x7",
          type:"explain",
          q:"A friend says, “I don’t mind apps collecting my data. Each thing they know about me is so boring.” Explain the aggregation effect in a friendly way, with an example. You don’t need to change your friend’s mind.",
          size:"3–5 sentences",
          model:"You’re right that one record is usually boring. The interesting part is what happens when many records are put together. In 2018, a fitness app published a map of its users’ runs without names, and the paths showed the shape of military bases. In the same way, a year of bus trips could show where you work, who you visit and when you’re away. You may still be happy to share them, but it helps to think about the whole pile and not only about one trip.",
          points:[
            "Agrees that single records may be harmless",
            "Says that combined records can reveal something new",
            "Gives a clear example, real or everyday",
            "Leaves the decision to the friend"
          ]
        }
      ],
      apply:{
        intro:"Take a short walk, indoors or outdoors, and look for things that watch, record or predict. You don’t need to photograph anything, and please don’t photograph people.",
        tasks:[
          {
            t:"A list of five things that watch",
            how:[
              "Find five examples: a camera, a card reader, a counter at a door, an app on your phone, a sign-in book. Paper counts too.",
              "For each one, write W, R or P for the last step that you know about.",
              "Choose one and answer the five questions. Write “I don’t know” where you don’t know.",
              "Underline the “I don’t know” that matters most to you. That is your question for the owner of the system."
            ],
            write:"My five things… The one I chose… Who? What for? What is kept? What is guessed? Who can say no? The question I would ask…"
          }
        ],
        proof:"A list of five things, and one of them described with the five questions."
      },
      read:[
        {
          book:"soc",
          where:"Chapter 8, Section 8.1 “Technology Today”",
          note:"Read the part about online privacy, security and control. The examples are mostly from the United States."
        },
        {
          book:"camai",
          where:"Chapter 18 “Legal, Ethical, and Social Issues of AI and Law Enforcement in Europe”",
          note:"Advanced. It takes predictive policing as its example: the “predicting” step, used by the police."
        }
      ],
      sources:[
        {
          t:"NPR (January 29, 2018), Pentagon reviews GPS policies after soldiers’ Strava tracks are seemingly exposed",
          url:"https://www.npr.org/sections/thetwo-way/2018/01/29/581597949/pentagon-reviews-gps-data-after-soldiers-strava-tracks-are-seemingly-exposed"
        },
        {
          t:"Kosinski, Stillwell & Graepel (2013), Private traits and attributes are predictable from digital records of human behavior, PNAS",
          url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3625324"
        },
        {
          t:"Penney (2016), Chilling Effects: Online Surveillance and Wikipedia Use, Berkeley Technology Law Journal",
          url:"https://www.btlj.org/data/articles2016/vol31/31_1/0117_0182_Penney_ChillingEffects_WEB.pdf"
        },
        {t:"Cochrane review (2010), Speed cameras for the prevention of road traffic injuries and deaths", url:"https://pubmed.ncbi.nlm.nih.gov/20927736/"},
        {
          t:"Piza, Welsh, Farrington & Thomas (2019), CCTV surveillance for crime prevention: A 40-year systematic review with meta-analysis",
          url:"https://www.ojp.gov/ncjrs/virtual-library/abstracts/cctv-surveillance-crime-prevention-40-year-systematic-review-meta"
        }
      ]
    },
    {
      id:"t7u5-l2",
      title:"Watched at school and at home",
      minutes:55,
      hook:{
        q:"In February 2021, a university student in the US state of Ohio was about to take a chemistry test at home. What did the person supervising the test ask him to do first?",
        options:["Turn off his microphone", "Send a photo of his chemistry notes", "Move his camera around to show his bedroom", "Take the test at a police station"],
        answer:2,
        reveal:"**Show his bedroom.** Aaron Ogletree moved his camera around the room. The scan took less than a minute, and it was recorded. He went to court, and in 2022 a federal judge decided that the university’s room scans were an unreasonable search. This lesson is about watching in the places where we learn and live, by people who usually mean well."
      },
      goals:[
        "Explain the room-scan case, including what the judge did and didn’t decide",
        "Present the case for and against monitoring students, fairly",
        "Use four checks: need, choice, limits and honesty",
        "Write a short agreement about watching at home or at school"
      ],
      learn:[
        {
          h:"One minute of video",
          body:[
            {
              lead:"Because of the pandemic and his health, Ogletree had to take his Cleveland State University classes from home. He shared the house with his mother and two siblings, and his bedroom was the only suitable place for a test."
            },
            "On February 17, 2021, about two hours before a chemistry test, an email said that his surroundings would be checked. He replied that there were private papers in the room. At the start of the test, the supervisor asked him to show the room. He did.",
            "He then went to court. The US Constitution protects people from unreasonable searches by the government, and Cleveland State is a public university. In August 2022, the judge weighed both sides:",
            {
              table:[
                ["The university’s reasons", "The student’s reasons"],
                ["Exams must be fair. Someone could hide notes or a helper in the room", "A bedroom is one of the most private places there is"],
                ["The scan was short, and he controlled the camera", "He had no real alternative, and very little warning"],
                ["Room scans discourage cheating", "Rules were applied differently from teacher to teacher, and other students could see the scan"]
              ]
            },
            "The judge agreed that fair exams are a good reason. But the university had shown little evidence that room scans work, and it already had other tools. In this case, the student’s privacy weighed more."
          ]
        },
        {
          h:"What the ruling doesn’t say",
          body:[
            "It’s easy to turn a court case into a slogan. “Judge bans online exams” would be wrong. The judge looked at **these** facts: a home, an adult student, short notice, and rules that changed from class to class. Another court could decide differently. Private universities aren’t covered by the same part of the Constitution, and other countries have other laws.",
            "But one idea is useful in other places, too. The judge didn’t ask only “Is the goal good?” Almost every goal in this lesson is good. The next questions were “Does this work?” and “Is there a gentler way?”"
          ]
        },
        {
          h:"Schools around the world",
          body:[
            "Three more cases show how different the questions can be.",
            {
              list:[
                "**Sweden, 2019.** A high school in Skellefteå used face recognition for a short trial, to count which students were in class. The parents had agreed. The data protection authority still fined the school. It said that students depend on their school, so they can’t easily say no. It also said that there are simpler ways to take attendance. It was Sweden’s first fine under Europe’s data protection law.",
                "**Kenya, 2023.** The data commissioner fined a school about 4.5 million shillings for publishing pictures of children without their parents’ permission. Nobody was spying: it was publicity.",
                "**United States, 2025.** The Associated Press looked at software that reads what students write on school accounts and devices, and warns adults about danger. It reported that some warnings had helped staff reach students in trouble. It also reported many false alarms. Some students were called to the office, and some were even arrested, over jokes or private messages."
              ]
            },
            "In Sweden the problem was **need** and **choice**. In Kenya it was **permission**. In the United States, people disagree about whether the lives that may be saved are worth the mistakes."
          ]
        },
        {
          h:"Should schools read what students write?",
          body:[
            "Here are the strongest arguments that each side makes about warning software.",
            {
              table:[
                ["For monitoring", "Against monitoring"],
                [
                  "Teenagers often tell a screen what they don’t tell an adult. An early warning can save a life, and no number of false alarms is as bad as one death.",
                  "Students stop writing about their problems if they know someone reads it. The ones who most need help become silent."
                ],
                [
                  "The school lent the device. Adults have a duty of care, and parents expect them to use it.",
                  "Many students have no other device, so they can’t choose a private one. Students from richer families can."
                ],
                [
                  "People check every warning before anything happens, so the software doesn’t decide.",
                  "Under pressure, staff may call the police to be safe. A joke then follows a child for years."
                ]
              ]
            },
            "What could change a careful person’s mind? Better evidence. How many warnings were real? How many students at risk were missed? Did students in schools with the software get help sooner than students in similar schools without it? Independent studies that answer these questions are still rare."
          ]
        },
        {
          h:"Four checks",
          body:[
            "You can use the same four checks for a school, a family or a care home.",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t7u5m2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"20\" y=\"8\" width=\"300\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\">1 Need</text><text class=\"s\" x=\"170\" y=\"46\" text-anchor=\"middle\">Is there a real problem?</text><text class=\"s\" x=\"170\" y=\"62\" text-anchor=\"middle\">Is there a gentler way?</text><rect class=\"d-lup\" x=\"20\" y=\"86\" width=\"300\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"108\" text-anchor=\"middle\">2 Choice</text><text class=\"s\" x=\"170\" y=\"124\" text-anchor=\"middle\">Can the person say no</text><text class=\"s\" x=\"170\" y=\"140\" text-anchor=\"middle\">without losing something important?</text><rect class=\"d-sage\" x=\"20\" y=\"164\" width=\"300\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"186\" text-anchor=\"middle\">3 Limits</text><text class=\"s\" x=\"170\" y=\"202\" text-anchor=\"middle\">What isn’t watched? Who sees it?</text><text class=\"s\" x=\"170\" y=\"218\" text-anchor=\"middle\">When does it end?</text><rect class=\"d-rose\" x=\"20\" y=\"242\" width=\"300\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"264\" text-anchor=\"middle\">4 Honesty</text><text class=\"s\" x=\"170\" y=\"280\" text-anchor=\"middle\">Does the person know?</text><text class=\"s\" x=\"170\" y=\"296\" text-anchor=\"middle\">If it’s secret, why?</text></svg>",
              alt:"Four boxes. One, need: is there a real problem, and is there a gentler way? Two, choice: can the person say no without losing something important? Three, limits: what isn’t watched, who sees it, when does it end? Four, honesty: does the person know, and if it’s secret, why?",
              cap:"A “no” in one box is a reason to change the plan, or to explain it better."
            },
            {
              ex:"**Need:** The students cheat in online tests, and last year ten were caught. **Gentler way:** change the questions so that notes don’t help. **Choice:** offer a supervised room on campus. **Limits:** no recording of the room. **Honesty:** say all this in the first week.",
              label:"Example: the four checks for online tests"
            }
          ]
        },
        {
          h:"Your turn 1: improve a plan",
          body:[
            {h:"Your turn 1"},
            "Imagine a school that wants to put cameras in its hallways after several phones were stolen. The plan says: “Cameras will record at all times. Teachers can look at the videos on their phones. Videos are kept until the disk is full. We’ll tell parents if they ask.”",
            "Use the four checks. Change the plan so that it still helps against theft. Write three or four sentences."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ex:"Cameras will record the locker area during school hours for one term, because twelve phones were stolen there. Only the principal and one other named person can look at the videos, and only after a theft. Videos are deleted after seven days. We’ll tell students and parents before the cameras are switched on, and in June we’ll check whether there were fewer thefts.",
              label:"Model answer"
            },
            "Compare the two plans. The new one keeps the purpose, and it limits the place, the time, the people and the days. It also has an end, with a check. You may have added lockers with better locks. That’s a gentler way, and it may be cheaper."
          ]
        },
        {
          h:"At home: care and control",
          body:[
            "At home there is usually no policy. There is love, worry and a phone.",
            "In 2015, South Korea had a rule that phones sold to young people must have software to block harmful content. An official app, Smart Sheriff, also let parents see how the phone was used. Researchers at the Citizen Lab in Toronto and their partners tested it. They found security holes that could have let strangers reach children’s data. The app was withdrawn that November. The parents’ goal was protection, but the tool itself created a danger.",
            "Location sharing is now common in many families. Researchers who study it find that the same app can feel very different. When a teenager has agreed to it and can talk about it, it may feel like care. When it is secret, or used to argue, it may damage trust. Most of these studies describe what families say. They can’t prove what the app causes.",
            {
              table:[
                ["Situation", "Often felt as care", "Often felt as control"],
                ["Teenager", "“Text me, or share your location when you’re out late”", "Checking every hour, and asking about each stop"],
                ["Older parent", "A sensor that the parent chose, which calls for help after a fall", "A camera in the bedroom that nobody mentioned"],
                ["Partner", "Both share, and both can stop", "One checks the other’s phone in secret"]
              ]
            },
            {
              warn:"If someone uses your phone, car or accounts to follow you and you feel afraid, that isn’t care. Use a device they can’t reach, such as a library computer, to find a local support service. Changing settings suddenly can alert the other person, so ask a trained adviser first."
            }
          ]
        },
        {
          h:"Your turn 2: say it kindly",
          body:[
            {h:"Your turn 2"},
            "Imagine that your father is 78 and lives alone. After a small fall, your sister wants to put a camera in his kitchen and not tell him, “because he’d only say no.” You understand the worry. Write a message of three or four sentences to your sister. Agree with the goal, use one of the four checks, and suggest a next step."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"I’m worried about his fall too, and I want us to know quickly if it happens again. But I don’t think we should put in a camera without telling him. If he finds it, he may stop trusting us, and it’s his kitchen. Could we visit on Sunday and show him two or three choices, such as an alarm button or a daily call, and let him pick?",
              label:"Model answer"
            },
            "This message uses **choice** and **honesty**, and it offers a gentler way. You may still prefer a camera. Then the conversation with him is even more important.",
            {key:"A good reason to watch isn’t enough. Ask about need, choice, limits and honesty."}
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to ask"],
                ["A form that asks permission for school photos", "Where will they appear, and can I say no to one place only?"],
                ["An online test with a camera", "Is there another way to take it? What is recorded, and for how long?"],
                ["A baby monitor or home camera", "Who else can see it? Is the password still the one from the box?"],
                ["A family location app", "Does everyone know, and can everyone switch it off?"]
              ]
            }
          ]
        },
        {
          h:"Common misunderstandings",
          body:[
            {
              table:[
                ["Misunderstanding", "Closer to the truth"],
                [
                  "“They signed the form, so it’s fine.”",
                  "In Skellefteå, the parents had agreed, and the authority still said no. Agreement means less when one side has the power."
                ],
                ["“If the goal is safety, any method is allowed.”", "The judge in Ohio accepted the goal and still asked whether the method worked."],
                ["“Children have no privacy.”", "Laws in many countries give children’s data extra protection."],
                ["“Parents who track are bad parents.”", "Families differ, and so do dangers. How it’s done and talked about matters."]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["tas-room-scan", "tas-duty-of-care", "consent", "data-protection-authority"]}]}
      ],
      try:[
        {
          id:"t7u5-l2-x1",
          after:1,
          type:"mcq",
          q:"What did the judge decide in the Ohio case?",
          options:[
            {t:"All online exams are against the US Constitution", why:"The case was only about room scans. Universities can still give online exams."},
            {t:"Universities have no good reason to try to stop students from cheating", why:"The judge accepted that fair exams are a good reason."},
            {t:"This university’s room scans were an unreasonable search", ok:true, why:"The judge looked at this university’s room scans and at the facts of this case, so the decision doesn’t cover all online exams."},
            {t:"Students may refuse any rule that they find unpleasant", why:"The case doesn’t say anything about other rules that students may dislike."}
          ]
        },
        {
          id:"t7u5-l2-x2",
          after:4,
          type:"sort",
          q:"A school has a plan to watch students. Is each sentence about need, choice, limits or honesty?",
          buckets:["Need", "Choice", "Limits", "Honesty"],
          items:[
            {t:"“Only the school nurse can see the messages.”", b:2, why:"This sentence limits who can see the messages."},
            {t:"“You can take the test on campus if you prefer.”", b:1, why:"If students can really take the test somewhere else, they’re able to say no."},
            {t:"“Last year, nobody reported a problem here.”", b:0, why:"If there was no problem last year, the school may not need the system at all."},
            {t:"“There’s a sign at the door and a letter to parents.”", b:3, why:"The sign and the letter tell people about the system openly."},
            {t:"“The sensor is switched off on June 30.”", b:2, why:"The sensor has a fixed end date."},
            {t:"“Changing the lock would solve this too.”", b:0, why:"If a new lock solves the problem, the school doesn’t need to watch anyone."}
          ]
        },
        {
          id:"t7u5-l2-x3",
          after:2,
          type:"mcq",
          q:"Why did the Swedish authority fine the school, although the parents had agreed?",
          options:[
            {
              t:"The choice wasn’t really free, and simpler ways exist",
              ok:true,
              why:"Students depend on their school, so it’s hard for them to say no. There are also easier ways to count them."
            },
            {t:"The parents had been paid to sign the form", why:"The case wasn’t about money. The students depended on the school, so the two sides weren’t equal."},
            {t:"Face recognition of any kind is always forbidden in Europe", why:"European law doesn’t forbid it completely. It sets strict conditions, and this school didn’t meet them."},
            {t:"The software had confused two students", why:"The case wasn’t about a mix-up. The authority decided whether the school should use the software at all."}
          ]
        },
        {
          id:"t7u5-l2-x4",
          after:3,
          type:"match",
          q:"Match each argument with the evidence that would test it best.",
          pairs:[
            [
              "“Warnings reach students in danger earlier.”",
              "Similar schools with and without the software, compared over time",
              "If you compare similar schools, you can see whether help really came sooner."
            ],
            ["“Most warnings are mistakes.”", "A count of all warnings, with the number that were real", "You have to count every warning. A few stories aren’t enough."],
            ["“Students write less when they’re read.”", "A survey and a count of student writing before and after", "You’d see whether students really write less after the software starts."],
            [
              "“Poorer students are watched more.”",
              "A list of who uses a school device at home and who uses their own",
              "The list would show whether some groups have no private device to use."
            ]
          ]
        },
        {
          id:"t7u5-l2-x5",
          after:7,
          type:"spot",
          q:"Imagine this message from a parent to a 15-year-old. Tap the parts that keep a secret or set no limit.",
          ask:"secret or no limit",
          parts:[
            {t:"I worry when you come home late.", flag:false, why:"The parent gives an honest reason."},
            " ",
            {t:"Let’s share locations on Friday and Saturday evenings.", flag:false, why:"The parent asks for only two evenings a week, so there’s a clear limit."},
            " ",
            {t:"I’ve also been reading your messages since March.", flag:true, why:"The parent did this in secret, so it wasn’t honest."},
            " ",
            {t:"You can see my location too.", flag:false, why:"Both of them can see each other’s location, so it’s open and fair."},
            " ",
            {t:"I’ll keep doing this for as long as I like.", flag:true, why:"There’s no end and no date to talk about it again, so there’s no limit."}
          ]
        },
        {
          id:"t7u5-l2-x6",
          after:3,
          type:"number",
          q:"Imagine that a school’s software sent 240 warnings in a year. Staff found that 60 were about a real problem. What percentage were false alarms?",
          answer:75,
          tol:0.5,
          unit:"%",
          why:"240 − 60 = 180 false alarms, and 180 ÷ 240 = 0.75, or **75%**. Are 60 real warnings worth 180 false ones? That’s a question about values, and the number can’t answer it.",
          wrongs:[
            {v:25, tol:0.5, why:"You found the share of real warnings (60 ÷ 240). The question asks about false alarms."},
            {v:180, tol:0.5, why:"You found the number of false alarms. Now divide it by 240 to get a percentage."},
            {v:300, tol:0.5, why:"You divided 180 by 60. A share of all the warnings can’t be more than 100%."}
          ],
          hint2:"First find how many warnings were false."
        },
        {
          id:"t7u5-l2-x7",
          type:"explain",
          q:"A neighbor says, “My son is 13. I’m going to put a secret tracking app on his phone. It’s for his own good.” Reply kindly in 3–5 sentences. You may agree with tracking or not, but explain why secrecy is a problem.",
          size:"3–5 sentences",
          model:"It’s natural to want to know that he’s safe. I’d tell him about the app, though. If he finds it by himself, he may feel that you don’t trust him, and he may start leaving the phone at a friend’s house. Then you’d know less than before. You could agree together on when you’ll look, for example only if he’s more than half an hour late.",
          points:[
            "Accepts the parent’s worry",
            "Explains one bad effect of secrecy",
            "Suggests an open alternative or a limit",
            "Stays friendly, without calling the neighbor a bad parent"
          ]
        }
      ],
      apply:{
        intro:"Write an agreement about watching for a place you know: a family, a shared apartment, a class or a care home. Use roles, and leave out names and private details.",
        tasks:[
          {
            t:"A half-page watching agreement",
            how:[
              "Choose one kind of watching, such as location sharing, a door camera or school photos. If there’s none in your life, use the kitchen story from this lesson.",
              "Write one sentence for each check: need, choice, limits, honesty.",
              "Add a date when everyone will talk about it again.",
              "Read it as the person who is watched. Change one thing."
            ],
            write:"What we watch, and why… Who can say no, and how… What we never look at, who can see it, and when we delete it… How everyone knows… We’ll talk about this again on…"
          }
        ],
        proof:"A half-page agreement that covers need, choice, limits and honesty, with a review date."
      },
      read:[
        {
          book:"wss",
          where:"Chapter 1, Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”",
          note:"Everyday privacy and responsible use at school and work."
        }
      ],
      sources:[
        {
          t:"US District Court, Northern District of Ohio (August 2022), Ogletree v. Cleveland State University, opinion",
          url:"https://cases.justia.com/federal/district-courts/ohio/ohndce/1:2021cv00500/275187/37/0.pdf"
        },
        {
          t:"European Data Protection Board (2019), Facial recognition in school renders Sweden’s first GDPR fine",
          url:"https://edpb.europa.eu/news/national-news/2019/facial-recognition-school-renders-swedens-first-gdpr-fine_sv"
        },
        {
          t:"The Star, Kenya (September 26, 2023), School fined Sh4.5m for using minors’ pictures without parental consent",
          url:"https://www.the-star.co.ke/news/2023-09-26-school-fined-sh45m-for-using-minors-pictures-without-parental-consent"
        },
        {
          t:"Associated Press (August 2025), Students have been called to the office, and even arrested, for AI surveillance false alarms",
          url:"https://wusf.org/text/education/2025-08-07/students-have-been-called-to-the-office-and-even-arrested-for-ai-surveillance-false-alarms"
        },
        {
          t:"Citizen Lab (2015), Are the Kids Alright? Digital risks to minors from South Korea’s Smart Sheriff application",
          url:"https://citizenlab.ca/2015/09/digital-risks-south-korea-smart-sheriff/"
        },
        {
          t:"Scientific American, How GPS tracking of teens 24/7 impacts parent-child relationships",
          url:"https://scientificamerican.com/article/how-gps-tracking-of-teens-24-7-impacts-parent-child-relationships"
        },
        {
          t:"Christian Science Monitor (November 2, 2015), South Korea pulls plug on child surveillance app after security concerns",
          url:"https://csmonitor.com/Technology/2015/1102/South-Korea-pulls-plug-on-child-surveillance-app-after-security-concerns"
        }
      ]
    },
    {
      id:"t7u5-l3",
      title:"Face recognition in public places",
      minutes:60,
      hook:{
        q:"In 2026, up to the middle of December, police cameras in London compared about 5.4 million faces with police lists, according to police records analyzed by the BBC. How many alerts were wrong, according to the police?",
        options:["16", "About 1,600", "About 16,000", "About 160,000"],
        answer:0,
        reveal:"**16.** The police also reported 1,781 arrests. Supporters say these numbers show a careful, useful tool. Critics point out that 9 of the 16 wrong alerts were about Black people, and that millions of people were scanned who had done nothing. Both are looking at the same figures. This lesson shows you how to read them, and how different places have answered the question."
      },
      goals:[
        "Explain the difference between checking one face and searching for many",
        "Describe how a watchlist and a threshold affect mistakes",
        "Compare how courts and governments in several countries have decided",
        "Present the strongest case for and against, using evidence"
      ],
      learn:[
        {
          h:"Two very different jobs",
          body:[
            {
              lead:"[[tas-face-recognition|Face recognition]] turns a picture of a face into a list of numbers and compares it with other lists of numbers. It can be used for two jobs that sound alike."
            },
            {
              table:[
                ["", "Checking (one to one)", "Searching (one to many)"],
                ["Question", "“Is this person who they say they are?”", "“Is this person anyone on our list?”"],
                ["Example", "Unlocking your phone, or a passport gate", "A police camera on a busy street"],
                ["Do you know?", "Yes, you look at the camera", "Often not, unless you read the signs"],
                ["A mistake means", "You try again or show a card", "You may be stopped as someone else"]
              ]
            },
            "Most arguments are about the second job. When a camera searches a crowd as it walks past, this is often called **live** face recognition. Police also use a slower form: they compare one picture from a crime with a store of photos."
          ]
        },
        {
          h:"A list and a dial",
          body:[
            "Two choices decide much of what happens. People make both of them, not the software.",
            "The first is the **[[tas-watchlist|watchlist]]**: whose faces are searched for? It could be people wanted for murder. It could also be people who once shouted at a shop worker.",
            "The second is the **[[tas-match-threshold|threshold]]**. The software never says “yes” or “no.” It gives a score for how alike two faces are, and someone decides which score is high enough for an alert.",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t7u5m3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-soft\" x=\"20\" y=\"8\" width=\"300\" height=\"44\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"35\" text-anchor=\"middle\">A face passes the camera</text><path class=\"d-ink\" d=\"M170 52 L170 70\" stroke-width=\"2\" marker-end=\"url(#t7u5m3)\"/><rect class=\"d-gold\" x=\"20\" y=\"74\" width=\"300\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"100\" text-anchor=\"middle\">Compare with the watchlist</text><text class=\"s\" x=\"170\" y=\"116\" text-anchor=\"middle\">Who put these people on it, and why?</text><path class=\"d-ink\" d=\"M170 132 L170 150\" stroke-width=\"2\" marker-end=\"url(#t7u5m3)\"/><rect class=\"d-lup\" x=\"20\" y=\"154\" width=\"300\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"180\" text-anchor=\"middle\">Is the score above the threshold?</text><text class=\"s\" x=\"170\" y=\"196\" text-anchor=\"middle\">Who chose the number?</text><path class=\"d-ink\" d=\"M95 212 L95 236\" stroke-width=\"2\" marker-end=\"url(#t7u5m3)\"/><path class=\"d-ink\" d=\"M245 212 L245 236\" stroke-width=\"2\" marker-end=\"url(#t7u5m3)\"/><rect class=\"d-sage\" x=\"20\" y=\"240\" width=\"144\" height=\"82\" rx=\"9\" stroke-width=\"2\"/><text x=\"92\" y=\"270\" text-anchor=\"middle\">No</text><text class=\"s\" x=\"92\" y=\"286\" text-anchor=\"middle\">Delete the face</text><text class=\"s\" x=\"92\" y=\"302\" text-anchor=\"middle\">at once?</text><rect class=\"d-rose\" x=\"176\" y=\"240\" width=\"144\" height=\"82\" rx=\"9\" stroke-width=\"2\"/><text x=\"248\" y=\"270\" text-anchor=\"middle\">Yes: alert</text><text class=\"s\" x=\"248\" y=\"286\" text-anchor=\"middle\">An officer looks</text><text class=\"s\" x=\"248\" y=\"302\" text-anchor=\"middle\">and decides</text></svg>",
              alt:"A flow chart. A face passes the camera. It is compared with the watchlist; who put these people on it, and why? Is the score above the threshold; who chose the number? If no, is the face deleted at once? If yes, an alert, and an officer looks and decides.",
              cap:"The software does the comparing. People choose the list, the number and what happens next."
            },
            "If the threshold is low, the camera finds more wanted people and also stops more strangers. If it is high, there are fewer mistakes and more wanted people walk past. No setting removes both kinds of error."
          ]
        },
        {
          h:"Your turn 1: do the arithmetic of a crowd",
          body:[
            {h:"Your turn 1"},
            "Imagine a station with 100,000 passengers in one day. Ten of them are on the watchlist. The system finds 9 of the 10. It also gives a wrong alert for 1 in every 1,000 of the other passengers.",
            {
              ol:[
                "About how many wrong alerts are there?",
                "How many alerts are there in total?",
                "If you are stopped, what is the chance that you are on the list?"
              ]
            },
            "Guess the last answer before you calculate."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ol:[
                "Almost all of the 100,000 passengers aren’t on the list. 100,000 ÷ 1,000 = about **100 wrong alerts**.",
                "100 + 9 = **109 alerts**.",
                "9 ÷ 109 is about 0.08, or **8%**."
              ]
            },
            "So this system makes only one mistake in 1,000, and still about nine out of ten people it points to are the wrong person. This happens whenever you search for something rare in a large crowd. You may know the idea from statistics as the [[base-rate|base rate]].",
            "The London police figures look much better than this example: 16 wrong alerts and 1,781 arrests. That suggests a stricter threshold, better software, or both. It also shows why you should ask for **the number of alerts**, and not only for “99.9% accuracy.”"
          ]
        },
        {
          h:"Reading the London figures",
          body:[
            "Nine of the 16 wrong alerts in 2026 were about Black people. Is the system unfair? A careful reader needs a comparison.",
            {
              list:[
                "The police say that in the year to September, Black people were about a quarter of the people on the watchlists, and about a third of those correctly identified.",
                "Nine out of 16 is more than half. So the share is higher than either comparison.",
                "The police say that 16 is too few for a firm conclusion, and that they are investigating. They also point to independent tests by a national laboratory, which found no statistically significant difference in accuracy between ethnic groups at the setting that they use."
              ]
            },
            "All three points are fair. Small numbers can easily change by chance. But earlier evidence gives a reason to look hard. In 2019, the US standards agency NIST tested many programs from different makers. Many of them made more false matches for some groups than for others, such as people of Asian or African origin. The size of the gap depended on the program, and in some of the most accurate ones it was very small.",
            "So “face recognition is biased” is too simple, and so is “the problem is solved.” Ask **which** program, **which** threshold, and who tested it."
          ]
        },
        {
          h:"What different places decided",
          body:[
            {
              table:[
                ["Place", "What happened", "The main question"],
                [
                  "Wales, 2020",
                  "The Court of Appeal ruled for Ed Bridges, whose face had been scanned in Cardiff. The use was unlawful, because the rules left too much open",
                  "Who can be on the list, and where can cameras go?"
                ],
                [
                  "London, 2026",
                  "The High Court accepted the police’s newer policy. It said that the policy limits why, where and for whom cameras are used. In August, permission to appeal was refused",
                  "Are the rules clear enough now?"
                ],
                [
                  "Buenos Aires, 2022",
                  "A judge ruled against the city’s system for finding fugitives. Oversight required by law was missing, and the list contained errors. An appeal court confirmed this in 2023. In October 2026, the city wanted to buy a new system, and a court still had to decide whether to allow it",
                  "Is anyone checking?"
                ],
                [
                  "San Francisco, 2019",
                  "It became the first large US city to ban its own departments, including the police, from using face recognition",
                  "Should a city use it at all?"
                ],
                [
                  "Australia, 2026",
                  "A tribunal accepted a hardware chain’s use of it against violence and theft, but found that the chain hadn’t been open enough about it. The privacy regulator had earlier rejected the use itself",
                  "May a private store do this?"
                ]
              ]
            },
            "In the European Union, the AI Act bans police from using live face recognition in public places, with narrow exceptions, such as searching for a missing child, preventing a terrorist attack or finding a suspect in a serious crime. The ban has applied since February 2025. In 2025, China adopted rules that tell organizations not to make face recognition the only way to prove who you are, if another way would work.",
            "Notice how many of these decisions are about **rules**, and how few say that the technology is good or bad."
          ]
        },
        {
          h:"The strongest case for each side",
          body:[
            {
              table:[
                ["People who support it say", "People who oppose it say"],
                [
                  "It finds people whom we all want found. In 2018, police in Delhi said that a trial had matched almost 3,000 missing children with their records in four days.",
                  "A system built for missing children or murderers can be used tomorrow for protesters or people with unpaid bills. In July 2026, Delhi’s police used face recognition at a student protest, and the case went to court."
                ],
                [
                  "Police officers have always looked for wanted faces. A camera does it better, and faces that don’t match are deleted within a second, the London police say.",
                  "An officer can’t remember every face in a city. When a machine can, nobody can walk through town unknown, and that changes public life."
                ],
                [
                  "Mistakes are few, and a person makes the final decision.",
                  "A mistake isn’t small for the person who is stopped. Shaun Thompson, one of the two people who brought the London case, was mistaken for his brother and threatened with arrest."
                ],
                [
                  "Clear rules and outside checks can control the risks. A ban gives up the benefits.",
                  "Rules can be loosened later, one step at a time. A ban is easier to check."
                ]
              ]
            },
            {
              tip:"The Delhi figure comes from the police and describes a trial. A match is a first step: it doesn’t tell you how many children went home. Good evidence can still have a limit."
            }
          ]
        },
        {
          h:"What could change a mind?",
          body:[
            "Some of this disagreement is about facts, and facts can be studied. Do cameras lead to arrests that wouldn’t have happened otherwise? Are the wrong alerts shared unequally? Independent tests could answer both.",
            "Some of it is about values. How much public safety is worth how much anonymity? No test can answer that. If someone tells you that “the data proves” one side, ask which of the two questions the data was about."
          ]
        },
        {
          h:"Your turn 2: write three rules",
          body:[
            {h:"Your turn 2"},
            "Imagine that your town will try live face recognition for three months at its summer festival. You don’t have to like the idea. Your job is to write three rules, one for each question:",
            {
              ol:[
                "**Who** may be on the watchlist?",
                "**What happens** to the faces that don’t match?",
                "**What must be published** at the end, so that people can judge the trial?"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"1. Only people wanted for a serious violent crime, and missing persons. A judge or an independent officer checks the list each week.\n2. Faces that don’t match are deleted immediately, and nobody may save them for tests.\n3. The number of faces scanned, alerts, wrong alerts, stops and arrests, and the wrong alerts by age, sex and ethnic group.",
              label:"Model answer"
            },
            "Is your first rule clear enough that two officers would make the same list? That was the question in the Welsh case. “Dangerous people” is too vague. “People wanted for a serious violent crime” is much better.",
            {key:"Ask about the list, the threshold, the wrong alerts and the rules, before you ask whether the technology is good."}
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to look for"],
                ["A sign near a camera", "Does it say “face recognition,” or only “CCTV”? They aren’t the same"],
                ["An airport gate", "This is checking, one to one. In many places you can ask for a person instead"],
                ["A store entrance", "Look for the privacy notice, and who to contact"],
                ["A headline with “99% accurate”", "Accurate at which job, and how many wrong alerts in a real crowd?"]
              ]
            }
          ]
        },
        {
          h:"Common misunderstandings",
          body:[
            {
              table:[
                ["Misunderstanding", "Closer to the truth"],
                ["“It’s the same as unlocking my phone.”", "Your phone checks one face that agreed to it. A street camera searches everyone who passes."],
                ["“Every camera on the street recognizes faces.”", "Most cameras only record. Recognition is an extra step."],
                ["“A 99.9% accurate system is almost never wrong about people it stops.”", "In a large crowd, most alerts can still be wrong."],
                ["“The courts have approved it” or “the courts have banned it.”", "Courts have mostly judged one system and its rules at a time."]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["tas-face-recognition", "tas-watchlist", "tas-match-threshold", "biometrics"]}]}
      ],
      try:[
        {
          id:"t7u5-l3-x1",
          after:0,
          type:"sort",
          q:"Is this checking (one to one) or searching (one to many)?",
          buckets:["Checking", "Searching"],
          items:[
            {t:"Your phone unlocks when it sees you", b:0, why:"Your phone compares you with only one face, which is yours."},
            {t:"A stadium compares every visitor with a list of banned fans", b:1, why:"The stadium compares each face with many others on the list."},
            {t:"A passport gate compares you with the photo in your passport", b:0, why:"The gate compares your face with one photo."},
            {t:"Police compare a photo from a robbery with a large store of pictures", b:1, why:"The police have one picture and compare it with many people."},
            {t:"A bank app asks you to look at the camera before a payment", b:0, why:"The bank only wants to know if you’re the customer."}
          ]
        },
        {
          id:"t7u5-l3-x2",
          after:1,
          type:"mcq",
          q:"Police raise the threshold of a face recognition system, so now only very similar faces give an alert. What happens?",
          options:[
            {
              t:"Fewer wrong alerts, and more wanted people are found",
              why:"If they change only the threshold, both can’t get better. For that, they’d need better software or better pictures."
            },
            {t:"The watchlist gets shorter", why:"People choose who is on the list. The threshold only decides when there’s an alert."},
            {t:"Fewer wrong alerts, and more missed people", ok:true, why:"A higher threshold makes one kind of error rarer and the other more common."},
            {t:"More wrong alerts, because the software works harder", why:"A stricter threshold gives fewer alerts of every kind."}
          ]
        },
        {
          id:"t7u5-l3-x3",
          after:3,
          type:"number",
          q:"Imagine a concert with 50,000 visitors and face recognition at the door. It gives a wrong alert for 1 in every 10,000 people who aren’t on the list. It also correctly finds 5 people who are. About how many alerts are there in total?",
          answer:10,
          tol:0.5,
          unit:"alerts",
          why:"50,000 ÷ 10,000 is about 5 wrong alerts, and 5 + 5 is about **10** alerts. So about half of the people stopped would be the wrong person.",
          wrongs:[
            {v:5, tol:0.5, why:"You counted only one kind of alert. Add the correct ones and the wrong ones."},
            {v:55, tol:0.5, why:"Check your division: 50,000 ÷ 10,000 is 5, not 50."},
            {v:50005, tol:0.5, why:"Your answer would mean an alert for almost every visitor. Only 1 in 10,000 gets a wrong one."}
          ],
          hint2:"Find the wrong alerts first. Then add the 5 correct ones."
        },
        {
          id:"t7u5-l3-x4",
          after:4,
          type:"mcq",
          q:"Nine of 16 wrong alerts from London police face recognition were about Black people. What should a careful reader say?",
          options:[
            {
              t:"The share looks high, the numbers are small, and it needs study",
              ok:true,
              why:"A careful reader compares the share, says that 16 is a small number and still takes the concern seriously."
            },
            {
              t:"Sixteen is so few that the question has no importance",
              why:"With small numbers, you have to be careful and look for more evidence. The question can still be important."
            },
            {
              t:"This proves that the software was designed to be unfair",
              why:"The figure shows only a result. It doesn’t tell you the cause or what anyone intended."
            },
            {
              t:"More than half is normal, because every group makes up about half",
              why:"Not every group makes up half. You need to know each group’s share, for example on the watchlist."
            }
          ]
        },
        {
          id:"t7u5-l3-x5",
          after:5,
          type:"match",
          q:"Match each decision about face recognition with the question at its center.",
          pairs:[
            ["Wales, 2020", "Are the rules clear about who and where?", "The rules let the police decide too much about who was on the list and where they used it."],
            ["Buenos Aires, 2022", "Is anyone overseeing it, and is the list correct?", "Nobody was overseeing the system as they should, and the list had errors."],
            ["San Francisco, 2019", "Should city departments use it at all?", "San Francisco decided that its departments shouldn’t use it, and banned it."],
            ["Australia, 2026", "When may a private store use it?", "This case was about a chain of hardware stores."]
          ]
        },
        {
          id:"t7u5-l3-x6",
          after:7,
          type:"sort",
          q:"Is this mainly a question about facts or about values?",
          buckets:["Facts: research could answer it", "Values: people must decide"],
          items:[
            {t:"Did robberies fall more here than in similar towns without cameras?", b:0, why:"Researchers can compare the towns and find out."},
            {t:"Is it worth being scanned to live in a safer city?", b:1, why:"Safety and privacy are both good things, and people have to decide which matters more here."},
            {t:"Do wrong alerts happen more often in poor light?", b:0, why:"You can test the system in good light and in poor light."},
            {t:"Should people be able to walk through a city unknown?", b:1, why:"The answer depends on what kind of city we want to live in."},
            {t:"How many of last year’s stops led to a charge?", b:0, why:"You can count the stops and the charges."}
          ]
        },
        {
          id:"t7u5-l3-x7",
          type:"explain",
          q:"A friend read that a new camera system is “99.9% accurate” and says, “So if it stops someone, that person is guilty.” Explain the mistake with simple numbers.",
          size:"4–6 sentences",
          model:"The number sounds perfect, but think about a big crowd. Imagine 100,000 people walking past, and only ten of them are wanted. If the system is wrong about one person in 1,000, it gives about 100 wrong alerts. Even if it finds all ten wanted people, most of the people it stops are the wrong ones. And being on a list doesn’t mean that someone is guilty. That’s for a court to decide.",
          points:[
            "Uses a large crowd with few wanted people",
            "Calculates or estimates the wrong alerts",
            "Concludes that many alerts can be wrong",
            "Separates being on a list from being guilty"
          ]
        }
      ],
      apply:{
        intro:"Give a fair one-minute summary of this debate. It’s harder than winning an argument, and more useful at a town meeting.",
        tasks:[
          {
            t:"Both sides in 120 words",
            how:[
              "Write two or three sentences for the side that you agree with less. Do this first, while you’re fresh.",
              "Write two or three sentences for the other side.",
              "Add one fact from the lesson for each side, with the year and the place.",
              "End with one question that evidence could answer.",
              "Read it to someone, or read it aloud. Can the listener guess your opinion? If so, balance the words."
            ],
            write:"People who… say that… One fact is… Others say that… One fact is… It would help to know…"
          }
        ],
        proof:"A summary of about 120 words with both sides, two dated facts and one open question."
      },
      read:[
        {
          book:"datafem",
          where:"“The Power Chapter”",
          note:"Look for the parts about face recognition. The authors argue a clear position: read it as one side of the debate."
        }
      ],
      sources:[
        {
          t:"BBC News (December 17, 2026), Met facial recognition tech scans 5.4m faces in 2026 (on Yahoo News)",
          url:"https://www.yahoo.com/news/world/articles/met-facial-recognition-tech-scans-161042246.html"
        },
        {
          t:"Court of Appeal, England and Wales (2020), R (Bridges) v Chief Constable of South Wales Police, press summary",
          url:"https://www.judiciary.uk/wp-content/uploads/2022/07/R-Bridges-v-CC-South-Wales-ors-Press-Summary-1.pdf"
        },
        {
          t:"CMS (2026), High Court upholds Metropolitan Police’s live facial recognition policy: Thompson & Carlo [2026] EWHC 915 (Admin)",
          url:"https://cms.law/en/gbr/legal-updates/high-court-upholds-metropolitan-police-s-live-facial-recognition-policy-thompson-anor-r-on-the-application-of-v-commissioner-of-police-of-the"
        },
        {
          t:"Future of Privacy Forum (September 2022), Judge declares Buenos Aires’ fugitive facial recognition system unconstitutional",
          url:"https://fpf.org/blog/judge-declares-buenos-aires-fugitive-facial-recognition-system-unconstitutional/"
        },
        {
          t:"Fundación Vía Libre (October 16, 2026), on the city’s plan to buy a new system (in Spanish; the foundation took part in the court case)",
          url:"https://www.vialibre.org.ar/licitacion-bajo-la-lupa-vuelve-el-reconocimiento-facial-a-buenos-aires/"
        },
        {
          t:"NIST (2019), Face Recognition Vendor Test Part 3: Demographic Effects, NISTIR 8280",
          url:"https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf"
        },
        {t:"European Commission, AI Act Service Desk: Article 5, Prohibited AI practices", url:"https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5"},
        {
          t:"Australia’s privacy regulator, OAIC (2026), Statement on the Administrative Review Tribunal’s Bunnings decision",
          url:"https://www.oaic.gov.au/news/media-centre/privacy-commissioner-statement-on-administrative-review-tribunals-bunnings-decision"
        },
        {
          t:"PTI in Business Standard (April 2018), Facial recognition system helps trace 3,000 missing children in 4 days",
          url:"https://www.business-standard.com/article/pti-stories/facial-recognition-system-helps-trace-3-000-missing-children-in-4-days-118042200470_1.html"
        },
        {
          t:"Tech Times (July 29, 2026), Delhi police scanned student protesters with AI. Courts are now asking who authorized that",
          url:"https://www.techtimes.com/articles/322033/20260729/delhi-police-scanned-student-protesters-ai-courts-are-now-asking-who-authorized-that.htm"
        },
        {
          t:"Library of Congress (June 16, 2025), China: Facial recognition measures take effect",
          url:"https://www.loc.gov/item/global-legal-monitor/2025-06-16/china-facial-recognition-measures-take-effect/"
        }
      ]
    },
    {
      id:"t7u5-l4",
      title:"Government surveillance: safety and limits",
      minutes:60,
      hook:{
        q:"In 2020, Singapore asked people to use an app or a small token that noted who had been near them, to slow the spread of COVID-19. What did the public learn in January 2021?",
        options:[
          "The app had never worked",
          "The police could also use the data in criminal investigations",
          "The data had been sold to advertisers",
          "Every user would have to pay a fee"
        ],
        answer:1,
        reveal:"**The police could use it too.** People had been told that the data was for contact tracing. After a public debate, Parliament passed a law in February 2021 that limited police use to seven kinds of serious crime. When data collected for one job is later used for another, it’s called function creep. This lesson looks at why governments watch, what courts have allowed, and how limits are made."
      },
      goals:[
        "Explain function creep with a real case",
        "Describe what courts said after the 2013 disclosures",
        "Give the strongest argument for broad powers and for strict limits",
        "Test a surveillance plan with six questions"
      ],
      learn:[
        {
          h:"A promise, and then a change",
          body:[
            {lead:"Singapore’s TraceTogether was used by most of the people who lived there."},
            "The public understood that the data was for one purpose: finding people who had been close to someone with the virus. In January 2021, the government told Parliament that the police could also get the data under the country’s criminal procedure law. Ministers said that police would use it only for very serious crimes.",
            "Many people were upset, including people who had supported the app. The government said that it should have been clearer. In February 2021, Parliament passed a law with a list of seven kinds of serious crime. Two years later, use of the system was stepped down, and the personal data was deleted. The government said that it kept one set of data, from a murder case.",
            {
              table:[
                ["One way to see it", "Another way to see it"],
                [
                  "The system worked. People asked questions, the government answered, and a clear law followed.",
                  "The promise had already been broken. Next time, fewer people may trust a health app, and that costs lives too."
                ]
              ]
            },
            "The name for the change itself is [[tas-function-creep|function creep]]: a tool or its data is slowly used for more and more purposes."
          ]
        },
        {
          h:"Why governments watch",
          body:[
            "No serious person in this debate thinks that a government should never watch anyone. A state has a duty to protect people. Kidnappings, bombings and large frauds are planned by phone and online, and investigators need a way to see some of that.",
            "The hard question is **how wide** the net should be.",
            {
              table:[
                ["", "Targeted", "Bulk"],
                ["Who", "A person or group that is already suspected", "Very many people, almost all without suspicion"],
                ["Example", "A judge allows police to listen to one phone", "An agency collects records from a cable, and searches them later"],
                ["Main strength", "Fewer innocent people are affected", "It can find people whom nobody suspected yet"],
                ["Main risk", "It can start too late", "A huge store of data about everyone"]
              ]
            },
            "Social Science Primers explains the legal tests that courts use for both ({{digital-rights-surveillance}}). Here we look at what happened when the tests met real programs."
          ]
        },
        {
          h:"2013, and what came after",
          body:[
            "In June 2013, newspapers began to publish documents that Edward Snowden, a contractor for a US intelligence agency, had taken. To some people he is a whistleblower, and to others he is someone who broke the law and helped his country’s enemies. The United States charged him with crimes, and he has lived in Russia since 2013. This lesson looks at the programs, because official bodies later examined them.",
            {
              table:[
                ["Program", "What official bodies found"],
                [
                  "US: collecting records of Americans’ phone calls in bulk (who called whom, and when)",
                  "In 2014, the majority of an official oversight board said that the program lacked a sound legal basis. The board had found no case where the records made a real difference to a terrorism investigation. A 2015 law ended the program. In 2020, a US appeals court said the collection had broken the law."
                ],
                [
                  "US: collecting messages of foreigners outside the US, with help from companies (“Section 702”)",
                  "In 2014, the same board found this program valuable and lawful at its center, and asked for stronger protection for Americans whose messages are caught up in it."
                ],
                [
                  "UK: collecting messages in bulk from cables",
                  "In 2021, the European Court of Human Rights said that bulk collection isn’t forbidden in itself. But the UK’s earlier system broke privacy rights, because it lacked safeguards from beginning to end."
                ]
              ]
            },
            "So “the courts said it was all illegal” is wrong, and so is “the courts said it was fine.”"
          ]
        },
        {
          h:"Your turn 1: fact-check a claim",
          body:[
            {h:"Your turn 1"},
            "Imagine this comment under a news story: “Snowden’s documents proved that every kind of government surveillance is illegal and useless. Courts around the world agreed.”",
            "Use the table to correct the comment in three sentences. Keep what is right in it."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ex:"Some of the criticism is right: a US appeals court said in 2020 that the bulk collection of phone records had broken the law, and an official board found no case where it had made a real difference. But the same board said that another US program was valuable. In 2021, the European Court of Human Rights said that bulk collection isn’t forbidden in itself, although the UK’s old system lacked safeguards.",
              label:"Model answer"
            },
            "A good correction names the program, the body and the year. It also keeps what the comment gets right, and that makes people more willing to read it."
          ]
        },
        {
          h:"A court that asked, “Will I ever know?”",
          body:[
            "Secret surveillance has a special problem. If you never find out, you can never complain.",
            "In South Africa, Sam Sole, a journalist at the investigative center amaBhungane, discovered that his phone calls had been recorded by the state. The center went to court. On February 4, 2021, the Constitutional Court ruled that parts of the surveillance law were against the constitution. One reason was that people were never told, not even when an investigation was over. The court also said that the bulk interception by a state center had no law to support it at all.",
            "The state had argued that secrecy is what makes surveillance work, and nobody disputes this during an investigation. The court’s point was about **afterward**. If telling someone can no longer do harm, telling them is a simple check on abuse.",
            "Changing the law took longer. Parliament passed a bill, but in November 2024 the president sent it back over doubts that it met the constitution. In July 2025, the court set rules to use until Parliament finishes. Police must tell a person within 90 days after the surveillance ends. A judge may delay this, but for no more than two years in total."
          ]
        },
        {
          h:"A law with an end date",
          body:[
            "One way to control a strong power is to make it expire. This is called a [[tas-sunset-clause|sunset clause]]. Lawmakers have to argue about it again, with new facts.",
            "Section 702 in the United States works like this, and it’s in the news as this lesson is written. As of December 23, 2026:",
            {
              list:[
                "The law behind the program expired in June 2026. Collection continued under certificates that had already been approved.",
                "In December, the House and then the Senate voted for a new, short extension, until June 17, 2027. The Senate vote was 73 to 25.",
                "It doesn’t require a judge’s warrant before officials search the data for an American’s messages. That is the main point of dispute.",
                "It takes effect only after the government publishes a secret court’s opinion from March 2026, with some parts hidden, and meets another condition.",
                "The president was expected to sign it, but no signature had been reported when this lesson was written. Check what has happened since."
              ]
            },
            {
              table:[
                ["Those who want a warrant rule say", "Those who don’t say"],
                [
                  "The constitution protects Americans from searches without a judge. A message doesn’t lose this protection because it was collected while watching someone else.",
                  "The data was already lawfully collected. Asking a judge before each search would take time that investigators don’t have when an attack is near."
                ],
                [
                  "Officials have made improper searches in the past. An outside check is better than a promise.",
                  "Mistakes led to new rules and training, and the number of searches fell. Oversight inside the system works better than delay."
                ]
              ]
            },
            "Members of both big US parties were found on each side. This isn’t a simple left–right question."
          ]
        },
        {
          h:"Six questions for any plan",
          body:[
            {
              fig:"<svg viewBox=\"0 0 340 388\"><defs><marker id=\"t7u5m4\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"20\" y=\"8\" width=\"300\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"40\" text-anchor=\"middle\">1 Is there a clear, public law?</text><rect class=\"d-gold\" x=\"20\" y=\"70\" width=\"300\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"102\" text-anchor=\"middle\">2 Is the purpose serious and exact?</text><rect class=\"d-lup\" x=\"20\" y=\"132\" width=\"300\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"164\" text-anchor=\"middle\">3 Would a narrower way work?</text><rect class=\"d-lup\" x=\"20\" y=\"194\" width=\"300\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"226\" text-anchor=\"middle\">4 Does someone independent approve it?</text><rect class=\"d-sage\" x=\"20\" y=\"256\" width=\"300\" height=\"54\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"288\" text-anchor=\"middle\">5 Can people find out and complain?</text><rect class=\"d-rose\" x=\"20\" y=\"318\" width=\"300\" height=\"62\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"346\" text-anchor=\"middle\">6 What stops function creep?</text><text class=\"s\" x=\"170\" y=\"362\" text-anchor=\"middle\">deletion, a list of uses, an end date</text></svg>",
              alt:"Six boxes. One, is there a clear, public law? Two, is the purpose serious and exact? Three, would a narrower way work? Four, does someone independent approve it? Five, can people find out and complain? Six, what stops function creep: deletion, a list of uses, an end date?",
              cap:"The first five come from the legal tests. The sixth looks at the years ahead."
            },
            {
              ex:"1. Yes, since February 2021. Before that, the law existed, but few people knew that it applied.\n2. Yes: seven kinds of serious crime.\n3. Often yes. Police have other ways to find out who met whom.\n4. Not clear from this lesson. Look for who approves a request, and whether that person is outside the police.\n5. The debate was public. A single person might not be told.\n6. A list of uses, and deletion when the system ended.",
              label:"Example: the six questions for TraceTogether data and the police"
            }
          ]
        },
        {
          h:"Your turn 2: an emergency plan",
          body:[
            {h:"Your turn 2"},
            "Imagine a country after a terrorist attack. The government proposes to save the phone locations of the whole population for ten years. A minister explains: “We don’t know today what we’ll need tomorrow.”",
            "First write the best argument for the plan, in two sentences. Then choose two of the six questions and use them to make the plan narrower."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"The best argument is that investigators can’t go back in time: if locations aren’t saved now, the movements of a future attacker are lost. After an attack, this could show who helped and whether another is planned.\nQuestion 3: phone companies could keep locations for a few weeks, and police could ask them to freeze the records of a suspect.\nQuestion 6: the law could end after one year unless parliament votes again, with a report on how the data was used.",
              label:"Model answer"
            },
            "The minister’s sentence describes function creep in advance: data is saved **before** there is a purpose. You may still think that ten years is right. Then your task is to explain what would control such a store in the hands of a future government.",
            {key:"Good limits don’t depend on trusting the people in power today. They also work for the people who come next."}
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to ask"],
                ["News about a new security law", "How long does it last, and who reports on it?"],
                ["An app from a public office", "Which purposes does its privacy page list? Can the list grow without a new law?"],
                ["A company’s “transparency report”", "How many requests for data did it get from governments, and how many did it refuse?"]
              ]
            }
          ]
        },
        {
          h:"Common misunderstandings",
          body:[
            {
              table:[
                ["Misunderstanding", "Closer to the truth"],
                [
                  "“If you have nothing to hide, you have nothing to fear.”",
                  "Sam Sole was doing his job. Many people have good reasons for secrecy: journalists, patients, lawyers, people escaping violence."
                ],
                ["“Limits only help criminals.”", "Limits also protect investigations, because in many countries, a court can refuse evidence that was collected unlawfully."],
                ["“Only some countries do this.”", "Governments of many kinds collect data in bulk. They differ in rules, courts and openness."],
                ["“It’s only metadata.”", "Who you call, when and from where can say a lot ({{location-privacy}})."]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["tas-function-creep", "tas-sunset-clause", "mass-surveillance", "proportionality"]}]}
      ],
      try:[
        {
          id:"t7u5-l4-x1",
          after:0,
          type:"mcq",
          q:"Singapore’s app TraceTogether was made to find people who had been near someone with COVID-19. Which later fact is an example of function creep?",
          options:[
            {t:"Virus-tracing data could also be used by police", ok:true, why:"The data was collected for virus tracing, and then the police got a second use for it."},
            {
              t:"Most of the people in the country used the system",
              why:"It doesn’t matter how many people used the system. Function creep is about how many purposes the data has."
            },
            {t:"Parliament passed a law with a list of crimes", why:"The law put a limit on the change."},
            {t:"The data was deleted when the system ended", why:"When data is deleted, nobody can find a new use for it. That protects people against function creep."}
          ]
        },
        {
          id:"t7u5-l4-x2",
          after:1,
          type:"sort",
          q:"Targeted or bulk?",
          buckets:["Targeted", "Bulk"],
          items:[
            {t:"A judge allows police to read one suspect’s emails for 30 days", b:0, why:"The police may read the emails of one person. There’s a suspicion and an end date."},
            {t:"An agency stores records of all calls that leave a country", b:1, why:"Nearly all of these callers aren’t suspected of anything."},
            {t:"Police follow the car of a suspected kidnapper", b:0, why:"The police follow only one car, and they have a reason."},
            {t:"A system keeps the plate number of every car on every highway", b:1, why:"The system records everyone who drives there."},
            {t:"Investigators ask a bank for the payments of one company", b:0, why:"The investigators ask about only one company, and it’s under investigation."}
          ]
        },
        {
          id:"t7u5-l4-x3",
          after:2,
          type:"match",
          q:"Match each body with what it said.",
          pairs:[
            ["US oversight board, 2014, on phone records", "No case where the records made a real difference", "The board also doubted that the program had a legal basis."],
            ["US oversight board, 2014, on Section 702", "Valuable, but Americans need stronger protection", "The board didn’t judge its two programs in the same way."],
            ["US appeals court, 2020", "The collection of phone records broke the law", "The decision came seven years after the disclosures."],
            [
              "European Court of Human Rights, 2021",
              "Bulk collection can be allowed, with safeguards from beginning to end",
              "The earlier UK system didn’t have these safeguards."
            ]
          ]
        },
        {
          id:"t7u5-l4-x4",
          after:5,
          type:"mcq",
          q:"In a 2021 case about secret recording of phone calls, what was the South African court’s point about telling people?",
          options:[
            {t:"Police must warn suspects before they listen to their calls", why:"If suspects were warned first, the surveillance would be useless. The court didn’t ask for that."},
            {t:"Telling people afterward is a check on abuse", ok:true, why:"People should be told once it can’t harm the investigation. If they never find out, nobody can stop the abuse."},
            {t:"Journalists may never be watched, whatever they do", why:"The court asked for better protection for journalists. It didn’t say “never.”"},
            {t:"All surveillance must be shown to the public each month", why:"The case was about telling the person who was watched, not the whole public."}
          ]
        },
        {
          id:"t7u5-l4-x5",
          after:6,
          type:"order",
          q:"Put these events about Section 702 in order.",
          items:[
            {t:"The law behind the program expires", why:"The law expired in June 2026."},
            {t:"Collection continues under certificates that were already approved", why:"Because of these certificates, the program could go on after June."},
            {t:"The House and the Senate vote for a short extension", why:"Both the House and the Senate voted in December 2026."},
            {t:"The government publishes the secret court’s opinion, with some parts hidden", why:"The government has to do this after the votes. It’s one of the conditions."},
            {t:"The extension ends, unless there is a new law", why:"The bill gives June 17, 2027, as the end date."}
          ]
        },
        {
          id:"t7u5-l4-x6",
          after:7,
          type:"spot",
          q:"Imagine this draft law. Tap the parts that fail one of the six questions.",
          ask:"fails a question",
          parts:[
            {t:"Police may collect phone data to investigate murder and kidnapping,", flag:false, why:"These crimes are serious, and the purpose is clearly named."},
            " ",
            {t:"and for any other purpose that the minister finds useful.", flag:true, why:"“Any other purpose” allows function creep, because the minister can keep adding new uses."},
            " ",
            {t:"A judge must approve each request.", flag:false, why:"The judge is independent of the police."},
            " ",
            {t:"These rules are secret.", flag:true, why:"A law must be public, so that people can know when it applies."},
            " ",
            {t:"The data is deleted after 60 days.", flag:false, why:"There’s a clear limit on how long the police keep the data."},
            " ",
            {t:"Nobody will ever be told that they were watched.", flag:true, why:"If people never find out, they can’t complain, even when the case is over."}
          ]
        },
        {
          id:"t7u5-l4-x7",
          type:"explain",
          q:"A colleague says, “After an attack, it’s wrong to worry about privacy. Give the police everything they ask for.” Reply in 4–6 sentences. Take the fear seriously, and explain why limits still matter.",
          size:"4–6 sentences",
          model:"I understand that. After an attack, people want to know that everything possible is being done, and the police do need strong tools. But powers that are created in a week often stay for twenty years, and other people will use them later for other things. In Singapore, data from a health app turned out to be open to police investigations too, and people were upset because nobody had told them clearly. I’d support strong powers with a judge’s approval and an end date. Then we get the help now, and we have to look at it again when we’re calmer.",
          points:[
            "Takes safety and fear seriously",
            "Explains that powers last and can be used for other purposes",
            "Names at least one limit, such as a judge or an end date",
            "Uses an example or a reason, without attacking the colleague"
          ]
        }
      ],
      apply:{
        intro:"Test a real rule or plan. Choose one from the news in a country you know, or use the emergency plan from this lesson.",
        tasks:[
          {
            t:"Six questions, one page",
            how:[
              "Write the plan in one sentence, with its date and place.",
              "Write the best argument for it, in words that its supporters would accept.",
              "Answer the six questions. Write “not clear” where the source doesn’t say.",
              "Suggest one change that keeps most of the benefit and lowers the risk.",
              "Note where you found the information, and on which day."
            ],
            write:"The plan… The best argument for it… 1… 2… 3… 4… 5… 6… One change… My source and the date…"
          }
        ],
        proof:"One page that states the best argument for a plan, answers six questions and suggests one change."
      },
      read:[
        {
          book:"alstonhr",
          where:"Chapter 5 “National Security, Terrorism and International Humanitarian Law”: the Introduction and Section A “Terrorism: Definitions and Institutional Responses”",
          note:"Long and legal. Look for how states and human rights bodies describe the same powers differently."
        }
      ],
      sources:[
        {
          t:"Malay Mail (February 3, 2021), Singapore Parliament passes bill specifying use of TraceTogether, SafeEntry data",
          url:"https://www.malaymail.com/news/singapore/2021/02/03/singapore-parliament-passes-bill-specifying-use-of-tracetogether-safeentry/1946458"
        },
        {
          t:"Ministry of Digital Development and Information, Singapore (January 2024), Discontinuation of TraceTogether and SafeEntry",
          url:"https://www.mddi.gov.sg/newsroom/20240105/"
        },
        {
          t:"Lawfare (2020), Metadata collection violated FISA, Ninth Circuit rules (United States v. Moalin)",
          url:"https://www.lawfaremedia.org/article/metadata-collection-violated-fisa-ninth-circuit-rules"
        },
        {
          t:"US Privacy and Civil Liberties Oversight Board (July 2, 2014), Report on the surveillance program operated under Section 702",
          url:"https://www.nsa.gov/about/civil-liberties/resources/assets/files/pclob_section_702_report.pdf"
        },
        {
          t:"European Court of Human Rights (May 25, 2021), Big Brother Watch and Others v. the United Kingdom, press release",
          url:"https://www.statewatch.org/media/2443/echr-bulk-surveillance-uk-bbw-judgment-pr-25-5-21.pdf"
        },
        {
          t:"Constitutional Court of South Africa (February 4, 2021), AmaBhungane v Minister of Justice [2021] ZACC 3",
          url:"https://www.saflii.org/za/cases/ZACC/2021/3.html"
        },
        {
          t:"Constitutional Court of South Africa (July 25, 2025), President v Speaker of the National Assembly [2025] ZACC 12",
          url:"https://www.saflii.org/za/cases/ZACC/2025/12.html"
        },
        {
          t:"ZwillGen (December 21, 2026), Section 702 reauthorization update: Senate passes conditional extension through June 2027",
          url:"https://www.zwillgen.com/law-enforcement/fisa-section-702-reauthorization-extension-through-june-2027/"
        }
      ]
    },
    {
      id:"t7u5-l5",
      title:"Privacy across cultures",
      minutes:55,
      hook:{
        q:"In 2017, nine judges of India’s Supreme Court answered a question that sounds simple. What was it?",
        options:[
          "Is privacy a basic right under India’s constitution?",
          "May the police read text messages?",
          "Should India leave the internet?",
          "Is a photo of a crowd art?"
        ],
        answer:0,
        reveal:"**Is privacy a basic right?** All nine said yes, on August 24, 2017. The word “privacy” isn’t in the list of rights in India’s constitution, and the government’s lawyers had argued that it wasn’t a basic right there. The case raised a larger question, and this lesson is about it: is privacy a universal need, or an idea that some cultures have and others don’t?"
      },
      goals:[
        "Explain what India’s judges decided in 2017, and what the same court decided a year later",
        "Compare ideas of privacy from several cultures, using scholars from those places",
        "Present the case for and against “privacy is universal”",
        "Ask about privacy in a respectful way when norms differ"
      ],
      learn:[
        {
          h:"Nine judges and one word",
          body:[
            {
              lead:"India has the world’s largest system of digital identity. Aadhaar gives each person a 12-digit number, linked to fingerprints and scans of the eyes."
            },
            "A retired judge, K. S. Puttaswamy, went to court against it. The government answered with a basic point: older decisions had said that the constitution contains no general right to privacy. So nine judges first had to settle that question. They found the right in other promises of the constitution, such as life, liberty and dignity.",
            "A year later, in September 2018, a smaller group of judges decided about Aadhaar itself. The majority **allowed** it, mainly because it helps poor people receive food and money that they have a right to. They also set limits, for example on its use by private companies. One judge disagreed strongly and would have rejected the law.",
            {
              table:[
                ["Year", "Question", "Answer"],
                ["2017", "Is privacy a basic right?", "Yes, all nine judges"],
                ["2018", "Is the identity system allowed?", "Yes, by a majority, with limits"]
              ]
            },
            "The two answers fit together. A right can be real and still be weighed against other things. The story continued abroad: in 2019, Jamaica’s Supreme Court struck down a law for a compulsory identity system, and it drew on the opinion of the Indian judge who had disagreed."
          ]
        },
        {
          h:"One need, many habits",
          body:[
            "In 1977, the psychologist Irwin Altman asked in an article whether privacy is found in all cultures. He looked at studies of very different societies. In some, people had almost no walls, and in others there were many.",
            "His answer had two parts. People everywhere seem to have ways to control how open or closed they are to others. But the **ways** differ a lot. Where houses are open, people may use rules of politeness: they don’t look, don’t ask, or turn toward the wall.",
            {
              ex:"In one home, a closed door means “please don’t come in.” In another home there are no doors, and a person who sits with their back to the room is left alone.",
              label:"Example: two signals for the same wish"
            },
            "This gives us a useful habit. If you don’t see **your** kind of privacy in a place, look for another kind before you decide that there is none."
          ]
        },
        {
          h:"What scholars say about where they live and work",
          body:[
            "People often make large claims such as “Asians care less about privacy.” Scholars who study these societies closely tell a more interesting story.",
            {
              table:[
                ["Place", "A common claim", "What these scholars found"],
                [
                  "Japan",
                  "“Privacy is a foreign idea in Japan. Even the word is borrowed.”",
                  "Andrew Adams, Kiyoshi Murata and Yohko Orito (2009) disagree. They argue that people in Japan have a strong sense of who should know what, and that it was long protected by social rules more than by law."
                ],
                [
                  "China",
                  "“Privacy means something shameful.”",
                  "Lü Yao-Huai (2005) explains that an older word was close to “shameful secret,” and that the idea changed quickly from the 1980s. Personal privacy became a normal thing to want."
                ],
                [
                  "Southern Africa",
                  "“In Ubuntu, the community comes first, so privacy isn’t important.”",
                  "Hanno Olinger, Johannes Britz and Martin Olivier (2007) saw a real tension between Ubuntu and privacy. Alex Makulilo (2016) warned against using culture to explain why privacy laws came late. Politics and economics matter too."
                ]
              ]
            },
            "**Ubuntu** is a tradition of thought in southern Africa. It is often summed up as the idea that a person becomes a person through other people.",
            "Researchers in the “Why We Post” project at University College London add a surprise. In a factory town in China, many young workers shared rooms and had little private space. For some of them, social media gave **more** privacy than their daily life did."
          ]
        },
        {
          h:"Whose data is it: mine or ours?",
          body:[
            "Most privacy laws protect one person at a time. Some communities say that this misses something.",
            "In Aotearoa New Zealand, the Māori data network Te Mana Raraunga published principles in 2018. They say that data about Māori people, land and culture also concerns the group. A DNA sample is one example. When one person gives it, it also says something about their relatives and ancestors. So the group should have a say in how it’s used. Working with Data has more on this idea ({{data-power}}).",
            {
              fig:"<svg viewBox=\"0 0 340 300\"><defs><marker id=\"t7u5m5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"80\" y=\"8\" width=\"180\" height=\"48\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"37\" text-anchor=\"middle\">A piece of data</text><path class=\"d-ink\" d=\"M110 56 L80 84\" stroke-width=\"2\" marker-end=\"url(#t7u5m5)\"/><path class=\"d-ink\" d=\"M230 56 L260 84\" stroke-width=\"2\" marker-end=\"url(#t7u5m5)\"/><rect class=\"d-sage\" x=\"10\" y=\"88\" width=\"152\" height=\"96\" rx=\"9\" stroke-width=\"2\"/><text x=\"86\" y=\"117\" text-anchor=\"middle\">“Mine”</text><text class=\"s\" x=\"86\" y=\"133\" text-anchor=\"middle\">I decide.</text><text class=\"s\" x=\"86\" y=\"149\" text-anchor=\"middle\">My rights,</text><text class=\"s\" x=\"86\" y=\"165\" text-anchor=\"middle\">my consent</text><rect class=\"d-lup\" x=\"178\" y=\"88\" width=\"152\" height=\"96\" rx=\"9\" stroke-width=\"2\"/><text x=\"254\" y=\"117\" text-anchor=\"middle\">“Ours”</text><text class=\"s\" x=\"254\" y=\"133\" text-anchor=\"middle\">We decide.</text><text class=\"s\" x=\"254\" y=\"149\" text-anchor=\"middle\">Family, community,</text><text class=\"s\" x=\"254\" y=\"165\" text-anchor=\"middle\">ancestors</text><path class=\"d-ink\" d=\"M86 184 L130 212\" stroke-width=\"2\" marker-end=\"url(#t7u5m5)\"/><path class=\"d-ink\" d=\"M254 184 L210 212\" stroke-width=\"2\" marker-end=\"url(#t7u5m5)\"/><rect class=\"d-rose\" x=\"20\" y=\"216\" width=\"300\" height=\"74\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"242\" text-anchor=\"middle\">Hard cases need both</text><text class=\"s\" x=\"170\" y=\"258\" text-anchor=\"middle\">a DNA test, a photo of a ceremony,</text><text class=\"s\" x=\"170\" y=\"274\" text-anchor=\"middle\">a family story online</text></svg>",
              alt:"A piece of data leads to two boxes. Mine: I decide, with my rights and my consent. Ours: we decide, as a family or community. Both lead to a third box: hard cases need both, such as a DNA test, a photo of a ceremony, or a family story online.",
              cap:"One piece of data can belong to a person and a group at the same time."
            },
            "You don’t need to be part of an Indigenous community to meet this problem. When you post a photo of your grandmother’s birthday, whose photo is it?"
          ]
        },
        {
          h:"Your turn 1: spot the lazy thinking",
          body:[
            {h:"Your turn 1"},
            "Here is practice text from a report. Imagine that a colleague wrote it for a company that wants to launch an app in several countries:",
            {
              ex:"“In Country A, people share everything, so we don’t need a privacy page there. In Country B, privacy is very important, because it’s a Western country.”",
              label:"Practice text"
            },
            "Name two problems. Then rewrite it in two or three sentences that would help the company more."
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              list:[
                "It treats a whole country as one person. Age, city, class and gender can matter more than nationality.",
                "It confuses **what people show** with **what they want to control**. Someone who shares holiday pictures may be very careful about money or health.",
                "It says that privacy is Western. The table above shows debates about it in Japan, China and southern Africa."
              ]
            },
            {
              ex:"“People in both countries want to control some information, but perhaps not the same kinds. Let’s ask 20 users in each country what they would never want a neighbor, an employer or the government to see. Then we’ll write a clear privacy page for everyone.”",
              label:"Model rewrite"
            }
          ]
        },
        {
          h:"Two ideas inside “the West”",
          body:[
            "Even “Western privacy” isn’t one thing. In 2004, the legal scholar James Whitman compared Europe and the United States. In his view, European law is mostly about **dignity**: not being shamed or shown to the public in a way you didn’t choose. American law is mostly about **liberty**: keeping the government out of your home.",
            "This explains some misunderstandings. Many Americans find it strange that a court in Europe can stop a newspaper from printing certain photos. Many Europeans find it strange that a company in the US can sell so much information about its customers. Each side may think that the other “doesn’t care about privacy.”",
            "Whitman describes tendencies, and there are plenty of exceptions on both sides."
          ]
        },
        {
          h:"Is privacy universal?",
          body:[
            {
              table:[
                ["Yes, at its center", "Be careful with “universal”"],
                [
                  "People in every society studied find ways to be left alone or to keep something back. The forms change. The need doesn’t.",
                  "If you look for something hard enough, you’ll find it. Calling every polite habit “privacy” may push one culture’s idea onto others."
                ],
                [
                  "The right is in the Universal Declaration of Human Rights and in treaties that most countries have joined.",
                  "Treaties were shaped by some countries more than others. Rules made for one person at a time can overlook families and communities."
                ],
                [
                  "“Our culture doesn’t need privacy” is often said by people with power, and rarely by those who are watched.",
                  "“Your culture has no privacy” is often said by outsiders. Both sentences should make us ask who is speaking."
                ]
              ]
            },
            "Serious people defend each column. Some take a middle position: the need is common, and the rules should be made locally, by the people who’ll live under them.",
            "The scholar Payal Arora (2019) adds a warning for both sides. Research has often assumed that poor people in the Global South care about food and income, and have no time to care about privacy. When researchers ask, they find people who care, and who have thought about it a lot."
          ]
        },
        {
          h:"Your turn 2: ask before you act",
          body:[
            {h:"Your turn 2"},
            "Imagine that you organize an exchange between two schools in different countries. You want to post photos and first names on a public page. Write a short message to the other school’s teacher. Ask about their habits without guessing, and offer at least two choices."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"Hello! We’d love to share some moments from the visit. Schools have different rules and habits about photos, so I’d like to ask about yours first. We could use a page that only families can open, or a public page with group photos and no names. We could also skip photos completely. What would your students and their families be comfortable with?",
              label:"Model answer"
            },
            "The message doesn’t say “I know that in your culture…” It also makes “no photos” an easy answer. That matters, because a polite guest may not want to refuse.",
            {key:"Don’t ask, “Do they care about privacy?” Ask, “What do people here protect, from whom, and how?”"}
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "How it may show"],
                ["Working in another country", "Questions about age, salary or marriage may be friendly in one place and rude in another"],
                ["A group chat of relatives", "One person’s good news may be another person’s secret"],
                ["A travel photo", "People at a market or a ceremony may not want to be in it. Ask first"],
                ["A research project", "A community leader may need to agree, as well as each person"]
              ]
            }
          ]
        },
        {
          h:"Common misunderstandings",
          body:[
            {
              table:[
                ["Misunderstanding", "Closer to the truth"],
                ["“Privacy is a Western idea.”", "Many societies have rules about what may be seen and told. The words and laws differ."],
                ["“People who live closely together don’t mind.”", "They may have strong rules about not looking and not asking."],
                ["“India’s court rejected the ID system.”", "It confirmed the right to privacy in 2017, and allowed the system, with limits, in 2018."],
                ["“A culture has one opinion.”", "People within one country disagree, as the judges and scholars in this lesson did."]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["tas-group-privacy", "tas-privacy-norm", "right-to-privacy", "indigenous-data-sovereignty"]}]}
      ],
      try:[
        {
          id:"t7u5-l5-x1",
          after:0,
          type:"mcq",
          q:"India’s Supreme Court ruled on privacy in 2017 and on the identity system Aadhaar in 2018. How do the two decisions fit together?",
          options:[
            {t:"The second decision removed the basic right that the first one had created", why:"The right stayed. In the second decision, the court used it to set limits."},
            {
              t:"Privacy is a basic right that can be weighed against other goals",
              ok:true,
              why:"First the court confirmed the right. Then it used this right to judge the identity system."
            },
            {
              t:"The court decided that the poor have no right to privacy",
              why:"The court didn’t say this. The majority thought that helping people receive support was a strong reason for the system."
            },
            {t:"The two decisions were made in different countries", why:"Both decisions came from India’s Supreme Court. A court in Jamaica referred to the case later."}
          ]
        },
        {
          id:"t7u5-l5-x2",
          after:2,
          type:"match",
          q:"Match each scholar with the main point.",
          pairs:[
            ["Altman, 1977", "The need is widespread, but the ways to protect it differ", "Altman compared studies of many societies."],
            [
              "Adams, Murata and Orito, 2009",
              "Japan has a strong sense of information privacy of its own",
              "The three authors were answering the claim that privacy is foreign to Japan."
            ],
            ["Makulilo, 2016", "Culture alone doesn’t explain why privacy laws came late in Africa", "Makulilo says that politics and economics matter too."],
            ["Whitman, 2004", "Europe stresses dignity, and the United States stresses liberty", "Whitman compared two Western traditions."]
          ]
        },
        {
          id:"t7u5-l5-x3",
          after:3,
          type:"sort",
          q:"Does each situation concern mainly one person’s data, or also a group’s?",
          buckets:["Mainly one person", "Also a group"],
          items:[
            {t:"Your password for a bank account", b:0, why:"The password is only about you and your account."},
            {t:"A DNA test that shows a family illness", b:1, why:"Your relatives share part of the result, because the illness runs in the family."},
            {t:"A recording of a community’s sacred song", b:1, why:"The song belongs to the whole community, not only to the singer."},
            {t:"Your shoe size in a store’s records", b:0, why:"Your shoe size is about you, and it says little about other people."},
            {t:"A list of phone contacts that you upload to an app", b:1, why:"You’d also be giving the app other people’s names and numbers."}
          ]
        },
        {
          id:"t7u5-l5-x4",
          after:2,
          type:"spot",
          q:"This is practice text for a travel blog. Tap the sentences that make a claim about a whole culture without evidence.",
          ask:"is a claim without evidence",
          parts:[
            {t:"My host family in the village had one large room.", flag:false, why:"The writer saw the room, so this is an observation."},
            " ",
            {t:"These people have no idea of privacy.", flag:true, why:"The writer judges a whole group here, and may have missed other signals."},
            " ",
            {
              t:"When my host turned to face the wall, everyone stopped talking to him.",
              flag:false,
              why:"The writer saw this happen, and it’s a good clue about a privacy rule."
            },
            " ",
            {t:"In my country, of course, everybody respects privacy.", flag:true, why:"“Everybody” is a large claim, and the writer gives no evidence for it."},
            " ",
            {t:"I asked before I took photos, and two people said no.", flag:false, why:"The writer tells us what happened. Asking first is also a respectful habit."}
          ]
        },
        {
          id:"t7u5-l5-x5",
          after:6,
          type:"mcq",
          q:"A European newspaper is stopped from printing holiday photos of a private person. James Whitman compared Europe and the United States. Which of his ideas is at work?",
          options:[
            {t:"Liberty: keeping the government out of the home", why:"Whitman links this idea with American law. The problem in this case is a newspaper, not the government."},
            {t:"Dignity: control over how you are shown to the public", ok:true, why:"Whitman sees this kind of control as the center of European privacy law."},
            {t:"Ownership: the person owns the beach in the photo", why:"Whitman’s comparison isn’t about who owns the place in a photo."},
            {t:"Safety: photos can help thieves", why:"This may be true, but Whitman doesn’t compare it."}
          ]
        },
        {
          id:"t7u5-l5-x6",
          after:7,
          type:"sort",
          q:"Which side does each argument support?",
          buckets:["Privacy is universal at its center", "Be careful with “universal”"],
          items:[
            {t:"Every society that was studied has ways to be left alone", b:0, why:"If every society has ways to be alone, people everywhere seem to share this need."},
            {t:"A rule for single persons can overlook families", b:1, why:"A rule for single persons is one model, and it doesn’t fit everyone."},
            {t:"Almost every country has joined a treaty that protects it", b:0, why:"If almost every country agrees, that’s evidence for a shared idea."},
            {t:"Researchers may see their own idea everywhere", b:1, why:"The warning is about researchers and how they look at other societies."}
          ]
        },
        {
          id:"t7u5-l5-x7",
          type:"explain",
          q:"Someone at work says, “We can publish the staff photos from our office abroad. They’re very open people over there.” Reply politely, and suggest what to do.",
          size:"3–5 sentences",
          model:"They may well be happy with it, but I don’t think we can know that from here. People who are open in conversation can still be careful about photos online. Rules also differ, and their law may ask for permission. Could we write to the team, show them the photos, and let each person choose yes, no or without a name?",
          points:[
            "Questions the generalization without anger",
            "Separates being friendly from wanting to be published",
            "Suggests asking the people concerned",
            "Offers an easy way to say no"
          ]
        }
      ],
      apply:{
        intro:"Compare privacy habits in two groups that you know: two families, two workplaces, two generations, or two countries. Leave out names, and don’t write down anyone’s secrets.",
        tasks:[
          {
            t:"A map of what is protected",
            how:[
              "Draw a table with three columns: From neighbors, From the boss, From the government.",
              "For each group, write what people usually keep back in each column.",
              "Add **how** they do it: a closed door, a joke, silence, a second account.",
              "Mark one place where you’re not sure. Ask someone, if you can.",
              "Write two sentences: one thing the groups share, and one that differs."
            ],
            write:"Group 1… Group 2… What both protect… What differs… What I’m not sure about…"
          }
        ],
        proof:"A small table for two groups, with one similarity, one difference and one open question."
      },
      read:[
        {
          book:"alstonhr",
          where:"Chapter 7 “Conflict in Culture, Tradition and Practices: Challenges to Universalism”, Section A “Universalism and Cultural Relativism”",
          note:"The wider debate about universal rights and culture, from several sides."
        },
        {
          book:"ospol",
          where:"Chapter 4, Section 4.3 “The Right to Privacy, Self-Determination, and the Freedom of Ideas”",
          note:"Shorter and easier. It compares how different constitutions treat privacy."
        }
      ],
      sources:[
        {
          t:"Supreme Court Observer, Fundamental right to privacy: Justice K. S. Puttaswamy v Union of India (August 24, 2017)",
          url:"https://www.scobserver.in/court-case/fundamental-right-to-privacy"
        },
        {
          t:"Columbia Global Freedom of Expression, Puttaswamy v. Union of India (II), 2018",
          url:"https://globalfreedomofexpression.columbia.edu/cases/puttaswamy-v-union-of-india-ii"
        },
        {
          t:"Columbia Global Freedom of Expression, Robinson v. Attorney General of Jamaica, 2019",
          url:"https://globalfreedomofexpression.columbia.edu/cases/robinson-v-attorney-general/"
        },
        {t:"Adams, Murata & Orito (2009), The Japanese sense of information privacy, AI & Society", url:"https://dx.doi.org/10.1007/s00146-009-0228-z"},
        {
          t:"Lü Yao-Huai (2005), Privacy and data privacy issues in contemporary China, Ethics and Information Technology",
          url:"https://link.springer.com/doi/10.1007/s10676-005-0456-y"
        },
        {
          t:"Makulilo (2016), “A person is a person through other persons”: A critical analysis of privacy and culture in Africa, Beijing Law Review",
          url:"https://dx.doi.org/10.4236/blr.2016.73020"
        },
        {
          t:"Te Mana Raraunga (October 2018), Principles of Māori Data Sovereignty",
          url:"https://online.op.ac.nz/assets/LearningTeachingDevelopment/TMR+Maori+Data+Sovereignty+Principles+Oct+2018.pdf"
        }
      ]
    },
    {
      id:"t7u5-l6",
      title:"Data protection laws compared",
      minutes:60,
      hook:{
        q:"In July 2024, one country’s consumer protection agency fined Meta, the owner of WhatsApp and Facebook, 220 million US dollars over how it treated users’ data. Which country was it?",
        options:["Canada", "Nigeria", "Germany", "Japan"],
        answer:1,
        reveal:"**Nigeria.** A second Nigerian office, the data protection commission, also ordered Meta to pay 32.8 million dollars, and that case ended in a settlement in October 2025. Meta appealed against the first fine, and a tribunal upheld it in April 2025. Strong data protection is often described as a European subject. This lesson compares laws from six places on five continents, and shows you how to read any of them."
      },
      goals:[
        "Compare data protection laws with the same five questions",
        "Read a dated table without mixing up “passed,” “in force” and “proposed”",
        "Explain why the same company can treat people differently from place to place",
        "Present both sides of the debate about strict laws"
      ],
      learn:[
        {
          h:"A fine in Abuja",
          body:[
            {
              lead:"Nigeria passed its Data Protection Act in 2023. Within two years, its offices were in a dispute with one of the largest companies in the world."
            },
            "The consumer agency’s complaint was partly about **unequal treatment**. It said that people in Nigeria had been given less choice over how WhatsApp shares data than people in Europe. Meta rejected the findings and appealed. In April 2025, a tribunal upheld the fine.",
            "The data commission’s case ended in another way. In April 2026, Nigerian news media reported that the 32.8 million dollars had been canceled in the settlement. The commission disagreed. It said that the penalty had been reduced, that part had been paid, and that Meta had promised to improve how it handles data. The exact sum wasn’t published. You could call this a sensible deal that changes how a company acts, or a retreat.",
            "The story shows three things that this lesson uses again. A law needs an office that enforces it. A fine in the news isn’t always the end. And the protection you get may depend on where you live."
          ]
        },
        {
          h:"Five questions for any law",
          body:[
            "Digital Foundations explains the basic rights, and how to use them ({{data-protection-laws}}). To compare laws, ask five questions.",
            {
              fig:"<svg viewBox=\"0 0 340 346\"><defs><marker id=\"t7u5m6\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-gold\" x=\"20\" y=\"8\" width=\"300\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"34\" text-anchor=\"middle\">1 Who must obey?</text><text class=\"s\" x=\"170\" y=\"50\" text-anchor=\"middle\">companies only, or the state too?</text><rect class=\"d-gold\" x=\"20\" y=\"76\" width=\"300\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"102\" text-anchor=\"middle\">2 What is the starting point?</text><text class=\"s\" x=\"170\" y=\"118\" text-anchor=\"middle\">ask first, or stop when told?</text><rect class=\"d-lup\" x=\"20\" y=\"144\" width=\"300\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"170\" text-anchor=\"middle\">3 What can I do?</text><text class=\"s\" x=\"170\" y=\"186\" text-anchor=\"middle\">see, correct, delete, object</text><rect class=\"d-sage\" x=\"20\" y=\"212\" width=\"300\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"238\" text-anchor=\"middle\">4 Who enforces it?</text><text class=\"s\" x=\"170\" y=\"254\" text-anchor=\"middle\">how independent, and how many staff?</text><rect class=\"d-rose\" x=\"20\" y=\"280\" width=\"300\" height=\"58\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"306\" text-anchor=\"middle\">5 What is in force today?</text><text class=\"s\" x=\"170\" y=\"322\" text-anchor=\"middle\">passed, started, or only proposed?</text></svg>",
              alt:"Five boxes. One, who must obey: companies only, or the state too? Two, what is the starting point: ask first, or stop when told? Three, what can I do: see, correct, delete, object? Four, who enforces it: how independent, and how many staff? Five, what is in force today: passed, started, or only proposed?",
              cap:"Question 5 is the one that people forget most easily."
            },
            "Question 2 needs an explanation. In an **opt-in** system, a company needs a legal reason, such as your agreement, **before** it uses your data. In an **opt-out** system, it may start, and you have the right to tell it to stop. Most of the world’s newer laws are closer to opt-in. Most US state laws are closer to opt-out, except for sensitive data."
          ]
        },
        {
          h:"Six places, one table",
          body:[
            "This is the situation as of December 2026.",
            {
              table:[
                ["Place and law", "Special features", "What is new"],
                [
                  "**European Union:** GDPR, applied since 2018",
                  "Covers companies and most public offices. Independent authorities in each country",
                  "Changes are being discussed (see below). The main rules still apply"
                ],
                [
                  "**Brazil:** LGPD, in force since 2020",
                  "Close to the GDPR in structure. A national authority enforces it",
                  "In 2026, the EU and Brazil recognized each other’s level of protection"
                ],
                [
                  "**India:** Digital Personal Data Protection Act, 2023",
                  "Duties for users too. The government can free its own offices from parts of the law",
                  "Rules came in November 2025. Most duties start 18 months later, in May 2027"
                ],
                [
                  "**China:** Personal Information Protection Law, in force since November 1, 2021",
                  "Strict for companies, and some rules for state offices. Enforced by government departments",
                  "Rules on face recognition were added in 2025"
                ],
                ["**Nigeria:** Data Protection Act, 2023", "A national commission. The consumer agency is active too", "A settlement with Meta in October 2025"],
                [
                  "**United States:** no general national law",
                  "Laws for some areas, such as health and children. The states add their own",
                  "By October 2026, 24 states had a broad privacy law"
                ]
              ]
            },
            {tip:"A table like this gets old quickly. Write the date on every comparison you make, and look for the latest information before you rely on it."}
          ]
        },
        {
          h:"Your turn 1: use the table",
          body:[
            {h:"Your turn 1"},
            "Answer from the table and the five questions. Use one sentence for each.",
            {
              ol:[
                "Imagine that a company in India ignores a user’s request in January 2027. Can the user already rely on the new duties?",
                "A friend says, “The United States has no privacy law.” What would you correct?",
                "Which column would you check first if you read this lesson in 2028?"
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              ol:[
                "Mostly not yet. The law was passed in 2023, but most duties start in May 2027. The company’s own promises and other laws may still help.",
                "There’s no **general national** law. There are national laws for some areas, and by October 2026, 24 states had their own broad laws.",
                "“What is new.” The column about features changes more slowly."
              ]
            },
            "The first answer shows the difference between three words. **Passed** means that lawmakers agreed. **In force** means that people must obey. **Proposed** means that someone would like it to become law."
          ]
        },
        {
          h:"Proposed isn’t law: Europe in 2026",
          body:[
            "In November 2025, the European Commission proposed changes to the GDPR and to the rules about cookies, as part of a package called the Digital Omnibus. The aim was simpler rules, and lower costs for companies.",
            "Governments of the EU countries agreed on their position on October 21, 2026. They kept some ideas and dropped others. For example, they kept the existing meaning of “personal data.” The European Parliament was still working on its position in December 2026, and then the two must agree. So a headline such as “Europe weakens the GDPR” or “Europe saves the GDPR” came too early. **Nothing in this part had changed the law yet.**",
            {
              ex:"“In 2026, the EU was **discussing** changes to the GDPR. The governments had agreed on their position, and the Parliament hadn’t.”",
              label:"Example: a careful sentence about a moving law"
            }
          ]
        },
        {
          h:"How a law travels",
          body:[
            "Why do laws in Brazil, Nigeria and Kenya look a little like the GDPR? There are several reasons, and they work at the same time.",
            {
              list:[
                "**Trade.** The EU can declare that another country protects data well enough. This is called an [[tas-adequacy|adequacy decision]]. Data can then move there almost as easily as inside the EU.",
                "**Convenience.** A global company may build one system for the strictest customers and use it elsewhere. It may also choose not to, as the Nigerian agency complained.",
                "**Learning.** Lawmakers read what others have tried. Convention 108 of the Council of Europe, from 1981, is older than the GDPR, and countries outside Europe have joined it.",
                "**Local reasons.** India’s law follows the court decision in Lesson 5. China’s law came after public complaints about leaks and about apps that collected too much."
              ]
            },
            "Some scholars praise this as a rise in standards. Others see a risk: a poor country may copy a long law and have only a few people to enforce it."
          ]
        },
        {
          h:"Are strict laws worth the cost?",
          body:[
            {
              table:[
                ["In favor of strict laws", "In favor of lighter laws"],
                [
                  "People can’t check what a company does with their data. The law has to do it for them.",
                  "Long rules are easy for giants with lawyers and hard for small companies. They can make the giants stronger."
                ],
                [
                  "Trust is good for business. Customers use a service more if they feel safe.",
                  "New ideas disappear. A 2022 study of Google’s app store linked the start of the GDPR to the exit of many apps, and to far fewer new ones."
                ],
                [
                  "Leaks and misuse cost people money, time and sometimes safety. These costs don’t appear in a company’s accounts.",
                  "Consent pop-ups cost everyone time, and few people read them. Protection on paper isn’t protection."
                ],
                ["Without a fine, a rule is only a request.", "Rules can be aimed at real harm, such as fraud, and leave harmless uses alone."]
              ]
            },
            "Read the study with care. It looked at the number of apps and how much people used them. Some of the lost apps may have been useful, and some may have collected data without a good reason. The number alone doesn’t tell you which.",
            "What could change a mind? Studies of whether people are harmed less where the law is strict. They are difficult, because nobody has a perfect count of harm."
          ]
        },
        {
          h:"Your turn 2: explain a difference",
          body:[
            {h:"Your turn 2"},
            "Imagine two cousins who use the same shopping app. One is in Brazil and one is in a US state without a broad privacy law. The cousin in Brazil can ask to have her data deleted. The other looks for the same button and can’t find it.",
            "Explain why in two or three sentences, without calling the company or the country bad. Then suggest one thing that the second cousin can try."
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"The app follows the law of each place. Brazil’s law gives people the right to ask for deletion, and in your state there may be no such rule for this kind of app, so the company doesn’t have to offer it. You could still write and ask, because some companies offer the same choice to everyone. You can also share less from now on.",
              label:"Model answer"
            },
            "Notice the careful words “may be” and “this kind of app.” Even without a broad law, a special rule could apply, for example for health or for children.",
            {key:"Compare laws with the same questions, on the same day, and check what is in force."}
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What to notice"],
                ["The end of a privacy policy", "Separate parts for California, the EU or Brazil. The differences are the laws"],
                ["News about a record fine", "Is it final, under appeal, or settled?"],
                ["A job in an international office", "Customer lists may not be sent to another country without a check"],
                ["A form from a public office", "Does the law apply to the state too, and who oversees it?"]
              ]
            }
          ]
        },
        {
          h:"Common misunderstandings",
          body:[
            {
              table:[
                ["Misunderstanding", "Closer to the truth"],
                ["“Only Europe protects data.”", "Well over 100 countries have a data protection law."],
                ["“The law was passed, so I have the right now.”", "Many laws start in steps. Look for the date of each part."],
                ["“A strict text means strong protection.”", "It depends on the office, its staff, and whether people know their rights."],
                ["“China has no privacy law.”", "It has a detailed one for companies. The debate is about how far it limits the state."]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["tas-opt-in-opt-out", "tas-adequacy", "gdpr", "data-protection-authority"]}]}
      ],
      try:[
        {
          id:"t7u5-l6-x1",
          after:5,
          type:"sort",
          q:"As of December 2026: in force, or not in force yet?",
          buckets:["In force", "Not in force yet"],
          items:[
            {t:"The GDPR’s main rules in the EU", b:0, why:"The main rules have applied since 2018."},
            {t:"China’s Personal Information Protection Law", b:0, why:"This law has been in force since November 1, 2021."},
            {t:"The Digital Omnibus changes to the GDPR", b:1, why:"The governments have agreed on their position, but the Parliament hasn’t."},
            {t:"Most duties for companies in India’s 2023 law", b:1, why:"Most of these duties start in May 2027."},
            {t:"Brazil’s LGPD", b:0, why:"The LGPD has been in force since 2020."}
          ]
        },
        {
          id:"t7u5-l6-x2",
          after:1,
          type:"mcq",
          q:"A new app may collect your browsing history until you tell it to stop. Which kind of system is this?",
          options:[
            {t:"Opt-in", why:"In an opt-in system, the company needs a legal reason first, such as your agreement."},
            {t:"Opt-out", ok:true, why:"The company starts without asking, and you have to do something to stop it."},
            {t:"Adequacy", why:"Adequacy is about whether another country protects data well enough."},
            {t:"Self-regulation without any law", why:"There may be a law behind this. In many US states, a law gives you the right to say stop."}
          ]
        },
        {
          id:"t7u5-l6-x3",
          after:2,
          type:"match",
          q:"Match each place with a special feature from the table.",
          pairs:[
            ["United States", "No general national law, but broad laws in 24 states", "There were 24 of these states in October 2026."],
            ["India", "Passed in 2023, with most duties starting in 2027", "India published the rules for this law in November 2025."],
            ["Nigeria", "A data commission, and an active consumer agency", "The commission and the consumer agency both took action against Meta."],
            ["Brazil", "Protection recognized by the EU in 2026, in both directions", "It’s now easier to send data between Brazil and the EU."]
          ]
        },
        {
          id:"t7u5-l6-x4",
          after:7,
          type:"mcq",
          q:"What does the 2022 study of the app store let you say?",
          options:[
            {t:"The GDPR made people’s data less safe", why:"The study counted apps. It didn’t measure how safe people’s data was."},
            {t:"All the apps that left had been misusing data", why:"Some of these apps may have misused data, but the number doesn’t tell us."},
            {t:"Strict laws always harm small companies everywhere", why:"This was one study of one law and one store, so “always” and “everywhere” go too far."},
            {
              t:"The start of the GDPR was linked to many apps leaving and fewer new ones",
              ok:true,
              why:"This sentence reports the link, and it doesn’t say whether the lost apps were good or bad."
            }
          ]
        },
        {
          id:"t7u5-l6-x5",
          after:5,
          type:"spot",
          q:"This is practice text for a news summary, dated December 2026. Tap the parts that are wrong or too early.",
          ask:"is wrong or too early",
          parts:[
            {t:"The European Commission proposed changes to the GDPR in November 2025.", flag:false, why:"The Commission did propose changes in November 2025."},
            " ",
            {t:"The new GDPR has applied since October 2026.", flag:true, why:"In October, the governments only agreed on their position."},
            " ",
            {t:"The European Parliament has not agreed on its position yet.", flag:false, why:"The Parliament still hadn’t agreed on a position in December 2026."},
            " ",
            {t:"So companies can already ignore the old rules.", flag:true, why:"Companies have to follow the old rules until a new law starts."}
          ]
        },
        {
          id:"t7u5-l6-x6",
          after:4,
          type:"order",
          q:"Put the steps in the life of a law in order.",
          items:[
            {t:"Someone proposes a text", why:"The text is only a proposal, so nobody has to follow it yet."},
            {t:"Lawmakers discuss it and change it", why:"Lawmakers can take out many parts of the text at this point."},
            {t:"Lawmakers pass it", why:"The text is a law now, but it may start later."},
            {t:"It comes into force, sometimes in steps", why:"From now on, people have to obey the law."},
            {t:"An office investigates and may order a fine", why:"The office can only do this when the law is in force."},
            {t:"A court confirms, changes or cancels the decision", why:"A court can still change or cancel the fine, so one that you read about in the news may not be final."}
          ]
        },
        {
          id:"t7u5-l6-x7",
          type:"explain",
          q:"A classmate wants to write, “Europe has good privacy laws, and other countries have bad ones.” Explain why this sentence is weak, and suggest a better one.",
          size:"4–6 sentences",
          model:"The sentence judges before it compares. Well over 100 countries have data protection laws, and some, like Brazil’s, are close to the European one. It also doesn’t say what “good” means: clear rights, strong enforcement or low costs? A better sentence would be, “As of December 2026, the EU and Brazil both have broad national laws, while the US has laws in 24 states and no general national one.” Then you can say which difference matters to you, and why.",
          points:[
            "Says that “good” and “bad” need a measure",
            "Gives an example outside Europe",
            "Suggests a sentence that compares the same thing",
            "Includes a date"
          ]
        }
      ],
      apply:{
        intro:"Make a small comparison that you could show to a friend who is moving to another country.",
        tasks:[
          {
            t:"Two places, five questions",
            how:[
              "Choose two places. One can be where you live. At least one should be outside Europe.",
              "Search for the official site of each data protection office, or of the ministry that wrote the law.",
              "Answer the five questions for both. Write “I couldn’t find this” where that’s true.",
              "Write the date at the top.",
              "Finish with one sentence: the difference that would matter most in daily life."
            ],
            write:"Date… Place 1 / Place 2… Who must obey… Starting point… What I can do… Who enforces… In force today… The difference that matters most…"
          }
        ],
        proof:"A dated comparison of two places with five questions and one sentence about daily life."
      },
      read:[
        {
          book:"ofis",
          where:"Chapter 6, Section 6.3 “Data Security and Privacy from a Global Perspective”",
          note:"A business view of laws in several regions. Check the dates against this lesson."
        },
        {book:"camai", where:"Chapter 7 “AI Meets the GDPR”", note:"Advanced. How Europe’s data law applies to AI."}
      ],
      sources:[
        {
          t:"Jurist (July 2024), Nigeria consumer protection agency fines Meta $220M for data privacy violations",
          url:"https://www.jurist.org/news/2024/07/nigeria-consumer-protection-agency-fines-meta-220m-for-data-privacy-violations-and-mandates-compliance-with-new-data-protection-laws/"
        },
        {
          t:"The Nigeria Lawyer (April 28, 2026), “$32.8m fine not cancelled”: the data commission answers news reports about its deal with Meta",
          url:"https://thenigerialawyer.com/32-8m-fine-not-cancelled-ndpc-clarifies-meta-penalty-reduced-under-settlement-deal/"
        },
        {
          t:"Council of the European Union (October 2026), press release on its Digital Omnibus position (on EuropaWire)",
          url:"https://news.europawire.eu/council-of-the-eu-backs-digital-omnibus-changes-to-gdpr-cookie-consent-and-cyber-incident-reporting/eu-press-release/2026/10/22/12/17/03/183831/"
        },
        {
          t:"White & Case (2026), Mutual adequacy between the EU and Brazil",
          url:"https://www.whitecase.com/insight-alert/mutual-adequacy-between-eu-and-brazil-new-era-transatlantic-data-transfers"
        },
        {
          t:"DigiChina, Stanford University, Translation: Personal Information Protection Law of the People’s Republic of China, effective November 1, 2021",
          url:"https://digichina.stanford.edu/work/translation-personal-information-protection-law-of-the-peoples-republic-of-china-effective-nov-1-2021/"
        },
        {
          t:"Press Information Bureau, Government of India (November 2025), DPDP Rules, 2025 notified",
          url:"https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf"
        },
        {
          t:"MultiState (October 28, 2026), Twenty-four states now have comprehensive consumer privacy laws",
          url:"https://www.multistate.us/insider/2026/10/28/twenty-four-states-now-have-comprehensive-consumer-privacy-laws"
        },
        {
          t:"Janssen, Kesler, Kummer & Waldfogel (2022), GDPR and the Lost Generation of Innovative Apps, NBER Working Paper 30028",
          url:"https://www.nber.org/papers/w30028"
        }
      ]
    },
    {
      id:"t7u5-l7",
      title:"Resisting, opting out, and what it costs",
      minutes:70,
      hook:{
        q:"In 2026, people in California could send one free request to hundreds of companies that trade in personal data, and ask them all to delete it. By August, about how many people had signed up?",
        options:["5,000", "50,000", "More than 500,000", "Nearly everyone in the state"],
        answer:2,
        reveal:"**More than 500,000.** That is a lot of people, and also a small part of a state with about 39 million. In December, journalists checked how the companies had answered. Most requests were dealt with in time, and 154 companies missed the deadline at least once. This lesson looks at ways to say no, who can use them, and who can’t. At the end you’ll write a camera policy for a town."
      },
      goals:[
        "Compare ways to opt out, alone and together with others",
        "Explain why consent can fail, even with a button that says “I agree”",
        "Recognize people who can’t opt out, and what would help them",
        "Write a fair camera policy for a town"
      ],
      learn:[
        {
          h:"One button for hundreds of companies",
          body:[
            {
              lead:"A [[data-broker|data broker]] collects facts about people it has never met, and sells them. To say no, you once had to find each company and write to it."
            },
            "California’s answer is a state website, the Delete Request and Opt-out Platform, called DROP. A resident sends one request. Since August 1, 2026, registered data brokers must collect new requests from it at least every 45 days, deal with them, and report back.",
            "Does it work? The news organization CalMatters asked readers to share their results. In December 2026, it published an analysis of 59 people’s reports, about requests to more than 600 companies:",
            {
              list:[
                "Brokers said that they had deleted almost 13,000 records.",
                "154 companies missed the deadline for at least one request. That was about 5% of the requests that were checked.",
                "26 companies had dealt with none of the requests that were due."
              ]
            },
            "The journalists named the limits of their own work. The 59 people were volunteers who cared about privacy. And the reports show what the companies **say** they did."
          ]
        },
        {
          h:"Four ways to say no",
          body:[
            {
              fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t7u5m7\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><rect class=\"d-sage\" x=\"20\" y=\"8\" width=\"300\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\">1 Say no yourself</text><text class=\"s\" x=\"170\" y=\"46\" text-anchor=\"middle\">settings, paper tickets,</text><text class=\"s\" x=\"170\" y=\"62\" text-anchor=\"middle\">another app</text><rect class=\"d-gold\" x=\"20\" y=\"86\" width=\"300\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"108\" text-anchor=\"middle\">2 Send a signal</text><text class=\"s\" x=\"170\" y=\"124\" text-anchor=\"middle\">your browser tells every site:</text><text class=\"s\" x=\"170\" y=\"140\" text-anchor=\"middle\">“don’t sell my data”</text><rect class=\"d-lup\" x=\"20\" y=\"164\" width=\"300\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"186\" text-anchor=\"middle\">3 Act with others</text><text class=\"s\" x=\"170\" y=\"202\" text-anchor=\"middle\">a complaint, a court case,</text><text class=\"s\" x=\"170\" y=\"218\" text-anchor=\"middle\">a union, a campaign</text><rect class=\"d-rose\" x=\"20\" y=\"242\" width=\"300\" height=\"66\" rx=\"9\" stroke-width=\"2\"/><text x=\"170\" y=\"264\" text-anchor=\"middle\">4 Change the rule</text><text class=\"s\" x=\"170\" y=\"280\" text-anchor=\"middle\">so that nobody has to</text><text class=\"s\" x=\"170\" y=\"296\" text-anchor=\"middle\">opt out one by one</text></svg>",
              alt:"Four boxes. One, say no yourself: settings, paper tickets, another app. Two, send a signal: your browser tells every site, don’t sell my data. Three, act with others: a complaint, a court case, a union, a campaign. Four, change the rule, so that nobody has to opt out one by one.",
              cap:"Going down, one person’s effort helps more people, and it takes longer."
            },
            {
              list:[
                "**Alone.** This is quick, and it helps you. Digital Foundations shows how ({{privacy-policies}}).",
                "**By signal.** [[tas-opt-out-signal|Global Privacy Control]] is a setting in some browsers and extensions. It tells each website that you don’t want your data to be sold. In California and some other US states, companies must respect it, and from 2027 a California law requires browsers to offer such a setting. Elsewhere it may have no legal effect.",
                "**Together.** In Kenya, a court case brought by a rights group ended in May 2025 with an order to a project then known as Worldcoin. It had to delete eye scans and other biometric data collected from Kenyans. People had been offered digital tokens for a scan, and the court didn’t accept consent given in this way. The project also hadn’t studied the risks properly first, as Kenya’s law requires.",
                "**By rule.** Ed Bridges in Wales, amaBhungane in South Africa and Judge Puttaswamy in India each started with one case. The result changed the rules for everyone."
              ]
            }
          ]
        },
        {
          h:"Why “I agree” can fail",
          body:[
            "Think of the last cookie window that you saw. Did you read it?",
            "In a 2020 study, researchers looked at consent windows on popular websites in the UK. They found that most didn’t meet basic conditions of European law, for example because refusing was harder than accepting. In a second, small experiment, they tested designs. When the “reject” button was missing from the first page, more people agreed. The wishes of the visitors were probably the same. The design was different.",
            "If you have to decide many times a day, you stop deciding. This is [[tas-consent-fatigue|consent fatigue]]. It has two causes, and they need different answers:",
            {
              table:[
                ["Problem", "What could help"],
                ["Too many questions", "One choice for all sites, or no question at all for harmless uses"],
                ["Unfair questions", "Rules for the design: “no” must be as easy as “yes”"],
                ["No real choice", "A different way to get the same service"]
              ]
            },
            "People also disagree about how much responsibility each person has. Some say that adults should read before they agree, and that too much protection treats them like children. Others say that nobody could read all these texts, and that rules should make the safe choice the normal one."
          ]
        },
        {
          h:"Your turn 1: which way fits?",
          body:[
            {h:"Your turn 1"},
            "Choose the best way (1–4) for each situation, and say why in a few words. More than one answer can be defended.",
            {
              ol:[
                "You’re tired of ads that follow you from one site to the next.",
                "All the delivery riders in a city must turn on their front camera to log in, and some are locked out when it doesn’t recognize them.",
                "An app asks for your contacts, and it works without them."
              ]
            }
          ]
        },
        {
          h:"Check Your turn 1",
          body:[
            {
              table:[
                ["Situation", "A good choice", "Why"],
                ["1. Ads", "2, a signal", "It covers many sites. Where no law supports it, use settings (1) as well"],
                ["2. Riders", "3 or 4", "A single rider who refuses loses the job. Together, riders can ask for a different check or a person to call"],
                ["3. Contacts", "1", "You can simply say no, and it also protects the people in your list"]
              ]
            },
            "The second situation shows the limit of “just opt out.” The question isn’t only **can** you say no. It’s also **what happens to you** if you do."
          ]
        },
        {
          h:"People who can’t opt out",
          body:[
            "Some people pay a high price for “no,” or don’t have it at all.",
            {
              list:[
                "**Someone who needs help from the state.** If food or medicine depends on a fingerprint, refusing isn’t a real choice.",
                "**Someone with a boss.** An employee can’t easily refuse a tracking app on a work phone.",
                "**Someone without money.** A paper ticket or a service without ads often costs more.",
                "**Someone who isn’t a user at all.** A friend uploads a contact list with your number in it. You never agreed."
              ]
            },
            "In 2019, Jamaica’s Supreme Court looked at a law that made everyone register for a national ID with biometric data, and punished people who refused. The court struck it down, and said that the state hadn’t shown why it needed to go so far. The government later passed a new law for a **voluntary** ID. The argument came back in late 2026, when the government planned to require registration for hurricane relief. Critics objected, and one went to court.",
            {
              table:[
                ["For an ID that everyone must have", "For an ID that people can choose"],
                [
                  "It only helps everyone if everyone has it. People without papers can’t open an account or prove their age, and they’re often the poorest.",
                  "A right to food or a school shouldn’t depend on giving your fingerprints. Good service will bring most people in."
                ],
                [
                  "One strong ID prevents fraud, and that saves money for those in need.",
                  "One large store of fingerprints is a prize for thieves, and you can’t change your fingers."
                ],
                [
                  "Many countries have had compulsory ID cards for decades, and they are free societies.",
                  "A card in a drawer is different from a system that records each time it’s used."
                ]
              ]
            },
            "Both sides want poor people to receive what they’re owed. They disagree about the danger on the way."
          ]
        },
        {
          h:"What saying no costs",
          body:[
            "Opting out has a price in time, money and social life. If all your friends use one chat app, leaving it means missing invitations. Some scholars say that whole businesses are built on this ([[surveillance-capitalism]]).",
            {
              ex:"**Time:** 20 minutes to find the setting. **Money:** the version without ads is 3 a month. **Social life:** the football group only uses this app. **What I get:** no tracking of my location. **Decision:** I’ll keep the app and switch off location. I’ll ask the group about another app next season.",
              label:"Example: the price of one “no”"
            },
            "A fair person doesn’t laugh at those who opt out, and doesn’t blame those who don’t. Refusing everything is nearly impossible. Choosing two or three things that matter to you is realistic."
          ]
        },
        {
          h:"Your turn 2: plan a camera policy",
          body:[
            {h:"Your turn 2"},
            "Imagine a town of 40,000 people. After a series of thefts near the station, the mayor wants 30 cameras. Shop owners are in favor. A youth group is against it: teenagers meet at the station because they have nowhere else to go. A company offers face recognition for free for the first year.",
            "Before you write the policy, make notes. Use the questions from this unit.",
            {
              table:[
                ["Lesson", "Question", "Your notes"],
                ["1", "Who is watched, what for, what is kept?", "…"],
                ["2", "Need, choice, limits, honesty: is there a gentler way?", "…"],
                ["3", "Face recognition: yes, no, or only with which rules?", "…"],
                ["4", "What stops function creep? When does it end?", "…"],
                ["5", "Who hasn’t been asked yet?", "…"],
                ["6", "Which law applies, and who enforces it?", "…"],
                ["7", "Who can’t avoid the station?", "…"]
              ]
            }
          ]
        },
        {
          h:"Check Your turn 2",
          body:[
            {
              ex:"1. Everyone at the station is watched, to reduce theft. Keep video for 7 days.\n2. First try better lights and a bicycle room with a lock. Put cameras only where thefts happened.\n3. No face recognition in this trial. “Free for a year” isn’t a reason.\n4. A list of permitted uses. The trial ends after 12 months unless the council votes again.\n5. The teenagers, station staff, people who sleep there, and people who don’t speak the main language.\n6. The national data protection law. The town names one person who is responsible.\n7. People who commute by train.",
              label:"Model notes"
            },
            "Someone else could decide **for** face recognition, with a short list and strict checks, and have an equally good policy. What counts is that the reasons are clear and the limits can be checked. Now write yours. The Writing Lab has the brief and a checklist.",
            {
              lab:"write",
              tool:"draft",
              task:"t7u5-l7-policy",
              words:[200, 400],
              textLabel:"Your brief",
              t:"Unit project: a camera policy for a town",
              prompt:"Write a camera policy for a town of 40,000 people. You may be for or against the cameras, or want fewer. Use the eight parts, and write so that every resident can understand it.",
              text:"**Write a one-page camera policy.**\n\nImagine a town of 40,000 people. There have been thefts near the station. The mayor wants 30 cameras. Shop owners are in favor. A youth group is against it. A company offers face recognition, free for the first year.\n\n**The eight parts**\n\n1. The purpose, in one sentence\n\n2. Where cameras may be, and where they may never be\n\n3. What was tried first, or will be tried as well\n\n4. Face recognition: your rule, and your reason\n\n5. What is kept, for how long, and who may see it\n\n6. What the videos may not be used for\n\n7. How people are told, and how they can complain\n\n8. When the policy ends, and which numbers will be published before the vote\n\n**Against all cameras?** Write a policy that solves the theft problem without them, and use the same eight parts to explain it.",
              rubric:[
                "The purpose is one exact sentence",
                "It names places with and without cameras",
                "It mentions at least one gentler way",
                "The rule on face recognition is clear, and it gives a reason",
                "It says how many days videos are kept, and who may see them",
                "It lists at least one use that is forbidden",
                "A resident can find out how to complain, and to whom",
                "It has an end date, and numbers that will be published",
                "It answers the strongest worry of people who disagree, fairly",
                "A tired reader could understand every sentence"
              ]
            },
            {key:"A good “no” or “yes” to being watched needs three things: a real alternative, a clear limit, and someone who checks."}
          ]
        },
        {
          h:"Where you’ll see this",
          body:[
            {
              table:[
                ["Where", "What you can do"],
                ["A cookie window", "Look for “reject all.” If it’s hidden, that tells you something about the site"],
                ["A form with a star next to “phone number”", "Ask whether it’s needed. Often it isn’t"],
                ["A town meeting about safety", "Ask for the purpose, the days and the end date"],
                ["Advice to “just delete your account”", "Think of who can’t, and what they would lose"]
              ]
            }
          ]
        },
        {
          h:"Common misunderstandings",
          body:[
            {
              table:[
                ["Misunderstanding", "Closer to the truth"],
                [
                  "“If you use it, you agreed to it.”",
                  "Agreement needs a real choice. Kenya’s court looked at how people had been asked, and at what they were offered."
                ],
                [
                  "“Opting out is useless, because they already have everything.”",
                  "Old data gets out of date. Fewer new records and one deletion request can still make a difference."
                ],
                ["“People who don’t opt out don’t care.”", "They may lack time, money or an alternative."],
                ["“Privacy is something you do alone.”", "The largest changes in this unit came from courts, groups and laws."]
              ]
            }
          ]
        },
        {h:"Key terms", body:[{terms:["tas-opt-out-signal", "tas-consent-fatigue", "data-broker", "dark-pattern"]}]}
      ],
      try:[
        {
          id:"t7u5-l7-x1",
          after:0,
          type:"mcq",
          q:"CalMatters studied reports from 59 people who used a California website to ask data brokers to delete their data. 154 companies missed some requests. What can we say?",
          options:[
            {t:"Data brokers have now deleted all the data of Californians", why:"The reports covered only 59 people, and some companies did nothing."},
            {
              t:"The platform has failed, because 154 companies broke the rules",
              why:"These companies missed about 5% of the checked requests, so “failed” goes too far."
            },
            {t:"Anyone in the world can use the platform to delete their data", why:"Only residents of California can use the platform."},
            {t:"Most of this group’s requests were handled in time", ok:true, why:"This sentence talks only about the group of volunteers and doesn’t claim more."}
          ]
        },
        {
          id:"t7u5-l7-x2",
          after:1,
          type:"sort",
          q:"Which way of saying no is this?",
          buckets:["Alone", "By signal", "Together", "By rule"],
          items:[
            {t:"You buy a paper ticket instead of using the app", b:0, why:"You make this choice for yourself, and it helps only you."},
            {t:"Your browser tells every site not to sell your data", b:1, why:"You change one setting, and it tells many sites what you want."},
            {t:"Forty riders write to the company and ask for a person they can call", b:2, why:"The forty riders act as a group."},
            {t:"A new law says that “reject” must be as easy as “accept”", b:3, why:"The law protects everyone, and nobody has to do anything for it."},
            {t:"A rights group takes a company to court for its members", b:2, why:"The members act through their group. If they win, a rule may change too."}
          ]
        },
        {
          id:"t7u5-l7-x3",
          after:2,
          type:"mcq",
          q:"In the 2020 study, more people agreed when the “reject” button was missing from the first page. What does this suggest?",
          options:[
            {t:"People on those sites cared less about privacy", why:"The design was different, not the people. The study gives no sign that they cared less."},
            {t:"The design of a question can change the answer", ok:true, why:"The people got the same question, but more of them agreed when “reject” was harder to find. That’s why some laws have rules for the design."},
            {t:"Everyone who accepts has read the text", why:"The result suggests that many people don’t read it."},
            {t:"Consent windows should have more pages", why:"More pages would make it even harder to say no, and the study showed that this is a problem."}
          ]
        },
        {
          id:"t7u5-l7-x4",
          after:5,
          type:"match",
          q:"Match each person with a change that would help.",
          pairs:[
            ["A father who must scan his finger to get rice", "Another way to prove who he is, such as a card", "With a card, the father has a real choice."],
            [
              "An employee with a tracking app on a work phone",
              "A rule that it’s off outside working hours",
              "It’s hard for a single worker to ask for this alone, so a rule helps."
            ],
            ["A person whose number is in a friend’s contact list", "A law that covers people who aren’t users", "These people don’t use the app, so they have no button to press."],
            ["A student who can’t pay for the version without ads", "A free version that doesn’t follow them", "The student would have privacy without paying for it."]
          ]
        },
        {
          id:"t7u5-l7-x5",
          after:0,
          type:"number",
          q:"California has about 39 million people. If 500,000 signed up for DROP, the state’s data deletion website, about what percentage is that? Round to one decimal place.",
          answer:1.3,
          tol:0.05,
          unit:"%",
          why:"500,000 ÷ 39,000,000 = 0.0128…, so it’s about **1.3%**. The 39 million include children and new arrivals, so the share of adults is a little higher.",
          wrongs:[
            {v:13, tol:0.05, why:"Check the decimal point: 500,000 ÷ 39,000,000 is about 0.013, which is 1.3%."},
            {v:0.013, tol:0.05, why:"You found the decimal. Multiply it by 100 to get a percentage."},
            {v:78, tol:0.05, why:"You divided 39,000,000 by 500,000. That tells you that about one person in 78 signed up."}
          ],
          hint2:"Divide the smaller number by the larger one, and multiply by 100."
        },
        {
          id:"t7u5-l7-x6",
          after:8,
          type:"spot",
          q:"This is practice text for a camera policy. Tap the parts that are too vague or have no limit.",
          ask:"is vague or has no limit",
          parts:[
            {t:"The cameras are there to reduce theft at the bicycle racks.", flag:false, why:"This sentence names one clear purpose."},
            " ",
            {
              t:"Videos may also be used for other important reasons.",
              flag:true,
              why:"“Other important reasons” can mean anything. Function creep often begins with words like these."
            },
            " ",
            {t:"They are deleted after seven days.", flag:false, why:"Seven days is a clear limit."},
            " ",
            {t:"Some staff can watch them.", flag:true, why:"The policy doesn’t say which staff. It should name their roles."},
            " ",
            {t:"The council will vote again in 12 months.", flag:false, why:"The council has to look at the cameras again, so there’s a date for a review."},
            " ",
            {t:"Complaints are welcome.", flag:true, why:"The policy doesn’t say who gets the complaints or when people will have an answer."}
          ]
        },
        {
          id:"t7u5-l7-x7",
          type:"explain",
          q:"At a town meeting, someone says, “If people don’t like the cameras, they can walk another way.” Give a polite answer in 3–5 sentences. You can be for or against the cameras.",
          size:"3–5 sentences",
          model:"That’s true for some of us. But the cameras would be at the only entrance to the station, so people who take the train to work can’t choose another way. The same goes for someone who uses a wheelchair and needs the elevator there. I’m not against cameras. I’d like us to agree on a time limit for the videos and on who may see them, because many people can’t avoid them.",
          points:[
            "Accepts that some people can choose another way",
            "Names a person or a group that can’t",
            "Connects this with a limit or a rule",
            "Stays polite, and doesn’t attack the speaker"
          ]
        }
      ],
      apply:{
        intro:"Finish the project of this unit, and take one small step for yourself.",
        tasks:[
          {
            t:"Finish your camera policy",
            how:[
              "Use the Writing Lab above, or paper.",
              "Put the text away for a while. Then read it as a shop owner, and again as a teenager who meets friends at the station.",
              "Change one thing for each of them, if you can do it without losing your main point.",
              "Check it with the list in the lab."
            ],
            write:"What I changed for the shop owner… What I changed for the teenager… The part I’m still unsure about…"
          },
          {
            t:"One “no” that is worth it to you",
            how:[
              "Choose one thing that watches you and that you’d like to limit.",
              "Write its price: time, money, social life.",
              "Decide: say no, limit it, or keep it on purpose. All three are good answers."
            ]
          }
        ],
        proof:"A one-page camera policy with eight parts, changed after reading it as two different residents."
      },
      read:[
        {
          book:"datafem",
          where:"“The Power Chapter”",
          note:"Who collects data, about whom, and who has the power to refuse. The authors argue a clear position: read it as one side of the debate."
        },
        {book:"soc", where:"Chapter 8, Section 8.1 “Technology Today”", note:"The part on online privacy, if you skipped it in Lesson 1."}
      ],
      sources:[
        {
          t:"CalMatters (December 17, 2026), How we tested the state’s data deletion request tool to see how data brokers responded",
          url:"https://calmatters.org/show-your-work/2026/12/how-we-tested-the-states-data-deletion-request-tool-to-see-how-data-brokers-responded/"
        },
        {
          t:"Action News Now (August 2026), California’s Delete Request and Opt-out Platform sees 500,000 sign-ups",
          url:"https://www.actionnewsnow.com/news/covering-california/californias-delete-request-and-opt-out-platform-sees-500-000-sign-ups/article_45a43e1b-e905-4ffe-a673-a631c7144903.html"
        },
        {
          t:"Nouwens, Liccardi, Veale, Karger & Kagal (2020), Dark patterns after the GDPR: Scraping consent pop-ups and demonstrating their influence",
          url:"https://arxiv.org/pdf/2001.02479"
        },
        {
          t:"Business Daily (Kenya), Worldcoin deletes Kenyans’ biometric data after court order",
          url:"https://www.businessdailyafrica.com/bd/corporate/technology/worldcoin-deletes-kenyans-biometric-data-after-court-order-6144432"
        },
        {
          t:"Katiba Institute (2025), on the High Court decision of May 5, 2025 (the institute brought the case)",
          url:"https://katibainstitute.org/katiba-institute-welcomes-high-court-decision-ordering-deletion-of-unlawfully-collected-worldcoin-data/"
        },
        {
          t:"The Gleaner, Jamaica (November 27, 2026), Pastor challenges NIDS requirement for hurricane aid",
          url:"https://jamaica-gleaner.com/article/news/20261127/relief-lawsuit-pastor-challenges-nids-requirement-hurricane-aid"
        },
        {
          t:"Columbia Global Freedom of Expression, Robinson v. Attorney General of Jamaica, 2019",
          url:"https://globalfreedomofexpression.columbia.edu/cases/robinson-v-attorney-general/"
        }
      ]
    }
  ],
  checkpoint:["t7u5-q02", "t7u5-q03", "t7u5-q06", "t7u5-q08", "t7u5-q12", "t7u5-q15", "t7u5-q17", "t7u5-q21", "t7u5-q24", "t7u5-q28", "t7u5-q34", "t7u5-q39"],
  cpBank:[
    {
      id:"t7u5-cp01",
      lesson:"t7u5-l1",
      level:1,
      q:"A museum counts how many people pass a sensor at the door. It saves only the total for each hour. What is saved about you?",
      options:[
        {t:"A prediction about your next visit", why:"The museum has no record of you, so it can’t predict anything about you."},
        {t:"Your path through the museum", why:"The only sensor is at the door, so it can’t follow you through the museum."},
        {t:"Almost nothing", ok:true, why:"The museum gets the total it needs without saving anything personal."},
        {t:"Your face and the time", why:"The museum saves only a total. It doesn’t take a picture."}
      ]
    },
    {
      id:"t7u5-cp02",
      lesson:"t7u5-l4",
      level:1,
      q:"Imagine a new security law that says, “These powers end on March 1, 2030, unless parliament renews them.” What is this?",
      options:[
        {t:"Function creep", why:"Function creep means that data or a system gets more and more purposes. This law talks about its end."},
        {t:"A sunset clause", ok:true, why:"The law has an end date, and parliament has to vote if it wants to keep the powers."},
        {t:"A watchlist", why:"A watchlist is a list of people that a system searches for."},
        {t:"An opt-out signal", why:"An opt-out signal comes from your browser."}
      ]
    },
    {
      id:"t7u5-cp03",
      lesson:"t7u5-l7",
      level:1,
      q:"A website shows a large green “Accept” button. “Reject” is behind three more pages. What is the main effect?",
      options:[
        {t:"More people will agree", ok:true, why:"“Accept” is quick and “Reject” is slow, so the design pushes people to agree."},
        {t:"Fewer people will visit the page", why:"We don’t know anything about the number of visitors."},
        {t:"Everyone will read the privacy text", why:"A quick “Accept” button makes it less likely that people read the text."},
        {t:"The site can no longer use cookies", why:"The site may use cookies as soon as people accept."}
      ]
    },
    {
      id:"t7u5-cp04",
      lesson:"t7u5-l3",
      level:2,
      q:"Imagine that an airport tests a system with 200,000 travelers. Twenty are on the list, and it finds all of them. It’s also wrong about 1 in every 10,000 others. About what share of alerts is correct?",
      options:[
        {t:"Nearly all", why:"The system also makes mistakes: 200,000 ÷ 10,000 gives about 20 wrong alerts."},
        {t:"About one in ten", why:"For one in ten, there would have to be about 180 wrong alerts."},
        {t:"None", why:"The system finds all 20 people on the list, so some alerts are correct."},
        {t:"About half", ok:true, why:"There are about 20 wrong alerts and 20 correct ones."}
      ]
    },
    {
      id:"t7u5-cp05",
      lesson:"t7u5-l2",
      level:2,
      q:"A care home wants cameras in the bedrooms because two residents fell at night. Which plan fits the four checks best?",
      options:[
        {t:"Install the cameras now, and tell the families if something happens", why:"The residents themselves wouldn’t know about the cameras, so this plan fails the honesty check."},
        {t:"Install cameras in every room, because safety comes first", why:"This plan has no choice and no limits, and nobody has looked for a gentler way."},
        {t:"Offer each resident a sensor, a camera or nightly visits", ok:true, why:"This plan deals with the falls, and each resident can choose. Some of the choices are gentler than a camera."},
        {t:"Do nothing, because cameras are always wrong", why:"Two residents fell, and that’s a real problem. The home has to do something about it."}
      ]
    },
    {
      id:"t7u5-cp06",
      lesson:"t7u5-l5",
      level:2,
      q:"Imagine a company that surveys customers in two countries. It asks only, “Do you worry about privacy?” In one country, few say yes. What is the best next step?",
      options:[
        {t:"Conclude that privacy has no value there", why:"One general question can’t show this."},
        {
          t:"Ask what people wouldn’t want a neighbor, a boss or an office to know",
          ok:true,
          why:"You’d be asking about real situations, so you can find out what people protect in each country."
        },
        {t:"Repeat the same question with more people", why:"The question is unclear, and it stays unclear if you ask more people."},
        {t:"Remove the privacy page for that country", why:"People there may care about things that you didn’t ask about."}
      ]
    },
    {
      id:"t7u5-cp07",
      lesson:"t7u5-l6",
      level:2,
      q:"Your friend compares a 2021 article about India’s privacy rules with a 2026 article about Brazil’s. What is the first problem?",
      options:[
        {
          t:"The two articles are from different years",
          ok:true,
          why:"India passed its law in 2023, after the first article. A change over time may look like a difference between the countries."
        },
        {t:"Countries on different continents can’t be compared", why:"You can compare them if you use the same questions and the same date."},
        {t:"Articles about laws are never reliable", why:"Good articles are useful. You just have to look at the date."},
        {t:"Brazil and India have the same law", why:"Brazil and India have different laws."}
      ]
    },
    {
      id:"t7u5-cp08",
      lesson:"t7u5-l4",
      level:2,
      q:"A health app’s data is requested by a tax office. The app’s first privacy page mentioned only health. Which two ideas from this unit fit best?",
      options:[
        {t:"Threshold, and one-to-one checking", why:"Both of these ideas are about face recognition."},
        {t:"Adequacy, and group privacy", why:"Adequacy is about countries, and group privacy is about families and communities."},
        {t:"Room scan, and duty of care", why:"These ideas are about schools and about people who depend on others."},
        {t:"Function creep, and less trust in the next health app", ok:true, why:"The data now has a second purpose. People who hear about it may not want to use the next health app."}
      ]
    },
    {
      id:"t7u5-cp09",
      lesson:"t7u5-l3",
      level:3,
      q:"A town may use face recognition only to find missing children. After a year, the mayor adds people with unpaid fines to the list. The software hasn’t changed. What has?",
      options:[
        {t:"The threshold, so there are more errors", why:"Nothing in the question says that the town changed the threshold."},
        {t:"Nothing, because the software is the same", why:"The software is the same, but it now searches for different people. That’s an important change."},
        {t:"The watchlist, and so the purpose", ok:true, why:"The mayor only changed the list, but now the system has a new purpose. This is function creep."},
        {t:"The system now checks one to one", why:"The system still searches a whole crowd."}
      ]
    },
    {
      id:"t7u5-cp10",
      lesson:"t7u5-l7",
      level:3,
      q:"Imagine a bank that offers free accounts to customers who share their location. An account without tracking costs 8 a month. The bank says, “Everyone has a free choice.” What is the strongest criticism?",
      options:[
        {t:"For people with little money, saying no may be too expensive", ok:true, why:"Some customers can’t pay 8 a month, so their choice isn’t as free as other people’s."},
        {t:"Banks are never allowed to charge money for accounts", why:"Many banks charge a monthly fee."},
        {t:"Location data has no value for a bank", why:"The bank gives something for the data, so it probably has some value."},
        {t:"Customers can’t understand what a location is", why:"Customers probably do understand it. The price is the problem."}
      ]
    },
    {
      id:"t7u5-cp11",
      lesson:"t7u5-l6",
      level:3,
      q:"A company gives European users a “delete my data” button and hides it from users elsewhere. It says, “We obey every law.” Which reply is fair?",
      options:[
        {t:"“That must be false, because all countries have the same law.”", why:"Laws differ from country to country, and that’s why only some users see the button."},
        {t:"“Then European users should lose the button too.”", why:"Then everyone would be equal, but only because some people lost a right."},
        {t:"“Users elsewhere don’t care, or they would complain.”", why:"They may not know that the button exists."},
        {
          t:"“That may be true, and you could still choose to offer it to everyone.”",
          ok:true,
          why:"A company can obey the law and still choose to do more than it has to."
        }
      ]
    },
    {
      id:"t7u5-cp12",
      lesson:"t7u5-l2",
      level:3,
      q:"Imagine that a school’s software reads students’ messages. In a survey, 90% of teachers say that it makes students safer. What is the most important missing evidence?",
      options:[
        {t:"Whether the teachers have used it for more than one school year", why:"This may help a little, but you’d still have only the teachers’ opinions."},
        {t:"Whether 90% is higher than in the year before", why:"Even if more teachers think so now, it’s still an opinion."},
        {t:"Whether help came sooner than in similar schools", ok:true, why:"If you compare similar schools, you can look at results and don’t have to rely on opinions."},
        {t:"Whether the software is popular in other countries", why:"A tool can be popular and still fail."}
      ]
    }
  ],
  codex:[
    {
      id:"tas-watch-record-predict",
      title:"Watching, recording and predicting",
      aka:["surveillance", "aggregation effect", "chilling effect", "inferred data", "five questions"],
      tags:["privacy", "society", "power"],
      summary:"Three steps that are often mixed up, and five questions to ask about any system that watches people.",
      levels:{
        starter:[
          "“Surveillance” covers very different things. It helps to separate three steps.",
          {
            list:[
              "**Watching:** someone looks, and nothing is saved.",
              "**Recording:** the information is saved, so it can be searched, shared or stolen.",
              "**Predicting:** records are used to guess something new about you."
            ]
          },
          "A lifeguard watches. A travel card records. A bank that says “this payment is probably not yours” predicts. Each step can help you, and each step raises new questions.",
          "Ask five things: Who is watching? What for? What is kept? What is guessed? Who can say no or complain?",
          {
            ex:"A gym opens its door with your fingerprint. The purpose is clear. “We keep it as long as needed” isn’t.",
            label:"Example: the question about keeping"
          },
          {key:"A recording says what happened. A prediction says what may be true."}
        ],
        builder:[
          "Small facts become powerful when they are combined. In January 2018, a map of exercise routes made by users of the app Strava showed the outlines of military bases. No names appeared. In places where few people exercise, a few routes were enough. This is the aggregation effect.",
          "Some information is never given at all. A 2013 study in *PNAS* used the Facebook “likes” of volunteers to guess private facts, such as political views. Some guesses were often right and others were weak. So careful posting helps, and it can’t protect you completely.",
          {
            table:[
              ["Question", "A good answer", "A warning sign"],
              ["What for?", "“To stop theft from the storeroom”", "“For security and other purposes”"],
              ["What is kept?", "“Video, for seven days”", "“As long as needed”"],
              ["What is guessed?", "“Nothing. We only count visitors”", "No answer"],
              ["Who can say no?", "“Ask at the desk for a card”", "“Everyone has agreed”"]
            ]
          },
          "Being watched can also change behavior. A chilling effect is when people avoid something lawful because they fear being watched. It is hard to measure, because you have to count what people did **not** do."
        ],
        pro:[
          "Penney’s 2016 study of Wikipedia is often used as evidence of a chilling effect. Visits to articles about terrorism fell sharply after the news about US surveillance in June 2013. The study used traffic data over time and comparison groups of other articles. It can show a change at a certain moment. It can’t show each reader’s reason.",
          "Evidence for benefits depends on the place and the problem. A review of 40 years of studies on street cameras (2019) found a modest fall in crime overall, with the clearest effect in parking lots, and no clear effect on violent crime. A Cochrane review of speed cameras (2010) found fewer crashes and injuries in the studies it included, and it warned that their quality was moderate at best.",
          "When you read a claim about surveillance, note which step it’s about. Evidence that cameras reduce car theft says nothing about scores that predict who will steal. A successful recording system is sometimes used as an argument for a prediction system, and that needs its own test.",
          "Removing names isn’t the same as making data anonymous. A pattern of places and times may be enough to recognize one person or a small group."
        ]
      },
      related:["surveillance-society", "tracking-data-brokers", "location-privacy", "tas-face-recognition-public"],
      read:[{book:"soc", where:"Chapter 8, Section 8.1 “Technology Today”"}],
      sources:[
        {t:"Kosinski, Stillwell & Graepel (2013), PNAS", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3625324"},
        {
          t:"Penney (2016), Chilling Effects: Online Surveillance and Wikipedia Use",
          url:"https://www.btlj.org/data/articles2016/vol31/31_1/0117_0182_Penney_ChillingEffects_WEB.pdf"
        },
        {
          t:"Piza and others (2019), CCTV surveillance for crime prevention",
          url:"https://www.ojp.gov/ncjrs/virtual-library/abstracts/cctv-surveillance-crime-prevention-40-year-systematic-review-meta"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"tas-face-recognition-public",
      title:"Face recognition in public places",
      aka:["facial recognition", "live facial recognition", "watchlist", "match threshold", "biometric identification"],
      tags:["privacy", "police", "ai"],
      summary:"How a camera compares faces with a list, why rare targets cause wrong alerts, and how courts and governments have answered.",
      levels:{
        starter:[
          "Face recognition has two jobs. **Checking** compares you with one picture: your phone does this. **Searching** compares everyone who passes with a list of people. The debate is mostly about searching.",
          "People make two important choices. They decide who is on the **watchlist**. They also set the **threshold**: how alike two faces must be before there is an alert. A low threshold stops more strangers. A high one misses more wanted people.",
          "Supporters say that it finds dangerous and missing people, and that faces that don’t match are deleted at once. Opponents say that it can end the freedom to walk through a city unknown, and that a list can grow.",
          {key:"Ask about the list, the threshold, the wrong alerts and the rules."}
        ],
        builder:[
          "In a large crowd, even rare mistakes add up. Imagine 100,000 passengers and 10 wanted people. The system finds 9 of them, and it’s wrong about 1 in every 1,000 others.",
          {table:[["Result", "Number"], ["Correct alerts", "9"], ["Wrong alerts", "about 100"], ["Chance that an alert is correct", "about 8%"]]},
          "So “99.9% accurate” can be true, and most alerts can still be wrong. Ask for the number of alerts and wrong alerts.",
          "For 2026, up to the middle of December, London’s police reported about 5.4 million scanned faces, 1,781 arrests and 16 wrong alerts. Nine of the wrong alerts were about Black people. The police said that the number was too small for a firm conclusion, and that they were investigating.",
          "Rules differ from place to place. The EU bans police use of live recognition in public places, with narrow exceptions. San Francisco banned its city departments from using it in 2019. In the UK, courts have looked at whether police rules are clear enough about who and where."
        ],
        pro:[
          "Three cases show what courts ask. In *Bridges* (2020), the Court of Appeal of England and Wales found the South Wales police’s use unlawful, because officers had too much freedom to choose who was on the list and where cameras went. In *Thompson and Carlo* (April 21, 2026), the High Court accepted the London police’s 2024 policy as clear enough. The claimants hadn’t argued that the technology itself was unlawful. In Buenos Aires (September 7, 2022), a judge found that required oversight and an impact assessment were missing, and that the database of fugitives contained errors. The system was still off in October 2026, when a court had to decide whether the city could use a new one.",
          "Differences between groups depend on the program. NIST’s 2019 tests found that many programs made more false matches for some groups than for others, and that a few of the most accurate ones had very small differences. A result for one program and one threshold can’t be moved to another.",
          "Private use follows other rules. In February 2026, an Australian tribunal accepted a hardware chain’s use against violence and theft, but found that the chain hadn’t been open enough about it. Check for later appeals and new laws."
        ]
      },
      related:["surveillance-society", "digital-rights-surveillance", "tas-watch-record-predict", "tas-state-surveillance-limits"],
      read:[{book:"datafem", where:"“The Power Chapter”"}],
      sources:[
        {
          t:"Court of Appeal (2020), R (Bridges) v South Wales Police, press summary",
          url:"https://www.judiciary.uk/wp-content/uploads/2022/07/R-Bridges-v-CC-South-Wales-ors-Press-Summary-1.pdf"
        },
        {t:"NIST (2019), FRVT Part 3: Demographic Effects", url:"https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf"},
        {t:"European Commission, AI Act Article 5", url:"https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5"}
      ],
      checked:"2026-12"
    },
    {
      id:"tas-state-surveillance-limits",
      title:"Limits on government surveillance",
      aka:["function creep", "sunset clause", "Section 702", "bulk collection", "oversight"],
      tags:["privacy", "law", "security"],
      summary:"Why states watch, what courts have said about bulk collection, and six questions that keep a power from growing.",
      levels:{
        starter:[
          "Governments have a duty to protect people, and sometimes they need to watch suspects. The argument is about how wide the net should be, and who checks it.",
          "**Function creep** is when data collected for one purpose is later used for another. In Singapore, data from a COVID-19 tracing system could also be used by the police. After a public debate in early 2021, a law limited this to seven kinds of serious crime.",
          {
            list:[
              "Is there a clear, public law?",
              "Is the purpose serious and exact?",
              "Would a narrower way work?",
              "Does someone independent approve it?",
              "Can people find out and complain?",
              "What stops function creep?"
            ]
          },
          {key:"Good limits also work for the people who will be in power later."}
        ],
        builder:[
          "After the disclosures of 2013, official bodies judged each program separately.",
          {
            table:[
              ["Program", "Judgment"],
              [
                "US bulk collection of phone records",
                "An oversight board found no case where it made a real difference (2014). An appeals court said that it broke the law (2020)"
              ],
              ["US Section 702", "The same board found it valuable, and asked for more protection for Americans (2014)"],
              ["UK bulk collection", "The European Court of Human Rights said that such powers can be allowed, but the earlier system lacked safeguards (2021)"]
            ]
          },
          "Secrecy creates a second problem: people who never find out can’t complain. In February 2021, South Africa’s Constitutional Court ruled that people should normally be told after an investigation is over, when this can’t do harm. By late 2025, Parliament hadn’t finished a new law, so the court had set rules of its own for the time in between.",
          "One simple tool is a **sunset clause**: the law ends on a date unless lawmakers vote again. It forces a new debate with new facts."
        ],
        pro:[
          "Section 702 of the US Foreign Intelligence Surveillance Act lets agencies collect messages of foreigners outside the United States with help from companies. Americans’ messages are collected too when they are in contact with a target. The main dispute is whether officials need a warrant to search the collected data for an American.",
          "The law behind it expired in June 2026, and collection continued under certifications that had already been approved. In December 2026, both chambers of Congress voted for an extension until June 17, 2027, without a warrant rule. It takes effect only after the release of a court opinion from March 2026 and one more condition. On December 21, 2026, it was waiting for the president’s signature. Check the latest news before you quote this.",
          "Supporters of a warrant rule point to improper searches in the past and to the constitution. Opponents say that the data was already lawfully collected, that delay is dangerous, and that new internal rules have reduced mistakes.",
          "A sunset clause isn’t a guarantee. If lawmakers renew a power each time at the last minute, there is little real review."
        ]
      },
      related:["digital-rights-surveillance", "surveillance-society", "tas-face-recognition-public"],
      read:[{book:"alstonhr", where:"Chapter 5 “National Security, Terrorism and International Humanitarian Law”"}],
      sources:[
        {
          t:"ZwillGen (December 21, 2026), Section 702 reauthorization update",
          url:"https://www.zwillgen.com/law-enforcement/fisa-section-702-reauthorization-extension-through-june-2027/"
        },
        {t:"Constitutional Court of South Africa (2021), AmaBhungane v Minister of Justice", url:"https://www.saflii.org/za/cases/ZACC/2021/3.html"},
        {
          t:"European Court of Human Rights (2021), Big Brother Watch v. the UK, press release",
          url:"https://www.statewatch.org/media/2443/echr-bulk-surveillance-uk-bbw-judgment-pr-25-5-21.pdf"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"tas-privacy-across-cultures",
      title:"Privacy across cultures",
      aka:["group privacy", "privacy norms", "Ubuntu and privacy", "dignity and liberty", "Puttaswamy"],
      tags:["privacy", "culture", "rights"],
      summary:"Whether privacy is universal, what scholars in several regions say, and how to ask about it without stereotypes.",
      levels:{
        starter:[
          "People everywhere seem to have ways to be open with some and closed to others. The ways differ. In one home, a closed door means “please don’t come in.” In another there are no doors, and people look away.",
          "So if you don’t see your own kind of privacy, look for another kind. Avoid sentences such as “They don’t care about privacy there.” Ask instead: What do people here protect, from whom, and how?",
          {
            ex:"“Schools have different rules about photos. What would your students and their families be comfortable with?”",
            label:"Example: a respectful question"
          },
          "Some information belongs to a group as well as a person. A DNA test tells you something about relatives, and a photo of a ceremony concerns everyone who takes part."
        ],
        builder:[
          "Scholars often correct what outsiders say.",
          {
            table:[
              ["Place", "A more careful view"],
              ["Japan", "A strong sense of who should know what, protected for a long time by social rules more than by law (Adams, Murata and Orito, 2009)"],
              ["China", "An older word was close to “shameful secret,” and the idea changed quickly from the 1980s (Lü, 2005)"],
              ["Africa", "Culture alone doesn’t explain why privacy laws came late. Politics and economics matter too (Makulilo, 2016)"],
              ["Europe and the United States", "Two Western traditions, one closer to dignity and one closer to liberty (Whitman, 2004)"]
            ]
          },
          "Courts take part in this debate. On August 24, 2017, nine judges of India’s Supreme Court agreed that privacy is a basic right. In 2018, the court allowed the Aadhaar identity system, with limits. A right can be real and still be weighed against other goals."
        ],
        pro:[
          "The claim “privacy is universal” has a strong form and a weak form. The strong form says that everyone wants the same things kept private. The evidence doesn’t support it. The weak form says that every society has some rules about access to people and information. Altman’s article of 1977 argued for something like this, from studies of many societies.",
          "Critics warn about the method. A researcher who looks for privacy may give the name to many different customs. Laws built on one person’s consent may also fit badly where a family or community decides together. Māori data sovereignty is one answer: principles from 2018 give the group a say.",
          "Arora (2019) criticizes a different easy assumption: the belief that poor people in the Global South have no time to care about privacy. The belief is convenient for anyone who wants their data.",
          "When you compare, compare groups of the same kind: young office workers in two cities, for example. Differences within a country can be larger than differences between countries."
        ]
      },
      related:["data-power", "digital-rights-surveillance", "tas-privacy-laws-compared"],
      read:[{book:"alstonhr", where:"Chapter 7, Section A “Universalism and Cultural Relativism”"}],
      sources:[
        {t:"Adams, Murata & Orito (2009), The Japanese sense of information privacy", url:"https://dx.doi.org/10.1007/s00146-009-0228-z"},
        {t:"Makulilo (2016), A critical analysis of privacy and culture in Africa", url:"https://dx.doi.org/10.4236/blr.2016.73020"},
        {
          t:"Whitman (2004), The Two Western Cultures of Privacy: Dignity versus Liberty, Yale Law Journal",
          url:"https://www.yalelawjournal.org/article/the-two-western-cultures-of-privacy-dignity-versus-liberty"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"tas-privacy-laws-compared",
      title:"Comparing data protection laws",
      aka:["opt-in and opt-out", "adequacy decision", "Global Privacy Control", "consent fatigue", "DROP"],
      tags:["privacy", "law", "rights"],
      summary:"Five questions for comparing laws, what was in force in December 2026, and why a right on paper needs a real choice.",
      levels:{
        starter:[
          "Many countries have a data protection law. To compare two of them, ask the same five questions about both.",
          {
            ol:[
              "Who must obey: companies only, or the state too?",
              "Must they ask first, or may they start until you say stop?",
              "What can I do: see, correct, delete, object?",
              "Who enforces it?",
              "What is in force today?"
            ]
          },
          "The last question is easy to forget. India passed its law in 2023, but most duties start in May 2027. In Europe, changes to the GDPR were being discussed in December 2026, and none was law.",
          {key:"Passed, in force and proposed are three different things. Write the date on every comparison."}
        ],
        builder:[
          {
            table:[
              ["Place", "In December 2026"],
              ["European Union", "GDPR applied since 2018. Changes proposed, not adopted"],
              ["Brazil", "LGPD in force. Protection recognized by the EU in 2026, in both directions"],
              ["India", "Law of 2023, rules of November 2025, most duties from May 2027"],
              ["China", "Personal Information Protection Law in force since November 1, 2021"],
              ["Nigeria", "Data Protection Act of 2023, with a national commission"],
              ["United States", "No general national law. 24 states with broad laws by October 2026"]
            ]
          },
          "Rights also need a practical way to use them. An **opt-out signal** such as Global Privacy Control lets your browser speak to every site. California’s DROP platform sends one deletion request to all registered data brokers.",
          "Consent can fail even when the law asks for it. If people see too many questions, they stop reading. If “reject” is hidden, more people accept."
        ],
        pro:[
          "Laws travel for several reasons: adequacy decisions make trade easier, global companies prefer one system, and lawmakers learn from each other. A copied text can still have different results, because offices differ in staff, independence and money.",
          "Evidence on costs exists. A 2022 working paper (Janssen and others) linked the start of the GDPR to the exit of many apps from Google’s store and to far fewer new ones. It counted apps and their use. It didn’t measure harm that was avoided, and the lost apps may include both useful and careless ones.",
          "Evidence on enforcement is just as important. In December 2026, CalMatters analyzed reports from 59 volunteers who had used DROP. About 5% of the requests that were due had missed the deadline, and 26 of more than 600 companies had handled none. The volunteers weren’t a random sample, and the reports show what companies say they did.",
          "Fines in the news may be appealed, reduced or settled. In Nigeria, the case between the data commission and Meta ended in a settlement in 2025, and the data commission later said that the penalty had been reduced and partly paid. Look for the last step before you cite a case."
        ]
      },
      related:["data-protection-laws", "tracking-data-brokers", "tas-privacy-across-cultures"],
      read:[
        {book:"ofis", where:"Chapter 6, Section 6.3 “Data Security and Privacy from a Global Perspective”"},
        {book:"camai", where:"Chapter 7 “AI Meets the GDPR”"}
      ],
      sources:[
        {
          t:"MultiState (October 2026), Twenty-four states now have comprehensive consumer privacy laws",
          url:"https://www.multistate.us/insider/2026/10/28/twenty-four-states-now-have-comprehensive-consumer-privacy-laws"
        },
        {
          t:"CalMatters (December 2026), How we tested the state’s data deletion request tool",
          url:"https://calmatters.org/show-your-work/2026/12/how-we-tested-the-states-data-deletion-request-tool-to-see-how-data-brokers-responded/"
        },
        {t:"Janssen and others (2022), GDPR and the Lost Generation of Innovative Apps, NBER", url:"https://www.nber.org/papers/w30028"}
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {
      id:"tas-aggregation",
      term:"Aggregation effect",
      def:"What happens when many small, harmless facts are put together and reveal something new.",
      codex:"tas-watch-record-predict"
    },
    {
      id:"tas-inferred-data",
      term:"Inferred data",
      def:"Information about you that someone works out from other data. You never gave it, and it may be wrong.",
      codex:"tas-watch-record-predict"
    },
    {
      id:"tas-chilling-effect",
      term:"Chilling effect",
      def:"When people avoid something lawful, such as reading or speaking, because they think they may be watched or punished.",
      codex:"tas-watch-record-predict"
    },
    {
      id:"tas-room-scan",
      term:"Room scan",
      def:"Moving a camera around a room before an online test, so that a supervisor can see what is there.",
      codex:"tas-watch-record-predict"
    },
    {
      id:"tas-duty-of-care",
      term:"Duty of care",
      def:"The responsibility to protect people who depend on you, such as students or patients, from harm that you could prevent.",
      codex:"tas-watch-record-predict"
    },
    {
      id:"tas-face-recognition",
      term:"Face recognition",
      def:"Software that measures a face in a picture and compares it with other faces, either to check one person or to search for many.",
      codex:"tas-face-recognition-public"
    },
    {
      id:"tas-watchlist",
      term:"Watchlist",
      def:"The list of people that a system searches for. People decide who is put on it.",
      codex:"tas-face-recognition-public"
    },
    {
      id:"tas-match-threshold",
      term:"Match threshold",
      def:"The score that two faces must reach before a system gives an alert. A higher threshold means fewer wrong alerts and more missed people.",
      codex:"tas-face-recognition-public"
    },
    {
      id:"tas-function-creep",
      term:"Function creep",
      def:"When a tool or its data is slowly used for more purposes than the one people were told about.",
      codex:"tas-state-surveillance-limits"
    },
    {
      id:"tas-sunset-clause",
      term:"Sunset clause",
      def:"A part of a law that makes it end on a certain date unless lawmakers vote for it again.",
      codex:"tas-state-surveillance-limits"
    },
    {
      id:"tas-privacy-norm",
      term:"Privacy norm",
      def:"A shared rule, often unspoken, about what may be seen, asked or told, and to whom.",
      codex:"tas-privacy-across-cultures"
    },
    {
      id:"tas-group-privacy",
      term:"Group privacy",
      def:"The idea that some information concerns a family or a community, and that the group should have a say in its use.",
      codex:"tas-privacy-across-cultures"
    },
    {
      id:"tas-opt-in-opt-out",
      term:"Opt-in and opt-out",
      def:"Opt-in: data may be used only after you agree or the law gives another reason. Opt-out: it may be used until you say stop.",
      codex:"tas-privacy-laws-compared"
    },
    {
      id:"tas-adequacy",
      term:"Adequacy decision",
      def:"An official decision that another country protects personal data well enough, so data can be sent there without extra steps.",
      codex:"tas-privacy-laws-compared"
    },
    {
      id:"tas-opt-out-signal",
      term:"Opt-out signal",
      def:"A message that your browser sends to every website, saying that you don’t want your data sold or shared. Global Privacy Control is an example.",
      codex:"tas-privacy-laws-compared"
    },
    {
      id:"tas-consent-fatigue",
      term:"Consent fatigue",
      def:"Being asked for permission so often that you stop reading and agree to anything.",
      codex:"tas-privacy-laws-compared"
    }
  ],
  bank:[
    {
      id:"t7u5-q01",
      lesson:"t7u5-l1",
      level:1,
      q:"What is the difference between recording and predicting?",
      options:[
        {t:"Recording saves what happened; predicting guesses", ok:true, why:"You can check a recording against what happened. That’s harder with a prediction, because it’s only a guess."},
        {t:"Recording is done by people, and predicting is done by cameras", why:"People and machines can do both."},
        {t:"Recording is always legal, and predicting is always illegal", why:"Neither is always legal or illegal. It depends on the law and on the use."},
        {t:"There is no difference: both save information about the past", why:"A prediction adds a guess to the saved information."}
      ]
    },
    {
      id:"t7u5-q02",
      lesson:"t7u5-l1",
      level:1,
      q:"What is a chilling effect?",
      options:[
        {t:"A computer slows down when it stores too many videos", why:"A chilling effect is about how people behave, not about machines."},
        {t:"People stop breaking the law because the punishment is high", why:"This is called deterrence. A chilling effect is about lawful actions."},
        {t:"A company deletes data after a fixed number of days", why:"This is a time limit for keeping data."},
        {t:"People avoid something lawful because they may be watched", ok:true, why:"People stay away from something, although nothing forbids it."}
      ]
    },
    {
      id:"t7u5-q03",
      lesson:"t7u5-l1",
      level:2,
      q:"Imagine that a supermarket sells its “anonymous” shopping lists. One list shows gluten-free bread, baby food and a rare medicine, bought every Friday in a village of 200 people. What is the problem?",
      options:[
        {t:"Shopping lists are always secret by law in every country", why:"Laws differ from country to country. The problem in this village is that someone could recognize a family."},
        {t:"The list doesn’t include enough products to be useful", why:"The list has enough products for someone to recognize the buyer."},
        {t:"Together, the facts may point to one family", ok:true, why:"Each fact says little, but in a small village all of them together can fit just one family. This is the aggregation effect."},
        {t:"There’s no problem, because no name is on the list", why:"The Strava fitness map had no names either, and it still showed where military bases were."}
      ]
    },
    {
      id:"t7u5-q04",
      lesson:"t7u5-l1",
      level:2,
      q:"Imagine that a city says: “Our new sensors make the park safer.” Which question does this leave completely open?",
      options:[
        {t:"Is the park in a city?", why:"The sentence already says that the park is in a city."},
        {t:"What is kept, and for how long?", ok:true, why:"The city doesn’t say anything about records."},
        {t:"What is the purpose, in general?", why:"The city gives a general purpose, which is safety. You may still ask for more detail."},
        {t:"Are the sensors new?", why:"The sentence already says that the sensors are new."}
      ]
    },
    {
      id:"t7u5-q05",
      lesson:"t7u5-l1",
      level:3,
      q:"A review finds that street cameras reduce theft in parking lots. A town uses this to support a system that scores people as “likely thieves.” What is wrong with the argument?",
      options:[
        {t:"The evidence is about recording, not predicting", ok:true, why:"The review looked at cameras that record. A system that predicts is a different step, so it needs its own evidence."},
        {t:"Reviews of many studies are weaker than a single study", why:"A good review is usually stronger than one study."},
        {t:"Parking lots are private places, so research about them doesn’t count", why:"The research does count, but only for parking lots."},
        {t:"Theft can’t be measured, so no study of it is useful", why:"Theft can be measured, with some error."}
      ]
    },
    {
      id:"t7u5-q06",
      lesson:"t7u5-l1",
      level:3,
      q:"Suppose that after a law on phone surveillance, calls to a health advice line fall by a fifth. What is the most careful conclusion?",
      options:[
        {t:"The law made people healthier, so they call less", why:"Nobody measured people’s health here."},
        {t:"The callers told researchers that they were afraid of being recorded", why:"The data only counts the calls. It doesn’t give any reasons."},
        {t:"The law can’t matter, because calling the line is legal", why:"A chilling effect is about lawful things, so the law could still matter."},
        {t:"It may be a chilling effect, or something else", ok:true, why:"A chilling effect could explain the drop, but the drop alone doesn’t prove it."}
      ]
    },
    {
      id:"t7u5-q07",
      lesson:"t7u5-l2",
      level:1,
      q:"In 2022, a US judge ruled on a university that made a student show their room on camera before an online test. What did the judge decide?",
      options:[
        {t:"Universities may not give tests on a computer", why:"Universities may still give online tests."},
        {t:"Students must pay for their own test supervisors", why:"The case wasn’t about who pays for a test."},
        {t:"The room scans were an unreasonable search", ok:true, why:"The judge decided only about this practice, not about every online exam."},
        {t:"Teachers may enter a student’s home before a test", why:"The case made it harder to look into a student’s home."}
      ]
    },
    {
      id:"t7u5-q08",
      lesson:"t7u5-l2",
      level:1,
      q:"A school wants a new camera. You ask about need, choice, limits and honesty. Which question is about choice?",
      options:[
        {t:"Is there really a problem to solve?", why:"This question is about need."},
        {t:"Can the person say no without a real loss?", ok:true, why:"If people lose something when they say no, their agreement means little."},
        {t:"When will the video be deleted?", why:"This question is about limits."},
        {t:"Has everyone been told clearly that there is a camera?", why:"This question is about honesty."}
      ]
    },
    {
      id:"t7u5-q09",
      lesson:"t7u5-l2",
      level:2,
      q:"A school asks parents to sign a form for face recognition at the lunch counter. Students who don’t sign must wait at the end of the line. What is weakest here: need, choice or honesty?",
      options:[
        {t:"Choice", ok:true, why:"Students who don’t sign have to wait longer every day, so it’s hard for a family to say no."},
        {t:"Honesty", why:"The school has told the parents, so honesty isn’t the weakest point."},
        {t:"Need, because schools never have long lines", why:"The line may be a real problem. We don’t know."},
        {t:"None, because a signed form settles everything", why:"In a Swedish school case about face recognition, the parents had agreed too, and it wasn’t enough."}
      ]
    },
    {
      id:"t7u5-q10",
      lesson:"t7u5-l2",
      level:2,
      q:"Your cousin shares her location with her parents on weekends, and she can see theirs. They agreed to talk about it again in June. Why is this more like care than control?",
      options:[
        {t:"Location apps never make mistakes", why:"Location apps do make mistakes. Your cousin’s plan feels like care for a different reason."},
        {t:"Parents are always allowed to do what they like", why:"Laws and good sense both set limits for parents."},
        {t:"It’s open, limited and shared", ok:true, why:"Your cousin knows about it, it’s only on weekends, and they’ll talk about it again. A secret app with no end would be very different."},
        {t:"It costs nothing", why:"A free app can also be used for control."}
      ]
    },
    {
      id:"t7u5-q11",
      lesson:"t7u5-l2",
      level:3,
      q:"Imagine a software company that says its school program “prevented 300 tragedies.” Which question would test this best?",
      options:[
        {t:"How many schools use your program?", why:"The answer would tell you about sales, not about tragedies."},
        {t:"How did you decide that a tragedy would have happened?", ok:true, why:"To get the number 300, somebody had to guess what would have happened without the software."},
        {t:"Which programming language do you use?", why:"The programming language has nothing to do with the claim."},
        {t:"Do the school principals like it?", why:"People can like a tool that doesn’t work."}
      ]
    },
    {
      id:"t7u5-q12",
      lesson:"t7u5-l2",
      level:3,
      q:"A Swedish school used face recognition to take attendance. A US university scanned a student’s room before a test. What did the rulings on these cases have in common?",
      options:[
        {t:"In both, a good goal didn’t excuse the method", ok:true, why:"Both decisions accepted the goal, but they didn’t accept the way the school tried to reach it."},
        {t:"In both, a machine confused one student with another", why:"Neither case was about this kind of mistake."},
        {t:"In both, the students had never been told", why:"The Swedish parents had agreed, and the US student got an email."},
        {t:"In both, a court closed the school for a time", why:"Neither school was closed."}
      ]
    },
    {
      id:"t7u5-q13",
      lesson:"t7u5-l3",
      level:1,
      q:"What is a watchlist?",
      options:[
        {t:"A list of places where cameras are installed", why:"A list of places with cameras would be more like a camera map."},
        {t:"A list of police officers on duty", why:"A list of officers has nothing to do with face recognition."},
        {t:"The scores that the software gives to each face", why:"The software gives these scores and compares them with the threshold."},
        {t:"The list of people that a system searches for", ok:true, why:"People decide who is on this list, and the system then searches for them."}
      ]
    },
    {
      id:"t7u5-q14",
      lesson:"t7u5-l3",
      level:1,
      q:"Which example is searching (one to many)?",
      options:[
        {t:"Your laptop unlocks when you look at it", why:"Your laptop compares you with only one face."},
        {t:"A bank app checks that you’re the owner of the account", why:"The bank compares one person with one picture."},
        {t:"A gate camera looks for banned visitors", ok:true, why:"The camera compares each visitor with everyone on the list."},
        {t:"An officer compares you with your passport photo", why:"The officer compares one person with one photo, so this is checking."}
      ]
    },
    {
      id:"t7u5-q15",
      lesson:"t7u5-l3",
      level:2,
      q:"A shop’s system gives 20 alerts in a month. The staff find that 15 were about the wrong person. The shop wants fewer mistakes. What happens if it raises the threshold?",
      options:[
        {t:"Fewer wrong alerts, and it won’t miss anyone", why:"The shop is only moving the threshold, and that can’t improve both kinds of error."},
        {t:"Fewer wrong alerts, and more missed people", ok:true, why:"If the shop wants fewer wrong alerts, it has to accept that the system will miss more people."},
        {t:"The list becomes shorter", why:"Only people can shorten the list."},
        {t:"The same number of alerts, but faster", why:"With a stricter score, the number of alerts changes."}
      ]
    },
    {
      id:"t7u5-q16",
      lesson:"t7u5-l3",
      level:2,
      q:"What was the main problem in the 2020 Welsh court case about police face recognition?",
      options:[
        {t:"The rules left “who” and “where” too open", ok:true, why:"The rules didn’t say clearly who could be on the list and where the police could use it. Later, a court found a London police policy clear enough."},
        {t:"Face recognition had been banned by Parliament", why:"Parliament hadn’t banned it."},
        {t:"The cameras had been bought from the wrong company, without a contract", why:"The case wasn’t about the company that sold the cameras."},
        {t:"The software recognized every single face correctly", why:"The software did make mistakes, and the case wasn’t about perfect results."}
      ]
    },
    {
      id:"t7u5-q17",
      lesson:"t7u5-l3",
      level:3,
      q:"Imagine that a police force says, “Only 0.01% of the people we scan get a wrong alert.” It scanned 2 million people, and 100 alerts were correct. What should you add?",
      options:[
        {t:"That means about 20 wrong alerts, so the system is excellent", why:"Check the calculation: 0.01% of 2 million is 200."},
        {t:"The percentage must be wrong, because it’s so small", why:"The percentage can be right. The crowd is very large."},
        {t:"Nothing: a small percentage settles the question", why:"In a large crowd, even a small percentage can be many people."},
        {t:"That means about 200 wrong alerts, twice as many as correct ones", ok:true, why:"0.01% of 2 million is 200, and only 100 alerts were correct."}
      ]
    },
    {
      id:"t7u5-q18",
      lesson:"t7u5-l3",
      level:3,
      q:"Which statement about face recognition can be settled by evidence?",
      options:[
        {t:"Safety matters more than being unknown in a crowd", why:"“Matters more” is a judgment about values."},
        {t:"A free society shouldn’t scan people’s faces", why:"“Shouldn’t” shows that this is about values, and people disagree about it."},
        {t:"The system makes more mistakes at night", ok:true, why:"You can test the system during the day and at night and count the mistakes."},
        {t:"Wanted people have no right to complain", why:"This is a question about rights and values."}
      ]
    },
    {
      id:"t7u5-q19",
      lesson:"t7u5-l4",
      level:1,
      q:"What is function creep?",
      options:[
        {t:"A program gets slower as it gets older", why:"Function creep has nothing to do with speed."},
        {t:"Data gets more and more uses", ok:true, why:"The data stays the same, but people find more and more purposes for it."},
        {t:"A law ends on a fixed date", why:"An end date like this is called a sunset clause."},
        {t:"Someone secretly enters a computer system", why:"This is an attack from outside. With function creep, the owners of the data are the ones who do it."}
      ]
    },
    {
      id:"t7u5-q20",
      lesson:"t7u5-l4",
      level:1,
      q:"What does a sunset clause do?",
      options:[
        {t:"It limits surveillance to daylight hours", why:"The word “sunset” is only a picture for the end of the law."},
        {t:"It hides a law from the public for a time", why:"The clause doesn’t make anything secret."},
        {t:"It allows a court to change the text of a law", why:"A sunset clause is about time, not about courts."},
        {t:"It ends a law on a date, unless lawmakers vote again", ok:true, why:"If lawmakers want to keep the law, they have to debate it again."}
      ]
    },
    {
      id:"t7u5-q21",
      lesson:"t7u5-l4",
      level:2,
      q:"A city’s parking cameras were bought to find unpaid parking. Now an office wants to use them to see who attends political meetings. Which protection would have helped most?",
      options:[
        {t:"Better cameras with a higher resolution", why:"Better cameras would make the new use even easier."},
        {t:"A longer time before the videos are deleted", why:"If there’s more data, function creep is more likely."},
        {t:"A public list of permitted uses", ok:true, why:"With a public list, people can see that the cameras are only for parking. The office couldn’t just add a new purpose."},
        {t:"A smaller parking fee for people who live there", why:"The price of parking has nothing to do with the new use."}
      ]
    },
    {
      id:"t7u5-q22",
      lesson:"t7u5-l4",
      level:2,
      q:"What did the European Court of Human Rights say in 2021 about governments collecting communications in bulk?",
      options:[
        {t:"It’s always forbidden, whatever the safeguards are", why:"The court didn’t say this."},
        {t:"It can be allowed, with full safeguards", ok:true, why:"The court wants safeguards from beginning to end. The UK’s earlier system didn’t have them."},
        {t:"It’s always allowed when a government says that it needs it", why:"The court found a violation in this case, so a government can’t just decide it alone."},
        {t:"It’s a question that only national parliaments may discuss", why:"The court did decide about it."}
      ]
    },
    {
      id:"t7u5-q23",
      lesson:"t7u5-l4",
      level:3,
      q:"Imagine that a minister says, “Trust us. This government will never misuse the data.” What is the best reply?",
      options:[
        {t:"“Which rule will bind the next government?”", ok:true, why:"The minister can’t promise anything for the next government. A rule still works when other people are in power."},
        {t:"“Then we don’t need a law, because you’ve promised.”", why:"A promise ends when the person leaves."},
        {t:"“All governments lie, so nothing can be done.”", why:"Some limits have worked, so it’s too early to give up."},
        {t:"“If the data is safe from hackers, that’s enough.”", why:"Safety from hackers is good, but the owner of the data could misuse it too."}
      ]
    },
    {
      id:"t7u5-q24",
      lesson:"t7u5-l4",
      level:3,
      q:"Which sentence describes the state of Section 702, a US surveillance law, on December 23, 2026 most carefully?",
      options:[
        {t:"The program had ended for good in June 2026", why:"The law expired in June, but collection continued under earlier approvals."},
        {t:"A warrant was now needed for each search about an American", why:"The extension didn’t include this rule."},
        {t:"A court had closed the program in December", why:"The news in December was about votes in Congress, not about a court."},
        {t:"Congress had voted to extend it, with conditions", ok:true, why:"This sentence says what had already happened, and it also mentions the conditions."}
      ]
    },
    {
      id:"t7u5-q25",
      lesson:"t7u5-l5",
      level:1,
      q:"What did nine judges in India agree on in 2017?",
      options:[
        {t:"The identity system Aadhaar must be closed", why:"The court decided about Aadhaar later, in 2018, and allowed it with limits."},
        {t:"Privacy matters only to rich people", why:"The judges rejected the idea that privacy isn’t a basic right."},
        {t:"Privacy is a basic right under the constitution", ok:true, why:"All nine judges agreed that the constitution protects privacy."},
        {t:"Every citizen must have a smartphone", why:"The case wasn’t about phones."}
      ]
    },
    {
      id:"t7u5-q26",
      lesson:"t7u5-l5",
      level:1,
      q:"What does “group privacy” mean?",
      options:[
        {t:"A chat group can have only a few members", why:"The number of members is only a setting in an app."},
        {t:"A family or community should have a say about some information", ok:true, why:"A DNA test is a good example, because it also says something about your relatives."},
        {t:"Everyone in a group must share a password", why:"It would be bad security to share a password like this."},
        {t:"A company may share data within its own group", why:"Here, “group” means several companies. Group privacy is about something else."}
      ]
    },
    {
      id:"t7u5-q27",
      lesson:"t7u5-l5",
      level:2,
      q:"You visit a home where everyone sleeps in one room. Which conclusion is best supported?",
      options:[
        {t:"They may protect privacy in other ways", ok:true, why:"Look for other signals, such as people looking away."},
        {t:"They have no sense of privacy", why:"A home can have few walls and still have rules about privacy."},
        {t:"They would be happy to be photographed with their things", why:"You haven’t seen anything that tells you this."},
        {t:"They must want a house with more rooms", why:"They may want one, but you’d have to ask."}
      ]
    },
    {
      id:"t7u5-q28",
      lesson:"t7u5-l5",
      level:2,
      q:"Which question is best when you plan a photo page with a partner organization abroad?",
      options:[
        {t:"“You don’t mind photos in your culture, do you?”", why:"You’ve already guessed the answer, and it’s hard for your partner to say no."},
        {t:"“Is privacy important in your country?”", why:"This question is too general, and it may sound like a test."},
        {t:"“Our rules are strict. Can you follow them?”", why:"This question assumes that only your rules matter."},
        {t:"“What would people there be comfortable with?”", ok:true, why:"You’re asking your partner and not guessing the answer."}
      ]
    },
    {
      id:"t7u5-q29",
      lesson:"t7u5-l5",
      level:3,
      q:"Imagine that a minister says, “Privacy isn’t part of our culture.” What should you ask first?",
      options:[
        {t:"Which other minister has said the same thing?", why:"Two ministers may share the same interest, so a second one doesn’t prove much."},
        {t:"When was the country’s first telephone installed?", why:"The date of the first telephone doesn’t tell you if the claim is true."},
        {t:"What do the people who are watched say?", ok:true, why:"The minister may gain from this claim, so ask the people it affects."},
        {t:"How can we teach them our idea of privacy?", why:"With this question, you accept the claim without checking it."}
      ]
    },
    {
      id:"t7u5-q30",
      lesson:"t7u5-l5",
      level:3,
      q:"Which finding would most weaken the claim “privacy is universal at its center”?",
      options:[
        {t:"A society with no rules about what may be seen or asked", ok:true, why:"The claim is about all societies, so one clear case like this would count against it."},
        {t:"A country without a privacy law", why:"People can have strong rules about privacy without a law."},
        {t:"A society where families share one large room", why:"These families may protect their privacy in other ways."},
        {t:"A language that borrowed its word for privacy from another language", why:"People can have an idea before they have a modern word for it."}
      ]
    },
    {
      id:"t7u5-q31",
      lesson:"t7u5-l6",
      level:1,
      q:"What is an opt-out system?",
      options:[
        {t:"Data may be used only after you agree", why:"This rule is closer to opt-in."},
        {t:"Data may never leave the country", why:"This rule is about where the data is stored."},
        {t:"Data may be used only by the state", why:"Opt-out rules are usually about companies."},
        {t:"Data may be used until you tell the company to stop", ok:true, why:"The company can start without asking, and you have to do something to stop it."}
      ]
    },
    {
      id:"t7u5-q32",
      lesson:"t7u5-l6",
      level:1,
      q:"Which place had no general national data protection law in December 2026?",
      options:[
        {t:"Brazil", why:"Brazil has a national law, the LGPD."},
        {t:"Nigeria", why:"Nigeria passed a national law in 2023."},
        {t:"The United States", ok:true, why:"The United States has national laws only for special areas. There were also broad laws in 24 states."},
        {t:"China", why:"China’s national law has been in force since 2021."}
      ]
    },
    {
      id:"t7u5-q33",
      lesson:"t7u5-l6",
      level:2,
      q:"A company moves customer data from Portugal to Brazil in late 2026. Why has this become easier?",
      options:[
        {t:"Portugal has left the European Union", why:"Portugal is still a member of the EU."},
        {t:"The EU has recognized Brazil’s protection", ok:true, why:"The EU decided that Brazil protects data well enough. This is called an adequacy decision."},
        {t:"Brazil has copied the GDPR word for word", why:"The two laws are similar, but not the same."},
        {t:"Data protection doesn’t apply to companies", why:"Companies have to follow data protection rules in both places."}
      ]
    },
    {
      id:"t7u5-q34",
      lesson:"t7u5-l6",
      level:2,
      q:"Imagine this headline: “New GDPR now in force,” dated December 2026. What should you do?",
      options:[
        {t:"Check whether the text was adopted", ok:true, why:"The talks about the changes weren’t finished in December 2026, so the headline can’t be right."},
        {t:"Share it at once, because laws change fast", why:"Laws can change fast, but the headline may still be wrong."},
        {t:"Ignore all news about laws until 2030", why:"You’d miss the changes that are real."},
        {t:"Assume that your own country has adopted it too", why:"When the EU changes its law, other countries keep their own."}
      ]
    },
    {
      id:"t7u5-q35",
      lesson:"t7u5-l6",
      level:3,
      q:"Imagine two countries. Country X has a long, strict law and an office with six employees. Country Y has a shorter law and an office with 300. What can you say about protection?",
      options:[
        {t:"X protects people better, because its law is stricter", why:"Six people can’t check many companies."},
        {t:"Y protects people better, because short laws are clearer", why:"The length of a law alone doesn’t show how well it protects people."},
        {t:"Both protect people equally, because both have a law", why:"A country can have a law that has little effect."},
        {t:"You can’t rank them from these facts alone", ok:true, why:"You’d need to know what the laws say and also how well they’re enforced."}
      ]
    },
    {
      id:"t7u5-q36",
      lesson:"t7u5-l6",
      level:3,
      q:"A 2022 study linked the start of the GDPR, an EU privacy law, to many apps leaving Google’s app store. Someone says it shows the law killed innovation. What is the fairest reply?",
      options:[
        {t:"“The study is wrong, because privacy is a human right.”", why:"Your values can’t show that a count is wrong."},
        {t:"“It’s true, so all privacy laws should end.”", why:"The study didn’t look at the benefits, or at other laws."},
        {t:"“It found fewer apps, but not how useful they were.”", ok:true, why:"This reply accepts the result, and it also says what the study didn’t find out."},
        {t:"“Apps aren’t innovation, so the study says nothing.”", why:"New apps can be a sign of innovation, so the study does say something."}
      ]
    },
    {
      id:"t7u5-q37",
      lesson:"t7u5-l7",
      level:1,
      q:"What is consent fatigue?",
      options:[
        {t:"Being too tired in the evening to sign a long contract", why:"Consent fatigue comes from the number of questions, not from the time of day."},
        {t:"Being asked so often that you stop reading", ok:true, why:"If you see the same questions all the time, they lose their meaning and you just click."},
        {t:"A law that ends consent after one year", why:"Consent fatigue is something that happens to people. It isn’t a law."},
        {t:"A company that refuses to ask for permission", why:"A company that doesn’t ask at all is a different problem."}
      ]
    },
    {
      id:"t7u5-q38",
      lesson:"t7u5-l7",
      level:1,
      q:"What does an opt-out signal such as Global Privacy Control do?",
      options:[
        {t:"It tells each website that you don’t want your data sold", ok:true, why:"The signal says what you want. Whether the site must obey it depends on the law."},
        {t:"It makes you invisible on the internet", why:"Sites can still see your visit."},
        {t:"It deletes the data that companies already have", why:"For that, you’d have to send a deletion request."},
        {t:"It blocks every advertisement on the page", why:"You’d need an ad blocker for that."}
      ]
    },
    {
      id:"t7u5-q39",
      lesson:"t7u5-l7",
      level:2,
      q:"A cleaner must use an app that tracks her location all day, or lose her job. A friend says, “Just don’t install it.” What does the friend miss?",
      options:[
        {t:"Location apps can’t be deleted from a phone", why:"You can usually delete them. The problem is her job."},
        {t:"She could simply buy a second phone", why:"A second phone doesn’t change the employer’s rule."},
        {t:"Tracking is always forbidden at work", why:"Many laws allow tracking at work, with limits."},
        {t:"Saying no would cost her the job", ok:true, why:"When you hear “just say no,” ask what happens to the person who refuses."}
      ]
    },
    {
      id:"t7u5-q40",
      lesson:"t7u5-l7",
      level:2,
      q:"In the Kenyan case about eye scans, why wasn’t the people’s “yes” enough?",
      options:[
        {t:"Kenya doesn’t allow anyone to use the internet for payments", why:"The case wasn’t about payments."},
        {t:"They had been offered tokens for the scan", ok:true, why:"The court found that people hadn’t given proper consent, because they were offered tokens for it."},
        {t:"The scans had been of poor quality", why:"The case wasn’t about how good the scans were."},
        {t:"Only a doctor may look at a person’s eyes", why:"The case was about data and consent."}
      ]
    },
    {
      id:"t7u5-q41",
      lesson:"t7u5-l7",
      level:3,
      q:"Two camera policies have the same purpose. Policy A says, “Videos are kept for a reasonable time.” Policy B says, “Videos are kept for 14 days.” Why is B better, even for people who want longer storage?",
      options:[
        {t:"Everyone can see the limit, check it and argue about it", ok:true, why:"“14 days” is a clear number, so people can check it. They can also say that it’s too short."},
        {t:"Fourteen days is the correct number in every country", why:"No number is right for every country."},
        {t:"B will prevent more thefts than A", why:"The time limit alone doesn’t show how many thefts there will be."},
        {t:"A is always against the law", why:"Policy A may be allowed in some places. Its problem is that it’s vague."}
      ]
    },
    {
      id:"t7u5-q42",
      lesson:"t7u5-l7",
      level:3,
      q:"Why can changing a rule be stronger than opting out alone?",
      options:[
        {t:"A rule is always written faster than a setting is changed", why:"It usually takes much longer to write a rule."},
        {t:"People who opt out alone are doing something wrong", why:"Opting out is a good step, and it helps the people who do it."},
        {t:"Rules never have costs or side effects", why:"Rules do have costs and side effects."},
        {t:"It also protects people who have no time, money or choice", ok:true, why:"A rule covers everyone at the same time, so people don’t have to act one by one."}
      ]
    }
  ]
});
